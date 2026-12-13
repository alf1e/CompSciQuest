---
type: "query"
date: "2026-12-13T15:29:31.172159+00:00"
question: "61-absent-actor-guard browser QA: formatEvent GameEvent TitleScreen SaveControls GameViewData ConversationPanel talkToCommand unseenActorHandler resolveGameCommand"
contributor: "graphify"
outcome: "useful"
source_nodes: ["formatEvent() GameEvent TitleScreen SaveControls GameViewData ConversationPanel ConversationView talkToCommand() unseenActorHandler() npcHandler() resolveGameCommand() TopicResolver ConversationTopic startConversation()"]
---

# Q: 61-absent-actor-guard browser QA: formatEvent GameEvent TitleScreen SaveControls GameViewData ConversationPanel talkToCommand unseenActorHandler resolveGameCommand

## Answer

Graph query located canonical conversation/title/save nodes (formatEvent src/ui/formatEvent.ts L40, talkToCommand src/application/commandResolution.ts L309, unseenActorHandler src/core/commands/verbs/worldHandlers.ts L103, ConversationPanel src/ui/ConversationPanel.ts L6) used to frame DOM/snapshot assertions for absent vs present AND gate checks in Boole Study and Servants Hall.

## Outcome

- Signal: useful

## Source Nodes

- formatEvent() GameEvent TitleScreen SaveControls GameViewData ConversationPanel ConversationView talkToCommand() unseenActorHandler() npcHandler() resolveGameCommand() TopicResolver ConversationTopic startConversation()