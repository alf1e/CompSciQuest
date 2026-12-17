// Turn-event classification for the NPC reaction seam (npcs.md §7). This is a
// read-only query over the emitted events.
import type { GameEvent } from '../../events/GameEvent';

const HANDLED_NPC_EVENT_TYPES: ReadonlySet<string> = new Set([
  'conversation-started',
  'npc-spoke',
  'conversation-ended',
  'topic-suggested',
  'node-entered',
  'node-exited',
]);

export function hasHandledNpcTurn(events: readonly GameEvent[]): boolean {
  return events.some((event) => HANDLED_NPC_EVENT_TYPES.has(event.type));
}
