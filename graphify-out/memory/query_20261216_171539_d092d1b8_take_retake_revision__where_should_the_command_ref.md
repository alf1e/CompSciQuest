---
type: "query"
date: "2026-12-16T17:15:39.276031+00:00"
question: "TAKE-RETAKE revision: where should the command reference read the take-group claim record without marking it?"
contributor: "graphify"
outcome: "useful"
---

# Q: TAKE-RETAKE revision: where should the command reference read the take-group claim record without marking it?

## Answer

Reuse the takeInteraction() third parameter through an exported read-only predicate isTakeAllowed() in itemHandlers.ts, mirroring isPutAllowed(); itemCandidates() is its only caller. claimedGroupTakes stays the single module-private record; no duplicate label or cross-layer edge.

## Outcome

- Signal: useful