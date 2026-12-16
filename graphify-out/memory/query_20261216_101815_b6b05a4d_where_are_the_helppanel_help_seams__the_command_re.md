---
type: "query"
date: "2026-12-16T10:18:15.458360+00:00"
question: "Where are the HelpPanel help seams, the command reference view and the dark emphasis probe for HELP-PRIMER-01 browser QA?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["HelpPanel,commandReferenceText(),helpText(),READING_THE_ROOM,commandReferenceView(),CommandReferencePanel,helpStyles(),HELP_SECTIONS"]
---

# Q: Where are the HelpPanel help seams, the command reference view and the dark emphasis probe for HELP-PRIMER-01 browser QA?

## Answer

HelpPanel builds ten sections and three DOM figures from helpCopy.ts; commandReferenceText() in CommandTable.ts holds the five groups and one Pages link, helpText() adds the legend with no backticks. commandReferenceView() is uncapped. helpStyles() must read .help-reference p > strong.

## Outcome

- Signal: useful

## Source Nodes

- HelpPanel,commandReferenceText(),helpText(),READING_THE_ROOM,commandReferenceView(),CommandReferencePanel,helpStyles(),HELP_SECTIONS