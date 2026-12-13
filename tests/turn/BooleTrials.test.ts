// BSP-07 to BSP-11: the AND, OR and NOT trial producers. Every case drives
// the real verb table and handler through an in-memory bundle and state.
import { describe, expect, it } from 'vitest';
import { loadVerbTable } from '../fixtures/parser';
import {
  AND_LEFT,
  AND_RIGHT,
  booleBundle,
  booleItems,
  booleState,
  type BooleItemKey,
  FIXED_USE_REFUSAL,
  LEFT_BELL_ID,
  KETTLE_ID,
  LEFT_BELL_SUCCESS,
  LEFT_BURNER_ID,
  NOT_SIGN,
  OR_BURNER,
  OR_BURNER_SUCCESS,
  PRESS_ANVIL_ID,
  RIGHT_BURNER_ID,
  RIGHT_BELL_ID,
  RIGHT_BELL_SUCCESS,
  ROOM_BACK_STAIRS,
  ROOM_ENTRANCE_HALL,
  ROOM_SERVANTS_HALL,
  runBooleCommand,
  SIGN_ID,
  SIGN_SUCCESS,
  UNRELATED_FLAG,
} from '../fixtures/booleProducers';

interface SimpleUseCase {
  readonly id: string;
  readonly raw: string;
  readonly item: BooleItemKey;
  readonly itemId: string;
  readonly roomId: string;
  readonly flag: string;
  readonly reply: string;
}

const SIMPLE_USE_CASES: readonly SimpleUseCase[] = [
  {
    id: 'BSP-07',
    raw: 'use left bell cord',
    item: 'leftBell',
    itemId: LEFT_BELL_ID,
    roomId: ROOM_SERVANTS_HALL,
    flag: AND_LEFT,
    reply: LEFT_BELL_SUCCESS,
  },
  {
    id: 'BSP-08',
    raw: 'use right bell cord',
    item: 'rightBell',
    itemId: RIGHT_BELL_ID,
    roomId: ROOM_SERVANTS_HALL,
    flag: AND_RIGHT,
    reply: RIGHT_BELL_SUCCESS,
  },
  {
    id: 'BSP-11',
    raw: 'use the sign',
    item: 'sign',
    itemId: SIGN_ID,
    roomId: ROOM_BACK_STAIRS,
    flag: NOT_SIGN,
    reply: SIGN_SUCCESS,
  },
];

