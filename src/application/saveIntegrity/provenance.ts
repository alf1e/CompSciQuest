// Where each flag and each item movement can come from in authored content
// (storage-schema.md §8.1). Derived from the live bundle, never from a save.
import type { ContentBundle } from '../../content/ContentBundle';
import type { ItemDefinition } from '../../content/ItemDefinition';

// What must be true of a save for one flag write to have run: a solved
// puzzle, a passed quiz, a visited room, or nothing the save can show.
export type FlagSource =
  | { readonly kind: 'puzzle'; readonly id: string }
  | { readonly kind: 'quiz'; readonly id: string }
  | {
      readonly kind: 'room';
      readonly id: string;
      // Items the player must have carried for the write to run.
      readonly carried: readonly string[];
    }
  | { readonly kind: 'any' };

export interface Provenance {
  // Flag -> every place content writes it true.
  readonly setters: ReadonlyMap<string, readonly FlagSource[]>;
  // Flags something can write false. A flag missing here never clears.
  readonly clearable: ReadonlySet<string>;
  // Items an effect grants, transfers or removes, so they move without a take.
  readonly effectMoved: ReadonlySet<string>;
}

const ANY: FlagSource = { kind: 'any' };
const MOVES: ReadonlySet<unknown> = new Set([
  'grant-item',
  'remove-item',
  'transfer-item',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

interface Collector {
  readonly setters: Map<string, FlagSource[]>;
  readonly clearable: Set<string>;
  readonly effectMoved: Set<string>;
}

function addSetter(into: Collector, flag: string, source: FlagSource): void {
  const sources = into.setters.get(flag) ?? [];
  sources.push(source);
  into.setters.set(flag, sources);
}

function strings(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === 'string')
    : [];
}

function record(
  node: Record<string, unknown>,
  source: FlagSource,
  into: Collector,
) {
  const { kind } = node;
  if (kind === 'set-flag' && typeof node['flag'] === 'string') {
    if (node['value'] === true) addSetter(into, node['flag'], source);
    else into.clearable.add(node['flag']);
  }
  if (kind === 'claim-group-take' && typeof node['flag'] === 'string')
    addSetter(into, node['flag'], source);
  if (MOVES.has(kind) && typeof node['itemId'] === 'string')
    into.effectMoved.add(node['itemId']);
  // A condition row's reset list clears flags when the row fails.
  const reset = strings(node['reset']);
  for (const flag of reset) into.clearable.add(flag);
}

function walk(value: unknown, source: FlagSource, into: Collector): void {
  if (Array.isArray(value)) {
    for (const entry of value) walk(entry, source, into);
    return;
  }
  if (!isRecord(value)) return;
  record(value, source, into);
  for (const child of Object.values(value)) walk(child, source, into);
}

function room(id: string, carried: readonly string[]): FlagSource {
  return { kind: 'room', id, carried };
}

// An item's use, put and take rows run only in their room, with the used,
// put or taken item in hand. The rest of the card runs anywhere.
function walkItem(item: ItemDefinition, into: Collector): void {
  const { targetedUses = [], targetedPuts = [], targetedTakes = [] } = item;
  const held = item.portable ? [item.id] : [];
  for (const row of targetedUses) walk(row, room(row.roomId, held), into);
  for (const row of targetedPuts) {
    const put = row.itemId === undefined ? [] : [row.itemId];
    walk(row, room(row.roomId, put), into);
  }
  for (const row of targetedTakes) walk(row, room(row.roomId, [item.id]), into);
  walk(
    { ...item, targetedUses: [], targetedPuts: [], targetedTakes: [] },
    ANY,
    into,
  );
}

const cache = new WeakMap<ContentBundle, Provenance>();

export function provenance(bundle: ContentBundle): Provenance {
  const cached = cache.get(bundle);
  if (cached !== undefined) return cached;
  const into: Collector = {
    setters: new Map(),
    clearable: new Set(),
    effectMoved: new Set(),
  };
  for (const entry of bundle.rooms.all) walk(entry, room(entry.id, []), into);
  for (const item of bundle.items.all) walkItem(item, into);
  for (const puzzle of bundle.puzzles.all)
    walk(puzzle.onSolve, { kind: 'puzzle', id: puzzle.id }, into);
  for (const quiz of bundle.quizzes.all) {
    walk(quiz.onPass, { kind: 'quiz', id: quiz.id }, into);
    walk(quiz.onFail, ANY, into);
  }
  const others = [
    ...bundle.worlds.all,
    ...bundle.areas.all,
    ...bundle.actors.all,
    ...bundle.actorStates.all,
    ...bundle.conversationTopics.all,
    ...bundle.nodes.all,
    ...bundle.hazards.all,
    ...bundle.hints.all,
  ];
  walk(others, ANY, into);
  const result: Provenance = into;
  cache.set(bundle, result);
  return result;
}
