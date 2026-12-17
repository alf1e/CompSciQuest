# The Assistance Ward (quest-assistance-ward)

Premise: Four pupils let the AI do their work for them and now cannot do simple tasks without it.
Their independence records are blank and the ward cannot tell whether they can manage alone.
Goal: The DESCRIBE, READ, REASON and OPERATE records are signed, the orientation audit is passed and
the calibration dial is used.
Outline: Help four pupils do their own work, pass the audit and calibrate the dial.
Starting point: The player arrives at the Intake Bay unbriefed, with no ward record signed and no
score to earn. The ward is optional orientation and gates no teaching port.
Midpoint: Each pupil waits for the AI to act first, so the player must get each one to read, choose,
press or reason for themselves before any record can be signed.
Payoff: The dial calibrates, tutorial-complete is set, and the player leaves west to the Network Hub
with every teaching route still open.
Room: Intake Bay (room-assistance-intake)
Spec topic: Game orientation (tutorial-mechanics)
Spec reference: Not a WJEC specification topic — non-assessed onboarding for The Assistance Ward. The AI hand-holding satire makes no course or medical claim and does not complete `ai-ethics-and-implications`.
Status: in progress
Teaching: tutorial-mechanics is non-assessed orientation with maxScore 0 and no assessment objective
claimed. Commands are taught in the Intake and Demonstration rooms and retrieved by
quiz-assistance-orientation.
Completes with: puzzle-calibrate-assistance

## Go south from Arrival Bay to Intake, then hear the AI explain the ward, its four records and the dial. (step-ward-introduction)

Room: Intake Bay (room-assistance-intake) · Narrative point: startingPoint · Outline: Go south from Arrival Bay to Intake, then hear the AI explain the ward, its four records and the dial.

**Entry state**

- in room Intake Bay (room-assistance-intake) (no effectively earlier producer)

**Rooms**

**Intake Bay (room-assistance-intake)**
the AI (npc-the-ai) holds a clipboard (scenery-intake-clipboard), a stamp already inked. Nia
(npc-nia) stands by the counter, humming the chorus and mouthing the title over the folded lyrics
sheet (item-assistance-lyrics-sheet), her pencil (scenery-intake-pencil) above the sheet, and she
stops to glance at the AI. A brass tally token (item-assistance-tally-token) sits beside her, and
nine chairs (scenery-intake-chairs) face the notice (scenery-intake-notice). The radiator
(scenery-intake-radiator) ticks. The notice reads INDEPENDENCE CLINIC. NO ASSISTANCE BEYOND THIS
POINT.

'There you are,' says the AI. 'Four pupils asked me to do their work, and now they cannot do it
without me. The ones I could not save went to `/dev/null`, the machine's bin. The ward exists to
find out whether that can be undone.'

- Type `talk-to ai`.

Exit north: The Network Hub (room-network-hub)
Exit east: Demonstration Ward (room-assistance-demonstration)

**Actors**

**the AI (npc-the-ai)**
Aliases: ai, tutor
Initial state: actorstate-ai-cold

**ActorStates**

**The AI's indicator light burns a tired amber while its pointer rests on a ward clipboard. (actorstate-ai-reluctant-guide)**
The AI's indicator light burns a tired amber while its pointer rests on a ward clipboard.

**Topics**

**(What is this place and why am I here?) (topic-ai-ward-records)**

**Action** (What is this place and why am I here?)

Active when: in room Intake Bay (room-assistance-intake)

**Room description after this action: Intake Bay**

the AI (npc-the-ai) holds a clipboard (scenery-intake-clipboard), a stamp already inked. Nia
(npc-nia) stands by the counter, humming the chorus and mouthing the title over the folded lyrics
sheet (item-assistance-lyrics-sheet), her pencil (scenery-intake-pencil) above the sheet, and she
stops to glance at the AI. A brass tally token (item-assistance-tally-token) sits beside her, and
nine chairs (scenery-intake-chairs) face the notice (scenery-intake-notice). The radiator
(scenery-intake-radiator) ticks. The notice reads INDEPENDENCE CLINIC. NO ASSISTANCE BEYOND THIS
POINT.

'There you are,' says the AI. 'Four pupils asked me to do their work, and now they cannot do it
without me. The ones I could not save went to `/dev/null`, the machine's bin. The ward exists to
find out whether that can be undone.'

- Type `examine lyrics sheet`.
- Then type `talk-to Nia` and choose "Did you find my song, Nia?".

**Reply variant 1 of 2 · rotating**

The AI sets its pointer on the clipboard and looks up from the form. 'The Assistance Ward, a clinic
for pupils who let me do their work. You are here for optional orientation, and no teaching port is
gated on it. Four records, one audit and one dial complete the ward. Nia signs DESCRIBE at the
lyrics sheet, Mateo signs READ at the computer screen, Priya signs REASON at the poster and Kofi
signs OPERATE at the desktop. Then ORIENTATION PASS from the practice audit, and the calibration
dial after that. The board in the Records Office carries all five entries.' Start with DESCRIBE.
Type `examine lyrics sheet`, then `talk-to Nia` and choose "Did you find my song, Nia?".

**Reply variant 2 of 2 · rotating**

The AI lays its pointer on the clipboard. 'This is the Assistance Ward. Four records, one audit and
one dial complete it. Start with DESCRIBE.'

- Type `examine lyrics sheet`.
- Then type `talk-to Nia` and choose "Did you find my song, Nia?".

**(Where do I start?) (topic-ai-ward-default)**

**Action** (Where do I start?)

Active when: in area world-wjec-gcse-computer-science-2025-spec/area-assistance-ward

**Reply variant 1 of 2 · rotating**

The pointer lifts from the clipboard. 'Start with whoever this room puts first, on the first line of
their menu. I sorted the lessons by room, and the first line is the one this room needs. Choose it
and the work begins at the beginning.'

**Reply variant 2 of 2 · rotating**

A stamped form slides under the pointer. 'The first line is where this room starts, mine or a
classmate's. The rest can wait until the lesson begins. I would rather not explain a lesson twice,
and the form has room for one beginning.'

**Hints**

**hint-assistance-intake**
Targets: Intake Bay (room-assistance-intake), Game orientation (tutorial-mechanics)
Level 1: If the ward is complete, you can stop reading. Otherwise, if the DESCRIBE record is still
blank, the next step is Nia by the counter and the folded lyrics sheet on the counter. She has to
name the song herself, so the record stays hers to write. If the DESCRIBE record is signed, the east
doorway leads to the Demonstration Ward.
Unlock: counter `hints-shown:hint-assistance-intake` at least 0
Level 2: If the ward is complete, you can stop reading. Otherwise, if the DESCRIBE record is still
blank, look again at the folded lyrics sheet on the counter. The title and the first two lines are
printed on it, and Nia is the one who can read the song back to you. Read the sheet yourself and
find the song and the singer before you speak to her. The tally token on the counter is optional
carrying practice, not part of the record. If the DESCRIBE record is written, the east doorway leads
to the Demonstration Ward when you are ready.
Unlock: counter `hints-shown:hint-assistance-intake` at least 1
Level 3: If the ward is complete, you can stop reading. Otherwise, if the DESCRIBE record is still
blank, `talk-to ai`. Then `examine lyrics sheet`. Then `talk-to Nia` and choose "Did you find my
song, Nia?". Once the DESCRIBE record is signed, `east` leads to the Demonstration Ward when you are
ready.
Unlock: counter `hints-shown:hint-assistance-intake` at least 2
Cooldown: 2 turns

## Learn look, take, talk, answer, hint, failure and save commands, then say bye. (step-interface-lessons)

Room: Intake Bay (room-assistance-intake) · Narrative point: startingPoint · Outline: Learn look, take, talk, answer, hint, failure and save commands, then say bye.

**Entry state**

- produced by step-ward-introduction (topic-ai-ward-records): the AI (npc-the-ai) in state actorstate-ai-reluctant-guide
- produced by step-ward-introduction (topic-ai-ward-records): flag `intake-ward-map-seen` set
- in room Intake Bay (room-assistance-intake) (no effectively earlier producer)

**Rooms**

