// Evidence that makes a seeded browser save reachable. Save validation derives
// what a save claims (storage-schema.md §7, §8.1), so a seeded score, end
// state or position carries the solved puzzles, passed quizzes and visited
// rooms play would have recorded.
import type { StateSeed } from './helpers';
import { loadContent } from '../src/content/index';
import { areaPairForTopic } from '../src/core/AreaProgress';
import { winSetTopics } from '../src/core/scoring/WinSet';

const bundle = loadContent();
type ProgressRow = {
  worldId: string;
  areaId: string;
  visitedRooms: string[];
  completedTopics: string[];
  earnedScore: number;
  maxScore: number;
};

function isScoreable(topicId: string | undefined): boolean {
  const topic =
    topicId === undefined ? undefined : bundle.specTopics.getById(topicId);
  return topic?.status === 'covered' && topic.evidence.trim() !== '';
}

// Save validation derives what the save claims (storage-schema.md §7, §8.1):
// a seeded score must be backed by solved puzzles in the area that holds it,
// and a won status by every topic, puzzle and quiz on the winning path. This
// records that evidence so the seeded save is one play could reach.
export function evidenceFor(seed: StateSeed): {
  readonly puzzles: Record<string, { phase: 'solved' }>;
  readonly quizAttempts: Record<string, number>;
  readonly flags: Record<string, boolean>;
  readonly rows: ProgressRow[];
} {
  const isWon = seed.status === 'won';
  let remaining = seed.earnedScore ?? 0;
  const puzzles: Record<string, { phase: 'solved' }> = {};
  const rows = new Map<string, ProgressRow>();
  for (const puzzle of bundle.puzzles.all) {
    const pair = areaPairForTopic(bundle, puzzle.topicId);
    const isScoreablePair = isScoreable(puzzle.topicId) && pair !== undefined;
    const isUsed =
      isScoreablePair && puzzle.score > 0 && puzzle.score <= remaining;
    if (!isWon && !isUsed) continue;
    puzzles[puzzle.id] = { phase: 'solved' };
    if (!isUsed || pair === undefined) continue;
    remaining -= puzzle.score;
    const key = `${pair.worldId}/${pair.areaId}`;
    const row = rows.get(key) ?? {
      ...pair,
      visitedRooms: [],
      completedTopics: [],
      earnedScore: 0,
      maxScore: 0,
    };
    row.earnedScore += puzzle.score;
    rows.set(key, row);
  }
  if (remaining > 0) throw new Error('Not enough puzzles back the score.');
  const quizAttempts: Record<string, number> = {};
  const flags: Record<string, boolean> = {};
  if (isWon) {
    for (const quiz of bundle.quizzes.all) {
      quizAttempts[quiz.id] = 1;
      flags[`quiz-passed:${quiz.id}`] = true;
    }
  }
  return { puzzles, quizAttempts, flags, rows: rows.values().toArray() };
}

// The seeded room is one the player has entered, recorded on its area's row.
export function withVisit(
  rows: readonly ProgressRow[],
  position: {
    readonly worldId: string;
    readonly areaId: string;
    readonly roomId: string;
  },
): ProgressRow[] {
  const { worldId, areaId, roomId } = position;
  const isArea = (row: ProgressRow): boolean =>
    row.worldId === worldId && row.areaId === areaId;
  const result = rows.map((row) =>
    isArea(row) && !row.visitedRooms.includes(roomId)
      ? { ...row, visitedRooms: [...row.visitedRooms, roomId] }
      : row,
  );
  if (result.some((row) => isArea(row))) return result;
  return [
    ...result,
    {
      worldId,
      areaId,
      visitedRooms: [roomId],
      completedTopics: [],
      earnedScore: 0,
      maxScore: 0,
    },
  ];
}

export function wonTopicIds(): string[] {
  return winSetTopics(bundle).map((topic) => topic.id);
}

function doesComplete(effects: readonly unknown[], topicId: string): boolean {
  return effects.some(
    (effect) =>
      typeof effect === 'object' &&
      effect !== null &&
      (effect as { kind?: unknown }).kind === 'complete-topic' &&
      (effect as { topicId?: unknown }).topicId === topicId,
  );
}

export interface ProgressSeed {
  readonly areaId: string;
  readonly completedTopics: readonly string[];
  readonly earnedScore: number;
}

interface Evidence {
  readonly puzzles: Record<string, { phase: 'solved' }>;
  readonly quizAttempts: Record<string, number>;
  readonly flags: Record<string, boolean>;
}

// One solved puzzle, or else one passed quiz, that completes the topic.
function recordTopicSource(evidence: Evidence, topicId: string): void {
  const puzzle = bundle.puzzles.all.find((entry) =>
    doesComplete(entry.onSolve, topicId),
  );
  if (puzzle !== undefined) {
    evidence.puzzles[puzzle.id] = { phase: 'solved' };
    return;
  }
  const quiz = bundle.quizzes.all.find((entry) =>
    doesComplete(entry.onPass, topicId),
  );
  if (quiz === undefined) return;
  evidence.quizAttempts[quiz.id] = 1;
  evidence.flags[`quiz-passed:${quiz.id}`] = true;
}

// Solved puzzles in the area worth at least its earned score.
function recordScoreSources(evidence: Evidence, row: ProgressSeed): void {
  const candidates = bundle.puzzles.all.filter(
    (puzzle) =>
      areaPairForTopic(bundle, puzzle.topicId)?.areaId === row.areaId &&
      isScoreable(puzzle.topicId),
  );
  let backed = 0;
  for (const puzzle of candidates) {
    if (backed >= row.earnedScore) return;
    evidence.puzzles[puzzle.id] = { phase: 'solved' };
    backed += puzzle.score;
  }
  if (backed < row.earnedScore)
    throw new Error(`Not enough puzzles back ${row.areaId}.`);
}

// Evidence for hand-written progress rows (storage-schema.md §7, §8.1).
export function evidenceForProgress(rows: readonly ProgressSeed[]): Evidence {
  const evidence: Evidence = { puzzles: {}, quizAttempts: {}, flags: {} };
  for (const row of rows) {
    for (const topicId of row.completedTopics)
      recordTopicSource(evidence, topicId);
    recordScoreSources(evidence, row);
  }
  return evidence;
}
