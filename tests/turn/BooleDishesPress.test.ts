// BSP-23 to BSP-29: the XOR one-course takes and the system-prompt press.
import { describe, expect, it } from 'vitest';
import { authoredBundle, authoredState } from '../fixtures/authored';
import { loadVerbTable } from '../fixtures/parser';
import {
  booleBundle,
  booleItem,
  booleItems,
  booleState,
  FIXED_USE_REFUSAL,
  GENERIC_TAKE_REFUSAL,
  ownerOf,
  PRESS_ANVIL_ID,
  PRESS_BLOCKED,
  PRESS_HANDLE_ID,
  PRESS_REQUIREMENTS,
  PRESS_SUCCESS,
  PRESS_WARMED,
  pressRequirementFlags,
  PROMPT_PRESS_ID,
  PUDDING_BLOCKED,
  PUDDING_ID,
  ROOM_BACK_STAIRS,
  ROOM_PROMPT_PRESS,
  runBooleCommand,
  SOUP_BLOCKED,
  SOUP_ID,
  SOUP_REFUSAL_TEXT,
  TAKEN,
  XOR_ONE_DISH,
} from '../fixtures/booleProducers';

function trayState(): ReturnType<typeof booleState> {
  return booleState({
    roomId: ROOM_BACK_STAIRS,
    roomInventory: { [ROOM_BACK_STAIRS]: [SOUP_ID, PUDDING_ID] },
  });
}

describe('XOR one-course takes (BSP-23 to BSP-26)', () => {
  it('BSP-23: taking the soup first sets xor-one-dish and transfers only the soup', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('soup', 'pudding'));
    const state = trayState();

    const run = runBooleCommand(table, 'take soup', state, bundle);

    expect(run.changedFlags).toEqual([XOR_ONE_DISH]);
    expect(run.messages).toEqual([TAKEN]);
    expect(ownerOf(state, SOUP_ID)).toBe('player');
    expect(ownerOf(state, PUDDING_ID)).toBe(ROOM_BACK_STAIRS);
  });

  it('BSP-24: taking the pudding first sets xor-one-dish and transfers only the pudding', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('soup', 'pudding'));
    const state = trayState();

    const run = runBooleCommand(table, 'take pudding', state, bundle);

    expect(run.changedFlags).toEqual([XOR_ONE_DISH]);
    expect(run.messages).toEqual([TAKEN]);
    expect(ownerOf(state, PUDDING_ID)).toBe('player');
    expect(ownerOf(state, SOUP_ID)).toBe(ROOM_BACK_STAIRS);
  });

  it('BSP-25: a later soup refuses through useText.blocked, then refusalText, then the generic line', async () => {
    const table = await loadVerbTable();
    const variants = [
      {
        name: 'useText.blocked',
        item: booleItem('soup'),
        expected: SOUP_BLOCKED,
      },
      {
        name: 'refusalText',
        item: booleItem('soupRefusal'),
        expected: SOUP_REFUSAL_TEXT,
      },
      {
        name: 'generic take refusal',
        item: booleItem('soupPlain'),
        expected: GENERIC_TAKE_REFUSAL,
      },
    ] as const;

    for (const variant of variants) {
      const bundle = booleBundle([variant.item, booleItem('pudding')]);
      const state = trayState();
      const first = runBooleCommand(table, 'take pudding', state, bundle);
      expect(first.changedFlags, variant.name).toEqual([XOR_ONE_DISH]);

      const later = runBooleCommand(table, 'take soup', state, bundle);

      expect(later.messages, variant.name).toEqual([variant.expected]);
      expect(later.changedFlags, variant.name).toEqual([]);
      expect(later.afterSnapshot, variant.name).toBe(later.beforeSnapshot);
      expect(state.flags[XOR_ONE_DISH], variant.name).toBe(true);
      expect(ownerOf(state, SOUP_ID), variant.name).toBe(ROOM_BACK_STAIRS);
    }
  });

  it('BSP-26: a later pudding refuses with its authored slot and transfers nothing', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('soup', 'pudding'));
    const state = trayState();
    const first = runBooleCommand(table, 'take soup', state, bundle);
    expect(first.changedFlags).toEqual([XOR_ONE_DISH]);

    const later = runBooleCommand(table, 'take pudding', state, bundle);

    expect(later.messages).toEqual([PUDDING_BLOCKED]);
    expect(later.changedFlags).toEqual([]);
    expect(later.afterSnapshot).toBe(later.beforeSnapshot);
    expect(state.flags[XOR_ONE_DISH]).toBe(true);
    expect(ownerOf(state, PUDDING_ID)).toBe(ROOM_BACK_STAIRS);
  });
});

