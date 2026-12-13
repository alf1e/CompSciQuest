---
type: "query"
date: "2026-12-13T11:54:17.310445+00:00"
question: "ward-ui-minors red tests: menuLabel() formatEvent() HintPanel GameViewData HintView ConversationView hintViews() canonical owners for UI-MENU-01 UI-HINT-01 UI-HINT-02"
contributor: "graphify"
outcome: "useful"
source_nodes: ["menuLabel()", "formatEvent()", "HintPanel", "GameViewData", "HintView", "ConversationView", "hintViews()"]
---

# Q: ward-ui-minors red tests: menuLabel() formatEvent() HintPanel GameViewData HintView ConversationView hintViews() canonical owners for UI-MENU-01 UI-HINT-01 UI-HINT-02

## Answer

Canonical nodes: menuLabel() src/application/Game.ts L106; formatEvent() src/ui/formatEvent.ts L52 (hint-shown branch L75-L78 in matrix trace); HintPanel src/ui/HintPanel.ts L6; GameViewData/HintView src/application/GameViewData.ts L75/L54; hintViews() src/application/game/viewBuilders.ts L187. observeViewEvent had 0 label hits. Red tests placed against menuLabel, formatEvent, and Game.getViewData().hints in existing owner files.

## Outcome

- Signal: useful

## Source Nodes

- menuLabel()
- formatEvent()
- HintPanel
- GameViewData
- HintView
- ConversationView
- hintViews()