---
type: "query"
date: "2026-12-17T06:12:15.755321+00:00"
question: "W7 F5: where does an effect-driven or hazard move-player close an open conversation as left the room, how is duplicate close avoided, and is there a duplication or bypass?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["EffectApplier applyEntityEffect closeConversation leftRoomEvents endConversation expireNode DialogueSystem conversation-ended"]
---

# Q: W7 F5: where does an effect-driven or hazard move-player close an open conversation as left the room, how is duplicate close avoided, and is there a duplication or bypass?

## Answer

EffectApplier.applyEntityEffect move-player calls applyMovePlayer then leftRoomEvents(state, previous.roomId, effect.roomId) in ConversationLifecycle. leftRoomEvents closes through ConversationState.closeConversation, which is the single session-close transition/event helper, used by endConversation (bye, other actor, node expiry) and endQuiz. same-room move returns []. DialogueSystem no longer duplicates the leaving-room close; expireNode delegates to endConversation so an already closed session emits no node-expired event. Graph updated; no new god node, no cross-layer edge, no import cycle; isLeavingRoom export remains unused due to ConversationFlow.ts outside permitted paths.

## Outcome

- Signal: useful

## Source Nodes

- EffectApplier applyEntityEffect closeConversation leftRoomEvents endConversation expireNode DialogueSystem conversation-ended