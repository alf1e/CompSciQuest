---
type: "query"
date: "2026-12-13T16:49:09.363244+00:00"
question: "BSP-GATE-01 FlagGraphGate targetedTakes xor-one-dish producer derivation"
contributor: "graphify"
outcome: "useful"
source_nodes: ["targetedTakeShape", "checkFlagGraph()", "takeInteraction()", "flagGraph.ts"]
---

# Q: BSP-GATE-01 FlagGraphGate targetedTakes xor-one-dish producer derivation

## Answer

flagGraph walkCard/collectRecord derives producers from any card set-flag effect including targetedTakes claim effects (tools/content/gates/flagGraph.ts checkFlagGraph L118, collectRecord L32); conforming fixture sole item item-register-cache in room-binary-hall gains targetedTakes [{roomId room-binary-hall, effects set-flag xor-one-dish}] mirroring migrated soup/pudding cards, so BSP-GATE-01 puzzle requirement resolves with assertions unchanged. Canonical nodes targetedTakeShape shapes.ts L84, takeInteraction() InteractionRules.ts L448.

## Outcome

- Signal: useful

## Source Nodes

- targetedTakeShape
- checkFlagGraph()
- takeInteraction()
- flagGraph.ts