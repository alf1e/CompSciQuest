# Walkthrough trace — V4

**Status:** accepted V4 trace. It covers `area-entry-interface`,
`area-network-hub`, `area-1-2-concourse` (The Lexicon Dome, §4.1),
`area-1-4-concourse` (The House of Wisdom, §4.2), `area-assistance-ward`,
`area-1-2-1-data-representation` (The Relay Tower) and
`area-1-6-concourse` plus `area-1-6-logical-operators` (The Boole Study, §6), all
in the single world `world-wjec-gcse-computer-science-2025-spec`.

This trace is the editor's ordered, complete path from the world's start area and
`startRoomId` to `game-won`. It proves that each gate condition can be satisfied
in-world, that every declared room, exit, item, NPC topic, quiz, puzzle, hazard trigger
and hint target is reachable or triggerable, and that no dependency creates a
soft-lock. It records the command, the gate and the expected outcome at each
step. Scene prose stays in the render or the card; the only prose quoted here
is a clue whose wording is the evidence. Where the area has a `quests.yaml`,
its scenes are the reading view (`npm run content:render -- <area-id>
--player-facing`). It is built from the
accepted cards only, for the traced areas under
`docs/content/`: `entry-interface`, `network-hub`, `1-2-concourse`,
`1-4-concourse`, `assistance-ward`, `1-2-1-data-representation`,
`1-6-concourse` and `1-6-logical-operators`. The remaining files under `docs/content/topics/`
are ideation or parked records for unbuilt zones and contribute nothing to
this trace.

**Boot chain.** `createInitial` in `src/core/GameState.ts` takes the
sole world as `worlds.all[0]`, then resolves `startAreaId` and `startRoomId` by
ID; the trace starts at `room-arrival`.

## 1. Win set and completion sources

Per application-and-ui.md §11, `game-won` fires when every mapped spec topic with
`covered` status and evidence is completed. The whole-game win set is the topics
below; status, evidence and scores for each are recorded in
[`spec-topics.yaml`](spec-topics.yaml). Each topic below has a `complete-topic`
source on the path in §2, from a quiz `onPass` or a puzzle `onSolve`.

| Spec topic ID                    | Completion source(s) on the path                                                                                                                |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `switch-to-bit`                  | `quiz-relay-prologue` onPass after the engineer lesson (step 2), unscored and harmless                                                          |
| `data-types`                     | `quiz-relay-types` onPass and `puzzle-bin-the-values` onSolve (steps 4 and 5)                                                                   |
| `number-conversion`              | `quiz-relay-conversion` onPass and `puzzle-tally-the-carries` onSolve (steps 6 and 7)                                                           |
| `character-representation`       | `quiz-relay-characters` onPass, `puzzle-verify-the-glyphs` and the `puzzle-file-the-marks` sign off (steps 7 to 9)                              |
| `graphics-representation`        | `quiz-relay-graphics` onPass and `puzzle-frame-the-mosaic` onSolve (steps 7 and 8)                                                              |
| `sound-representation`           | `quiz-relay-sound` onPass, `puzzle-sample-the-wave` and the `puzzle-sign-the-signals` sign off (steps 10 to 12)                                 |
| `data-storage-units`             | `quiz-relay-capacity` onPass and `puzzle-climb-the-ladder` onSolve (steps 10 and 11)                                                            |
| `data-compression`               | `quiz-relay-compression` onPass and `puzzle-bale-the-archive` onSolve (steps 13 to 15)                                                          |
| `logical-operators` (Zone B, W5) | quiz passes and puzzle solves complete the topic; `quiz-final-demonstration` pass (§6 step 34) is the last win-gating quiz and fires `game-won` |

Where both a quiz `onPass` and a puzzle `onSolve` carry `complete-topic` for the
same Relay Tower topic, the quiz pass normally lands first in play, so the topic
completion notice fires there. Scoring is per achievement
(`application-and-ui.md` §10): the quiz pass awards its point at the pass and
the puzzle awards its point at completion, with no second completion notice.
The gate flags are unaffected by that ordering.

The end state is §6 step 34, because the win check also requires every
covered-topic quiz with questions to have been passed. Step 17 below is the
Relay Tower milestone. `tutorial-mechanics` and the duck are outside the win
set and are not completion sources; their status is recorded in
[`spec-topics.yaml`](spec-topics.yaml).

## 2. Ordered path from the world start to `game-won`

The Relay Tower is a hub and spoke: dock up to gallery, gallery up to hall, and
four spokes from the hall, each returning to the hall, plus `down` to the
gallery (N2). Hazards and
their counterplay are noted where they matter.

**Opening beats and optional Assistance Ward checkpoint:**

- **Title screen.** Modal overlay tells the opening story and ends "Ready to
  find a way out?"; it lifts after the first published batch. New Game starts
  at `room-arrival`.
- **A — `room-arrival`.** `npc-the-ai` with the attendance record. Exits:
  `east` to `room-network-hub`, `south` to `room-assistance-intake` (labelled
  in-world as the optional tutorial).
- **B — Conversation with `npc-the-ai` in `room-arrival`.**
  `topic-ai-why-here` "(Why am I here?)", scoped to this room: sets
  `npc-knows ai-ethics-and-implications`, which nests the three follow-up
  questions below it (no conversation node). `topic-ai-ducks` "(Do you know
  anything about the ducks?)": once-only, no effects, no coverage claim.
  `topic-ai-failure` "(What happens if I fail?)": `/dev/null` account, no
  mechanic list, scoped to this room. `topic-ai-recycling-bin` and the other
  follow-ups are active only after why-here. `topic-ai-default`: catch-all
  outside the ward and concourses (which carry their own scoped defaults, T1);
  its arrival route (`east` hub, `south` ward) speaks only in the arrival and
  its hub directions only in the hub, with neutral lines elsewhere.

- **B2 — The recycling-bin question and the fatal answer.**
  `topic-ai-recycling-bin` "Why is there no recycling bin?", scoped to
  `room-arrival`, states the `/dev/null` threat before asking whether the pupil
  is respectable. In `node-ai-respectable`: `topic-ai-respectable-yes` "(Yes,
  I'm respectable.)" earns praise and exits the node;
  `topic-ai-respectable-no` "(No, I'm not respectable.)" applies
  `change-lives: -3` as its sole effect (lives 3 to 0, `status: 'lost'`,
  `game-over`, application-and-ui.md §11); the question is not flagged as
  fatal. `restart` begins a fresh game;
  `topic-ai-respectable-default` keeps the question open with no effects, and
  `bye` or leaving ends it (T3). No teaching evidence.

