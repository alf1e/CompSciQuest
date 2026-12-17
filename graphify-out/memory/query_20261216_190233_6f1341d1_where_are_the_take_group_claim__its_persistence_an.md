---
type: "query"
date: "2026-12-16T19:02:33.012908+00:00"
question: "Where are the take-group claim, its persistence and the command-reference predicate implemented?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["takeInteraction(),takeGate(),claimedGroupTakes,hasClaimedGroupTake(),isTakeAllowed(),itemCandidates(),GameStateDto,stateToDto(),createFromDto(),SaveManager,.restore()"]
---

# Q: Where are the take-group claim, its persistence and the command-reference predicate implemented?

## Answer

takeInteraction() in src/core/commands/InteractionRules.ts:L573 owns the group rule; takeGate()/claimedGroupTakes/hasClaimedGroupTake()/markGroupTakeClaimed()/isTakeAllowed() live in src/core/commands/verbs/itemHandlers.ts; GameStateDto/stateToDto/createFromDto in src/core/GameState.ts carry persistence; SaveManager.restore() repairs legacy saves; itemCandidates() in commandReferenceView.ts reads isTakeAllowed().

## Outcome

- Signal: useful

## Source Nodes

- takeInteraction(),takeGate(),claimedGroupTakes,hasClaimedGroupTake(),isTakeAllowed(),itemCandidates(),GameStateDto,stateToDto(),createFromDto(),SaveManager,.restore()