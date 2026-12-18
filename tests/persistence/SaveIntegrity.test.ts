// Save integrity (storage-schema.md §7, §8.1). Each case edits an honest
// new-game save the way a player could in a text editor, then checks that
// validation rejects it or that restore derives the value instead of trusting
// it. All storage is in memory and the bundle is the committed catalogue.
import { describe, expect, it } from 'vitest';
import { createComposedReaction } from '../../src/application/ComposedReaction';
import { createSaveManager } from '../../src/application/SaveManager';
import type { SaveManager } from '../../src/application/SaveManager';
import { createInitial } from '../../src/core/GameState';
import type { GameStateDto } from '../../src/core/GameState';
import type { GameEvent } from '../../src/core/events/GameEvent';
import type { TurnContext } from '../../src/core/TurnContext';
import {
  authoredBundle,
  authoredGame,
  authoredState,
  readSave,
} from '../fixtures/authored';
import {
  FixedClock,
  MemoryStorage,
  asRuntime,
  envelopeText,
  scheduleText,
} from '../fixtures/persistence';
import { scheduleBundle } from '../fixtures/saveIntegrity';

const INVALID = { ok: false, reason: 'invalid-content' } as const;

function manager(bundle = authoredBundle): SaveManager {
  return createSaveManager({
    bundle,
    storage: new MemoryStorage(),
    clock: new FixedClock(),
  });
}

function newGame(): GameStateDto {
  return createInitial(authoredBundle).toDto();
}

function edited(edit: (state: GameStateDto) => GameStateDto): string {
  return envelopeText(edit(newGame()));
}

function restoredFrom(text: string, saves = manager()) {
  const result = saves.validate(text);
  if (!result.ok) throw new Error(`Save rejected: ${result.reason}`);
  return saves.restore(result.dto);
}

describe('save integrity: an honest save still loads', () => {
  it('SAVE-INT-00: a new-game save validates and restores unchanged', () => {
    const state = newGame();
    const restored = restoredFrom(envelopeText(state));
    expect(asRuntime(restored).toDto()).toEqual(state);
  });
});

describe('save integrity: numbers (writeup hacks 1 and 4)', () => {
  it('SAVE-INT-01: lives above the content maximum are rejected', () => {
    const text = edited((state) => ({
      ...state,
      player: { ...state.player, lives: 99 },
    }));
    expect(manager().validate(text)).toEqual(INVALID);
  });

  it('SAVE-INT-02: 1e999 lives (Infinity) and fractional lives are rejected', () => {
    const infinite = edited((state) => state).replace(
      '"lives":3',
      '"lives":1e999',
    );
    expect(infinite).toContain('1e999');
    expect(manager().validate(infinite)).toEqual(INVALID);
    const fraction = edited((state) => ({
      ...state,
      player: { ...state.player, lives: 2.5 },
    }));
    expect(manager().validate(fraction)).toEqual(INVALID);
  });

  it('SAVE-INT-03: negative or non-integer counters, turns and seeds are rejected', () => {
    for (const edit of [
      (state: GameStateDto) => ({ ...state, turn: -1 }),
      (state: GameStateDto) => ({ ...state, rngSeed: 2 ** 32 }),
      (state: GameStateDto) => ({ ...state, counters: { x: 0.5 } }),
    ]) {
      expect(manager().validate(edited(edit))).toEqual(INVALID);
    }
  });

  it('SAVE-INT-04: an earned score nothing in the save backs is capped on restore', () => {
    const text = edited((state) => ({
      ...state,
      progress: state.progress.map((entry) => ({
        ...entry,
        earnedScore: 9999,
      })),
    }));
    expect(restoredFrom(text).score).toBe(0);
  });

  it('SAVE-INT-05: duck flags for ducks never reached are rejected', () => {
    const ducks = authoredBundle.items.all.filter(
      (item) => item.collection === 'duck',
    );
    expect(ducks.length).toBeGreaterThan(0);
    for (const duck of ducks) {
      const text = edited((state) => ({
        ...state,
        flags: { ...state.flags, [`collected:${duck.id}`]: true },
      }));
      expect(manager().validate(text), duck.id).toEqual(INVALID);
    }
  });
});

describe('save integrity: timers (writeup hack 2)', () => {
  it('SAVE-INT-06: a timer content does not declare is rejected', () => {
    const text = edited((state) => ({
      ...state,
      schedule: [
        {
          id: 'x',
          kind: 'fuse',
          remainingTurns: 1,
          effect: { kind: 'change-lives', delta: 50, reason: 'x' },
        },
      ],
    }));
    expect(manager().validate(text)).toEqual(INVALID);
  });

  it('SAVE-INT-07: a declared timer runs its authored effect, not the saved one', () => {
    const forged = JSON.parse(scheduleText({ kind: 'daemon' })) as {
      state: { schedule: { effect: unknown }[] };
    };
    const entry = forged.state.schedule[0];
    if (entry === undefined) throw new Error('scheduleText has no timer.');
    entry.effect = { kind: 'complete-topic', topicId: 'topic-1' };
    const restored = restoredFrom(
      JSON.stringify(forged),
      manager(scheduleBundle()),
    );
    expect(restored.schedule[0]?.effect).toEqual({
      kind: 'message',
      text: 'tick',
    });
  });

  it('SAVE-INT-08: a timer ticks once per turn even when the turn runs a second reaction pass', () => {
    const state = newGame();
    let ticks = 0;
    const idle = { react: (): readonly GameEvent[] => [] };
    const react = createComposedReaction({
      scheduler: {
        tick: (): readonly GameEvent[] => {
          ticks += 1;
          return [];
        },
      },
      hazards: idle,
      npcs: idle,
      puzzles: idle,
      hints: idle,
    } as unknown as Parameters<typeof createComposedReaction>[0]);
    const context = { state } as unknown as TurnContext;
    react(context, []);
    react(context, []);
    expect(ticks).toBe(1);
    (state as { turn: number }).turn += 1;
    react(context, []);
    expect(ticks).toBe(2);
  });
});

