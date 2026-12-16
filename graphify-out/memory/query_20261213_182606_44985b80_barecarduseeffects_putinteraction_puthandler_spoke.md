---
type: "query"
date: "2026-12-13T18:26:06.395740+00:00"
question: "bareCardUseEffects putInteraction putHandler spokenUses REP66-27..30 repeat guard"
contributor: "graphify"
outcome: "useful"
source_nodes: ["bareCardUseEffects", "putInteraction", "putHandler", "spokenUses"]
---

# Q: bareCardUseEffects putInteraction putHandler spokenUses REP66-27..30 repeat guard

## Answer

Query cited bareCardUseEffects L243, spokenUses L261, hasSpoken/markSpoken/willChangeFlagState, putInteraction L419, putHandler itemHandlers L78. Pre-fix reproduction: TTPP pull equals canonical targeted verbatim (no alias fault, verbAliasResolution untouched); BB/BT/TB re-spoke printing on every bare-involved repeat. Implemented per-form bare guard (bare:item:room key, spoken-alone in message-less no-text branch) and handler-level placed-put guard (put:item:target:room, after putRefusal, outcome set-flag will-change, owner placed check). Post-fix reproduction: BB bare2 bare refusal, BT/TB second differing form still speaks once then refuses on its own repeat. Designed reds green except TP-REP-01/02 and CT-ITEM-19 which need test-writer repoints (seam drives handler; second dial use is now the settled refusal).

## Outcome

- Signal: useful

## Source Nodes

- bareCardUseEffects
- putInteraction
- putHandler
- spokenUses