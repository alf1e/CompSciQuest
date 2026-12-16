// Extra rooms and items for the expanded player-facing render fixtures: the
// single-chain group's alcove, the side room's observation block, and the
// malformed and nameless card data that must print no block, no fallback name
// and no ID (plan §7 malformed cases, PF-30 and PF-37). Split from the main
// rooms card to stay under the max-lines cap; no prose contains a semicolon or
// a dash, and no ID appears in prose.
import type { Data } from './questRender';
import {
  ITEM_BROKEN_BIN,
  ITEM_BROKEN_BIN_NAME,
  ITEM_KEY,
  ITEM_LEDGER,
  ITEM_LEDGER_NAME,
  ITEM_LEDGER_TEXT,
  ITEM_NAMELESS,
  ITEM_NAMELESS_NUDGE,
  MALFORMED_EXIT_STATE,
  ROOM_ALCOVE,
  ROOM_ALCOVE_TEXT,
  ROOM_BROKEN,
  ROOM_BROKEN_TEXT,
  ROOM_EXITS,
  ROOM_SIDE,
} from './questRenderPlayerFacingSurfacesText';

export function extraRooms(): readonly Data[] {
  return [
    {
      id: ROOM_ALCOVE,
      title: 'The Alcove',
      description: ROOM_ALCOVE_TEXT,
      score: 0,
      exits: [],
    },
    {
      id: ROOM_BROKEN,
      title: 'The Broken Room',
      description: ROOM_BROKEN_TEXT,
      score: 0,
      exits: [
        {
          direction: 'east',
          targetRoomId: ROOM_EXITS,
          conditions: [],
          stateText: { open: MALFORMED_EXIT_STATE },
        },
      ],
    },
  ];
}

export function extraItems(): readonly Data[] {
  return [
    {
      id: ITEM_LEDGER,
      name: ITEM_LEDGER_NAME,
      portable: false,
      initialRoom: ROOM_SIDE,
      description: ITEM_LEDGER_TEXT,
    },
    {
      id: ITEM_NAMELESS,
      portable: true,
      initialRoom: ROOM_BROKEN,
      lockable: true,
      locked: true,
      unlockedBy: [ITEM_KEY],
      unlockNudge: ITEM_NAMELESS_NUDGE,
    },
    {
      id: ITEM_BROKEN_BIN,
      name: ITEM_BROKEN_BIN_NAME,
      portable: false,
      initialRoom: ROOM_BROKEN,
      targetedPuts: [
        { roomId: ROOM_BROKEN, speaksItemText: true, effects: [] },
      ],
    },
  ];
}
