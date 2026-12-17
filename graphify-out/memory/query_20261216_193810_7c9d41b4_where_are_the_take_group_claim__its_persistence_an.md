---
type: "query"
date: "2026-12-16T19:38:10.711531+00:00"
question: "Where are the take-group claim, its persistence and the command-reference predicate implemented?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["takeGate", "hasClaimedGroupTake", "applyStateEffect", "claimedGroupTakes", "repairClaimedGroupTakes", "isTakeAllowed"]
---

# Q: Where are the take-group claim, its persistence and the command-reference predicate implemented?

## Answer

takeInteraction/takeGate in src/core/commands/verbs/itemHandlers.ts derive the group flag; takeGate returns the claim-group-take effect, EffectApplier.applyStateEffect is the sole writer of GameStateDto.claimedGroupTakes, isTakeAllowed/hasClaimedGroupTake read the record for the command reference, and SaveManager.restore repairs a legacy save from targetedTakes rows whose flags are already true (present record authoritative).

## Outcome

- Signal: useful

## Source Nodes

- takeGate
- hasClaimedGroupTake
- applyStateEffect
- claimedGroupTakes
- repairClaimedGroupTakes
- isTakeAllowed