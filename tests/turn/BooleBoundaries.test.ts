// BSP-30 and BSP-31: the repeat-success and no-useText boundaries of the
// authored-use seam.
import { describe, expect, it } from 'vitest';
import {
  AUTHORED_USES,
  PUT_INTERACTIONS,
} from '../../src/core/commands/interactionTables';
import { loadContent } from '../../src/content/index';
import { loadVerbTable } from '../fixtures/parser';
import {
  AND_LEFT,
  booleBundle,
  booleItems,
  booleState,
  LEFT_BELL_ID,
  LEFT_BELL_SUCCESS,
  PRESS_REQUIREMENTS,
  ROOM_SERVANTS_HALL,
  runBooleCommand,
  UNRELATED_FLAG,
} from '../fixtures/booleProducers';
import {
  DIAL_ID,
  DIAL_ROOM_ID,
  dialItem,
  dialPrerequisiteFlags,
  useSeamBundle,
  useSeamState,
} from '../fixtures/useSeamFixtures';

describe('Boole producer boundaries (BSP-30, BSP-31)', () => {
  it('BME-44/BME-01/BME-02/BME-17: AUTHORED_USES holds no left-burner, right-burner or press-handle row', () => {
    // The accepted cards own these rows via targetedUses. While the
    // duplicate code rows survive, this is the red that pins the
    // migration; the retained bell, sign, lever, plate and dial rows are
    // code-owned and stay (BME-25 to BME-29).
    const migrated = AUTHORED_USES.filter((row) =>
      ['item-left-burner', 'item-right-burner', 'item-press-handle'].includes(
        row.itemId,
      ),
    );
    expect(migrated).toEqual([]);
  });

  it('BME-44/BME-10: PUT_INTERACTIONS holds no portrait rows and is empty', () => {
    // BME-44 lead resolution: the export stays, empty like
    // USE_INTERACTIONS, because the frame cards own the portrait puts
    // via targetedPuts.
    const portraits = PUT_INTERACTIONS.filter(
      (row) => row.itemId?.startsWith('item-portrait-') ?? false,
    );
    expect(portraits).toEqual([]);
    expect(PUT_INTERACTIONS).toEqual([]);
  });
  it('BME-40/BME-36: PRESS_REQUIREMENTS matches the authored press-handle card requires with no final-exam-passed entry', () => {
    // Expected list derived from the authored bundle, never a hand-copied
    // literal: if the card drifts, this comparison fails the fixture
    // constant instead of passing tautologically alongside it.
    const cardRequires =
      loadContent().items.getById('item-press-handle')?.targetedUses?.[0]
        ?.requires;
    if (cardRequires === undefined) {
      throw new Error(
        "Authored item 'item-press-handle' must carry targetedUses[0].requires.",
      );
    }
    expect([...PRESS_REQUIREMENTS]).toEqual([...cardRequires]);
    expect(PRESS_REQUIREMENTS).not.toContain('final-exam-passed');
  });

  it('BSP-30: a repeat simple use speaks the same success and re-applies the true flag', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('leftBell'));
    const state = booleState({
      roomId: ROOM_SERVANTS_HALL,
      inventory: [LEFT_BELL_ID],
      flags: { [AND_LEFT]: true, [UNRELATED_FLAG]: true },
    });

    const run = runBooleCommand(table, 'use left bell cord', state, bundle);

    expect(run.messages).toEqual([LEFT_BELL_SUCCESS]);
    // No `repeated` copy exists for AUTHORED_USES rows: the flag is applied
    // again and the applier publishes the same true value.
    expect(run.flagEvents).toEqual([{ flag: AND_LEFT, value: true }]);
    expect(run.changedFlags).toEqual([]);
  });

  it('BSP-31: a flag-setting authored row without useText speaks the description and sets no flag', async () => {
    const table = await loadVerbTable();
    // No Boole producer row exists at baseline, so the current branch is pinned
    // through the existing dial row: it declares a set flag and prerequisites.
    const item = dialItem(undefined);
    const state = useSeamState({
      roomId: DIAL_ROOM_ID,
      roomInventory: [DIAL_ID],
      flags: dialPrerequisiteFlags(),
    });
    const bundle = useSeamBundle([item]);

    const run = runBooleCommand(table, 'use assistance dial', state, bundle);

    expect(run.messages).toEqual([item.description]);
    expect(run.changedFlags).toEqual([]);
    expect(run.afterSnapshot).toBe(run.beforeSnapshot);
    expect(state.flags['assistance-dial-calibrated']).toBeUndefined();
  });
});
