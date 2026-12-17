---
type: "query"
date: "2026-12-13T20:37:11.830575+00:00"
question: "issue-64 revision 1: isPutAllowed sealed refusal and transparent non-item gate mirror unlockNudge"
contributor: "graphify"
outcome: "useful"
source_nodes: ["isPutAllowed", "sealedContainerRefusal", "nonItemLockFindings", "unlockNudgeFindings"]
---

# Q: issue-64 revision 1: isPutAllowed sealed refusal and transparent non-item gate mirror unlockNudge

## Answer

isPutAllowed now requires sealedContainerRefusal undefined beside putRefusal; nonItemLockFindings mirrors unlockNudge hasOwn presence check for transparent, so transparent:false on non-items also findings. Cited isPutAllowed L72 itemHandlers.ts, sealedContainerRefusal L78 shared.ts, nonItemLockFindings L121 lockFields.ts.

## Outcome

- Signal: useful

## Source Nodes

- isPutAllowed
- sealedContainerRefusal
- nonItemLockFindings
- unlockNudgeFindings