---
type: "query"
date: "2026-12-16T09:54:19.446271+00:00"
question: "Where do the HelpPanel, CommandTable help seams and the command-reference view builder meet for HELP-PRIMER-01?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["HelpPanel", "helpText()", "READING_THE_ROOM", "cappedReferenceView()", "commandReferenceView()", "CommandReferencePanel", "appendMarkdownBlock()"]
---

# Q: Where do the HelpPanel, CommandTable help seams and the command-reference view builder meet for HELP-PRIMER-01?

## Answer

CommandTable.ts owns READING_THE_ROOM and helpText(); commandReferenceText() is the reference tail. viewBuilders.ts commandReferenceView() now builds groupedReferenceView() with no cap and no truncated field. HelpPanel.ts renders HELP_SECTIONS from src/ui/help/helpCopy.ts and commandReferenceText() through appendMarkdownBlock inside .help-reference. The graph line numbers for viewBuilders.ts trailed the source (graph L488 vs source L509), so it is a map only.

## Outcome

- Signal: useful

## Source Nodes

- HelpPanel
- helpText()
- READING_THE_ROOM
- cappedReferenceView()
- commandReferenceView()
- CommandReferencePanel
- appendMarkdownBlock()