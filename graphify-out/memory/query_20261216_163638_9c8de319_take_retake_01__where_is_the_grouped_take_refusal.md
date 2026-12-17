---
type: "query"
date: "2026-12-16T16:36:38.243992+00:00"
question: "TAKE-RETAKE-01: where is the grouped-take refusal and where must the retake claim record live so the command reference stays read-only?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["takeInteraction(), takeGate(), commandReferenceView(), targetedTakeShape"]
---

# Q: TAKE-RETAKE-01: where is the grouped-take refusal and where must the retake claim record live so the command reference stays read-only?

## Answer

The grouped-take refusal and retake exception are resolved in takeInteraction() (src/core/commands/InteractionRules.ts): it takes an explicit hasClaimedGroupTake boolean and returns {} for a claimed retake. The runtime claim record (claimedGroupTakes WeakMap keyed item:room) and its helpers live in src/core/commands/verbs/itemHandlers.ts, owned by takeGate()/takeHandler(); commandReferenceView() calls takeInteraction() without the boolean, so it never records a claim.

## Outcome

- Signal: useful

## Source Nodes

- takeInteraction(), takeGate(), commandReferenceView(), targetedTakeShape