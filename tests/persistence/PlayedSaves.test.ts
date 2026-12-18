// Saves made by real play must always pass save integrity (storage-schema.md
// §8.1). A seeded bot plays the committed catalogue from a new game, picking
// commands content makes available (moves, takes, authored use and put rows,
// conversation picks and correct quiz answers), and validates the save after
// every turn. A rejected save here is a false positive in the checks.
import { describe, expect, it } from 'vitest';
import { createSaveManager } from '../../src/application/SaveManager';
import type { GameStateDto } from '../../src/core/GameState';
import { createInitial } from '../../src/core/GameState';
import { authoredBundle as bundle, authoredGame } from '../fixtures/authored';
import { FixedClock, MemoryStorage, SAVE_KEY } from '../fixtures/persistence';

const GAMES = 3;
const TURNS = 250;

function nameOf(entry: {
  readonly name?: string;
  readonly id: string;
  readonly aliases: readonly { readonly name: string }[];
}): string {
  return (entry.aliases[0]?.name ?? entry.name ?? entry.id).toLowerCase();
}

// A small linear congruential generator, so each game is repeatable.
function seeded(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value = (Math.imul(value, 1_664_525) + 1_013_904_223) >>> 0;
    return value / 2 ** 32;
  };
}

function itemsIn(state: GameStateDto, roomId: string): readonly string[] {
  const found: string[] = [];
  const owners = [roomId];
  for (let owner = owners.pop(); owner !== undefined; owner = owners.pop()) {
    const held = state.rooms[owner]?.inventory ?? [];
    found.push(...held);
    owners.push(...held);
  }
  return found;
}

function itemCommands(state: GameStateDto): readonly string[] {
  const { roomId } = state.player.position;
  const here = itemsIn(state, roomId);
  const carried = state.player.inventory;
  const commands: string[] = [];
  for (const item of bundle.items.all) {
    const isNear = here.includes(item.id) || carried.includes(item.id);
    if (item.portable && here.includes(item.id))
      commands.push(`take ${nameOf(item)}`);
    if (isNear && item.fixture !== undefined)
      commands.push(`open ${nameOf(item)}`);
    const uses = isNear
      ? (item.targetedUses ?? []).filter((row) => row.roomId === roomId)
      : [];
    for (const row of uses) {
      const target = bundle.items.getById(row.targetId ?? '');
      commands.push(
        target === undefined
          ? `use ${nameOf(item)}`
          : `use ${nameOf(item)} on ${nameOf(target)}`,
      );
    }
  }
  return commands;
}

function commandsFor(state: GameStateDto): readonly string[] {
  const { quiz } = state;
  if (quiz.activeQuizId !== undefined) {
    const question = bundle.questions.getById(
      quiz.questionIds[quiz.index] ?? '',
    );
    return [`answer ${(question?.correctOptionIds[0] ?? 0) + 1}`];
  }
  const room = bundle.rooms.getById(state.player.position.roomId);
  const talks = bundle.actors.all
    .filter(
      (actor) =>
        actor.areaId === undefined ||
        actor.areaId === state.player.position.areaId,
    )
    .map((actor) => `talk to ${nameOf(actor)}`);
  return [
    ...(room?.exits ?? []).map((exit) => exit.direction),
    ...itemCommands(state),
    ...talks,
  ];
}

type Saves = ReturnType<typeof createSaveManager>;

function play(game: number, saves: Saves): void {
  const random = seeded(game + 1);
  const { game: session, storage } = authoredGame({
    state: createInitial(bundle),
  });
  const tried = new Map<string, number>();
  for (let turn = 0; turn < TURNS; turn += 1) {
    session.save();
    const text = storage.read(SAVE_KEY) ?? '';
    expect(saves.validate(text).ok, `game ${game} turn ${turn}`).toBe(true);
    const { state } = JSON.parse(text) as { state: GameStateDto };
    if (state.status !== 'playing') return;
    const options = session.getViewData().conversation?.options ?? [];
    const commands =
      options.length > 0 && state.quiz.activeQuizId === undefined
        ? [...options.map((option) => String(option.index)), 'bye']
        : commandsFor(state);
    const key = (command: string) =>
      `${state.player.position.roomId}|${JSON.stringify(state.flags)}|${command}`;
    const fewest = Math.min(
      ...commands.map((command) => tried.get(key(command)) ?? 0),
    );
    const fresh = commands.filter(
      (command) => (tried.get(key(command)) ?? 0) === fewest,
    );
    const command = fresh[Math.floor(random() * fresh.length)] ?? 'look';
    tried.set(key(command), (tried.get(key(command)) ?? 0) + 1);
    session.submit(command);
  }
}

describe('saves made by real play', () => {
  it('SAVE-PLAY-01: every autosave of a seeded random playthrough validates', () => {
    const saves = createSaveManager({
      bundle,
      storage: new MemoryStorage(),
      clock: new FixedClock(),
    });
    for (let game = 0; game < GAMES; game += 1) play(game, saves);
  }, 120_000);
});
