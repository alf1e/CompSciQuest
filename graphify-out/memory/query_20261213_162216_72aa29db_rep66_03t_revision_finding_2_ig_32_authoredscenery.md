---
type: "query"
date: "2026-12-13T16:22:16.726554+00:00"
question: "REP66-03T revision finding 2 IG-32 authoredScenerySources interactionTablesText scenery itemId citation"
contributor: "graphify"
outcome: "useful"
source_nodes: ["putInteraction()", "TargetedPut", "AUTHORED_USES"]
---

# Q: REP66-03T revision finding 2 IG-32 authoredScenerySources interactionTablesText scenery itemId citation

## Answer

authoredScenerySources() overrides interactionTablesText with a single AUTHORED_USES itemId line naming the scenery instrument; injected sources carry exactly one item-bearing row (authored scenery, take empty) in rowsOf order (authored then take, tools/content/graph/tables.ts tableLines), so soleTableItemLine derives the line that declares the scenery row. Canonical nodes putInteraction() InteractionRules.ts L405 and TargetedPut ItemDefinition.ts L10.

## Outcome

- Signal: useful

## Source Nodes

- putInteraction()
- TargetedPut
- AUTHORED_USES