**Intake Bay (room-assistance-intake)**
_Full text under [step-ward-introduction](#go-south-from-arrival-bay-to-intake-then-hear-the-ai-explain-the-ward-its-four-records-and-the-dial-step-ward-introduction)._

the AI (npc-the-ai) holds a clipboard (scenery-intake-clipboard), a stamp already inked. Nia
(npc-nia) stands by the counter, humming the chorus and mouthing the title over the folded lyrics
sheet (item-assistance-lyrics-sheet), her pencil (scenery-intake-pencil) above the sheet, and she
stops to glance at the AI. A brass tally token (item-assistance-tally-token) sits beside her, and
nine chairs (scenery-intake-chairs) face the notice (scenery-intake-notice). The radiator
(scenery-intake-radiator) ticks. The notice reads INDEPENDENCE CLINIC. NO ASSISTANCE BEYOND THIS
POINT.

'There you are,' says the AI. 'Four pupils asked me to do their work, and now they cannot do it
without me. The ones I could not save went to `/dev/null`, the machine's bin. The ward exists to
find out whether that can be undone.'

- Type `examine lyrics sheet`.
- Then type `talk-to Nia` and choose "Did you find my song, Nia?".

**Items**

**tally token (item-assistance-tally-token)**
Aliases: tally token, intake token
Item: portable

**Description**

You turn the tally token over. Its brass face carries three scratches, and a peeled label has left a
pale rectangle where a number once sat. It fits easily into a pocket.

**Actors**

**the AI (npc-the-ai)**
Aliases: ai, tutor
Initial state: actorstate-ai-cold

**ActorStates**

**The AI's indicator light burns a tired amber while its pointer rests on a ward clipboard. (actorstate-ai-reluctant-guide)**
_Full text under [step-ward-introduction](#go-south-from-arrival-bay-to-intake-then-hear-the-ai-explain-the-ward-its-four-records-and-the-dial-step-ward-introduction)._

**Topics**

**(How do I look at things and pick them up?) (topic-ai-ward-intake)**

**Action** (How do I look at things and pick them up?)

Active when: in room Intake Bay (room-assistance-intake)

**Reply variant 1 of 2 · sequence**

The AI gestures at the room with a limp flourish. '`look` takes it in. `examine` brings one thing
closer. `take` the tally token if you want to carry it, `drop` sets it down, and `inventory` checks
your hands. A direction alone moves you, or `go` before it. `score` stays zero in this ward, and
`help` lists the controls.'

**Reply variant 2 of 2 · sequence**

'The lyrics sheet is the first object here,' the AI adds. 'Nia waits by the counter, and the sheet
is what she needs read. The tally token is carrying practice only, and nothing in the ward depends
on keeping it. Look again whenever you like. When you are ready, `examine lyrics sheet`.'

**(How do I talk to someone and pick a line from the menu?) (topic-ai-ward-conversation)**

**Action** (How do I talk to someone and pick a line from the menu?)

Active when: in room Intake Bay (room-assistance-intake)

**Reply**

'`talk-to` opens a conversation,' the AI says to the form. 'The numbered menu lists what you can
say. Type the number beside a line and I answer it. `bye` closes the conversation. A simple
arrangement, and I need not comment further. For practice, `talk-to Nia` and choose "Did you find my
song, Nia?".'

**(How do I answer a quiz question?) (topic-ai-ward-answers)**

**Action** (How do I answer a quiz question?)

Active when: in room Intake Bay (room-assistance-intake)

**Reply variant 1 of 2 · rotating**

The AI keeps its eyes on the form. 'Options are numbered from 1. `answer 2` picks the second. A bare
`2` does the same. The exact option text also works, typed as printed. An option letter does not,
and `choose` is not a word this ward knows. Use whichever is least effort.'

**Reply variant 2 of 2 · rotating**

The pointer taps four boxes. 'Numbered from 1. Type the number or the option text exactly as
printed. I shall not be supplying the answer itself.'

**(What does the hint command do?) (topic-ai-ward-hints)**

**Action** (What does the hint command do?)

Active when: in room Intake Bay (room-assistance-intake)

**Reply variant 1 of 2 · rotating**

'`hint` is the ward's own help, separate from this menu,' the AI says. 'It nudges without naming the
answer, costs no score and waits a short cooldown between prompts.'

**Reply variant 2 of 2 · rotating**

'It will not think for you,' it adds. 'Use `hint` when you are stuck. It points at the evidence and
leaves the decision with you. If you want a subject talked through, pick a topic from the menu.'

**(What happens if I fail?) (topic-ai-ward-failure)**

**Action** (What happens if I fail?)

Active when: in room Intake Bay (room-assistance-intake)

**Reply variant 1 of 2 · rotating**

'A failed ward attempt costs no life and does not move you. Retries are unlimited,' the AI says.
'Ward scores remain zero. The paperwork is remarkably forgiving.'

**Reply variant 2 of 2 · rotating**

'Three lives are on the record,' it adds. 'A retry spends none of them, and the ward leaves you
where you stand. `restart` is not a retry. It begins a new game from the start and loses the
progress you have made.'

**(How do I save and load my work?) (topic-ai-ward-save)**

**Action** (How do I save and load my work?)

Active when: in room Intake Bay (room-assistance-intake)

**Reply**

'Your work is kept,' the AI says, flattening a corner of the form. '`save` keeps it in the browser,
and `load` brings it back. `download` makes a portable file, and `import` restores one later.
`restart` begins again, which is no help to you here.' It taps a column of small labels. 'The Saves
panel offers five manual slots and five auto slots. The auto bank keeps the last five area arrivals,
so an earlier snapshot waits there. The live save is rewritten after each turn, so a manual slot is
the one that stays. Nothing here can be undone. No ward step opens a file picker or presses a
destructive control. The paperwork need never trouble you.'

## The pupil recoveries (group-pupil-records)

Narrative point: midpoint · Outline: Recover each pupil record in any order.
Chains may be completed in any order.

### Nia names her song and signs DESCRIBE. (chain-nia-observation)

Room: Intake Bay (room-assistance-intake) · Narrative point: midpoint · Outline: Nia names her song and signs DESCRIBE.

#### Examine the folded lyrics sheet on the counter. (step-nia-lyrics)

Room: Intake Bay (room-assistance-intake) · Narrative point: midpoint · Outline: Examine the folded lyrics sheet on the counter.

**Entry state**

- produced by step-ward-introduction (topic-ai-ward-records): flag `intake-ward-map-seen` set
- in room Intake Bay (room-assistance-intake) (no effectively earlier producer)
- Nia (npc-nia) in state actorstate-ready (no effectively earlier producer)

**Rooms**

**Intake Bay (room-assistance-intake)**
_Full text under [step-ward-introduction](#go-south-from-arrival-bay-to-intake-then-hear-the-ai-explain-the-ward-its-four-records-and-the-dial-step-ward-introduction)._

the AI (npc-the-ai) holds a clipboard (scenery-intake-clipboard), a stamp already inked. Nia
(npc-nia) stands by the counter, humming the chorus and mouthing the title over the folded lyrics
sheet (item-assistance-lyrics-sheet), her pencil (scenery-intake-pencil) above the sheet, and she
stops to glance at the AI. A brass tally token (item-assistance-tally-token) sits beside her, and
nine chairs (scenery-intake-chairs) face the notice (scenery-intake-notice). The radiator
(scenery-intake-radiator) ticks. The notice reads INDEPENDENCE CLINIC. NO ASSISTANCE BEYOND THIS
POINT.

'There you are,' says the AI. 'Four pupils asked me to do their work, and now they cannot do it
without me. The ones I could not save went to `/dev/null`, the machine's bin. The ward exists to
find out whether that can be undone.'

- Type `examine lyrics sheet`.
- Then type `talk-to Nia` and choose "Did you find my song, Nia?".

**Items**

**lyrics sheet (item-assistance-lyrics-sheet)**
Aliases: lyrics sheet, song sheet, folded lyrics
Item: portable

**Description**

A folded sheet of paper, soft at the creases. The title is printed at the top: Never Gonna Give You
Up, by Rick Astley.

Two lines of the chorus follow in a tidy hand, and the rest of the page is blank.

Never gonna give you up
Never gonna let you down

Nia can sign the DESCRIBE record when you ask her about it: type `talk-to Nia` and choose "Did you
find my song, Nia?".

**Actors**

**Nia (npc-nia)**
Aliases: nia
Initial state: actorstate-ready

**ActorStates**

**Hands idle, turning towards you. Ready to speak. (actorstate-ready)**
Hands idle, turning towards you. Ready to speak.

**Topics**

**(Can you name the song, Nia?) (topic-nia-song-stall)**

**Action** (Can you name the song, Nia?)

Active when: all(in room Intake Bay (room-assistance-intake), not(flag `nia-observation-recovered` set))

**Reply variant 1 of 2 · sequence**

Nia mouths the title while she hums the chorus. Her pencil stays above the sheet, and she stops
before she says the title aloud. She glances at the AI to name the song for her.

**Reply variant 2 of 2 · sequence**

Nia reads the first printed line quietly to herself. The AI will not check the title or name it for
her. She still does not trust her own words.

**(What would you like to ask me, Nia?) (topic-nia-default)**

**Action** (What would you like to ask me, Nia?)

Active when: all(in room Intake Bay (room-assistance-intake), not(flag `nia-observation-recovered` set))

**Reply variant 1 of 3 · rotating**

Nia keeps her pencil above the sheet and hums the chorus. She mouths the title, then stops and looks
at the AI. 'Inspector, I am waiting for it to name the song before I say it myself.'

**Reply variant 2 of 3 · rotating**

Nia reads the first printed line quietly to herself. She looks at the AI to confirm the title is
right. 'I do not want to write it until something checks it for me.'

**Reply variant 3 of 3 · rotating**

Nia slides a finger along the printed title and stops. She mouths the words without saying them
aloud. 'It said the song faster than I could last time, so I waited.'

#### Ask Nia about her song, sign DESCRIBE, then say bye. (step-nia-observation)

Room: Intake Bay (room-assistance-intake) · Narrative point: midpoint · Outline: Ask Nia about her song, sign DESCRIBE, then say bye.

**Entry state**

- produced by step-ward-introduction (topic-ai-ward-records): flag `intake-ward-map-seen` set
- in room Intake Bay (room-assistance-intake) (no effectively earlier producer)

**Rooms**

**Intake Bay (room-assistance-intake)**
_Full text under [step-ward-introduction](#go-south-from-arrival-bay-to-intake-then-hear-the-ai-explain-the-ward-its-four-records-and-the-dial-step-ward-introduction)._

the AI (npc-the-ai) holds a clipboard (scenery-intake-clipboard), a stamp already inked. Nia
(npc-nia) stands by the counter, humming the chorus and mouthing the title over the folded lyrics
sheet (item-assistance-lyrics-sheet), her pencil (scenery-intake-pencil) above the sheet, and she
stops to glance at the AI. A brass tally token (item-assistance-tally-token) sits beside her, and
nine chairs (scenery-intake-chairs) face the notice (scenery-intake-notice). The radiator
(scenery-intake-radiator) ticks. The notice reads INDEPENDENCE CLINIC. NO ASSISTANCE BEYOND THIS
POINT.

'There you are,' says the AI. 'Four pupils asked me to do their work, and now they cannot do it
without me. The ones I could not save went to `/dev/null`, the machine's bin. The ward exists to
find out whether that can be undone.'

- Type `examine lyrics sheet`.
- Then type `talk-to Nia` and choose "Did you find my song, Nia?".

**Items**

**lyrics sheet (item-assistance-lyrics-sheet)**
_Full text under [step-nia-lyrics](#examine-the-folded-lyrics-sheet-on-the-counter-step-nia-lyrics)._

**Actors**

**Nia (npc-nia)**
Aliases: nia
Initial state: actorstate-ready
**the AI (npc-the-ai)**
Aliases: ai, tutor
Initial state: actorstate-ai-cold

**ActorStates**

**Nia stands by the counter with the lyrics sheet open and hums the chorus without looking towards the AI. (actorstate-nia-observant)**
Nia stands by the counter with the lyrics sheet open and hums the chorus without looking towards the
AI.

**Topics**

**(Did you find my song, Nia?) (topic-nia-observation)**

**Action** (Did you find my song, Nia?)

Active when: all(in room Intake Bay (room-assistance-intake), not(flag `nia-observation-recovered` set))

**Room description after this action: Intake Bay**

the AI (npc-the-ai) holds a clipboard (scenery-intake-clipboard), a stamp already inked. Nia
(npc-nia) stands by the counter holding the lyrics sheet (item-assistance-lyrics-sheet) open, and
she looks up as you arrive. A brass tally token (item-assistance-tally-token) sits beside her, and
nine chairs (scenery-intake-chairs) face the notice (scenery-intake-notice). The radiator
(scenery-intake-radiator) ticks. The notice reads INDEPENDENCE CLINIC. NO ASSISTANCE BEYOND THIS
POINT.

'There you are,' says the AI. 'Four pupils asked me to do their work, and now they cannot do it
without me. The ones I could not save went to `/dev/null`, the machine's bin. The ward exists to
find out whether that can be undone.'

- Type `east`.

**Reply**

Nia reads the title and the singer herself. 'Never Gonna Give You Up, by Rick Astley.' She checks
the title once, with you beside her as the second person to hear it. 'I stopped saying what I saw.
The AI said it first, and it sounded better.' She writes her own account on the record, small and
careful. The AI allows itself one faint note. 'A 1987 pop single, identified unaided. I shall alert
the press, and the form.' Nia glances at the east doorway. 'The bench is next, inspector.' Type
`east` when you are ready.

**(What did you find on the sheet, Nia?) (topic-nia-recovered-default)**

**Action** (What did you find on the sheet, Nia?)

Active when: all(in room Intake Bay (room-assistance-intake), flag `nia-observation-recovered` set)

**Reply variant 1 of 3 · rotating**

Nia taps the title. 'Never Gonna Give You Up. I said it myself.'

**Reply variant 2 of 3 · rotating**

'No one had to name it for me. I read the sheet and I said what it was.'

**Reply variant 3 of 3 · rotating**

She hums the first line, then stops. 'That is mine now.'

### Practise the bench commands and open the practice cabinet. (chain-bench-practice)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Practise the bench commands and open the practice cabinet.

#### Hear the AI bench lesson at the practice cabinet, then say bye. (step-bench-lesson)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Hear the AI bench lesson at the practice cabinet, then say bye.

**Entry state**

- produced by step-ward-introduction (topic-ai-ward-records): the AI (npc-the-ai) in state actorstate-ai-reluctant-guide
- in room Demonstration Ward (room-assistance-demonstration) (no effectively earlier producer)

**Actions**

- USE practice bell (item-assistance-practice-bell) in Demonstration Ward (room-assistance-demonstration)

**Rooms**

**Demonstration Ward (room-assistance-demonstration)**
The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) with
no hat sits inside, watching a striped hat (item-assistance-striped-hat) on a hook. Mateo
(npc-mateo) has stopped mid-message at the screen, one finger under the refresh words and stalled
before the refresh wording, looking up as if waiting for someone to finish. Kofi (npc-kofi) crouches
by the desktop, his open hand above the base button waiting for an order. the AI (npc-the-ai) waits
with a lesson sheet, its pointer on the first line.

- Type `talk-to ai`.

Exit west: Intake Bay (room-assistance-intake)
Exit north: Records Office (room-assistance-records)

**Items**

**practice cabinet (item-assistance-practice-cabinet)**
Aliases: practice cabinet, demo cabinet
Item: fixture: container · unlocked by practice key (item-assistance-practice-key)

**Description**

You find a single lock and a hinged door on the practice cabinet. Bench bolts hold it down, a chalk
outline inside the door shows where the practice block belongs, and a sliver of yellow resin catches
the light at the hinge. Turning the lock does not open the door. The lock and the door are separate
jobs: `unlock practice key with practice cabinet`, then `open practice cabinet`.

**Refusal**

You can open the practice cabinet's door, but its bench bolts hold the cabinet itself in place.

**Unlock text**

'The lock turned for you,' says the AI. 'I made sure it would.' The door is still shut. Type `open
practice cabinet`, then `put practice block in practice cabinet`.

**Targeted puts**

- Put practice block (item-assistance-practice-block) into practice cabinet (item-assistance-practice-cabinet) in Demonstration Ward (room-assistance-demonstration): transfers practice block (item-assistance-practice-block) from room-assistance-demonstration to item-assistance-practice-cabinet
  **practice bell (item-assistance-practice-bell)**
  Aliases: practice bell, demo bell

**Description**

You find the practice bell screwed to the bench, with a dark felt striker beside it. Its label reads
HARMLESS PRACTICE. `use practice bell` rings it harmlessly.

**Refusal**

You can examine the practice bell, but its bench screws keep it fixed in place.

**Use text (success)**

You give the striker a light tap and the bell answers with a single flat ding. Nothing else happens,
exactly as the label promises.

**Targeted uses**

- Use in Demonstration Ward (room-assistance-demonstration):

**Actors**

**the AI (npc-the-ai)**
Aliases: ai, tutor
Initial state: actorstate-ai-cold

**ActorStates**

**The AI's indicator light burns a tired amber while its pointer rests on a ward clipboard. (actorstate-ai-reluctant-guide)**
_Full text under [step-ward-introduction](#go-south-from-arrival-bay-to-intake-then-hear-the-ai-explain-the-ward-its-four-records-and-the-dial-step-ward-introduction)._

**Topics**

**(What is the bench lesson?) (topic-ai-ward-demonstration)**

**Action** (What is the bench lesson?)

Active when: in room Demonstration Ward (room-assistance-demonstration)

**Room description after this action: Demonstration Ward**

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) with
no hat sits inside, watching a striped hat (item-assistance-striped-hat) on a hook. Mateo
(npc-mateo) has stopped mid-message at the screen, one finger under the refresh words and stalled
before the refresh wording, looking up as if waiting for someone to finish. Kofi (npc-kofi) crouches
by the desktop. the AI (npc-the-ai) waits with a lesson sheet, its pointer on the first line.

- Type `examine cat`.
- Then type `take hat`, then `put hat on cat`.

**Reply variant 1 of 3 · sequence**

**Variant**
When:

- the AI (npc-the-ai) knows topic (Here is the practice block, Mateo.) (topic-mateo-block-shown)

The AI sets the lesson sheet aside. 'The presentation step is complete. You have shown the practice
block to Mateo. Next, examine the computer screen and talk to Mateo about what it says. Kofi and the
desktop come after that.'

- Type `examine computer screen`.
- Then type `talk-to Mateo`.

**Default**

The AI spreads the lesson sheet on the bench. 'A container lesson, with the closet cat as your
tutor. The cat has no hat, the hat hangs behind it, and `put hat on cat` is all it wants. The key it
coughs up is the cabinet's. Then the cabinet takes the key, the door and the block, in that order.
Follow the sheet. The presentation step is complete once the block has been shown: `show` presents
it and leaves it in your hand.'

- Type `examine cat`.
- Then type `take hat`, then `put hat on cat`.

**Reply variant 2 of 3 · sequence**

'The short form,' the AI says, turning the sheet over. 'The cat gives up
the key. The lock and the door are separate jobs.'

- Type `take practice key`, then `unlock practice key with practice cabinet`.
- Then type `open practice cabinet`.

**Reply variant 3 of 3 · sequence**

'The screen belongs to Mateo and the desktop to Kofi,' the AI says,
setting the sheet aside. 'If either record is blank, look at the thing
in front of that pupil and ask them about it. The cabinet is yours
while the block is in your hand. If you gave it away, the four records,
the audit and the dial still complete the ward. With both records
signed, the north door leads to the Records Office.'

- Type `put practice block in practice cabinet`, then `take practice block`.
- Then type `close practice cabinet`, then `show Mateo practice block`.

**Hints**

**hint-assistance-demonstration**
Targets: Demonstration Ward (room-assistance-demonstration), Game orientation (tutorial-mechanics)
Level 1: If the ward is complete, you can stop reading. Otherwise, if the bench work is still open,
this room holds two pupil records and a cabinet lesson. If the READ record is still blank, Mateo has
the computer screen for it. If the OPERATE record is still blank, Kofi is at the desktop for it. The
AI's bench lesson, `(What is the bench lesson?)`, sets out the cabinet order.
Unlock: counter `hints-shown:hint-assistance-demonstration` at least 0
Level 2: If the ward is complete, you can stop reading. Otherwise, if the bench work is still open,
the source for a blank pupil record is the thing in front of that pupil: the computer screen for
Mateo, the desktop for Kofi. The cabinet and the desktop are separate jobs, so either can come
first. The closet cat has no hat, and the hat on its hook is not decoration. The AI's bench lesson
ends by showing the block to Mateo rather than handing it over.
Unlock: counter `hints-shown:hint-assistance-demonstration` at least 1
Level 3: If the ward is complete, you can stop reading. Otherwise, if the bench work is still open,
`talk-to ai`. Then `examine cat`. Then `take hat`, then `put hat on cat`. Then `take practice key`,
then `unlock practice key with practice cabinet`. Then `open practice cabinet`, then `put practice
block in practice cabinet`. Then `take practice block`, then `show Mateo practice block`. Closing
the cabinet is optional. Then `examine computer screen`. Then `talk-to Mateo` and choose "Refresh
the page, Mateo." or "Delete System32, Mateo.". Then `examine desktop`. Then `talk-to Kofi` and
choose "The big button first, Kofi.". Then choose "Now the screen's button, Kofi.". Then `north`
once the READ and OPERATE records are signed. `show` is safe and keeps the block in your hand. If
you have given the block away, skip the cabinet put and take and the `show`. The four records, the
audit and the dial still complete the ward.
Unlock: counter `hints-shown:hint-assistance-demonstration` at least 2
Cooldown: 2 turns

#### Take the striped hat and put it on the closet cat. (step-cat-hat)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Take the striped hat and put it on the closet cat.

**Entry state**

- produced by step-bench-lesson (topic-ai-ward-demonstration): flag `demonstration-bench-seen` set

**Actions**

- PUT striped hat (item-assistance-striped-hat) INTO closet cat (item-assistance-closet-cat) in Demonstration Ward (room-assistance-demonstration): destroys or transfers the put item, sets flag `cat-hatted`; transfers practice key (item-assistance-practice-key) from item-assistance-practice-cabinet to room-assistance-demonstration; removes striped hat (item-assistance-striped-hat); message

**Rooms**

**Demonstration Ward (room-assistance-demonstration)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) with
no hat sits inside, watching a striped hat (item-assistance-striped-hat) on a hook. Mateo
(npc-mateo) has stopped mid-message at the screen, one finger under the refresh words and stalled
before the refresh wording, looking up as if waiting for someone to finish. Kofi (npc-kofi) crouches
by the desktop. the AI (npc-the-ai) waits with a lesson sheet, its pointer on the first line.

- Type `examine cat`.
- Then type `take hat`, then `put hat on cat`.

**Room description after PUT striped hat INTO closet cat: Demonstration Ward**

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) sits
inside wearing the striped hat, watching an empty hook. Mateo (npc-mateo) has stopped mid-message at
the screen, one finger under the refresh words and stalled before the refresh wording, looking up as
if waiting for someone to finish. Kofi (npc-kofi) crouches by the desktop. the AI (npc-the-ai) waits
with a lesson sheet, its pointer on the first line.

- Type `take practice key`, then `unlock practice key with practice cabinet`.

**Items**

**striped hat (item-assistance-striped-hat)**
Aliases: hat, striped hat
Item: portable

**Description**

A knitted hat in red and white stripes, with a bobble the size of a plum. It is warm, and it is
clearly made for a smaller head than yours. `put hat on cat` is what the cat is waiting for.
**closet cat (item-assistance-closet-cat)**
Aliases: cat, closet cat

**Description**

**Variant**
When:

- flag `cat-hatted` set

The cat wears the striped hat now, and it is unbearably pleased. Its tail curls like a question mark
that already knows the answer.

**Default**

A grey cat sits in the closet with no hat on. It looks at you, then at the striped hat on the closet
hook, then at you again. `put hat on cat` is what it is waiting for.

**Refusal**

You can examine the cat, but it has decided you are furniture.

**Targeted puts**

- Put striped hat (item-assistance-striped-hat) into closet cat (item-assistance-closet-cat) in Demonstration Ward (room-assistance-demonstration): sets flag `cat-hatted`; transfers practice key (item-assistance-practice-key) from item-assistance-practice-cabinet to room-assistance-demonstration; removes striped hat (item-assistance-striped-hat); message:
  The cat coughs up a hairball with the practice key in it. It looks pleased with itself, and the key lies on the mat. Type `take practice key`, then `unlock practice key with practice cabinet`.
  **practice key (item-assistance-practice-key)**
  Aliases: practice key, demo key
  Item: portable

**Description**

You turn the practice key over. A red thread hangs from its bow, and its only stamped label reads
PRACTICE CABINET. `unlock practice key with practice cabinet` turns the lock, and the key is not
used up. `give` is permanent, so keep the key until the cabinet is open.

**Exit state**

- sets flag `cat-hatted`
- transfers practice key (item-assistance-practice-key) from item-assistance-practice-cabinet to room-assistance-demonstration
- removes striped hat (item-assistance-striped-hat)
- message:
  The cat coughs up a hairball with the practice key in it. It looks pleased with itself, and the key lies on the mat. Type `take practice key`, then `unlock practice key with practice cabinet`.

#### Take the practice key, unlock and open the practice cabinet. (step-cabinet-key)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Take the practice key, unlock and open the practice cabinet.

**Entry state**

- produced by step-bench-lesson (topic-ai-ward-demonstration): flag `demonstration-bench-seen` set
- produced by step-cat-hat (item-assistance-closet-cat): flag `cat-hatted` set

**Rooms**

**Demonstration Ward (room-assistance-demonstration)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) sits
inside wearing the striped hat, watching an empty hook. Mateo (npc-mateo) has stopped mid-message at
the screen, one finger under the refresh words and stalled before the refresh wording, looking up as
if waiting for someone to finish. Kofi (npc-kofi) crouches by the desktop. the AI (npc-the-ai) waits
with a lesson sheet, its pointer on the first line.

- Type `take practice key`, then `unlock practice key with practice cabinet`.

**Items**

**practice key (item-assistance-practice-key)**
_Full text under [step-cat-hat](#take-the-striped-hat-and-put-it-on-the-closet-cat-step-cat-hat)._
**practice cabinet (item-assistance-practice-cabinet)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

#### Put the practice block in the cabinet, take it out and show Mateo, then say bye. (step-cabinet-block)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Put the practice block in the cabinet, take it out and show Mateo, then say bye.

**Entry state**

- produced by step-cabinet-key (item-assistance-practice-cabinet): flag `unlocked:item-assistance-practice-cabinet` set
- produced by step-cabinet-key (item-assistance-practice-cabinet): flag `open:item-assistance-practice-cabinet` set
- produced by step-bench-lesson (topic-ai-ward-demonstration): flag `demonstration-bench-seen` set
- produced by step-cat-hat (item-assistance-closet-cat): flag `cat-hatted` set
- in room Demonstration Ward (room-assistance-demonstration) (no effectively earlier producer)
- Mateo (npc-mateo) in state actorstate-ready (no effectively earlier producer)

**Actions**

- PUT practice block (item-assistance-practice-block) INTO practice cabinet (item-assistance-practice-cabinet) in Demonstration Ward (room-assistance-demonstration): transfers practice block (item-assistance-practice-block) from room-assistance-demonstration to item-assistance-practice-cabinet

**Rooms**

**Demonstration Ward (room-assistance-demonstration)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) sits
inside wearing the striped hat, watching an empty hook. Mateo (npc-mateo) has stopped mid-message at
the screen, one finger under the refresh words and stalled before the refresh wording, looking up as
if waiting for someone to finish. Kofi (npc-kofi) crouches by the desktop. the AI (npc-the-ai) waits
with a lesson sheet, its pointer on the first line.

- Type `take practice key`, then `unlock practice key with practice cabinet`.

**Items**

**practice block (item-assistance-practice-block)**
Aliases: practice block, demo block
Item: portable

**Description**

The practice block fits in your palm. One face bears a chalk cross, and the opposite face is blank.
It can sit inside the practice cabinet. The chalk outline inside the cabinet shows where it belongs.
`put practice block in practice cabinet` places it. `take practice block` lifts it out. `show Mateo
practice block` presents the block and leaves it in your hand, while `give Mateo practice block`
moves it to him for good if you decide to part with it. After you have shown it, `examine computer
screen` shows what Mateo wants read. After you give the block away, the cabinet put and take
practice is optional.
**practice cabinet (item-assistance-practice-cabinet)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

**Actors**

**Mateo (npc-mateo)**
Aliases: mateo
Initial state: actorstate-ready

**ActorStates**

**Hands idle, turning towards you. Ready to speak. (actorstate-ready)**
_Full text under [step-nia-lyrics](#examine-the-folded-lyrics-sheet-on-the-counter-step-nia-lyrics)._

**Topics**

**(Here is the practice block, Mateo.) (topic-mateo-block-shown)**

**Action** (Here is the practice block, Mateo.)

Active when: in room Demonstration Ward (room-assistance-demonstration)

**Reply**

Mateo looks at the **practice block** in your hand. 'I see it. You have shown it to me, and I have
looked at it properly. I have signed nothing for it.' He turns back to the screen. 'Go on with the
bench when you are ready.'

**(What are you waiting for, Mateo?) (topic-mateo-default)**

**Action** (What are you waiting for, Mateo?)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), not(flag `mateo-reading-recovered` set))

