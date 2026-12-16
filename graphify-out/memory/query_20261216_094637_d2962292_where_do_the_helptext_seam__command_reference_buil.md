---
type: "query"
date: "2026-12-16T09:46:37.619306+00:00"
question: "Where do the helpText seam, command reference builder and truncated field live for HELP-PRIMER-01?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["helpText()", "READING_THE_ROOM", "cappedReferenceView()", "commandReferenceView()", "src_application_gameviewdata_commandreferenceview"]
---

# Q: Where do the helpText seam, command reference builder and truncated field live for HELP-PRIMER-01?

## Answer

helpText() and READING_THE_ROOM live in src/core/commands/CommandTable.ts (helpText L208, READING_THE_ROOM L145). The contextual builder is commandReferenceView() and cappedReferenceView() in src/application/game/viewBuilders.ts (L554 and L509 in current source; graph line numbers trail by ~21). CommandReferenceView is in src/application/GameViewData.ts L70-L73 and currently carries truncated at L72. The panel reads groups only.

## Outcome

- Signal: useful

## Source Nodes

- helpText()
- READING_THE_ROOM
- cappedReferenceView()
- commandReferenceView()
- src_application_gameviewdata_commandreferenceview