---
type: "query"
date: "2026-12-13T17:09:33.737347+00:00"
question: "QR-ACT-07 bare row room-change label Binary Hall description variant flag-bare-rung unchanged skip"
contributor: "graphify"
outcome: "useful"
source_nodes: ["targetedUseShape", "playerCommand()", "useLine()", "targetedUseLines()"]
---

# Q: QR-ACT-07 bare row room-change label Binary Hall description variant flag-bare-rung unchanged skip

## Answer

Bare targetedUses row now renders bare USE form via useLine/useCommand (actions.ts) and playerCommand (commands.ts) branching absent targetId; room-change label prints only when resolved room description text changes after the action, so R3 fixture Binary Hall description carries a flag-set variant on flag-bare-rung with default A hall of five type bins unchanged, dormant when flag unset.

## Outcome

- Signal: useful

## Source Nodes

- targetedUseShape
- playerCommand()
- useLine()
- targetedUseLines()