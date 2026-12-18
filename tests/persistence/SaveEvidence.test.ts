// Save integrity against saves that agree with themselves (storage-schema.md
// §7, §8.1). Each case edits an honest save the way a player could in a text
// editor, keeping every cross-check the first round added satisfied, and
// checks that validation rejects it or that restore clamps the value.
import { describe, expect, it } from 'vitest';
import { createSaveManager } from '../../src/application/SaveManager';
import type { SaveManager } from '../../src/application/SaveManager';
import { maxLives } from '../../src/application/saveIntegrity/contentIndex';
import { provenance } from '../../src/application/saveIntegrity/provenance';
import { createInitial } from '../../src/core/GameState';
import type { GameStateDto } from '../../src/core/GameState';
import { authoredBundle, authoredState } from '../fixtures/authored';
import {
  FixedClock,
  MemoryStorage,
  envelopeText,
} from '../fixtures/persistence';

const INVALID = { ok: false, reason: 'invalid-content' } as const;
const bundle = authoredBundle;

function manager(): SaveManager {
  return createSaveManager({
    bundle,
    storage: new MemoryStorage(),
    clock: new FixedClock(),
  });
}

function newGame(): GameStateDto {
  return createInitial(bundle).toDto();
}

function walkedTo(roomId: string): GameStateDto {
  return authoredState({ roomId }).toDto();
}

function validate(state: GameStateDto) {
  return manager().validate(envelopeText(state));
}

function restored(state: GameStateDto) {
  const saves = manager();
  const result = saves.validate(envelopeText(state));
  if (!result.ok) throw new Error(`Save rejected: ${result.reason}`);
  return saves.restore(result.dto);
}

// Moves an item from wherever the save has it into the player's hands.
function carrying(state: GameStateDto, itemId: string): GameStateDto {
  const rooms = Object.fromEntries(
    Object.entries(state.rooms).map(([ownerId, room]) => [
      ownerId,
      { inventory: room.inventory.filter((id) => id !== itemId) },
    ]),
  );
  return {
    ...state,
    rooms,
    player: { ...state.player, inventory: [...state.player.inventory, itemId] },
  };
}

// The forged win from the retest report: every puzzle solved, every quiz
// attempted and passed, every duck collected, every room visited and every
// topic complete, with the score left for restore to cap.
function forgedWin(): GameStateDto {
  const state = newGame();
  const ducks = bundle.items.all.filter((item) => item.collection === 'duck');
  return {
    ...state,
    puzzles: Object.fromEntries(
      bundle.puzzles.all.map((puzzle) => [puzzle.id, { phase: 'solved' }]),
    ),
    quizAttempts: Object.fromEntries(
      bundle.quizzes.all.map((quiz) => [quiz.id, 1]),
    ),
    flags: {
      ...state.flags,
      ...Object.fromEntries(
        bundle.quizzes.all.map((quiz) => [`quiz-passed:${quiz.id}`, true]),
      ),
      ...Object.fromEntries(
        ducks.map((duck) => [`collected:${duck.id}`, true]),
      ),
    },
    progress: bundle.areas.all.map((area) => ({
      worldId: area.worldId,
      areaId: area.id,
      visitedRooms: [...area.roomIds],
      completedTopics: bundle.specTopics
        .getByAreaId(area.worldId, area.id)
        .map((topic) => topic.id),
      earnedScore: 9999,
      maxScore: 0,
    })),
  };
}

describe('save evidence: a forged save that agrees with itself (retest 1)', () => {
  it('SAVE-EV-01: every puzzle, quiz, room and topic marked done is rejected', () => {
    expect(validate(forgedWin())).toEqual(INVALID);
  });

  it('SAVE-EV-02: a solved puzzle needs the flags its solve sets', () => {
    const puzzle = bundle.puzzles.all.find((entry) =>
      entry.onSolve.some(
        (effect) =>
          effect.kind === 'set-flag' &&
          effect.value &&
          !provenance(bundle).clearable.has(effect.flag),
      ),
    );
    if (puzzle === undefined) throw new Error('No puzzle sets a lasting flag.');
    const state = forgedWin();
    expect(
      validate({ ...state, puzzles: { [puzzle.id]: { phase: 'solved' } } }),
    ).toEqual(INVALID);
  });
});

