---
type: "query"
date: "2026-12-14T06:54:38.408313+00:00"
question: "Where is the restored-room transcript text produced and asserted?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["roomEntryLines(),transcript(),import-transcript.spec.ts,Exit"]
---

# Q: Where is the restored-room transcript text produced and asserted?

## Answer

roomEntryLines() in src/core/RoomText.ts builds room blocks; transcript() in e2e/helpers.ts reads .output-log divs; import-transcript.spec.ts is the I-01 assertion owner. Exit labels are rendered from Exit (src/core/Exit.ts), which is why a destination title appears inside an exit line.

## Outcome

- Signal: useful

## Source Nodes

- roomEntryLines(),transcript(),import-transcript.spec.ts,Exit