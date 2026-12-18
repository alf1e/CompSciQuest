// Every flag in a save must be one content or the engine can write, and a set
// flag needs a writer the rest of the save shows could have run
// (storage-schema.md §8.1).
import { collectionTally } from '../../core/collection/CollectionTally';
import {
  canHold,
  canReach,
  isPuzzleSolved,
  isQuizPassed,
  type Evidence,
} from './evidence';
import type { FlagSource } from './provenance';

const QUIZ_PASSED = 'quiz-passed:';
const COLLECTED = collectionTally.collectedFlag('');
const LOCK_PREFIXES = ['open:', 'unlocked:'] as const;

function canRun(evidence: Evidence, source: FlagSource): boolean {
  switch (source.kind) {
    case 'puzzle': {
      return isPuzzleSolved(evidence, source.id);
    }
    case 'quiz': {
      return isQuizPassed(evidence, source.id);
    }
    case 'room': {
      return (
        evidence.visited.has(source.id) &&
        source.carried.every((itemId) => canHold(evidence, itemId))
      );
    }
    default: {
      return true;
    }
  }
}

function hasContentWriter(evidence: Evidence, flag: string): boolean {
  return (evidence.provenance.setters.get(flag) ?? []).some((source) =>
    canRun(evidence, source),
  );
}

// `open:` and `unlocked:` are written by the open and unlock verbs, which need
// the player beside the item, except an unlock a new game seeds. An unlock with a declared key list also needs
// one of those keys to have been carried.
function canOperate(evidence: Evidence, flag: string): boolean {
  const prefix = LOCK_PREFIXES.find((entry) => flag.startsWith(entry));
  if (prefix === undefined) return false;
  const item = evidence.bundle.items.getById(flag.slice(prefix.length));
  if (item === undefined) return false;
  // A fixture authored `locked: false` starts unlocked (GameState.ts).
  if (prefix === 'unlocked:' && item.locked === false) return true;
  if (!canReach(evidence, item.id)) return false;
  if (prefix === 'open:') return true;
  return (
    item.unlockedBy === undefined ||
    item.unlockedBy.some((keyId) => canHold(evidence, keyId))
  );
}

function isEngineFlag(evidence: Evidence, flag: string): boolean {
  if (flag.startsWith(QUIZ_PASSED))
    return (
      evidence.bundle.quizzes.getById(flag.slice(QUIZ_PASSED.length)) !==
      undefined
    );
  if (flag.startsWith(COLLECTED))
    return (
      evidence.bundle.items.getById(flag.slice(COLLECTED.length))
        ?.collection === collectionTally.marker
    );
  return LOCK_PREFIXES.some(
    (prefix) =>
      flag.startsWith(prefix) &&
      evidence.bundle.items.getById(flag.slice(prefix.length)) !== undefined,
  );
}

function isKnown(evidence: Evidence, flag: string): boolean {
  return (
    evidence.provenance.setters.has(flag) ||
    evidence.provenance.clearable.has(flag) ||
    isEngineFlag(evidence, flag)
  );
}

// quiz-passed and collected flags have their own checks (consistency.ts).
function canSet(evidence: Evidence, flag: string): boolean {
  return (
    flag.startsWith(QUIZ_PASSED) ||
    flag.startsWith(COLLECTED) ||
    hasContentWriter(evidence, flag) ||
    canOperate(evidence, flag)
  );
}

export function hasKnownFlags(evidence: Evidence): boolean {
  return Object.entries(evidence.state.flags).every(
    ([flag, value]) =>
      isKnown(evidence, flag) && (!value || canSet(evidence, flag)),
  );
}
