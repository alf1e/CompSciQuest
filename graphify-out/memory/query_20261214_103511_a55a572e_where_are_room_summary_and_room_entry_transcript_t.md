---
type: "query"
date: "2026-12-14T10:35:11.893032+00:00"
question: "Where are room summary and room-entry transcript text owned for Relay Hall and Relay Dock prose pins?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["roomEntryLines()", "buildRoomSummary()", "formatEvent()", "RoomSummary"]
---

# Q: Where are room summary and room-entry transcript text owned for Relay Hall and Relay Dock prose pins?

## Answer

roomEntryLines() at src/core/RoomText.ts:20 joins the heading, description and exits; buildRoomSummary() at src/core/locations/index.ts:95 selects the authored text and locations; formatEvent() at src/ui/formatEvent.ts:40 resolves entity markers per line for room-entered; RoomSummary at src/core/events/GameEvent.ts:4 types the event payload.

## Outcome

- Signal: useful

## Source Nodes

- roomEntryLines()
- buildRoomSummary()
- formatEvent()
- RoomSummary