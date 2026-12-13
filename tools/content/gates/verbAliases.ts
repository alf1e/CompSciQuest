// Verb-alias gate: meaning checks for the per-item `verbAliases` field
// (plan §5.1/§5.3, areas.md §7, content-toolchain.md §4). The schema shape
// owns structure and types only; this gate owns the verb charset, canonical
// collisions, the pattern enum, companion coherence, interaction-row
// warrants and duplicate verbs. Re-exported from ./common.ts, beside the
// targetedUses/targetedPuts checks it mirrors.

import type { Finding, ParsedCardSet } from '../contracts.ts';
import {
  AUTHORED_USES,
  PUT_INTERACTIONS,
} from '../../../src/core/commands/interactionTables.ts';
import type {
  AuthoredUseInteraction,
  PutInteraction,
} from '../../../src/core/commands/interactionTables.ts';
import {
  COMMAND_TABLE,
  DIRECTIONS,
} from '../../../src/core/commands/CommandTable.ts';
import { tokenize } from '../../../src/core/commands/Tokenizer.ts';
import {
  asObjectArray,
  asText,
  collection,
  finding,
  idsOf,
  type CardEntry,
} from './cardEntries.ts';

// Optional code-table override, mirroring InteractionGraphSources in
// ../graph/tables.ts: an injected list replaces the real table list.
export interface VerbAliasTableOverride {
  readonly authoredUses?: readonly AuthoredUseInteraction[];
  readonly putInteractions?: readonly PutInteraction[];
}

const PATTERNS: ReadonlySet<string> = new Set([
  'bare',
  'onTarget',
  'wrappedIn',
  'impliedTarget',
  'impliedItem',
]);

// The verb charset (plan §10): 1-2 tokens joined by single spaces, each
// token lower-case a-z with single hyphens only between letters.
const VERB_CHARSET = /^[a-z]+(?:-[a-z]+)*(?: [a-z]+(?:-[a-z]+)*)?$/u;

// Canonical single tokens a content verb may not re-scope per item: every
// COMMAND_TABLE verb and single-token alias, plus direction names and
// shortcuts (COMMAND_TABLE is the single owner, so this cannot drift).
const CANONICAL_TOKENS: ReadonlySet<string> = new Set([
  ...COMMAND_TABLE.flatMap((spec) => [spec.verb, ...spec.aliases]),
  ...DIRECTIONS.flatMap((direction) => [direction.name, direction.shortcut]),
]);

// Canonical multiword alias phrases from the same table.
const CANONICAL_PHRASES: ReadonlySet<string> = new Set(
  COMMAND_TABLE.flatMap((spec) =>
    spec.aliases.filter((alias) => alias.includes(' ')),
  ),
);

// Tokenised collision check (plan §5.3): a single tokenised verb may not be
// a canonical verb, alias or direction token. A multiword verb whose first
// token is `turn` is allowed only as the literal phrase `turn on` (authored
// `turn-on` tokenises to the same phrase); a canonical multiword phrase, or
// a multiword verb opening on a canonical token, collides the same way.
function hasCanonicalCollision(verbTokens: readonly string[]): boolean {
  const [first] = verbTokens;
  if (first === undefined) return false;
  if (verbTokens.length === 1) return CANONICAL_TOKENS.has(first);
  const phrase = verbTokens.join(' ');
  return (
    phrase !== 'turn on' &&
    (first === 'turn' ||
      CANONICAL_PHRASES.has(phrase) ||
      CANONICAL_TOKENS.has(first))
  );
}

interface AliasContext {
  readonly itemsById: ReadonlyMap<string, CardEntry>;
  readonly itemIds: ReadonlySet<string>;
  readonly authoredUses: readonly AuthoredUseInteraction[];
  readonly putInteractions: readonly PutInteraction[];
}

type Push = (message: string) => void;

// Companion coherence (plan §5.1/§5.3): `targetId` is required exactly for
// `impliedTarget`, `itemId` exactly for `impliedItem`, and neither for the
// other patterns. Returns the required companion value, or '' when the
// pattern requires none or the required one is missing.
function companionFindings(
  push: Push,
  declaringId: string,
  verb: string,
  pattern: string,
  entryData: Record<string, unknown>,
): string {
  const hasTarget = Object.hasOwn(entryData, 'targetId');
  const hasItem = Object.hasOwn(entryData, 'itemId');
  const targetId = asText(entryData['targetId']);
  const itemId = asText(entryData['itemId']);
  const label = `verbAliases entry '${verb}' on '${declaringId}'`;
  let required = '';
  if (pattern === 'impliedTarget') {
    required = targetId;
    if (targetId.length === 0) {
      push(`${label} with pattern 'impliedTarget' requires a targetId`);
    }
    if (hasItem) {
      push(`${label} with pattern 'impliedTarget' must not carry an itemId`);
    }
  } else if (pattern === 'impliedItem') {
    required = itemId;
    if (itemId.length === 0) {
      push(`${label} with pattern 'impliedItem' requires an itemId`);
    }
    if (hasTarget) {
      push(`${label} with pattern 'impliedItem' must not carry a targetId`);
    }
  } else if (hasTarget || hasItem) {
    push(
      `${label} with pattern '${pattern}' must not carry a targetId or an itemId`,
    );
  }
  return required;
}

// `command` defaults to `use`; `put` is allowed only with `impliedTarget`,
// and any other value is unknown.
function commandFindings(
  push: Push,
  declaringId: string,
  verb: string,
  pattern: string,
  entryData: Record<string, unknown>,
): void {
  if (!Object.hasOwn(entryData, 'command')) return;
  const command = asText(entryData['command']);
  const label = `verbAliases entry '${verb}' on '${declaringId}'`;
  if (command !== 'use' && command !== 'put') {
    push(`${label} names unknown command '${command}'`);
  } else if (command === 'put' && pattern !== 'impliedTarget') {
    push(`${label} uses command 'put' outside pattern 'impliedTarget'`);
  }
}

