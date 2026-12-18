// Schedule validation (storage-schema.md §8.1; I23/GAP-2). A saved timer must
// be well formed and must name a timer content declares.
import { describe, expect, it } from 'vitest';
import {
  FixedClock,
  MemoryStorage,
  loadSaveManager,
  makeBundle,
  malformedScheduleOverrides,
  scheduleText,
} from '../fixtures/persistence';
import { scheduleBundle } from '../fixtures/saveIntegrity';

function managerDependencies(
  storage = new MemoryStorage(),
  bundle = makeBundle(),
) {
  return { storage, clock: new FixedClock(), bundle };
}

describe('SaveManager schedule validation', () => {
  it('GAP-2: repeatEveryTurns must be absent or a number', async () => {
    const storage = new MemoryStorage();
    const manager = await loadSaveManager(
      managerDependencies(storage, scheduleBundle()),
    );
    const bad = manager.validate(
      scheduleText({ kind: 'daemon', repeatEveryTurns: '3' }),
    );
    expect(bad).toEqual({ ok: false, reason: 'invalid-shape' });
    for (const overrides of [
      { kind: 'daemon', repeatEveryTurns: 3 },
      { kind: 'daemon' },
    ]) {
      expect(manager.validate(scheduleText(overrides)).ok).toBe(true);
    }
    expect(storage.snapshot()).toEqual({});
  });

  it('I23-SCHEDULE-ID: only timers content declares are accepted', async () => {
    const storage = new MemoryStorage();
    const manager = await loadSaveManager(
      managerDependencies(storage, scheduleBundle()),
    );
    const accepted = manager.validate(scheduleText({ kind: 'daemon' }));
    expect(accepted.ok).toBe(true);
    for (const overrides of [
      { id: 'no-catalogue', kind: 'daemon' },
      { kind: 'fuse' },
      { kind: 'daemon', remainingTurns: 4 },
      { kind: 'daemon', repeatEveryTurns: 1 },
    ]) {
      const result = manager.validate(scheduleText(overrides));
      expect(result).toEqual({ ok: false, reason: 'invalid-content' });
    }
    for (const overrides of malformedScheduleOverrides()) {
      const result = manager.validate(scheduleText(overrides));
      expect(result).toEqual({ ok: false, reason: 'invalid-shape' });
    }
    expect(storage.snapshot()).toEqual({});
  });
});