- **C — Opening route choice.** From `room-arrival`: `east` to
  `room-network-hub`, or `south` to `room-assistance-intake`. The hub has five
  exits: `west` to arrival, `south` to the ward, `east` to `room-1-2-concourse`
  (The Lexicon Dome), `north` to `room-1-4-concourse` (The House of Wisdom) and
  `in` to `room-1-6-concourse` (the Garden Gate). In the hub,
  `topic-ai-escape` "(Which route is open?)", scoped to this room, explains the
  `south`, `east` and `north` routes, names the `in` Garden Gate route to the
  Boole Study, and gives the `west` return. `topic-ai-hub-centre`,
  `topic-ai-hub-history` and
  `topic-ai-hub-spec` are once-only, no-effect, no-coverage picks.
  `npc-custodian` has five once-only topics plus a catch-all; they set no flag
  and gate nothing. `tutorial-complete` is set on ward solve but gates nothing.
  The hub itself is navigation-only and owns no teaching topic or score.

- **C2.1 — South to `room-assistance-intake`.** Ungated; reachable south from
  `room-arrival` or south from `room-network-hub`. Exits: `east` to
  `room-assistance-demonstration`, `north` to `room-network-hub`. Items:
  `lyrics sheet`, `tally token`. AI topics: `topic-ai-ward-records` (place,
  records, audit, dial), `topic-ai-ward-intake` (look, examine, take),
  `topic-ai-ward-conversation`, `topic-ai-ward-answers`, `topic-ai-ward-hints`,
  `topic-ai-ward-failure`, `topic-ai-ward-save`, and catch-all
  `topic-ai-ward-default`. Guidance block: at most two steps, refreshed by
  `look`; variants keyed on `intake-ward-map-seen` and
  `nia-observation-recovered`; the level-3 hint carries the full chain.
  Commands: `look`, `examine lyrics sheet`, `take`/`drop` the tally token,
  `inventory`, `score`, `help`. Ward score 0; no hazard.

- **C2.2 — Nia recovery (DESCRIBE).** Source: `lyrics sheet` (examine it).
  `talk-to nia`: the stall pre-beat `topic-nia-song-stall` "(Can you name the
  song, Nia?)" (sequence, two steps, no effects, second menu line) shows her
  mouthing the title, stopping before she says it, and looking to the AI,
  which will not check or name it for her. Choose "Did you find my song, Nia?"
  (`topic-nia-observation`): sets `nia-observation-recovered`, applies
  `actorstate-nia-observant`, prints the signed DESCRIBE record naming `east`.
  `topic-nia-default` before recovery, `topic-nia-recovered-default` after.
  No gate depends on carrying the sheet or on picking the stall topic.

- **C2.2a — Intake interface lessons and guidance.** The five interface topics
  in C2.1 follow the opening explanation and command tour; the conversation
  lesson sends the player to Nia. `hint` may be used explicitly: one three-level
  ladder per ward room, naming the stalled step without the answer, two-turn
  cooldown, no score penalty, no automatic offer; upper rungs are state-aware
  and point `east` once Nia's record is signed (`assistance-ward/hints.yaml`).

- **C2.3 — East to `room-assistance-demonstration`.** Exits: `west` to intake,
  `north` to records. Fixtures: `practice cabinet`, `practice block`,
  `practice bell`, `computer screen`, `desktop`, `closet cat`, `striped hat`.
  Guidance variants keyed on `demonstration-bench-seen`, `cat-hatted`,
  `unlocked:item-assistance-practice-cabinet`, `has-item` on the practice key
  and block, and the two pupil records, plus two ahead variants keyed on
  `kofi-operation-recovered` and `kofi-base-on` without
  `mateo-reading-recovered` so Kofi-first staging stays state-true (bench
  variants carry neutral Kofi staging), plus three deleted-state variants
  keyed on `mateo-system32-deleted` crossed with the Kofi states ahead of
  the refresh-recovered variants; refreshed by `look`.
  `topic-ai-ward-demonstration` owns the bench lesson. Commands:
  `put hat on cat` (cat `targetedPuts`: practice key moves from the closed
  cabinet to the room, hat leaves play), `take practice key`,
  `unlock practice key with practice cabinet` (cabinet `unlockedBy` practice
  key; a wrong key refuses, key not consumed), `open practice cabinet`,
  `use practice bell` (harmless), then `show Mateo practice block` (leaves it
  in hand). `give Mateo practice block` is optional; the ward still completes
  without the cabinet contents. Keep the hat until the cat put and the key
  until the cabinet is open.

- **C2.3a — Optional CLIVE collection.** Inside the closed practice cabinet:
  `item-duck-clive` (examine the cabinet for the hinge cue). Commands:
  `put hat on cat`, `take practice key`, `unlock practice key with practice
cabinet`, `open practice cabinet` (reveals `CLIVE`), `take clive` (records
  `collected:item-duck-clive`). Tally `Ducks collected: 1 / 3` never drops on
  drop/give/put and survives save/load; Restart starts fresh. No route, score,
  quiz, hint, life or win condition depends on this beat.

- **C2.4 — Mateo and Kofi recoveries.** Mateo: examine `computer screen`, then
  `talk-to mateo`: the stall pre-beat `topic-mateo-reading-stall` "(Read me
  the screen, Mateo.)" (sequence, two steps, no effects) shows him stopping
  before the refresh wording, waiting for a finish the AI will not give.
  Choose `topic-mateo-refresh` or `topic-mateo-delete`; either signs READ.
  The delete also sets `mateo-system32-deleted`, blacks the screen and
  activates `topic-ai-sadistic-streak` in this room. Defaults:
  `topic-mateo-default`, `topic-mateo-recovered-default`,
  `topic-mateo-deleted-default`. Kofi: examine `desktop`, `talk-to kofi`: the
  stall pre-beat `topic-kofi-button-stall` "(Why have you not pressed a
  button, Kofi?)" (sequence, two steps, no effects, also gated on not
  `kofi-base-on`) shows his hand waiting above the buttons for an order the
  AI will not give. Choose `topic-kofi-desktop-base` (sets `kofi-base-on`,
  enters sticky `node-kofi-desktop`), then `topic-kofi-desktop-screen`
  (sets `kofi-operation-recovered`, applies `actorstate-kofi-cycling`).
  `topic-kofi-desktop-screen-early` signs nothing. Defaults:
  `topic-kofi-default`, `topic-kofi-recovered-default`. The recoveries are
  order-independent.

