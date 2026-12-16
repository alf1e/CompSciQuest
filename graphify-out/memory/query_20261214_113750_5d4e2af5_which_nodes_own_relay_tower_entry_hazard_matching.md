---
type: "query"
date: "2026-12-14T11:37:50.966645+00:00"
question: "Which nodes own Relay Tower entry hazard matching and the turn reaction pass?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["HazardSystem,ComposedReaction,hazardTriggeredEvent()"]
---

# Q: Which nodes own Relay Tower entry hazard matching and the turn reaction pass?

## Answer

HazardSystem at src/core/hazards/HazardSystem.ts L14 matches buffered room-entered events; ComposedReaction at src/application/ComposedReaction.ts L19 composes phase 4; hazardTriggeredEvent() in src/core/effects/EffectApplier.ts L538 emits the hazard-triggered event. Game.runTurn's second pass is the defect site and is not a graph node.

## Outcome

- Signal: useful

## Source Nodes

- HazardSystem,ComposedReaction,hazardTriggeredEvent()