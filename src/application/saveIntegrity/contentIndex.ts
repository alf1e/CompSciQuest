// Content lookups the save integrity checks share (storage-schema.md §8.1).
// Everything here is derived from the live bundle, never from the save.
import type { ContentBundle } from '../../content/ContentBundle';
import type { ScheduledEvent } from '../../core/scheduling/ScheduledEvent';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isScheduledEvent(value: Record<string, unknown>): boolean {
  return (
    typeof value['id'] === 'string' &&
    (value['kind'] === 'fuse' || value['kind'] === 'daemon') &&
    typeof value['remainingTurns'] === 'number' &&
    isRecord(value['effect'])
  );
}

function catalogueEntries(bundle: ContentBundle): readonly unknown[] {
  return [
    ...bundle.worlds.all,
    ...bundle.areas.all,
    ...bundle.rooms.all,
    ...bundle.items.all,
    ...bundle.actors.all,
    ...bundle.actorStates.all,
    ...bundle.conversationTopics.all,
    ...bundle.nodes.all,
    ...bundle.quizzes.all,
    ...bundle.puzzles.all,
    ...bundle.hazards.all,
    ...bundle.hints.all,
  ];
}

// Walks authored content and calls `visit` for every nested object.
function walk(value: unknown, visit: (node: Record<string, unknown>) => void) {
  const stack: unknown[] = [value];
  while (stack.length > 0) {
    const node = stack.pop();
    if (Array.isArray(node)) {
      stack.push(...(node as unknown[]));
    } else if (isRecord(node)) {
      visit(node);
      stack.push(...Object.values(node));
    }
  }
}

const scheduleCache = new WeakMap<
  ContentBundle,
  ReadonlyMap<string, ScheduledEvent>
>();

// Every timer content can register, keyed by ID. A saved timer must name one
// of these, and its effect is always taken from here, never from the save.
export function declaredScheduleEvents(
  bundle: ContentBundle,
): ReadonlyMap<string, ScheduledEvent> {
  const cached = scheduleCache.get(bundle);
  if (cached !== undefined) return cached;
  const events = new Map<string, ScheduledEvent>();
  walk(catalogueEntries(bundle), (node) => {
    if (isScheduledEvent(node) && !events.has(node['id'] as string)) {
      events.set(node['id'] as string, node as unknown as ScheduledEvent);
    }
  });
  scheduleCache.set(bundle, events);
  return events;
}

export interface TopicSources {
  // Topic ID -> puzzles whose solve completes it.
  readonly puzzles: ReadonlyMap<string, readonly string[]>;
  // Topic ID -> quizzes whose pass completes it.
  readonly quizzes: ReadonlyMap<string, readonly string[]>;
  // Topics some other content can complete. These cannot be checked.
  readonly unverifiable: ReadonlySet<string>;
}

function completedBy(value: unknown): readonly string[] {
  const topics: string[] = [];
  walk(value, (node) => {
    if (
      node['kind'] === 'complete-topic' &&
      typeof node['topicId'] === 'string'
    )
      topics.push(node['topicId']);
  });
  return topics;
}

function addSource(
  map: Map<string, string[]>,
  topicIds: readonly string[],
  sourceId: string,
): void {
  for (const topicId of topicIds) {
    const sources = map.get(topicId) ?? [];
    sources.push(sourceId);
    map.set(topicId, sources);
  }
}

export function solvedTopic(puzzle: {
  readonly topicId?: string;
}): readonly string[] {
  return puzzle.topicId === undefined ? [] : [puzzle.topicId];
}

const topicCache = new WeakMap<ContentBundle, TopicSources>();

// Where each spec topic can be completed from. Only puzzles and quizzes
// complete topics in authored content; anything else is left unchecked.
export function topicSources(bundle: ContentBundle): TopicSources {
  const cached = topicCache.get(bundle);
  if (cached !== undefined) return cached;
  const puzzles = new Map<string, string[]>();
  const quizzes = new Map<string, string[]>();
  // A solve also completes the puzzle's own topic (PuzzleSystem solveEffects).
  for (const puzzle of bundle.puzzles.all)
    addSource(
      puzzles,
      [...completedBy(puzzle.onSolve), ...solvedTopic(puzzle)],
      puzzle.id,
    );
  for (const quiz of bundle.quizzes.all)
    addSource(quizzes, completedBy(quiz.onPass), quiz.id);
  const others = [
    ...bundle.rooms.all,
    ...bundle.items.all,
    ...bundle.actors.all,
    ...bundle.actorStates.all,
    ...bundle.conversationTopics.all,
    ...bundle.nodes.all,
    ...bundle.hazards.all,
    ...bundle.hints.all,
    ...bundle.puzzles.all.map((puzzle) => puzzle.requirements),
    ...bundle.quizzes.all.map((quiz) => quiz.onFail),
  ];
  const sources: TopicSources = {
    puzzles,
    quizzes,
    unverifiable: new Set(completedBy(others)),
  };
  topicCache.set(bundle, sources);
  return sources;
}

// The most lives a player can legitimately hold: the world's starting lives or
// the largest area-completion refill, plus every life content can award on
// top. Each award is a one-off (a sampled lemonade, a destroyed cartridge).
export function maxLives(bundle: ContentBundle): number {
  let bonus = 0;
  walk(catalogueEntries(bundle), (node) => {
    if (
      node['kind'] === 'change-lives' &&
      typeof node['delta'] === 'number' &&
      node['delta'] > 0
    )
      bonus += node['delta'];
  });
  return (
    Math.max(
      0,
      ...bundle.worlds.all.map((world) => world.lives),
      ...bundle.areas.all.map((area) => area.lives),
    ) + bonus
  );
}
