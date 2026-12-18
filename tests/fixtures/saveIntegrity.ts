// Fixtures for save integrity (storage-schema.md §7, §8.1): saves that
// describe a state play can reach, built on the persistence stubs.
import type { ContentBundle } from '../../src/content/ContentBundle';
import type { GameStateDto } from '../../src/core/GameState';
import { catalogueOf, makeBundle, makeStateDto } from './persistence';

// Progress for a run that has only entered the start room. A validated save
// must have entered the room it stands in (storage-schema.md §8.1).
export function startProgress(): GameStateDto['progress'] {
  return [
    {
      worldId: 'world-stub',
      areaId: 'area-stub',
      visitedRooms: ['room-stub-start'],
      completedTopics: [],
      earnedScore: 0,
      maxScore: 10,
    },
  ];
}

// A save's status is derived on restore (storage-schema.md §7), so an end
// state must be one play can reach: no lives left is lost, and the only
// covered topic complete with its quiz passed is won.
export function endStateDto(status: 'won' | 'lost'): GameStateDto {
  const base = makeStateDto({ status });
  return status === 'lost'
    ? { ...base, player: { ...base.player, lives: 0 } }
    : { ...base, flags: { 'quiz-passed:quiz-1': true } };
}

// makeBundle() plus one hazard that declares the timer scheduleText() saves.
// A saved timer must name a timer content can register (storage-schema.md
// §8.1).
export function scheduleBundle(): ContentBundle {
  const base = makeBundle();
  return {
    ...base,
    hazards: catalogueOf([
      {
        id: 'hazard-schedule',
        trigger: { kind: 'on-schedule', eventId: 'entry-1' },
        when: { kind: 'all', of: [] },
        effects: [],
        schedule: {
          id: 'entry-1',
          kind: 'daemon',
          remainingTurns: 1,
          repeatEveryTurns: 3,
          effect: { kind: 'message', text: 'tick' },
        },
      },
    ]),
  };
}
