---
type: "query"
date: "2026-12-13T12:07:13.700273+00:00"
question: "issue-63 Slice 2 red tests: which canonical nodes own the content-ids entity marker gate, both quest render marker substitutions, and interaction graph scenery nodes?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["entityMarkerFindings() checkContentIds() substituteMarkers() substituteMarkerNames() markerName() emitInteractionGraph() declaredSceneryIds()"]
---

# Q: issue-63 Slice 2 red tests: which canonical nodes own the content-ids entity marker gate, both quest render marker substitutions, and interaction graph scenery nodes?

## Answer

Canonical nodes: entityMarkerFindings()/roomMarkerFindings()/markerOccurrences()/disallowedMarkerFindings()/checkContentIds() in tools/content/gates/contentIds.ts (L484/L408/L387/L438/L525) with declaredSceneryIds() in tools/content/gates/scenery.ts L58; markerName()/substituteMarkers()/substituteMarkerNames() in tools/content/render/variants.ts (L87/L107/L121); emitInteractionGraph() tools/content/graph.ts L43 and emitSceneryNodes() tools/content/graph/nodes.ts L67. Red tests for SM-GT/SM-RN live in tests/content/ContentIdsScenery.test.ts, QuestRenderVariants.test.ts, QuestRenderPlayerFacingScene.test.ts and InteractionGraphScenery.test.ts; entityMarkers.test.ts gate helpers markerFindings()/findingsFor() are at L426/L411 but gate cases moved to ContentIdsScenery due to the 600-line cap.

## Outcome

- Signal: useful

## Source Nodes

- entityMarkerFindings() checkContentIds() substituteMarkers() substituteMarkerNames() markerName() emitInteractionGraph() declaredSceneryIds()