---
type: "query"
date: "2026-12-13T16:15:01.545644+00:00"
question: "REP66-03T/E/V retirement test updates interaction graph AUTHORED_USES TAKE_INTERACTIONS IG-27 IG-30 IG-32 TC-13"
contributor: "graphify"
outcome: "useful"
source_nodes: ["AUTHORED_USES", "TAKE_INTERACTIONS", "putInteraction()", "TargetedPut", "InteractionRules.ts"]
---

# Q: REP66-03T/E/V retirement test updates interaction graph AUTHORED_USES TAKE_INTERACTIONS IG-27 IG-30 IG-32 TC-13

## Answer

Retained graph sources are AUTHORED_USES and TAKE_INTERACTIONS from tools/content/graph/tables.ts rowsOf/tableLines; fixture GraphSources mirrors InteractionGraphSources with takeInteractions+authoredUses+interactionTablesText only. IG-28/IG-27/IG-30/IG-32/TC-13 re-pointed to AUTHORED_USES injections; IG-34 wildcard put retired with helper.

## Outcome

- Signal: useful

## Source Nodes

- AUTHORED_USES
- TAKE_INTERACTIONS
- putInteraction()
- TargetedPut
- InteractionRules.ts