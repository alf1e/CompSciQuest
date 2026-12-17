---
type: "query"
date: "2026-12-13T11:47:31.301037+00:00"
question: "issue-63 slice1 scenery markers ENTITY_CLASSES visibleName openOrClose isSceneryVisible"
contributor: "graphify"
outcome: "useful"
source_nodes: ["formatEvent", "ENTITY_CLASSES", "isSceneryVisible", "openOrClose"]
---

# Q: issue-63 slice1 scenery markers ENTITY_CLASSES visibleName openOrClose isSceneryVisible

## Answer

Extended AUTHOR_MARKER/visibleName in formatEvent, ENTITY_CLASSES/RESOLVED_MARKER in renderMarkdown, entity-scenery bold CSS, and openOrClose fallthrough via isSceneryVisible; scoped and full tests green.

## Outcome

- Signal: useful

## Source Nodes

- formatEvent
- ENTITY_CLASSES
- isSceneryVisible
- openOrClose