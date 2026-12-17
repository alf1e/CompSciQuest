---
type: "query"
date: "2026-12-13T17:07:03.969809+00:00"
question: "targetedUses playerCommand useLine QR-ACT-07 bare dial render revision round 2"
contributor: "graphify"
outcome: "useful"
source_nodes: ["playerCommand", "useLine", "useCommand", "targetedUseLines"]
---

# Q: targetedUses playerCommand useLine QR-ACT-07 bare dial render revision round 2

## Answer

Query cited playerCommand commands.ts L28, useLine actions.ts L110, useCommand L117. Fixed bare forms in useLine, useCommand, playerCommand and artefact targetedUseLines in rooms-items.ts (grep-proven fourth site). QR-ACT-07 Actions line and player-facing use bare dial now pass; its room-change label assertion cannot pass with the current fixture because Binary Hall description is a plain string that never changes, so roomProse emit skips the block entirely. Needs test-writer fixture variant keyed on flag-bare-rung. Live render spot-check: bare lines show no ON double-space, targeted lines unchanged.

## Outcome

- Signal: useful

## Source Nodes

- playerCommand
- useLine
- useCommand
- targetedUseLines