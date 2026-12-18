// Completes a hand-seeded browser save so it describes a state play could
// reach (storage-schema.md §8.1). Validation reads the whole save as
// evidence: every visited room needs a walk from the start through open
// gates, every solve and pass needs its requirements and traces, and every
// flag needs a writer that could have run. This adds that evidence until the
// save validates, without removing anything the seed asked for.
import { createSaveManager } from '../src/application/SaveManager';
import { provenance } from '../src/application/saveIntegrity/provenance';
import { startingPlace } from '../src/application/saveIntegrity/evidence';
import { loadContent } from '../src/content/index';
import { areaPairForTopic } from '../src/core/AreaProgress';
import type { GameStateDto } from '../src/core/GameState';
import type { Condition } from '../src/core/rules/Condition';
import { FixedClock, MemoryStorage } from '../tests/fixtures/persistence';

const bundle = loadContent();
const MAX_ROUNDS = 40;

type Row = {
  worldId: string;
  areaId: string;
  visitedRooms: string[];
  completedTopics: string[];
  earnedScore: number;
  maxScore: number;
};

interface Draft {
  player: { position: { roomId: string }; inventory: string[] };
  puzzles: Record<string, { phase: string }>;
  quizAttempts: Record<string, number>;
  flags: Record<string, boolean>;
  progress: Row[];
}

const saves = createSaveManager({
  bundle,
  storage: new MemoryStorage(),
  clock: new FixedClock(),
});

function startRoom(): string {
  const world = bundle.worlds.all[0];
  return bundle.areas.getById(world?.startAreaId ?? '')?.startRoomId ?? '';
}

// The shortest walk by exits from the start, as [room, exit used to enter].
function walkTo(roomId: string): readonly [string, Condition[]][] {
  const previous = new Map<string, [string, Condition[]] | undefined>([
    [startRoom(), undefined],
  ]);
  const queue = [startRoom()];
  for (let at = queue.shift(); at !== undefined; at = queue.shift()) {
    const exits = bundle.rooms.getById(at)?.exits ?? [];
    for (const exit of exits) {
      if (previous.has(exit.targetRoomId)) continue;
      previous.set(exit.targetRoomId, [at, [...exit.preconditions]]);
      queue.push(exit.targetRoomId);
    }
  }
  const path: [string, Condition[]][] = [];
  let at: string | undefined = previous.has(roomId) ? roomId : undefined;
  while (at !== undefined) {
    const step = previous.get(at);
    path.unshift([at, step?.[1] ?? []]);
    at = step?.[0];
  }
  return path;
}

function rowFor(draft: Draft, worldId: string, areaId: string): Row {
  let row = draft.progress.find(
    (entry) => entry.worldId === worldId && entry.areaId === areaId,
  );
  if (row === undefined) {
    row = {
      worldId,
      areaId,
      visitedRooms: [],
      completedTopics: [],
      earnedScore: 0,
      maxScore: 0,
    };
    draft.progress.push(row);
  }
  return row;
}

function visit(draft: Draft, roomId: string): void {
  for (const [stepRoom, gate] of walkTo(roomId)) {
    const area = bundle.areas.all.find((entry) =>
      entry.roomIds.includes(stepRoom),
    );
    if (area === undefined) continue;
    const row = rowFor(draft, area.worldId, area.id);
    if (!row.visitedRooms.includes(stepRoom)) row.visitedRooms.push(stepRoom);
    for (const condition of gate) satisfy(draft, condition);
  }
}

function visitPlace(draft: Draft, ownerId: string): void {
  const place = startingPlace(bundle, ownerId);
  if (place !== undefined && bundle.rooms.getById(place) !== undefined)
    visit(draft, place);
}

function completeTopic(draft: Draft, topicId: string): void {
  const pair = areaPairForTopic(bundle, topicId);
  if (pair === undefined) return;
  const row = rowFor(draft, pair.worldId, pair.areaId);
  if (!row.completedTopics.includes(topicId)) row.completedTopics.push(topicId);
}

function solve(draft: Draft, puzzleId: string): void {
  draft.puzzles[puzzleId] = { phase: 'solved' };
}

function pass(draft: Draft, quizId: string): void {
  draft.flags[`quiz-passed:${quizId}`] = true;
  draft.quizAttempts[quizId] = Math.max(draft.quizAttempts[quizId] ?? 0, 1);
}