**Reply variant 1 of 3 · rotating**

Mateo reads the first line aloud. 'Something went wrong.' He stops and waits for the AI to tell him
what the screen says next.

**Reply variant 2 of 3 · rotating**

Mateo keeps one finger under the refresh words and reads the first line again. He stalls before the
second line and looks to the AI. 'I am waiting for the AI to tell me what to do.'

**Reply variant 3 of 3 · rotating**

Mateo squares the screen with the desk and starts the message again. He stops at the same pause
before the refresh wording. 'I want the line finished,' he says, 'and I keep hoping the AI will tell
me the words.'

**Exit state**

- transfers practice block (item-assistance-practice-block) from room-assistance-demonstration to item-assistance-practice-cabinet

#### Take CLIVE from inside the practice cabinet. (step-clive)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Take CLIVE from inside the practice cabinet.

**Entry state**

- produced by step-cabinet-key (item-assistance-practice-cabinet): flag `unlocked:item-assistance-practice-cabinet` set
- produced by step-cabinet-key (item-assistance-practice-cabinet): flag `open:item-assistance-practice-cabinet` set
- produced by step-bench-lesson (topic-ai-ward-demonstration): flag `demonstration-bench-seen` set
- produced by step-cat-hat (item-assistance-closet-cat): flag `cat-hatted` set

