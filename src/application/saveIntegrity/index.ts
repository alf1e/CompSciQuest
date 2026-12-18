// Save integrity owner (storage-schema.md §7, §8.1). A save is player-owned
// data, so every value is checked against content and the rest of the save,
// and every value the game can derive is derived instead of trusted.
import type { ContentBundle } from '../../content/ContentBundle';
import type { GameStateDto } from '../../core/GameState';
import { hasConsistentState } from './consistency';
import { hasValidNumbers } from './numbers';

export { normaliseState } from './normalise';

export function hasIntegrity(
  state: GameStateDto,
  bundle: ContentBundle,
): boolean {
  return hasValidNumbers(state, bundle) && hasConsistentState(state, bundle);
}
