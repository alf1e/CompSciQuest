---
type: "query"
date: "2026-12-14T10:34:23.548039+00:00"
question: "Which canonical node owns the solved-puzzle hint skip that the relay tower phase-3 hint guard pins, and where are the 1-2-1 verb alias declarations checked?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["isBoundToSolvedPuzzle()", "HintSystem", "HintSequence", "QuizSystem", "verbAliasesOf()"]
---

# Q: Which canonical node owns the solved-puzzle hint skip that the relay tower phase-3 hint guard pins, and where are the 1-2-1 verb alias declarations checked?

## Answer

isBoundToSolvedPuzzle() in src/core/hints/HintSystem.ts (L129) owns the solved-puzzle skip, consumed by sequenceForRoom and sequenceForTopic. HintSystem is the canonical hub, HintSequence holds the ladder shape, and QuizSystem owns answer handling. The 1-2-1 verb alias declarations are pinned in tests/content/VerbAliasGeneration.test.ts (verbAliasesOf at L89) against the generated items bundle.

## Outcome

- Signal: useful

## Source Nodes

- isBoundToSolvedPuzzle()
- HintSystem
- HintSequence
- QuizSystem
- verbAliasesOf()