// PRESS66-05/06: expectations derived from the generated press-handle
// card, never literals. Blocked reads the selected text
// (`interactionText ?? useText`, the runtime precedence in
// bareCardUseEffects) and must be a plain string on the card.
function authoredPressHandle(): NonNullable<
  ReturnType<typeof authoredBundle.items.getById>
> {
  const handle = authoredBundle.items.getById(PRESS_HANDLE_ID);
  if (handle === undefined) {
    throw new Error(`Authored item '${PRESS_HANDLE_ID}' is missing.`);
  }
  return handle;
}

type PressRow = NonNullable<
  NonNullable<ReturnType<typeof authoredPressHandle>['targetedUses']>[number]
>;

function pressBareRow(): PressRow {
  const row = authoredPressHandle().targetedUses?.find(
    (entry) =>
      entry.targetId === undefined && entry.roomId === ROOM_PROMPT_PRESS,
  );
  if (row === undefined) {
    throw new Error(
      `Authored item '${PRESS_HANDLE_ID}' must carry a bare targetedUses row in '${ROOM_PROMPT_PRESS}' after regeneration.`,
    );
  }
  return row;
}

function pressPrintingMessage(row: PressRow): string {
  const message = row.effects.find((effect) => effect.kind === 'message');
  if (message === undefined || message.kind !== 'message') {
    throw new Error('The authored bare press row must carry a message effect.');
  }
  return message.text;
}

function pressBlockedText(): string {
  const handle = authoredPressHandle();
  const text = handle.interactionText ?? handle.useText;
  const blocked = text?.blocked;
  if (typeof blocked !== 'string' || blocked.length === 0) {
    throw new Error(
      `Authored item '${PRESS_HANDLE_ID}' must carry a plain-string blocked line.`,
    );
  }
  return blocked;
}

function pressRequiredFlags(
  requires: readonly string[],
): Record<string, boolean> {
  return Object.fromEntries(requires.map((flag) => [flag, true]));
}

