---
type: "query"
date: "2026-12-13T12:01:20.376618+00:00"
question: "ward-ui-minors menuLabel formatEvent HintPanel GameViewData observeViewEvent"
contributor: "graphify"
outcome: "useful"
source_nodes: ["menuLabel()", "formatEvent()", "HintPanel", "GameViewData"]
---

# Q: ward-ui-minors menuLabel formatEvent HintPanel GameViewData observeViewEvent

## Answer

menuLabel() src/application/Game.ts L106 single owner, full prompt no truncation; formatEvent() src/ui/formatEvent.ts L52/L53 suppresses hint-shown, HintPanel src/ui/HintPanel.ts L6 single hint presentation via GameViewData src/application/GameViewData.ts L75; no duplicate canonical nodes, no new hub

## Outcome

- Signal: useful

## Source Nodes

- menuLabel()
- formatEvent()
- HintPanel
- GameViewData