- **C2.5 — North to `room-assistance-records`.** Exits: `south` to
  demonstration, `west` to `room-network-hub`. Items: `Priya's poster`,
  `Gill Sans font`, `recovery board`, `calibration dial`. Guidance variants:
  `talk-to Priya` then the good-person line; after `priya-choice-taken`,
  `take gill sans font` then `use gill sans font on poster`; with the four
  pupil records signed, `talk-to ai` (starts the quiz, no menu pick); an
  early-return variant while REASON is signed and another record is blank;
  after the quiz, `use calibration dial`; after the puzzle, `west`. Refreshed
  by `look`; level-3 hint carries the full chain.

- **C2.6 — Priya recovery.** `talk-to priya`: the stall pre-beat
  `topic-priya-font-stall` "(Can you choose a font, Priya?)" (sequence, two
  steps, no effects, gated on not in `node-priya-choice`) states her Comic
  Sans premise and Gill Sans instinct and her wait for AI confirmation.
  Choose `topic-priya-choice-start` (enters sticky `node-priya-choice`), then
  `topic-priya-choice-made`: sets `priya-choice-taken`; Priya chooses Gill Sans.
  Then `take gill sans font`, `use gill sans font on poster`: the poster's
  `targetedUses` row (requires `priya-choice-taken`) is the only producer of
  `priya-reasoning-recovered` (also sets `priya-poster-gill-sans`, applies
  `actorstate-priya-reasoning`). `topic-priya-default` is the node fallback;
  `topic-priya-recovered-default` repeats afterwards. An idle `talk-to priya`
  grants no recovery.

- **C2.7 — Help practice and hint ladders.** `hint` is available in every ward
  room: `hint-assistance-intake`, `hint-assistance-demonstration` and
  `hint-assistance-orientation`. Three levels each, two-turn cooldown, no
  penalty; level 3 names the room chain (`east`; `north`; audit, dial, `west`).

- **C2.8 — Orientation quiz.** Before the four records are signed,
  `topic-ai-ward-quiz-gate` names them and starts no quiz. With all four,
  `topic-ai-ward-quiz` starts `quiz-assistance-orientation` on `talk-to ai`
  alone (no menu line at that state): questions `q-ao-01` to `q-ao-04`, pass 3
  of 4, score 0. Answer forms `answer N`, bare `N` and the verbatim option all
  work. Fail: no life lost, no move, unlimited retries. Pass sets
  `quiz-passed:quiz-assistance-orientation`, completes `tutorial-mechanics`.

- **C2.9 — Final calibration.** With all five prerequisites recorded (including
  the quiz pass), `use calibration dial` sets `assistance-dial-calibrated`;
  `assistance dial` is an alias. Early use changes nothing and names each
  missing record's source. `topic-ai-ward-calibration` names the last step and
  the five-record checklist.

- **C2.10 — Puzzle solve.** `puzzle-calibrate-assistance` (composite `all`
  requirement) sets `tutorial-complete` and prints a message ending `west`;
  the flag drives the `ward complete` sidebar label only. The completion
  notice fires once, at the quiz pass (C2.8). `topic-ai-ward-complete`
  (`talk-to AI`, `in-area`) confirms completion afterwards.

- **C2.11 — West to `room-network-hub`.** Ward exits are ungated and the ward
  can be skipped: intake `north` and records `west` both reach the hub.
  Producers: DESCRIBE `topic-nia-observation`; READ `topic-mateo-refresh` or
  `topic-mateo-delete`; REASON the poster's `targetedUses` after
  `topic-priya-choice-made`; OPERATE `topic-kofi-desktop-screen` after
  `topic-kofi-desktop-base`; ORIENTATION PASS `quiz-assistance-orientation`
  onPass; calibration `use calibration dial`. The four stall topics set no
  flag and gate nothing; each is refed from its pupil step in `quests.yaml`.
  The chain is acyclic, ends at
  `puzzle-calibrate-assistance`, and gates no teaching port. Both nodes are
  re-enterable; the quiz retries freely; optional `give` transfers strand
  nothing.

- **C2.12 — The hub's live exits.** Five exits, all to declared rooms:
  `west` to arrival, `south` to the ward, `east` to `room-1-2-concourse` (The
  Lexicon Dome), `north` to `room-1-4-concourse` (The House of Wisdom) and
  `in` to `room-1-6-concourse`. Take hub `east` into the dome, then its
  ungated `east` exit, to begin the Relay Tower at step 1.

- **C2.13 — The Lexicon Dome.** `room-1-2-concourse`: `topic-ai-lexicon-greeting`
  "(What do you think of the lower storeys?)", menu pick only, `once`; later
  picks reach `topic-ai-lexicon-default`. The global `topic-ai-default` is
  excluded here by its `isActive`. Fixed notes on the desk:
  `item-token-note`, `item-neighbour-note`, `item-learned-link-note`,
  `item-follow-note` (examinable only, no score, flag or coverage); the room's
  other fixed items are declared in its card and proofed in §4.1. Neither dark
  socket has an exit. `west` returns ungated to the hub, `east` leads ungated
  to `room-relay-dock`; on return, the loft's gated `west` lands here, then
  `west` again to the hub.

1. **`room-relay-dock`.** Enter from the Lexicon Dome's ungated east port. The
   dome is reached from the hub east port (C2.12 and C2.13). The tape carries the heat-haze telegraph `Heat haze off the racks and
faster clicks.` Read it, then take `item-clock-key`. `west` returns to the
   Lexicon Dome and `up` leads to the gallery.
2. **Up → `room-switch-gallery` (first entry).** Carrying the clock key prevents
   `hazard-relay-overheat`, whose `when` requires both no `gallery-cooled` and no
   carried key. No life is lost. Talk to `npc-relay-engineer`:
   `topic-engineer-switch-lesson` starts `quiz-relay-prologue`, which passes 2 of
   2, scores 0, costs no life and returns here, with `complete-topic
switch-to-bit`. `topic-engineer-lever-clue` carries the stamped line. The
   training switch is a fixed fixture, not a gate.
3. **USE the clock key on the operating lever here.** The matched `targetedUses`
   row writes `master-set` and `gallery-cooled` in one unscored rehearsal with an
   in-world message. This opens the gallery's `up` arch to the hall.
4. **Up → `room-relay-hall`** (gate `master-set`). Read the floor diagram
   showing five ways out. Take `item-type-legend`, `item-carry-token` and
   `item-boolean-type-tag`. Ask `npc-predecessor` for
   `topic-predecessor-duck-handover`, transferring `item-superposition-duck` as a
   delighted comic beat with no lesson, score or gate. Talk to
   `npc-bin-warden`: `topic-warden-types-lesson` starts `quiz-relay-types` with
   `complete-topic data-types`; `topic-warden-legend-clue` and
   `topic-warden-quest-c1` explain the Boolean link. USE `item-type-legend` on
   `item-bin-rack` → `type-sorted`.
