// Range checks for every number in a save (storage-schema.md §8.1). The shape
// check only proves a value is a number; this rejects NaN, Infinity,
// fractions and values no play could produce.
import type { ContentBundle } from '../../content/ContentBundle';
import type { GameStateDto } from '../../core/GameState';
import { maxLives } from './contentIndex';

const MAX_UINT32 = 4_294_967_295;

function isCount(value: number, max = Number.MAX_SAFE_INTEGER): boolean {
  return Number.isSafeInteger(value) && value >= 0 && value <= max;
}

function isOptionalTurn(value: number | undefined, turn: number): boolean {
  return value === undefined || isCount(value, turn);
}

function hasValidPlayerNumbers(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  return (
    isCount(state.player.lives, maxLives(bundle)) &&
    isCount(state.turn) &&
    isCount(state.rngSeed, MAX_UINT32)
  );
}

function hasValidRecordNumbers(state: GameStateDto): boolean {
  return (
    Object.values(state.counters).every((value) => isCount(value)) &&
    Object.values(state.npcs).every((npc) =>
      Object.values(npc.topicUses).every((value) => isCount(value)),
    ) &&
    Object.values(state.hazards).every(
      (hazard) =>
        isCount(hazard.timesFired) &&
        isOptionalTurn(hazard.lastFiredTurn, state.turn),
    )
  );
}

function hasValidHintNumbers(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  return Object.entries(state.hints).every(([hintId, hint]) => {
    const levels = new Set(
      bundle.hints.getById(hintId)?.levels.map((level) => level.level),
    );
    return (
      hint.levelsShown.every((level) => levels.has(level)) &&
      isOptionalTurn(hint.lastShownTurn, state.turn)
    );
  });
}

function hasValidQuizAttempts(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  return Object.entries(state.quizAttempts).every(([quizId, attempts]) => {
    const allowed = bundle.quizzes.getById(quizId)?.attemptsAllowed;
    return isCount(attempts, allowed);
  });
}

function hasValidProgressNumbers(state: GameStateDto): boolean {
  // earnedScore may be negative after hint penalties, so it is only required
  // to be a whole number here. Its upper bound is applied at restore.
  return state.progress.every(
    (entry) =>
      Number.isSafeInteger(entry.earnedScore) && isCount(entry.maxScore),
  );
}

function hasValidScheduleNumbers(state: GameStateDto): boolean {
  return state.schedule.every(
    (entry) =>
      isCount(entry.remainingTurns) &&
      entry.remainingTurns >= 1 &&
      (entry.repeatEveryTurns === undefined ||
        (isCount(entry.repeatEveryTurns) && entry.repeatEveryTurns >= 1)),
  );
}

export function hasValidNumbers(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  return (
    hasValidPlayerNumbers(state, bundle) &&
    hasValidRecordNumbers(state) &&
    hasValidHintNumbers(state, bundle) &&
    hasValidQuizAttempts(state, bundle) &&
    hasValidProgressNumbers(state) &&
    hasValidScheduleNumbers(state) &&
    isCount(state.quiz.index) &&
    isCount(state.quiz.correctCount) &&
    state.quiz.answers.every((answer) => isCount(answer))
  );
}
