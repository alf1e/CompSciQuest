// Fresh-game PRNG state for Game. A fresh game takes its seed from the injected
// `freshSeed` port so question order differs between new games; with no port
// it keeps the deterministic seed createInitial sets
// (storage-schema.md §3.3 invariant 7).
import type { GameState } from '../core/GameState';

export function withFreshSeed(
  fresh: GameState,
  freshSeed: (() => number) | undefined,
): GameState {
  const seed = freshSeed?.();
  if (seed !== undefined) (fresh as { rngSeed: number }).rngSeed = seed >>> 0;
  return fresh;
}
