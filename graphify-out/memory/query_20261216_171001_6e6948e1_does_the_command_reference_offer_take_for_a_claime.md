---
type: "query"
date: "2026-12-16T17:10:01.398885+00:00"
question: "Does the command reference offer take for a claimed and dropped group item?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["itemCandidates(),takeInteraction(),hasClaimedGroupTake(),claimedGroupTakes,cappedNormalView()"]
---

# Q: Does the command reference offer take for a claimed and dropped group item?

## Answer

No: itemCandidates() in src/application/game/commandReferenceView.ts calls takeInteraction() with the default hasClaimedGroupTake=false, so the claim record in claimedGroupTakes (a WeakMap in itemHandlers.ts) is invisible to the read-only path. The view is verb-indexed by cappedNormalView(), so the evidence token is the 'take ' verb template, not a concrete item line.

## Outcome

- Signal: useful

## Source Nodes

- itemCandidates(),takeInteraction(),hasClaimedGroupTake(),claimedGroupTakes,cappedNormalView()