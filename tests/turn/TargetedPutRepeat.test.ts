// Red-first tests for targeted-put repeat semantics (matrix rows TP-REP-01 to
// TP-REP-03; targeted-puts plan §2.6). Card rows have no spoken-row guard, so a
// message-only row, a set-flag row and a destructive reward row all run again on
// the next put. REP66-02B below pins the same rule through the real Game and
// the committed authored bundle (item-frame-and speaksItemText reading the
// portrait's interactionText.success, application-and-ui.md §5.2). Every
// collaborator is injected: no authored YAML is parsed, and there is no real
// storage, clock, Math.random, network or file system.
import { describe, expect, it } from 'vitest';
import type { Effect } from '../../src/core/effects/Effect';
import {
  authoredBundle,
  authoredGame,
  authoredState,
  changedFlags,
  messageTexts as authoredMessageTexts,
  readSave,
} from '../fixtures/authored';
import { applyEffects, isMessage, putEffects } from '../fixtures/putSeam';
import {
  PUT_ITEM_ID,
  REWARD_TEXT,
  TARGET_ID,
  flagEffect,
  messageEffect,
  putRow,
  putScene,
  targetItem,
  type PutScene,
} from '../fixtures/targetedPuts';

const REPEAT_FLAG = 'repeat-put-flag';
const REPEAT_MESSAGE = 'The bin answers every offering.';

function runPut(scene: PutScene): readonly Effect[] {
  return putEffects(scene.state, scene.bundle, PUT_ITEM_ID, TARGET_ID);
}

function messageTexts(effects: readonly Effect[]): readonly string[] {
  return effects.filter(isMessage).map((effect) => effect.text);
}

describe('targeted put repeat semantics (TP-REP-01 to TP-REP-03)', () => {
  it('TP-REP-01: a message-only card row repeats on every put', () => {
    const target = targetItem([
      putRow({
        itemId: PUT_ITEM_ID,
        effects: [messageEffect(REPEAT_MESSAGE)],
      }),
    ]);
    const scene = putScene({ target });

    const first = runPut(scene);
    applyEffects(scene.state, scene.bundle, first);
    const second = runPut(scene);

    expect(messageTexts(first)).toContain(REPEAT_MESSAGE);
    expect(
      messageTexts(second),
      'there is no spoken-row guard, so the second put speaks again',
    ).toContain(REPEAT_MESSAGE);
  });

  it('TP-REP-02: a set-flag card row emits the same flag both times', () => {
    const target = targetItem([
      putRow({ itemId: PUT_ITEM_ID, effects: [flagEffect(REPEAT_FLAG)] }),
    ]);
    const scene = putScene({ target });

    const first = runPut(scene);
    applyEffects(scene.state, scene.bundle, first);
    const second = runPut(scene);

    expect(first).toContainEqual(flagEffect(REPEAT_FLAG));
    expect(second).toContainEqual(flagEffect(REPEAT_FLAG));
    applyEffects(scene.state, scene.bundle, second);
    expect(scene.state.flags[REPEAT_FLAG]).toBe(true);
  });

  it('TP-REP-03: a destructive reward row applies again for a second instance', () => {
    const target = targetItem([
      putRow({
        itemId: PUT_ITEM_ID,
        destroysItem: true,
        effects: [{ kind: 'change-lives', delta: 1, reason: 'repeat reward' }],
        text: REWARD_TEXT,
      }),
    ]);
    const scene = putScene({
      target,
      inventory: [PUT_ITEM_ID, PUT_ITEM_ID],
    });

    const first = runPut(scene);
    expect(first).toContainEqual({
      kind: 'change-lives',
      delta: 1,
      reason: 'repeat reward',
    });
    applyEffects(scene.state, scene.bundle, first);
    expect(
      scene.state.player.inventory.filter((id) => id === PUT_ITEM_ID),
      'one instance is consumed by the first put',
    ).toHaveLength(1);

    const second = runPut(scene);
    expect(second).toContainEqual({
      kind: 'change-lives',
      delta: 1,
      reason: 'repeat reward',
    });
    applyEffects(scene.state, scene.bundle, second);
    expect(scene.state.player.lives).toBe(5);
    expect(scene.state.player.inventory).not.toContain(PUT_ITEM_ID);
  });
});

const SERVANTS_HALL = 'room-servants-hall';
const AND_PORTRAIT_ID_REP66 = 'item-portrait-and';
const AND_FRAME_ID_REP66 = 'item-frame-and';
const PORTRAIT_AND_HUNG = 'portrait-and-hung';

// Expected reply derived from the generated card, never a literal here. The
// frame row speaks the put item (§5.2 putReplyText precedence:
// interactionText.success, then useText.success, then description), so the
// portrait's interactionText.success is the oracle. The real success is a
// plain string; a ConditionalText block would need selectText() against live
// state and fails this guard instead of inventing a variant choice.
function authoredPortraitSuccess(): string {
  const portrait = authoredBundle.items.getById(AND_PORTRAIT_ID_REP66);
  const frame = authoredBundle.items.getById(AND_FRAME_ID_REP66);
  const row = frame?.targetedPuts?.find(
    (entry) =>
      entry.itemId === AND_PORTRAIT_ID_REP66 && entry.roomId === SERVANTS_HALL,
  );
  if (row?.speaksItemText !== true || row.text !== undefined) {
    throw new Error(
      "Authored item 'item-frame-and' must carry a speaksItemText targetedPut row for 'item-portrait-and' in 'room-servants-hall' with no literal text.",
    );
  }
  const success = portrait?.interactionText?.success;
  if (typeof success !== 'string' || success.length === 0) {
    throw new Error(
      "Authored item 'item-portrait-and' must carry a plain-string interactionText.success for REP66-02B derivation.",
    );
  }
  return success;
}

describe('authored targetedPut repeat (REP66-02B)', () => {
  it('REP66-02B: putting the AND portrait into the AND frame twice repeats the derived interactionText.success line and keeps portrait-and-hung set', () => {
    const expected = authoredPortraitSuccess();
    const fixture = authoredGame({
      state: authoredState({
        roomId: SERVANTS_HALL,
        heldItems: [AND_PORTRAIT_ID_REP66],
      }),
    });

    const first = fixture.game.submit('put and portrait in and frame');
    expect(authoredMessageTexts(first)).toEqual([expected]);
    expect(changedFlags(first)).toContain(PORTRAIT_AND_HUNG);
    expect(
      readSave(fixture.game, fixture.storage).dto.state.flags[
        PORTRAIT_AND_HUNG
      ],
    ).toBe(true);

    const second = fixture.game.submit('put and portrait in and frame');

    // §5.2: a put row repeats on every match; there is no spoken-row guard.
    expect(authoredMessageTexts(second)).toEqual([expected]);
    expect(changedFlags(second)).toContain(PORTRAIT_AND_HUNG);
    const dto = readSave(fixture.game, fixture.storage).dto;
    expect(dto.state.flags[PORTRAIT_AND_HUNG]).toBe(true);
    expect(dto.state.rooms[SERVANTS_HALL]?.inventory).toContain(
      AND_PORTRAIT_ID_REP66,
    );
  });
});