describe('save integrity: quiz progress (writeup hack 3)', () => {
  const quizId = 'quiz-relay-prologue';
  const quiz = authoredBundle.quizzes.getById(quizId);
  if (quiz === undefined) throw new Error(`Missing ${quizId}.`);
  const firstId = quiz.questionIds[0] ?? '';
  const first = authoredBundle.questions.getById(firstId);
  const correct = first?.correctOptionIds[0] ?? 0;
  const wrong = (first?.options ?? []).findIndex(
    (_, index) => !(first?.correctOptionIds ?? []).includes(index),
  );

  // The quiz's actor stands in the switch gallery, so the save walks there.
  const atGallery = authoredState({ roomId: 'room-switch-gallery' }).toDto();

  function withQuiz(quizState: GameStateDto['quiz']): string {
    return envelopeText({
      ...atGallery,
      quiz: quizState,
      quizAttempts: { [quizId]: 1 },
    });
  }

  it('SAVE-INT-09: an honest quiz in progress loads', () => {
    const text = withQuiz({
      activeQuizId: quizId,
      questionIds: [...quiz.questionIds],
      index: 1,
      correctCount: 1,
      answers: [correct],
    });
    expect(manager().validate(text).ok).toBe(true);
  });

  it('SAVE-INT-10: a forged correct count is rejected', () => {
    for (const quizState of [
      {
        activeQuizId: quizId,
        questionIds: [...quiz.questionIds],
        index: 0,
        correctCount: 99,
        answers: [],
      },
      {
        activeQuizId: quizId,
        questionIds: [...quiz.questionIds],
        index: 1,
        correctCount: 1,
        answers: [wrong],
      },
    ]) {
      expect(manager().validate(withQuiz(quizState))).toEqual(INVALID);
    }
  });

  it('SAVE-INT-11: a quiz cut down to fewer questions is rejected', () => {
    const text = withQuiz({
      activeQuizId: quizId,
      questionIds: [firstId],
      index: 0,
      correctCount: 0,
      answers: [],
    });
    expect(manager().validate(text)).toEqual(INVALID);
  });
});

describe('save integrity: position (writeup hack 5)', () => {
  const target = 'room-boole-study';
  const area = authoredBundle.areas.all.find((entry) =>
    entry.roomIds.includes(target),
  );

  it('SAVE-INT-12: a room outside the saved area is rejected', () => {
    const text = edited((state) => ({
      ...state,
      player: {
        ...state.player,
        position: { ...state.player.position, roomId: target },
      },
    }));
    expect(manager().validate(text)).toEqual(INVALID);
  });

  it('SAVE-INT-13: a room the player has never entered is rejected', () => {
    expect(area).toBeDefined();
    const text = edited((state) => ({
      ...state,
      player: {
        ...state.player,
        position: {
          worldId: area?.worldId ?? '',
          areaId: area?.id ?? '',
          roomId: target,
        },
      },
    }));
    expect(manager().validate(text)).toEqual(INVALID);
  });
});

describe('save integrity: status (writeup hack 6)', () => {
  it('SAVE-INT-14: a stored won status is re-derived on restore', () => {
    const text = edited((state) => ({ ...state, status: 'won' }));
    expect(restoredFrom(text).status).toBe('playing');
  });

  it('SAVE-INT-15: topics marked complete without a solved puzzle or passed quiz are rejected', () => {
    const topicIds = authoredBundle.areas.all.flatMap((entry) =>
      authoredBundle.specTopics
        .getByAreaId(entry.worldId, entry.id)
        .map((topic) => topic.id),
    );
    const text = edited((state) => ({
      ...state,
      quizAttempts: {},
      progress: state.progress.map((entry) => ({
        ...entry,
        completedTopics: topicIds,
      })),
    }));
    expect(manager().validate(text)).toEqual(INVALID);
  });
});

describe('fresh game seed', () => {
  it('SAVE-INT-16: a fresh game takes its PRNG state from the injected seed port', () => {
    // The fixture's dependency type predates the port; a named object passes
    // it through without an excess-property check.
    const overrides = { freshSeed: (): number => 1234 };
    const { game, storage } = authoredGame({ overrides });
    game.newGame();
    expect(readSave(game, storage).dto.state.rngSeed).toBe(1234);
  });
});