5. **Down → gallery. USE `item-boolean-type-tag` on `item-training-bit-switch`**
   → `boolean-bit-linked`, the C1 quest action in the ancestor room. Solve
   `puzzle-bin-the-values`, which requires both `type-sorted` and
   `boolean-bit-linked`, with `complete-topic data-types`. Return `up` to the
   hall.
6. **North → `room-counting-deck`** (ungated). Carrying the carry token taken in
   the hall prevents `hazard-carry-surge`, whose hall tape telegraph is `A stuck
lamp drips carried ones into a tray.` No life is lost. Talk to
   `npc-carry-surveyor`: `topic-surveyor-conversion-lesson` starts
   `quiz-relay-conversion` with `complete-topic number-conversion`;
   `topic-surveyor-lamp-clue` and `topic-surveyor-quest-c2` explain the integer
   link. Take `item-integer-type-tag`. USE `item-carry-token` on
   `item-carry-lamp` → `counting-done`. The surveyor's C2 quest sends the tag
   back to the hall bins, so the tally sum waits for that link on the way out.
7. **South → hall. East → `room-mark-racks`** (gate `counting-done`). First USE
   `item-integer-type-tag` on `item-bin-rack` in the hall →
   `integer-binary-linked`, which completes `puzzle-tally-the-carries` with
   `complete-topic number-conversion`. Then go east. Take `item-stamp-pad`,
   `item-glyph-tile`, `item-character-code-slip`, `item-colour-code-chip` and the
   capacity rule, which is taken here specifically as the pre-entry
   countermeasure for the vault. Talk to `npc-character-registrar` and
   `npc-mosaic-framer`: their teaching topics start `quiz-relay-characters` and
   `quiz-relay-graphics`, and their clue and quest topics carry the pinned lines.
   USE `item-stamp-pad` on `item-glyph-tile` → `glyphs-verified`; the flag is
   written in the execute phase before the glyph-flake hazard is evaluated, so
   that hazard does not fire. USE `item-glyph-tile` on `item-mosaic-frame` →
   `mosaic-framed`.
8. **West → hall. North → deck.** USE `item-character-code-slip` on
   `item-tally-rod` → C3's `character-code-binary`, and `item-colour-code-chip`
   on `item-tally-rod` → C4's `pixel-colour-binary`, both in the ancestor deck.
   Solve `puzzle-verify-the-glyphs` (`glyphs-verified` plus
   `character-code-binary`) with `complete-topic character-representation`, then
   `puzzle-frame-the-mosaic` (`mosaic-framed` plus `pixel-colour-binary`) with
   `complete-topic graphics-representation`. If the tile was framed at step 7,
   the colour
   chip action here completes the frame puzzle and the file-marks puzzle in the
   same turn, awarding the two puzzles' points together.
9. **South → hall. East → racks.** Solve `puzzle-file-the-marks`, which requires
   `glyphs-verified`, `mosaic-framed` and `pixel-colour-binary`, so all three
   mark-racks actions are done, writing `marks-done`. This
   opens the hall's south arch.
10. **South → `room-signal-vault`** (gate `marks-done`). Carrying the capacity
    rule prevents `hazard-bit-rot`, whose hall notice telegraph is `Labels
 flake. Shelf labels must be sealed with the capacity rule.` No life is lost. Take `item-tone-wedge`,
    `item-depth-comparison-card` and `item-capacity-comparison-slip`. Talk to
    `npc-wave-sampler` and `npc-capacity-auditor`: their teaching topics start
    `quiz-relay-sound` and `quiz-relay-capacity`, and their clue topics send the
    two comparison tools back to the ancestor racks. USE `item-tone-wedge` on
    `item-sound-bench` → `wave-sampled`. USE `item-capacity-rule` on
    `item-capacity-ladder` → `capacity-sealed`, the lasting disarm for later
    vault visits.
11. **North → hall. East → racks.** USE `item-depth-comparison-card` on
    `item-glyph-tile` → C5's `bit-depth-sound-image`, and
    `item-capacity-comparison-slip` on `item-mosaic-frame` → C6's
    `storage-units-image`, both in the ancestor racks. With those links set,
    `puzzle-sample-the-wave` (`wave-sampled` plus `bit-depth-sound-image`)
    completes with `complete-topic sound-representation`, and
    `puzzle-climb-the-ladder` (`capacity-sealed` plus `storage-units-image`)
    completes with `complete-topic data-storage-units`. The lift door gate needs
    only `wave-sampled` and
    `capacity-sealed` from step 10, so it can open before these comparison
    actions. The byte-upward multiplier is taught before either is attempted.
    Return west to the hall.
12. **`puzzle-sign-the-signals`** (`wave-sampled` plus `capacity-sealed`) writes
    `signals-done` when a clean sample has been taken and the shelves are
    sealed, and a player who stalls is missing one of those two actions. This
    opens the hall's `in` arch.
13. **In → `room-archive-loft`** (gate `signals-done`). Take `item-bale-cord` and
    `item-ratio-measure`. Talk to `npc-archive-packer`:
    `topic-packer-compression-lesson` starts `quiz-relay-compression` with
    `complete-topic data-compression`, and `topic-packer-press-clue` carries the
    pinned line. USE `item-bale-cord` on `item-bale-press` → `archive-packed`,
    which opens the loft's west port.
14. **Out → hall. South → vault.** USE `item-ratio-measure` on
    `item-capacity-ladder` → C7's `ratio-size-units`, the ratio link to the
    taught capacity chain. Return `north` to the hall and `in` to the loft.
15. **Solve `puzzle-bale-the-archive`** (`archive-packed` plus
    `ratio-size-units`) with `complete-topic data-compression`. The west exit
    itself opened at step 13 when the cord was tied.
16. **West → `room-1-2-concourse`** (gate `archive-packed`), then **west →
    `room-network-hub`** (ungated dome exit). Every Relay Tower topic has a
    completion source and the zone can be left cleanly.
17. **Relay Tower topics complete.** The whole-game win is §6 step 34;
    continue at §6 step 19.

## 3. Gate conditions and their in-world satisfaction