describe('System-prompt press (BSP-27 to BSP-29)', () => {
  it('BSP-27: every requirement set warms the press and stays set', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('pressHandle', 'promptPress'));
    const state = booleState({
      roomId: ROOM_PROMPT_PRESS,
      inventory: [PRESS_HANDLE_ID],
      roomInventory: { [ROOM_PROMPT_PRESS]: [PROMPT_PRESS_ID] },
      flags: pressRequirementFlags(),
    });

    const run = runBooleCommand(
      table,
      'use press handle on prompt press',
      state,
      bundle,
    );

    expect(run.changedFlags).toEqual([PRESS_WARMED]);
    expect(run.messages).toEqual([PRESS_SUCCESS]);
    for (const flag of PRESS_REQUIREMENTS) {
      expect(state.flags[flag], flag).toBe(true);
    }
  });

  it('BME-17 (authored bundle): use press handle on prompt press applies every card effect', async () => {
    const table = await loadVerbTable();
    // Expectations derived from the authored card row, not copied
    // literals: the requires seed the flags, and every effect on the
    // row must be returned by the handler and applied to state.
    const handle = authoredBundle.items.getById(PRESS_HANDLE_ID);
    const row = handle?.targetedUses?.find(
      (entry) => entry.targetId === PROMPT_PRESS_ID,
    );
    if (handle === undefined || row === undefined) {
      throw new Error(
        `Authored item '${PRESS_HANDLE_ID}' must carry a targetedUse on '${PROMPT_PRESS_ID}'.`,
      );
    }
    const requires = row.requires ?? [];
    const setFlags = row.effects.flatMap((effect) =>
      effect.kind === 'set-flag' ? [effect] : [],
    );
    const actorStates = row.effects.flatMap((effect) =>
      effect.kind === 'set-actor-state' ? [effect] : [],
    );
    const grants = row.effects.flatMap((effect) =>
      effect.kind === 'grant-item' ? [effect] : [],
    );
    const messages = row.effects.flatMap((effect) =>
      effect.kind === 'message' ? [effect.text] : [],
    );
    expect(setFlags.length).toBeGreaterThan(0);
    expect(actorStates.length).toBeGreaterThan(0);
    expect(grants.length).toBeGreaterThan(0);
    expect(messages.length).toBeGreaterThan(0);

    const state = authoredState({
      roomId: ROOM_PROMPT_PRESS,
      heldItems: [PRESS_HANDLE_ID],
      flags: Object.fromEntries(requires.map((flag) => [flag, true])),
    });
    // Preconditions: handle carried, prompt press visible in the room.
    expect(state.player.inventory).toContain(PRESS_HANDLE_ID);
    expect(state.rooms[ROOM_PROMPT_PRESS]?.inventory).toContain(
      PROMPT_PRESS_ID,
    );

    const run = runBooleCommand(
      table,
      'use press handle on prompt press',
      state,
      authoredBundle,
    );

    for (const effect of row.effects) {
      expect(run.effects, effect.kind).toContainEqual(effect);
    }
    for (const effect of setFlags) {
      expect(state.flags[effect.flag], effect.flag).toBe(effect.value);
      expect(run.flagEvents, effect.flag).toContainEqual({
        flag: effect.flag,
        value: effect.value,
      });
    }
    for (const effect of actorStates) {
      expect(state.npcs[effect.actorId]?.stateId, effect.actorId).toBe(
        effect.stateId,
      );
    }
    for (const effect of grants) {
      expect(state.player.inventory, effect.itemId).toContain(effect.itemId);
      expect(ownerOf(state, effect.itemId), effect.itemId).toBe('player');
    }
    expect(run.messages).toEqual(messages);
    // Named pins for the current card: press-warmed and boole-unmasked
    // set, npc-boole caught, system prompt granted (derived above).
    expect(state.flags[PRESS_WARMED]).toBe(true);
    expect(state.flags['boole-unmasked']).toBe(true);
    expect(state.npcs['npc-boole']?.stateId).toBe('actorstate-boole-caught');
    expect(state.player.inventory).toContain('item-boole-system-prompt');
    expect(run.changedFlags).toEqual(
      expect.arrayContaining(setFlags.map((effect) => effect.flag)),
    );
  });

  it('PRESS66-05a (authored bundle): bare use press handle with requirements unmet speaks only the blocked guidance and sets no flag', async () => {
    const table = await loadVerbTable();
    const blocked = pressBlockedText();
    const row = pressBareRow();
    const requires = row.requires ?? [];
    if (requires.length === 0) {
      throw new Error('The authored bare press row must declare its requires.');
    }
    const state = authoredState({
      roomId: ROOM_PROMPT_PRESS,
      heldItems: [PRESS_HANDLE_ID],
      flags: pressRequiredFlags(requires.slice(1)),
    });

    const run = runBooleCommand(
      table,
      'use press handle',
      state,
      authoredBundle,
    );

    expect(run.messages).toEqual([blocked]);
    expect(run.changedFlags).toEqual([]);
    expect(state.flags[PRESS_WARMED]).toBeUndefined();
  });

  it('PRESS66-05b (authored bundle): bare use press handle with all requirements met speaks only the printing message', async () => {
    const table = await loadVerbTable();
    const row = pressBareRow();
    const printing = pressPrintingMessage(row);
    const requires = row.requires ?? [];
    if (requires.length === 0) {
      throw new Error('The authored bare press row must declare its requires.');
    }
    const setFlags = row.effects.flatMap((effect) =>
      effect.kind === 'set-flag' ? [effect] : [],
    );
    expect(setFlags.length).toBeGreaterThan(0);
    const state = authoredState({
      roomId: ROOM_PROMPT_PRESS,
      heldItems: [PRESS_HANDLE_ID],
      flags: pressRequiredFlags(requires),
    });

    const run = runBooleCommand(
      table,
      'use press handle',
      state,
      authoredBundle,
    );

    for (const effect of row.effects) {
      expect(run.effects, effect.kind).toContainEqual(effect);
    }
    // Exact list equality: no neutral useText/interactionText line appends
    // after the row message.
    expect(run.messages).toEqual([printing]);
    for (const effect of setFlags) {
      expect(state.flags[effect.flag], effect.flag).toBe(effect.value);
    }
    expect(state.flags[PRESS_WARMED]).toBe(true);
    expect(state.flags['boole-unmasked']).toBe(true);
  });

  it('PRESS66-05c (authored bundle): pull press handle with requirements unmet speaks only the blocked guidance', async () => {
    const table = await loadVerbTable();
    const blocked = pressBlockedText();
    const row = pressBareRow();
    const requires = row.requires ?? [];
    if (requires.length === 0) {
      throw new Error('The authored bare press row must declare its requires.');
    }
    const state = authoredState({
      roomId: ROOM_PROMPT_PRESS,
      heldItems: [PRESS_HANDLE_ID],
      flags: pressRequiredFlags(requires.slice(1)),
    });

    const run = runBooleCommand(
      table,
      'pull press handle',
      state,
      authoredBundle,
    );

    expect(run.messages).toEqual([blocked]);
    expect(run.changedFlags).toEqual([]);
    expect(state.flags[PRESS_WARMED]).toBeUndefined();
  });

  it('PRESS66-05d (authored bundle): pull press handle with all requirements met speaks only the printing message', async () => {
    const table = await loadVerbTable();
    const row = pressBareRow();
    const printing = pressPrintingMessage(row);
    const requires = row.requires ?? [];
    if (requires.length === 0) {
      throw new Error('The authored bare press row must declare its requires.');
    }
    const state = authoredState({
      roomId: ROOM_PROMPT_PRESS,
      heldItems: [PRESS_HANDLE_ID],
      flags: pressRequiredFlags(requires),
    });

    const run = runBooleCommand(
      table,
      'pull press handle',
      state,
      authoredBundle,
    );

    expect(run.messages).toEqual([printing]);
    expect(state.flags[PRESS_WARMED]).toBe(true);
    expect(state.flags['boole-unmasked']).toBe(true);
  });

  it('BSP-28: any one missing requirement speaks the blocked line and sets nothing', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('pressHandle', 'promptPress'));

    for (const missing of PRESS_REQUIREMENTS) {
      const state = booleState({
        roomId: ROOM_PROMPT_PRESS,
        inventory: [PRESS_HANDLE_ID],
        roomInventory: { [ROOM_PROMPT_PRESS]: [PROMPT_PRESS_ID] },
        flags: pressRequirementFlags([missing]),
      });

      const run = runBooleCommand(
        table,
        'use press handle on prompt press',
        state,
        bundle,
      );

      expect(run.messages, missing).toEqual([PRESS_BLOCKED]);
      expect(run.changedFlags, missing).toEqual([]);
      expect(run.afterSnapshot, missing).toBe(run.beforeSnapshot);
      expect(state.flags[PRESS_WARMED], missing).toBeUndefined();
      expect(state.flags[missing], missing).toBeUndefined();
      const others = PRESS_REQUIREMENTS.filter((flag) => flag !== missing);
      for (const other of others) {
        expect(state.flags[other], other).toBe(true);
      }
    }
  });

  it('BSP-29: the handle on another visible target keeps the fixed refusal and sets no flag', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(
      booleItems('pressHandle', 'promptPress', 'pressAnvil'),
    );
    const state = booleState({
      roomId: ROOM_PROMPT_PRESS,
      inventory: [PRESS_HANDLE_ID],
      roomInventory: {
        [ROOM_PROMPT_PRESS]: [PROMPT_PRESS_ID, PRESS_ANVIL_ID],
      },
      flags: pressRequirementFlags(),
    });

    const run = runBooleCommand(
      table,
      'use press handle on press anvil',
      state,
      bundle,
    );

    expect(run.messages).toEqual([FIXED_USE_REFUSAL]);
    expect(run.changedFlags).toEqual([]);
    expect(run.afterSnapshot).toBe(run.beforeSnapshot);
    expect(state.flags[PRESS_WARMED]).toBeUndefined();
  });

  it('BME-19/BSP-28-final-exam: final-exam-passed does not substitute for quiz-passed:quiz-compound-rows', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('pressHandle', 'promptPress'));
    const state = booleState({
      roomId: ROOM_PROMPT_PRESS,
      inventory: [PRESS_HANDLE_ID],
      roomInventory: { [ROOM_PROMPT_PRESS]: [PROMPT_PRESS_ID] },
      flags: {
        ...pressRequirementFlags(['quiz-passed:quiz-compound-rows']),
        'final-exam-passed': true,
      },
    });

    const run = runBooleCommand(
      table,
      'use press handle on prompt press',
      state,
      bundle,
    );

    expect(run.messages).toEqual([PRESS_BLOCKED]);
    expect(run.changedFlags).toEqual([]);
    expect(run.afterSnapshot).toBe(run.beforeSnapshot);
    expect(state.flags[PRESS_WARMED]).toBeUndefined();
    expect(state.flags['final-exam-passed']).toBe(true);
  });

  it('BME-22: a second press use in the same run changes no state', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('pressHandle', 'promptPress'));
    const state = booleState({
      roomId: ROOM_PROMPT_PRESS,
      inventory: [PRESS_HANDLE_ID],
      roomInventory: { [ROOM_PROMPT_PRESS]: [PROMPT_PRESS_ID] },
      flags: pressRequirementFlags(),
    });

    const first = runBooleCommand(
      table,
      'use press handle on prompt press',
      state,
      bundle,
    );
    expect(first.changedFlags).toEqual([PRESS_WARMED]);
    const second = runBooleCommand(
      table,
      'use press handle on prompt press',
      state,
      bundle,
    );

    // BME-05: state outcome only here. The exact repeated targeted-use
    // reply is pinned once by W7C-21 in RepeatedFeedback.test.ts (§5.4).
    expect(second.changedFlags).toEqual([]);
    expect(second.flagEvents).toEqual([]);
    expect(second.afterSnapshot).toBe(second.beforeSnapshot);
    expect(second.messages).toHaveLength(1);
    expect(second.messages).not.toEqual([PRESS_SUCCESS]);
    expect(state.flags[PRESS_WARMED]).toBe(true);
  });

  it('BSP-32/BME-21 (PRESS66-06): a bare use of the press handle speaks blocked unmet and only the row message when met', async () => {
    const table = await loadVerbTable();
    const bundle = booleBundle(booleItems('pressHandle', 'promptPress'));
    // PRESS66-06: the fixture handle now mirrors the authored bare row
    // (same requires, effects incl. the printing message), so the bare
    // form no longer reaches the fallback. PRESS_BARE_USE stays as the
    // fixture useText.success to prove no derived line appends: unmet
    // speaks PRESS_BLOCKED only, met speaks PRESS_SUCCESS only.
    const unmet = booleState({
      roomId: ROOM_PROMPT_PRESS,
      inventory: [PRESS_HANDLE_ID],
      roomInventory: { [ROOM_PROMPT_PRESS]: [PROMPT_PRESS_ID] },
      flags: pressRequirementFlags([PRESS_REQUIREMENTS[0]]),
    });
    const blockedRun = runBooleCommand(
      table,
      'use press handle',
      unmet,
      bundle,
    );
    expect(blockedRun.messages, 'unmet').toEqual([PRESS_BLOCKED]);
    expect(blockedRun.changedFlags, 'unmet').toEqual([]);
    expect(blockedRun.afterSnapshot, 'unmet').toBe(blockedRun.beforeSnapshot);
    expect(unmet.flags[PRESS_WARMED], 'unmet').toBeUndefined();

    const met = booleState({
      roomId: ROOM_PROMPT_PRESS,
      inventory: [PRESS_HANDLE_ID],
      roomInventory: { [ROOM_PROMPT_PRESS]: [PROMPT_PRESS_ID] },
      flags: pressRequirementFlags(),
    });
    const metRun = runBooleCommand(table, 'use press handle', met, bundle);
    expect(metRun.messages, 'met').toEqual([PRESS_SUCCESS]);
    expect(metRun.changedFlags, 'met').toEqual([PRESS_WARMED]);
    expect(met.flags[PRESS_WARMED], 'met').toBe(true);
  });
});