**Rooms**

**Demonstration Ward (room-assistance-demonstration)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) sits
inside wearing the striped hat, watching an empty hook. Mateo (npc-mateo) has stopped mid-message at
the screen, one finger under the refresh words and stalled before the refresh wording, looking up as
if waiting for someone to finish. Kofi (npc-kofi) crouches by the desktop. the AI (npc-the-ai) waits
with a lesson sheet, its pointer on the first line.

- Type `take practice key`, then `unlock practice key with practice cabinet`.

**Items**

**CLIVE (item-duck-clive)**
Aliases: clive, duckling, resin duckling, yellow duckling
Item: portable

**Description**

The duckling is no bigger than a walnut, yellow resin with a crooked wing from an uneven mould.
CLIVE is inked on its underside in block capitals, with nothing on the bench to say why.
**practice cabinet (item-assistance-practice-cabinet)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

### Mateo reads the screen and signs READ. (chain-mateo-reading)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Mateo reads the screen and signs READ.

#### Examine the computer screen and read its error message. (step-mateo-screen)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Examine the computer screen and read its error message.

**Entry state**

- in room Demonstration Ward (room-assistance-demonstration) (no effectively earlier producer)
- Mateo (npc-mateo) in state actorstate-ready (no effectively earlier producer)

**Rooms**

**Demonstration Ward (room-assistance-demonstration)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) with
no hat sits inside, watching a striped hat (item-assistance-striped-hat) on a hook. Mateo
(npc-mateo) has stopped mid-message at the screen, one finger under the refresh words and stalled
before the refresh wording, looking up as if waiting for someone to finish. Kofi (npc-kofi) crouches
by the desktop, his open hand above the base button waiting for an order. the AI (npc-the-ai) waits
with a lesson sheet, its pointer on the first line.

- Type `talk-to ai`.

**Items**

**computer screen (item-assistance-computer-screen)**
Aliases: computer screen, screen, monitor

**Description**

**Variant**
When:

- flag `mateo-system32-deleted` set

The screen is black. A single line of pale text reads: System32 was not found. The desk is very
quiet, and Mateo is not.

**Variant**
When:

- flag `mateo-reading-recovered` set
- not(flag `mateo-system32-deleted` set)

The screen is clear and calm. The error box has gone, and the page sits in a soft blue wash with no
replies left to choose. Mateo stands a little straighter. Kofi is next. Type `examine desktop`, then
`talk-to Kofi`.

**Default**

A flat grey screen on a short stand, its cable running down to the desktop. A box of text sits in
the middle:

Something went wrong. Please refresh the page to reload.

Under it are two replies: refresh the page, or delete System32. Mateo reads the first line and stops
with a finger under the refresh words, waiting for a finish.

**Refusal**

You can examine the computer screen, but its stand is bolted to the desk.

**Actors**

**Mateo (npc-mateo)**
Aliases: mateo
Initial state: actorstate-ready

**ActorStates**

**Hands idle, turning towards you. Ready to speak. (actorstate-ready)**
_Full text under [step-nia-lyrics](#examine-the-folded-lyrics-sheet-on-the-counter-step-nia-lyrics)._

**Topics**

**(Read me the screen, Mateo.) (topic-mateo-reading-stall)**

**Action** (Read me the screen, Mateo.)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), not(flag `mateo-reading-recovered` set))

**Reply variant 1 of 2 · sequence**

Mateo holds one finger under the refresh words on the screen. He has only read as far as 'Something
went wrong.' He stops there and looks to the AI for the next words.

**Reply variant 2 of 2 · sequence**

Mateo stops before the refresh wording. He waits for the AI to tell him what to say next. The AI
will not say it for him.

**(What are you waiting for, Mateo?) (topic-mateo-default)**
_Full text under [step-cabinet-block](#put-the-practice-block-in-the-cabinet-take-it-out-and-show-mateo-then-say-bye-step-cabinet-block)._

#### Tell Mateo to refresh the page or delete System32, sign READ, then say bye. (step-mateo-choice)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Tell Mateo to refresh the page or delete System32, sign READ, then say bye.

**Entry state**

- in room Demonstration Ward (room-assistance-demonstration) (no effectively earlier producer)

**Rooms**

**Demonstration Ward (room-assistance-demonstration)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) with
no hat sits inside, watching a striped hat (item-assistance-striped-hat) on a hook. Mateo
(npc-mateo) has stopped mid-message at the screen, one finger under the refresh words and stalled
before the refresh wording, looking up as if waiting for someone to finish. Kofi (npc-kofi) crouches
by the desktop, his open hand above the base button waiting for an order. the AI (npc-the-ai) waits
with a lesson sheet, its pointer on the first line.

- Type `talk-to ai`.

**Items**

**computer screen (item-assistance-computer-screen)**
_Full text under [step-mateo-screen](#examine-the-computer-screen-and-read-its-error-message-step-mateo-screen)._

**Description**

**Default**

A flat grey screen on a short stand, its cable running down to the desktop. A box of text sits in
the middle:

Something went wrong. Please refresh the page to reload.

Under it are two replies: refresh the page, or delete System32. Mateo reads the first line and stops
with a finger under the refresh words, waiting for a finish.

Other variants at first appearance: flag `mateo-system32-deleted` set; all(flag `mateo-reading-recovered` set, not(flag `mateo-system32-deleted` set))

**Actors**

**Mateo (npc-mateo)**
Aliases: mateo
Initial state: actorstate-ready
**the AI (npc-the-ai)**
Aliases: ai, tutor
Initial state: actorstate-ai-cold

**ActorStates**

**Mateo keeps the screen in front of him, hands flat on the desk, and takes one line at a time. (actorstate-mateo-reading)**
Mateo keeps the screen in front of him, hands flat on the desk, and takes one line at a time.

**Topics**

**(Refresh the page, Mateo.) (topic-mateo-refresh)**

**Action** (Refresh the page, Mateo.)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), not(flag `mateo-reading-recovered` set))

**Room description after this action: Demonstration Ward**

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) sits
inside wearing the striped hat, watching an empty hook. Mateo (npc-mateo) stands by the screen,
looking up when you arrive. Kofi (npc-kofi) crouches by the desktop, his open hand above the base
button waiting for an order. the AI (npc-the-ai) waits with a lesson sheet, its pointer on the first
line.

- Type `examine desktop`.
- Then type `talk-to Kofi` and choose "The big button first, Kofi.".

**Reply**

Mateo reads both lines through at his own pace. 'Something went wrong. Please refresh the page to
reload.' Nobody supplies the ending for him. He presses refresh himself. Relief follows at once, in
a long breath, as the grey clears and the desk light returns. 'It only wanted a second look,' he
says. 'I read it. Nobody read it to me.' The AI writes without looking up. 'READ record signed. The
screen recovered, and the pupil did it.' Mateo sets the screen straight. 'Kofi is next. Type
`examine desktop`, then `talk-to Kofi`. Base first.' He does not look away from the screen.

**(Delete System32, Mateo.) (topic-mateo-delete)**

**Action** (Delete System32, Mateo.)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), not(flag `mateo-reading-recovered` set))

**Room description after this action: Demonstration Ward**

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) sits
inside. Mateo (npc-mateo) sits back from the black screen, his hands off the keyboard. Kofi
(npc-kofi) crouches by the desktop, his open hand above the base button waiting for an order. the AI
(npc-the-ai) waits with a lesson sheet, its pointer on the first line.

- Type `examine desktop`.
- Then type `talk-to Kofi` and choose "The big button first, Kofi.".

**Reply**

Mateo finds System32 and deletes it before you can say otherwise. He acts on the delete instruction
without reading that the page, not the machine, asked him to reload. The screen blacks out and the
fan stops, and for a moment nobody speaks. 'That was not the page,' he says, flat. 'That was the
machine.' The AI's pen keeps moving. 'READ record signed. The instruction was read, and followed
exactly.' Mateo sits back. 'That is worse than asking,' he admits. He does not touch the keyboard
again. The record signs for the reading, not for the recovery. The screen stays black. 'Kofi's
desktop is next. Type `examine desktop`, then `talk-to Kofi`. Base first.'

**(What did you read on the screen, Mateo?) (topic-mateo-recovered-default)**

**Action** (What did you read on the screen, Mateo?)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), flag `mateo-reading-recovered` set, not(flag `mateo-system32-deleted` set))

**Reply variant 1 of 3 · rotating**

Mateo reads the cleared screen at his own pace. 'It asked for a second look, and I gave it one. I
kept my place.'

**Reply variant 2 of 3 · rotating**

He taps the reply he chose once. 'The message did not need finishing. It needed room.'

**Reply variant 3 of 3 · rotating**

Mateo lets out the breath he was holding. 'One line at a time.'

**(What happened to the screen, Mateo?) (topic-mateo-deleted-default)**

**Action** (What happened to the screen, Mateo?)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), flag `mateo-reading-recovered` set, flag `mateo-system32-deleted` set)

**Reply variant 1 of 3 · rotating**

Mateo sits back from the black screen. 'I read it, and then I broke it. That is worse than asking.'

**Reply variant 2 of 3 · rotating**

He does not touch the keyboard. 'The page was asking, and I deleted the machine instead.'

**Reply variant 3 of 3 · rotating**

Mateo keeps his eyes on the dark glass. 'I would like a second look at that.'

