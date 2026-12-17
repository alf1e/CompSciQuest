---
type: "code"
date: "2026-12-17T09:19:55.842019+00:00"
question: "Where are RENDER_USAGE, renderCommand, parseRenderArguments, runCli and the top-level USAGE defined for content:render help?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["RENDER_USAGE", "renderCommand()", "parseRenderArguments()", "runCli()", "USAGE"]
---

# Q: Where are RENDER_USAGE, renderCommand, parseRenderArguments, runCli and the top-level USAGE defined for content:render help?

## Answer

RENDER_USAGE is defined in tools/content/render.ts (canonical constant, only production owner); renderCommand and runCli and top-level USAGE live in tools/content/cli.ts. cli.ts imports RENDER_USAGE (EXTRACTED imports_from edge, no reverse edge). Help detection added in the render branch of runCli.

## Outcome

- Signal: useful

## Source Nodes

- RENDER_USAGE
- renderCommand()
- parseRenderArguments()
- runCli()
- USAGE