---
type: "query"
date: "2026-12-13T09:59:28.227072+00:00"
question: "boole-producer-migration AUTHORED_USES PUT_INTERACTIONS targetedUses targetedPuts burner press portrait booleProducers"
contributor: "graphify"
outcome: "useful"
source_nodes: ["AUTHORED_USES", "PUT_INTERACTIONS", "interactionTables.ts"]
---

# Q: boole-producer-migration AUTHORED_USES PUT_INTERACTIONS targetedUses targetedPuts burner press portrait booleProducers

## Answer

AUTHORED_USES and PUT_INTERACTIONS in src/core/commands/interactionTables.ts were the canonical duplicate code producers; removing burner/press/portrait rows leaves card targetedUses/targetedPuts as owners, PUT_INTERACTIONS empty mirroring USE_INTERACTIONS. No new hub.

## Outcome

- Signal: useful

## Source Nodes

- AUTHORED_USES
- PUT_INTERACTIONS
- interactionTables.ts