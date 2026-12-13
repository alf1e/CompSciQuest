---
type: "query"
date: "2026-12-13T16:34:00.322993+00:00"
question: "REP66 round3 AUTHORED_USES TAKE retirement test fixtures bare targetedUses targetedTakes IG-28 BSP-GRAPH-01 VA-GATE-12"
contributor: "graphify"
outcome: "useful"
source_nodes: ["authoredUseEffects()", "bareUseEffects()", "takeInteraction()", "targetedUseEffects()", "InteractionRules.ts"]
---

# Q: REP66 round3 AUTHORED_USES TAKE retirement test fixtures bare targetedUses targetedTakes IG-28 BSP-GRAPH-01 VA-GATE-12

## Answer

Bare uses live on card targetedUses rows (targetId absent, optional requires, condition all/none/rows/reset, effects only, no message effects); take groups live on targetedTakes rows {roomId, effects[set-flag]} per amendment (planner may add explicit flag field - pending adjustment). Graph derivation via card targetedUses/targetedTakes paths (IG-21 pattern); retained tables emission deleted from fixture seams. Canonical nodes authoredUseEffects/bareUseEffects/takeInteraction in InteractionRules.ts are the pre-retirement owners being rehomed.

## Outcome

- Signal: useful

## Source Nodes

- authoredUseEffects()
- bareUseEffects()
- takeInteraction()
- targetedUseEffects()
- InteractionRules.ts