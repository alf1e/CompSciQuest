---
type: "query"
date: "2026-12-14T11:32:01.171716+00:00"
question: "verb-index-57 red tests: canonical seam for CommandReferenceView builder, World direction filtering, fixture buildReference/buildScene"
contributor: "graphify"
outcome: "useful"
source_nodes: ["commandReferenceView()", "CommandReferenceView", "CommandReferencePanel"]
---

# Q: verb-index-57 red tests: canonical seam for CommandReferenceView builder, World direction filtering, fixture buildReference/buildScene

## Answer

Canonical nodes: commandReferenceView() src/application/game/viewBuilders.ts L554, CommandReferenceView src/application/GameViewData.ts L70, CommandReferencePanel src/ui/CommandReferencePanel.ts L9. Red-test seam pinned in tests/fixtures/commandReference.ts: buildReference(state,bundle,{conversationActorId?,quizActive,world}) via referenceWorld/createWorld.canTraverse; referenceBundle exits override replaces stub north exit for exact lists. Tests in tests/application/CommandReferenceGroups.test.ts and CommandReferenceView.test.ts (UI-57-01..71,G01..G08); 75 red on concrete entries, 4 carry-forwards green (13,54,60,61).

## Outcome

- Signal: useful

## Source Nodes

- commandReferenceView()
- CommandReferenceView
- CommandReferencePanel