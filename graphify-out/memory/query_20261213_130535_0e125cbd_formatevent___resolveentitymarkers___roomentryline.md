---
type: "query"
date: "2026-12-13T13:05:35.973454+00:00"
question: "formatEvent() resolveEntityMarkers() roomEntryLines() renderedDescription() GameEvent GameViewData TitleScreen SaveControls — why did e2e renderedDescription capitalise The AI?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["formatEvent(),resolveEntityMarkers(),roomEntryLines(),renderedDescription(),GameEvent,GameViewData,lookHandler(),describeRoom()"]
---

# Q: formatEvent() resolveEntityMarkers() roomEntryLines() renderedDescription() GameEvent GameViewData TitleScreen SaveControls — why did e2e renderedDescription capitalise The AI?

## Answer

renderedDescription split description on every newline via formatEvent lines??text.split, making a physical-line-start marker a sentence start. Production roomEntryLines puts whole description in one element for both room-entered and look (lines joined), so fix spec to formatEvent lines:[text]. Playwright 5/5.

## Outcome

- Signal: useful

## Source Nodes

- formatEvent(),resolveEntityMarkers(),roomEntryLines(),renderedDescription(),GameEvent,GameViewData,lookHandler(),describeRoom()