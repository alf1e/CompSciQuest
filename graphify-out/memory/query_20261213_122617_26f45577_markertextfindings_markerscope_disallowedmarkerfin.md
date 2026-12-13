---
type: "query"
date: "2026-12-13T12:26:17.462400+00:00"
question: "markerTextFindings MarkerScope disallowedMarkerFindings description room scenery contentIds marker placement scope"
contributor: "graphify"
outcome: "useful"
source_nodes: ["markerTextFindings", "MarkerScope", "disallowedMarkerFindings", "entityMarkerFindings", "checkContentIds"]
---

# Q: markerTextFindings MarkerScope disallowedMarkerFindings description room scenery contentIds marker placement scope

## Answer

markerTextFindings in tools/content/gates/contentIds.ts L458 owned the placement walk; room scope promoted any nested description key. Fix demotes non-description keys of a room record to card scope so scenery descriptions yield placement finding, while description scope propagates through variant blocks. No boot/runtime mirror of placement walk found in src/content/validateContent.ts or tools/content/adapt.ts sharedFindings.

## Outcome

- Signal: useful

## Source Nodes

- markerTextFindings
- MarkerScope
- disallowedMarkerFindings
- entityMarkerFindings
- checkContentIds