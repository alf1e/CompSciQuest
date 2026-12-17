---
type: "query"
date: "2026-12-13T17:01:07.866967+00:00"
question: "revision round2 finding2 gate pins targetedTakes bare message requires condition and QR-ACT-06 take QR-ACT-07 bare render"
contributor: "graphify"
outcome: "useful"
source_nodes: ["targetedTakeShape", "targetedUseShape", "playerCommand()", "useLine()", "targetedUseLines()"]
---

# Q: revision round2 finding2 gate pins targetedTakes bare message requires condition and QR-ACT-06 take QR-ACT-07 bare render

## Answer

targetedUseRowFindings/targetedTakeRowFindings in tools/content/gates/common.ts pin exact texts for bare message effect, requires+condition, targetedTakes sole set-flag-true (same text zero and false shapes) and undeclared room, exercised via targetedUseFindings seam in TargetedUseValidation. QuestRender takeEntries prints credited TAKE line (QR-ACT-06 green); bare targetedUses rows still render empty ON target via useLine/useCommand actions.ts and playerCommand commands.ts returns undefined (QR-ACT-07 designed red).

## Outcome

- Signal: useful

## Source Nodes

- targetedTakeShape
- targetedUseShape
- playerCommand()
- useLine()
- targetedUseLines()