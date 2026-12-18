// Every visited room in a save must be one play could walk to
// (storage-schema.md §8.1). The walk starts at the world's start room, moves
// only through rooms the save shows as visited, and takes an exit only when
// the save does not show its gate was shut for good. A move-player effect
// also counts, but only when the save shows the effect could have run.
import type { Effect } from '../../core/effects/Effect';
import type { Hazard } from '../../core/hazards/Hazard';
import {
  couldHaveHeld,
  canHold,
  isPuzzleSolved,
  isQuizPassed,
  type Evidence,
} from './evidence';

// One authored move-player effect and what had to be true for it to run.
type Jump =
  | { readonly kind: 'room'; readonly roomId: string; readonly to: string }
  | { readonly kind: 'hazard'; readonly hazard: Hazard; readonly to: string }
  | { readonly kind: 'quiz'; readonly quizId: string; readonly to: string }
  | { readonly kind: 'puzzle'; readonly puzzleId: string; readonly to: string }
  | { readonly kind: 'any'; readonly to: string };

function targetsIn(value: unknown): readonly string[] {
  const targets: string[] = [];
  const stack: unknown[] = [value];
  while (stack.length > 0) {
    const node = stack.pop();
    if (typeof node !== 'object' || node === null) continue;
    const effect = node as Partial<Extract<Effect, { kind: 'move-player' }>>;
    if (effect.kind === 'move-player' && typeof effect.roomId === 'string')
      targets.push(effect.roomId);
    stack.push(...Object.values(node));
  }
  return targets;
}

function rowsOf(evidence: Evidence) {
  return evidence.bundle.items.all.flatMap((item) => [
    ...(item.targetedUses ?? []),
    ...(item.targetedPuts ?? []),
    ...(item.targetedTakes ?? []),
  ]);
}

function placeJumps(evidence: Evidence): readonly Jump[] {
  const places = [...evidence.bundle.rooms.all, ...rowsOf(evidence)];
  return places.flatMap((place) =>
    targetsIn(place).map((to): Jump => {
      const roomId = 'roomId' in place ? place.roomId : place.id;
      return { kind: 'room', roomId, to };
    }),
  );
}

function jumpsOf(evidence: Evidence): readonly Jump[] {
  const { bundle } = evidence;
  const talk = [
    ...bundle.actors.all,
    ...bundle.actorStates.all,
    ...bundle.conversationTopics.all,
    ...bundle.nodes.all,
  ];
  return [
    ...placeJumps(evidence),
    ...bundle.hazards.all.flatMap((hazard) =>
      targetsIn(hazard).map((to): Jump => ({ kind: 'hazard', hazard, to })),
    ),
    ...bundle.quizzes.all.flatMap((quiz) =>
      targetsIn([quiz.onPass, quiz.onFail]).map((to): Jump => ({
        kind: 'quiz',
        quizId: quiz.id,
        to,
      })),
    ),
    ...bundle.puzzles.all.flatMap((puzzle) =>
      targetsIn(puzzle.onSolve).map((to): Jump => ({
        kind: 'puzzle',
        puzzleId: puzzle.id,
        to,
      })),
    ),
    ...targetsIn(talk).map((to): Jump => ({ kind: 'any', to })),
  ];
}

// A hazard fires in the room its trigger names (or any room for other
// triggers), when its condition could hold there and any item it watches
// could have been used.
function canFire(evidence: Evidence, hazard: Hazard, roomId: string) {
  const { trigger } = hazard;
  if (trigger.kind === 'on-room-enter' && trigger.roomId !== roomId)
    return false;
  if (trigger.kind === 'on-item-used') {
    const item = evidence.bundle.items.getById(trigger.itemId);
    if (item?.portable === true && !canHold(evidence, item.id)) return false;
  }
  return couldHaveHeld(evidence, hazard.when, roomId) !== 'no';
}

function canJump(evidence: Evidence, jump: Jump, roomId: string): boolean {
  switch (jump.kind) {
    case 'room': {
      return jump.roomId === roomId;
    }
    case 'hazard': {
      return canFire(evidence, jump.hazard, roomId);
    }
    case 'quiz': {
      return (
        (evidence.state.quizAttempts[jump.quizId] ?? 0) > 0 ||
        isQuizPassed(evidence, jump.quizId)
      );
    }
    case 'puzzle': {
      return isPuzzleSolved(evidence, jump.puzzleId);
    }
    default: {
      return true;
    }
  }
}

export function hasReachableVisits(evidence: Evidence): boolean {
  const world = evidence.bundle.worlds.getById(
    evidence.state.player.position.worldId,
  );
  const start = evidence.bundle.areas.getById(world?.startAreaId ?? '');
  if (start === undefined || !evidence.visited.has(start.startRoomId))
    return false;
  const jumps = jumpsOf(evidence);
  const reached = new Set<string>([start.startRoomId]);
  const queue = [start.startRoomId];
  const reach = (roomId: string) => {
    if (!evidence.visited.has(roomId) || reached.has(roomId)) return;
    reached.add(roomId);
    queue.push(roomId);
  };
  for (
    let roomId = queue.shift();
    roomId !== undefined;
    roomId = queue.shift()
  ) {
    const exits = evidence.bundle.rooms.getById(roomId)?.exits ?? [];
    for (const exit of exits) {
      const gate = couldHaveHeld(
        evidence,
        { kind: 'all', of: exit.preconditions },
        roomId,
      );
      if (gate !== 'no') reach(exit.targetRoomId);
    }
    for (const jump of jumps)
      if (canJump(evidence, jump, roomId)) reach(jump.to);
  }
  return [...evidence.visited].every((roomId) => reached.has(roomId));
}
