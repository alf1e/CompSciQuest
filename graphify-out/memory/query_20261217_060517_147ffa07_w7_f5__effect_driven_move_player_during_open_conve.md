---
type: "query"
date: "2026-12-17T06:05:17.020955+00:00"
question: "W7 F5: effect-driven move-player during open conversation ends session as leaving the room"
contributor: "graphify"
outcome: "useful"
source_nodes: ["isLeavingRoom(),DialogueSystem,expireNode(),endConversation(),createHazardSystem(),commandReferenceView()"]
---

# Q: W7 F5: effect-driven move-player during open conversation ends session as leaving the room

## Answer

Synthetic red tests cover F5-01 sticky node hazard, F5-02 global topic move, F5-03 non-sticky node double close. All three fail on current source because isLeavingRoom only matches go+room-entered and DialogueSystem skips the extra reaction pass via hasHandledNpcTurn; F5-03 closes with node expired. Canonical owners: DialogueSystem.react, isLeavingRoom, ConversationLifecycle.endConversation/expireNode, HazardSystem.react, EffectApplier.move-player, commandReferenceView.

## Outcome

- Signal: useful

## Source Nodes

- isLeavingRoom(),DialogueSystem,expireNode(),endConversation(),createHazardSystem(),commandReferenceView()