function hasTargetedUseTo(
  item: CardEntry | undefined,
  targetId: string,
): boolean {
  return (
    item !== undefined &&
    asObjectArray(item.data['targetedUses']).some(
      (row) => asText(row['targetId']) === targetId,
    )
  );
}

// `impliedTarget` warrant (plan §5.3, corrected reading): a card
// targetedUses row on the declaring item, a card targetedPuts row on the
// target naming the declaring item, or an EXACT (itemId, targetId) pair in
// a code table. A bare (targetless) code-table row never warrants, and
// bare `useText` on the declaring item never warrants either.
function isImpliedTargetWarranted(
  context: AliasContext,
  declaring: CardEntry,
  declaringId: string,
  targetId: string,
): boolean {
  const target = context.itemsById.get(targetId);
  return (
    hasTargetedUseTo(declaring, targetId) ||
    (target !== undefined &&
      asObjectArray(target.data['targetedPuts']).some(
        (row) => asText(row['itemId']) === declaringId,
      )) ||
    context.authoredUses.some(
      (row) => row.itemId === declaringId && row.targetId === targetId,
    ) ||
    context.putInteractions.some(
      (row) => row.itemId === declaringId && row.targetId === targetId,
    )
  );
}

// `impliedItem` warrant: only a card targetedUses row on the companion item
// targeting the declaring item. No code-table row warrants this pattern.
function isImpliedItemWarranted(
  context: AliasContext,
  declaringId: string,
  itemId: string,
): boolean {
  return hasTargetedUseTo(context.itemsById.get(itemId), declaringId);
}

function warrantFindings(
  push: Push,
  context: AliasContext,
  item: CardEntry,
  declaringId: string,
  verb: string,
  pattern: string,
  companionId: string,
): void {
  if (companionId.length === 0) return;
  const label = `verbAliases entry '${verb}' on '${declaringId}'`;
  if (!context.itemIds.has(companionId)) {
    push(`${label} names '${companionId}', which is no declared item`);
    return;
  }
  if (
    pattern === 'impliedTarget' &&
    !isImpliedTargetWarranted(context, item, declaringId, companionId)
  ) {
    push(
      `${label} with pattern 'impliedTarget' target '${companionId}' has no matching targetedUses, targetedPuts or code-table interaction row`,
    );
  } else if (
    pattern === 'impliedItem' &&
    !isImpliedItemWarranted(context, declaringId, companionId)
  ) {
    push(
      `${label} with pattern 'impliedItem' item '${companionId}' has no targetedUses row targeting '${declaringId}'`,
    );
  }
}

function entryFindings(
  push: Push,
  context: AliasContext,
  item: CardEntry,
  declaringId: string,
  entryData: Record<string, unknown>,
  seenVerbs: Set<string>,
): void {
  const verb = asText(entryData['verb']);
  const pattern = asText(entryData['pattern']);
  const label = `verbAliases entry '${verb}' on '${declaringId}'`;
  const verbTokens = tokenize(verb);
  if (!VERB_CHARSET.test(verb)) {
    push(
      `${label} has a verb outside the a-z charset: one or two tokens of lower-case letters joined by single spaces or single hyphens between letters`,
    );
  }
  if (hasCanonicalCollision(verbTokens)) {
    push(
      `${label} collides with a canonical verb, alias or direction token and stays reserved`,
    );
  }
  // One finding per repeated verb on the item, on the tokenised phrase so
  // `turn on` and `turn-on` count as the same declared verb.
  const verbKey = verbTokens.join(' ');
  if (verbKey.length > 0) {
    if (seenVerbs.has(verbKey)) {
      push(
        `${label} repeats verb '${verb}' on '${declaringId}'; each item declares a verb at most once`,
      );
    }
    seenVerbs.add(verbKey);
  }
  if (!PATTERNS.has(pattern)) {
    push(`${label} names unknown pattern '${pattern}'`);
    commandFindings(push, declaringId, verb, pattern, entryData);
    return;
  }
  const companionId = companionFindings(
    push,
    declaringId,
    verb,
    pattern,
    entryData,
  );
  commandFindings(push, declaringId, verb, pattern, entryData);
  warrantFindings(push, context, item, declaringId, verb, pattern, companionId);
}

// Meaning checks for the `verbAliases` field on every item card. `tables`
// optionally replaces the real AUTHORED_USES/PUT_INTERACTIONS lists for the
// impliedTarget code-table warrant; omitting a list keeps the real table.
export function verbAliasFindings(
  cards: ParsedCardSet,
  tables?: VerbAliasTableOverride,
): readonly Finding[] {
  const items = collection(cards, 'items');
  const context: AliasContext = {
    itemsById: new Map(
      items.map((item) => [asText(item.data['id']), item] as const),
    ),
    itemIds: idsOf(items),
    authoredUses: tables?.authoredUses ?? AUTHORED_USES,
    putInteractions: tables?.putInteractions ?? PUT_INTERACTIONS,
  };
  const found: Finding[] = [];
  for (const item of items) {
    const declaringId = asText(item.data['id']);
    const push: Push = (message) => {
      found.push(finding(item.path, item.entry, message, 'content-ids'));
    };
    const seenVerbs = new Set<string>();
    const aliasEntries = asObjectArray(item.data['verbAliases']);
    for (const entryData of aliasEntries) {
      entryFindings(push, context, item, declaringId, entryData, seenVerbs);
    }
  }
  return found;
}
