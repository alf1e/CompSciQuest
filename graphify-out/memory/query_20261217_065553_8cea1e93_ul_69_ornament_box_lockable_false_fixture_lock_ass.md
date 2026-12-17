---
type: "query"
date: "2026-12-17T06:55:53.936894+00:00"
question: "UL-69 ornament box lockable false fixture lock assertions"
contributor: "graphify"
outcome: "useful"
source_nodes: ["UnifiedLockingContentMigration.test.ts,itemOf(),parsedZone1()"]
---

# Q: UL-69 ornament box lockable false fixture lock assertions

## Answer

UL-69 in tests/content/UnifiedLockingContentMigration.test.ts now pins item-ornament-box as lock-free (lockable false, locked absent/false, unlockedBy undefined) and the other four migrated fixtures as lockable and locked with unchanged key lists.

## Outcome

- Signal: useful

## Source Nodes

- UnifiedLockingContentMigration.test.ts,itemOf(),parsedZone1()