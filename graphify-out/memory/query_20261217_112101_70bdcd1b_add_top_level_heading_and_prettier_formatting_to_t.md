---
type: "query"
date: "2026-12-17T11:21:01.555430+00:00"
question: "Add top-level heading and Prettier formatting to the player-facing quest renderer"
contributor: "graphify"
outcome: "useful"
---

# Q: Add top-level heading and Prettier formatting to the player-facing quest renderer

## Answer

Added playerFacingHeading from the area id in tools/content/render/playerFacing/heading.ts, prepended in renderDocument, and injected a MarkdownFormatter seam in runCli implemented with Prettier spawnSync in main.

## Outcome

- Signal: useful