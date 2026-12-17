---
type: "query"
date: "2026-12-13T11:50:03.216019+00:00"
question: "issue-62 red tests: canonical nodes for area-completion lives restore (EffectApplier complete-topic/set-flag branches, move-player entry, formatEvent lives rendering)"
contributor: "graphify"
outcome: "useful"
source_nodes: ["EffectApplier,createEffectApplier(),applyMovePlayer(),formatEvent(),livesChangedOf()"]
---

# Q: issue-62 red tests: canonical nodes for area-completion lives restore (EffectApplier complete-topic/set-flag branches, move-player entry, formatEvent lives rendering)

## Answer

Canonical nodes: EffectApplier src/core/effects/EffectApplier.ts L29, createEffectApplier() L564, applyMovePlayer() src/core/effects/MovePlayerEffect.ts L23, formatEvent() src/ui/formatEvent.ts L52. Red tests in tests/effects/AreaChangeLifeGate.test.ts (E-62-01..10), CT-ROOM-05, UI-62-01 in tests/turn/MarkdownStatus.test.ts, S-62-01 in tests/persistence/Restore.test.ts.

## Outcome

- Signal: useful

## Source Nodes

- EffectApplier,createEffectApplier(),applyMovePlayer(),formatEvent(),livesChangedOf()