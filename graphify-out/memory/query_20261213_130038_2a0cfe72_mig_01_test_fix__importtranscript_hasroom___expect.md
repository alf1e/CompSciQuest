---
type: "query"
date: "2026-12-13T13:00:38.377436+00:00"
question: "MIG-01 test fix: ImportTranscript hasRoom() expected description prefix after scenery marker migration to room-arrival description; which canonical node resolves entity markers to the rendered transcript text?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["formatEvent()", "resolveEntityMarkers()", "entityMarkerName()", "hasRoom()", "ImportTranscript.test.ts", "authoredBundle"]
---

# Q: MIG-01 test fix: ImportTranscript hasRoom() expected description prefix after scenery marker migration to room-arrival description; which canonical node resolves entity markers to the rendered transcript text?

## Answer

Canonical owner is formatEvent() in src/ui/formatEvent.ts (L39), via resolveEntityMarkers() (L25) calling entityMarkerName() in src/core/displayNames.ts (L65). hasRoom() in tests/saveload/ImportTranscript.test.ts now derives its 48-char expected prefix by running the raw description through formatEvent as a message with roomDescription:true against the already-imported authoredBundle fixture, then unwrapping ${entity-kind:name} to the visible name. Assertion strength unchanged: title present plus rendered description start present, in both directions.

## Outcome

- Signal: useful

## Source Nodes

- formatEvent()
- resolveEntityMarkers()
- entityMarkerName()
- hasRoom()
- ImportTranscript.test.ts
- authoredBundle