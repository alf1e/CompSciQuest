---
type: "query"
date: "2026-12-13T12:44:08.006622+00:00"
question: "issue-63 step 3a visibleName consolidation entityMarkerName displayNames labels slotLabel"
contributor: "graphify"
outcome: "useful"
---

# Q: issue-63 step 3a visibleName consolidation entityMarkerName displayNames labels slotLabel

## Answer

Runtime marker name moved verbatim to src/core/displayNames.ts entityMarkerName (npc displayName else first alias with empty-string check, scenery first alias across rooms with trimmed-blank check, item name with empty-string check). Single render visibleName (index/slot/id via referenceMap+slotLabel, ID-shaped label suppressed) now in tools/content/render/artefacts/labels.ts beside slotLabel. formatEvent resolveEntityMarkers calls entityMarkerName; playerFacing text.ts, scene.ts, commands.ts, speech.ts import visibleName from artefacts/labels (labels stays acyclic, no playerFacing import). e2e/content-generated.spec.ts mirror remains for step 3b (REF-05). REF-01..04 scoped suites 12 files/115 tests pass unchanged; full npm test 2176 pass; typecheck, lint, scoped prettier pass.

## Outcome

- Signal: useful