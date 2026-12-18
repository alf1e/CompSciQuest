// Checks that the visits, solves and passes in a save could have happened in
// play (storage-schema.md §8.1). Each one reads the rest of the save as
// evidence through evidence.ts.
import type { Effect } from '../../core/effects/Effect';
import { solvedTopic } from './contentIndex';
import {
  couldHaveHeld,
  isPuzzleSolved,
  isQuizPassed,
  type Evidence,
} from './evidence';

// A puzzle is solved only on a turn when all its requirements hold at once,
// so none of them can be one the save shows never held.
export function hasPlausibleSolves(evidence: Evidence): boolean {
  return evidence.bundle.puzzles.all.every(
    (puzzle) =>
      !isPuzzleSolved(evidence, puzzle.id) ||
      couldHaveHeld(evidence, { kind: 'all', of: puzzle.requirements }) !==
        'no',
  );
}

function hasQuizStart(value: unknown, quizId: string): boolean {
  const stack: unknown[] = [value];
  while (stack.length > 0) {
    const node = stack.pop();
    if (typeof node !== 'object' || node === null) continue;
    const effect = node as Partial<Extract<Effect, { kind: 'start-quiz' }>>;
    if (effect.kind === 'start-quiz' && effect.quizId === quizId) return true;
    stack.push(...Object.values(node));
  }
  return false;
}

// A quiz starts from a conversation topic, which can be picked only while
// its isActive condition holds (usually in one room, after set steps), or
// from some other authored effect the save cannot speak to.
function canStart(evidence: Evidence, quizId: string): boolean {
  const { bundle } = evidence;
  const topics = bundle.conversationTopics.all.filter((topic) =>
    hasQuizStart(topic.effects, quizId),
  );
  const isElsewhere = hasQuizStart(
    [
      ...bundle.rooms.all,
      ...bundle.items.all,
      ...bundle.puzzles.all,
      ...bundle.quizzes.all,
      ...bundle.hazards.all,
      ...bundle.nodes.all,
      ...bundle.actors.all,
      ...bundle.actorStates.all,
    ],
    quizId,
  );
  // A quiz with no authored starter at all (test stubs) is left to the
  // reference checks.
  return isElsewhere || topics.length === 0
    ? true
    : topics.some((topic) => couldHaveHeld(evidence, topic.isActive) !== 'no');
}

export function hasPlausibleAttempts(evidence: Evidence): boolean {
  return Object.keys(evidence.state.quizAttempts).every(
    (quizId) =>
      evidence.bundle.quizzes.getById(quizId) !== undefined &&
      canStart(evidence, quizId),
  );
}

function hasTraces(evidence: Evidence, effects: readonly Effect[]): boolean {
  return effects.every((effect) => {
    if (effect.kind === 'set-flag' && effect.value)
      return (
        evidence.state.flags[effect.flag] === true ||
        evidence.provenance.clearable.has(effect.flag) ||
        effect.flag.startsWith('open:')
      );
    if (effect.kind === 'complete-topic')
      return evidence.completedTopics.has(effect.topicId);
    return true;
  });
}

// A solve or pass runs its effects. A topic it completes stays complete and
// a flag it sets that nothing clears stays set, so both must still show.
export function hasSolveTraces(evidence: Evidence): boolean {
  return (
    evidence.bundle.puzzles.all.every(
      (puzzle) =>
        !isPuzzleSolved(evidence, puzzle.id) ||
        (hasTraces(evidence, puzzle.onSolve) &&
          solvedTopic(puzzle).every((topicId) =>
            evidence.completedTopics.has(topicId),
          )),
    ) &&
    evidence.bundle.quizzes.all.every(
      (quiz) =>
        !isQuizPassed(evidence, quiz.id) || hasTraces(evidence, quiz.onPass),
    )
  );
}
