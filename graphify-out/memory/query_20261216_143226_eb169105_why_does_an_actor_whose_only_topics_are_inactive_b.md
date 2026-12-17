---
type: "query"
date: "2026-12-16T14:32:26.953972+00:00"
question: "Why does an actor whose only topics are inactive by a negated non-room flag open an empty conversation session instead of the absence line?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["isActorOutOfRoom(),hasRequiredRoomEvidence(),speakAbsence(),shouldRefuseAbsentActorBeforeOpen(),activeTopicsFor()"]
---

# Q: Why does an actor whose only topics are inactive by a negated non-room flag open an empty conversation session instead of the absence line?

## Answer

isActorOutOfRoom (TopicSelection.ts L210) only treats an actor as absent when a mandatory all-chain has unmet in-room evidence and no matching in-room evidence. Inactive topics gated by a negated non-room flag either keep matching in-room evidence (L109 reads only in-room) or carry no in-room gate at all, so both hasUnmetRoom and hasMatchingRoom are false and speakAbsence/shouldRefuseAbsentActorBeforeOpen never refuse. Presence evidence must come from the topics that can actually answer (activeTopicsFor, TopicMenu.ts L19), not from inactive ones.

## Outcome

- Signal: useful

## Source Nodes

- isActorOutOfRoom(),hasRequiredRoomEvidence(),speakAbsence(),shouldRefuseAbsentActorBeforeOpen(),activeTopicsFor()