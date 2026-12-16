---
type: "query"
date: "2026-12-13T16:01:03.807660+00:00"
question: "issue-66 repeated use wording REP66-02B authored targetedPut repeat and REP66-04B bareUseEffects fallback repeat canonical nodes"
contributor: "graphify"
outcome: "useful"
source_nodes: ["repeatedUseReply()", "bareUseEffects()", "useInteraction()", "putInteraction()", "InteractionRules.ts"]
---

# Q: issue-66 repeated use wording REP66-02B authored targetedPut repeat and REP66-04B bareUseEffects fallback repeat canonical nodes

## Answer

InteractionRules.ts is canonical: repeatedUseReply() L313 for REP66-01, putInteraction()/putReplyText() L447-542 for REP66-02B authored targetedPut repeat, bareUseEffects() L388 and useInteraction() L400-422 for REP66-04B, authoredUseEffects() L263 for REP66-04/BSP-30. USE_INTERACTIONS [] interactionTables.ts L77; interaction.repeated at InteractionRules L434 dead.

## Outcome

- Signal: useful

## Source Nodes

- repeatedUseReply()
- bareUseEffects()
- useInteraction()
- putInteraction()
- InteractionRules.ts