---
type: "query"
date: "2026-12-14T10:34:27.554717+00:00"
question: "How is tests/fixtures/saves/tutorial-complete.json derived, and why did the relay tower reauthor break the ImportTranscript room description prefix?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["src_application_savemanager_savemanager_builddto", "src_application_savemanager_savemanager_validate", "src_core_gamestate_createinitial", "src_core_gamestate_createfromdto", "src_core_areaprogress_ensureprogressrow", "src_ui_formatevent_formatevent", "tests_saveload_importtranscript_test_resolveddescriptionstart"]
---

# Q: How is tests/fixtures/saves/tutorial-complete.json derived, and why did the relay tower reauthor break the ImportTranscript room description prefix?

## Answer

Regenerate the fixture only through SaveManager.buildDto over createInitial/createFromDto/ensureProgressRow with FixedClock and MemoryStorage; never hand-edit ids. The import transcript expected prefix must strip the authored literal backslash-newline continuation before plain(), because formatEvent returns the authored escape and the Markdown renderer drops it. Canonical owners: src/application/SaveManager.ts .buildDto() L55 and .validate() L58, src/core/GameState.ts createInitial L142 and createFromDto L93, src/core/AreaProgress.ts ensureProgressRow L69, src/ui/formatEvent.ts formatEvent L40, tests/saveload/ImportTranscript.test.ts resolvedDescriptionStart L125.

## Outcome

- Signal: useful

## Source Nodes

- src_application_savemanager_savemanager_builddto
- src_application_savemanager_savemanager_validate
- src_core_gamestate_createinitial
- src_core_gamestate_createfromdto
- src_core_areaprogress_ensureprogressrow
- src_ui_formatevent_formatevent
- tests_saveload_importtranscript_test_resolveddescriptionstart