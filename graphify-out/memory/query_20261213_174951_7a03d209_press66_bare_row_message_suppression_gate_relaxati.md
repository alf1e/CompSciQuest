---
type: "query"
date: "2026-12-13T17:49:51.776251+00:00"
question: "PRESS66 bare row message suppression gate relaxation authored press bare pull BSP-32 REP66-04B soup"
contributor: "graphify"
outcome: "useful"
source_nodes: ["bareCardUseEffects()", "targetedUseShape", "verbAliasResolution.ts"]
---

# Q: PRESS66 bare row message suppression gate relaxation authored press bare pull BSP-32 REP66-04B soup

## Answer

bareCardUseEffects in InteractionRules.ts appends derived text.success after row effects (plain L221/rule L189-193) so message-carrying bare rows currently double-speak; targetedUseRowFindings in gates/common.ts still forbids message on bare rows (REP66-08a pin repointed PRESS66-01 red); generated press-handle bundle is stale (targeted row only, no bare row, no pull verbAlias) so authored PRESS66-05 pins fail at the bare-row guard. verbAliasResolution pull impliedTarget rewrites to targeted form.

## Outcome

- Signal: useful

## Source Nodes

- bareCardUseEffects()
- targetedUseShape
- verbAliasResolution.ts