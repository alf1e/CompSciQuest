---
type: "query"
date: "2026-12-13T15:11:32.631737+00:00"
question: "Absent-actor talk-to give show guard before conversation session opens slice 61"
contributor: "graphify"
outcome: "useful"
source_nodes: ["ConversationSession", "selectTopic()", "conversationOf()", "TopicResolver", "ConversationTopic"]
---

# Q: Absent-actor talk-to give show guard before conversation session opens slice 61

## Answer

Canonical nodes DialogueSystem.react ConversationLifecycle.startConversation TopicResponse.handleIdleTopic/handleConversationTopic/speakAbsence TopicSelection.findDefaultTopic/isActorOutOfRoom TopicMenu.activeTopicsFor ConversationState.conversationOf; red tests in TalkToPresence.test.ts and strengthened ShowDisplayContract NPC-SHOW-GIVE-01-10 fail on conversation-started before fix

## Outcome

- Signal: useful

## Source Nodes

- ConversationSession
- selectTopic()
- conversationOf()
- TopicResolver
- ConversationTopic