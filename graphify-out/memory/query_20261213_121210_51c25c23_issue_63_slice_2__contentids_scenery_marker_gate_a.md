---
type: "query"
date: "2026-12-13T12:12:10.098341+00:00"
question: "Issue 63 Slice 2: contentIds scenery marker gate and variants markerName scenery first-alias render — existing owners declaredSceneryIds and aliasNames?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["markerName", "aliasNames", "declaredSceneryIds", "entityMarkerFindings", "substituteMarkers", "substituteMarkerNames"]
---

# Q: Issue 63 Slice 2: contentIds scenery marker gate and variants markerName scenery first-alias render — existing owners declaredSceneryIds and aliasNames?

## Answer

Reuse declaredSceneryIds(cards) from tools/content/gates/scenery.ts L58 in entityMarkerFindings, and reuse aliasNames() from tools/content/render/artefacts/labels.ts L28 in markerName scenery branch (index.scenery first alias). Import variants->labels is acyclic: labels imports conditions/index/gates-common only; post-update graphify path labels->variants has no directed path, variants->labels is 1 hop EXTRACTED. No new owner needed.

## Outcome

- Signal: useful

## Source Nodes

- markerName
- aliasNames
- declaredSceneryIds
- entityMarkerFindings
- substituteMarkers
- substituteMarkerNames