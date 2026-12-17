---
type: "query"
date: "2026-12-13T12:14:01.426827+00:00"
question: "HintPanel menuLabel formatEvent ConversationPanel WARD_COMPLETE_LABEL ward-ui-minors browser QA"
contributor: "graphify"
outcome: "useful"
source_nodes: ["menuLabel()", "formatEvent()", "HintPanel", "ConversationPanel", "WARD_COMPLETE_LABEL", "GameViewData"]
---

# Q: HintPanel menuLabel formatEvent ConversationPanel WARD_COMPLETE_LABEL ward-ui-minors browser QA

## Answer

menuLabel() src/application/Game.ts L106 full prompt no truncation; formatEvent() src/ui/formatEvent.ts L53 suppresses hint-shown in transcript; HintPanel src/ui/HintPanel.ts L6 renders GameViewData.hints; ConversationPanel src/ui/ConversationPanel.ts L6 renders menuLabel buttons; WARD_COMPLETE_LABEL src/application/GameViewData.ts L8 sidebar ward-complete label. E2E-CONTENT-05 fixed to assert hint fragment in .hint-panel not .output-log.

## Outcome

- Signal: useful

## Source Nodes

- menuLabel()
- formatEvent()
- HintPanel
- ConversationPanel
- WARD_COMPLETE_LABEL
- GameViewData