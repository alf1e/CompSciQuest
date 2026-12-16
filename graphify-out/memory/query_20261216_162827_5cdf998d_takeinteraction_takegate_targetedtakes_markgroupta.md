---
type: "query"
date: "2026-12-16T16:28:27.570488+00:00"
question: "takeInteraction takeGate targetedTakes markGroupTakeClaimed claimedGroupTakes: where does the take-group claim record live and who marks it?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["takeInteraction()", "takeGate()", "takeHandler()", "claimedGroupTakes", "hasClaimedGroupTake()", "markGroupTakeClaimed()", "commandReferenceView()"]
---

# Q: takeInteraction takeGate targetedTakes markGroupTakeClaimed claimedGroupTakes: where does the take-group claim record live and who marks it?

## Answer

takeInteraction() in src/core/commands/InteractionRules.ts resolves the first targetedTakes row for the player's room and takes an explicit hasClaimedGroupTake input (default false) for a retake. The runtime-only WeakMap claimedGroupTakes and its has/mark helpers live in src/core/commands/verbs/itemHandlers.ts, keyed by item and room; takeGate() passes the lookup and takeHandler() marks only after the gate accepts a new claim. Read-only callers such as commandReferenceView.ts keep the default and never mark.

## Outcome

- Signal: useful

## Source Nodes

- takeInteraction()
- takeGate()
- takeHandler()
- claimedGroupTakes
- hasClaimedGroupTake()
- markGroupTakeClaimed()
- commandReferenceView()