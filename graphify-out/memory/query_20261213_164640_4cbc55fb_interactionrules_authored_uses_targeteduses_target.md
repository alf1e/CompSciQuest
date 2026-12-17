---
type: "query"
date: "2026-12-13T16:46:40.793027+00:00"
question: "InteractionRules AUTHORED_USES targetedUses targetedPuts targetedTakes takeInteraction bareUseEffects REP66-08..26 migration"
contributor: "graphify"
outcome: "useful"
source_nodes: ["bareCardUseEffects", "takeInteraction", "targetedUses", "AUTHORED_USES"]
---

# Q: InteractionRules AUTHORED_USES targetedUses targetedPuts targetedTakes takeInteraction bareUseEffects REP66-08..26 migration

## Answer

Pre-change query cited authoredUseEffects InteractionRules L214, AUTHORED_USES interactionTables L45, TAKE_INTERACTIONS L115, targetedUseShape shapes L63, takeGate itemHandlers. Migrated 9 bare rows to card targetedUses and soup/pudding to targetedTakes, deleted interactionTables.ts. Post-change graphify update 10345 nodes 26308 edges, god-nodes unchanged, retired symbols absent as code nodes, TargetedTake single definition in ItemDefinition L24. One remaining test failure BSP-GRAPH-independent BSP-GATE-01 needs test-writer round 4 fixture (conforming set has no dish targetedTakes row).

## Outcome

- Signal: useful

## Source Nodes

- bareCardUseEffects
- takeInteraction
- targetedUses
- AUTHORED_USES