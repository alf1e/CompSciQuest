---
type: "query"
date: "2026-12-14T10:38:20.821527+00:00"
question: "Which node owns a targeted-use producer row and its puzzle completion in the Relay Tower producer tests?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["targetedUseShape", "useHandler", "changedFlags", "PuzzleSystem", "ConditionEvaluator", "bareCardUseEffects"]
---

# Q: Which node owns a targeted-use producer row and its puzzle completion in the Relay Tower producer tests?

## Answer

targetedUseShape in tools/content/schema/shapes.ts:77 defines the authored row (targetId or bare, roomId, requires/condition, effects). useHandler() at src/core/commands/verbs/itemHandlers.ts:168 resolves the row, changedFlags() at tests/fixtures/authored.ts:296 observes set-flag effects, and PuzzleSystem at src/core/puzzles/PuzzleSystem.ts:14 reacts to the new flag to emit puzzle-solved. No second node claims the same responsibility.

## Outcome

- Signal: useful

## Source Nodes

- targetedUseShape
- useHandler
- changedFlags
- PuzzleSystem
- ConditionEvaluator
- bareCardUseEffects