// An item away from where content starts it must have been moved in play
// (storage-schema.md §8.1): it can be carried, it started somewhere the
// player reached, and it now rests in a room the player has entered.
import { canReach, type Evidence } from './evidence';
import { enclosingLocation, ownerOf } from './ownership';

function isInVisitedPlace(evidence: Evidence, ownerId: string): boolean {
  const place = enclosingLocation(evidence.state, evidence.bundle, ownerId);
  return place === undefined
    ? false
    : evidence.bundle.rooms.getById(place) === undefined ||
        evidence.visited.has(place);
}

export function hasPlausibleItems(evidence: Evidence): boolean {
  return evidence.bundle.items.all.every((item) => {
    const owner = ownerOf(evidence.state, item.id);
    // Grants, transfers and removals move items by authored effect.
    return (
      owner === undefined ||
      owner === item.initialRoom ||
      evidence.provenance.effectMoved.has(item.id) ||
      (item.portable &&
        canReach(evidence, item.initialRoom) &&
        isInVisitedPlace(evidence, owner))
    );
  });
}