describe('Boole trial producers (BSP-07 to BSP-11)', () => {
  for (const testCase of SIMPLE_USE_CASES) {
    it(`${testCase.id}: sets only ${testCase.flag} and speaks the authored success`, async () => {
      const table = await loadVerbTable();
      const bundle = booleBundle(booleItems(testCase.item));
      const state = booleState({
        roomId: testCase.roomId,
        inventory: [testCase.itemId],
        flags: { [UNRELATED_FLAG]: true },
      });

      const run = runBooleCommand(table, testCase.raw, state, bundle);

      expect(run.messages).toEqual([testCase.reply]);
      expect(run.changedFlags).toEqual([testCase.flag]);
      expect(run.flagEvents).toEqual([{ flag: testCase.flag, value: true }]);
    });
  }

  it('BSP-09/BME-01: use left burner on kettle sets only or-burner-lit and speaks the burner message', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('leftBurner', 'kettle'));
    const state = booleState({
      roomId: ROOM_SERVANTS_HALL,
      inventory: [LEFT_BURNER_ID],
      roomInventory: { [ROOM_SERVANTS_HALL]: [KETTLE_ID] },
      flags: { [UNRELATED_FLAG]: true },
    });

    const run = runBooleCommand(
      table,
      'use left burner on kettle',
      state,
      bundle,
    );

    expect(run.messages).toEqual([OR_BURNER_SUCCESS]);
    expect(run.changedFlags).toEqual([OR_BURNER]);
    expect(run.flagEvents).toEqual([{ flag: OR_BURNER, value: true }]);
  });

  it('BME-04: a second use of the left burner on the kettle in the same state changes nothing', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('leftBurner', 'kettle'));
    const state = booleState({
      roomId: ROOM_SERVANTS_HALL,
      inventory: [LEFT_BURNER_ID],
      roomInventory: { [ROOM_SERVANTS_HALL]: [KETTLE_ID] },
      flags: { [UNRELATED_FLAG]: true },
    });

    const first = runBooleCommand(
      table,
      'use left burner on kettle',
      state,
      bundle,
    );
    expect(first.changedFlags).toEqual([OR_BURNER]);
    const second = runBooleCommand(
      table,
      'use left burner on kettle',
      state,
      bundle,
    );

    // BME-05 (lead resolution): assert the state outcome only. The exact
    // repeated-use refusal wording is pre-existing engine copy and is not
    // pinned here.
    expect(second.changedFlags).toEqual([]);
    expect(second.flagEvents).toEqual([]);
    expect(second.afterSnapshot).toBe(second.beforeSnapshot);
    expect(second.messages).toHaveLength(1);
    expect(second.messages).not.toEqual([OR_BURNER_SUCCESS]);
    expect(state.flags[OR_BURNER]).toBe(true);
  });

  it('BME-06/BSP-09-bare: a bare use of the left burner speaks its useText and sets no flag', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('leftBurner'));
    const state = booleState({
      roomId: ROOM_SERVANTS_HALL,
      inventory: [LEFT_BURNER_ID],
      flags: { [UNRELATED_FLAG]: true },
    });

    const run = runBooleCommand(table, 'use left burner', state, bundle);

    // The bare fallback speaks useText.success only (application-and-ui.md
    // §5.2). While the duplicate AUTHORED_USES burner row survives, it
    // also sets or-burner-lit, which is exactly the red this row pins.
    expect(run.messages).toEqual([OR_BURNER_SUCCESS]);
    expect(run.changedFlags).toEqual([]);
    expect(run.flagEvents).toEqual([]);
    expect(state.flags[OR_BURNER]).toBeUndefined();
    expect(run.afterSnapshot).toBe(run.beforeSnapshot);
  });

  it('BME-07: a bare burner use with or-burner-lit already set speaks useText and sets no flag', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('leftBurner'));
    const state = booleState({
      roomId: ROOM_SERVANTS_HALL,
      inventory: [LEFT_BURNER_ID],
      flags: { [OR_BURNER]: true, [UNRELATED_FLAG]: true },
    });

    const run = runBooleCommand(table, 'use left burner', state, bundle);

    // Fixture simplification: the fixture useText is one unconditional
    // line, so the lit variant's card wording is not pinned here; the
    // state contract (no flag set, no flag event) is. The surviving
    // AUTHORED_USES row re-applies the flag today, pinning the red.
    expect(run.messages).toEqual([OR_BURNER_SUCCESS]);
    expect(run.changedFlags).toEqual([]);
    expect(run.flagEvents).toEqual([]);
    expect(run.afterSnapshot).toBe(run.beforeSnapshot);
  });

  it('BME-08: use left burner on another visible target speaks the fixed refusal and sets no flag', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('leftBurner', 'pressAnvil'));
    const state = booleState({
      roomId: ROOM_SERVANTS_HALL,
      inventory: [LEFT_BURNER_ID],
      roomInventory: { [ROOM_SERVANTS_HALL]: [PRESS_ANVIL_ID] },
      flags: { [UNRELATED_FLAG]: true },
    });

    const run = runBooleCommand(
      table,
      'use left burner on press anvil',
      state,
      bundle,
    );

    expect(run.messages).toEqual([FIXED_USE_REFUSAL]);
    expect(run.changedFlags).toEqual([]);
    expect(run.afterSnapshot).toBe(run.beforeSnapshot);
    expect(state.flags[OR_BURNER]).toBeUndefined();
  });

  it('BME-09: use left burner on kettle outside the servants hall applies no targeted row', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('leftBurner', 'kettle'));
    const state = booleState({
      roomId: ROOM_ENTRANCE_HALL,
      inventory: [LEFT_BURNER_ID],
      roomInventory: { [ROOM_ENTRANCE_HALL]: [KETTLE_ID] },
      flags: { [UNRELATED_FLAG]: true },
    });

    const run = runBooleCommand(
      table,
      'use left burner on kettle',
      state,
      bundle,
    );

    expect(run.messages).toEqual([FIXED_USE_REFUSAL]);
    expect(run.changedFlags).toEqual([]);
    expect(run.afterSnapshot).toBe(run.beforeSnapshot);
    expect(state.flags[OR_BURNER]).toBeUndefined();
  });

  it('BSP-10/BME-02/BME-03: use right burner on kettle after the left re-applies or-burner-lit and changes no other flag', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('rightBurner', 'kettle'));
    const state = booleState({
      roomId: ROOM_SERVANTS_HALL,
      inventory: [RIGHT_BURNER_ID],
      roomInventory: { [ROOM_SERVANTS_HALL]: [KETTLE_ID] },
      flags: { [OR_BURNER]: true, [UNRELATED_FLAG]: true },
    });

    const run = runBooleCommand(
      table,
      'use right burner on kettle',
      state,
      bundle,
    );

    expect(run.messages).toEqual([OR_BURNER_SUCCESS]);
    // One OR flag only: the second burner re-applies the same true value.
    expect(run.flagEvents).toEqual([{ flag: OR_BURNER, value: true }]);
    expect(run.changedFlags).toEqual([]);
  });
});
