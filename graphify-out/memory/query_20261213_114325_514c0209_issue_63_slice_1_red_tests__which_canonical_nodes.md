---
type: "query"
date: "2026-12-13T11:43:25.943947+00:00"
question: "issue-63 Slice 1 red tests: which canonical nodes own runtime scenery marker resolution and open/close scenery refusal?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["formatEvent()", "resolveEntityMarkers()", "renderEntityText()", "ENTITY_CLASSES", "describeScenery()", "resolveScenery()", "sceneryBundle()", "entityMarkers.test.ts", "RoomSceneryRuntime.test.ts"]
---

# Q: issue-63 Slice 1 red tests: which canonical nodes own runtime scenery marker resolution and open/close scenery refusal?

## Answer

Canonical runtime marker owner is formatEvent() src/ui/formatEvent.ts L52 with resolveEntityMarkers() L38 (currently npc|item only, scenery unresolved); DOM span owner is renderEntityText() src/ui/markdown/renderMarkdown.ts L213 with ENTITY_CLASSES L13 (no scenery entry yet); scenery description owner is describeScenery() src/core/commands/InteractionRules.ts L147 via describeTarget(); open/close owner is openOrClose() src/core/commands/verbs/fixtureHandlers.ts L39 (currently returns cannot-see for visible scenery). Red tests added in tests/ui/entityMarkers.test.ts (SM-RT-01..06) and tests/turn/RoomSceneryRuntime.test.ts (SM-OP-01..04a) fail for those reasons.

## Outcome

- Signal: useful

## Source Nodes

- formatEvent()
- resolveEntityMarkers()
- renderEntityText()
- ENTITY_CLASSES
- describeScenery()
- resolveScenery()
- sceneryBundle()
- entityMarkers.test.ts
- RoomSceneryRuntime.test.ts