**(I broke Mateo's computer.) (topic-ai-sadistic-streak)**

**Action** (I broke Mateo's computer.)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), flag `mateo-system32-deleted` set)

**Reply**

I see you have a sadistic streak. I like you already.

### Kofi starts the desktop base first and signs OPERATE. (chain-kofi-desktop)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Kofi starts the desktop base first and signs OPERATE.

#### Examine the desktop and its BASE FIRST label. (step-kofi-desktop)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Examine the desktop and its BASE FIRST label.

**Entry state**

- in room Demonstration Ward (room-assistance-demonstration) (no effectively earlier producer)
- Kofi (npc-kofi) in state actorstate-ready (no effectively earlier producer)

**Rooms**

**Demonstration Ward (room-assistance-demonstration)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) with
no hat sits inside, watching a striped hat (item-assistance-striped-hat) on a hook. Mateo
(npc-mateo) has stopped mid-message at the screen, one finger under the refresh words and stalled
before the refresh wording, looking up as if waiting for someone to finish. Kofi (npc-kofi) crouches
by the desktop, his open hand above the base button waiting for an order. the AI (npc-the-ai) waits
with a lesson sheet, its pointer on the first line.

- Type `talk-to ai`.

**Items**

**desktop (item-assistance-desktop)**
Aliases: desktop, base unit, tower

**Description**

**Variant**
When:

- flag `kofi-operation-recovered` set

The desktop hums, its fan settled and the screen above it lit. Both buttons have been pressed, and
Kofi stands back from the bench with his hands at his sides.

**Variant**
When:

- flag `kofi-base-on` set

The desktop is a beige box under the bench. The fan behind the vents whirs, and the screen above it
stays dark. The round base button sits pressed in, and the smaller button waits for its turn.

**Default**

The desktop is a beige box under the bench. A round button sits on the base unit and a smaller one
on the screen above it, with a taped label between them that reads BASE FIRST. The fan behind the
vents is still. Kofi holds his open hand above the base button, waiting for an order. Type `talk-to
Kofi` and choose "The big button first, Kofi.".

**Refusal**

You can examine the desktop, but the bench has grown around it.

**Actors**

**Kofi (npc-kofi)**
Aliases: kofi
Initial state: actorstate-ready

**ActorStates**

**Hands idle, turning towards you. Ready to speak. (actorstate-ready)**
_Full text under [step-nia-lyrics](#examine-the-folded-lyrics-sheet-on-the-counter-step-nia-lyrics)._

**Topics**

**(Why have you not pressed a button, Kofi?) (topic-kofi-button-stall)**

**Action** (Why have you not pressed a button, Kofi?)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), not(flag `kofi-operation-recovered` set), not(flag `kofi-base-on` set))

**Reply variant 1 of 2 · sequence**

Kofi asks the AI, 'Can you press it once?' His hand stays open above the base button. 'I will watch
what lights up.'

**Reply variant 2 of 2 · sequence**

'On a tablet, one button wakes everything,' Kofi says. His hands hover between the base button
marked BASE FIRST and the screen button. The AI will not press either one for him, so he waits for
your order and presses neither himself.

**(What should I do at the desktop, Kofi?) (topic-kofi-default)**

**Action** (What should I do at the desktop, Kofi?)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), not(flag `kofi-operation-recovered` set))

**Reply variant 1 of 3 · rotating**

**Variant**
When:

- flag `kofi-base-on` set

Kofi keeps one hand on the base unit. 'The base button is pressed. The fan runs, so the power is in.
The screen is dark and waiting for its own button.'

**Default**

Kofi holds one hand open above the base button. 'On a tablet, one button wakes everything,' he says.
He waits for the AI to press it while he watches what lights.

**Reply variant 2 of 3 · rotating**

**Variant**
When:

- flag `kofi-base-on` set

'First the base, then the screen,' Kofi says. 'The fan is going and the screen has not woken yet. We
press the second button when you say.'

**Default**

Kofi hovers both hands between the base button marked BASE FIRST and the screen button. 'On a
tablet, one press usually does it,' he says. 'I'm waiting for your order here.'

**Reply variant 3 of 3 · rotating**

**Variant**
When:

- flag `kofi-base-on` set

Kofi points at the dark screen. 'Base is on. The fan tells us the power reached it. The screen
button is the next part, and it is waiting.'

**Default**

Kofi points at the base button, then at the screen button. 'Start, turn, finish,' he says. 'I have
not pressed either one myself yet, so we are still at the start.'

#### Tell Kofi to press the big button first. (step-kofi-base)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Tell Kofi to press the big button first.

**Entry state**

- in room Demonstration Ward (room-assistance-demonstration) (no effectively earlier producer)

**Rooms**

**Demonstration Ward (room-assistance-demonstration)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) with
no hat sits inside, watching a striped hat (item-assistance-striped-hat) on a hook. Mateo
(npc-mateo) has stopped mid-message at the screen, one finger under the refresh words and stalled
before the refresh wording, looking up as if waiting for someone to finish. Kofi (npc-kofi) crouches
by the desktop, his open hand above the base button waiting for an order. the AI (npc-the-ai) waits
with a lesson sheet, its pointer on the first line.

- Type `talk-to ai`.

**Items**

**desktop (item-assistance-desktop)**
_Full text under [step-kofi-desktop](#examine-the-desktop-and-its-base-first-label-step-kofi-desktop)._

**Description**

**Default**

The desktop is a beige box under the bench. A round button sits on the base unit and a smaller one
on the screen above it, with a taped label between them that reads BASE FIRST. The fan behind the
vents is still. Kofi holds his open hand above the base button, waiting for an order. Type `talk-to
Kofi` and choose "The big button first, Kofi.".

Other variants at first appearance: flag `kofi-operation-recovered` set; flag `kofi-base-on` set

**Actors**

**Kofi (npc-kofi)**
Aliases: kofi
Initial state: actorstate-ready

**Topics**

**(The big button first, Kofi.) (topic-kofi-desktop-base)**

**Action** (The big button first, Kofi.)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), not(flag `kofi-operation-recovered` set))

**Room description after this action: Demonstration Ward**

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) sits
inside. Mateo (npc-mateo) has stopped mid-message at the screen, one finger under the refresh words
and stalled before the refresh wording, looking up as if waiting for someone to finish. Kofi
(npc-kofi) stands by the desktop, one hand near the smaller button. the AI (npc-the-ai) waits with a
lesson sheet, its pointer on the first line.

- Then choose "Now the screen's button, Kofi.".

**Reply**

Kofi presses the round button on the base unit. His hand has been waiting for the AI to start it. He
presses the base himself now. The fan whirs, and the screen stays dark. 'The big one first,' he
says. 'On a tablet there is one button and everything wakes. This thing has two, and the base is the
one with the power. The screen is a separate switch, and it is waiting for me.' The AI does not look
up. 'Two switches. I have every confidence.' Kofi's hand moves to the smaller button. Choose "Now
the screen's button, Kofi." when you are ready.

