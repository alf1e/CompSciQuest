// Restore-time derivations that never trust a stored value the game can work
// out for itself (storage-schema.md §7).
import type { ContentBundle } from '../../content/ContentBundle';
import { areaPairForTopic } from '../../core/AreaProgress';
import type { AreaProgress, GameStateDto } from '../../core/GameState';
import { createFromDto } from '../../core/GameState';
import { isWon } from '../../core/lifecycle/Session';
import { winGatingQuizzes } from '../../core/scoring/WinSet';
import type { SessionStatus } from '../../core/SessionStatus';
import { declaredScheduleEvents } from './contentIndex';

function isScoreable(bundle: ContentBundle, topicId: string | undefined) {
  if (topicId === undefined) return false;
  const topic = bundle.specTopics.getById(topicId);
  return (
    topic !== undefined &&
    topic.status === 'covered' &&
    topic.evidence.trim().length > 0
  );
}

function isInArea(
  bundle: ContentBundle,
  entry: AreaProgress,
  topicId: string | undefined,
): boolean {
  const pair = areaPairForTopic(bundle, topicId);
  return pair?.worldId === entry.worldId && pair.areaId === entry.areaId;
}

// The most an area can have earned from what the save shows was achieved:
// first visits to scoreable rooms, solved puzzles and passed quizzes. Hint
// penalties only lower a score, so they never raise this bound.
function earnedBound(
  state: GameStateDto,
  bundle: ContentBundle,
  entry: AreaProgress,
): number {
  let bound = 0;
  for (const roomId of entry.visitedRooms) {
    const topics = bundle.specTopics.getByRoomId(roomId);
    if (topics.some((topic) => isScoreable(bundle, topic.id)))
      bound += bundle.rooms.getById(roomId)?.score ?? 0;
  }
  for (const puzzle of bundle.puzzles.all) {
    if (
      state.puzzles[puzzle.id]?.phase === 'solved' &&
      isScoreable(bundle, puzzle.topicId) &&
      isInArea(bundle, entry, puzzle.topicId)
    )
      bound += puzzle.score;
  }
  for (const quiz of bundle.quizzes.all) {
    if (
      isPassed(state, quiz.id) &&
      isScoreable(bundle, quiz.topicId) &&
      isInArea(bundle, entry, quiz.topicId)
    )
      bound += quiz.score;
  }
  return bound;
}

// The lowest a score can go: every hint shown in the save, each time at the
// heaviest penalty its sequence declares. Penalties land on whichever area
// the player stands in, so every area shares the same floor.
function penaltyFloor(state: GameStateDto, bundle: ContentBundle): number {
  let floor = 0;
  for (const hint of bundle.hints.all) {
    const shows = Math.max(
      state.counters[`hints-shown:${hint.id}`] ?? 0,
      state.hints[hint.id]?.levelsShown.length ?? 0,
    );
    const heaviest = Math.max(
      0,
      ...hint.levels.map((level) => Math.abs(level.scorePenalty ?? 0)),
    );
    floor -= shows * heaviest;
  }
  return floor;
}

function boundedProgress(
  state: GameStateDto,
  bundle: ContentBundle,
): readonly AreaProgress[] {
  const floor = penaltyFloor(state, bundle);
  return state.progress.map((entry) => {
    const bound = earnedBound(state, bundle, entry);
    const earnedScore = Math.min(bound, Math.max(floor, entry.earnedScore));
    return earnedScore === entry.earnedScore
      ? entry
      : { ...entry, earnedScore };
  });
}

// A saved timer keeps its countdown, but what it does always comes from the
// content that declares it. A timer content does not declare is dropped.
function declaredSchedule(
  state: GameStateDto,
  bundle: ContentBundle,
): GameStateDto['schedule'] {
  const declared = declaredScheduleEvents(bundle);
  const schedule: GameStateDto['schedule'][number][] = [];
  for (const entry of state.schedule) {
    const source = declared.get(entry.id);
    if (source !== undefined)
      schedule.push({ ...entry, effect: source.effect });
  }
  return schedule;
}

function isPassed(state: GameStateDto, quizId: string): boolean {
  return state.flags[`quiz-passed:${quizId}`] === true;
}

// Status follows the same order as Session.observe: no lives is a loss, then
// every win-set topic complete with every win-gating quiz passed is a win. An
// attempted quiz that was never passed also holds the win back.
function derivedStatus(
  state: GameStateDto,
  bundle: ContentBundle,
): SessionStatus {
  if (state.player.lives <= 0) return 'lost';
  const hasPassedGates = winGatingQuizzes(bundle).every((quiz) =>
    isPassed(state, quiz.id),
  );
  const hasUnpassedAttempt = Object.entries(state.quizAttempts).some(
    ([quizId, attempts]) => attempts > 0 && !isPassed(state, quizId),
  );
  return hasPassedGates &&
    !hasUnpassedAttempt &&
    isWon(createFromDto(state), bundle)
    ? 'won'
    : 'playing';
}

export function normaliseState(
  state: GameStateDto,
  bundle: ContentBundle,
): GameStateDto {
  const bounded: GameStateDto = {
    ...state,
    progress: boundedProgress(state, bundle),
    schedule: declaredSchedule(state, bundle),
  };
  return { ...bounded, status: derivedStatus(bounded, bundle) };
}
