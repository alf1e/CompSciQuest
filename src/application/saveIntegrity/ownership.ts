// Who holds an item in a save, and the room or holder outside any containers.
import type { ContentBundle } from '../../content/ContentBundle';
import type { GameStateDto } from '../../core/GameState';

const MAX_OWNER_DEPTH = 8;

export function ownerOf(
  state: GameStateDto,
  itemId: string,
): string | undefined {
  if (state.player.inventory.includes(itemId)) return 'player';
  for (const [actorId, npc] of Object.entries(state.npcs))
    if (npc.inventory.includes(itemId)) return actorId;
  for (const [ownerId, room] of Object.entries(state.rooms))
    if (room.inventory.includes(itemId)) return ownerId;
  return undefined;
}

// Follows containers outwards to the room (or holder) that has the item.
export function enclosingLocation(
  state: GameStateDto,
  bundle: ContentBundle,
  ownerId: string,
): string | undefined {
  let current: string | undefined = ownerId;
  for (let depth = 0; depth < MAX_OWNER_DEPTH; depth += 1) {
    if (current === undefined || bundle.items.getById(current) === undefined)
      return current;
    current = ownerOf(state, current);
  }
  return undefined;
}
