---
type: "query"
date: "2026-12-13T10:09:11.854397+00:00"
question: "booleProducers booleHarness PRESS_REQUIREMENTS targetedUses cycle break and authored press test"
contributor: "graphify"
outcome: "useful"
source_nodes: ["tests_fixtures_booleharness_pressrequirementflags tests_fixtures_booleproducers_press_requirements tests_fixtures_booleharness tests_fixtures_booleproducers targetedUseShape"]
---

# Q: booleProducers booleHarness PRESS_REQUIREMENTS targetedUses cycle break and authored press test

## Answer

PRESS_REQUIREMENTS and pressRequirementFlags are canonical in tests/fixtures/booleHarness.ts; booleProducers imports the constant one-way for its press spec and re-exports the harness via export *. BME-40 derives expected requires from loadContent item-press-handle targetedUses[0].requires. BME-17 authored-bundle press test in BooleDishesPress derives requires/effects from the card row. BME-23 remains compositional, not claimed.

## Outcome

- Signal: useful

## Source Nodes

- tests_fixtures_booleharness_pressrequirementflags tests_fixtures_booleproducers_press_requirements tests_fixtures_booleharness tests_fixtures_booleproducers targetedUseShape