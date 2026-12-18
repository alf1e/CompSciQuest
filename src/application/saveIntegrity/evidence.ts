// What a save shows could ever have been true (storage-schema.md §8.1).
// Visits, solves, passes and completed topics only ever grow, and a flag no
// content clears only ever stays set, so a condition on one of those that is
// false now was false at every earlier turn too. Everything else is unknown.
import type { ContentBundle } from '../../content/ContentBundle';
import type { GameStateDto } from '../../core/GameState';
import type { Condition } from '../../core/rules/Condition';
import { provenance, type Provenance } from './provenance';

const QUIZ_PASSED = 'quiz-passed:';
const MAX_OWNER_DEPTH = 8;

export type Truth = 'yes' | 'no' | 'maybe';

export interface Evidence {
  readonly state: GameStateDto;
  readonly bundle: ContentBundle;
  readonly provenance: Provenance;
  readonly visited: ReadonlySet<string>;
  readonly completedTopics: ReadonlySet<string>;
}

export function evidenceOf(
  state: GameStateDto,
  bundle: ContentBundle,
): Evidence {
  return {
    state,
    bundle,
    provenance: provenance(bundle),
    visited: new Set(state.progress.flatMap((entry) => entry.visitedRooms)),
    completedTopics: new Set(
      state.progress.flatMap((entry) => entry.completedTopics),
    ),
  };
}

export function isQuizPassed(evidence: Evidence, quizId: string): boolean {
  return evidence.state.flags[`${QUIZ_PASSED}${quizId}`] === true;
}

export function isPuzzleSolved(evidence: Evidence, puzzleId: string): boolean {
  return evidence.state.puzzles[puzzleId]?.phase === 'solved';
}

export function hasVisitedArea(evidence: Evidence, areaId: string): boolean {
  const area = evidence.bundle.areas.getById(areaId);
  return (
    area !== undefined &&
    area.roomIds.some((roomId) => evidence.visited.has(roomId))
  );
}

// Where content first puts an owner: a room, or an actor, found by following
// containers outwards through their own starting owners.
export function startingPlace(
  bundle: ContentBundle,
  ownerId: string,
): string | undefined {
  let current = ownerId;
  for (let depth = 0; depth < MAX_OWNER_DEPTH; depth += 1) {
    const item = bundle.items.getById(current);
    if (item === undefined) return current;
    current = item.initialRoom;
  }
  return undefined;
}

// Whether the player could have stood where an owner starts: its room was
// entered, or the area of the actor holding it was.
export function canReach(evidence: Evidence, ownerId: string): boolean {
  const place = startingPlace(evidence.bundle, ownerId);
  if (place === undefined) return false;
  if (evidence.bundle.rooms.getById(place) !== undefined)
    return evidence.visited.has(place);
  const actor = evidence.bundle.actors.getById(place);
  return (
    actor !== undefined &&
    (actor.areaId === undefined || hasVisitedArea(evidence, actor.areaId))
  );
}

// Whether the player could ever have carried an item.
export function canHold(evidence: Evidence, itemId: string): boolean {
  const item = evidence.bundle.items.getById(itemId);
  if (item === undefined) return false;
  if (
    evidence.state.player.inventory.includes(itemId) ||
    evidence.provenance.effectMoved.has(itemId)
  )
    return true;
  return item.portable && canReach(evidence, item.initialRoom);
}

function isClearable(evidence: Evidence, flag: string): boolean {
  return flag.startsWith('open:') || evidence.provenance.clearable.has(flag);
}

// A set flag is unknown for an earlier turn; an unset flag nothing clears
// was never set.
function flagTruth(evidence: Evidence, flag: string): Truth {
  return evidence.state.flags[flag] === true || isClearable(evidence, flag)
    ? 'maybe'
    : 'no';
}

// A fact that only grows: unknown if it holds now, never true if it does not.
function grows(isHeld: boolean): Truth {
  return isHeld ? 'maybe' : 'no';
}

function not(truth: Truth): Truth {
  if (truth === 'maybe') return truth;
  return truth === 'yes' ? 'no' : 'yes';
}

function combine(truths: readonly Truth[], kind: 'all' | 'any'): Truth {
  const decisive = kind === 'all' ? 'no' : 'yes';
  if (truths.includes(decisive)) return decisive;
  return truths.includes('maybe') ? 'maybe' : not(decisive);
}

function inAreaTruth(
  evidence: Evidence,
  areaId: string,
  roomId: string | undefined,
): Truth {
  if (roomId === undefined) return grows(hasVisitedArea(evidence, areaId));
  const area = evidence.bundle.areas.getById(areaId);
  return area?.roomIds.includes(roomId) === true ? 'yes' : 'no';
}

function unlockedTruth(evidence: Evidence, itemId: string): Truth {
  return evidence.bundle.items.getById(itemId)?.lockable === false
    ? 'yes'
    : flagTruth(evidence, `unlocked:${itemId}`);
}

function stateTruth(
  evidence: Evidence,
  condition: Condition,
  roomId: string | undefined,
): Truth {
  switch (condition.kind) {
    case 'flag-set': {
      return flagTruth(evidence, condition.flag);
    }
    case 'has-item': {
      return grows(canHold(evidence, condition.itemId));
    }
    case 'item-unlocked': {
      return unlockedTruth(evidence, condition.itemId);
    }
    case 'visited-room': {
      return grows(evidence.visited.has(condition.roomId));
    }
    case 'in-room': {
      if (roomId !== undefined)
        return condition.roomId === roomId ? 'yes' : 'no';
      return grows(evidence.visited.has(condition.roomId));
    }
    case 'in-area': {
      return inAreaTruth(evidence, condition.areaId, roomId);
    }
    default: {
      return 'maybe';
    }
  }
}

function progressTruth(evidence: Evidence, condition: Condition): Truth {
  switch (condition.kind) {
    case 'topic-complete': {
      return grows(evidence.completedTopics.has(condition.topicId));
    }
    case 'puzzle-solved': {
      return grows(isPuzzleSolved(evidence, condition.puzzleId));
    }
    case 'quiz-passed': {
      return grows(isQuizPassed(evidence, condition.quizId));
    }
    default: {
      return 'maybe';
    }
  }
}

// Whether a condition could have held at some earlier turn. With `roomId`,
// the player was standing in that room at the time.
export function couldHaveHeld(
  evidence: Evidence,
  condition: Condition,
  roomId?: string,
): Truth {
  if (condition.kind === 'all' || condition.kind === 'any')
    return combine(
      condition.of.map((entry) => couldHaveHeld(evidence, entry, roomId)),
      condition.kind,
    );
  if (condition.kind === 'not')
    return not(couldHaveHeld(evidence, condition.of, roomId));
  const progress = progressTruth(evidence, condition);
  return progress === 'maybe'
    ? stateTruth(evidence, condition, roomId)
    : progress;
}