describe('save evidence: teleport by a forged visit list (retest 2)', () => {
  it('SAVE-EV-03: a visited room no walk from the start reaches is rejected', () => {
    const state = newGame();
    const position = {
      worldId: 'world-wjec-gcse-computer-science-2025-spec',
      areaId: 'area-1-6-logical-operators',
      roomId: 'room-boole-study',
    };
    expect(
      validate({
        ...state,
        player: { ...state.player, position },
        progress: [
          ...state.progress,
          {
            worldId: position.worldId,
            areaId: position.areaId,
            visitedRooms: [position.roomId],
            completedTopics: [],
            earnedScore: 0,
            maxScore: 0,
          },
        ],
      }),
    ).toEqual(INVALID);
  });

  it('SAVE-EV-04: a room behind a gate the save shows never opened is rejected', () => {
    // The hall's up arch from the gallery needs master-set, which nothing
    // clears, so a save without it cannot have walked into the hall.
    const gallery = walkedTo('room-switch-gallery');
    const hall = {
      ...gallery,
      player: {
        ...gallery.player,
        position: { ...gallery.player.position, roomId: 'room-relay-hall' },
      },
      progress: gallery.progress.map((entry) =>
        entry.visitedRooms.includes('room-switch-gallery')
          ? {
              ...entry,
              visitedRooms: [...entry.visitedRooms, 'room-relay-hall'],
            }
          : entry,
      ),
    };
    expect(validate(gallery).ok).toBe(true);
    expect(validate(hall)).toEqual(INVALID);
    // With the gate flag, which the clock key from the dock can set in the
    // gallery, the same walk is one play could make.
    expect(
      validate({ ...hall, flags: { ...hall.flags, 'master-set': true } }).ok,
    ).toBe(true);
  });
});

describe('save evidence: free inventory (retest 3)', () => {
  const dock = 'room-relay-dock';
  const portable = bundle.items.all.find(
    (item) =>
      item.portable &&
      item.initialRoom === dock &&
      !provenance(bundle).effectMoved.has(item.id),
  );
  const fixture = bundle.items.all.find(
    (item) =>
      !item.portable &&
      item.initialRoom === dock &&
      !provenance(bundle).effectMoved.has(item.id),
  );
  if (portable === undefined || fixture === undefined)
    throw new Error('The relay dock has no plain portable item and fixture.');

  it('SAVE-EV-05: an item from a room never entered is rejected', () => {
    const state = carrying(newGame(), portable.id);
    expect(validate(state)).toEqual(INVALID);
  });

  it('SAVE-EV-06: an item taken from a room the player walked to loads', () => {
    const state = carrying(walkedTo(dock), portable.id);
    expect(validate(state).ok).toBe(true);
  });

  it('SAVE-EV-07: a fixture in the inventory is rejected', () => {
    const state = carrying(walkedTo(dock), fixture.id);
    expect(validate(state)).toEqual(INVALID);
  });
});

describe('save evidence: free flags (retest 4)', () => {
  it('SAVE-EV-08: a flag no content or engine writes is rejected', () => {
    const state = newGame();
    expect(
      validate({ ...state, flags: { ...state.flags, 'made-up': true } }),
    ).toEqual(INVALID);
  });

  it('SAVE-EV-09: a fixture opened or unlocked in a room never entered is rejected', () => {
    const state = newGame();
    for (const flag of [
      'unlocked:item-sigil-case-and',
      'open:item-sigil-case-and',
    ]) {
      expect(
        validate({ ...state, flags: { ...state.flags, [flag]: true } }),
        flag,
      ).toEqual(INVALID);
    }
  });

  it('SAVE-EV-10: a flag only a puzzle solve sets needs that puzzle solved', () => {
    const state = walkedTo('room-switch-gallery');
    expect(
      validate({ ...state, flags: { ...state.flags, 'marks-done': true } }),
    ).toEqual(INVALID);
  });
});

describe('save evidence: score floor and lives (retest 5)', () => {
  it('SAVE-EV-11: a score below every hint penalty the save shows is raised on restore', () => {
    const state = newGame();
    const forged = {
      ...state,
      progress: state.progress.map((entry) => ({
        ...entry,
        earnedScore: -9_007_199_254_740_991,
      })),
    };
    expect(restored(forged).score).toBe(0);
  });

  it('SAVE-EV-12: lives content can award above the refill cap still load', () => {
    const state = newGame();
    const most = maxLives(bundle);
    const withLives = (lives: number) => ({
      ...state,
      player: { ...state.player, lives },
    });
    expect(most).toBeGreaterThan(state.player.lives);
    expect(validate(withLives(most)).ok).toBe(true);
    expect(validate(withLives(most + 1))).toEqual(INVALID);
  });
});