The hub has five live exits, all to declared rooms: `west` to arrival,
`south` to the ward, `east` to the Lexicon Dome (then to the Relay Tower),
`north` to `room-1-4-concourse` and `in` to `room-1-6-concourse`. None requires
`tutorial-complete`, a bare world flag set by `puzzle-calibrate-assistance`,
driving `ward complete` but gating nothing
([storage-schema.md §3.3](../developer/storage-schema.md#33-invariants)). None of
the opening AI topics sets a gate flag.

| Room exit / gate            | Condition        | Satisfied by               | Two discoverable clues (N6)                |
| --------------------------- | ---------------- | -------------------------- | ------------------------------------------ |
| Arrival south → Intake      | none             | C2.1                       | Arrival prose; `topic-ai-why-here` reply   |
| Hub south → Intake          | none             | C2.1                       | Hub prose; `topic-ai-escape`               |
| Hub east → Lexicon Dome     | none             | C2.12                      | Hub prose; `item-port-label`               |
| Hub north → Concourse       | none             | C2.12                      | Hub prose; THE RULE MACHINE label          |
| Dome `west` → Hub           | none             | C2.13                      | Dome prose; _West_ way-through             |
| Dome `east` → Relay dock    | none             | C2.13                      | Dome prose; slate by the east arch         |
| Gallery `up` → Hall         | `master-set`     | step 3 clock key on lever  | Stamped housing line; engineer lever clue  |
| Hall `east` → Mark racks    | `counting-done`  | step 6 carry token on lamp | Painted route diagram; surveyor lamp line  |
| Hall `south` → Signal vault | `marks-done`     | step 9 sign off            | Painted route diagram; framer file clue    |
| Hall `in` → Archive loft    | `signals-done`   | step 12 sign off           | Painted route diagram; auditor ledger clue |
| Loft `west` → Lexicon Dome  | `archive-packed` | step 13 bale cord on press | Loft press notice; packer press clue       |

## 4. Reachability table (opening areas, Assistance Ward, concourses and Relay Tower)

Declarations are in the cards named in §2; this table records where each kind
is reached.

| Kind               | Declarations                                                                                         | Reached / triggered at                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------ | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rooms              | arrival, network hub, ward rooms and Relay Tower rooms from dock to loft, as declared in their cards | `room-arrival` is the world boot start; hub via its east exit or ward via `room-arrival` south; ward rooms via C2.1 to C2.5; `room-relay-dock` via hub east to the dome, then dome east; gallery via dock `up`; hall via gallery `up` after `master-set`; deck, racks, vault and loft via the four hall arches; each spoke returns to the hall and the loft's gated west port enters the Lexicon Dome (§4.1), whose ungated west port returns to the hub                                                                                                                                      |
| Exits              | all declared in the in-scope area cards                                                              | opening and ward gates in §3; the hub's five live exits (`west`, `south`, `east`, `north`, `in`); dock `west` and `up`; gallery `down` and gated `up`; hall `down` plus four arches (three gated); each spoke's return; loft `out` and gated `west`                                                                                                                                                                                                                                                                                                                                           |
| Items              | items declared in the Relay Tower, opening and ward cards                                            | each `initialRoom` is on the path. `item-clock-key` is in the dock, `item-carry-token` in the hall and `item-capacity-rule` in the mark racks so each is takeable before its hazard room. The quest tools start with their asking resident and are used in an ancestor room. `item-superposition-duck` starts in the hall and is granted by the predecessor on the duck topic, so the handover and the collection tally agree. `item-paper-tape` is a fixed fixture in the dock so the printed warning can be examined. Fixed fixtures have in-voice refusals and cannot be taken (P-TAKE-01) |
| Collectables       | `item-duck-clive` in the ward and `item-superposition-duck` in the hall                              | CLIVE is hidden until the practice cabinet opens and counts permanently. The Super(position) Duck is granted by the predecessor as a comedy beat, is collected with `collection: duck`, and carries no course fact, gate, score, quiz or hint target                                                                                                                                                                                                                                                                                                                                          |
| NPC topics         | Relay Tower actor topics declared in the card                                                        | every teaching resident owns one live quiz handoff and one quest invitation; clue topics reach the byte identical lines; the predecessor owns the duck handover and the comic sans beat; catch-alls carry their actor's room scope and the predecessor's is global (T2, T5). Once-only, no-effect, in-room confirmations are among them, owned by the relevant actor, selected from the numbered menu after their task is complete and gated only by that task's flag, quiz pass or puzzle solve                                                                                              |
| Quizzes            | Relay Tower quizzes plus the ward orientation quiz                                                   | each has a live teaching owner on the path. The prologue is unscored and harmless on pass; the scored quizzes score 1 on pass and stay with the quiz owner. On fail, a scored quiz loses a life and returns to the hall; a prologue fail returns to the gallery and loses no life                                                                                                                                                                                                                                                                                                             |
| Puzzles            | Relay Tower puzzles plus the ward root                                                               | bin, tally, the verify and frame siblings, the file marks sign off, the sample and climb siblings, the sign signals sign off and the bale archive. Every requirement flag has a producing `targetedUses` row or a puzzle onSolve; the graph is acyclic and fully reachable                                                                                                                                                                                                                                                                                                                    |
| Hazard triggers    | Relay Tower hazards; none in the ward                                                                | the three entry traps are prevented on the accepted path by carrying the clock key, carry token and capacity rule. Glyph flake is disarmed in the execute phase before it is evaluated and the cartridge is left unused. Each remains triggerable in an alternate careless state, with one life loss and a return to the hall                                                                                                                                                                                                                                                                 |
| Hint targets       | Relay Tower and ward ladders                                                                         | every hint target topic, quiz and puzzle exists on the path. Quest ladders open on an `any` of `turns-since` and two failed quiz attempts; later rungs use incrementing `hints-shown:<sequenceId>` values; cooldown 2, no penalty                                                                                                                                                                                                                                                                                                                                                             |
| Conversation nodes | the opening and ward nodes                                                                           | the Relay Tower uses `actorstate-ready` with no conversation nodes, so no node gates a teaching beat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

### 4.1 Reachability proof for the Lexicon Dome (`area-1-2-concourse`)

| Kind            | Declarations                                                                                                                                                        | Reached / triggered at                                                                                                                                                                                                                                                                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rooms           | one, `room-1-2-concourse`, the starting room of its own area                                                                                                        | entered east from `room-network-hub`, east from it into `room-relay-dock`, and west from `room-archive-loft` after `archive-packed`                                                                                                                                                                                                                                                     |
| Exits           | `west → room-network-hub`, `east → room-relay-dock`, both ungated                                                                                                   | C2.13 on the outward path; step 16 on the return. Both are open on first entry and on every return, so neither direction can soft-lock. The two dark sockets declare no exit and reach no unbuilt zone                                                                                                                                                                                  |
| Items           | fixed items declared in the card: `item-token-note`, `item-neighbour-note`, `item-learned-link-note`, `item-follow-note`, `item-section-slate`, `item-dark-sockets` | all start in `room-1-2-concourse` (the four notes on the desk in one pile) and are examinable via their ratified aliases. The top sheet is named **token note** in the room prose, giving the player a discoverable noun, since `look` prints no item list. None is portable, none carries a flag, `useText`, `targetedUses`, score or collection, so none can be lost or block a route |
| NPC topics      | `topic-ai-lexicon-greeting` and `topic-ai-lexicon-default`, bound to `npc-the-ai`                                                                                   | selected from the numbered menu by the prompt "What do you think of the lower storeys?" (match kind `ask`, empty `objectIds`, not keyword matching). Active only in `room-1-2-concourse`. `once` stops replay on later transits. Other menu picks reach the dome scoped `topic-ai-lexicon-default`. It owns no quiz, puzzle, flag, gate or teaching beat                                |
| Quizzes         | none                                                                                                                                                                | no question ID or assessment object exists here; the Relay Tower quizzes are unchanged and their scored-quiz failures still return to `room-relay-hall`                                                                                                                                                                                                                                 |
| Puzzles         | none                                                                                                                                                                | no PDG node or flag; the Relay Tower puzzle goals and the ward's calibration puzzle keep their IDs, requirements and edges                                                                                                                                                                                                                                                              |
| Hazard triggers | none                                                                                                                                                                | no life loss, no hazard and no duck                                                                                                                                                                                                                                                                                                                                                     |
| Hint targets    | none                                                                                                                                                                | no ladder is needed because there is no puzzle or quiz here                                                                                                                                                                                                                                                                                                                             |

The dome adds no completion source, score or `covered` topic. The path through
it is neutral: inward hub to dome to dock, outward loft to dome to hub, hub
east ungated, loft west gated by `archive-packed`.

### 4.2 Reachability proof for the House of Wisdom (`area-1-4-concourse`)

`room-1-4-concourse` is entered `north` from `room-network-hub` and returns
`south` to the hub (its only exit). `talk-to ai` and the greeting
`topic-ai-1-4-concourse-greeting` "(What is this room?)" enter
`node-ai-1-4-concourse-tour`; its topics (`topic-ai-1-4-concourse-khwarizmi`,
`topic-ai-1-4-concourse-numerals`, `topic-ai-1-4-concourse-tiles`,
`topic-ai-1-4-concourse-astrolabe`, `topic-ai-1-4-concourse-cipher`,
`topic-ai-1-4-concourse-water-clock`, `topic-ai-1-4-concourse-mihrab`,
`topic-ai-1-4-concourse-archways`, `topic-ai-1-4-concourse-doors`) are scoped
to the room and node, with `topic-ai-1-4-concourse-default` as fallback. The
fixed items declared in the card are examinable in the room. The three sealed
archways are labelled SEARCHING AND SORTING, MAINTAINABLE PROGRAMS and
VALIDATION AND VERIFICATION and declare no exit. No quiz, puzzle, hazard,
flag, gate, score or `covered` topic is introduced here.

## 5. Trace invariants

These cross-artefact rules hold across the accepted cards and this trace.

1. IDs are unique and aliases follow the scoped identity rule
   ([application-and-ui.md §5.2](../developer/application-and-ui.md#52-verb-table-and-handler-signature)).
   `warden` is scoped to `room-relay-hall`; bare `registrar` belongs to
   `npc-character-registrar` here.
2. The 1024 multiplier is taught only from the byte upward.
3. The hub has five live exits, all to declared rooms.
4. The Lexicon Dome is navigation only. It adds one room and its ungated exits,
   with the fixed items declared in its card. No score, flag, gate, quiz,
   puzzle, hazard, duck or `covered` topic is introduced, and the dark sockets
   have no exits. The hub east exit is ungated and the loft west gate
   `archive-packed` opens into the dome.

## 6. Zone B — The Boole Study (1.6.1 logical operators)

Zone B's cards are `docs/content/1-6-concourse/rooms.yaml` and the seven cards
under `docs/content/1-6-logical-operators/` (rooms, npcs, quizzes, puzzles,
hazards, hints, quests), plus the `network-hub` `in` exit. The quest trace in
`quests.yaml` (`quest-boole-study`) is the ordered reading view; scene prose
is cited from `npm run content:render -- 1-6-logical-operators
--player-facing`. The area's `startRoomId` is `room-entrance-hall`, titled
The Main Hall. The concourse is navigation-only; `in` from the hub with `out`
back keeps the approach planar. Inside the house, the Main Hall stair rises
to the new Upper Landing (navigation-only), the landing's west door opens to
the back stairs, and the servants' hall connects north to the Main Hall,
east to the pantry and up the service stair to the back stairs.

### 6.1 Zone B win-set contribution and completion sources

Zone B contributes one topic, `logical-operators` (1.6.1, L1706–1770: truth
tables for AND, OR, NOT and XOR, Boolean notation, Boolean algebra history,
solving problems). Every Boole quiz `onPass` carries `complete-topic
logical-operators` and every Boole puzzle solve completes the topic by its
authored effect or the derived completion in puzzles.md §3, so the topic
normally completes at the first trial or quiz. The win check also requires
every covered-topic quiz with questions passed, so the winning run ends with
the AI's closing quiz. Scores and status are recorded in
[`spec-topics.yaml`](spec-topics.yaml) (natural total 20: puzzles 12,
quizzes 8).

**Win point.** `quiz-final-demonstration` in the Prompt Press is the last
win-set quiz on this order: its topic is gated on `puzzle-settle-the-study`
solved, which needs the press printed, the confession heard and all four
operators settled. Passing it at step 34 triggers `game-won`. This keeps
every entity reachable before the end state, because
`application-and-ui.md` §4 suppresses commands after `game-won`.

The system-prompt beat frames `ai-ethics-and-implications` and is not in the
win set.

### 6.2 Ordered path, continued (steps 19–34)

Step numbers are retained trace identifiers, and step 18 was a deleted
summary beat.

- **19 — Hub hand-off and entry.** From `room-network-hub`, `in` →
  `room-1-6-concourse` (area change). `out` is the way back and
  `north` enters the Main Hall (`room-entrance-hall`, the area's
  `startRoomId`; area change). Talk to `npc-boole` (disguise
  defaults; his hall topics include the pendulum clock). Main Hall exits:
  south to the Garden Gate, north to the study, up to the Upper Landing,
  down to the servants' hall. No gate.
- **20 — The Upper Landing (navigation-only).** `up` from the Main Hall →
  `room-upper-landing` (no topic, cast, score or hazard; `down` to the Main
  Hall, `west` to the back stairs). Its window shows the Garden Gate marks
  and its bolted bedroom door opens nothing. The canonical route crosses it
  at step 24 and again at step 34.
- **21 — Downstairs trials (any order).** `down` → `room-servants-hall`.
  **AND:** ask `topic-and-trial-clue` (bell board card), optionally wrap the
  hand bell in the tea towel (`topic` none; card row sets
  `pop-quiz-muffled`) and lash the rubbish chute (`chute-lashed`), pull both
  bell cords → `puzzle-and-trial` onSolve (opens
  `item-sigil-case-and`; TAKE `item-sigil-dot` from it; `and-recruited`,
  `actorstate-and-recruited`); `topic-and-quiz` →
  `quiz-and` (3 q) → pass (`actorstate-and-recruited` restored).
  **OR:** ask `topic-or-trial-clue`; USE a burner ON the kettle (card
  `targetedUses` row) → `or-burner-lit`; `topic-or-tea-order` →
  `or-order-given` → `puzzle-or-trial` onSolve (opens
  `item-sigil-case-or`; TAKE `item-sigil-plus` from it; `or-recruited`);
  `quiz-or` (3 q) → pass. Do not ring an unmuffled hand
  bell: `hazard-pop-quiz` triggers once, one life, return to the Main Hall.
  Looking in an unlashed chute triggers `hazard-rubbish-chute` likewise;
  putting a carried item in the chute destroys it (`/dev/null`), refused
  for items still needed by an unsolved puzzle, an unpassed win-gating quiz
  or an exit whose target room still needs a producer. Putting the Comic
  Sans cartridge from the Relay Hall in instead destroys it and grants one
  life.
- **22 — Valve key.** In the servants' hall, TAKE `item-valve-key` (and the
  tea towel if not taken). Entering the back stairs without the key and
  without `boiler-cooled` triggers `hazard-boiler-overheat` once.
- **23 — Upstairs trials (any order).** `up` the service stair (or landing
  west) → `room-back-stairs`, carrying the valve key. **NOT:** USE valve
  key on brass valve → `boiler-cooled` (lasting disarm); ask
  `topic-not-trial-clue`; USE the sign (bare card `targetedUses` row) →
  `not-sign-turned`; `topic-not-door-closed` → `not-door-asked` →
  `puzzle-not-trial` onSolve (opens `item-sigil-case-not`; TAKE
  `item-sigil-negation` from it; `not-recruited`); the
  door stays bolted and the sign now agrees with it; `quiz-not` (3 q) →
  pass. **XOR:** ask `topic-xor-trial-clue`; TAKE one dish (soup or pudding;
  card `targetedTakes` row sets `xor-one-dish`); `topic-xor-one-course` →
  `xor-choice-said` → `puzzle-xor-trial` onSolve (opens
  `item-sigil-xor`'s case `item-sigil-case-xor`; TAKE `item-sigil-xor` from
  it; `xor-recruited`); `quiz-xor` (3 q) → pass.
- **24 — Portraits and crossing.** PUT XOR portrait in XOR frame and NOT
  portrait in NOT frame (back stairs); east to the Upper Landing, down to
  the Main Hall, down to the servants' hall; PUT AND portrait in AND frame
  and OR portrait in OR frame → `puzzle-operator-portraits` onSolve →
  `portraits-matched` (hung flags are set by the frames' card
  `targetedPuts` rows).
- **25 — Study.** North to the Main Hall, north → `room-boole-study`. Read
  `item-truth-table` (the teaching consolidation) and the testimony sheet;
  TAKE the black seal. Optional: OPEN ornament box, TAKE wooden goose
  (`item-wooden-goose`, collectible duck).
- **26 — Testimony.** Down to the servants' hall and SHOW black seal to AND
  (`topic-and-black-seal`, scoped there) → `testimony-liar-named` →
  `puzzle-testimony-table` onSolve → `dinner-settled`. (Showing the seal to
  OR, XOR or NOT gives their flavour readings and sets no flag.) Return
  north to the study and talk to Boole: `topic-boole-testimony-quiz` →
  `quiz-testimony` (3 q) → pass.
- **27 — Pantry row.** Servants' hall east → `room-pantry`. Read the riddle
  plate (`A . NOT B`); USE lever A, leave lever B, USE check plate
  (bare card `targetedUses` condition row) → `pantry-row-set` → `puzzle-pantry-row`
  onSolve → `pantry-open`. A wrong row is refused and both levers spring
  back, so the attempt repeats.
- **28 — Compound rows and quiz.** Study: USE spill on candles 00, 01 and
  11 (snuffer on 10 if lit) → the three lit flags; USE check dial
  (bare card `targetedUses` condition row) → `compound-rows-lit` →
  `puzzle-compound-rows` onSolve → `table-tested`. Back stairs: SHOW
  negation sigil to NOT → `topic-not-compound-quiz` (gated on the compound
  puzzle solved, `not-recruited`, `quiz-not` passed and not
  `study-settled`) → `quiz-compound-rows` (4 q) → pass
  (`actorstate-not-recruited` restored).
- **29 — Stamp notation.** North → `room-notation-cabinet` (gate: all four
  sigils held). USE each sigil on the notation press → the four stamps →
  `puzzle-stamp-notation` onSolve → `notation-mastered`.
- **30 — The press.** North → `room-prompt-press` (gate: all four sigils).
  USE press handle ON prompt press (card `targetedUses` row; requires the
  five records `notation-mastered`, `dinner-settled`, `pantry-open`,
  `portraits-matched`, `table-tested` plus `quiz-passed:quiz-testimony` and
  `quiz-passed:quiz-compound-rows`) → `press-warmed`, `boole-unmasked`,
  `actorstate-boole-caught`, `item-boole-system-prompt` granted and the
  prompt printed (step scene in the player-facing render). Bare `use press
handle` matches the bare card `targetedUses` row with the same requirements
  and effects, and `pull press handle` rewrites to the targeted form through
  the handle's verb alias.
- **31 — Confession.** Talk to `npc-boole` → `topic-boole-confession`
  (once; enters `node-boole-confession`) → `topic-boole-prompt-defined`
  (still opens "Great question."; sets `actorstate-boole-unmasked`) →
  `topic-boole-who-was-boole` (the exact biography; the slop drops) →
  `topic-boole-what-now` (plain and final; sets `actorstate-boole-gone`,
  exits the node and sets `confession-heard`). The press puzzle's
  requirements now all hold, so `puzzle-press-system-prompt` solves in the
  same turn → `study-settled` with its aftermath message.
- **32 — Settled visits (any order).** Servants' hall: `topic-and-settled`
  and `topic-or-settled` (each gated on `study-settled` and the gone state;
  each sets its `settled-*` flag and settled state). Back stairs:
  `topic-xor-settled` and `topic-not-settled` likewise.
- **33 — Settle puzzle.** The fourth settled flag completes
  `puzzle-settle-the-study` in that operator's room (canonical order above
  ends with NOT at the back stairs) → its settled-household message.
- **34 — Final demonstration.** Return east to the Upper Landing, down to
  the Main Hall, north to the study, north to the cabinet and north to the
  Prompt Press. Talk to `npc-the-ai` → `topic-ai-final-demonstration`
  (gated on `puzzle-settle-the-study` solved; the AI drops the professor
  costume and offers the way out in return for one final demonstration) →
  `quiz-final-demonstration` (9 q, pass 7) → pass. The topic is complete
  and every win-set quiz is now passed → **`game-won`**. End state: won,
  3 of 3 lives on the canonical path.

### 6.3 Gate conditions and their in-world satisfaction

Headline gates; full conditions are in the cards.

| Gate                                                                          | Condition                                                                                  | Satisfied at                                                    |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| Hub `in` → concourse                                                          | none                                                                                       | step 19                                                         |
| Concourse `north` → Main Hall                                                 | none                                                                                       | step 19                                                         |
| Main Hall exits                                                               | none                                                                                       | steps 19–24                                                     |
| Landing `west`/`down`, back-stairs `east`/`down`, servants' hall `north`/`up` | none                                                                                       | steps 20–24, 34                                                 |
| Study `north` → cabinet                                                       | `has-item` all four sigils                                                                 | step 29 (all four held since 21–23)                             |
| Cabinet `north` → press                                                       | `has-item` all four sigils                                                                 | step 30                                                         |
| Burner light                                                                  | card `targetedUses` burner on kettle                                                       | step 21                                                         |
| Portrait hangs                                                                | frame card `targetedPuts` rows                                                             | step 24                                                         |
| Seal show                                                                     | `in-room: room-servants-hall` AND not `testimony-liar-named`                               | step 26                                                         |
| Testimony solve                                                               | `testimony-liar-named` AND `and-recruited`                                                 | step 26 (AND recruited at 21)                                   |
| Compound solve                                                                | `compound-rows-lit` AND AND, OR and NOT recruited                                          | step 28                                                         |
| Compound quiz                                                                 | back stairs, compound puzzle solved, NOT recruited, `quiz-not` passed, not `study-settled` | step 28                                                         |
| Press handle                                                                  | five records AND `quiz-passed:quiz-testimony` AND `quiz-passed:quiz-compound-rows`         | step 30 (records by 21–29, quizzes at 26, 28)                   |
| Press puzzle                                                                  | `press-warmed`, five records, `confession-heard`, `quiz-passed:quiz-compound-rows`         | step 31                                                         |
| Confession entry                                                              | `boole-unmasked`, in-room press room, not settle puzzle solved                             | steps 30–31                                                     |
| Settled lines                                                                 | in-room per actor, `study-settled` AND `actorstate-boole-gone`                             | step 32                                                         |
| Settle puzzle                                                                 | `settled-and/or/xor/not`                                                                   | step 33                                                         |
| Final demonstration                                                           | in-room press room, settle puzzle solved, quiz not yet passed                              | step 34                                                         |
| Chute fall                                                                    | `on-item-used item-rubbish-chute` AND `not chute-lashed`                                   | avoided at step 21 (not looked in) or disarmed by the tea towel |

### 6.4 Reachability table (Zone B)

Declarations and counts are in the Zone B cards and `quests.yaml`; this
table records where each entity is reached. Quest steps are the trace in
`quests.yaml`; walkthrough steps above follow the same order.

| Entity                                                                                                                                                            | Covered at                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `room-1-6-concourse`                                                                                                                                              | step 19                                                                                                                                                                 |
| The Zone B rooms (`room-entrance-hall` Main Hall as `startRoomId`, the study, servants' hall, pantry, back stairs, Upper Landing, notation cabinet, prompt press) | steps 19–34                                                                                                                                                             |
| Items declared in the Zone B cards, plus the goose inside the ornament box and the prompt sheet inside the press                                                  | present in rooms on the path at the covering steps (not all examined); the duck `item-wooden-goose` is taken optionally at step 25                                      |
| `npc-boole` and `node-boole-confession`                                                                                                                           | steps 19, 25–26, 30–31; the gone-state default after step 31                                                                                                            |
| `npc-and-operator` and `npc-or-operator`                                                                                                                          | steps 21, 26 (AND seal; OR seal flavour), 32                                                                                                                            |
| `npc-xor-operator` and `npc-not-operator`                                                                                                                         | steps 23, 28 (NOT compound quiz), 32                                                                                                                                    |
| `npc-the-ai` (final demonstration)                                                                                                                                | step 34                                                                                                                                                                 |
| Zone B quizzes                                                                                                                                                    | steps 21, 23, 26, 28, 34                                                                                                                                                |
| Zone B puzzles                                                                                                                                                    | steps 21–33                                                                                                                                                             |
| Zone B hazard triggers                                                                                                                                            | steps 21–23 (all avoided on the canonical path; the chute and bell are optional)                                                                                        |
| Hint ladders in the Zone B cards                                                                                                                                  | every target is step-covered: trial ladders 21–23, portraits 24, testimony 26, pantry 27, compound 28, stamp 29, press/confession 31, settle 33, final demonstration 34 |
| All exits in the extension                                                                                                                                        | steps 19–34                                                                                                                                                             |
| Off-trace flavour reachable in play                                                                                                                               | `topic-boole-coal-fire` (Main Hall after `quiz-testimony`, before unmasking), XOR/NOT black-seal topics (their rooms, seal held), the wooden goose (step 25)            |

### 6.5 Per-topic evidence completion (Zone B)

| Spec topic                              | References                                                                                                                   | Evidence on the path                                                                                                                                                                                                                                                                    |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `logical-operators` (1.6.1; L1706–1770) | truth tables for AND, OR, NOT and XOR (L1712–1760); notation `A . B`, `A + B`, `A ⊕ B`; Boolean algebra history (L1762–1770) | taught in the trial clues and the study truth table (steps 21–25); retrieved in the Zone B quizzes (steps 21–34, seven quizzes, 28 questions); applied in the eleven Zone B puzzles (steps 21–33); completed through quiz `onPass` and puzzle solves, won at `quiz-final-demonstration` |

## 7. Verdict

All declared entities on the traced path (§§2–4 and §6) are reachable or
triggerable before step 34, with no soft-lock. Every win-set topic has a
completion source on the path, and the canonical path loses no life.
