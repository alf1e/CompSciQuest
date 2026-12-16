---
type: "code"
date: "2026-12-16T15:14:36.777375+00:00"
question: "HelpPanel OutputLog GameWindow src_ui_style 7.1 DOM layout help-panel output-log reading-surface command-reference-panel"
contributor: "graphify"
outcome: "useful"
source_nodes: ["HelpPanel", "OutputLog", "GameWindow", "CommandReferencePanel"]
---

# Q: HelpPanel OutputLog GameWindow src_ui_style 7.1 DOM layout help-panel output-log reading-surface command-reference-panel

## Answer

reading-surface is the single shared typography owner in style.css; OutputLog and HelpPanel both add the class; wide media query gives #help-panel flex:1 min-height:0 and removes the 32rem cap.

## Outcome

- Signal: useful

## Source Nodes

- HelpPanel
- OutputLog
- GameWindow
- CommandReferencePanel