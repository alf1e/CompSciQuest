// Cross-field checks that a save describes a state play could reach
// (storage-schema.md §8.1). Each check compares the save with the live
// content and with other parts of the same save.
import type { ContentBundle } from '../../content/ContentBundle';
import { collectionTally } from '../../core/collection/CollectionTally';
import type { GameStateDto } from '../../core/GameState';
import { declaredScheduleEvents, topicSources } from './contentIndex';

const QUIZ_PASSED = 'quiz-passed:';
const COLLECTED = collectionTally.collectedFlag('');
const MAX_OWNER_DEPTH = 8;

function visitedRoomIds(state: GameStateDto): ReadonlySet<string> {
  return new Set(state.progress.flatMap((entry) => entry.visitedRooms));
}

// The player stands in a room of the saved area, in the saved world, that the
// player has already entered.
function hasReachablePosition(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  const { worldId, areaId, roomId } = state.player.position;
  const area = bundle.areas.getById(areaId);
  return (
    area !== undefined &&
    area.worldId === worldId &&
    area.roomIds.includes(roomId) &&
    visitedRoomIds(state).has(roomId)
  );
}

// Every visited room is recorded on the progress row of the area it belongs
// to, which is where ScoreTracker writes it.
function hasConsistentVisits(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  return state.progress.every((entry) => {
    const area = bundle.areas.getById(entry.areaId);
    return (
      area !== undefined &&
      area.worldId === entry.worldId &&
      entry.visitedRooms.every((roomId) => area.roomIds.includes(roomId))
    );
  });
}

function byCodeUnit(a: string, b: string): number {
  return a < b ? -1 : Number(a > b);
}

function haveSameMembers(
  left: readonly string[],
  right: readonly string[],
): boolean {
  if (left.length !== right.length) return false;
  const sortedRight = right.toSorted(byCodeUnit);
  return left
    .toSorted(byCodeUnit)
    .every((id, index) => id === sortedRight[index]);
}

function recountCorrect(
  state: GameStateDto,
  bundle: ContentBundle,
): number | undefined {
  let correct = 0;
  for (const [index, answer] of state.quiz.answers.entries()) {
    const questionId = state.quiz.questionIds[index];
    const question =
      questionId === undefined
        ? undefined
        : bundle.questions.getById(questionId);
    if (question === undefined || answer >= question.options.length)
      return undefined;
    if (question.correctOptionIds.includes(answer)) correct += 1;
  }
  return correct;
}

// A quiz in progress holds exactly its own questions in some order, one
// stored answer per question asked, and the count of correct answers those
// answers really earn. No quiz in progress means an empty attempt.
function hasConsistentQuiz(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  const { quiz } = state;
  if (quiz.activeQuizId === undefined) {
    return (
      quiz.questionIds.length === 0 &&
      quiz.index === 0 &&
      quiz.correctCount === 0 &&
      quiz.answers.length === 0
    );
  }
  const definition = bundle.quizzes.getById(quiz.activeQuizId);
  if (definition === undefined) return false;
  const remaining = quiz.questionIds.length - quiz.index;
  return (
    (state.quizAttempts[quiz.activeQuizId] ?? 0) >= 1 &&
    haveSameMembers(quiz.questionIds, definition.questionIds) &&
    quiz.answers.length === quiz.index &&
    remaining > 0 &&
    recountCorrect(state, bundle) === quiz.correctCount
  );
}

// A saved timer must be one content can register. Its countdown stays within
// the authored interval; its effect is restored from content (normalise.ts).
function hasDeclaredSchedule(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  const declared = declaredScheduleEvents(bundle);
  return state.schedule.every((entry) => {
    const source = declared.get(entry.id);
    if (source === undefined || source.kind !== entry.kind) return false;
    const repeat =
      source.repeatEveryTurns ??
      (source.kind === 'daemon' ? source.remainingTurns : undefined);
    const longest = Math.max(source.remainingTurns, repeat ?? 0);
    return (
      entry.remainingTurns <= longest &&
      (entry.repeatEveryTurns === undefined ||
        entry.repeatEveryTurns === repeat)
    );
  });
}

// A quiz-passed flag needs a recorded attempt at that quiz.
function hasConsistentQuizFlags(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  return Object.entries(state.flags).every(([flag, value]) => {
    if (!value || !flag.startsWith(QUIZ_PASSED)) return true;
    const quizId = flag.slice(QUIZ_PASSED.length);
    return (
      bundle.quizzes.getById(quizId) !== undefined &&
      (state.quizAttempts[quizId] ?? 0) >= 1
    );
  });
}

function ownerOf(state: GameStateDto, itemId: string): string | undefined {
  if (state.player.inventory.includes(itemId)) return 'player';
  for (const [actorId, npc] of Object.entries(state.npcs))
    if (npc.inventory.includes(itemId)) return actorId;
  for (const [ownerId, room] of Object.entries(state.rooms))
    if (room.inventory.includes(itemId)) return ownerId;
  return undefined;
}

// Follows containers outwards to the room (or holder) that has the item.
function enclosingLocation(
  state: GameStateDto,
  bundle: ContentBundle,
  ownerId: string,
): string | undefined {
  let current: string | undefined = ownerId;
  for (let depth = 0; depth < MAX_OWNER_DEPTH; depth += 1) {
    if (current === undefined || bundle.items.getById(current) === undefined)
      return current;
    current = ownerOf(state, current);
  }
  return undefined;
}

// A duck counts as collected only once it has left the place it started, or
// the player has at least reached the room that place is in.
function hasConsistentCollection(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  const visited = visitedRoomIds(state);
  return Object.entries(state.flags).every(([flag, value]) => {
    if (!value || !flag.startsWith(COLLECTED)) return true;
    const item = bundle.items.getById(flag.slice(COLLECTED.length));
    if (item?.collection !== collectionTally.marker) return false;
    if (ownerOf(state, item.id) !== item.initialRoom) return true;
    const location = enclosingLocation(state, bundle, item.initialRoom);
    return (
      location !== undefined &&
      (bundle.rooms.getById(location) === undefined || visited.has(location))
    );
  });
}

// A completed topic needs a solved puzzle or a passed quiz that completes it.
// A topic no puzzle or quiz can complete is left to the reference checks.
function hasEarnedTopics(state: GameStateDto, bundle: ContentBundle): boolean {
  const sources = topicSources(bundle);
  const completed = state.progress.flatMap((entry) => entry.completedTopics);
  return completed.every(
    (topicId) =>
      sources.unverifiable.has(topicId) ||
      (!sources.puzzles.has(topicId) && !sources.quizzes.has(topicId)) ||
      (sources.puzzles.get(topicId) ?? []).some(
        (puzzleId) => state.puzzles[puzzleId]?.phase === 'solved',
      ) ||
      (sources.quizzes.get(topicId) ?? []).some(
        (quizId) => state.flags[`${QUIZ_PASSED}${quizId}`] === true,
      ),
  );
}

export function hasConsistentState(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  return (
    hasReachablePosition(state, bundle) &&
    hasConsistentVisits(state, bundle) &&
    hasConsistentQuiz(state, bundle) &&
    hasDeclaredSchedule(state, bundle) &&
    hasConsistentQuizFlags(state, bundle) &&
    hasConsistentCollection(state, bundle) &&
    hasEarnedTopics(state, bundle)
  );
}
