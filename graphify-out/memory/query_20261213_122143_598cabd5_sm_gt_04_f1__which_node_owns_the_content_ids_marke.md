---
type: "query"
date: "2026-12-13T12:21:43.523124+00:00"
question: "SM-GT-04 F1: which node owns the content-ids marker placement walk for scenery descriptions?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["markerTextFindings", "checkContentIds", "entityMarkerFindings", "disallowedMarkerFindings", "MarkerScope"]
---

# Q: SM-GT-04 F1: which node owns the content-ids marker placement walk for scenery descriptions?

## Answer

Canonical owner is markerTextFindings() in tools/content/gates/contentIds.ts L458 (MarkerScope L379, disallowedMarkerFindings() L443 placement template, entityMarkerFindings() L489, checkContentIds() L531). Defect at L481: scope===room && key===description promotes nested scenery descriptions. Red tests added in ContentIdsScenery.test.ts fail with placement finding absent ([]).

## Outcome

- Signal: useful

## Source Nodes

- markerTextFindings
- checkContentIds
- entityMarkerFindings
- disallowedMarkerFindings
- MarkerScope