// Makes each positive fact in a condition true; negated facts are left alone.
function satisfy(draft: Draft, condition: Condition): void {
  switch (condition.kind) {
    case 'all':
    case 'any': {
      for (const entry of condition.of) satisfy(draft, entry);
      return;
    }
    case 'flag-set': {
      draft.flags[condition.flag] = true;
      return;
    }
    case 'has-item': {
      visitPlace(draft, condition.itemId);
      return;
    }
    case 'visited-room':
    case 'in-room': {
      visit(draft, condition.roomId);
      return;
    }
    case 'puzzle-solved': {
      solve(draft, condition.puzzleId);
      return;
    }
    case 'quiz-passed': {
      pass(draft, condition.quizId);
      return;
    }
    case 'item-unlocked': {
      draft.flags[`unlocked:${condition.itemId}`] = true;
      return;
    }
    default: {
      return;
    }
  }
}

function leaveTraces(draft: Draft, effects: readonly unknown[]): void {
  for (const effect of effects as readonly Record<string, unknown>[]) {
    if (effect['kind'] === 'set-flag' && effect['value'] === true)
      draft.flags[effect['flag'] as string] = true;
    if (effect['kind'] === 'complete-topic')
      completeTopic(draft, effect['topicId'] as string);
  }
}

function startQuiz(draft: Draft, quizId: string): void {
  const starter = bundle.conversationTopics.all.find((topic) =>
    JSON.stringify(topic.effects).includes(`"quizId":"${quizId}"`),
  );
  if (starter !== undefined) satisfy(draft, starter.isActive);
}

function writeFlag(draft: Draft, flag: string): void {
  const sources = provenance(bundle).setters.get(flag) ?? [];
  const source = sources[0];
  if (source?.kind === 'puzzle') solve(draft, source.id);
  if (source?.kind === 'quiz') pass(draft, source.id);
  if (source?.kind === 'room') {
    visit(draft, source.id);
    for (const itemId of source.carried) visitPlace(draft, itemId);
  }
  if (source === undefined) operate(draft, flag);
}

// A lock flag nothing else writes is set by opening or unlocking the item.
function operate(draft: Draft, flag: string): void {
  const itemId = /^(?:open|unlocked):(.+)$/u.exec(flag)?.[1];
  if (itemId === undefined) return;
  visitPlace(draft, itemId);
  const key = bundle.items.getById(itemId)?.unlockedBy?.[0];
  if (key !== undefined) visitPlace(draft, key);
}

function walkVisits(draft: Draft): void {
  visit(draft, draft.player.position.roomId);
  for (const row of draft.progress)
    for (const roomId of row.visitedRooms) visit(draft, roomId);
  for (const itemId of draft.player.inventory) visitPlace(draft, itemId);
}

function round(draft: Draft): void {
  walkVisits(draft);
  for (const puzzle of bundle.puzzles.all) {
    if (draft.puzzles[puzzle.id]?.phase !== 'solved') continue;
    for (const condition of puzzle.requirements) satisfy(draft, condition);
    leaveTraces(draft, puzzle.onSolve);
    if (puzzle.topicId !== undefined) completeTopic(draft, puzzle.topicId);
  }
  for (const quiz of bundle.quizzes.all) completeQuiz(draft, quiz);
  for (const [flag, value] of Object.entries(draft.flags))
    if (value) writeFlag(draft, flag);
}

function completeQuiz(
  draft: Draft,
  quiz: { readonly id: string; readonly onPass: readonly unknown[] },
): void {
  if (draft.flags[`quiz-passed:${quiz.id}`] === true) {
    pass(draft, quiz.id);
    leaveTraces(draft, quiz.onPass);
  }
  if ((draft.quizAttempts[quiz.id] ?? 0) > 0) startQuiz(draft, quiz.id);
}

function isValid(state: unknown): boolean {
  return saves.validate(
    JSON.stringify({ version: 1, savedAt: '2026-01-01T00:00:00.000Z', state }),
  ).ok;
}

export function completeState<T>(state: T): T {
  if (isValid(state)) return state;
  const draft = structuredClone(state) as unknown as Draft;
  for (let count = 0; count < MAX_ROUNDS; count += 1) {
    const before = JSON.stringify(draft);
    round(draft);
    if (isValid(draft) || JSON.stringify(draft) === before) break;
  }
  return draft as unknown as T;
}

// Completes a seeded save envelope; text that is not one is left as it is.
export function completeSave(text: string): string {
  try {
    const envelope = JSON.parse(text) as { state?: GameStateDto };
    if (typeof envelope.state !== 'object' || envelope.state === null)
      return text;
    return JSON.stringify({
      ...envelope,
      state: completeState(envelope.state),
    });
  } catch {
    return text;
  }
}
