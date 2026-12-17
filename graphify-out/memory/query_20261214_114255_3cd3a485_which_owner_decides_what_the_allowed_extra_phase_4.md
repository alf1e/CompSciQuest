---
type: "query"
date: "2026-12-14T11:42:55.259309+00:00"
question: "Which owner decides what the allowed extra phase-4 reaction pass receives?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["Game.ts,ComposedReaction,HazardSystem"]
---

# Q: Which owner decides what the allowed extra phase-4 reaction pass receives?

## Answer

Game.runTurn in src/application/Game.ts: the extra pass receives only firstPass, the events the previous pass produced, never the original dispatch batch. ComposedReaction at src/application/ComposedReaction.ts composes the five systems and is unchanged; context.command still reaches every system.

## Outcome

- Signal: useful

## Source Nodes

- Game.ts,ComposedReaction,HazardSystem