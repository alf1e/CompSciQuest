---
type: "query"
date: "2026-12-17T12:00:27.865665+00:00"
question: "Create a husky post-merge hook regenerating full and player-facing markdown renders for areas with quests.yaml"
contributor: "graphify"
outcome: "useful"
---

# Q: Create a husky post-merge hook regenerating full and player-facing markdown renders for areas with quests.yaml

## Answer

Added .husky/post-merge to loop over docs/content areas owning quests.yaml, writing full-render.md and player-facing-render.md via content:render and formatting both with the local Prettier. Documented in content-toolchain.md section 9.

## Outcome

- Signal: useful