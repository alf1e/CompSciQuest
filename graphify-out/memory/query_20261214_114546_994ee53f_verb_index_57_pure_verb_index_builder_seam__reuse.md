---
type: "query"
date: "2026-12-14T11:45:46.871891+00:00"
question: "verb-index-57 pure verb index builder seam, reuse decisions and duplication audit"
contributor: "graphify"
outcome: "useful"
source_nodes: ["commandReferenceView", "verbIndexView", "hasUnlock", "hasTargetedUse", "traversableDirections"]
---

# Q: verb-index-57 pure verb index builder seam, reuse decisions and duplication audit

## Answer

commandReferenceView moved to src/application/game/commandReferenceView.ts:312, verbIndexView templates/order/cap in commandReferenceVerbs.ts:99; re-export kept in viewBuilders.ts; hasUnlock/hasTargetedUse/traversableDirections reuse isUnlocked, sealedContainerRefusal, visibleInRoom, World.canTraverse; no duplicate canonical definition; UI-57-37 exact-list expectation conflicts with take gate (finding for test-writer).

## Outcome

- Signal: useful

## Source Nodes

- commandReferenceView
- verbIndexView
- hasUnlock
- hasTargetedUse
- traversableDirections