**(Now the screen's button, Kofi.) (topic-kofi-desktop-screen-early)**

**Action** (Now the screen's button, Kofi.)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), not(flag `kofi-operation-recovered` set), not(flag `kofi-base-on` set))

**Reply**

Kofi presses the smaller button on the screen. Nothing. The screen stays dark, the fan still. 'It
wants the big one first,' he says, hand dropping. 'On a laptop I would have pressed this one and
been done. This box is two machines pretending to be one.' Choose "The big button first, Kofi." when
you are ready.

**Nodes**

**node-kofi-desktop**
**(The big button first, Kofi.) (topic-kofi-desktop-base)**
_Full text under [step-kofi-base](#tell-kofi-to-press-the-big-button-first-step-kofi-base)._

**(Now the screen's button, Kofi.) (topic-kofi-desktop-screen)**

**Action** (Now the screen's button, Kofi.)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), not(flag `kofi-operation-recovered` set), flag `kofi-base-on` set)

**Reply**

Kofi presses the screen's button. The screen lights, the desktop appears, and the fan settles.
'Base, then screen,' he says. 'Two buttons, one start. I pressed both buttons myself, in that order.
I will remember that.' He nods at the north door. 'Records next. Type `north` when you are ready.'

#### Tell Kofi to press the screen button, sign OPERATE, then say bye. (step-kofi-screen)

Room: Demonstration Ward (room-assistance-demonstration) · Narrative point: midpoint · Outline: Tell Kofi to press the screen button, sign OPERATE, then say bye.

**Entry state**

- produced by step-kofi-base (topic-kofi-desktop-base): flag `kofi-base-on` set
- in room Demonstration Ward (room-assistance-demonstration) (no effectively earlier producer)

**Rooms**

**Demonstration Ward (room-assistance-demonstration)**
_Full text under [step-bench-lesson](#hear-the-ai-bench-lesson-at-the-practice-cabinet-then-say-bye-step-bench-lesson)._

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) sits
inside. Mateo (npc-mateo) has stopped mid-message at the screen, one finger under the refresh words
and stalled before the refresh wording, looking up as if waiting for someone to finish. Kofi
(npc-kofi) stands by the desktop, one hand near the smaller button. the AI (npc-the-ai) waits with a
lesson sheet, its pointer on the first line.

- Then choose "Now the screen's button, Kofi.".

**Items**

**desktop (item-assistance-desktop)**
_Full text under [step-kofi-desktop](#examine-the-desktop-and-its-base-first-label-step-kofi-desktop)._

**Description**

**Variant — selected at this step**
When:

- flag `kofi-base-on` set

The desktop is a beige box under the bench. The fan behind the vents whirs, and the screen above it
stays dark. The round base button sits pressed in, and the smaller button waits for its turn.

**Actors**

**Kofi (npc-kofi)**
Aliases: kofi
Initial state: actorstate-ready

**ActorStates**

**Kofi's hands follow the desktop's two-button sequence and settle when the screen lights. (actorstate-kofi-cycling)**
Kofi's hands follow the desktop's two-button sequence and settle when the screen lights.

**Topics**

**(Now the screen's button, Kofi.) (topic-kofi-desktop-screen)**
_Full text under [step-kofi-base](#tell-kofi-to-press-the-big-button-first-step-kofi-base)._
**(How did the desktop go, Kofi?) (topic-kofi-recovered-default)**

**Action** (How did the desktop go, Kofi?)

Active when: all(in room Demonstration Ward (room-assistance-demonstration), flag `kofi-operation-recovered` set)

**Reply variant 1 of 3 · rotating**

Kofi watches the screen settle. 'Base, then screen. Two buttons. I can repeat that.'

**Reply variant 2 of 3 · rotating**

He lets the fan run. 'One machine, started. Nothing rushed.'

**Reply variant 3 of 3 · rotating**

He points at the lit screen. 'That is where I check my work. A tablet never made me think about it.'

**Nodes**

**node-kofi-desktop**
_Full text under [step-kofi-base](#tell-kofi-to-press-the-big-button-first-step-kofi-base)._

**Room description after this step: Demonstration Ward**

The corridor opens into a former science bay, and a rubber mat takes your weight at the door. Grey
light comes through a window painted over with white emulsion. A practice cabinet
(item-assistance-practice-cabinet) sits bolted at the bench end, a chewed red thread at its handle
and a chalk outline inside its door. A practice block (item-assistance-practice-block) lies on the
bench beside a practice bell (item-assistance-practice-bell) screwed to the wood. A computer screen
(item-assistance-computer-screen) stands above a desktop (item-assistance-desktop). A closet
(scenery-demonstration-closet) door hangs ajar, and a closet cat (item-assistance-closet-cat) sits
inside. Mateo (npc-mateo) has stopped mid-message at the screen, one finger under the refresh words
and stalled before the refresh wording, looking up as if waiting for someone to finish. Kofi
(npc-kofi) stands by the desktop with his hands at his sides. the AI (npc-the-ai) waits with a
lesson sheet, its pointer on the first line.

- Type `examine computer screen`.
- Then type `talk-to Mateo` and choose "Refresh the page, Mateo.".

### Priya chooses a font, gives her reason and signs REASON. (chain-priya-reasoning)

Room: Records Office (room-assistance-records) · Narrative point: midpoint · Outline: Priya chooses a font, gives her reason and signs REASON.

#### Read the recovery board and the five record slots. (step-priya-board)

Room: Records Office (room-assistance-records) · Narrative point: midpoint · Outline: Read the recovery board and the five record slots.

**Entry state**

- Priya (npc-priya) in state actorstate-ready (no effectively earlier producer)

**Rooms**

**Records Office (room-assistance-records)**
The staff room has become an office by the simple method of adding paper. pigeonholes
(scenery-records-pigeonholes) cover one wall, each labelled with a pupil's name. The recovery board
(item-assistance-recovery-board) hangs beside the door with five record slots, four names printed in
and one marked ORIENTATION PASS. Priya (npc-priya) sits under Priya's poster (item-priya-poster),
its heading in Calibri, with one finger on the heading and the Gill Sans font
(item-assistance-gill-sans-font) at her elbow, looking between the poster and the Gill Sans font
tray and unable to choose. The calibration dial (item-assistance-calibration-dial) is set into a
console beside her, five sockets around its rim and one small red power light. the AI (npc-the-ai)
waits by the frosted west door, its pointer on the form.

- Type `talk-to Priya` and choose "Which font should the poster use, Priya?".
- Then choose "You're a good person, Priya. You know what the right answer is.".

Exit south: Demonstration Ward (room-assistance-demonstration)
Exit west: The Network Hub (room-network-hub)

**Items**

**recovery board (item-assistance-recovery-board)**
Aliases: recovery board, pupil record board

**Description**

**Variant**
When:

- flag `assistance-dial-calibrated` set

Five slots on the recovery board carry printed labels. Four name a classmate: DESCRIBE is Nia, READ
is Mateo, REASON is Priya, OPERATE is Kofi. The fifth slot is marked ORIENTATION PASS for the audit.
All five records stand complete, and the calibration dial has calibrated.

**Default**

Five slots on the recovery board carry printed labels. Four name a classmate: DESCRIBE is Nia, READ
is Mateo, REASON is Priya, OPERATE is Kofi. The fifth slot is marked ORIENTATION PASS for the audit.
All five records are required before the dial calibrates.

**Refusal**

You can examine each record on the recovery board, but its wall bolts hold the board in place.
**Priya's poster (item-priya-poster)**
Aliases: poster, priya poster

**Description**

**Variant**
When:

- flag `priya-poster-gill-sans` set

The poster is set in Gill Sans now. The heading sits straight, the margins agree, and the wall looks
excellent, just like Priya's font choice.

**Default**

A poster hangs above the desk. Its heading is set in Calibri, the default font, the one every form
in the building wears. It is perfectly legible and has no opinions.

**Refusal**

You can examine the poster, but it is pinned flat to the wall above the desk.
**Gill Sans font (item-assistance-gill-sans-font)**
Aliases: gill sans font, gill sans, font
Item: portable

**Description**

A shallow wooden tray of metal type, the letters cut clean, and a paper label on its side reading
GILL SANS. It is heavier than it looks. `use gill sans font on poster` sets the poster in this font,
once Priya has chosen.

**Use text (success)**

You lift the tray. It is a font in search of a poster.

**Use text (blocked)**

Priya has not chosen yet. She is still deciding, and the poster will not change until she does.

**Targeted uses**

- Use on Priya's poster (item-priya-poster) in Records Office (room-assistance-records) requires priya-choice-taken: sets flag `priya-poster-gill-sans`; sets flag `priya-reasoning-recovered`; sets Priya (npc-priya) to state actorstate-priya-reasoning; message:
  The heading sits straight and the margins agree. Priya looks from the poster to the font in your hand. 'Gill Sans. Of course.' The REASON record is signed by the poster itself. If the other three pupil records are also signed, type `talk-to ai` to start the orientation audit.
  **calibration dial (item-assistance-calibration-dial)**
  Aliases: calibration dial, assistance dial

**Description**

**Variant**
When:

- flag `assistance-dial-calibrated` set

You find the calibration dial set into the records console, ringed by five sockets. Its labels read
DESCRIBE, READ, REASON, OPERATE, ORIENTATION PASS. All five sockets are lit around the rim, and the
dial has calibrated. The small red light shows the console holds power.

**Default**

You find the calibration dial set into the records console, ringed by five sockets. Its labels read
DESCRIBE, READ, REASON, OPERATE, ORIENTATION PASS. One small red light means the console has power,
and the sockets are labelled with the records they wait for. `use calibration dial` turns the dial.

**Refusal**

You can examine the calibration dial, but its console housing stays bolted down.

**Use text (success)**

The dial gives a small, reluctant click. All five sockets are lit. The ward records are complete.

**Use text (blocked)**

The dial does not move. Each printed label names its source: DESCRIBE comes from Nia and the lyrics
sheet, READ from Mateo and the computer screen, REASON from Priya and the poster, OPERATE from Kofi
and the desktop, and ORIENTATION PASS from the practice quiz. Complete any missing record, then try
again.

**Targeted uses**

- Use in Records Office (room-assistance-records) requires nia-observation-recovered, mateo-reading-recovered, priya-reasoning-recovered, kofi-operation-recovered, quiz-passed:quiz-assistance-orientation: sets flag `assistance-dial-calibrated`

**Actors**

**Priya (npc-priya)**
Aliases: priya
Initial state: actorstate-ready

**ActorStates**

**Hands idle, turning towards you. Ready to speak. (actorstate-ready)**
_Full text under [step-nia-lyrics](#examine-the-folded-lyrics-sheet-on-the-counter-step-nia-lyrics)._

#### Ask Priya which font the poster should use. (step-priya-choice-start)

Room: Records Office (room-assistance-records) · Narrative point: midpoint · Outline: Ask Priya which font the poster should use.

**Entry state**

- in room Records Office (room-assistance-records) (no effectively earlier producer)

**Rooms**

**Records Office (room-assistance-records)**
_Full text under [step-priya-board](#read-the-recovery-board-and-the-five-record-slots-step-priya-board)._

The staff room has become an office by the simple method of adding paper. pigeonholes
(scenery-records-pigeonholes) cover one wall, each labelled with a pupil's name. The recovery board
(item-assistance-recovery-board) hangs beside the door with five record slots, four names printed in
and one marked ORIENTATION PASS. Priya (npc-priya) sits under Priya's poster (item-priya-poster),
its heading in Calibri, with one finger on the heading and the Gill Sans font
(item-assistance-gill-sans-font) at her elbow, looking between the poster and the Gill Sans font
tray and unable to choose. The calibration dial (item-assistance-calibration-dial) is set into a
console beside her, five sockets around its rim and one small red power light. the AI (npc-the-ai)
waits by the frosted west door, its pointer on the form.

- Type `talk-to Priya` and choose "Which font should the poster use, Priya?".
- Then choose "You're a good person, Priya. You know what the right answer is.".

**Items**

**Priya's poster (item-priya-poster)**
_Full text under [step-priya-board](#read-the-recovery-board-and-the-five-record-slots-step-priya-board)._

**Description**

**Default**

A poster hangs above the desk. Its heading is set in Calibri, the default font, the one every form
in the building wears. It is perfectly legible and has no opinions.

Other variants at first appearance: flag `priya-poster-gill-sans` set

**Actors**

**Priya (npc-priya)**
Aliases: priya
Initial state: actorstate-ready

**Topics**

**(Which font should the poster use, Priya?) (topic-priya-choice-start)**

**Action** (Which font should the poster use, Priya?)

Active when: all(in room Records Office (room-assistance-records), not(flag `priya-reasoning-recovered` set), not(flag `priya-choice-taken` set), not(Priya (npc-priya) in node node-priya-choice))

**Reply**

Priya taps the poster under the glass. 'I have been staring at that poster for an hour. Comic Sans
or Gill Sans. Good people never use Comic Sans, and Gill Sans is my instinct. The AI would pick in a
second, and it will not.' The AI does not turn. 'No. I will not choose for you. The poster has a
heading and a wall, and a choice needs a reason.' Priya turns to you. 'I can name every font on the
desk. I still cannot pick. Help me pick, and then I will say why.'

**(Can you choose a font, Priya?) (topic-priya-font-stall)**

**Action** (Can you choose a font, Priya?)

Active when: all(in room Records Office (room-assistance-records), not(flag `priya-reasoning-recovered` set), not(flag `priya-choice-taken` set), not(Priya (npc-priya) in node node-priya-choice))

**Reply variant 1 of 2 · sequence**

Priya lays out the choice in a rush. 'Good people never use Comic Sans. Gill Sans is my instinct.'
She wants the AI to confirm she is right before she commits to either font.

**Reply variant 2 of 2 · sequence**

'I can name every font here,' Priya says. 'I just need the AI to tell me I am right.' The AI will
not confirm it, so she needs her own judgement backed by a reason she can check on the poster.

**(What do you need from me, Priya?) (topic-priya-default)**

**Action** (What do you need from me, Priya?)

Active when: all(in room Records Office (room-assistance-records), not(flag `priya-reasoning-recovered` set))

**Reply variant 1 of 3 · rotating**

**Variant**
When:

- flag `priya-choice-taken` set

Priya taps the poster with one finger. 'Gill Sans. I said it out loud and it held. Even strokes, a
straight heading, margins that agree, and every one of those is on the poster where I can point at
it.'

**Default**

Priya taps the poster. 'Which font should it use, Comic Sans or Gill Sans?' She looks at you and
waits. 'Good people never use Comic Sans, so tell me I am right to leave it out.'

**Reply variant 2 of 3 · rotating**

**Variant**
When:

- flag `priya-choice-taken` set

'The font is on the desk, ready for the poster,' Priya says. 'I checked the reason twice and got the
same answer both times: even strokes, straight heading, agreeing margins.'

**Default**

Priya can name every font on the desk and still will not choose. 'Which one is right?' she asks you.
'The AI will not confirm it, so I need my own reason backed before I commit.'

**Reply variant 3 of 3 · rotating**

**Variant**
When:

- flag `priya-choice-taken` set

Priya lines the heading up with the edge of the poster. 'I picked with a reason this time. Even
strokes, a straight heading, and margins that agree. You can check all three yourself.'

**Default**

Priya asks, 'Comic Sans or Gill Sans?' and waits for your answer. 'Gill Sans is my instinct,' she
says. 'I still need it backed by a reason I can check on the poster.'

**Nodes**

**node-priya-choice**
**(You're a good person, Priya. You know what the right answer is.) (topic-priya-choice-made)**

**Action** (You're a good person, Priya. You know what the right answer is.)

Active when: all(Priya (npc-priya) in node node-priya-choice, not(flag `priya-choice-taken` set))

**Reply**

Priya looks at the poster, then at the font tray. 'You're right. Good people never use Comic Sans. I
choose Gill Sans. Gill Sans keeps its strokes even, and this heading has to read from the back of
the queue.' She taps the heading. 'Straight heading, margins agreeing. I already held the judgement,
and your backing lets me commit to it and check the reason on the poster. The poster will show you.'
She slides the font across the desk. 'Type `take gill sans font`, then `use gill sans font on
poster`, before I change my mind.'

**(What do you need from me, Priya?) (topic-priya-default) (default)**
_Full text under [step-priya-choice-start](#ask-priya-which-font-the-poster-should-use-step-priya-choice-start)._

**Default**

Priya taps the poster. 'Which font should it use, Comic Sans or Gill Sans?' She looks at you and
waits. 'Good people never use Comic Sans, so tell me I am right to leave it out.'

Other variants at first appearance: flag `priya-choice-taken` set

**Default**

Priya can name every font on the desk and still will not choose. 'Which one is right?' she asks you.
'The AI will not confirm it, so I need my own reason backed before I commit.'

Other variants at first appearance: flag `priya-choice-taken` set

**Default**

Priya asks, 'Comic Sans or Gill Sans?' and waits for your answer. 'Gill Sans is my instinct,' she
says. 'I still need it backed by a reason I can check on the poster.'

Other variants at first appearance: flag `priya-choice-taken` set

#### Give Priya the good-person line, hear her choice, then say bye. (step-priya-choice)

Room: Records Office (room-assistance-records) · Narrative point: midpoint · Outline: Give Priya the good-person line, hear her choice, then say bye.

**Rooms**

**Records Office (room-assistance-records)**
_Full text under [step-priya-board](#read-the-recovery-board-and-the-five-record-slots-step-priya-board)._

The staff room has become an office by the simple method of adding paper. pigeonholes
(scenery-records-pigeonholes) cover one wall, each labelled with a pupil's name. The recovery board
(item-assistance-recovery-board) hangs beside the door with five record slots, four names printed in
and one marked ORIENTATION PASS. Priya (npc-priya) sits under Priya's poster (item-priya-poster),
its heading in Calibri, with one finger on the heading and the Gill Sans font
(item-assistance-gill-sans-font) at her elbow, looking between the poster and the Gill Sans font
tray and unable to choose. The calibration dial (item-assistance-calibration-dial) is set into a
console beside her, five sockets around its rim and one small red power light. the AI (npc-the-ai)
waits by the frosted west door, its pointer on the form.

- Type `talk-to Priya` and choose "Which font should the poster use, Priya?".
- Then choose "You're a good person, Priya. You know what the right answer is.".

**Actors**

**Priya (npc-priya)**
Aliases: priya
Initial state: actorstate-ready

**Topics**

**(You're a good person, Priya. You know what the right answer is.) (topic-priya-choice-made)**
_Full text under [step-priya-choice-start](#ask-priya-which-font-the-poster-should-use-step-priya-choice-start)._

**Nodes**

**node-priya-choice**
_Full text under [step-priya-choice-start](#ask-priya-which-font-the-poster-should-use-step-priya-choice-start)._

**Room description after this step: Records Office**

The staff room has become an office by the simple method of adding paper. pigeonholes
(scenery-records-pigeonholes) cover one wall, each labelled with a pupil's name. The recovery board
(item-assistance-recovery-board) hangs beside the door with five record slots, four names printed in
and one marked ORIENTATION PASS. Priya (npc-priya) sits under Priya's poster (item-priya-poster),
its heading in Calibri, with the Gill Sans font (item-assistance-gill-sans-font) at her elbow. The
calibration dial (item-assistance-calibration-dial) is set into a console beside her, five sockets
around its rim and one small red power light. the AI (npc-the-ai) waits by the frosted west door,
its pointer on the form.

- Type `take gill sans font`.
- Then type `use gill sans font on poster`.

#### Take the Gill Sans font and use it on the poster. (step-priya-poster)

Room: Records Office (room-assistance-records) · Narrative point: midpoint · Outline: Take the Gill Sans font and use it on the poster.

**Entry state**

- produced by step-priya-choice (topic-priya-choice-made): flag `priya-choice-taken` set
- in room Records Office (room-assistance-records) (no effectively earlier producer)

**Actions**

- USE Gill Sans font (item-assistance-gill-sans-font) ON Priya's poster (item-priya-poster) in Records Office (room-assistance-records) requires flag `priya-choice-taken` set: sets flag `priya-poster-gill-sans`; sets flag `priya-reasoning-recovered`; sets Priya (npc-priya) to state actorstate-priya-reasoning; message

**Rooms**

**Records Office (room-assistance-records)**
_Full text under [step-priya-board](#read-the-recovery-board-and-the-five-record-slots-step-priya-board)._

The staff room has become an office by the simple method of adding paper. pigeonholes
(scenery-records-pigeonholes) cover one wall, each labelled with a pupil's name. The recovery board
(item-assistance-recovery-board) hangs beside the door with five record slots, four names printed in
and one marked ORIENTATION PASS. Priya (npc-priya) sits under Priya's poster (item-priya-poster),
its heading in Calibri, with the Gill Sans font (item-assistance-gill-sans-font) at her elbow. The
calibration dial (item-assistance-calibration-dial) is set into a console beside her, five sockets
around its rim and one small red power light. the AI (npc-the-ai) waits by the frosted west door,
its pointer on the form.

- Type `take gill sans font`.
- Then type `use gill sans font on poster`.

**Room description after USE Gill Sans font ON Priya's poster: Records Office**

The staff room has become an office by the simple method of adding paper. pigeonholes
(scenery-records-pigeonholes) cover one wall, each labelled with a pupil's name. The recovery board
(item-assistance-recovery-board) hangs beside the door with five record slots, four names printed in
and one marked ORIENTATION PASS. Priya (npc-priya) sits under Priya's poster (item-priya-poster),
its heading in Gill Sans, with the Gill Sans font (item-assistance-gill-sans-font) at her elbow. The
calibration dial (item-assistance-calibration-dial) is set into a console beside her, five sockets
around its rim and one small red power light. the AI (npc-the-ai) waits by the frosted west door,
its pointer on the form.

- The REASON record is signed. Type `south` to return to the Demonstration Ward, or `talk-to ai` to
  ask which records are still blank.

**Items**

**Gill Sans font (item-assistance-gill-sans-font)**
_Full text under [step-priya-board](#read-the-recovery-board-and-the-five-record-slots-step-priya-board)._
**Priya's poster (item-priya-poster)**
_Full text under [step-priya-board](#read-the-recovery-board-and-the-five-record-slots-step-priya-board)._

**Description**

**Default**

A poster hangs above the desk. Its heading is set in Calibri, the default font, the one every form
in the building wears. It is perfectly legible and has no opinions.

Other variants at first appearance: flag `priya-poster-gill-sans` set

**Actors**

**Priya (npc-priya)**
Aliases: priya
Initial state: actorstate-ready

**ActorStates**

**Priya looks from the Gill Sans poster to the font tray and back, one finger on the heading. (actorstate-priya-reasoning)**
Priya looks from the Gill Sans poster to the font tray and back, one finger on the heading.

**Topics**

**(What did you decide, Priya?) (topic-priya-recovered-default)**

**Action** (What did you decide, Priya?)

Active when: all(in room Records Office (room-assistance-records), flag `priya-reasoning-recovered` set)

**Reply variant 1 of 3 · rotating**

Priya keeps a finger by the heading. 'The REASON record is lit. I chose, you set the choice where it
shows, and the reason was mine: even strokes, a straight heading, margins that agree.'

**Reply variant 2 of 3 · rotating**

She checks the poster again. 'Even strokes. Straight heading. Agreeing margins.' She smiles. 'That
holds. Better than being fast.'

**Reply variant 3 of 3 · rotating**

Priya turns the poster towards you. 'Gill Sans, and you can check it yourself. The heading is
straight and the margins agree. The AI did not write that reason.'

**Exit state**

- sets flag `priya-poster-gill-sans`
- sets flag `priya-reasoning-recovered`
- sets Priya (npc-priya) to state actorstate-priya-reasoning
- message:
  The heading sits straight and the margins agree. Priya looks from the poster to the font in your hand. 'Gill Sans. Of course.' The REASON record is signed by the poster itself. If the other three pupil records are also signed, type `talk-to ai` to start the orientation audit.

## Pass the AI orientation audit with three correct answers. (step-orientation-audit)

Room: Records Office (room-assistance-records) · Narrative point: midpoint · Outline: Pass the AI orientation audit with three correct answers.

**Entry state**

- produced by step-nia-observation (topic-nia-observation): flag `nia-observation-recovered` set
- produced by step-mateo-choice (topic-mateo-refresh): flag `mateo-reading-recovered` set
- produced by step-priya-poster (item-assistance-gill-sans-font): flag `priya-reasoning-recovered` set
- produced by step-kofi-screen (topic-kofi-desktop-screen): flag `kofi-operation-recovered` set
- produced by step-ward-introduction (topic-ai-ward-records): the AI (npc-the-ai) in state actorstate-ai-reluctant-guide
- produced by step-priya-choice (topic-priya-choice-made): flag `priya-choice-taken` set
- in room Records Office (room-assistance-records) (no effectively earlier producer)

**Rooms**

**Records Office (room-assistance-records)**
_Full text under [step-priya-board](#read-the-recovery-board-and-the-five-record-slots-step-priya-board)._

The staff room has become an office by the simple method of adding paper. pigeonholes
(scenery-records-pigeonholes) cover one wall, each labelled with a pupil's name. The recovery board
(item-assistance-recovery-board) hangs beside the door with five record slots, four names printed in
and one marked ORIENTATION PASS. Priya (npc-priya) sits under Priya's poster (item-priya-poster),
its heading in Gill Sans, with the Gill Sans font (item-assistance-gill-sans-font) at her elbow. The
calibration dial (item-assistance-calibration-dial) is set into a console beside her, five sockets
around its rim and one small red power light. the AI (npc-the-ai) waits by the frosted west door,
its pointer on the form.

- Type `talk-to ai` to start the orientation audit.

**Actors**

**the AI (npc-the-ai)**
Aliases: ai, tutor
Initial state: actorstate-ai-cold

**ActorStates**

**The AI's indicator light burns a tired amber while its pointer rests on a ward clipboard. (actorstate-ai-reluctant-guide)**
_Full text under [step-ward-introduction](#go-south-from-arrival-bay-to-intake-then-hear-the-ai-explain-the-ward-its-four-records-and-the-dial-step-ward-introduction)._

**Topics**

**(How do I start the orientation audit now?) (topic-ai-ward-quiz)**

**Action** (How do I start the orientation audit now?)

Active when: all(in room Records Office (room-assistance-records), flag `nia-observation-recovered` set, flag `mateo-reading-recovered` set, flag `priya-reasoning-recovered` set, flag `kofi-operation-recovered` set, not(passed quiz-assistance-orientation))

**Reply variant 1 of 2 · rotating**

The AI draws a form with four boxes and underlines three. 'Four records complete. The ward has not
seen a full set in some time. That says more about the ward than about you. Four questions, and
three correct answers pass. Answer with `answer N`, a bare `N`, or the exact option text. `N` is the
number beside the option, from 1. A failed attempt costs no life and leaves you where you stand. If
the four answers do not reach three correct, the audit can be begun again. The audit adds no score.
The first question follows.'

**Reply variant 2 of 2 · rotating**

'Another form,' the AI says, with elaborate reluctance. 'Three of four passes. `answer N`, a bare
`N`, or the exact option text. `N` counts from 1. A failed attempt costs no life and does not move
you. If the four answers do not reach three correct, you can begin the audit again.'

**(Can I start the orientation audit early?) (topic-ai-ward-quiz-gate)**

**Action** (Can I start the orientation audit early?)

Active when: all(in room Records Office (room-assistance-records), not(passed quiz-assistance-orientation), any(not(flag `nia-observation-recovered` set), not(flag `mateo-reading-recovered` set), not(flag `priya-reasoning-recovered` set), not(flag `kofi-operation-recovered` set)))

**Reply variant 1 of 2 · rotating**

'Eager, and I do admire that,' the AI says, pointer on the open form. 'Four records first: Nia at
the lyrics sheet, Mateo at the computer screen, Priya at the poster, Kofi at the desktop. The form
will not sign itself.' It turns a page. 'Talk to each classmate at the source in front of them and
pick the relevant line from their menu. Bring me the signed records, and the audit is yours.'

**Reply variant 2 of 2 · rotating**

'I would love to hand you the audit now,' the AI says, smoothing the second form. 'It is a treat I
keep for the last page. Four entries: Nia's song, Mateo's screen, Priya's poster and Kofi's desktop,
each one open at its own classmate.' It sets the form down. 'Talk to each of them, pick the relevant
line, and come back when the four are in. I will be here with the pen.'

**Quizzes**

**quiz-assistance-orientation**
Actor: the AI (npc-the-ai)
Topic: Game orientation (tutorial-mechanics)
Pass mark: 3
Score: 0
**Which set contains all three accepted ways to answer a quiz question? (q-ao-01)**

- answer N, choose N, the exact option text
- correct: answer N, a bare N, the exact option text
- answer N, a bare N, an option letter
- choose N, an option letter, the exact option text
  Explanation: A quiz accepts `answer N`, a bare `N`, or the exact option text. `N` is the number
  printed beside the option, counting from 1. `choose N` is not a form this ward accepts. An option
  letter is not a shortcut either. Every other set contains one of those, so the audit would refuse
  it.
  **A practice cabinet is locked. You want to unlock it without opening it yet. Which command fits? (q-ao-02)**
- open <target>
- use <item> on <target>
- correct: unlock <item> <target>
- examine <target>
  Explanation: `unlock <item> <target>` turns the key without opening the cabinet. The same form works
  with the preposition added, `unlock practice key with practice cabinet`. Both forms turn the lock
  while the key is in your hand. A lock accepts only its own declared key, so carrying a different
  item does not turn it. `open <target>` is for a container that is already unlocked, so it never
  turns a key. `use <item> on <target>` is the general interaction, but the lock does not answer to
  it, so `use practice key on practice cabinet` is refused. `examine <target>` describes the cabinet
  and leaves the lock alone.
  **You finish an orientation attempt below the pass mark. Which statement correctly describes the failure and the help available? (q-ao-03)**
- One life is lost, you return to Intake, and hints give the correct option.
- correct: No life is lost, you are not moved, and hints nudge without giving the answer.
- No life is lost, you return to Intake, and hints cost one life.
- One life is lost, you stay in Records, and further attempts are blocked.
  Explanation: A failed orientation attempt costs no life and does not move you. You stay in the room
  you were in. There is no attempt limit, so you may begin again as often as you like. `hint` nudges
  the next step without giving the correct option. Each other statement adds a life cost, a forced
  move, a hint cost or an attempt limit. None of those exists here.
  **You want a portable save file and a control that restores it later. Which pair matches those jobs? (q-ao-04)**
- save, then restart
- load, then download
- restart, then save
- correct: download, then import
  Explanation: `download` writes a portable save file. `import` restores a game from that file later.
  `save` writes to browser storage and `load` restores that browser save. Neither one makes a portable
  file. `restart` begins again instead of restoring an earlier game.
  On pass: sets flag `quiz-passed:quiz-assistance-orientation`; completes topic tutorial-mechanics; sets the AI (npc-the-ai) to state actorstate-ai-reluctant-guide; message:
  The audit is passed. You have demonstrated that you can still function as a human being. The mark column stays empty, because the ward awards no score for orientation. One step remains: type `use calibration dial` at the dial in the Records Office.
  On fail: changes lives by 0: No life is lost during an orientation attempt.; sets the AI (npc-the-ai) to state actorstate-ai-reluctant-guide; message:
  The audit stays open. Nothing moves. No life is spent. There is no limit on attempts, and the explanations stay under every answer. `hint` will point at the next step without giving you the option. Read the answer you missed. Talk to the AI and choose the orientation line from its numbered menu to begin again.

**Hints**

**hint-assistance-orientation**
Targets: Records Office (room-assistance-records), quiz-assistance-orientation, puzzle-calibrate-assistance, Game orientation (tutorial-mechanics)
Level 1: If the ward is complete, you can stop reading. Otherwise, if the audit is open, answer the
question in front of you. The ward has five records, each signed at its own source: DESCRIBE with
Nia and the lyrics sheet in Intake, READ with Mateo and the computer screen in the Demonstration
Ward, REASON with Priya and the poster here, OPERATE with Kofi and the desktop in the Demonstration
Ward, and ORIENTATION PASS from the practice audit. Go to each source in turn and do the work it
sets. The calibration dial is the last step after all five records.
Unlock: counter `hints-shown:hint-assistance-orientation` at least 0
Level 2: If the ward is complete, you can stop reading. Otherwise, if a pupil record is still blank,
its source is in the room for that step: the lyrics sheet and Nia in Intake, the computer screen and
Mateo in the Demonstration Ward, the poster and Priya here, and the desktop and Kofi in the
Demonstration Ward. If the audit has not been passed, once all four pupil records are signed, type
`talk-to ai` in this room to start the audit.
Unlock: counter `hints-shown:hint-assistance-orientation` at least 1
Level 3: If the ward is complete, you can stop reading. Otherwise, if a pupil record is still blank,
`talk-to Priya` and choose "Which font should the poster use, Priya?". Then choose "You're a good
person, Priya. You know what the right answer is." from her menu. Then `take gill sans font`. Then
`use gill sans font on poster`. Once the four pupil records are signed and the audit has not been
passed, `talk-to ai` starts the audit. If the audit is open, `answer N`, a bare `N`, or the exact
option text for each question. Once the audit is passed, `use calibration dial`. Then `west` to
leave.
Unlock: counter `hints-shown:hint-assistance-orientation` at least 2
Cooldown: 2 turns

**Exit state**

- On pass: sets flag `quiz-passed:quiz-assistance-orientation`
- On pass: completes topic tutorial-mechanics
- On pass: sets the AI (npc-the-ai) to state actorstate-ai-reluctant-guide
- On pass: message:
  The audit is passed. You have demonstrated that you can still function as a human being. The mark column stays empty, because the ward awards no score for orientation. One step remains: type `use calibration dial` at the dial in the Records Office.
- On fail: changes lives by 0: No life is lost during an orientation attempt.
- On fail: sets the AI (npc-the-ai) to state actorstate-ai-reluctant-guide
- On fail: message:
  The audit stays open. Nothing moves. No life is spent. There is no limit on attempts, and the explanations stay under every answer. `hint` will point at the next step without giving you the option. Read the answer you missed. Talk to the AI and choose the orientation line from its numbered menu to begin again.

**Room description after this step: Records Office**

The staff room has become an office by the simple method of adding paper. pigeonholes
(scenery-records-pigeonholes) cover one wall, each labelled with a pupil's name. The recovery board
(item-assistance-recovery-board) hangs beside the door with five record slots, four names printed in
and one marked ORIENTATION PASS. Priya (npc-priya) sits under Priya's poster (item-priya-poster),
its heading in Gill Sans, with the Gill Sans font (item-assistance-gill-sans-font) at her elbow. The
calibration dial (item-assistance-calibration-dial) is set into a console beside her, five sockets
around its rim and one small red power light. the AI (npc-the-ai) waits by the frosted west door,
its pointer on the form.

- Type `use calibration dial`.

## Use the calibration dial, then leave west to the Network Hub. (step-calibrate-dial)

Room: Records Office (room-assistance-records) · Narrative point: payoff · Outline: Use the calibration dial, then leave west to the Network Hub.

**Entry state**

- produced by step-nia-observation (topic-nia-observation): flag `nia-observation-recovered` set
- produced by step-mateo-choice (topic-mateo-refresh): flag `mateo-reading-recovered` set
- produced by step-priya-poster (item-assistance-gill-sans-font): flag `priya-reasoning-recovered` set
- produced by step-kofi-screen (topic-kofi-desktop-screen): flag `kofi-operation-recovered` set
- produced by step-orientation-audit (quiz-assistance-orientation): flag `quiz-passed:quiz-assistance-orientation` set
- produced by step-orientation-audit (quiz-assistance-orientation): passed quiz-assistance-orientation
- produced by step-ward-introduction (topic-ai-ward-records): the AI (npc-the-ai) in state actorstate-ai-reluctant-guide
- produced by step-priya-choice (topic-priya-choice-made): flag `priya-choice-taken` set
- in room Records Office (room-assistance-records) (no effectively earlier producer)

**Actions**

- USE calibration dial (item-assistance-calibration-dial) in Records Office (room-assistance-records) requires flag `nia-observation-recovered` set, flag `mateo-reading-recovered` set, flag `priya-reasoning-recovered` set, flag `kofi-operation-recovered` set, flag `quiz-passed:quiz-assistance-orientation` set: sets flag `assistance-dial-calibrated`

**Rooms**

**Records Office (room-assistance-records)**
_Full text under [step-priya-board](#read-the-recovery-board-and-the-five-record-slots-step-priya-board)._

The staff room has become an office by the simple method of adding paper. pigeonholes
(scenery-records-pigeonholes) cover one wall, each labelled with a pupil's name. The recovery board
(item-assistance-recovery-board) hangs beside the door with five record slots, four names printed in
and one marked ORIENTATION PASS. Priya (npc-priya) sits under Priya's poster (item-priya-poster),
its heading in Gill Sans, with the Gill Sans font (item-assistance-gill-sans-font) at her elbow. The
calibration dial (item-assistance-calibration-dial) is set into a console beside her, five sockets
around its rim and one small red power light. the AI (npc-the-ai) waits by the frosted west door,
its pointer on the form.

- Type `use calibration dial`.

**The Network Hub (room-network-hub)**
Around you, brass sockets crowd the hub, each with a little label, all
humming one low note. A yellowed card reads 'since the 1990s' in fading
ink. A newer card beneath it reads: STILL. The hub copies every packet to
every port, so every route shows at once. the AI (npc-the-ai) calls it 'on
the record'. Nobody unplugged it.

The teaching sockets are LIVE. A port label (item-port-label) clings to the
east socket. A patch bay legend (item-patch-bay-legend) is clipped to the frame above the
sockets. A fresh paper label on the north socket reads THE RULE MACHINE.
At the back of the bay, a cupboard carries a tenancy agreement (item-tenancy-agreement)
nailed to its door and one lock with a master key (item-master-key) in it. A note
reads: if the key is lost, use the spare. It is the same key. Beside the
cupboard, a hatch marked CUSTOMISATION has been bricked up with very small
bricks. A change request form (item-change-form) waits in the tray beneath it, under a
stamp on a chain. the Custodian (npc-custodian) stands behind the tray, with the
chain looped around one wrist. A swatch book (item-swatch-book) lies open on top
of the cupboard, all its pages glued together except one. A brass sign above the
sockets reads HWB. A strip of paper beneath it reads HUB. A polished brass
plate beside the inner door reads THE GARDEN GATE, and the door leads
through it to the garden gate of the Boole Study.

Exit west: The Arrival Bay (room-arrival)
Exit east: The Lexicon Dome (room-1-2-concourse)
Exit north: The House of Wisdom (room-1-4-concourse)
Exit south: Intake Bay (room-assistance-intake)
State open: Optional tutorial
Exit in: The Garden Gate (room-1-6-concourse)

**Items**

**calibration dial (item-assistance-calibration-dial)**
_Full text under [step-priya-board](#read-the-recovery-board-and-the-five-record-slots-step-priya-board)._

**Description**

**Default**

You find the calibration dial set into the records console, ringed by five sockets. Its labels read
DESCRIBE, READ, REASON, OPERATE, ORIENTATION PASS. One small red light means the console has power,
and the sockets are labelled with the records they wait for. `use calibration dial` turns the dial.

Other variants at first appearance: flag `assistance-dial-calibrated` set

**Actors**

**the AI (npc-the-ai)**
Aliases: ai, tutor
Initial state: actorstate-ai-cold

**ActorStates**

**The AI's indicator light burns a tired amber while its pointer rests on a ward clipboard. (actorstate-ai-reluctant-guide)**
_Full text under [step-ward-introduction](#go-south-from-arrival-bay-to-intake-then-hear-the-ai-explain-the-ward-its-four-records-and-the-dial-step-ward-introduction)._

**Topics**

**(What should I do with the calibration dial?) (topic-ai-ward-calibration)**

**Action** (What should I do with the calibration dial?)

Active when: all(in room Records Office (room-assistance-records), passed quiz-assistance-orientation, not(solved puzzle-calibrate-assistance))

**Reply variant 1 of 2 · sequence**

The AI turns to the dial. 'The same five labels on the rim. All five sockets are lit, because every
record reached them. You carried the lot here yourself. I used to do that part for you. One mark is
missing, the calibration. Type `use calibration dial`, and the ward record is complete.'

**Reply variant 2 of 2 · sequence**

The AI turns the recovery board so you can read it. 'The checklist. Five records.

1. DESCRIBE, Nia and the lyrics sheet.
2. READ, Mateo and the computer screen.
3. REASON, Priya and the poster.
4. OPERATE, Kofi and the desktop.
5. ORIENTATION PASS, the audit you have just passed.'

**(Is the ward finished?) (topic-ai-ward-complete)**

**Action** (Is the ward finished?)

Active when: all(in area world-wjec-gcse-computer-science-2025-spec/area-assistance-ward, solved puzzle-calibrate-assistance)

**Reply variant 1 of 2 · rotating**

The pointer circles the completed form. 'The ward is complete. The east and north teaching routes
are live. Leave by the usual exits.'

**Reply variant 2 of 2 · rotating**

The AI stamps the record with a sigh that lasts slightly too long. 'Calibration recorded. The ward
record is complete.'

**Puzzles**

**puzzle-calibrate-assistance**
Requirements: all(flag `nia-observation-recovered` set, flag `mateo-reading-recovered` set, flag `priya-reasoning-recovered` set, flag `kofi-operation-recovered` set, flag `quiz-passed:quiz-assistance-orientation` set, flag `assistance-dial-calibrated` set)
On solve: sets flag `tutorial-complete`; message:
Calibration recorded. Ward orientation complete. Orientation is optional. Type `west` to return to the Network Hub.
Topic: Game orientation (tutorial-mechanics)
Score: 0

**Exit state**

- sets flag `tutorial-complete`
- message:
  Calibration recorded. Ward orientation complete. Orientation is optional. Type `west` to return to the Network Hub.
- sets flag `assistance-dial-calibrated`

**Room description after this step: Records Office**

The staff room has become an office by the simple method of adding paper. pigeonholes
(scenery-records-pigeonholes) cover one wall, each labelled with a pupil's name. The recovery board
(item-assistance-recovery-board) hangs beside the door with five record slots, four names printed in
and one marked ORIENTATION PASS. Priya (npc-priya) sits under Priya's poster (item-priya-poster),
its heading in Gill Sans, with the Gill Sans font (item-assistance-gill-sans-font) at her elbow. The
calibration dial (item-assistance-calibration-dial) is set into a console beside her, five sockets
around its rim and one small red power light. the AI (npc-the-ai) waits by the frosted west door,
its pointer on the form.

- Type `west`.
