---
type: "query"
date: "2026-12-14T10:35:53.175801+00:00"
question: "relay-tower-test-rebaseline-hints: which nodes own hint ladder delivery and hint view filtering, and why can hint-verify-glyphs not stay displayed while puzzle-frame-the-mosaic is solved?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["HintSystem", "hintViews()", "HintSequence", "PuzzleSystem", "isLadderComplete"]
---

# Q: relay-tower-test-rebaseline-hints: which nodes own hint ladder delivery and hint view filtering, and why can hint-verify-glyphs not stay displayed while puzzle-frame-the-mosaic is solved?

## Answer

HintSystem (src/core/hints/HintSystem.ts:13) owns sequenceForRoom/sequenceForPuzzle/sequenceForQuiz and per-ladder cooldown; hintViews() (src/application/game/viewBuilders.ts:187) filters a ladder through isLadderComplete when its target puzzle is solved or its declaring quiz is passed; PuzzleSystem (src/core/puzzles/PuzzleSystem.ts) solves any puzzle whose requirements all hold on the next turn. Because puzzle-verify-the-glyphs requires exactly glyphs-verified and character-code-binary (puzzles.yaml 164-180) and the frame targeted use requires the same two flags, seeding both flags solves the verify puzzle immediately, so its ladder cannot remain in the view while puzzle-frame-the-mosaic is solved. RT-05 needs a code-lead decision on the co-displayed ladder.

## Outcome

- Signal: useful

## Source Nodes

- HintSystem
- hintViews()
- HintSequence
- PuzzleSystem
- isLadderComplete