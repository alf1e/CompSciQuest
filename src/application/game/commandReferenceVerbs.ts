// Templates, descriptions, fixed order and the six-entry cap for the
// sidebar command reference. This module owns only how available verbs are
// presented; which verbs are available is decided by the builder that feeds
// it, reusing the single-owner predicates the handlers use.
import type {
  CommandReferenceEntry,
  CommandReferenceView,
} from '../GameViewData';

export type ReferenceMode =
  | { readonly kind: 'ended' }
  | { readonly kind: 'conversation'; readonly topicCount: number }
  | { readonly kind: 'quiz'; readonly optionCount: number }
  | {
      readonly kind: 'normal';
      readonly available: ReadonlySet<string>;
      readonly directions: readonly string[];
    };

type ReferenceVerb =
  | 'talk-to'
  | 'examine'
  | 'take'
  | 'use'
  | 'put'
  | 'unlock'
  | 'open'
  | 'close'
  | 'show'
  | 'drop';

// Fixed presentation order for normal play. Directions sit between drop
// and look, in authored exit order, and each consumes one cap slot.
const VERB_ORDER: readonly ReferenceVerb[] = [
  'talk-to',
  'examine',
  'take',
  'use',
  'put',
  'unlock',
  'open',
  'close',
  'show',
  'drop',
];

const VERB_DESCRIPTIONS: Readonly<Record<ReferenceVerb, string>> = {
  'talk-to': 'talk to someone here',
  examine: 'look closely at something here',
  take: 'pick up something here',
  use: 'use something here',
  put: 'put something somewhere here',
  unlock: 'unlock something here',
  open: 'open something here',
  close: 'close something here',
  show: 'show something to someone here',
  drop: 'drop something carried here',
};

const CAP = 6;

function verbEntry(
  command: string,
  description: string,
): CommandReferenceEntry {
  return { command, description };
}

function coreEntries(): CommandReferenceEntry[] {
  return [
    verbEntry('look', 'see the room again'),
    verbEntry('inventory', 'see what you are carrying'),
  ];
}

function cappedNormalView(
  available: ReadonlySet<string>,
  directions: readonly string[],
): CommandReferenceView {
  const entries: CommandReferenceEntry[] = [];
  for (const verb of VERB_ORDER) {
    if (available.has(verb)) {
      entries.push(verbEntry(`${verb} `, VERB_DESCRIPTIONS[verb]));
    }
  }
  for (const direction of directions) {
    entries.push(verbEntry(direction, `go ${direction}`));
  }
  entries.push(...coreEntries());
  return {
    groups:
      entries.length === 0
        ? []
        : [{ heading: 'Here', entries: entries.slice(0, CAP) }],
    truncated: entries.length > CAP,
  };
}

export function verbIndexView(mode: ReferenceMode): CommandReferenceView {
  switch (mode.kind) {
    case 'ended': {
      return {
        groups: [{ heading: 'Here', entries: coreEntries() }],
        truncated: false,
      };
    }
    case 'conversation': {
      const entries: CommandReferenceEntry[] = [];
      if (mode.topicCount > 0) {
        entries.push(verbEntry(`1-${mode.topicCount}`, 'select a line'));
      }
      entries.push(verbEntry('bye', 'end the conversation'));
      return {
        groups: [{ heading: 'Talking', entries }],
        truncated: false,
      };
    }
    case 'quiz': {
      if (mode.optionCount <= 0) {
        return { groups: [], truncated: false };
      }
      return {
        groups: [
          {
            heading: 'Talking',
            entries: [
              verbEntry(`1-${mode.optionCount}`, 'answer with a bare number'),
              verbEntry('answer ', 'answer with the answer form'),
            ],
          },
        ],
        truncated: false,
      };
    }
    case 'normal': {
      return cappedNormalView(mode.available, mode.directions);
    }
  }
}
