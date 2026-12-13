---
type: "query"
date: "2026-12-13T15:18:31.217324+00:00"
question: "DialogueSystem TopicResolver selectTopic react startConversation handleIdleTopic handleConversationTopic isActorOutOfRoom findDefaultTopic activeTopicsFor speakAbsence fallBackAfterOnce activeNode conversationOf endOtherConversations"
contributor: "graphify"
outcome: "useful"
source_nodes: ["shouldRefuseAbsentActorBeforeOpen", "speakAbsence", "selectTopic", "findDefaultTopic", "activeTopicsFor", "isActorOutOfRoom", "fallBackAfterOnce", "DialogueSystem"]
---

# Q: DialogueSystem TopicResolver selectTopic react startConversation handleIdleTopic handleConversationTopic isActorOutOfRoom findDefaultTopic activeTopicsFor speakAbsence fallBackAfterOnce activeNode conversationOf endOtherConversations

## Answer

shouldRefuseAbsentActorBeforeOpen in TopicResponse.ts (L373) reuses speakAbsence, fallBackAfterOnce, selectTopic, findDefaultTopic, activeTopicsFor, isActorOutOfRoom, activeNode; DialogueSystem.react runs endOtherConversations first, then the guard only when conversationOf(state).actorId !== actorId, returning before startConversation on refusal.

## Outcome

- Signal: useful

## Source Nodes

- shouldRefuseAbsentActorBeforeOpen
- speakAbsence
- selectTopic
- findDefaultTopic
- activeTopicsFor
- isActorOutOfRoom
- fallBackAfterOnce
- DialogueSystem