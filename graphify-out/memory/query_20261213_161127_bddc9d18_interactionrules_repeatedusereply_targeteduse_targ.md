---
type: "query"
date: "2026-12-13T16:11:27.369544+00:00"
question: "InteractionRules repeatedUseReply targetedUse targetedPut interaction repeated useInteraction putInteraction PutInteractionOutcome rename REP66-03 follow-up"
contributor: "graphify"
outcome: "useful"
source_nodes: ["TargetedPutOutcome", "putInteraction", "useInteraction"]
---

# Q: InteractionRules repeatedUseReply targetedUse targetedPut interaction repeated useInteraction putInteraction PutInteractionOutcome rename REP66-03 follow-up

## Answer

Renamed PutInteractionOutcome to TargetedPutOutcome in InteractionRules.ts L396/L408 and itemHandlers.ts L8/L49 after grep showed no other src/tools/tests/e2e consumer. Literal grep for USE_INTERACTIONS PUT_INTERACTIONS FlagInteraction PutInteraction interaction.repeated in src tools now returns zero. Post-change query cites TargetedPutOutcome at InteractionRules.ts L396, useInteraction L351, putInteraction L405. graphify update rebuilt 10300 nodes 26280 edges, god-nodes unchanged.

## Outcome

- Signal: useful

## Source Nodes

- TargetedPutOutcome
- putInteraction
- useInteraction