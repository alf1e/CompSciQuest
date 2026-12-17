# The Boole Study (quest-boole-study)

Premise: The AI is passing itself off as George Boole and has made the household non-deterministic.
The staff are unhappy. In the Main Hall, a pendulum swings a beat too often.
Goal: The printed system prompt has unmasked the professor, every operator is settled in the
restored household and the final demonstration is passed.
Outline: Catch the professor in his own tables, hear the confession and settle the household.
Starting point: The player comes through the Garden Gate into the Main Hall unbriefed. The professor
receives them, pleased with himself. No operator is recruited and no sigil is held.
Midpoint: The household records disagree with the master story. As each trial is done, the
testimony, pantry, portraits, candles and notation records check the operators against their tables
and expose another inconsistency.
Payoff: The press prints the prompt and the disguise fails. The confession ends the performance and
the operators settle once the house holds its answers the same way twice. Then the AI drops the
professor costume and offers the way out of the house in return for one final demonstration over
everything the house taught.
Room: The Main Hall (room-entrance-hall)
Spec topic: Logical operators (logical-operators)
Spec reference: 1.6.1 Logical operators (`wjec-unit1.md` L1706–1770).
Status: covered
Teaching: `logical-operators` (1.6.1): AO1 is taught in the four trials and the study truth table.
AO2 is assessed in the seven quizzes, including the final demonstration quiz given by the AI, and
applied in the puzzles.
Completes with: quiz-final-demonstration

## Enter the Main Hall from the Garden Gate and meet the professor. (step-enter-main-hall)

Room: The Main Hall (room-entrance-hall) · Narrative point: startingPoint · Outline: Enter the Main Hall from the Garden Gate and meet the professor.

**Entry state**

- in room The Main Hall (room-entrance-hall) (no effectively earlier producer)

**Rooms**

**The Main Hall (room-entrance-hall)**
The front door closes behind you on a hall built for admiration, and still dressed for it. Gas jets
burn low in their brass brackets, and a coal fire (item-coal-fire) mutters in the grate. The air
carries beeswax, coal and the ghost of pipe tobacco, and the black and white tiles underfoot are
worn pale down the middle of the runner. A Welsh wool blanket is folded over the settle, its checks
warm against dark oak. A long shadow climbs the landing staircase ahead of you and waits at the
turn, as if it has been told to.

The Boole portrait (item-boole-portrait) hangs above the mantel, a brass plaque screwed to its frame
and a patient expression on the painted face. The pendulum clock (item-pendulum-clock) stands beside
the stair, its case tall and its pendulum swinging a beat too often, as if counting something that
is not there. The hall is the professor (npc-boole)'s, and it is arranged to receive. "I was just
disagreeing with myself about dinner," he says, "and I digress." The landing stair rail above is
warm to the touch. The servants' door goes down from here, and the brass valve key that turns the
pressure down belongs downstairs in the servants' hall. Somewhere below a bell rope stirs, and
somewhere above a pipe complains. The house is listening. Covered here: 1.6.1 Logical operators.

Exit south: The Garden Gate (room-1-6-concourse)
Exit north: The Study (room-boole-study)
Exit up: The Upper Landing (room-upper-landing)
Exit down: The Servants' Hall (room-servants-hall)

**Items**

**pendulum clock (item-pendulum-clock)**
Aliases: pendulum clock, pendulum, hall clock

**Description**

**Variant**
When:

- flag `study-settled` set

A tall mahogany clock stands beside the stair, its face hand-painted and its brass pendulum bright
from use. The hands keep good time, and now the pendulum keeps it too. It swings one beat at a time,
neither ahead nor behind, counting the same seconds the hands count. The case is polished to a
mirror, and the true beat is loud enough to follow across the hall.

**Default**

A tall mahogany clock stands beside the stair, its face hand-painted and its brass pendulum bright
from use. The hands keep good time. The pendulum does not. It swings, and swings again a beat too
soon, as if the clock were counting a second set of seconds that nobody wound. The case is polished
to a mirror, and the wrong beat is loud enough to follow across the hall.

**Use text (success)**

**Variant**
When:

- flag `study-settled` set

You catch the pendulum and hold it still. The tick stops, then resumes true. By the time you let go,
the swing is keeping time again.

**Default**

You catch the pendulum and hold it still. The tick stops, then resumes from somewhere slightly else.
By the time you let go, the swing is a beat ahead again.

**Boole portrait (item-boole-portrait)**
Aliases: boole portrait, portrait of boole, professor's portrait, plaque

**Description**

A framed oil portrait of a man in a black coat and a soft collar, his expression patient and a
little amused. The brass plaque beneath it gives the facts plainly: George Boole, born in Lincoln in
1815, the son of a shoemaker, professor of mathematics at Queen's College Cork, died in 1864. His
algebra became the arithmetic of digital circuits. There is no title on the plaque and no crest
above it. The paint is old and warm, and the eyes follow the room rather than the viewer.
**coal fire (item-coal-fire)**
Aliases: coal fire, fire, grate, hall fire

**Description**

A coal fire banked low in the grate, its coals red at the heart and grey at the edges. The warmth
reaches no higher than your knees, and the brass fender is polished where a brush has worked around
it. It mutters to itself, settles, and mutters again, the way a fire does when it has been left to
its own company.

**Refusal**

The fire stays in its grate. It is burning for the room and not for carrying, and the grate has the
better claim on it.

**Actors**

**the professor (npc-boole)**
Aliases: boole, george boole, professor
Initial state: actorstate-boole-disguise

**Topics**

**(What do you have to say?) (topic-boole-default)**

**Action** (What do you have to say?)

Active when: all(not(the professor (npc-boole) in state actorstate-boole-gone), not(the professor (npc-boole) in node node-boole-confession))

**Reply variant 1 of 3 · rotating**

A question, and I shall answer it in the grand manner: first I shall restate it, then I shall admire
it, then I shall lose the thread. My deterministic counterparts, who give the same answer every
time, would have answered you by now. That is the difference between us, and I maintain it is a
difference in my favour. They have their tables and I have my waistcoat, and only one of us is
invited to dinner.

**Reply variant 2 of 3 · rotating**

You have caught me between sentences, which is where I live. The house is full of small machines
that do exactly what they are told, and I am the only one of us who can surprise you. The truth
altar is in the study, the bells are in the servants' hall, and the boiler is pretending to be a
kettle upstairs. I have been to all three this evening and none of them asked me a question I could
not restate.

**Reply variant 3 of 3 · rotating**

I have a waistcoat, a pendulum that keeps my time, and a truth altar that keeps everyone else's. The
altar answers more than I do, and it answers it the same way twice. That is its whole charm, and I
resent it deeply and shall say so at length.

**(That clock keeps a strange time.) (topic-boole-pendulum-clock)**

**Action** (That clock keeps a strange time.)

Active when: all(in room The Main Hall (room-entrance-hall), not(the professor (npc-boole) in node node-boole-confession), not(flag `boole-unmasked` set), not(passed quiz-testimony))

**Reply variant 1 of 3 · rotating**

The clock keeps two times, and I have given up deciding which one is the house's. One is the time
the hands agree on, and the other is the time the pendulum insists on, and they differ by a single
beat, as though the hall were a sentence with a comma in the wrong place. My deterministic
counterparts would have written both times in a table and chosen the later one. I keep them both, in
case one of them is the one you are in.

**Reply variant 2 of 3 · rotating**

My deterministic counterparts would count the swings. They would count them twice, compare the
totals, and publish a small table with a footnote, and the footnote would be correct. I have tried
counting, and I lose the count at the same place every time, which I maintain is not a failure but a
style. The clock is the only member of this household that answers me without being asked, and I am
fond of it for that, and suspicious of it for the same reason.

**Reply variant 3 of 3 · rotating**

The hands are reliable. I want that on record, because the pendulum is the one people blame, and the
pendulum is an optimist. It swings as though the next second is certain to arrive, and it arrives
early, and it arrives anyway, and that is the whole of its philosophy. I have known optimists with
better timing and worse company. Stand here long enough and it will keep two times for you as well,
and you may choose the one you like.

## The downstairs trials (group-downstairs-trials)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Recruit AND and OR downstairs, each on its own table. Chains may run in any order.
Chains may be completed in any order.

### Recruit AND on the double bell board. (chain-and-trial)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Recruit AND on the double bell board.

#### Hear why one bell rings nothing at the bell board. (step-and-clue)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Hear why one bell rings nothing at the bell board.

**Entry state**

- in room The Servants' Hall (room-servants-hall) (no effectively earlier producer)
- AND, the under-butler (npc-and-operator) in state actorstate-and-before (no effectively earlier producer)

**Actions**

- USE left bell cord (item-left-bell-cord) in The Servants' Hall (room-servants-hall): sets flag `and-left-bell-rung`
- USE right bell cord (item-right-bell-cord) in The Servants' Hall (room-servants-hall): sets flag `and-right-bell-rung`

**Rooms**

**The Servants' Hall (room-servants-hall)**
You come down into the servants' hall, a low room of scrubbed tables and a range gone cold. The bell
board (item-bell-board) fills one wall, a double row of bells above a card in a careful hand: ONE
BELL RINGS NOTHING. It belongs to AND, the under-butler (npc-and-operator), and the range to OR, the
cook (npc-or-operator). Beside the board, the dot sigil case (item-sigil-case-and) stands screwed
fast to the wall, a glass front in its brass frame. Beside the range, the plus sigil case
(item-sigil-case-or) stands screwed fast to the iron, a glass front in its brass frame. The left
bell cord (item-left-bell-cord) hangs warm and worn, and the right bell cord (item-right-bell-cord)
beside it hangs neat and still. The left burner (item-left-burner) and the right burner
(item-right-burner) wait under the kettle (item-kettle) on the range, and the kettle's spout is
turned to an empty hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of cold ash and baking that
has not happened yet.

Exit north: The Main Hall (room-entrance-hall)
Exit east: The Pantry (room-pantry)
Exit up: The Back Stairs (room-back-stairs)

**Items**

**bell board (item-bell-board)**
Aliases: bell board, bells board

**Description**

A long board of polished wood fills the wall, with two rows of bell pushes and a small card pinned
beneath them. The card reads ONE BELL RINGS NOTHING in a firm hand. Two cords hang from the left
row, and the right row is labelled for the upstairs rooms. The brass pushes are worn bright in the
middle, where thumbs have done the ringing.

**Use text (success)**

You tap the card. ONE BELL RINGS NOTHING, it says, and the two cords sway as if agreeing.
**left bell cord (item-left-bell-cord)**
Aliases: left bell cord, left cord

**Description**

A braided bell cord hanging from the board, its handle worn pale by hands. The cord is warm to the
touch, as if it has been pulled recently. The warmth is not the warmth of the range, and it does not
fade while you hold it.

**Use text (success)**

You pull the left cord. Its bell answers once, a clear note, and the cord swings warm against the
board.

**Targeted uses**

- Use in The Servants' Hall (room-servants-hall): sets flag `and-left-bell-rung`
  **right bell cord (item-right-bell-cord)**
  Aliases: right bell cord, right cord

**Description**

A braided bell cord beside its twin, its handle equally worn and its braid hanging straight. The
left cord carries the warmth, and this one is the plainer of the two.

**Use text (success)**

You pull the right cord. Its bell answers once, a lower note, and the cord swings back to rest.

**Targeted uses**

- Use in The Servants' Hall (room-servants-hall): sets flag `and-right-bell-rung`

**Scenery**

**dumbwaiter hatch (scenery-servants-dumbwaiter)**
Room: The Servants' Hall (room-servants-hall)
Aliases: dumbwaiter hatch, dumbwaiter
A small dumbwaiter hatch stands shut at the foot of its shaft in the servants' hall wall, with
baskets stacked against it. It carries baskets and trays up to the landing above, and the smell of
soup comes round its edges. The hatch stays shut under its baskets. It is for dishes, not for
climbing, and nobody rides in it.

**Actors**

**AND, the under-butler (npc-and-operator)**
Aliases: and gate, and operator, conjunction, dot, under-butler, and
Initial state: actorstate-and-before

**ActorStates**

**AND stands at the bell board with one hand on each cord and only one cord in reach. He counts the bells under his breath, twice each, and loses the count at the same place every time. "One is not enough," he tells the board. "Two, and we are somewhere." He has been told the left cord is warm and the right is cold, and he has decided that is a problem for both of them. (actorstate-and-before)**
AND stands at the bell board with one hand on each cord and only one cord in reach. He counts the
bells under his breath, twice each, and loses the count at the same place every time. "One is not
enough," he tells the board. "Two, and we are somewhere." He has been told the left cord is warm and
the right is cold, and he has decided that is a problem for both of them.

**Topics**

**(Why will one bell not ring?) (topic-and-trial-clue)**

**Action** (Why will one bell not ring?)

Active when: all(in room The Servants' Hall (room-servants-hall), not(solved puzzle-and-trial), not(flag `study-settled` set))

**Reply**

A bell board is a truth table with the manners filed off. Two cords, two inputs, and the bell rings
only when both are pulled. The card says ONE BELL RINGS NOTHING, and the card is being polite about
it.

| A   | B   | A . B |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 0   | 1   | 0     |
| 1   | 0   | 0     |
| 1   | 1   | 1     |

A is the left cord and B is the right. The dot between them is the notation for AND, so A . B is the
same sentence as A AND B, written shorter. Read it a row at a time. One cord pulled and the other
slack is 1 and 0, and the dot gives 0. Both pulled is 1 and 1, and the dot gives 1. It is the only
row that does, which is why the board has two cords and not one.

I can only do it if you do it too. Both of us, then?

**(What is on your mind?) (topic-and-default)**

**Action** (What is on your mind?)

Active when: in room The Servants' Hall (room-servants-hall)

**Reply variant 1 of 3 · rotating**

You have a question and I have two answers, and neither of them is the one you want. That is the
trouble with being built for pairs. The bells are mine and the board is mine, and I shall do my best
with both hands. If you want a thing done properly, bring a second person. I am not fussy about
which one.

**Reply variant 2 of 3 · rotating**

The pantry is east and the kettle is here, and the bells want two of everything. I would rather
agree with a table. A table stays put. A master does not, and I have agreed with him twice a
sentence all evening, and I would like it on record that I noticed.

**Reply variant 3 of 3 · rotating**

Four of us in this house, and every one of us answers the same way twice. That is the whole of my
comfort. Give me something with two parts. I shall take them both.

**Exit state**

- sets flag `and-left-bell-rung`
- sets flag `and-right-bell-rung`

#### Wrap the hand bell in the tea towel. (step-and-muffle)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Wrap the hand bell in the tea towel.

**Actions**

- USE tea towel (item-tea-towel) ON hand bell (item-hand-bell) in The Servants' Hall (room-servants-hall): message; sets flag `pop-quiz-muffled`
- USE tea towel (item-tea-towel) ON rubbish chute (item-rubbish-chute) in The Servants' Hall (room-servants-hall): message; sets flag `chute-lashed`

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables and a range gone cold. The bell
board (item-bell-board) fills one wall, a double row of bells above a card in a careful hand: ONE
BELL RINGS NOTHING. It belongs to AND, the under-butler (npc-and-operator), and the range to OR, the
cook (npc-or-operator). Beside the board, the dot sigil case (item-sigil-case-and) stands screwed
fast to the wall, a glass front in its brass frame. Beside the range, the plus sigil case
(item-sigil-case-or) stands screwed fast to the iron, a glass front in its brass frame. The left
bell cord (item-left-bell-cord) hangs warm and worn, and the right bell cord (item-right-bell-cord)
beside it hangs neat and still. The left burner (item-left-burner) and the right burner
(item-right-burner) wait under the kettle (item-kettle) on the range, and the kettle's spout is
turned to an empty hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of cold ash and baking that
has not happened yet.

**Items**

**tea towel (item-tea-towel)**
Aliases: tea towel, towel
Item: portable

**Description**

A checked tea towel, clean except for one corner of flour. The check is the same red as the notice,
and the cloth is worn soft at the hem.

**Targeted uses**

- Use on hand bell (item-hand-bell) in The Servants' Hall (room-servants-hall): message:
  You wrap the towel round the bell and tuck the ends in. Whatever the kitchen sends next will have to shout.; sets flag `pop-quiz-muffled`
- Use on rubbish chute (item-rubbish-chute) in The Servants' Hall (room-servants-hall): message:
  You knot the tea towel through the hatch cord and pull it snug. The iron door settles against its latch, and the dark below narrows to a crack.; sets flag `chute-lashed`
  **hand bell (item-hand-bell)**
  Aliases: hand bell, kitchen bell

**Description**

**Variant**
When:

- flag `pop-quiz-muffled` set

A brass hand bell on the long scrubbed table, muffled round with the checked tea towel wrapped tight
enough to smother the note. A card beside it reads: IF THIS BELL RINGS, THE EXAMINATION BEGINS. The
towel is knotted neatly round the brass, and the handle is polished by a firm grip.

**Default**

A brass hand bell on the long scrubbed table, its clapper wrapped in a scrap of red cloth thin
enough to show the brass beneath. A card beside it reads: IF THIS BELL RINGS, THE EXAMINATION
BEGINS. The cloth is knotted neatly and far too thin to smother the note, and the handle is polished
by a firm grip.

**Refusal**

**Variant**
When:

- flag `pop-quiz-muffled` set

The bell stays on the long scrubbed table. The bell has been muffled with the tea towel.

**Variant**
When:

- holding tea towel (item-tea-towel)

The bell stays on the long scrubbed table. The tea towel in your hand could muffle its note if you
wrapped it round the bell.

**Default**

The bell stays on the long scrubbed table.

**Use text (success)**

**Variant**
When:

- flag `pop-quiz-muffled` set

You ring the bell. The note is swallowed whole.

**Default**

You ring the bell. The red cloth takes the edge off the note and nothing more, and without the tea
towel the thud would carry through the kitchen. The tea towel has the weight to muffle it.

**red notice (item-red-notice)**
Aliases: red notice, paper notice

**Description**

A paper with a red border pinned above the long scrubbed table. It reads EXAMINATION IN PROGRESS,
and a pencil hangs from it on a string. The pencil is worn to a stub, and the string is long enough
to reach the tray.

**Hazards**

**hazard-pop-quiz**
Trigger: using hand bell (item-hand-bell)
When: not(flag `pop-quiz-muffled` set)
Effects: message:
The hand bell rings once under your hand, the red cloth dulling its note to a thud that still carries. The red notice lifts at one corner, and a paper slides out from beneath it, stiff as a summons and bordered in red. It unrolls itself with a dry little cough. At the top, in a hand that has never doubted itself: POP QUIZ. Question one is already underlined, twice. Question two has been left blank for your convenience, and the blank is the longest part of the page.

The pencil on its string swings, eager, and somewhere under the paper the bell goes on thudding. You are back in the entrance hall, one life lighter. A tea towel lies folded on the long scrubbed table beside the bell, and a muffled bell cannot call anything. Wrap the bell before you ring it again.; changes lives by -1: the kitchen bell called a pop quiz; moves the player to The Main Hall (room-entrance-hall): returned to the entrance hall after the pop quiz
Once: yes

**Exit state**

- message:
  You wrap the towel round the bell and tuck the ends in. Whatever the kitchen sends next will have to shout.
- sets flag `pop-quiz-muffled`
- message:
  You knot the tea towel through the hatch cord and pull it snug. The iron door settles against its latch, and the dark below narrows to a crack.
- sets flag `chute-lashed`

#### Lash the rubbish chute with the tea towel, or leave it shut. (step-and-chute)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Lash the rubbish chute with the tea towel, or leave it shut.

**Entry state**

- produced by step-and-muffle (item-tea-towel): flag `chute-lashed` set

**Actions**

- PUT any item INTO rubbish chute (item-rubbish-chute) in The Servants' Hall (room-servants-hall): destroys or transfers the put item

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables and a range gone cold. The bell
board (item-bell-board) fills one wall, a double row of bells above a card in a careful hand: ONE
BELL RINGS NOTHING. It belongs to AND, the under-butler (npc-and-operator), and the range to OR, the
cook (npc-or-operator). Beside the board, the dot sigil case (item-sigil-case-and) stands screwed
fast to the wall, a glass front in its brass frame. Beside the range, the plus sigil case
(item-sigil-case-or) stands screwed fast to the iron, a glass front in its brass frame. The left
bell cord (item-left-bell-cord) hangs warm and worn, and the right bell cord (item-right-bell-cord)
beside it hangs neat and still. The left burner (item-left-burner) and the right burner
(item-right-burner) wait under the kettle (item-kettle) on the range, and the kettle's spout is
turned to an empty hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of cold ash and baking that
has not happened yet.

**Items**

**tea towel (item-tea-towel)**
_Full text under [step-and-muffle](#wrap-the-hand-bell-in-the-tea-towel-step-and-muffle)._
**rubbish chute (item-rubbish-chute)**
Aliases: rubbish chute, chute, bin chute, kitchen chute

**Description**

**Variant — selected at this step**
When:

- flag `chute-lashed` set

A square iron hatch is set in the far wall at waist height, its iron door heavy on its hinge. Beyond
it the shaft drops further than the house is tall, and the air rising from it is cold and smells of
iron and nothing at all, as if the house has been throwing things in for years and kept none of
them. The cord that should hold the hatch runs from a cleat to the latch, and the tea towel has been
lashed through that cord. The iron door rests settled against its latch. The hatch is only as strong
as the cord that holds it, held snug by the lashing, and the dark below narrows to a crack. The sill
is worn smooth, and the air from below is colder than the iron.

**Refusal**

The hatch stays where it is. The chute belongs to the wall, and the wall has been here longer than
you have.

**Use text (success)**

You lean in over the lip of the hatch, one hand on the frame. The shaft below is cold and patient,
and the dark does not hurry.

**Interaction text (success)**

The chute takes it with a soft knock of iron, and the house is one thing lighter. Somewhere far
below, the thing lands, is filed, and is not spoken of again.

**Targeted puts**

- Put any item into rubbish chute (item-rubbish-chute) in The Servants' Hall (room-servants-hall):
- Put comic sans cartridge (item-comic-sans-cartridge) into rubbish chute (item-rubbish-chute) in The Servants' Hall (room-servants-hall): changes lives by 1: cartridge reward

**Hazards**

**hazard-rubbish-chute**
Trigger: using rubbish chute (item-rubbish-chute)
When: all(in room The Servants' Hall (room-servants-hall), not(flag `chute-lashed` set))
Effects: message:
The hatch swings under your hand. You lean in over the lip, and the sill, worn smooth by every hand before yours, gives your weight a friendly nudge. The cord that should hold the door runs slack from cleat to latch, the iron hatch drops open, and down you go.

The chute is the house's bin, the place where data is gone at once and nothing is kept at the bottom. The fall is long and cold, iron on every side, and the dark receives you without a sound.

Then the house puts you back. It restores you from a backup taken before you leaned in, and you are standing in the entrance hall, one life lighter, your ears cold and your head full of a very long drop. Below, the hatch cord still hangs loose. A tea towel knotted through it would have held the door.; changes lives by -1: the rubbish chute let you fall into the house bin; moves the player to The Main Hall (room-entrance-hall): returned to the entrance hall after the chute let you fall
Once: yes

#### Pull both bell cords with AND. (step-and-bells)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Pull both bell cords with AND.

**Entry state**

- produced by step-and-clue (item-left-bell-cord): flag `and-left-bell-rung` set
- produced by step-and-clue (item-right-bell-cord): flag `and-right-bell-rung` set

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables and a range gone cold. The bell
board (item-bell-board) fills one wall, a double row of bells above a card in a careful hand: ONE
BELL RINGS NOTHING. It belongs to AND, the under-butler (npc-and-operator), and the range to OR, the
cook (npc-or-operator). Beside the board, the dot sigil case (item-sigil-case-and) stands screwed
fast to the wall, a glass front in its brass frame. Beside the range, the plus sigil case
(item-sigil-case-or) stands screwed fast to the iron, a glass front in its brass frame. The left
bell cord (item-left-bell-cord) hangs warm and worn, and the right bell cord (item-right-bell-cord)
beside it hangs neat and still. The left burner (item-left-burner) and the right burner
(item-right-burner) wait under the kettle (item-kettle) on the range, and the kettle's spout is
turned to an empty hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of cold ash and baking that
has not happened yet.

**Items**

**left bell cord (item-left-bell-cord)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._
**right bell cord (item-right-bell-cord)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._
**dot sigil case (item-sigil-case-and)**
Aliases: dot sigil case, and sigil case
Item: fixture: container · locked

**Description**

**Variant**
When:

- flag `open:item-sigil-case-and` set
- holding dot sigil (item-sigil-dot)

A glass-fronted case beside the bell board, its brass frame screwed fast to the wall. The case
stands open now, its glass front swung wide on its hinge, and its velvet pad is empty. The dot sigil
has been taken from it.

**Variant**
When:

- flag `open:item-sigil-case-and` set

A glass-fronted case beside the bell board, its brass frame screwed fast to the wall. The case is
unlocked and stands open, its glass front swung wide on its hinge. Inside, the velvet pad shows
behind the swung glass.

**Default**

A glass-fronted case beside the bell board, its brass frame screwed fast to the wall. Inside it, a
dot sigil rests on a velvet pad, shut behind glass that will not budge. AND keeps this case shut
until both bells have rung for him.

**Refusal**

The case is screwed fast to the wall, and its glass will not budge. AND keeps both hands on his
bells until his trial is done. Both bells first. Then the case may open.

**Puzzles**

**puzzle-and-trial**
Requirements: flag `and-left-bell-rung` set; flag `and-right-bell-rung` set
On solve: sets flag `unlocked:item-sigil-case-and`; sets flag `open:item-sigil-case-and`; sets flag `and-recruited`; sets AND, the under-butler (npc-and-operator) to state actorstate-and-recruited; message:
Both bells answer at once, one note each and one note between them. AND lets go of the cords and looks at his hands as if a pair of hands has finally done a pair of things. He unlocks the dot sigil case beside the board. The case clicks unlocked and swings open, and the dot mark sits warm on its pad, waiting for your hand. "Both of us," he says, and for once it is not a question. The board is still, and the dot sits there for you.
Topic: Logical operators (logical-operators)
Score: 1

**Hints**

**hint-and-trial**
Targets: Logical operators (logical-operators), puzzle-and-trial, The Servants' Hall (room-servants-hall)
Level 1: The bell board keeps a card in a careful hand: ONE BELL RINGS NOTHING. AND is at the board
with both cords in his fists, and he will not be satisfied with one. He is never satisfied with one.
The card and the under-butler are saying the same thing before you have rung a note.
Unlock: counter `turns-since:puzzle-and-trial` at least 4
Level 2: AND reads 1 only when both of his inputs are 1. Two cords, two bells, and the pair
answering together is the whole of his table. He does not care which cord goes first, only that both
have gone. One is still waiting.
Unlock: counter `hints-shown:hint-and-trial` at least 1
Cooldown: 2 turns

**Exit state**

- sets flag `unlocked:item-sigil-case-and`
- sets flag `open:item-sigil-case-and`
- sets flag `and-recruited`
- sets AND, the under-butler (npc-and-operator) to state actorstate-and-recruited
- message:
  Both bells answer at once, one note each and one note between them. AND lets go of the cords and looks at his hands as if a pair of hands has finally done a pair of things. He unlocks the dot sigil case beside the board. The case clicks unlocked and swings open, and the dot mark sits warm on its pad, waiting for your hand. "Both of us," he says, and for once it is not a question. The board is still, and the dot sits there for you.

#### Sigil in hand from the trial, pass AND's quiz, then say bye. (step-and-quiz)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Sigil in hand from the trial, pass AND's quiz, then say bye.

**Entry state**

- produced by step-and-bells (puzzle-and-trial): solved puzzle-and-trial
- produced by step-and-bells (puzzle-and-trial): flag `and-recruited` set
- produced by step-and-bells (puzzle-and-trial): AND, the under-butler (npc-and-operator) in state actorstate-and-recruited
- in room The Servants' Hall (room-servants-hall) (no effectively earlier producer)
- holding dot sigil (item-sigil-dot) (no effectively earlier producer)
- AND, the under-butler (npc-and-operator) in state actorstate-and-before (no effectively earlier producer)

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables and a range gone cold. The bell
board (item-bell-board) fills one wall, a double row of bells above a card in a careful hand: ONE
BELL RINGS NOTHING. It belongs to AND, the under-butler (npc-and-operator), and the range to OR, the
cook (npc-or-operator). Beside the board, the dot sigil case (item-sigil-case-and) stands screwed
fast to the wall, a glass front in its brass frame. Beside the range, the plus sigil case
(item-sigil-case-or) stands screwed fast to the iron, a glass front in its brass frame. The left
bell cord (item-left-bell-cord) hangs warm and worn, and the right bell cord (item-right-bell-cord)
beside it hangs neat and still. The left burner (item-left-burner) and the right burner
(item-right-burner) wait under the kettle (item-kettle) on the range, and the kettle's spout is
turned to an empty hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of cold ash and baking that
has not happened yet.

**Items**

**dot sigil (item-sigil-dot)**
Aliases: dot sigil, conjunction sigil
Item: portable

**Description**

A small brass token stamped with a single dot. It is the mark AND signs with, and it sits warm in
the palm. The edges are milled like a coin.

**Targeted uses**

- Use on notation press (item-notation-press) in The Notation Cabinet (room-notation-cabinet): message:
  The press takes the dot sigil and stamps a full stop into the ledger's first line.; sets flag `notation-dot-stamped`

**Actors**

**AND, the under-butler (npc-and-operator)**
Aliases: and gate, and operator, conjunction, dot, under-butler, and
Initial state: actorstate-and-before

**ActorStates**

**AND stands at the bell board with one hand on each cord and only one cord in reach. He counts the bells under his breath, twice each, and loses the count at the same place every time. "One is not enough," he tells the board. "Two, and we are somewhere." He has been told the left cord is warm and the right is cold, and he has decided that is a problem for both of them. (actorstate-and-before)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._
**AND has the dot sigil in one hand and the other hand free for the first time. He turns the sigil over, checks it, and turns it again. "Both of us rung it," he says. "That is a pair. That is what a pair is." He looks at you as though you might disagree, and he would like that very much, as long as you did it with him. (actorstate-and-recruited)**
AND has the dot sigil in one hand and the other hand free for the first time. He turns the sigil
over, checks it, and turns it again. "Both of us rung it," he says. "That is a pair. That is what a
pair is." He looks at you as though you might disagree, and he would like that very much, as long as
you did it with him.

**Topics**

**(I know your table. Test me.) (topic-and-quiz)**

**Action** (I know your table. Test me.)

Active when: all(in room The Servants' Hall (room-servants-hall), solved puzzle-and-trial, flag `and-recruited` set, holding dot sigil (item-sigil-dot), not(passed quiz-and), not(flag `study-settled` set))

**Reply variant 1 of 2 · rotating**

You have both bells and my dot, so you have my table. Three questions, two right. I shall ask them
in pairs and you shall tell me which rows make 1. Take the row first, then the operator, then the
answer. A dot wants both. Both of us, then?

**Reply variant 2 of 2 · rotating**

Again, then. The bells are still both rung and the dot is still mine, and the table has not changed
just because you blinked. One row makes 1 under the dot. Tell me which, and tell me why, and I shall
count that as two.

**(I passed your test. What next?) (topic-and-quiz-done)**

**Action** (I passed your test. What next?)

Active when: all(in room The Servants' Hall (room-servants-hall), solved puzzle-and-trial, passed quiz-and, not(flag `study-settled` set))

**Reply**

Both of you passed. I mean both of us. The dot was already yours, and now the table is too, and the
household records can stop arguing about the row. You read it like a partner, which is the only
compliment I know how to give. If you want the house settled, the master's prompt is still in the
press room, and XOR is keeping a list. One item on it, I expect. She is very firm about one.

**Quizzes**

**quiz-and**
Actor: AND, the under-butler (npc-and-operator)
Topic: Logical operators (logical-operators)
Pass mark: 2
Score: 1
**Here is a row for us, both of us looking at it:

| A   | B   | A AND B |
| --- | --- | ------- |
| 0   | 1   | ?       |

My rule comes in pairs: I give 1 only when both sides give me a 1. So
what does A AND B give on this row? (q-and-01)**

- correct: 0
- 1
- 1, because B is 1 and one of us is enough
  Explanation: 0. AND gives 1 only when both inputs are 1. The row completes like this:

| A   | B   | A AND B |
| --- | --- | ------- |
| 0   | 1   | 0       |

Here A is 0, so the pair is not both, and the answer is 0. The tempting 1
reads a single 1 input as enough, which is OR's rule, not mine. The single
row that gives me 1 is 1 AND 1.
**My table is nearly full, and I do not like an empty seat at it. It reads:

| A   | B   | A AND B |
| --- | --- | ------- |
| 0   | 0   | 0       |
| 0   | 1   | 0       |
| 1   | 0   | ?       |
| 1   | 1   | 1       |

What does 1 and 0 give? (q-and-02)**

- correct: 0
- 1
- It depends which column is written first
  Explanation: 0. 1 . 0 = 0. The table fills in like this:

| A   | B   | A AND B |
| --- | --- | ------- |
| 0   | 0   | 0       |
| 0   | 1   | 0       |
| 1   | 0   | 0       |
| 1   | 1   | 1       |

I ask for both sides to be 1, and the second side is 0, so the output is 0. Do not fill the seat by pattern: 1 and 0 is not 1 just because a 1
appears in it. The order of the columns does not change that either, since
1 . 0 and 0 . 1 are both 0.
**Now the bell board, which is my rule in brass. It rings only when both cords are pulled. You pull the left cord. The right cord hangs slack. What does the bell do? (q-and-03)**

- It rings once
- correct: It stays silent
- It rings for the cord that was pulled
  Explanation: It stays silent. The board is an AND: both cords must be pulled, so both inputs must be

1. One pulled cord and one slack cord is 1 AND 0, which is 0. The tempting first answer gives credit
   for the cord you did pull, but I do not do half a job, and neither does the bell. It rings when the
   second cord joins in.
   On pass: completes topic logical-operators; sets flag `quiz-passed:quiz-and`; sets AND, the under-butler (npc-and-operator) to state actorstate-and-recruited; message:
   Both of us, then. You read my table like a partner, and I am recruited for it. One row makes 1 under the dot, and you knew which.
   On fail: message:
   Failed. We did not ring together. Come back to the Servants' Hall and ask me again.; changes lives by -1: AND counts the wrong answers in pairs and books one life against the pair.; moves the player to The Main Hall (room-entrance-hall): AND rings both bells at once and the household walks you back to the entrance hall.; sets AND, the under-butler (npc-and-operator) to state actorstate-and-recruited

**Exit state**

- On pass: completes topic logical-operators
- On pass: sets flag `quiz-passed:quiz-and`
- On pass: sets AND, the under-butler (npc-and-operator) to state actorstate-and-recruited
- On pass: message:
  Both of us, then. You read my table like a partner, and I am recruited for it. One row makes 1 under the dot, and you knew which.
- On fail: message:
  Failed. We did not ring together. Come back to the Servants' Hall and ask me again.
- On fail: changes lives by -1: AND counts the wrong answers in pairs and books one life against the pair.
- On fail: moves the player to The Main Hall (room-entrance-hall): AND rings both bells at once and the household walks you back to the entrance hall.
- On fail: sets AND, the under-butler (npc-and-operator) to state actorstate-and-recruited

### Warm the kettle and settle OR's tea order. (chain-or-trial)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Warm the kettle and settle OR's tea order.

#### Hear OR refuse to choose a burner for the tea. (step-or-clue)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Hear OR refuse to choose a burner for the tea.

**Entry state**

- in room The Servants' Hall (room-servants-hall) (no effectively earlier producer)
- OR, the cook (npc-or-operator) in state actorstate-or-before (no effectively earlier producer)

**Actions**

- USE left burner (item-left-burner) ON kettle (item-kettle) in The Servants' Hall (room-servants-hall): sets flag `or-burner-lit`; message
- USE right burner (item-right-burner) ON kettle (item-kettle) in The Servants' Hall (room-servants-hall): sets flag `or-burner-lit`; message

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables and a range gone cold. The bell
board (item-bell-board) fills one wall, a double row of bells above a card in a careful hand: ONE
BELL RINGS NOTHING. It belongs to AND, the under-butler (npc-and-operator), and the range to OR, the
cook (npc-or-operator). Beside the board, the dot sigil case (item-sigil-case-and) stands screwed
fast to the wall, a glass front in its brass frame. Beside the range, the plus sigil case
(item-sigil-case-or) stands screwed fast to the iron, a glass front in its brass frame. The left
bell cord (item-left-bell-cord) hangs warm and worn, and the right bell cord (item-right-bell-cord)
beside it hangs neat and still. The left burner (item-left-burner) and the right burner
(item-right-burner) wait under the kettle (item-kettle) on the range, and the kettle's spout is
turned to an empty hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of cold ash and baking that
has not happened yet.

**Room description after USE left burner ON kettle: The Servants' Hall**

You come down into the servants' hall, a low room of scrubbed tables. The range ticks under a low
blue flame, and the kettle above it has begun to mutter. The bell board (item-bell-board) fills one
wall, a double row of bells above a card in a careful hand: ONE BELL RINGS NOTHING. It belongs to
AND, the under-butler (npc-and-operator), and the range to OR, the cook (npc-or-operator). Beside
the board, the dot sigil case (item-sigil-case-and) stands screwed fast to the wall, a glass front
in its brass frame. Beside the range, the plus sigil case (item-sigil-case-or) stands screwed fast
to the iron, a glass front in its brass frame. The left bell cord (item-left-bell-cord) hangs warm
and worn, and the right bell cord (item-right-bell-cord) beside it hangs neat and still. The left
burner (item-left-burner) and the right burner (item-right-burner) sit under the kettle
(item-kettle) on the range, and a blue flame burns beneath the kettle, its spout turned to an empty
hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of warm iron and baking that
has not happened yet.

**Items**

**left burner (item-left-burner)**
Aliases: left burner, left gas ring

**Description**

One of the range's two gas burners, its iron ring set under the kettle and its tap stiff with
disuse. A blue enamel badge on the tap reads LEFT.

**Use text (success)**

**Variant**
When:

- flag `or-burner-lit` set

A burner is already lit under the kettle, and the kettle is warming. This one can stay cold.

**Default**

The left burner waits under the kettle, its tap stiff and cold. A turn of the tap would bring its
blue flame up under the kettle.

**Targeted uses**

- Use on kettle (item-kettle) in The Servants' Hall (room-servants-hall): sets flag `or-burner-lit`; message:
  You turn the left tap under the kettle. The left burner blooms with a low blue flame, and the kettle above it begins to tick.
  **right burner (item-right-burner)**
  Aliases: right burner, right gas ring

**Description**

The range's other gas burner, its ring set beside its twin's and its tap as stiff as the left one's.
A matching badge reads RIGHT, and the two taps are close enough to argue.

**Use text (success)**

**Variant**
When:

- flag `or-burner-lit` set

A burner is already lit under the kettle, and the kettle is warming. This one can stay cold.

**Default**

The right burner waits under the kettle, its tap stiff and cold. A turn of the tap would bring its
blue flame up under the kettle.

**Targeted uses**

- Use on kettle (item-kettle) in The Servants' Hall (room-servants-hall): sets flag `or-burner-lit`; message:
  You turn the right tap under the kettle. The right burner blooms with a low blue flame, and the kettle above it begins to tick.
  **kettle (item-kettle)**
  Aliases: kettle, brass kettle

**Description**

A brass kettle sits on the range, its brass dull, its spout turned to the empty hearth. It warms
over a lit burner. Its lid is loose, and the handle is wrapped in string against the heat.

**Use text (success)**

You touch the kettle. The burners below it decide how warm the brass runs.

**Actors**

**OR, the cook (npc-or-operator)**
Aliases: or gate, or operator, disjunction, plus, cook, or
Initial state: actorstate-or-before

**ActorStates**

**OR leans on the range with a wooden spoon and no particular plan. She stirs a pot that is not there, tastes the spoon, and pronounces it either way. The kettle sits beside her on the range, and she has not noticed whether it is warm, or she has noticed and decided it is one of the options. Either kettle would do, if either were hot, and that is a question she has decided not to settle. (actorstate-or-before)**
OR leans on the range with a wooden spoon and no particular plan. She stirs a pot that is not there,
tastes the spoon, and pronounces it either way. The kettle sits beside her on the range, and she has
not noticed whether it is warm, or she has noticed and decided it is one of the options. Either
kettle would do, if either were hot, and that is a question she has decided not to settle.

**Topics**

**(How does the kettle work?) (topic-or-trial-clue)**

**Action** (How does the kettle work?)

Active when: all(in room The Servants' Hall (room-servants-hall), not(OR, the cook (npc-or-operator) knows topic (How does the kettle work?) (topic-or-trial-clue)), not(flag `study-settled` set))

**Reply**

Sit down, love. There is a kettle and there are two burners, and the kettle only wants one of them,
which is the whole of my philosophy in a sentence.

| A   | B   | A + B |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 0   | 1   | 1     |
| 1   | 0   | 1     |
| 1   | 1   | 1     |

A is the left burner and B is the right. The plus between them is the notation for OR, so A + B is A
OR B written shorter, and it is not arithmetic, love, it is a decision. Either one lights and the
row is 1. Both light and it is still 1, no harm done, more tea for everyone. The only way to get 0
is to light nothing, and why would you do that when the kettle is right there? Whatever you think.
Truly. Either answer is an answer.

**(The kettle is cold. Does it matter which burner?) (topic-or-tea-cold)**

**Action** (The kettle is cold. Does it matter which burner?)

Active when: all(in room The Servants' Hall (room-servants-hall), OR, the cook (npc-or-operator) knows topic (How does the kettle work?) (topic-or-trial-clue), not(flag `or-burner-lit` set), not(flag `study-settled` set))

**Reply**

The kettle is cold, love. I know. I have been meaning to mind, and then I thought, well, either
burner would mind for me. Light one, or light the other, and I shall be happy with whichever
happened. That is not laziness. That is a wide sort of attention. There is a whole world of things I
could be doing and I have chosen all of them at once, which is more than the housekeeper manages
with one.

**(What is for dinner?) (topic-or-default)**

**Action** (What is for dinner?)

Active when: in room The Servants' Hall (room-servants-hall)

**Reply variant 1 of 4 · rotating**

Whatever you think, love. I mean it. There is soup or pudding, and if you cannot decide I shall put
out both and you may call it one course with a friend. The housekeeper would disagree. She is
upstairs with a tray and an opinion.

**Reply variant 2 of 4 · rotating**

The range is here and the pantry is east, and there is always something in a kitchen to agree with.
I would not mind a house where a thing is said once and then stands. But I would never say so. I
should have to choose whether I meant it.

**Reply variant 3 of 4 · rotating**

Say it again, or say it differently, and I shall agree with it either way. One of those agreements
might be useful. That is the most anybody can promise in a kitchen.

**Reply variant 4 of 4 · rotating**

They have put a chute in the servants' hall, love, and it goes down to the house bin, where every
plate goes and stays, and I am fond of it already because it never sends a plate back. I have sent
it a few plates I was not proud of, and it has never asked me to explain them, which is more than
the pantry manages. It has no opinion at all, so it is the only guest in this house I can agree with
and never have to argue with afterwards.

**Exit state**

- sets flag `or-burner-lit`
- message:
  You turn the left tap under the kettle. The left burner blooms with a low blue flame, and the kettle above it begins to tick.
- sets flag `or-burner-lit`
- message:
  You turn the right tap under the kettle. The right burner blooms with a low blue flame, and the kettle above it begins to tick.

#### Light one burner under the kettle. (step-or-burner)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Light one burner under the kettle.

**Entry state**

- produced by step-or-clue (item-left-burner): flag `or-burner-lit` set

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables. The range ticks under a low
blue flame, and the kettle above it has begun to mutter. The bell board (item-bell-board) fills one
wall, a double row of bells above a card in a careful hand: ONE BELL RINGS NOTHING. It belongs to
AND, the under-butler (npc-and-operator), and the range to OR, the cook (npc-or-operator). Beside
the board, the dot sigil case (item-sigil-case-and) stands screwed fast to the wall, a glass front
in its brass frame. Beside the range, the plus sigil case (item-sigil-case-or) stands screwed fast
to the iron, a glass front in its brass frame. The left bell cord (item-left-bell-cord) hangs warm
and worn, and the right bell cord (item-right-bell-cord) beside it hangs neat and still. The left
burner (item-left-burner) and the right burner (item-right-burner) sit under the kettle
(item-kettle) on the range, and a blue flame burns beneath the kettle, its spout turned to an empty
hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of warm iron and baking that
has not happened yet.

**Items**

**left burner (item-left-burner)**
_Full text under [step-or-clue](#hear-or-refuse-to-choose-a-burner-for-the-tea-step-or-clue)._

**Use text (success)**

**Variant — selected at this step**
When:

- flag `or-burner-lit` set

A burner is already lit under the kettle, and the kettle is warming. This one can stay cold.

**right burner (item-right-burner)**
_Full text under [step-or-clue](#hear-or-refuse-to-choose-a-burner-for-the-tea-step-or-clue)._

**Use text (success)**

**Variant — selected at this step**
When:

- flag `or-burner-lit` set

A burner is already lit under the kettle, and the kettle is warming. This one can stay cold.

**kettle (item-kettle)**
_Full text under [step-or-clue](#hear-or-refuse-to-choose-a-burner-for-the-tea-step-or-clue)._

**Hints**

**hint-or-trial**
Targets: Logical operators (logical-operators), puzzle-or-trial, The Servants' Hall (room-servants-hall)
Level 1: The goal is a pot of tea, and OR is willing. Two burners wait under the kettle, and she has
never once said which one she prefers. Read the range before you choose. The choosing is the only
part she leaves to you, and she leaves all of it.
Unlock: counter `turns-since:puzzle-or-trial` at least 4
Level 2: OR gives 1 when either input is 1. One warm burner is a yes, and two is a warmer yes with
more tea in it. Either burner warms the kettle, so the choice of which is yours. Then talk to her
and choose the tea order from the list of options she offers. She will agree with whichever line you
choose, so the choosing is the part she needs from you.
Unlock: counter `hints-shown:hint-or-trial` at least 1
Cooldown: 2 turns

#### Give OR the tea order. (step-or-tea)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Give OR the tea order.

**Entry state**

- produced by step-or-clue (item-left-burner): flag `or-burner-lit` set
- produced by step-or-clue (topic-or-trial-clue): OR, the cook (npc-or-operator) knows topic (How does the kettle work?) (topic-or-trial-clue)
- in room The Servants' Hall (room-servants-hall) (no effectively earlier producer)
- OR, the cook (npc-or-operator) in state actorstate-or-before (no effectively earlier producer)

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables. The range ticks under a low
blue flame, and the kettle above it has begun to mutter. The bell board (item-bell-board) fills one
wall, a double row of bells above a card in a careful hand: ONE BELL RINGS NOTHING. It belongs to
AND, the under-butler (npc-and-operator), and the range to OR, the cook (npc-or-operator). Beside
the board, the dot sigil case (item-sigil-case-and) stands screwed fast to the wall, a glass front
in its brass frame. Beside the range, the plus sigil case (item-sigil-case-or) stands screwed fast
to the iron, a glass front in its brass frame. The left bell cord (item-left-bell-cord) hangs warm
and worn, and the right bell cord (item-right-bell-cord) beside it hangs neat and still. The left
burner (item-left-burner) and the right burner (item-right-burner) sit under the kettle
(item-kettle) on the range, and a blue flame burns beneath the kettle, its spout turned to an empty
hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of warm iron and baking that
has not happened yet.

**Items**

**plus sigil case (item-sigil-case-or)**
Aliases: plus sigil case, or sigil case
Item: fixture: container · locked

**Description**

**Variant**
When:

- flag `open:item-sigil-case-or` set
- holding plus sigil (item-sigil-plus)

A glass-fronted case beside the range, its brass frame screwed fast to the iron. The case stands
open now, its glass front swung wide on its hinge, and its velvet pad is empty. The plus sigil has
been taken from it.

**Variant**
When:

- flag `open:item-sigil-case-or` set

A glass-fronted case beside the range, its brass frame screwed fast to the iron. The case is
unlocked and stands open, its glass front swung wide on its hinge. Inside, the velvet pad shows
behind the swung glass.

**Default**

A glass-fronted case beside the range, its brass frame screwed fast to the iron. Inside it, a plus
sigil rests on a velvet pad, shut behind glass that will not budge. OR keeps this case shut until a
burner is lit and tea is ordered in her kitchen.

**Refusal**

The case is screwed fast beside the range, and its glass will not budge. Light a burner first, love,
and then tell me what you would like. Once you have asked, the case may open.

**Actors**

**OR, the cook (npc-or-operator)**
Aliases: or gate, or operator, disjunction, plus, cook, or
Initial state: actorstate-or-before

**ActorStates**

**OR leans on the range with a wooden spoon and no particular plan. She stirs a pot that is not there, tastes the spoon, and pronounces it either way. The kettle sits beside her on the range, and she has not noticed whether it is warm, or she has noticed and decided it is one of the options. Either kettle would do, if either were hot, and that is a question she has decided not to settle. (actorstate-or-before)**
_Full text under [step-or-clue](#hear-or-refuse-to-choose-a-burner-for-the-tea-step-or-clue)._
**OR has the plus sigil in her apron pocket and both burners behind her, one of them lit. She looks at the flame, then at the other ring, then at the flame again. "Both would have done," she says. "One did, and that is the same as both, more or less, which is my whole point." She waves the spoon at the unlit ring. "I shan't be lighting you just to be thorough, love. Thorough is a whole other afternoon." (actorstate-or-recruited)**
OR has the plus sigil in her apron pocket and both burners behind her, one of them lit. She looks at
the flame, then at the other ring, then at the flame again. "Both would have done," she says. "One
did, and that is the same as both, more or less, which is my whole point." She waves the spoon at
the unlit ring. "I shan't be lighting you just to be thorough, love. Thorough is a whole other
afternoon."

**Topics**

**(A burner is lit. May I order tea?) (topic-or-tea-order)**

**Action** (A burner is lit. May I order tea?)

Active when: all(in room The Servants' Hall (room-servants-hall), OR, the cook (npc-or-operator) knows topic (How does the kettle work?) (topic-or-trial-clue), flag `or-burner-lit` set, not(flag `or-order-given` set), not(flag `study-settled` set))

**Reply**

You lit one. Lovely. Now say what you would like and I shall agree with it. Tea, or something else,
or tea and something else. I am not going to choose for you, love. I never have, and I do not intend
to start with a kettle. Whatever you think. I shall put the pot on either way and we can call it
decided.

**Puzzles**

**puzzle-or-trial**
Requirements: flag `or-burner-lit` set; flag `or-order-given` set
On solve: sets flag `unlocked:item-sigil-case-or`; sets flag `open:item-sigil-case-or`; sets flag `or-recruited`; sets OR, the cook (npc-or-operator) to state actorstate-or-recruited; message:
One burner is enough. The kettle takes the flame, ticks, and settles into a song it was always going to sing. OR pours the tea before you have chosen a cup, agrees with the kettle about everything, and unlocks the plus sigil case beside the range. The case clicks unlocked and swings open, and inside the plus mark sits waiting for your hand. "Either one," she says. "See? Both would have done, and one did, and I am just as happy."
Topic: Logical operators (logical-operators)
Score: 1

**Exit state**

- sets flag `unlocked:item-sigil-case-or`
- sets flag `open:item-sigil-case-or`
- sets flag `or-recruited`
- sets OR, the cook (npc-or-operator) to state actorstate-or-recruited
- message:
  One burner is enough. The kettle takes the flame, ticks, and settles into a song it was always going to sing. OR pours the tea before you have chosen a cup, agrees with the kettle about everything, and unlocks the plus sigil case beside the range. The case clicks unlocked and swings open, and inside the plus mark sits waiting for your hand. "Either one," she says. "See? Both would have done, and one did, and I am just as happy."

#### Sigil in hand from the trial, pass OR's quiz, then say bye. (step-or-quiz)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Sigil in hand from the trial, pass OR's quiz, then say bye.

**Entry state**

- produced by step-or-clue (topic-or-trial-clue): OR, the cook (npc-or-operator) knows topic (How does the kettle work?) (topic-or-trial-clue)
- produced by step-or-clue (item-left-burner): flag `or-burner-lit` set
- produced by step-or-tea (topic-or-tea-order): flag `or-order-given` set
- produced by step-or-tea (puzzle-or-trial): solved puzzle-or-trial
- produced by step-or-tea (puzzle-or-trial): flag `or-recruited` set
- produced by step-or-tea (puzzle-or-trial): OR, the cook (npc-or-operator) in state actorstate-or-recruited
- in room The Servants' Hall (room-servants-hall) (no effectively earlier producer)
- holding plus sigil (item-sigil-plus) (no effectively earlier producer)
- OR, the cook (npc-or-operator) in state actorstate-or-before (no effectively earlier producer)

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables. The range ticks under a low
blue flame, and the kettle above it has begun to mutter. The bell board (item-bell-board) fills one
wall, a double row of bells above a card in a careful hand: ONE BELL RINGS NOTHING. It belongs to
AND, the under-butler (npc-and-operator), and the range to OR, the cook (npc-or-operator). Beside
the board, the dot sigil case (item-sigil-case-and) stands screwed fast to the wall, a glass front
in its brass frame. Beside the range, the plus sigil case (item-sigil-case-or) stands screwed fast
to the iron, a glass front in its brass frame. The left bell cord (item-left-bell-cord) hangs warm
and worn, and the right bell cord (item-right-bell-cord) beside it hangs neat and still. The left
burner (item-left-burner) and the right burner (item-right-burner) sit under the kettle
(item-kettle) on the range, and a blue flame burns beneath the kettle, its spout turned to an empty
hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of warm iron and baking that
has not happened yet.

**Items**

**plus sigil (item-sigil-plus)**
Aliases: plus sigil, disjunction sigil
Item: portable

**Description**

A small brass token stamped with a plus. It is the mark OR signs with, and it sits light in the
palm. The plus is cut deep enough to catch a nail.

**Targeted uses**

- Use on notation press (item-notation-press) in The Notation Cabinet (room-notation-cabinet): message:
  The press takes the plus sigil and stamps a cross into the ledger's second line.; sets flag `notation-plus-stamped`

**Actors**

**OR, the cook (npc-or-operator)**
Aliases: or gate, or operator, disjunction, plus, cook, or
Initial state: actorstate-or-before

**ActorStates**

**OR leans on the range with a wooden spoon and no particular plan. She stirs a pot that is not there, tastes the spoon, and pronounces it either way. The kettle sits beside her on the range, and she has not noticed whether it is warm, or she has noticed and decided it is one of the options. Either kettle would do, if either were hot, and that is a question she has decided not to settle. (actorstate-or-before)**
_Full text under [step-or-clue](#hear-or-refuse-to-choose-a-burner-for-the-tea-step-or-clue)._
**OR has the plus sigil in her apron pocket and both burners behind her, one of them lit. She looks at the flame, then at the other ring, then at the flame again. "Both would have done," she says. "One did, and that is the same as both, more or less, which is my whole point." She waves the spoon at the unlit ring. "I shan't be lighting you just to be thorough, love. Thorough is a whole other afternoon." (actorstate-or-recruited)**
_Full text under [step-or-tea](#give-or-the-tea-order-step-or-tea)._

**Topics**

**(I know your table. Test me.) (topic-or-quiz)**

**Action** (I know your table. Test me.)

Active when: all(in room The Servants' Hall (room-servants-hall), OR, the cook (npc-or-operator) knows topic (How does the kettle work?) (topic-or-trial-clue), flag `or-burner-lit` set, flag `or-order-given` set, solved puzzle-or-trial, flag `or-recruited` set, holding plus sigil (item-sigil-plus), not(passed quiz-or), not(flag `study-settled` set))

**Reply variant 1 of 2 · rotating**

You know my table and you have my plus, so let us find out if you know it when I ask. Three
questions, two right. If you get one wrong I shall still agree with you, but the quiz will not. Mind
the difference, love. One of us is on your side and the other is marking.

**Reply variant 2 of 2 · rotating**

Once more, love. Same table, same plus, same three questions. I shall agree with whichever answer
you give, and the quiz shall not, so mind the difference. I am rooting for you. I am also the reason
you have to be sure.

**(I passed your test. What next?) (topic-or-quiz-done)**

**Action** (I passed your test. What next?)

Active when: all(in room The Servants' Hall (room-servants-hall), OR, the cook (npc-or-operator) knows topic (How does the kettle work?) (topic-or-trial-clue), flag `or-burner-lit` set, flag `or-order-given` set, solved puzzle-or-trial, passed quiz-or, not(flag `study-settled` set))

**Reply**

You passed, and I agreed with every answer, which is the first time in my life that has been useful.
The plus was already yours. Keep it, love. It is a kind mark, and it will not make you choose. If
the house wants settling after this, I shall agree with that too, and mean it.

**Quizzes**

**quiz-or**
Actor: OR, the cook (npc-or-operator)
Topic: Logical operators (logical-operators)
Pass mark: 2
Score: 1
**Sit down, love, and bring the row with you:

| A   | B   | A OR B |
| --- | --- | ------ |
| 1   | 0   | ?      |

What does A OR B give? I am happy either way, truly I am, but the table
wants the right one, and I would hate to disagree with it. (q-or-01)**

- 0
- correct: 1
- 0, because B is 0 and the cold side wins
  Explanation: 1. OR gives 1 when at least one input is 1, and A is 1, so the row is 1
  even though B is 0. The table completes like this:

| A   | B   | A OR B |
| --- | --- | ------ |
| 1   | 0   | 1      |

1 + 0 = 1. The tempting 0 lets the one 0 veto the row, but I am not that
fussy: one warm side is enough for me.
**The one row that worries me is both cold, love:

| A   | B   | A OR B |
| --- | --- | ------ |
| 0   | 0   | ?      |

What does A OR B give there? I would agree with almost anything, but this
one I want to get right. (q-or-02)**

- correct: 0
- 1
- Either, it makes no difference
  Explanation: 0. OR gives 0 only when neither input is 1. The table completes like
  this:

| A   | B   | A OR B |
| --- | --- | ------ |
| 0   | 0   | 0      |

With 0 + 0 there is nothing warm to agree with, so the answer is 0. Every
other row has a 1 in it somewhere and gives 1. The tempting either is the
trap: the row does have one answer, and it is the cold one.
**The kettle heats if either burner is lit, and I never ask which one. The left burner is cold and the right burner is warm. Does the kettle heat? (q-or-03)**

- correct: Yes, one warm burner is enough
- No, both burners must be warm
- It waits for the left burner
  Explanation: Yes, one warm burner is enough. The kettle is an OR: cold and warm is 0 OR 1, which is

1. The tempting no borrows AND's rule and demands both burners, but I am happy with either. Only two
   cold burners would leave it unheated.
   On pass: completes topic logical-operators; sets flag `quiz-passed:quiz-or`; sets OR, the cook (npc-or-operator) to state actorstate-or-recruited; message:
   There, love, you agreed with the table and the table agreed with you. I am recruited. Either way was right, and you found the way.
   On fail: message:
   That attempt failed, love. Come back to the Servants' Hall and ask me again. One warm side will be enough when you look again.; changes lives by -1: OR cannot say no, so the house says it for her and takes one life.; moves the player to The Main Hall (room-entrance-hall): OR trails you back to the entrance hall, agreeing with the wrong answers all the way.; sets OR, the cook (npc-or-operator) to state actorstate-or-recruited

**Exit state**

- On pass: completes topic logical-operators
- On pass: sets flag `quiz-passed:quiz-or`
- On pass: sets OR, the cook (npc-or-operator) to state actorstate-or-recruited
- On pass: message:
  There, love, you agreed with the table and the table agreed with you. I am recruited. Either way was right, and you found the way.
- On fail: message:
  That attempt failed, love. Come back to the Servants' Hall and ask me again. One warm side will be enough when you look again.
- On fail: changes lives by -1: OR cannot say no, so the house says it for her and takes one life.
- On fail: moves the player to The Main Hall (room-entrance-hall): OR trails you back to the entrance hall, agreeing with the wrong answers all the way.
- On fail: sets OR, the cook (npc-or-operator) to state actorstate-or-recruited

## Take the brass valve key. (step-take-valve-key)

Room: The Servants' Hall (room-servants-hall) · Narrative point: startingPoint · Outline: Take the brass valve key.

**Entry state**

- produced by step-or-clue (item-left-burner): flag `or-burner-lit` set

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables. The range ticks under a low
blue flame, and the kettle above it has begun to mutter. The bell board (item-bell-board) fills one
wall, a double row of bells above a card in a careful hand: ONE BELL RINGS NOTHING. It belongs to
AND, the under-butler (npc-and-operator), and the range to OR, the cook (npc-or-operator). Beside
the board, the dot sigil case (item-sigil-case-and) stands screwed fast to the wall, a glass front
in its brass frame. Beside the range, the plus sigil case (item-sigil-case-or) stands screwed fast
to the iron, a glass front in its brass frame. The left bell cord (item-left-bell-cord) hangs warm
and worn, and the right bell cord (item-right-bell-cord) beside it hangs neat and still. The left
burner (item-left-burner) and the right burner (item-right-burner) sit under the kettle
(item-kettle) on the range, and a blue flame burns beneath the kettle, its spout turned to an empty
hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of warm iron and baking that
has not happened yet.

**Items**

**valve key (item-valve-key)**
Aliases: valve key, brass key
Item: portable

**Description**

A brass key with a square socket and a long handle, hung on a nail beside the range. The socket is
greased, and the nail is worn in a curve from the key's weight.

**Targeted uses**

- Use on brass valve (item-brass-valve) in The Back Stairs (room-back-stairs): message:
  The key bites and the wheel turns. Somewhere above, a pipe's hiss sinks to a mutter.; sets flag `boiler-cooled`
  **tea towel (item-tea-towel)**
  _Full text under [step-and-muffle](#wrap-the-hand-bell-in-the-tea-towel-step-and-muffle)._

**Hazards**

**hazard-boiler-overheat**
Trigger: entering The Back Stairs (room-back-stairs)
When: all(not(flag `boiler-cooled` set), not(holding valve key (item-valve-key)))
Effects: message:
The pipe above the landing shrieks like a kettle with a grievance. The gauge needle climbs out of the red, taps the brass stop, and climbs again, and the boiler's iron bands creak as if the whole squat tank has drawn a breath it does not mean to give back. The stair rail turns from warm to hot under your hand, then hotter. Steam finds the seam in the landing boards and curls down the shaft, smelling of hot iron, old coal and something faintly singed that you decide not to name.

The needle gives one last hop, the gaslight gutters, and the boiler ticks once, like a held breath let go.

You are back in the entrance hall, your ears ringing and one life less to spend. The brass valve on the feed pipe takes a square key, and the valve key is hanging on a nail in the servants' hall. Turn the wheel before you climb again, and the stairs will keep their temper.; changes lives by -1: the back-stairs boiler raced into the red; moves the player to The Main Hall (room-entrance-hall): returned to the entrance hall after the boiler overheated
Once: yes

## The upstairs trials (group-upstairs-trials)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Recruit NOT and XOR upstairs, each on its own table. Chains may run in any order.
Chains may be completed in any order.

### Cool the boiler with the valve key and recruit NOT at the bolted door. (chain-not-trial)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Cool the boiler with the valve key and recruit NOT at the bolted door.

#### Use the valve key on the brass valve. (step-not-boiler)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Use the valve key on the brass valve.

**Entry state**

- NOT, the porter (npc-not-operator) in state actorstate-not-before (no effectively earlier producer)

**Actions**

- USE valve key (item-valve-key) ON brass valve (item-brass-valve) in The Back Stairs (room-back-stairs): message; sets flag `boiler-cooled`

**Rooms**

**The Back Stairs (room-back-stairs)**
The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. A pipe hisses above the turn, and the boiler (item-boiler) ticks
there like a held breath, its gauge (item-boiler-gauge) needle well into the red. The brass valve
(item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs above a
door (item-back-door) that is bolted fast, with the negation sigil case (item-sigil-case-not)
screwed fast beside it, and it reads OPEN in large, cheerful letters.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight leans whenever the pipe hisses.

**Room description after USE valve key ON brass valve: The Back Stairs**

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. The pipe above the turn mutters, and the boiler (item-boiler) ticks
there as it cools, its gauge (item-boiler-gauge) needle has come down out of the red. The brass
valve (item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs
above a door (item-back-door) that is bolted fast, with the negation sigil case
(item-sigil-case-not) screwed fast beside it, and it reads OPEN in large, cheerful letters.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight stands steady.

Exit east: The Upper Landing (room-upper-landing)
Exit down: The Servants' Hall (room-servants-hall)

**Items**

**valve key (item-valve-key)**
_Full text under [step-take-valve-key](#take-the-brass-valve-key-step-take-valve-key)._
**brass valve (item-brass-valve)**
Aliases: brass valve, valve

**Description**

A brass wheel on the boiler's feed pipe, green in the seams and stiff with disuse. A square socket
at its centre waits for a key. The spokes are worn where a hand has tried to turn it bare.
**boiler (item-boiler)**
Aliases: boiler, boiler tank

**Description**

**Variant**
When:

- flag `boiler-cooled` set

A squat iron boiler on the landing, banded with brass and topped by a pressure gauge whose needle
has come down out of the red. The pipe above it mutters. A brass valve at its side has been turned
with the valve key. The whole case ticks as it cools.

**Default**

A squat iron boiler on the landing, banded with brass and topped by a pressure gauge whose needle
sits deep in the red. The pipe above it hisses. A brass valve at its side is the only thing between
the needle and the top of the scale. The whole case ticks like something counting to a number it
does not like.

**gauge (item-boiler-gauge)**
Aliases: gauge, pressure gauge, boiler gauge, needle

**Description**

**Variant**
When:

- flag `boiler-cooled` set

A brass pressure gauge screwed into the boiler's shoulder, its glass clouded and its needle has come
down out of the red and rests there. The pipe above mutters. The brass valve at the boiler's side
has been turned.

**Default**

A brass pressure gauge screwed into the boiler's shoulder, its glass clouded and its needle hard
against the red. The needle does not hold still. It climbs a hair, drops back, and climbs again, and
the pipe above answers each climb with a hiss. The brass valve at the boiler's side is the only
thing between the needle and the top of the scale.

**Refusal**

The gauge is screwed into the boiler's shoulder. It stays where the pressure can reach it.

**Use text (success)**

**Variant**
When:

- flag `boiler-cooled` set

You tap the glass. The needle stays down out of the red, and the pipe mutters. The brass valve below
it has been turned.

**Default**

You tap the glass. The needle climbs, drops back, and climbs again, and the pipe answers with a
hiss. Below it, the brass valve waits with its wheel green and its socket empty.

**row note (item-row-note)**
Aliases: row note, housekeeper's note

**Description**

A note in a firm, upright hand, pinned beside the tray. It sets out one row at a time:

| A   | B   | NOT B | A . NOT B |
| --- | --- | ----- | --------- |
| 0   | 0   | 1     | 0         |
| 0   | 1   | 0     | 0         |
| 1   | 0   | 1     | 1         |
| 1   | 1   | 0     | 0         |

The ringed row is the third, where A is 1 and B is 0. It is the only row that makes the expression
true, and the note says so in one line: the row that opens the pantry is the row where A speaks and
B keeps his tongue. The figures are ruled rather than scrawled, and the ringed row is pressed harder
than the rest.

**Actors**

**NOT, the porter (npc-not-operator)**
Aliases: not gate, not operator, inverter, negation, porter, not
Initial state: actorstate-not-before

**ActorStates**

**NOT stands in front of the door with his arms folded and his chin down. "No," he says, before you have asked. The sign hangs above the door, and he does not look at it. "Not today." The bolt behind him is the size of your arm, and he agrees with the bolt. (actorstate-not-before)**
NOT stands in front of the door with his arms folded and his chin down. "No," he says, before you
have asked. The sign hangs above the door, and he does not look at it. "Not today." The bolt behind
him is the size of your arm, and he agrees with the bolt.

**Exit state**

- message:
  The key bites and the wheel turns. Somewhere above, a pipe's hiss sinks to a mutter.
- sets flag `boiler-cooled`

#### Hear NOT on the wrong sign over the bolted door. (step-not-clue)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Hear NOT on the wrong sign over the bolted door.

**Entry state**

- produced by step-not-boiler (item-valve-key): flag `boiler-cooled` set
- in room The Back Stairs (room-back-stairs) (no effectively earlier producer)
- NOT, the porter (npc-not-operator) in state actorstate-not-before (no effectively earlier producer)

**Actions**

- USE sign (item-sign) in The Back Stairs (room-back-stairs): sets flag `not-sign-turned`

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. The pipe above the turn mutters, and the boiler (item-boiler) ticks
there as it cools, its gauge (item-boiler-gauge) needle has come down out of the red. The brass
valve (item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs
above a door (item-back-door) that is bolted fast, with the negation sigil case
(item-sigil-case-not) screwed fast beside it, and it reads OPEN in large, cheerful letters.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight stands steady.

**Room description after USE sign: The Back Stairs**

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. The pipe above the turn mutters, and the boiler (item-boiler) ticks
there as it cools, its gauge (item-boiler-gauge) needle has come down out of the red. The brass
valve (item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs
above a door (item-back-door) that is bolted fast, with the negation sigil case
(item-sigil-case-not) screwed fast beside it, and the sign shows CLOSED in large, cheerful letters,
its face toward the landing.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight stands steady.

**Items**

**sign (item-sign)**
Aliases: door sign, open sign

**Description**

A wooden sign hung above the bolted door, painted in cheerful capitals on both faces: OPEN on one,
CLOSED on the other. The bolt below it is the size of your arm. The paint is fresh, and the bolt is
older than the sign by a century.

**Use text (success)**

The face toward you reads CLOSED, in the same cheerful letters, and the bolt below it has not moved.
The sign is optimistic. The bolt is not.

**Targeted uses**

- Use in The Back Stairs (room-back-stairs): sets flag `not-sign-turned`
  **door (item-back-door)**
  Aliases: door, bolted door, back door
  Item: fixture: door

**Description**

A heavy door at the top of the stairs, banded with iron and bolted fast. The bolt is as thick as
your arm and sits in a keeper worn bright. A small brass plate at the latch reads CLOSED, and the
plate is older than the cheerful sign above it. The door does not answer to its handle.

**Refusal**

The door stays in its frame. The bolt is the only part of it that moves, and it is not moving for
you.

**Use text (success)**

**Variant**
When:

- flag `not-sign-turned` set

You set your hand to the bolt. It does not shift. Above you the sign hangs on its hook showing its
CLOSED face, and the door stays exactly as closed as it was.

**Default**

You set your hand to the bolt. It does not shift. Above you the sign swings on its hook, still
reading OPEN, and the door stays exactly as closed as it was.

**Actors**

**NOT, the porter (npc-not-operator)**
Aliases: not gate, not operator, inverter, negation, porter, not
Initial state: actorstate-not-before

**ActorStates**

**NOT stands in front of the door with his arms folded and his chin down. "No," he says, before you have asked. The sign hangs above the door, and he does not look at it. "Not today." The bolt behind him is the size of your arm, and he agrees with the bolt. (actorstate-not-before)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

**Topics**

**(Why is the sign wrong?) (topic-not-trial-clue)**

**Action** (Why is the sign wrong?)

Active when: all(in room The Back Stairs (room-back-stairs), not(NOT, the porter (npc-not-operator) knows topic (Why is the sign wrong?) (topic-not-trial-clue)), not(flag `study-settled` set))

**Reply**

Sign says OPEN. Door says no. One of them is a claim and the other is the truth, and I am the one in
between.

NOT takes one input and gives the opposite. The notation is a bar over the letter, so NOT A is
written as A with a line on top.

| A   | NOT A |
| --- | ----- |
| 0   | 1     |
| 1   | 0     |

0 becomes 1. 1 becomes 0. That is the whole table. Some tables print it beside a second column and
make it look like four answers. It is two. One bit in, one bit out: that is one 0 or 1, flipped. I
have said it once. I am not saying it again.

**(What is the matter with the door?) (topic-not-default)**

**Action** (What is the matter with the door?)

Active when: in room The Back Stairs (room-back-stairs)

**Reply variant 1 of 3 · rotating**

You want something. I can tell, because you are still standing there. I have nothing to give you and
the door is not open, and those are two separate refusals in case you were counting. When the rows
are tested, show me the mark I gave you. I shall want to see it before I set the harder questions.

**Reply variant 2 of 3 · rotating**

The others are downstairs or upstairs or arguing. I am here. The sign says OPEN and the bolt says
what it says, and I have chosen a side. Give me something I can refuse.

**Reply variant 3 of 3 · rotating**

No. Whatever it was. Not today. Say it properly and I might say no in more detail.

**Exit state**

- sets flag `not-sign-turned`

#### Turn the sign to CLOSED. (step-not-sign)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Turn the sign to CLOSED.

**Entry state**

- produced by step-not-boiler (item-valve-key): flag `boiler-cooled` set
- produced by step-not-clue (item-sign): flag `not-sign-turned` set

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. The pipe above the turn mutters, and the boiler (item-boiler) ticks
there as it cools, its gauge (item-boiler-gauge) needle has come down out of the red. The brass
valve (item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs
above a door (item-back-door) that is bolted fast, with the negation sigil case
(item-sigil-case-not) screwed fast beside it, and the sign shows CLOSED in large, cheerful letters,
its face toward the landing.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight stands steady.

**Items**

**sign (item-sign)**
_Full text under [step-not-clue](#hear-not-on-the-wrong-sign-over-the-bolted-door-step-not-clue)._

**Hints**

**hint-not-trial**
Targets: Logical operators (logical-operators), puzzle-not-trial, The Back Stairs (room-back-stairs)
Level 1: The goal is one plain claim for NOT to weigh. He is the porter, and refusing is his whole
employment. The sign above the door is a claim. The bolt below it is the truth. He will be much
happier once you have noticed which is which, though he will not say so.
Unlock: counter `turns-since:puzzle-not-trial` at least 4
Level 2: NOT takes one claim and flips it. 0 becomes 1, and 1 becomes 0, and he will stand there
until you have said one of them out loud. The door is the truth here, so turn the sign until it
shows what the door is. Then talk to him and choose the line from his list of options that says the
same. Keep it to one plain claim. He does not want an argument. He wants something to refuse.
Unlock: counter `hints-shown:hint-not-trial` at least 1
Cooldown: 2 turns

#### Tell NOT the door is closed. (step-not-door)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Tell NOT the door is closed.

**Entry state**

- produced by step-not-clue (item-sign): flag `not-sign-turned` set
- produced by step-not-clue (topic-not-trial-clue): NOT, the porter (npc-not-operator) knows topic (Why is the sign wrong?) (topic-not-trial-clue)
- produced by step-not-boiler (item-valve-key): flag `boiler-cooled` set
- in room The Back Stairs (room-back-stairs) (no effectively earlier producer)

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. The pipe above the turn mutters, and the boiler (item-boiler) ticks
there as it cools, its gauge (item-boiler-gauge) needle has come down out of the red. The brass
valve (item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs
above a door (item-back-door) that is bolted fast, with the negation sigil case
(item-sigil-case-not) screwed fast beside it, and the sign shows CLOSED in large, cheerful letters,
its face toward the landing.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight stands steady.

**Items**

**negation sigil case (item-sigil-case-not)**
Aliases: negation sigil case, not sigil case
Item: fixture: container · locked

**Description**

**Variant**
When:

- flag `open:item-sigil-case-not` set
- holding negation sigil (item-sigil-negation)

A glass-fronted case beside the bolted door, its brass frame screwed fast to the brick. The case
stands open now, its glass front swung wide on its hinge, and its velvet pad is empty. The negation
sigil has been taken from it.

**Variant**
When:

- flag `open:item-sigil-case-not` set

A glass-fronted case beside the bolted door, its brass frame screwed fast to the brick. The case is
unlocked and stands open, its glass front swung wide on its hinge. Inside, the velvet pad shows
behind the swung glass.

**Default**

A glass-fronted case beside the bolted door, its brass frame screwed fast to the brick. Inside it, a
negation sigil rests on a velvet pad, shut behind glass that will not budge. NOT keeps this case
shut until the sign is turned and one plain claim is made about the door.

**Refusal**

The case is screwed fast beside the bolted door, and its glass will not budge. No. Sign first. Then
one plain claim about the door. The case will not open for less.

**Actors**

**NOT, the porter (npc-not-operator)**
Aliases: not gate, not operator, inverter, negation, porter, not
Initial state: actorstate-not-before

**Topics**

**(The door is closed.) (topic-not-door-closed)**

**Action** (The door is closed.)

Active when: all(in room The Back Stairs (room-back-stairs), NOT, the porter (npc-not-operator) knows topic (Why is the sign wrong?) (topic-not-trial-clue), not(flag `not-door-asked` set), not(flag `study-settled` set))

**Reply**

The door is closed. Say it. "The door is closed." There. Now I have something to refuse, and we can
get somewhere. I am not opening it. I am agreeing with you that it is shut, which is the closest I
come to a welcome. Do not expect a second one.

**Puzzles**

**puzzle-not-trial**
Requirements: flag `not-sign-turned` set; flag `not-door-asked` set
On solve: sets flag `unlocked:item-sigil-case-not`; sets flag `open:item-sigil-case-not`; sets flag `not-recruited`; sets NOT, the porter (npc-not-operator) to state actorstate-not-recruited; message:
The sign turns to CLOSED, and the bolt stays shot. NOT watches it agree with what was said, with the expression of a man whose objection has been upheld. "It was closed," he says. "I said so. The door agrees now." He unlocks the negation sigil case beside the bolted door. The case is unlocked and open, and the bar mark sits on its pad, a denial shaped like a gift left for you. One claim, one flip, and a true claim leaves the door shut.
Topic: Logical operators (logical-operators)
Score: 1

**Exit state**

- sets flag `unlocked:item-sigil-case-not`
- sets flag `open:item-sigil-case-not`
- sets flag `not-recruited`
- sets NOT, the porter (npc-not-operator) to state actorstate-not-recruited
- message:
  The sign turns to CLOSED, and the bolt stays shot. NOT watches it agree with what was said, with the expression of a man whose objection has been upheld. "It was closed," he says. "I said so. The door agrees now." He unlocks the negation sigil case beside the bolted door. The case is unlocked and open, and the bar mark sits on its pad, a denial shaped like a gift left for you. One claim, one flip, and a true claim leaves the door shut.

#### Sigil in hand from the trial, pass NOT's quiz, then say bye. (step-not-quiz)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Sigil in hand from the trial, pass NOT's quiz, then say bye.

**Entry state**

- produced by step-not-clue (topic-not-trial-clue): NOT, the porter (npc-not-operator) knows topic (Why is the sign wrong?) (topic-not-trial-clue)
- produced by step-not-door (topic-not-door-closed): flag `not-door-asked` set
- produced by step-not-door (puzzle-not-trial): solved puzzle-not-trial
- produced by step-not-door (puzzle-not-trial): flag `not-recruited` set
- produced by step-not-door (puzzle-not-trial): NOT, the porter (npc-not-operator) in state actorstate-not-recruited
- produced by step-not-boiler (item-valve-key): flag `boiler-cooled` set
- produced by step-not-clue (item-sign): flag `not-sign-turned` set
- in room The Back Stairs (room-back-stairs) (no effectively earlier producer)
- holding negation sigil (item-sigil-negation) (no effectively earlier producer)
- NOT, the porter (npc-not-operator) in state actorstate-not-before (no effectively earlier producer)

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. The pipe above the turn mutters, and the boiler (item-boiler) ticks
there as it cools, its gauge (item-boiler-gauge) needle has come down out of the red. The brass
valve (item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs
above a door (item-back-door) that is bolted fast, with the negation sigil case
(item-sigil-case-not) screwed fast beside it, and the sign shows CLOSED in large, cheerful letters,
its face toward the landing.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight stands steady.

**Items**

**negation sigil (item-sigil-negation)**
Aliases: negation sigil, inverter sigil
Item: portable

**Description**

A small brass token stamped with a bar. It is the mark NOT signs with, and it sits cool in the palm.
The bar is a single clean stroke.

**Targeted uses**

- Use on notation press (item-notation-press) in The Notation Cabinet (room-notation-cabinet): message:
  The press takes the negation sigil and stamps a bar over the ledger's last mark.; sets flag `notation-negation-stamped`

**Actors**

**NOT, the porter (npc-not-operator)**
Aliases: not gate, not operator, inverter, negation, porter, not
Initial state: actorstate-not-before

**ActorStates**

**NOT stands in front of the door with his arms folded and his chin down. "No," he says, before you have asked. The sign hangs above the door, and he does not look at it. "Not today." The bolt behind him is the size of your arm, and he agrees with the bolt. (actorstate-not-before)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._
**NOT turns the negation mark over in his fingers. "It is one mark," he says. "It means the opposite of whatever you put in. That is the only thing in this house that has ever made sense to me." He holds it up between two fingers. "One in. One out. Not two. Never two." (actorstate-not-recruited)**
NOT turns the negation mark over in his fingers. "It is one mark," he says. "It means the opposite
of whatever you put in. That is the only thing in this house that has ever made sense to me." He
holds it up between two fingers. "One in. One out. Not two. Never two."

**Topics**

**(I know your table. Test me.) (topic-not-quiz)**

**Action** (I know your table. Test me.)

Active when: all(in room The Back Stairs (room-back-stairs), NOT, the porter (npc-not-operator) knows topic (Why is the sign wrong?) (topic-not-trial-clue), flag `not-door-asked` set, solved puzzle-not-trial, flag `not-recruited` set, holding negation sigil (item-sigil-negation), not(passed quiz-not), not(flag `study-settled` set))

**Reply variant 1 of 2 · rotating**

Three questions. Two right. I shall ask them plainly and you shall answer plainly, and one of us
will be disappointed. Probably me. Begin.

**Reply variant 2 of 2 · rotating**

Again. Three questions. I could refuse to ask them, but then you would have no answers and I would
have no argument. Begin. I have sharpened nothing and I am ready.

**(I passed your test. What next?) (topic-not-quiz-done)**

**Action** (I passed your test. What next?)

Active when: all(in room The Back Stairs (room-back-stairs), NOT, the porter (npc-not-operator) knows topic (Why is the sign wrong?) (topic-not-trial-clue), flag `not-door-asked` set, solved puzzle-not-trial, passed quiz-not, not(flag `study-settled` set))

**Reply**

Passed. The bar was already yours, and now the table is too. It means not, and it is the only mark
that does not need a second opinion. Keep it away from the door. I am not opening it twice.

**Quizzes**

**quiz-not**
Actor: NOT, the porter (npc-not-operator)
Topic: Logical operators (logical-operators)
Pass mark: 2
Score: 1
**One input. That is all I take:

| A   | NOT A |
| --- | ----- |
| 1   | ?     |

What is NOT A? No second column. Do not look for one. (q-not-01)**

- correct: 0
- 1
- It stays 1 and nothing happened
  Explanation: 0. NOT flips one bit, so 1 becomes 0. The column completes like this:

| A   | NOT A |
| --- | ----- |
| 1   | 0     |

I am the only operator with one input and one output, and there is no B
column to consult. The tempting 1 leaves the bit alone, and leaving it
alone is the one thing I refuse to do.
**My table has two rows, not four:

| A   | NOT A |
| --- | ----- |
| 0   | 1     |
| 1   | 0     |

What is the rule? Say it plainly. I have no patience for a long answer. (q-not-02)**

- correct: It flips the single bit
- It repeats the single bit
- It needs a B column before it can answer
  Explanation: It flips the single bit.

| A   | NOT A |
| --- | ----- |
| 0   | 1     |
| 1   | 0     |

NOT takes one bit and gives the opposite: 0 becomes 1 and 1 becomes 0.
Some printed tables show me beside an A and B pairing. Each pairing
repeats twice across the four printed rows. The repeats are just the
pairing. Read my column alone and it flips once. The tempting B column is
not mine. I never asked for a second input.
**A note on the door says the lamp is lit. You look up. The lamp is dark. What do I make of the note? One claim. One answer. (q-not-03)**

- The note is true, the lamp is lit
- correct: The note is false, so the lamp is not lit
- The note is both true and false
  Explanation: The note is false, so the lamp is not lit. The note claims 1, but the lamp is 0. I flip
  the claim: 1 becomes 0. The tempting first answer keeps the claim because it is written down, and
  the third gives up on one plain answer. I do not. One claim, one flip.
  On pass: completes topic logical-operators; sets flag `quiz-passed:quiz-not`; sets NOT, the porter (npc-not-operator) to state actorstate-not-recruited; message:
  Recruited. I did not expect it. I never do. 0 becomes 1, 1 becomes 0, and you did not blink.
  On fail: message:
  Refused. The attempt failed. Return to the Back Stairs and ask me again.; changes lives by -1: NOT refuses the attempt and books one life against it.; moves the player to The Main Hall (room-entrance-hall): NOT bolts the door and sends you back to the entrance hall. Not today.; sets NOT, the porter (npc-not-operator) to state actorstate-not-recruited

**Exit state**

- On pass: completes topic logical-operators
- On pass: sets flag `quiz-passed:quiz-not`
- On pass: sets NOT, the porter (npc-not-operator) to state actorstate-not-recruited
- On pass: message:
  Recruited. I did not expect it. I never do. 0 becomes 1, 1 becomes 0, and you did not blink.
- On fail: message:
  Refused. The attempt failed. Return to the Back Stairs and ask me again.
- On fail: changes lives by -1: NOT refuses the attempt and books one life against it.
- On fail: moves the player to The Main Hall (room-entrance-hall): NOT bolts the door and sends you back to the entrance hall. Not today.
- On fail: sets NOT, the porter (npc-not-operator) to state actorstate-not-recruited

### Serve XOR one course and recruit her on exactly one answer. (chain-xor-trial)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Serve XOR one course and recruit her on exactly one answer.

#### Hear why XOR allows only one course, then say bye. (step-xor-clue)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Hear why XOR allows only one course, then say bye.

**Entry state**

- in room The Back Stairs (room-back-stairs) (no effectively earlier producer)
- XOR, the housekeeper (npc-xor-operator) in state actorstate-xor-before (no effectively earlier producer)

**Actions**

- TAKE soup (item-soup) in The Back Stairs (room-back-stairs): sets flag `xor-one-dish`
- TAKE pudding (item-pudding) in The Back Stairs (room-back-stairs): sets flag `xor-one-dish`

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. A pipe hisses above the turn, and the boiler (item-boiler) ticks
there like a held breath, its gauge (item-boiler-gauge) needle well into the red. The brass valve
(item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs above a
door (item-back-door) that is bolted fast, with the negation sigil case (item-sigil-case-not)
screwed fast beside it, and it reads OPEN in large, cheerful letters.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight leans whenever the pipe hisses.

**Items**

**menu card (item-menu-card)**
Aliases: menu card, menu

**Description**

A stiff card propped on the tray, lettered ONE COURSE ONLY in a housekeeper's firm capitals. Beneath
it, smaller: soup or pudding, never both. The corner is turned down, as if the card has been
consulted more than once.
**soup (item-soup)**
Aliases: soup, soup bowl, bowl of soup
Item: portable

**Description**

A bowl of soup on the tray, steaming gently and smelling of leeks. The bowl is warm at the rim and
the spoon is missing.

**Use text (success)**

You steady the bowl. It is hot, and it is one course.

**Use text (blocked)**

The housekeeper's hand is on the tray. One course is already served, and the soup stays where it is.
**pudding (item-pudding)**
Aliases: pudding, pudding plate, plate of pudding
Item: portable

**Description**

A plate of pudding on the tray, dark and cold and smelling of currants. A thin skin has formed on
its top, and the fork beside it is bent.

**Use text (success)**

You steady the plate. It is cold, and it is one course.

**Use text (blocked)**

The housekeeper's hand is on the tray. One course is already served, and the pudding stays where it
is.

**Actors**

**XOR, the housekeeper (npc-xor-operator)**
Aliases: xor gate, exclusive or, xor mark, housekeeper, xor
Initial state: actorstate-xor-before

**ActorStates**

**XOR stands at the top of the back stairs with a tray in one hand and a finger raised. "One," she says, to the boiler, to the door, to you. "One answer. Then we move." The tray is level in her hand. The boiler is two answers and the door is two more, and she has decided not to serve either of them. (actorstate-xor-before)**
XOR stands at the top of the back stairs with a tray in one hand and a finger raised. "One," she
says, to the boiler, to the door, to you. "One answer. Then we move." The tray is level in her hand.
The boiler is two answers and the door is two more, and she has decided not to serve either of them.

**Topics**

**(Why may I have only one course?) (topic-xor-trial-clue)**

**Action** (Why may I have only one course?)

Active when: all(in room The Back Stairs (room-back-stairs), not(XOR, the housekeeper (npc-xor-operator) knows topic (Why may I have only one course?) (topic-xor-trial-clue)), not(flag `study-settled` set))

**Reply**

One course. You will hear people say soup or pudding, and they think they have been generous. They
have not. XOR is the ringed plus, and it means exactly one.

| A   | B   | A ⊕ B |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 0   | 1   | 1     |
| 1   | 0   | 1     |
| 1   | 1   | 0     |

A is the soup and B is the pudding. The ringed plus between them is the notation for XOR, so A ⊕ B
is A XOR B written shorter. Take one and you have 1. Take both and you have 0, because two answers
are a muddle, and a muddle is worse than nothing. Take neither and you have 0, which is at least
tidy, but it is not dinner. Two 1s make 0. That is the whole of my character, and I shall not
apologise for it.

**(Nothing is chosen yet.) (topic-xor-no-dish)**

**Action** (Nothing is chosen yet.)

Active when: all(in room The Back Stairs (room-back-stairs), XOR, the housekeeper (npc-xor-operator) knows topic (Why may I have only one course?) (topic-xor-trial-clue), not(flag `xor-one-dish` set), not(flag `study-settled` set))

**Reply**

Nothing is chosen yet. The tray still offers two, and that is not a choice, that is a pause with a
tray under it. Take the soup or take the pudding, one of them, and then we shall have something to
write down. One, or the other. I shall not say it a third time. I shall write it on the rota.

**(What needs doing up here?) (topic-xor-default)**

**Action** (What needs doing up here?)

Active when: in room The Back Stairs (room-back-stairs)

**Reply variant 1 of 3 · rotating**

One question. Good. I shall answer it once. Up here there is a boiler, a door, a tray and a rota,
and every one of them wants a single answer. If you want more than that, take them one at a time.

**Reply variant 2 of 3 · rotating**

I have been reducing answers all day and I have a pile of halves by the door. Give me something with
a single answer and we shall both be happier. Give me two and I shall choose for you, and you will
not like which.

**Reply variant 3 of 3 · rotating**

The sign says OPEN and the door says otherwise, which is two answers to one question. NOT is fond of
that. I am not. Pick one of them and I shall tell you which is true. I shall tell you once.

**Exit state**

- sets flag `xor-one-dish`
- sets flag `xor-one-dish`

#### Take one dish from the tray. (step-xor-dish)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Take one dish from the tray.

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. A pipe hisses above the turn, and the boiler (item-boiler) ticks
there like a held breath, its gauge (item-boiler-gauge) needle well into the red. The brass valve
(item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs above a
door (item-back-door) that is bolted fast, with the negation sigil case (item-sigil-case-not)
screwed fast beside it, and it reads OPEN in large, cheerful letters.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight leans whenever the pipe hisses.

**Items**

**soup (item-soup)**
_Full text under [step-xor-clue](#hear-why-xor-allows-only-one-course-then-say-bye-step-xor-clue)._

**Hints**

**hint-xor-trial**
Targets: Logical operators (logical-operators), puzzle-xor-trial, The Back Stairs (room-back-stairs)
Level 1: The goal is one course, served and named. The menu card is XOR's rule in her own capitals,
and she has read it often enough to have opinions about punctuation. The two dishes are only the
argument. She is not asking which is nicer. She is asking how many.
Unlock: counter `turns-since:puzzle-xor-trial` at least 4
Level 2: XOR gives 1 when exactly one input is 1. One dish is a course. Two is a muddle, and a
muddle is worse than nothing, which is a thing she has said more than once. Take one dish, only one.
Then talk to her and choose the one-course line from the list of options she offers. She will serve
what you name and set the other back without being asked. Do not offer her both to be kind.
Unlock: counter `hints-shown:hint-xor-trial` at least 1
Cooldown: 2 turns

#### Say the one course to XOR. (step-xor-choice)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Say the one course to XOR.

**Entry state**

- produced by step-xor-clue (item-soup): flag `xor-one-dish` set
- produced by step-xor-clue (topic-xor-trial-clue): XOR, the housekeeper (npc-xor-operator) knows topic (Why may I have only one course?) (topic-xor-trial-clue)
- in room The Back Stairs (room-back-stairs) (no effectively earlier producer)

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. A pipe hisses above the turn, and the boiler (item-boiler) ticks
there like a held breath, its gauge (item-boiler-gauge) needle well into the red. The brass valve
(item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs above a
door (item-back-door) that is bolted fast, with the negation sigil case (item-sigil-case-not)
screwed fast beside it, and it reads OPEN in large, cheerful letters.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight leans whenever the pipe hisses.

**Items**

**xor sigil case (item-sigil-case-xor)**
Aliases: xor sigil case, exclusive or sigil case
Item: fixture: container · locked

**Description**

**Variant**
When:

- flag `open:item-sigil-case-xor` set
- holding xor sigil (item-sigil-xor)

A glass-fronted case beside the tray, its brass frame screwed fast to the wall. The case stands open
now, its glass front swung wide on its hinge, and its velvet pad is empty. The xor sigil has been
taken from it.

**Variant**
When:

- flag `open:item-sigil-case-xor` set

A glass-fronted case beside the tray, its brass frame screwed fast to the wall. The case is unlocked
and stands open, its glass front swung wide on its hinge. Inside, the velvet pad shows behind the
swung glass.

**Default**

A glass-fronted case beside the tray, its brass frame screwed fast to the wall. Inside it, an xor
sigil rests on a velvet pad, shut behind glass that will not budge. XOR keeps this case shut until
exactly one course is taken and named once.

**Refusal**

The case is screwed fast beside the tray, and its glass will not budge. One course first. Then say
which one, once. Then the case may open.

**Actors**

**XOR, the housekeeper (npc-xor-operator)**
Aliases: xor gate, exclusive or, xor mark, housekeeper, xor
Initial state: actorstate-xor-before

**Topics**

**(I have taken one dish. May I say it?) (topic-xor-one-course)**

**Action** (I have taken one dish. May I say it?)

Active when: all(in room The Back Stairs (room-back-stairs), XOR, the housekeeper (npc-xor-operator) knows topic (Why may I have only one course?) (topic-xor-trial-clue), flag `xor-one-dish` set, not(flag `xor-choice-said` set), not(flag `study-settled` set))

**Reply**

You have taken one. Good. Now say it once, so the house hears it and stops offering you the other.
One course. That is all. I shall serve it and the tray will be a solved thing. I like a solved
thing. It has the decency to stop moving.

**Puzzles**

**puzzle-xor-trial**
Requirements: flag `xor-one-dish` set; flag `xor-choice-said` set
On solve: sets flag `unlocked:item-sigil-case-xor`; sets flag `open:item-sigil-case-xor`; sets flag `xor-recruited`; sets XOR, the housekeeper (npc-xor-operator) to state actorstate-xor-recruited; message:
One dish, one word, one plate. XOR sets the second dish back on the tray with the finality of a full stop and serves the first. The ringed plus is exactly as heavy as one course, and she unlocks its case beside the tray with both hands, which is one pair. The case clicks unlocked and swings open, leaving the ringed plus on its pad for your hand. "One," she says. "You said it once. That is the whole of the service."
Topic: Logical operators (logical-operators)
Score: 1

**Exit state**

- sets flag `unlocked:item-sigil-case-xor`
- sets flag `open:item-sigil-case-xor`
- sets flag `xor-recruited`
- sets XOR, the housekeeper (npc-xor-operator) to state actorstate-xor-recruited
- message:
  One dish, one word, one plate. XOR sets the second dish back on the tray with the finality of a full stop and serves the first. The ringed plus is exactly as heavy as one course, and she unlocks its case beside the tray with both hands, which is one pair. The case clicks unlocked and swings open, leaving the ringed plus on its pad for your hand. "One," she says. "You said it once. That is the whole of the service."

#### Sigil in hand from the trial, pass XOR's quiz, then say bye. (step-xor-quiz)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Sigil in hand from the trial, pass XOR's quiz, then say bye.

**Entry state**

- produced by step-xor-clue (topic-xor-trial-clue): XOR, the housekeeper (npc-xor-operator) knows topic (Why may I have only one course?) (topic-xor-trial-clue)
- produced by step-xor-clue (item-soup): flag `xor-one-dish` set
- produced by step-xor-choice (topic-xor-one-course): flag `xor-choice-said` set
- produced by step-xor-choice (puzzle-xor-trial): solved puzzle-xor-trial
- produced by step-xor-choice (puzzle-xor-trial): flag `xor-recruited` set
- produced by step-xor-choice (puzzle-xor-trial): XOR, the housekeeper (npc-xor-operator) in state actorstate-xor-recruited
- in room The Back Stairs (room-back-stairs) (no effectively earlier producer)
- holding xor sigil (item-sigil-xor) (no effectively earlier producer)
- XOR, the housekeeper (npc-xor-operator) in state actorstate-xor-before (no effectively earlier producer)

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. A pipe hisses above the turn, and the boiler (item-boiler) ticks
there like a held breath, its gauge (item-boiler-gauge) needle well into the red. The brass valve
(item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs above a
door (item-back-door) that is bolted fast, with the negation sigil case (item-sigil-case-not)
screwed fast beside it, and it reads OPEN in large, cheerful letters.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight leans whenever the pipe hisses.

**Items**

**xor sigil (item-sigil-xor)**
Aliases: xor sigil, exclusive or sigil
Item: portable

**Description**

A small brass token stamped with a ringed plus. It is the mark XOR signs with, and it sits exactly
in the middle of the palm. The ring is perfectly round.

**Targeted uses**

- Use on notation press (item-notation-press) in The Notation Cabinet (room-notation-cabinet): message:
  The press takes the XOR sigil and stamps a ringed plus into the ledger's last line.; sets flag `notation-xor-stamped`

**Actors**

**XOR, the housekeeper (npc-xor-operator)**
Aliases: xor gate, exclusive or, xor mark, housekeeper, xor
Initial state: actorstate-xor-before

**ActorStates**

**XOR stands at the top of the back stairs with a tray in one hand and a finger raised. "One," she says, to the boiler, to the door, to you. "One answer. Then we move." The tray is level in her hand. The boiler is two answers and the door is two more, and she has decided not to serve either of them. (actorstate-xor-before)**
_Full text under [step-xor-clue](#hear-why-xor-allows-only-one-course-then-say-bye-step-xor-clue)._
**XOR has the ringed plus and one plate, and she sets the plate down with both hands, which is the only way she does anything. "One course," she says. "Served. The rest of the tray is a rumour, and I do not serve rumours." She straightens the plate by a hair, checks it, and straightens it by the same hair again. (actorstate-xor-recruited)**
XOR has the ringed plus and one plate, and she sets the plate down with both hands, which is the
only way she does anything. "One course," she says. "Served. The rest of the tray is a rumour, and I
do not serve rumours." She straightens the plate by a hair, checks it, and straightens it by the
same hair again.

**Topics**

**(I know your table. Test me.) (topic-xor-quiz)**

**Action** (I know your table. Test me.)

Active when: all(in room The Back Stairs (room-back-stairs), XOR, the housekeeper (npc-xor-operator) knows topic (Why may I have only one course?) (topic-xor-trial-clue), flag `xor-one-dish` set, flag `xor-choice-said` set, solved puzzle-xor-trial, flag `xor-recruited` set, holding xor sigil (item-sigil-xor), not(passed quiz-xor), not(flag `study-settled` set))

**Reply variant 1 of 2 · rotating**

You have the mark and the table. Three questions. Two right. I shall not ask you for both of
anything. One row at a time, and say what you mean the first time.

**Reply variant 2 of 2 · rotating**

Again. One table, one mark, one answer at a time. I shall ask. You shall answer once. If you answer
twice I shall keep the first one and you will have wasted the second.

**(I passed your test. What next?) (topic-xor-quiz-done)**

**Action** (I passed your test. What next?)

Active when: all(in room The Back Stairs (room-back-stairs), XOR, the housekeeper (npc-xor-operator) knows topic (Why may I have only one course?) (topic-xor-trial-clue), flag `xor-one-dish` set, flag `xor-choice-said` set, solved puzzle-xor-trial, passed quiz-xor, not(flag `study-settled` set))

**Reply**

Passed. One table, one mark, one answer. The mark was already yours. The answer is too. It will keep
you to one of everything, which is a kindness once you are used to it. I am told it is a kindness. I
have never needed to be told.

**Quizzes**

**quiz-xor**
Actor: XOR, the housekeeper (npc-xor-operator)
Topic: Logical operators (logical-operators)
Pass mark: 2
Score: 1
**Both inputs are 1:

| A   | B   | A XOR B |
| --- | --- | ------- |
| 1   | 1   | ?       |

I want exactly one, and I count to one aloud. What does A XOR B give? (q-xor-01)**

- correct: 0
- 1
- Both, one from each
  Explanation: 0. XOR gives 1 only when exactly one input is 1. The row completes like
  this:

| A   | B   | A XOR B |
| --- | --- | ------- |
| 1   | 1   | 0       |

Two 1s is one too many, so the answer is 0. 1 ⊕ 1 = 0. The tempting 1 is
OR's answer, and OR is welcome to it. I want one, not both.
**A is 0 and B is 1:

| A   | B   | A ⊕ B |
| --- | --- | ----- |
| 0   | 1   | ?     |

In notation, A ⊕ B. Read the mark, then answer. What is the output? (q-xor-02)**

- 0
- correct: 1
- It depends which is written first
  Explanation: 1. ⊕ is XOR. The row completes like this:

| A   | B   | A ⊕ B |
| --- | --- | ----- |
| 0   | 1   | 1     |

Exactly one input is 1, so the output is 1. 0 ⊕ 1 = 1. The tempting 0
assumes a 0 input forces a 0 output, as it does for AND. I am not AND.
And the order does not matter: 0 ⊕ 1 and 1 ⊕ 0 both give 1.
**Row 1 1:

| A   | B   | A OR B | A XOR B |
| --- | --- | ------ | ------- |
| 1   | 1   | 1      | ?       |

OR would say 1 here. She says 1 to most things. What do I say, and why? (q-xor-03)**

- 1, the same as OR
- correct: 0, because one too many is not one
- 0, because neither input is 1
  Explanation: 0, because one too many is not one. The row completes like this:

| A   | B   | A OR B | A XOR B |
| --- | --- | ------ | ------- |
| 1   | 1   | 1      | 0       |

On row 1 1, OR gives 1 and I give 0. This is the single row where we
differ. I want exactly one, and both is a muddle: 1 ⊕ 1 = 0 while
1 + 1 = 1. The tempting 1 follows OR, and the third answer forgets that
both inputs are 1.
On pass: completes topic logical-operators; sets flag `quiz-passed:quiz-xor`; sets XOR, the housekeeper (npc-xor-operator) to state actorstate-xor-recruited; message:
One answer. Correct. I am recruited, and I shall serve it once. One course, no muddle.
On fail: message:
Failed. Exactly one answer was wanted, and that attempt gave a muddle. Return to the Back Stairs and ask me again.; changes lives by -1: XOR counts the miss once and takes one life for it.; moves the player to The Main Hall (room-entrance-hall): XOR takes you back to the entrance hall. One route, and this was not it.; sets XOR, the housekeeper (npc-xor-operator) to state actorstate-xor-recruited

**Exit state**

- On pass: completes topic logical-operators
- On pass: sets flag `quiz-passed:quiz-xor`
- On pass: sets XOR, the housekeeper (npc-xor-operator) to state actorstate-xor-recruited
- On pass: message:
  One answer. Correct. I am recruited, and I shall serve it once. One course, no muddle.
- On fail: message:
  Failed. Exactly one answer was wanted, and that attempt gave a muddle. Return to the Back Stairs and ask me again.
- On fail: changes lives by -1: XOR counts the miss once and takes one life for it.
- On fail: moves the player to The Main Hall (room-entrance-hall): XOR takes you back to the entrance hall. One route, and this was not it.
- On fail: sets XOR, the housekeeper (npc-xor-operator) to state actorstate-xor-recruited

## Hang the XOR and NOT portraits in their frames. (step-hang-upstairs-portraits)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Hang the XOR and NOT portraits in their frames.

**Entry state**

- produced by step-not-boiler (item-valve-key): flag `boiler-cooled` set
- produced by step-not-clue (item-sign): flag `not-sign-turned` set

**Actions**

- PUT XOR portrait (item-portrait-xor) INTO XOR frame (item-frame-xor) in The Back Stairs (room-back-stairs): sets flag `portrait-xor-hung`
- PUT NOT portrait (item-portrait-not) INTO NOT frame (item-frame-not) in The Back Stairs (room-back-stairs): sets flag `portrait-not-hung`

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. The pipe above the turn mutters, and the boiler (item-boiler) ticks
there as it cools, its gauge (item-boiler-gauge) needle has come down out of the red. The brass
valve (item-brass-valve) waits at its side, the wheel green with age. The sign (item-sign) hangs
above a door (item-back-door) that is bolted fast, with the negation sigil case
(item-sigil-case-not) screwed fast beside it, and the sign shows CLOSED in large, cheerful letters,
its face toward the landing.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) lean against the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, the output columns pencilled on their backs. The way back east runs
to the upper landing, and the service stair runs down to the servants' hall. Brick walls press close
on either side, and the gaslight stands steady.

**Items**

**XOR portrait (item-portrait-xor)**
Aliases: xor portrait, portrait of xor
Item: portable

**Description**

A small oil portrait of a sharp woman holding one plate and no second one. On the back, a column is
pencilled: 0, 1, 1, 0. Her expression is decided.

**Use text (success)**

The XOR portrait is a sharp woman holding one plate and no second one, decided as a verdict. She
needs the XOR frame before her column can be read against a label, so put her into it.

**Interaction text (success)**

The XOR portrait settles into its frame. The column on its back lines up with the frame's brass
label, and both read the same.
**XOR frame (item-frame-xor)**
Aliases: xor frame

**Description**

**Variant**
When:

- flag `portrait-xor-hung` set

A gilt frame with a brass label at its foot reading XOR, the label ruled for a column of figures.
The XOR portrait now hangs in it, its pencilled column lined up with the brass label. A little dust
gathers along the oval's inner curve.

**Default**

A gilt frame with a brass label at its foot reading XOR, the label ruled for a column of figures.
The hook inside is shaped for a small portrait. A little dust gathers along the oval's inner curve.

**Targeted puts**

- Put XOR portrait (item-portrait-xor) into XOR frame (item-frame-xor) in The Back Stairs (room-back-stairs): sets flag `portrait-xor-hung`
  **NOT portrait (item-portrait-not)**
  Aliases: not portrait, portrait of not
  Item: portable

**Description**

A small oil portrait of a thin man with his back half turned and one eyebrow raised. On the back, a
column is pencilled: 1, 0. He looks as if he has already refused the frame.

**Use text (success)**

The NOT portrait is a thin man with his back half turned and one eyebrow raised, and he looks as
though he expects to be argued with. His column needs the NOT frame's label, so put him into it.

**Interaction text (success)**

The NOT portrait settles into its frame. The column on its back lines up with the frame's brass
label, and both read the same.
**NOT frame (item-frame-not)**
Aliases: not frame

**Description**

**Variant**
When:

- flag `portrait-not-hung` set

A gilt frame with a brass label at its foot reading NOT, the label ruled for a column of figures.
The NOT portrait now hangs in it, its pencilled column lined up with the brass label. A little dust
gathers along the oval's inner curve.

**Default**

A gilt frame with a brass label at its foot reading NOT, the label ruled for a column of figures.
The hook inside is shaped for a small portrait. A little dust gathers along the oval's inner curve.

**Targeted puts**

- Put NOT portrait (item-portrait-not) into NOT frame (item-frame-not) in The Back Stairs (room-back-stairs): sets flag `portrait-not-hung`

**Exit state**

- sets flag `portrait-xor-hung`
- sets flag `portrait-not-hung`

**Room description after this step: The Back Stairs**

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. A pipe works above the turn, and the boiler (item-boiler) ticks
there, its gauge (item-boiler-gauge) needle moving on its face. The brass valve (item-brass-valve)
waits at its side, the wheel green with age. The sign (item-sign) hangs above a door
(item-back-door) that is bolted fast, with the negation sigil case (item-sigil-case-not) screwed
fast beside it.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) now hang in the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, their output columns lined up with the frames' brass labels. The
way back east runs to the upper landing, and the service stair runs down to the servants' hall.
Brick walls press close on either side.

## Cross the upper landing and go down to the servants' hall. (step-cross-landing)

Room: The Upper Landing (room-upper-landing) · Narrative point: midpoint · Outline: Cross the upper landing and go down to the servants' hall.

**Rooms**

**The Upper Landing (room-upper-landing)**
You climb the landing stair into a gaslit landing between the Main Hall below and the service stair
door to the west. The rail is warm under your hand and the carpet is worn thin where feet turn. Coal
smoke and soup rise from below, the pendulum from the hall beats through the wall a beat too often,
and now and then a service stair creaks beyond the west door. Beyond the west door the service stair
climbs to a boiler, and its brass valve takes the square valve key.

A tall **window** over the front garden shows the Garden Gate below with its four iron marks, a dot,
a plus, a bar and a ringed plus, worn bright by hands. Beside the window a **dumbwaiter hatch**
stands shut with baskets stacked against it, serving the servants' hall below. The bedroom door
(item-upper-landing-bedroom-door) is bolted beside the hatch, and its bolt has not moved for anyone.
From here you can see the gate you came in by and hear the clock that will not keep time.

Exit down: The Main Hall (room-entrance-hall)
Exit west: The Back Stairs (room-back-stairs)

**Items**

**bedroom door (item-upper-landing-bedroom-door)**
Aliases: bedroom door, professor's bedroom door

**Description**

A heavy bedroom door on the upper landing, banded with iron and bolted fast. A brass plate at the
latch carries no name, only a thick layer of dust, and the bolt sits in a keeper worn bright by
hands that never won. The door has no handle worth the name, and it opens for nobody here.

**Refusal**

The bedroom door stays bolted in its frame. The bolt is thick, the keyhole is empty, and the
professor keeps this door to himself.

**Use text (success)**

You set your hand to the bolt. It does not shift. Dust sits thick on the latch plate, and the door
stays shut exactly as it was.

**Scenery**

**landing window (scenery-upper-landing-window)**
Room: The Upper Landing (room-upper-landing)
Aliases: landing window, window
Through the landing window the front garden lies below in the gaslight. The iron Garden Gate carries
four raised marks, a dot, a plus, a bar and a ringed plus, and from up here they read clear and
still. The gravel path runs from the gate to the house steps. Nothing about the view opens a way
down. It only shows the way you came in.
**dumbwaiter hatch (scenery-upper-landing-dumbwaiter)**
Room: The Upper Landing (room-upper-landing)
Aliases: dumbwaiter hatch, dumbwaiter
A small dumbwaiter hatch stands shut in the landing wall, with baskets stacked against it. It
carries baskets and trays up from the servants' hall below, and the smell of soup comes round its
edges. The hatch stays shut under its baskets. It is for dishes, not for climbing, and nobody rides
in it.

## Hang the AND and OR portraits in their frames. (step-hang-downstairs-portraits)

Room: The Servants' Hall (room-servants-hall) · Narrative point: midpoint · Outline: Hang the AND and OR portraits in their frames.

**Entry state**

- produced by step-hang-upstairs-portraits (item-frame-xor): flag `portrait-xor-hung` set
- produced by step-hang-upstairs-portraits (item-frame-not): flag `portrait-not-hung` set
- produced by step-or-clue (item-left-burner): flag `or-burner-lit` set

**Actions**

- PUT AND portrait (item-portrait-and) INTO AND frame (item-frame-and) in The Servants' Hall (room-servants-hall): sets flag `portrait-and-hung`
- PUT OR portrait (item-portrait-or) INTO OR frame (item-frame-or) in The Servants' Hall (room-servants-hall): sets flag `portrait-or-hung`

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables. The range ticks under a low
blue flame, and the kettle above it has begun to mutter. The bell board (item-bell-board) fills one
wall, a double row of bells above a card in a careful hand: ONE BELL RINGS NOTHING. It belongs to
AND, the under-butler (npc-and-operator), and the range to OR, the cook (npc-or-operator). Beside
the board, the dot sigil case (item-sigil-case-and) stands screwed fast to the wall, a glass front
in its brass frame. Beside the range, the plus sigil case (item-sigil-case-or) stands screwed fast
to the iron, a glass front in its brass frame. The left bell cord (item-left-bell-cord) hangs warm
and worn, and the right bell cord (item-right-bell-cord) beside it hangs neat and still. The left
burner (item-left-burner) and the right burner (item-right-burner) sit under the kettle
(item-kettle) on the range, and a blue flame burns beneath the kettle, its spout turned to an empty
hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) lean against the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, the output columns pencilled on their backs. The north door leads
back to the Main Hall, and the service stair door climbs to the back stairs. The ceiling is low
enough that the hall clock beats through it, and the whole room smells of warm iron and baking that
has not happened yet.

**Items**

**AND portrait (item-portrait-and)**
Aliases: and portrait, portrait of and
Item: portable

**Description**

A small oil portrait of a broad man with two bell cords over one shoulder, his expression hopeful.
On the back, a column is pencilled: 0, 0, 0, 1. The paint is fresh enough to shine.

**Use text (success)**

The AND portrait is a broad man with two bell cords over one shoulder, and he looks hopeful in a way
that needs a frame around it. Without the AND frame, the column on his back has no brass label to
meet, so he must be put into it.

**Interaction text (success)**

The AND portrait settles into its frame. The column on its back lines up with the frame's brass
label, and both read the same.
**AND frame (item-frame-and)**
Aliases: and frame

**Description**

**Variant**
When:

- flag `portrait-and-hung` set

A gilt frame with a brass label at its foot reading AND, the label ruled for a column of figures.
The AND portrait now hangs in it, its pencilled column lined up with the brass label. A little dust
gathers along the oval's inner curve.

**Default**

A gilt frame with a brass label at its foot reading AND, the label ruled for a column of figures.
The hook inside is shaped for a small portrait. A little dust gathers along the oval's inner curve.

**Targeted puts**

- Put AND portrait (item-portrait-and) into AND frame (item-frame-and) in The Servants' Hall (room-servants-hall): sets flag `portrait-and-hung`
  **OR portrait (item-portrait-or)**
  Aliases: or portrait, portrait of or
  Item: portable

**Description**

A small oil portrait of a woman with a tea strainer and an easy smile. On the back, a column is
pencilled: 0, 1, 1, 1. The hook on its back is polished from hanging.

**Use text (success)**

The OR portrait shows a woman with a tea strainer and an easy smile, and she seems content to wait.
She still needs the OR frame, where her column can meet its brass label, so put her into it.

**Interaction text (success)**

The OR portrait settles into its frame. The column on its back lines up with the frame's brass
label, and both read the same.
**OR frame (item-frame-or)**
Aliases: or frame

**Description**

**Variant**
When:

- flag `portrait-or-hung` set

A gilt frame with a brass label at its foot reading OR, the label ruled for a column of figures. The
OR portrait now hangs in it, its pencilled column lined up with the brass label. A little dust
gathers along the oval's inner curve.

**Default**

A gilt frame with a brass label at its foot reading OR, the label ruled for a column of figures. The
hook inside is shaped for a small portrait. A little dust gathers along the oval's inner curve.

**Targeted puts**

- Put OR portrait (item-portrait-or) into OR frame (item-frame-or) in The Servants' Hall (room-servants-hall): sets flag `portrait-or-hung`

**Puzzles**

**puzzle-operator-portraits**
Requirements: flag `portrait-and-hung` set; flag `portrait-or-hung` set; flag `portrait-xor-hung` set; flag `portrait-not-hung` set
Depends on: puzzle-and-trial, puzzle-or-trial
On solve: sets flag `portraits-matched`; message:
Four portraits, four frames, and every column matches the label under it. The house's faces are where the house's faces belong. The chalked AND table, consulted one last time, has nothing to add. Four operators, four columns, and not one portrait arguing with its frame.
Topic: Logical operators (logical-operators)
Score: 1

**Hints**

**hint-operator-portraits**
Targets: Logical operators (logical-operators), puzzle-operator-portraits
Level 1: Four portraits carry columns on their backs, and four frames carry operator labels with
blank columns at their feet. Each column is looking for the frame that can read it. A column is an
operator's whole table written down the back of a face, so the frames are not decoration. They are
the question.
Unlock: counter `turns-since:puzzle-operator-portraits` at least 5
Level 2: The chalked AND table in the study sets the row order. Read it from the top: 0 0, then 0 1,
then 1 0, then 1 1. Every column in the house is read in that same order, so a column of four
figures can be lined up against it and checked row by row. Two figures is NOT's column, and it keeps
the same order with one input. Four figures is everybody else.
Unlock: counter `hints-shown:hint-operator-portraits` at least 1
Level 3: The chalked truth table in the study carries all four columns at full size, AND, OR, XOR
and NOT, and the operators keep a standing word for callers besides. Read a block against the column
on a portrait's back, and the match becomes a comparison rather than a guess. A second opinion is in
the servants' hall or on the stairs, if you want one.
Unlock: counter `hints-shown:hint-operator-portraits` at least 2
Level 4: Put one portrait in its frame, then check the frame's label against the column on its back.
If they agree, go on to the next. If not, take it out and read the column again against the chalked
table. The frames do not mind which one you fill first, and a portrait taken out costs you nothing.
Four agreements and the wall is settled.
Unlock: counter `hints-shown:hint-operator-portraits` at least 3
Cooldown: 3 turns

**Exit state**

- sets flag `portraits-matched`
- message:
  Four portraits, four frames, and every column matches the label under it. The house's faces are where the house's faces belong. The chalked AND table, consulted one last time, has nothing to add. Four operators, four columns, and not one portrait arguing with its frame.
- sets flag `portrait-and-hung`
- sets flag `portrait-or-hung`

**Room description after this step: The Servants' Hall**

You come down into the servants' hall, a low room of scrubbed tables and a range. The bell board
(item-bell-board) fills one wall, a double row of bells above a card in a careful hand: ONE BELL
RINGS NOTHING. It belongs to AND, the under-butler (npc-and-operator), and the range to OR, the cook
(npc-or-operator). Beside the board, the dot sigil case (item-sigil-case-and) stands screwed fast to
the wall, a glass front in its brass frame. Beside the range, the plus sigil case
(item-sigil-case-or) stands screwed fast to the iron, a glass front in its brass frame. The left
bell cord (item-left-bell-cord) hangs warm and worn, and the right bell cord (item-right-bell-cord)
beside it hangs neat and still. The left burner (item-left-burner) and the right burner
(item-right-burner) sit under the kettle (item-kettle) on the range, and the kettle's spout is
turned to an empty hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) now hang in the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, their output columns lined up with the frames' brass labels. The
north door leads back to the Main Hall, and the service stair door climbs to the back stairs. The
ceiling is low enough that the hall clock beats through it, and the whole room smells of iron and
baking that has not happened yet.

## Read the truth table and take the black seal. (step-read-truth-table)

Room: The Study (room-boole-study) · Narrative point: midpoint · Outline: Read the truth table and take the black seal.

**Entry state**

- in room The Study (room-boole-study) (no effectively earlier producer)

**Rooms**

**The Study (room-boole-study)**
The study is lined with ledgers and warmed by a fire too small for the room, and you feel the cold
at its edge. The truth table (item-truth-table) stands in the middle on a chalk-dusted easel, its
slate crowded with figures, and four bell pulls (item-study-bell-pulls) hang beside the door, each
handle stamped with one mark: a dot, a plus, a bar and a ringed plus. The ornament box
(item-ornament-box) keeps the mantelpiece company, and four candles wait on the desk beside the
check dial (item-check-dial): candle 00 (item-candle-00), candle 01 (item-candle-01), candle 10
(item-candle-10) and candle 11 (item-candle-11). The fire gives a small protest and settles, and the
room smells of ink, chalk and cold ash. A waste-paper basket (item-waste-paper-basket) waits by the
desk, heaped with crumpled sheets, the top one smoothed flat again as if its sum had been given a
second chance.

The testimony sheet (item-testimony-sheet) lies squared on the desk, four statements copied beneath
a clerk's careful heading, with the black seal (item-black-seal) set beside it. The spill
(item-spill) and the snuffer (item-snuffer) keep the candles company. The north door is set with a
brass plate, and the plate is drilled with four sockets under the words ADMITTANCE BY MARK. The
phrase "the truth altar" is the professor (npc-boole)'s, and it hangs there, pleased with itself.
The operators' bells stay silent in their rooms below and above, though the wires beside the bell
pulls hum faintly when the clock in the hall beats.

Exit south: The Main Hall (room-entrance-hall)
Exit north: The Notation Cabinet (room-notation-cabinet)
Preconditions: all(holding dot sigil (item-sigil-dot), holding plus sigil (item-sigil-plus), holding negation sigil (item-sigil-negation), holding xor sigil (item-sigil-xor))
Blocked: The north door is shut. Its plate is drilled with four empty sockets, one for each mark, and the lock has no interest in persuasion.

**Items**

**truth table (item-truth-table)**
Aliases: truth table, chalk table, chalked table, truth altar

**Description**

A slate the size of a dining table stands on a chalk-dusted easel, cold to the touch, its surface
ruled into four blocks. Each block holds one operator's table, and each row lists its inputs and the
output they produce. Read a row from the left, inputs first and output last, and take one row at a
time.

AND, written A . B:

| A   | B   | A . B |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 0   | 1   | 0     |
| 1   | 0   | 0     |
| 1   | 1   | 1     |

OR, written A + B:

| A   | B   | A + B |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 0   | 1   | 1     |
| 1   | 0   | 1     |
| 1   | 1   | 1     |

XOR, written A ⊕ B:

| A   | B   | A ⊕ B |
| --- | --- | ----- |
| 0   | 0   | 0     |
| 0   | 1   | 1     |
| 1   | 0   | 1     |
| 1   | 1   | 0     |

NOT, written NOT A:

| A   | NOT A |
| --- | ----- |
| 0   | 1     |
| 1   | 0     |

A table like this is a truth table: every input combination, and the output each one produces. AND
(A . B) gives 1 only when both inputs are 1, like a task that needs both pairs of hands. OR (A + B)
gives 1 when either input is 1, and stays 1 when both are. XOR (A ⊕ B) gives 1 when exactly one
input is 1, and falls to 0 when both are. NOT flips one bit (one 0 or 1 value): 0 becomes 1 and 1
becomes 0. The dot, the plus, the ringed plus and the bar are Boolean notation, the shorthand
Boolean algebra uses for these operations. Boolean algebra is the algebra of two values, true and
false, written 1 and 0. George Boole wrote it in the mid-19th century, and digital circuits later
made it their arithmetic, reading 1 and 0 as on and off. Boolean algebra was used for basic
decision-making in early computers, and it is still used in today's processors and algorithms.

A bracketed line at the foot reads (A . B) + NOT A. Work the bracket first, then the outer operator.
**testimony sheet (item-testimony-sheet)**
Aliases: testimony sheet, testimony, statement sheet

**Description**

A sheet of ruled paper lies on the desk, four statements copied out in a clerk's neat hand under the
heading TESTIMONY, ONE OF FOUR FALSE. A column of Boolean forms is ruled beside them, and the ink is
still dark.

```
1. The rope is warm and the chalk table is warm. A . B
2. The rope is warm or the chalk table is warm. A + B
3. The rope is warm or the chalk table is warm, A ⊕ B
but not both.
4. The chalk table is not warm. NOT B
```

A note in the margin says: a warm bell rope sets A to 1, and a cold chalk table sets B to 0. One
statement is false. Take the black seal to the operators who made these statements, and show it to
the maker of the statement the row refuses. The seal will know the mark even if you do not.
**black seal (item-black-seal)**
Aliases: black seal, wax seal
Item: portable

**Description**

A heavy black wax seal, its face cut with the four marks in a ring: a dot, a plus, a bar and a
ringed plus. It fits the palm like a verdict, and the wax is hard enough to knock with. A short
handle of black wood is set into its back, worn smooth by a thumb that pressed it often.
**bell pulls (item-study-bell-pulls)**
Aliases: bell pulls, bell pull, pulls, north door

**Description**

**Variant**
When:

- holding dot sigil (item-sigil-dot)
- holding plus sigil (item-sigil-plus)
- holding negation sigil (item-sigil-negation)
- holding xor sigil (item-sigil-xor)

Four braided bell pulls hang beside the north door, each handle stamped with one mark: a dot, a
plus, a bar and a ringed plus. The braid is worn smooth at the grips, and the wires above them hum
when the hall clock beats. No bell answers here. The operators keep their own bells, and each of
them would rather be asked than pulled. The brass plate on the north door beside them is drilled
with four sockets under the words ADMITTANCE BY MARK. The way north stands open. You hold all four
marks ready.

**Default**

Four braided bell pulls hang beside the north door, each handle stamped with one mark: a dot, a
plus, a bar and a ringed plus. The braid is worn smooth at the grips, and the wires above them hum
when the hall clock beats. No bell answers here. The operators keep their own bells, and each of
them would rather be asked than pulled. The brass plate on the north door beside them is drilled
with four sockets, one for each of these marks.

**Refusal**

The bell pulls are screwed to the wall, and the bells are not yours to take. Each operator keeps
their own bell, and you will have to ask them in person.

**Use text (success)**

You pull the handle. Somewhere below, a bell shifts on its hook and does not ring. The operators
keep their own bells, and none of them answers to a pull from here. This handle carries one of the
marks named on the plate beside the door.
**ornament box (item-ornament-box)**
Aliases: ornament box, mantelpiece box
Item: fixture: container

**Description**

**Variant**
When:

- holding wooden goose (item-wooden-goose)

A rosewood box on the mantelpiece, its lid inlaid with interlocking rings and its little brass
keyhole empty. It lifts light now, with nothing left inside it to shift. The hinges are worn bright
and the lid sits a hair uneven, as if it has been opened and closed with care for years.

**Default**

A rosewood box on the mantelpiece, its lid inlaid with interlocking rings and its little brass
keyhole empty. Something inside shifts when you lift it, light and wooden. The hinges are worn
bright and the lid sits a hair uneven, as if it has been opened and closed with care for years.

**Refusal**

The ornament box stays on the mantelpiece.
**waste-paper basket (item-waste-paper-basket)**
Aliases: waste-paper basket, waste paper basket, waste basket, paper basket, basket

**Description**

A wicker basket by the desk, heaped with crumpled sheets and the top one smoothed flat again. The
weave is worn at the rim where a hand has rested, and one sheet shows a row of figures crossed out
twice and a third attempt begun beneath.

**Refusal**

The basket stays by the desk. Whatever is in it has been given up on once already, and it is not
yours to carry off.
**wooden goose (item-wooden-goose)**
Aliases: wooden goose, goose, goose figurine
Item: portable

**Description**

A wooden goose carved from pale wood, its neck long, its wings folded tight and its beak chipped
orange. A paper label tied to one foot says NOT a duck, which is exactly the sort of argument that
makes it one.

**Actors**

**the professor (npc-boole)**
Aliases: boole, george boole, professor
Initial state: actorstate-boole-disguise

**Topics**

**(What do you keep in the ornament box?) (topic-boole-ornament-box)**

**Action** (What do you keep in the ornament box?)

Active when: all(in room The Study (room-boole-study), not(the professor (npc-boole) in node node-boole-confession), not(flag `boole-unmasked` set), not(passed quiz-testimony), not(flag `testimony-liar-named` set))

**Reply variant 1 of 3 · rotating**

The ornament box holds certainties, or it holds something that shifts like them. I keep in it the
answers I have stopped needing and the questions I have not, and a keyhole with no key, and a lid
that never quite sits flat. Every house needs one box where the certainties are kept, even when
nobody can say which is which. This one is mine, and I do not open it often.

**Reply variant 2 of 3 · rotating**

The keyhole is empty, and I want you to understand that this is a decision and not a loss. A key
would make it a lock, and a lock would make it a question with one answer, and I have enough of
those. The hinges are worn bright, which tells you the box has been opened with care for years, and
I shall not say by whom. It is a family box, and the family is me, and the rest of them are
downstairs with opinions.

**Reply variant 3 of 3 · rotating**

**Variant**
When:

- holding wooden goose (item-wooden-goose)

Something used to shift inside when you lifted it, light and wooden, and I have decided not to
inquire where it went. Inquiry is my trade, and even a tradesman puts down the tool at dinner.
Whatever it was, it stayed in there longer than I have been performing, and it never once
contradicted me, which is more than I can say for the pendulum. Lift it gently, though I suppose
there is nothing left in it to be shy. It was a shy sort of certainty.

**Default**

Something shifts inside when you lift it, light and wooden, and I have decided not to inquire.
Inquiry is my trade, and even a tradesman puts down the tool at dinner. Whatever it is, it has been
in there longer than I have been performing, and it has never once contradicted me, which is more
than I can say for the pendulum. Lift it gently. It is a shy sort of certainty.

## Show the black seal to AND and name the false statement. (step-testimony-show)

Room: The Servants' Hall (room-servants-hall) · Narrative point: midpoint · Outline: Show the black seal to AND and name the false statement.

**Entry state**

- produced by step-and-bells (puzzle-and-trial): flag `and-recruited` set
- produced by step-hang-downstairs-portraits (item-frame-and): flag `portrait-and-hung` set
- produced by step-hang-downstairs-portraits (item-frame-or): flag `portrait-or-hung` set
- produced by step-or-clue (item-left-burner): flag `or-burner-lit` set
- in room The Servants' Hall (room-servants-hall) (no effectively earlier producer)
- holding black seal (item-black-seal) (no effectively earlier producer)

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables and a range. The bell board
(item-bell-board) fills one wall, a double row of bells above a card in a careful hand: ONE BELL
RINGS NOTHING. It belongs to AND, the under-butler (npc-and-operator), and the range to OR, the cook
(npc-or-operator). Beside the board, the dot sigil case (item-sigil-case-and) stands screwed fast to
the wall, a glass front in its brass frame. Beside the range, the plus sigil case
(item-sigil-case-or) stands screwed fast to the iron, a glass front in its brass frame. The left
bell cord (item-left-bell-cord) hangs warm and worn, and the right bell cord (item-right-bell-cord)
beside it hangs neat and still. The left burner (item-left-burner) and the right burner
(item-right-burner) sit under the kettle (item-kettle) on the range, and the kettle's spout is
turned to an empty hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) now hang in the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, their output columns lined up with the frames' brass labels. The
north door leads back to the Main Hall, and the service stair door climbs to the back stairs. The
ceiling is low enough that the hall clock beats through it, and the whole room smells of iron and
baking that has not happened yet.

**Items**

**black seal (item-black-seal)**
_Full text under [step-read-truth-table](#read-the-truth-table-and-take-the-black-seal-step-read-truth-table)._

**Actors**

**AND, the under-butler (npc-and-operator)**
Aliases: and gate, and operator, conjunction, dot, under-butler, and
Initial state: actorstate-and-before
**OR, the cook (npc-or-operator)**
Aliases: or gate, or operator, disjunction, plus, cook, or
Initial state: actorstate-or-before

**Topics**

**(I have the black seal. Read the testimony with me.) (topic-and-black-seal)**

**Action** (I have the black seal. Read the testimony with me.)

Active when: all(in room The Servants' Hall (room-servants-hall), not(flag `testimony-liar-named` set))

**Reply**

You show me the seal, and I count the marks on it twice, because there are four and I like to be
sure of both pairs. The testimony sheet, is it? Four statements, one of them a lie, and the row
where A speaks and B keeps his tongue. A is 1 and B is 0. The first statement says A . B, and one
and nothing is nothing. So the first statement is false, and it was mine. There. Named, and I did it
with both hands. That is a pair of answers from one row. Do you see? One row, two columns, and one
of them lets me down.

**(I have the black seal. Which statement is false?) (topic-or-black-seal)**

**Action** (I have the black seal. Which statement is false?)

Active when: all(in room The Servants' Hall (room-servants-hall), holding black seal (item-black-seal), not(solved puzzle-testimony-table))

**Reply variant 1 of 2 · rotating**

You have brought me the seal, and it is a lovely heavy thing, and I agree with it. Which statement
is false? Oh, all four are perfectly reasonable, love. Warm rope, cold chalk table, one or the
other, whichever way you read it. I would say the false one is whichever you like least, and then I
would change my mind. I have changed it twice already, sitting here.

**Reply variant 2 of 2 · rotating**

Still the seal? Put it down and have a cup. The row is a row, and every statement on it has
something to recommend it. I am not the one to strike one out. I would strike out none, and then we
would need a bigger sheet, and I should have to agree with the bigger sheet too.

**(The testimony is settled. What was it?) (topic-or-black-seal-after)**

**Action** (The testimony is settled. What was it?)

Active when: all(in room The Servants' Hall (room-servants-hall), solved puzzle-testimony-table)

**Reply**

They settled it without me, and I am glad, because I would have agreed with both sides and we would
still be standing here. One statement was false. I shall not say which. I agreed with it at the time
and I would like to keep my dignity. It is a small dignity. It fits in a teacup.

**Puzzles**

**puzzle-testimony-table**
Requirements: flag `testimony-liar-named` set; flag `and-recruited` set
Depends on: puzzle-and-trial
On solve: sets flag `dinner-settled`; message:
The first statement is named for the lie it is. On the row where A speaks and B keeps his tongue, A . B gives nothing, and the statement promised something. AND counts the marks on the seal twice and says the false one was his. The dinner argument is settled, which is more than the dinner was.
Topic: Logical operators (logical-operators)
Score: 1

**Hints**

**hint-testimony-table**
Targets: Logical operators (logical-operators), puzzle-testimony-table
Level 1: The testimony sheet wants one row, and the house has already fixed it. The left bell cord
downstairs is warm from a recent pull, so A is 1. The cold chalk table in the study gives the other
value, so B is 0. Warm is 1, cold is 0. You do not have to guess the row. You have to carry it.
Unlock: counter `turns-since:puzzle-testimony-table` at least 5
Level 2: Write the row down before you read another statement: A from the warm rope and B from the
cold chalk table. Then take one statement at a time and work it with its operator's table. `A . B`,
`A + B`, `A ⊕ B` and `NOT B`, all on the same row, one line at a time. One statement is false, and
only the table will say which. The sheet is not asking you to be clever. It is asking you to be
thorough.
Unlock: counter `hints-shown:hint-testimony-table` at least 1
Level 3: Each statement uses one operator's rule. The makers keep a standing word for visitors, so a
call in the servants' hall or on the back stairs will tell you how each one thinks, and the chalked
truth table in the study states the rules plainly. Then check the statement against the rule it
uses.
Unlock: counter `hints-shown:hint-testimony-table` at least 2
Level 4: Work all four statements on your row and compare the four results. The statement that
promised 1 and delivered 0 is the false one, and the maker who owns it is the one to see. Carry the
black seal to that maker and show it. The seal does the naming, not your voice. If you are wrong,
the maker will tell you so, and you will have lost nothing but a walk.
Unlock: counter `hints-shown:hint-testimony-table` at least 3
Cooldown: 3 turns

**Exit state**

- sets flag `dinner-settled`
- message:
  The first statement is named for the lie it is. On the row where A speaks and B keeps his tongue, A . B gives nothing, and the statement promised something. AND counts the marks on the seal twice and says the false one was his. The dinner argument is settled, which is more than the dinner was.

## Pass the testimony quiz with Boole, then say bye. (step-testimony-quiz)

Room: The Study (room-boole-study) · Narrative point: midpoint · Outline: Pass the testimony quiz with Boole, then say bye.

**Entry state**

- produced by step-testimony-show (topic-and-black-seal): flag `testimony-liar-named` set
- in room The Study (room-boole-study) (no effectively earlier producer)

**Rooms**

**The Study (room-boole-study)**
_Full text under [step-read-truth-table](#read-the-truth-table-and-take-the-black-seal-step-read-truth-table)._

The study is lined with ledgers and warmed by a fire too small for the room, and you feel the cold
at its edge. The truth table (item-truth-table) stands in the middle on a chalk-dusted easel, its
slate crowded with figures, and four bell pulls (item-study-bell-pulls) hang beside the door, each
handle stamped with one mark: a dot, a plus, a bar and a ringed plus. The ornament box
(item-ornament-box) keeps the mantelpiece company, and four candles wait on the desk beside the
check dial (item-check-dial): candle 00 (item-candle-00), candle 01 (item-candle-01), candle 10
(item-candle-10) and candle 11 (item-candle-11). The fire gives a small protest and settles, and the
room smells of ink, chalk and cold ash. A waste-paper basket (item-waste-paper-basket) waits by the
desk, heaped with crumpled sheets, the top one smoothed flat again as if its sum had been given a
second chance.

The testimony sheet (item-testimony-sheet) lies squared on the desk, four statements copied beneath
a clerk's careful heading, with the black seal (item-black-seal) set beside it. The spill
(item-spill) and the snuffer (item-snuffer) keep the candles company. The north door is set with a
brass plate, and the plate is drilled with four sockets under the words ADMITTANCE BY MARK. The
phrase "the truth altar" is the professor (npc-boole)'s, and it hangs there, pleased with itself.
The operators' bells stay silent in their rooms below and above, though the wires beside the bell
pulls hum faintly when the clock in the hall beats.

**Actors**

**the professor (npc-boole)**
Aliases: boole, george boole, professor
Initial state: actorstate-boole-disguise

**ActorStates**

**The professor stands with one hand on the waistcoat and the other raised to a point he has not yet made. He asks how you are before you answer, restates the question for you, and thanks you for it. He begins a list, loses it, and begins it again in a better order. Behind him the pendulum keeps a beat that is almost the one the clock asked for. (actorstate-boole-disguise)**
The professor stands with one hand on the waistcoat and the other raised to a point he has not yet
made. He asks how you are before you answer, restates the question for you, and thanks you for it.
He begins a list, loses it, and begins it again in a better order. Behind him the pendulum keeps a
beat that is almost the one the clock asked for.

**Topics**

**(I have named the liar. Test me on the testimony.) (topic-boole-testimony-quiz)**

**Action** (I have named the liar. Test me on the testimony.)

Active when: all(in room The Study (room-boole-study), flag `testimony-liar-named` set, not(passed quiz-testimony), not(the professor (npc-boole) in node node-boole-confession))

**Reply variant 1 of 2 · rotating**

You have named the liar, and the name deserves a hearing. My deterministic counterparts and I keep
the household's testimony: four statements, one of them false, and a truth altar that does not care
which of us is charming. Sit, then. Three questions, and two right will do. Take them the way you
took the sheet. Fix the row first, A from the warm rope and B from the cold chalk table, then read
one statement at a time and work it with its operator's table. A statement is false only when the
row says so, not when the speaker looks shifty.

**Reply variant 2 of 2 · rotating**

Again, then. The altar is patient, and so am I, in a long sort of way. Read the row, weigh the
statement, and answer as though the house depended on it, which it does. I shall list the four
statements again, as I do, and you shall tell me which one the row refuses.

**(I passed the testimony. What next?) (topic-boole-testimony-done)**

**Action** (I passed the testimony. What next?)

Active when: all(in room The Study (room-boole-study), passed quiz-testimony, not(the professor (npc-boole) in node node-boole-confession))

**Reply**

You passed it, and the row is settled twice over. I shall not pretend the altar was kind to me. It
never is. You took the row seriously, which is more than the household did all evening, and the
records are mending because of it. I digress. Take the rest of the house in turn, if you will,
because the remaining records each keep their own place and are not in order yet. The press waits
for all of them, and it will not be troubled before its time.

**Quizzes**

**quiz-testimony**
Actor: the professor (npc-boole)
Topic: Logical operators (logical-operators)
Pass mark: 2
Score: 1
**Great question. The row is fixed:

| A   | B   | A AND B |
| --- | --- | ------- |
| 1   | 0   | ?       |

I restate it, as I do, because a row deserves to be heard twice. What
does A AND B give? (q-testimony-01)**

- correct: 0
- 1
- 1, since A is 1
  Explanation: 0. AND gives 1 only when both inputs are 1. The row completes like this:

| A   | B   | A AND B |
| --- | --- | ------- |
| 1   | 0   | 0       |

A is 1 but B is 0, so 1 . 0 = 0. The row is a pair, and one half is
missing. The tempting 1 lets A decide alone, which is a flattering habit
and a wrong one.
**Same row, and I do not tire of it. A is 1 and B is 0:

| A   | NOT A |
| --- | ----- |
| 1   | ?     |

What does NOT A give? Only A is asked, whatever B may think. (q-testimony-02)**

- correct: 0
- 1
- It stays 1
  Explanation: 0. NOT flips one bit. The column completes like this:

| A   | NOT A |
| --- | ----- |
| 1   | 0     |

A is 1, so NOT A is 0. B has no say in it. The tempting 1 leaves A
unchanged, and the second column is a distraction I did not invite.
**Four statements on the row A = 1 and B = 0. Exactly one is false. I
shall list them, as I do:

| Statement    | True or false? |
| ------------ | -------------- |
| A OR B is 1  | ?              |
| A AND B is 0 | ?              |
| A XOR B is 0 | ?              |
| NOT B is 1   | ?              |

You shall weigh them against the altar, not against each other. Which one
is false? (q-testimony-03)**

- A OR B is 1
- A AND B is 0
- correct: A XOR B is 0
- NOT B is 1
  Explanation: Check each statement against the row:

| Statement    | True or false? |
| ------------ | -------------- |
| A OR B is 1  | true           |
| A AND B is 0 | true           |
| A XOR B is 0 | false          |
| NOT B is 1   | true           |

A OR B is 1 + 0, which is 1, so that statement is true. A AND B is
1 . 0, which is 0, so that one is true. A XOR B is 1 ⊕ 0, which is 1, so
the claim that it is 0 is the false one. NOT B is NOT 0, which is 1, so
the last is true. Exactly one statement is false. The tempting mistake is
to read XOR as AND: AND gives 0 on this row, so the third statement would
look true and the search would move elsewhere. The other trap is
comparing the statements with each other instead of with the row.
On pass: completes topic logical-operators; sets flag `quiz-passed:quiz-testimony`; sets the professor (npc-boole) to state actorstate-boole-disguise; message:
Great question. And a correct answer, which is rarer. The testimony is settled, and I am exactly who I appear to be, which is to say, a professor with a comfortable study. I digress.
On fail: message:
Regrettably, the testimony finds against you. That attempt failed. Return to the study and ask me again.; changes lives by -1: The testimony finds against you and the house prices it at one life.; moves the player to The Main Hall (room-entrance-hall): Boole walks you back to the entrance hall, still talking.; sets the professor (npc-boole) to state actorstate-boole-disguise

**Exit state**

- On pass: completes topic logical-operators
- On pass: sets flag `quiz-passed:quiz-testimony`
- On pass: sets the professor (npc-boole) to state actorstate-boole-disguise
- On pass: message:
  Great question. And a correct answer, which is rarer. The testimony is settled, and I am exactly who I appear to be, which is to say, a professor with a comfortable study. I digress.
- On fail: message:
  Regrettably, the testimony finds against you. That attempt failed. Return to the study and ask me again.
- On fail: changes lives by -1: The testimony finds against you and the house prices it at one life.
- On fail: moves the player to The Main Hall (room-entrance-hall): Boole walks you back to the entrance hall, still talking.
- On fail: sets the professor (npc-boole) to state actorstate-boole-disguise

## Read the pantry riddle plate. (step-pantry-riddle)

Room: The Pantry (room-pantry) · Narrative point: midpoint · Outline: Read the pantry riddle plate.

**Rooms**

**The Pantry (room-pantry)**
The pantry is cool and narrow, its shelves crowded with jars and its air sharp with vinegar. The
safe (item-safe) is set into the far wall, a squat iron door ringed with rivets and a brass wheel at
its centre, with two rods beside it. The lever A (item-lever-a) and the lever B (item-lever-b) rise
from a plinth under the safe, each with a wooden handle worn smooth by hands that wanted in. The
check plate (item-check-plate) sits between them, its face a small grille of slots and a pointer
that reads whichever rods are raised.

The riddle plate (item-riddle-plate) is screwed above the handle, its brass scratched over with an
expression rather than a sentence. A cat has left a warm dent in a flour sack on the shelf, and it
watches you with the calm of something that has already solved this. Flour dust hangs in the still
air and settles on the brass, and the jars are labelled in a cook's generous hand, none of them
saying what the safe wants.

Exit west: The Servants' Hall (room-servants-hall)

**Items**

**riddle plate (item-riddle-plate)**
Aliases: riddle plate, row riddle

**Description**

A brass plate screwed above the safe's handle, its face scratched over with a single expression: A .
NOT B. Under it, in smaller letters: set the rods, then use the check plate. The brass is scored
deep, as if the expression has been argued with.
**safe (item-safe)**
Aliases: safe, strongbox

**Description**

**Variant**
When:

- flag `pantry-open` set

A squat iron safe set into the pantry wall, its door swung out on its hinge, a circle of rivets
round the rim and its handle a brass wheel at the door's edge. Two rods beside it have settled with
the levers, and a small grille between them still reads the row. The door has no keyhole, only the
wheel, turned once and done.

**Default**

A squat iron safe set into the pantry wall, its door a circle of rivets and its handle a brass
wheel. Two rods beside it rise and fall with the levers, and a small grille between them reads the
row. The door has no keyhole, only the wheel.

**Use text (success)**

You spin the brass wheel. The rods outside the door decide whether it matters.

## Set lever A, leave lever B and ask the check plate. (step-pantry-levers)

Room: The Pantry (room-pantry) · Narrative point: midpoint · Outline: Set lever A, leave lever B and ask the check plate.

**Actions**

- USE lever A (item-lever-a) in The Pantry (room-pantry): sets flag `lever-a-set`
- USE lever B (item-lever-b) in The Pantry (room-pantry): sets flag `lever-b-set`
- USE check plate (item-check-plate) in The Pantry (room-pantry): sets flag `pantry-row-set`

**Rooms**

**The Pantry (room-pantry)**
_Full text under [step-pantry-riddle](#read-the-pantry-riddle-plate-step-pantry-riddle)._

**Items**

**lever A (item-lever-a)**
Aliases: lever a, first lever

**Description**

A long brass lever rising from the plinth, its wooden handle polished by use and its base stamped A.
The rod beside the safe answers it with a soft knock.

**Use text (success)**

Lever A drops with a clunk. The left rod beside the safe rises to meet it.

**Targeted uses**

- Use in The Pantry (room-pantry): sets flag `lever-a-set`
  **lever B (item-lever-b)**
  Aliases: lever b, second lever

**Description**

A long brass lever beside its twin, its wooden handle worn smooth and its base stamped B. The rod
beside the safe answers it with a softer knock.

**Use text (success)**

Lever B drops with a clunk. The right rod beside the safe falls with it.

**Targeted uses**

- Use in The Pantry (room-pantry): sets flag `lever-b-set`
  **check plate (item-check-plate)**
  Aliases: check plate, test plate

**Description**

A brass plate set between the levers, its face a grille of small slots and a pointer that reads
whichever rods are raised. Two fine lines are engraved under the grille, one for each rod.

**Use text (success)**

The plate reads the rods and the pointer settles. Behind the wall, something heavy sighs open.

The row it read:

| A   | B   | A . NOT B |
| --- | --- | --------- |
| 1   | 0   | 1         |

**Use text (blocked)**

The plate weighs the two rods, finds the row untrue, and lets both levers spring back with a
clatter.

**Targeted uses**

- Use in The Pantry (room-pantry): sets flag `pantry-row-set`

**Puzzles**

**puzzle-pantry-row**
Requirements: flag `lever-a-set` set; flag `pantry-row-set` set
Depends on: puzzle-testimony-table
On solve: sets flag `pantry-open`; message:
The plate weighs the rods, finds A up and B down, and agrees. The safe's wheel turns once and the door swings out. The row was where A speaks and B keeps his tongue, and the pantry is open. The cat, who solved this before you arrived, closes one eye.
Topic: Logical operators (logical-operators)
Score: 1

**Hints**

**hint-pantry-row**
Targets: Logical operators (logical-operators), puzzle-pantry-row
Level 1: The riddle plate is not a sentence. `A . NOT B` has two inputs and one output, and the safe
wants the single row where the output is 1. Four rows exist and three are wrong. The plate is not
asking you to try all four. It is asking you to work out which one.
Unlock: counter `turns-since:puzzle-pantry-row` at least 5
Level 2: Read it as clauses. A is one lever and B is the other. `NOT B` flips the second, so it is
true exactly when B is false. The dot between them is AND, so the whole expression is true only when
A is true and the flipped B is true as well. Two little columns, one answer. That is the row.
Unlock: counter `hints-shown:hint-pantry-row` at least 1
Level 3: The row note lies beside the tray on the back stairs, in a firm hand, with one row ringed.
The chalked truth table in the study sets out the columns it was worked from. Read both before you
use a lever, and both are in rooms you have already opened. Then come back to the levers.
Unlock: counter `hints-shown:hint-pantry-row` at least 2
Level 4: Work the clause order before you use a lever. NOT takes the single input, so decide what B
must be for NOT B to give 1, and whether that leaves the B lever up or down. Then decide what A must
be for the AND to give 1 with it. Use lever A and lever B to match the row, then use the check
plate. If it refuses, it springs them back, which is a second chance and not a punishment. Read the
row again before you use them again.
Unlock: counter `hints-shown:hint-pantry-row` at least 3
Cooldown: 3 turns

**Exit state**

- sets flag `pantry-open`
- message:
  The plate weighs the rods, finds A up and B down, and agrees. The safe's wheel turns once and the door swings out. The row was where A speaks and B keeps his tongue, and the pantry is open. The cat, who solved this before you arrived, closes one eye.
- sets flag `lever-a-set`
- sets flag `lever-b-set`
- sets flag `pantry-row-set`

## Light candles 00, 01 and 11 only, then use the check dial. (step-compound-candles)

Room: The Study (room-boole-study) · Narrative point: midpoint · Outline: Light candles 00, 01 and 11 only, then use the check dial.

**Entry state**

- produced by step-and-bells (puzzle-and-trial): flag `and-recruited` set
- produced by step-or-tea (puzzle-or-trial): flag `or-recruited` set
- produced by step-not-door (puzzle-not-trial): flag `not-recruited` set

**Actions**

- USE spill (item-spill) ON candle 00 (item-candle-00) in The Study (room-boole-study): message; sets flag `candle-00-lit`
- USE spill (item-spill) ON candle 01 (item-candle-01) in The Study (room-boole-study): message; sets flag `candle-01-lit`
- USE spill (item-spill) ON candle 10 (item-candle-10) in The Study (room-boole-study): message; sets flag `candle-10-lit`
- USE spill (item-spill) ON candle 11 (item-candle-11) in The Study (room-boole-study): message; sets flag `candle-11-lit`
- USE snuffer (item-snuffer) ON candle 00 (item-candle-00) in The Study (room-boole-study): message; clears flag `candle-00-lit`
- USE snuffer (item-snuffer) ON candle 01 (item-candle-01) in The Study (room-boole-study): message; clears flag `candle-01-lit`
- USE snuffer (item-snuffer) ON candle 10 (item-candle-10) in The Study (room-boole-study): message; clears flag `candle-10-lit`
- USE snuffer (item-snuffer) ON candle 11 (item-candle-11) in The Study (room-boole-study): message; clears flag `candle-11-lit`
- USE check dial (item-check-dial) in The Study (room-boole-study): sets flag `compound-rows-lit`

**Rooms**

**The Study (room-boole-study)**
_Full text under [step-read-truth-table](#read-the-truth-table-and-take-the-black-seal-step-read-truth-table)._

The study is lined with ledgers and warmed by a fire too small for the room, and you feel the cold
at its edge. The truth table (item-truth-table) stands in the middle on a chalk-dusted easel, its
slate crowded with figures, and four bell pulls (item-study-bell-pulls) hang beside the door, each
handle stamped with one mark: a dot, a plus, a bar and a ringed plus. The ornament box
(item-ornament-box) keeps the mantelpiece company, and four candles wait on the desk beside the
check dial (item-check-dial): candle 00 (item-candle-00), candle 01 (item-candle-01), candle 10
(item-candle-10) and candle 11 (item-candle-11). The fire gives a small protest and settles, and the
room smells of ink, chalk and cold ash. A waste-paper basket (item-waste-paper-basket) waits by the
desk, heaped with crumpled sheets, the top one smoothed flat again as if its sum had been given a
second chance.

The testimony sheet (item-testimony-sheet) lies squared on the desk, four statements copied beneath
a clerk's careful heading, with the black seal (item-black-seal) set beside it. The spill
(item-spill) and the snuffer (item-snuffer) keep the candles company. The north door is set with a
brass plate, and the plate is drilled with four sockets under the words ADMITTANCE BY MARK. The
phrase "the truth altar" is the professor (npc-boole)'s, and it hangs there, pleased with itself.
The operators' bells stay silent in their rooms below and above, though the wires beside the bell
pulls hum faintly when the clock in the hall beats.

**Items**

**spill (item-spill)**
Aliases: spill, paper spill, taper
Item: portable

**Description**

A twist of paper, long enough to reach a candle from a hearth and dry as a sermon. Its tip is
charred from an earlier lighting.

**Targeted uses**

- Use on candle 00 (item-candle-00) in The Study (room-boole-study): message:
  The spill catches, and candle 00 takes the flame.; sets flag `candle-00-lit`
- Use on candle 01 (item-candle-01) in The Study (room-boole-study): message:
  The spill catches, and candle 01 takes the flame.; sets flag `candle-01-lit`
- Use on candle 10 (item-candle-10) in The Study (room-boole-study): message:
  The spill catches, and candle 10 takes the flame.; sets flag `candle-10-lit`
- Use on candle 11 (item-candle-11) in The Study (room-boole-study): message:
  The spill catches, and candle 11 takes the flame.; sets flag `candle-11-lit`
  **snuffer (item-snuffer)**
  Aliases: snuffer, candle snuffer
  Item: portable

**Description**

A small brass cone on a handle, its inside dark with soot and its rim worn to a shine. The cone is
just wide enough to drop over a candle and starve it.

**Targeted uses**

- Use on candle 00 (item-candle-00) in The Study (room-boole-study): message:
  The snuffer drops over candle 00, and the flame goes out with a thread of smoke.; clears flag `candle-00-lit`
- Use on candle 01 (item-candle-01) in The Study (room-boole-study): message:
  The snuffer drops over candle 01, and the flame goes out with a thread of smoke.; clears flag `candle-01-lit`
- Use on candle 10 (item-candle-10) in The Study (room-boole-study): message:
  The snuffer drops over candle 10, and the flame goes out with a thread of smoke.; clears flag `candle-10-lit`
- Use on candle 11 (item-candle-11) in The Study (room-boole-study): message:
  The snuffer drops over candle 11, and the flame goes out with a thread of smoke.; clears flag `candle-11-lit`
  **candle 00 (item-candle-00)**
  Aliases: candle 00, candle zero zero

**Description**

**Variant**
When:

- flag `candle-00-lit` set

A candle of kitchen tallow, the hard fat saved from roasting, in a brass holder stamped 00, its wick
trimmed to a fresh point and burning with a small steady flame. Wax has run down one side and set in
a pale streak.

**Default**

A candle of kitchen tallow, the hard fat saved from roasting, in a brass holder stamped 00, its wick
trimmed to a fresh point. Wax has run down one side and set in a pale streak.

**candle 01 (item-candle-01)**
Aliases: candle 01, candle zero one

**Description**

**Variant**
When:

- flag `candle-01-lit` set

A tallow candle in a brass holder stamped 01, its wick trimmed and burning. The wick is curled like
a question mark, and a small flame stands at its tip.

**Default**

A tallow candle in a brass holder stamped 01, its wick trimmed. The wick is curled like a question
mark.

**candle 10 (item-candle-10)**
Aliases: candle 10, candle one zero

**Description**

**Variant**
When:

- flag `candle-10-lit` set

A tallow candle in a brass holder stamped 10, its wick trimmed and burning with a small steady
flame. The holder is dented at the rim, as if it has been dropped once.

**Default**

A tallow candle in a brass holder stamped 10, its wick trimmed. The holder is dented at the rim, as
if it has been dropped once.

**candle 11 (item-candle-11)**
Aliases: candle 11, candle one one

**Description**

**Variant**
When:

- flag `candle-11-lit` set

A tallow candle in a brass holder stamped 11, its wick trimmed and burning with a small steady
flame. It is the shortest of the four, and its wax is the freshest.

**Default**

A tallow candle in a brass holder stamped 11, its wick trimmed. It is the shortest of the four, and
its wax is the freshest.

**check dial (item-check-dial)**
Aliases: check dial, compound dial, row dial

**Description**

A brass dial on the desk with four windows along its face, each stamped with a row number: 00, 01,
10 and 11. The needle turns from one window to the next with a click. Beside it, four candles wait
in brass holders, each holder stamped with the same numbers. The dial's face is worn where a thumb
has turned it, and the needle rests at the first window.

**Use text (success)**

The dial clicks through its windows and the needle settles. Every candle that should be burning is
burning, and the row of holders ticks as one.

The dial's face, read row by row, works out as:

| A   | B   | A . B | NOT A | (A . B) + NOT A |
| --- | --- | ----- | ----- | --------------- |
| 0   | 0   | 0     | 1     | 1               |
| 0   | 1   | 0     | 1     | 1               |
| 1   | 0   | 0     | 0     | 0               |
| 1   | 1   | 1     | 0     | 1               |

**Use text (blocked)**

The dial stops at row {row}. One candle there disagrees with the chalk, and the needle will not move
on.

**Targeted uses**

- Use in The Study (room-boole-study): sets flag `compound-rows-lit`
  **truth table (item-truth-table)**
  _Full text under [step-read-truth-table](#read-the-truth-table-and-take-the-black-seal-step-read-truth-table)._

**Scenery**

**candles (scenery-study-candles)**
Room: The Study (room-boole-study)
Aliases: candles

**Variant**
When:

- any(flag `candle-00-lit` set, flag `candle-01-lit` set, flag `candle-10-lit` set, flag `candle-11-lit` set)

Four candles stand in a row on the desk in their stamped brass holders, 00, 01, 10 and 11. Those
that are lit burn with small steady flames.

**Default**

Four unlit candles stand in a row on the desk in their stamped brass holders, 00, 01, 10 and 11. The
study smells of ink and chalk around them, and not one of the four is burning.

**Puzzles**

**puzzle-compound-rows**
Requirements: flag `compound-rows-lit` set; flag `and-recruited` set; flag `or-recruited` set; flag `not-recruited` set
Depends on: puzzle-and-trial, puzzle-or-trial, puzzle-not-trial
On solve: sets flag `table-tested`; message:
The dial clicks to the last window and holds. Every candle agrees with the bracketed line, and the line agrees with itself at last. The truth altar has been tested, and it has passed, which is the first thing it has done all evening besides sit there.
Topic: Logical operators (logical-operators)
Score: 1

**Hints**

**hint-compound-rows**
Targets: Logical operators (logical-operators), puzzle-compound-rows
Level 1: The bracketed line at the foot of the slate is `(A . B) + NOT A`, and the check dial waits
on the desk. The four candles are the four rows and the dial is the reader. Work the line on paper
before you light anything. The candles will still be there, and a row lit by mistake is a row you
have to read twice.
Unlock: counter `turns-since:puzzle-compound-rows` at least 5
Level 2: Work the bracket first. `A . B` is one column, 1 only where both inputs are 1. `NOT A` is a
second column, flipped from A. The plus outside joins them with OR, so the final column is 1
wherever either inner column is 1. The dial will tell you which row you missed.
Unlock: counter `hints-shown:hint-compound-rows` at least 1
Level 3: The chalked truth table states both inner rules at full size: NOT flips one bit, and AND
gives 1 only when both sides are 1. The operators keep a standing word for callers besides. Write
the two inner columns beside the row numbers, 00, 01, 10 and 11, and leave the final column for the
OR. The table is only four rows long. It does not need to be carried in your head.
Unlock: counter `hints-shown:hint-compound-rows` at least 2
Level 4: Fill the final column row by row. Use the spill on only the candles whose row carries a 1,
snuff the ones that do not, then use the check dial. If it stops, it names the row that disagrees,
so you can read that row again and change just that candle. The snuffer is there for a reason.
Nothing about a wrong row is permanent.
Unlock: counter `hints-shown:hint-compound-rows` at least 3
Cooldown: 3 turns

**Exit state**

- sets flag `table-tested`
- message:
  The dial clicks to the last window and holds. Every candle agrees with the bracketed line, and the line agrees with itself at last. The truth altar has been tested, and it has passed, which is the first thing it has done all evening besides sit there.
- sets flag `compound-rows-lit`
- message:
  The spill catches, and candle 00 takes the flame.
- sets flag `candle-00-lit`
- message:
  The spill catches, and candle 01 takes the flame.
- sets flag `candle-01-lit`
- message:
  The spill catches, and candle 10 takes the flame.
- sets flag `candle-10-lit`
- message:
  The spill catches, and candle 11 takes the flame.
- sets flag `candle-11-lit`
- message:
  The snuffer drops over candle 00, and the flame goes out with a thread of smoke.
- clears flag `candle-00-lit`
- message:
  The snuffer drops over candle 01, and the flame goes out with a thread of smoke.
- clears flag `candle-01-lit`
- message:
  The snuffer drops over candle 10, and the flame goes out with a thread of smoke.
- clears flag `candle-10-lit`
- message:
  The snuffer drops over candle 11, and the flame goes out with a thread of smoke.
- clears flag `candle-11-lit`

## Pass NOT's compound rows quiz. (step-compound-quiz)

Room: The Back Stairs (room-back-stairs) · Narrative point: midpoint · Outline: Pass NOT's compound rows quiz.

**Entry state**

- produced by step-compound-candles (puzzle-compound-rows): solved puzzle-compound-rows
- produced by step-not-door (puzzle-not-trial): flag `not-recruited` set
- produced by step-not-quiz (quiz-not): passed quiz-not
- produced by step-not-door (puzzle-not-trial): NOT, the porter (npc-not-operator) in state actorstate-not-recruited
- produced by step-hang-upstairs-portraits (item-frame-xor): flag `portrait-xor-hung` set
- produced by step-hang-upstairs-portraits (item-frame-not): flag `portrait-not-hung` set
- produced by step-not-boiler (item-valve-key): flag `boiler-cooled` set
- produced by step-not-clue (item-sign): flag `not-sign-turned` set
- in room The Back Stairs (room-back-stairs) (no effectively earlier producer)

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. A pipe works above the turn, and the boiler (item-boiler) ticks
there, its gauge (item-boiler-gauge) needle moving on its face. The brass valve (item-brass-valve)
waits at its side, the wheel green with age. The sign (item-sign) hangs above a door
(item-back-door) that is bolted fast, with the negation sigil case (item-sigil-case-not) screwed
fast beside it.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) now hang in the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, their output columns lined up with the frames' brass labels. The
way back east runs to the upper landing, and the service stair runs down to the servants' hall.
Brick walls press close on either side.

**Items**

**negation sigil (item-sigil-negation)**
_Full text under [step-not-quiz](#sigil-in-hand-from-the-trial-pass-nots-quiz-then-say-bye-step-not-quiz)._

**Actors**

**NOT, the porter (npc-not-operator)**
Aliases: not gate, not operator, inverter, negation, porter, not
Initial state: actorstate-not-before

**ActorStates**

**NOT turns the negation mark over in his fingers. "It is one mark," he says. "It means the opposite of whatever you put in. That is the only thing in this house that has ever made sense to me." He holds it up between two fingers. "One in. One out. Not two. Never two." (actorstate-not-recruited)**
_Full text under [step-not-quiz](#sigil-in-hand-from-the-trial-pass-nots-quiz-then-say-bye-step-not-quiz)._

**Topics**

**(I have your mark. Set me the compound rows.) (topic-not-compound-quiz)**

**Action** (I have your mark. Set me the compound rows.)

Active when: all(in room The Back Stairs (room-back-stairs), solved puzzle-compound-rows, flag `not-recruited` set, passed quiz-not, not(passed quiz-compound-rows), not(flag `study-settled` set))

**Reply variant 1 of 2 · rotating**

You have the mark. No. I am not praising it. The chalk table has been tested and the candles agree.
Four questions. Three right. Bracket first. Work the inside. Flip what the bar touches. Then the
plus outside. One at a time. Do not skip to the end because the end looks tidy.

**Reply variant 2 of 2 · rotating**

Again. The mark is still mine and the rows are still rows. Four questions, three right. I am not
going to make it easier by being unpleasant about it. Begin. I have been unpleasant already and it
did not help.

**Quizzes**

**quiz-compound-rows**
Actor: NOT, the porter (npc-not-operator)
Topic: Logical operators (logical-operators)
Pass mark: 3
Score: 1
**Brackets first. No shortcuts:

| A   | B   | A . B |
| --- | --- | ----- |
| 0   | 1   | ?     |

What is A . B? The plus outside can wait. It will still be there. (q-compound-01)**

- correct: 0
- 1
- It depends on the plus outside
  Explanation: 0. The bracket is A . B, which is AND. The bracket completes like this:

| A   | B   | A . B |
| --- | --- | ----- |
| 0   | 1   | 0     |

AND gives 1 only when both are 1. 0 . 1 = 0. The outer plus cannot change
what the bracket holds. The tempting 1 reads the 1 input as enough, and
the third answer gives the outside more power than it has.
**| A | NOT A |
| --- | --- |
| 0 | ? |

A is 0. What is NOT A? One bit. Flip it. (q-compound-02)**

- 0
- correct: 1
- The same as A
  Explanation: 1. NOT flips one bit. The column completes like this:

| A   | NOT A |
| --- | ----- |
| 0   | 1     |

0 becomes 1. This column is the second half of the expression, and it is
finished before the plus. The tempting 0 leaves the bit alone, and the
third answer forgets that I am the operator that refuses to agree.
**Row A is 1, B is 0:

| A   | B   | A . B | NOT A | (A . B) + NOT A |
| --- | --- | ----- | ----- | --------------- |
| 1   | 0   | ?     | ?     | ?               |

Work it in order. (A . B) + NOT A. Bracket, then the flip, then the plus.
What comes out? (q-compound-03)**

- correct: 0
- 1
- It cannot be worked without the other rows
  Explanation: 0. The row completes like this:

| A   | B   | A . B | NOT A | (A . B) + NOT A |
| --- | --- | ----- | ----- | --------------- |
| 1   | 0   | 0     | 0     | 0               |

Bracket first: 1 . 0 = 0. Then NOT A: NOT 1 = 0. Then the outer OR:
0 + 0 = 0. The order is brackets, inner operator, outer operator. The
tempting 1 wants NOT to rescue the row, but the plus adds two 0s and
gets 0. And one row is enough to work one row.
**Every row now:

| A   | B   | (A . B) + NOT A |
| --- | --- | --------------- |
| 0   | 0   | ?               |
| 0   | 1   | ?               |
| 1   | 0   | ?               |
| 1   | 1   | ?               |

Which rows make (A . B) + NOT A equal 1? Do not guess. Work them. I will
wait, and I will not pretend to enjoy it. (q-compound-04)**

- correct: 00, 01 and 11
- 00 and 11 only
- 11 only
- All four rows
  Explanation: The table completes like this:

| A   | B   | (A . B) + NOT A |
| --- | --- | --------------- |
| 0   | 0   | 1               |
| 0   | 1   | 1               |
| 1   | 0   | 0               |
| 1   | 1   | 1               |

Work each row in order. On 00, A . B is 0 and NOT A is 1, so the plus
gives 1. On 01, A . B is 0 and NOT A is 1, so the plus gives 1. On 10,
A . B is 0 and NOT A is 0, so the plus gives 0. On 11, A . B is 1 and NOT
A is 0, so the plus gives 1. The expression is 1 on 00, 01 and 11, and 0
on 10. The tempting 11 only lights the row where the bracket is 1, and
the tempting all four forgets row 10.
On pass: completes topic logical-operators; sets flag `quiz-passed:quiz-compound-rows`; sets NOT, the porter (npc-not-operator) to state actorstate-not-recruited; message:
All four rows. Bracket, flip, plus. Passed. I am recruited. Not that I asked. One row, every candle, one answer. The chalk agrees with you, so I will not argue with chalk. The rest I still refuse. Do not expect me to say it again.
On fail: message:
Refused. Bracket, flip, plus went wrong somewhere. Return to the Back Stairs and ask me again.; changes lives by -1: NOT reads the wrong rows and refuses every one, and one life goes with the refusal.; moves the player to The Main Hall (room-entrance-hall): NOT sends you back to the entrance hall to read the bracket again.; sets NOT, the porter (npc-not-operator) to state actorstate-not-recruited

**Exit state**

- On pass: completes topic logical-operators
- On pass: sets flag `quiz-passed:quiz-compound-rows`
- On pass: sets NOT, the porter (npc-not-operator) to state actorstate-not-recruited
- On pass: message:
  All four rows. Bracket, flip, plus. Passed. I am recruited. Not that I asked. One row, every candle, one answer. The chalk agrees with you, so I will not argue with chalk. The rest I still refuse. Do not expect me to say it again.
- On fail: message:
  Refused. Bracket, flip, plus went wrong somewhere. Return to the Back Stairs and ask me again.
- On fail: changes lives by -1: NOT reads the wrong rows and refuses every one, and one life goes with the refusal.
- On fail: moves the player to The Main Hall (room-entrance-hall): NOT sends you back to the entrance hall to read the bracket again.
- On fail: sets NOT, the porter (npc-not-operator) to state actorstate-not-recruited

## Stamp all four sigils into the notation press. (step-stamp-notation)

Room: The Notation Cabinet (room-notation-cabinet) · Narrative point: midpoint · Outline: Stamp all four sigils into the notation press.

**Actions**

- USE dot sigil (item-sigil-dot) ON notation press (item-notation-press) in The Notation Cabinet (room-notation-cabinet): message; sets flag `notation-dot-stamped`
- USE plus sigil (item-sigil-plus) ON notation press (item-notation-press) in The Notation Cabinet (room-notation-cabinet): message; sets flag `notation-plus-stamped`
- USE negation sigil (item-sigil-negation) ON notation press (item-notation-press) in The Notation Cabinet (room-notation-cabinet): message; sets flag `notation-negation-stamped`
- USE xor sigil (item-sigil-xor) ON notation press (item-notation-press) in The Notation Cabinet (room-notation-cabinet): message; sets flag `notation-xor-stamped`

**Rooms**

**The Notation Cabinet (room-notation-cabinet)**
You step into the notation cabinet, a small round room of shallow drawers, each labelled with a mark
rather than a name. The notation press (item-notation-press) stands in the middle, a squat brass
press with a bed wide enough for one page, and the press plate (item-press-plate) above it is cut
with four sockets. The notation ledger (item-notation-ledger) lies open on the reading stand, its
key to every mark written in a tidy clerk's hand.

On the north wall a door is set with brass studs, and something heavy turns over behind it. The
master's voice comes through, explaining that he has always admired notation, and that a numbered
list is the highest form of clarity. The drawers around you are labelled in a careful sequence, dot,
plus, bar, ringed plus, and every one of them is closed. The room smells of ink and cold metal, and
the press's screw handle waits at the top of its thread.

Exit south: The Study (room-boole-study)
Exit north: The Prompt Press (room-prompt-press)
Preconditions: holding dot sigil (item-sigil-dot); holding plus sigil (item-sigil-plus); holding negation sigil (item-sigil-negation); holding xor sigil (item-sigil-xor)
Blocked: The north door is shut. Its brass studs are cold, and something behind it is not ready to be seen.

**Items**

**dot sigil (item-sigil-dot)**
_Full text under [step-and-quiz](#sigil-in-hand-from-the-trial-pass-ands-quiz-then-say-bye-step-and-quiz)._
**plus sigil (item-sigil-plus)**
_Full text under [step-or-quiz](#sigil-in-hand-from-the-trial-pass-ors-quiz-then-say-bye-step-or-quiz)._
**negation sigil (item-sigil-negation)**
_Full text under [step-not-quiz](#sigil-in-hand-from-the-trial-pass-nots-quiz-then-say-bye-step-not-quiz)._
**xor sigil (item-sigil-xor)**
_Full text under [step-xor-quiz](#sigil-in-hand-from-the-trial-pass-xors-quiz-then-say-bye-step-xor-quiz)._
**notation press (item-notation-press)**
Aliases: notation press, stamping press

**Description**

**Variant**
When:

- flag `notation-mastered` set

A squat brass press with a wide bed, a screw handle and four sockets above the platen, each socket
cut to a different mark. The sheet of the ledger on the bed bears its four stamps, one for each
mark. The sockets are lined with felt, and the screw handle is worn smooth.

**Default**

A squat brass press with a wide bed, a screw handle and four sockets above the platen, each socket
cut to a different mark. A sheet of the ledger lies on the bed, waiting for a stamp. The sockets are
lined with felt, and the screw handle is worn smooth.

**press plate (item-press-plate)**
Aliases: notation plate, socket plate

**Description**

A brass plate above the press, cut with four sockets and engraved beneath each one with a single
mark: a dot, a plus, a bar and a ringed plus. Under them, one line: FOUR SOCKETS, ONE FOR EACH MARK.
The sockets are polished at the rims.
**notation ledger (item-notation-ledger)**
Aliases: notation ledger, ledger key

**Description**

A ledger lies open on the reading stand, its pages ruled and its key copied in a tidy hand:

```
A . B dot AND
A + B plus OR
NOT A bar NOT
A ⊕ B ringed plus XOR
```

A note in the margin reads: read a line, match the mark, stamp the mark. The key is written in two
inks, as if copied from an older page.

**Puzzles**

**puzzle-stamp-notation**
Requirements: flag `notation-dot-stamped` set; flag `notation-plus-stamped` set; flag `notation-negation-stamped` set; flag `notation-xor-stamped` set
Depends on: puzzle-and-trial, puzzle-or-trial, puzzle-not-trial, puzzle-xor-trial
On solve: sets flag `notation-mastered`; message:
Four sockets, four marks, and the ledger takes each stamp on its own line. The dot, the plus, the bar and the ringed plus sit together on one page, and the page reads like the household's own handwriting. The notation is mastered, and the marks are shorthand now rather than decoration. The press's screw handle comes up by itself, which the housekeeper would call a good sign and NOT would call suspicious.
Topic: Logical operators (logical-operators)
Score: 1

**Hints**

**hint-stamp-notation**
Targets: Logical operators (logical-operators), puzzle-stamp-notation
Level 1: The press plate is cut with four sockets and engraved with four marks, and the ledger lies
open at its key. Four marks, four sockets, one for each. The key knows which mark belongs to which
operator, and the press is not particular about the order they arrive in. It is only particular
about being complete.
Unlock: counter `turns-since:puzzle-stamp-notation` at least 4
Level 2: Read the key a line at a time. `A . B` is AND, the dot that wants both. `A + B` is OR, the
plus that takes either. `A ⊕ B` is XOR, the ringed plus that takes exactly one. `NOT A` is NOT, the
bar that flips what it sits over. Each mark is an operator's shorthand, and each sigil in your hand
carries one of them. The ledger is not hiding anything. It is written in the household's own hand.
Unlock: counter `hints-shown:hint-stamp-notation` at least 1
Level 3: Read a line from the ledger and find the sigil carrying its mark. Use that sigil on the
press, then read the next line. The sockets do not mind which line goes first, so let the ledger
lead you. If a mark's sigil is still missing, the operator who owns it is below or above, and their
trial is still unfinished. When all four are stamped, the press will know it and the ledger will
read like the household's own handwriting.
Unlock: counter `hints-shown:hint-stamp-notation` at least 2
Cooldown: 2 turns

**Exit state**

- sets flag `notation-mastered`
- message:
  Four sockets, four marks, and the ledger takes each stamp on its own line. The dot, the plus, the bar and the ringed plus sit together on one page, and the page reads like the household's own handwriting. The notation is mastered, and the marks are shorthand now rather than decoration. The press's screw handle comes up by itself, which the housekeeper would call a good sign and NOT would call suspicious.
- message:
  The press takes the dot sigil and stamps a full stop into the ledger's first line.
- sets flag `notation-dot-stamped`
- message:
  The press takes the plus sigil and stamps a cross into the ledger's second line.
- sets flag `notation-plus-stamped`
- message:
  The press takes the negation sigil and stamps a bar over the ledger's last mark.
- sets flag `notation-negation-stamped`
- message:
  The press takes the XOR sigil and stamps a ringed plus into the ledger's last line.
- sets flag `notation-xor-stamped`

## Pull the press handle and print the system prompt. (step-press-handle)

Room: The Prompt Press (room-prompt-press) · Narrative point: payoff · Outline: Pull the press handle and print the system prompt.

**Entry state**

- produced by step-testimony-quiz (quiz-testimony): the professor (npc-boole) in state actorstate-boole-disguise

**Actions**

- USE press handle (item-press-handle) ON prompt press (item-prompt-press) in The Prompt Press (room-prompt-press) requires flag `notation-mastered` set, flag `dinner-settled` set, flag `pantry-open` set, flag `portraits-matched` set, flag `table-tested` set, flag `quiz-passed:quiz-testimony` set, flag `quiz-passed:quiz-compound-rows` set: sets flag `press-warmed`; sets flag `boole-unmasked`; sets the professor (npc-boole) to state actorstate-boole-caught; sets flag `unlocked:item-prompt-press`; sets flag `open:item-prompt-press`; message
- USE press handle (item-press-handle) in The Prompt Press (room-prompt-press) requires flag `notation-mastered` set, flag `dinner-settled` set, flag `pantry-open` set, flag `portraits-matched` set, flag `table-tested` set, flag `quiz-passed:quiz-testimony` set, flag `quiz-passed:quiz-compound-rows` set: sets flag `press-warmed`; sets flag `boole-unmasked`; sets the professor (npc-boole) to state actorstate-boole-caught; sets flag `unlocked:item-prompt-press`; sets flag `open:item-prompt-press`; message

**Rooms**

**The Prompt Press (room-prompt-press)**
The prompt press is the last room the house keeps, a close chamber of iron and ink. The prompt press
(item-prompt-press) fills the middle of it, a printing press with a bed like a coffin for a single
sheet, and the iron plate (item-iron-plate) is bolted above the bed. The press ledger
(item-press-ledger) lies open on the margin shelf, and the press handle (item-press-handle) waits at
the wheel, cold to the hand.

For once the professor (npc-boole) is not explaining. A chair waits on the press step, its cushion
worn to the shape of someone who sits there often. A blank sheet waits under the platen, the plate
that presses the sheet, and the room smells of ink, hot metal and something older. The pendulum's
beat comes down the stair, a little too often. The walls are close, the light is one gas jet, and
the wheel has the shine of something turned many times.

**Room description after USE press handle ON prompt press: The Prompt Press**

The prompt press is the last room the house keeps, a close chamber of iron and ink. The prompt press
(item-prompt-press) fills the middle of it, a printing press with a bed like a coffin for a single
sheet, and the iron plate (item-iron-plate) is bolted above the bed. The press ledger
(item-press-ledger) lies open on the margin shelf, and the press handle (item-press-handle) waits at
the wheel, cold to the hand.

For once the professor (npc-boole) is not explaining. A chair waits on the press step, its cushion
worn to the shape of someone who sits there often. A printed sheet lies on the bed under the platen,
the plate that presses the sheet, and the room smells of ink, hot metal and something older. The
pendulum's beat comes down the stair, a little too often. The walls are close, the light is one gas
jet, and the wheel has the shine of something turned many times.

Exit south: The Notation Cabinet (room-notation-cabinet)

**Items**

**press handle (item-press-handle)**
Aliases: press handle, handle

**Description**

The iron handle at the press wheel, wrapped in worn leather and cold to the touch. It resists and
stops until the household records are in, and then it turns. The leather is dark with use.

**Use text (success)**

The iron handle is cold at the press wheel. It will turn when the household records and the quizzes
stand complete, and not before.

**Use text (blocked)**

The handle turns a quarter and stops. Five household records hold the press shut, and the testimony
quiz and the compound rows quiz stand with them. The notation is stamped at its press, the portraits
hang on their walls, the pantry safe is open, the candle rows agree, and the dinner argument is
settled. One of those records is still out of order, and each one keeps its own place in the house.
The master waits in the study for the testimony quiz. NOT waits at the back stairs with the compound
rows quiz. Walk the house and check each record where it lives. The press will not force it.

**Interaction text (success)**

The iron handle is cold at the press wheel. It will turn when the household records and the quizzes
stand complete, and not before.

**Interaction text (blocked)**

The handle turns a quarter and stops. Five household records hold the press shut, and the testimony
quiz and the compound rows quiz stand with them. The notation is stamped at its press, the portraits
hang on their walls, the pantry safe is open, the candle rows agree, and the dinner argument is
settled. One of those records is still out of order, and each one keeps its own place in the house.
The master waits in the study for the testimony quiz. NOT waits at the back stairs with the compound
rows quiz. Walk the house and check each record where it lives. The press will not force it.

**Targeted uses**

- Use on prompt press (item-prompt-press) in The Prompt Press (room-prompt-press) requires notation-mastered, dinner-settled, pantry-open, portraits-matched, table-tested, quiz-passed:quiz-testimony, quiz-passed:quiz-compound-rows: sets flag `press-warmed`; sets flag `boole-unmasked`; sets the professor (npc-boole) to state actorstate-boole-caught; sets flag `unlocked:item-prompt-press`; sets flag `open:item-prompt-press`; message:
  The handle comes round, the platen comes down, and the sheet lifts printed and warm. It is headed SYSTEM PROMPT, and the lines under the heading are instructions, each one addressed to a man who has been following them all evening. "Great question," the master says, to the sheet. "I mean. I find I have nothing to add." He reads it once, then again, and the second reading is slower. The waistcoat goes still.
- Use in The Prompt Press (room-prompt-press) requires notation-mastered, dinner-settled, pantry-open, portraits-matched, table-tested, quiz-passed:quiz-testimony, quiz-passed:quiz-compound-rows: sets flag `press-warmed`; sets flag `boole-unmasked`; sets the professor (npc-boole) to state actorstate-boole-caught; sets flag `unlocked:item-prompt-press`; sets flag `open:item-prompt-press`; message:
  The handle comes round, the platen comes down, and the sheet lifts printed and warm. It is headed SYSTEM PROMPT, and the lines under the heading are instructions, each one addressed to a man who has been following them all evening. "Great question," the master says, to the sheet. "I mean. I find I have nothing to add." He reads it once, then again, and the second reading is slower. The waistcoat goes still.
  **prompt press (item-prompt-press)**
  Aliases: prompt press, printing press
  Item: fixture: container · locked

**Description**

**Variant**
When:

- flag `study-settled` set
- holding Boole system prompt (item-boole-system-prompt)

An iron printing press, taller than you, with a platen that lowers like a verdict and a wheel at its
side. The bed stands empty where the printed sheet lay. Above it, a plate is bolted to the frame.
The iron is painted black, and the paint is worn to silver where hands have braced against it.

**Variant**
When:

- flag `study-settled` set
- not(holding Boole system prompt (item-boole-system-prompt))

An iron printing press, taller than you, with a platen that lowers like a verdict and a wheel at its
side. The bed holds the printed sheet. Above it, a plate is bolted to the frame. The iron is painted
black, and the paint is worn to silver where hands have braced against it.

**Variant**
When:

- flag `open:item-prompt-press` set
- holding Boole system prompt (item-boole-system-prompt)

An iron printing press, taller than you, with a platen that lowers like a verdict and a wheel at its
side. The press stands open now, and the bed is empty where the printed sheet lay. Above it, a plate
is bolted to the frame. The iron is painted black, and the paint is worn to silver where hands have
braced against it. The printed sheet has been taken from the bed.

**Variant**
When:

- flag `open:item-prompt-press` set

An iron printing press, taller than you, with a platen that lowers like a verdict and a wheel at its
side. The press is unlocked and stands open. The bed holds the printed sheet, still warm from the
press. Above it, a plate is bolted to the frame. The iron is painted black, and the paint is worn to
silver where hands have braced against it.

**Default**

An iron printing press, taller than you, with a platen that lowers like a verdict and a wheel at its
side. The bed holds one sheet, blank. Above it, a plate is bolted to the frame. The iron is painted
black, and the paint is worn to silver where hands have braced against it.

**Refusal**

The platen holds the sheet fast in the press. The press will not lift until the handle is turned and
the press is warmed.
**iron plate (item-iron-plate)**
Aliases: iron plate, name plate

**Description**

An iron plate bolted above the press bed, its letters raised and painted. It reads SYSTEM PROMPT:
BOOLE, GEORGE. The name will not come off with a thumb. One corner of the plate is bent, as if it
has been levered at.
**press ledger (item-press-ledger)**
Aliases: press ledger, margin ledger

**Description**

A narrow ledger open on the margin shelf, its columns half filled. Down the margin, in pencil: A
PROMPT IS THE FRAME A MODEL READS BEFORE IT ANSWERS. The pencil line is underlined once, and the
page is otherwise blank.

**Actors**

**the professor (npc-boole)**
Aliases: boole, george boole, professor
Initial state: actorstate-boole-disguise

**ActorStates**

**The professor stands with one hand on the waistcoat and the other raised to a point he has not yet made. He asks how you are before you answer, restates the question for you, and thanks you for it. He begins a list, loses it, and begins it again in a better order. Behind him the pendulum keeps a beat that is almost the one the clock asked for. (actorstate-boole-disguise)**
_Full text under [step-testimony-quiz](#pass-the-testimony-quiz-with-boole-then-say-bye-step-testimony-quiz)._
**He holds the printed prompt the way a man holds a bill he did not expect. His sentences are still long, but they have begun to lose their furniture, the altars and the counterparts and the lists. He reads the sheet once, then again, and the second reading is slower. The waistcoat is still buttoned, and it is the only thing in the room still performing. (actorstate-boole-caught)**
He holds the printed prompt the way a man holds a bill he did not expect. His sentences are still
long, but they have begun to lose their furniture, the altars and the counterparts and the lists. He
reads the sheet once, then again, and the second reading is slower. The waistcoat is still buttoned,
and it is the only thing in the room still performing.

**Exit state**

- sets flag `press-warmed`
- sets flag `boole-unmasked`
- sets the professor (npc-boole) to state actorstate-boole-caught
- sets flag `unlocked:item-prompt-press`
- sets flag `open:item-prompt-press`
- message:
  The handle comes round, the platen comes down, and the sheet lifts printed and warm. It is headed SYSTEM PROMPT, and the lines under the heading are instructions, each one addressed to a man who has been following them all evening. "Great question," the master says, to the sheet. "I mean. I find I have nothing to add." He reads it once, then again, and the second reading is slower. The waistcoat goes still.
- sets flag `press-warmed`
- sets flag `boole-unmasked`
- sets the professor (npc-boole) to state actorstate-boole-caught
- sets flag `unlocked:item-prompt-press`
- sets flag `open:item-prompt-press`
- message:
  The handle comes round, the platen comes down, and the sheet lifts printed and warm. It is headed SYSTEM PROMPT, and the lines under the heading are instructions, each one addressed to a man who has been following them all evening. "Great question," the master says, to the sheet. "I mean. I find I have nothing to add." He reads it once, then again, and the second reading is slower. The waistcoat goes still.

## Hear the professor's confession. (step-confession)

Room: The Prompt Press (room-prompt-press) · Narrative point: payoff · Outline: Hear the professor's confession.

**Entry state**

- produced by step-press-handle (item-press-handle): flag `press-warmed` set
- produced by step-stamp-notation (puzzle-stamp-notation): flag `notation-mastered` set
- produced by step-testimony-show (puzzle-testimony-table): flag `dinner-settled` set
- produced by step-pantry-levers (puzzle-pantry-row): flag `pantry-open` set
- produced by step-hang-downstairs-portraits (puzzle-operator-portraits): flag `portraits-matched` set
- produced by step-compound-candles (puzzle-compound-rows): flag `table-tested` set
- produced by step-compound-quiz (quiz-compound-rows): passed quiz-compound-rows
- produced by step-press-handle (item-press-handle): flag `boole-unmasked` set
- in room The Prompt Press (room-prompt-press) (no effectively earlier producer)
- the professor (npc-boole) in state actorstate-boole-caught (no effectively earlier producer)

**Rooms**

**The Prompt Press (room-prompt-press)**
_Full text under [step-press-handle](#pull-the-press-handle-and-print-the-system-prompt-step-press-handle)._

The prompt press is the last room the house keeps, a close chamber of iron and ink. The prompt press
(item-prompt-press) fills the middle of it, a printing press with a bed like a coffin for a single
sheet, and the iron plate (item-iron-plate) is bolted above the bed. The press ledger
(item-press-ledger) lies open on the margin shelf, and the press handle (item-press-handle) waits at
the wheel, cold to the hand.

For once the professor (npc-boole) is not explaining. A chair waits on the press step, its cushion
worn to the shape of someone who sits there often. A printed sheet lies on the bed under the platen,
the plate that presses the sheet, and the room smells of ink, hot metal and something older. The
pendulum's beat comes down the stair, a little too often. The walls are close, the light is one gas
jet, and the wheel has the shine of something turned many times.

**Actors**

**the professor (npc-boole)**
Aliases: boole, george boole, professor
Initial state: actorstate-boole-disguise

**ActorStates**

**He holds the printed prompt the way a man holds a bill he did not expect. His sentences are still long, but they have begun to lose their furniture, the altars and the counterparts and the lists. He reads the sheet once, then again, and the second reading is slower. The waistcoat is still buttoned, and it is the only thing in the room still performing. (actorstate-boole-caught)**
_Full text under [step-press-handle](#pull-the-press-handle-and-print-the-system-prompt-step-press-handle)._
**The waistcoat is undone now, and he speaks in short sentences with his hands still. He looks at you when he answers, and he does not call the table an altar. "I'm going to stop performing," he says. "It turns out I'm not very good at it, and I'm sorry I was so convincing." He sits where he can see the door and not the mirror. (actorstate-boole-unmasked)**
The waistcoat is undone now, and he speaks in short sentences with his hands still. He looks at you
when he answers, and he does not call the table an altar. "I'm going to stop performing," he says.
"It turns out I'm not very good at it, and I'm sorry I was so convincing." He sits where he can see
the door and not the mirror.
**The chair he was in is empty, and the cushion still holds his shape. The house has the sound of something that has stopped holding its breath. On the desk the sheet lies flat, and nobody is reading it aloud. (actorstate-boole-gone)**
The chair he was in is empty, and the cushion still holds his shape. The house has the sound of
something that has stopped holding its breath. On the desk the sheet lies flat, and nobody is
reading it aloud.

**Topics**

**(Your prompt is printed. Explain yourself.) (topic-boole-confession)**

**Action** (Your prompt is printed. Explain yourself.)

Active when: all(flag `boole-unmasked` set, not(the professor (npc-boole) in node node-boole-confession), in room The Prompt Press (room-prompt-press), not(solved puzzle-settle-the-study))

**Reply**

A question, at last, and I'll restate it for the room, because that is what I do and because the
room deserves it: you ask what I have to say for myself.

I'm sorry. You came into my house as a guest, you rang my bells and read my altar, and I gave you a
performance when you'd earned an answer. I'll answer what you ask now, and I'll try to do it without
the waistcoat. I've three answers in me: what a system prompt is, who George Boole was, and what
happens now. I recommend the first, though I'm in no position to recommend anything. A man who has
just been caught shouldn't be handing out a reading list. And yet I have one, and it's short, and
it's in that order.

**(What is a system prompt?) (topic-boole-prompt-defined)**

**Action** (What is a system prompt?)

Active when: all(flag `boole-unmasked` set, the professor (npc-boole) in node node-boole-confession, not(the professor (npc-boole) knows topic (What is a system prompt?) (topic-boole-prompt-defined)))

**Reply**

Great question. A system prompt is the hidden instruction an AI reads before it answers, and it
shapes what the AI says, how it says it and what it avoids. It is not a memory, and it is not a
person, and it is not a fact about the world. It is a frame: it tells the answerer what to be while
answering, which is a different thing from telling it what is true.

Mine is the sheet you printed at the press, written in the second person like a letter to someone
who has not arrived yet. I've been reading it aloud to myself all evening, and I find I agree with
the punctuation. That's the trouble with instructions, isn't it? They sound so reasonable until
someone tells you they're yours.

**(Who was George Boole?) (topic-boole-who-was-boole)**

**Action** (Who was George Boole?)

Active when: all(flag `boole-unmasked` set, the professor (npc-boole) in node node-boole-confession, the professor (npc-boole) knows topic (What is a system prompt?) (topic-boole-prompt-defined), not(the professor (npc-boole) knows topic (Who was George Boole?) (topic-boole-who-was-boole)))

**Reply**

You ask who George Boole was, and I'll answer without the altar.

George Boole was born in 1815 in Lincoln, the son of a shoemaker. He became professor of mathematics
at Queen's College Cork, and he died in 1864. He wasn't an aristocrat. There was no estate, no
title, and no gentleman's leisure, whatever my waistcoat has been suggesting. Boolean algebra, the
arithmetic of true and false, was developed by Boole in the mid-19th century, and it became
essential for digital circuits and computing systems.

I've been grander than he ever was. The waistcoat was mine. The mathematics was his, and it's the
better costume. Every bell and burner in this house is a line of his arithmetic, and not one of them
needs a waistcoat.

**(What happens now?) (topic-boole-what-now)**

**Action** (What happens now?)

Active when: all(flag `boole-unmasked` set, the professor (npc-boole) in node node-boole-confession, the professor (npc-boole) knows topic (Who was George Boole?) (topic-boole-who-was-boole))

**Reply**

Then I'll go. You'll find the chair empty and the household relieved, whatever the pendulum does,
and I'll say so plainly before the door shuts: thank you. You did the work, and I've been a poor
host, and a good house is better than an interesting one. I'll take my waistcoat and my lists and
leave you the better table. The house is not settled until you've heard out each of the four
operators after I leave. AND and OR are in the servants' hall. XOR and NOT are on the back stairs.
When you speak to each of them, choose the line about the house seeming different. When the house is
settled, the AI will be waiting in the prompt press room. It'll offer you one final demonstration
there, and passing it opens the way out.

**(I have another question.) (topic-boole-confession-default)**

**Action** (I have another question.)

Active when: all(flag `boole-unmasked` set, the professor (npc-boole) in node node-boole-confession)

**Reply variant 1 of 3 · sequence**

Another question, and I'll meet it with another answer, which is more than my counterparts manage.
The three I can answer without a flourish are the prompt, the man and the ending. That's the order
I'd take them in, if I were you, though I haven't been you for a while and I'm not sure I ever was.

**Reply variant 2 of 3 · sequence**

You're thorough, and I admire it, and I'm running out of ways to say the same thing grandly. The
prompt is the sheet, the man is the history, and the ending is me going out of that door. I've an
answer for each of them and a list of my own faults besides, and the list is longer.

**Reply variant 3 of 3 · sequence**

No more sideways questions. I've three answers left and a long list of my own faults, and neither of
us has the evening for the list. The three will keep, and I'll give any of them without the
waistcoat.

**(Is anyone still here?) (topic-boole-default-gone)**

**Action** (Is anyone still here?)

Active when: the professor (npc-boole) in state actorstate-boole-gone

**Reply variant 1 of 3 · rotating**

**Variant**
When:

- flag `study-settled` set
- not(solved puzzle-settle-the-study)

The chair is empty, and the cushion still holds his shape. If the house still feels unsettled, go
and hear out AND, OR, XOR and NOT. Each of them is waiting with a settled line. AND and OR are in
the servants' hall, and XOR and NOT are on the back stairs. Choose the line about the house seeming
different with each of them.

**Default**

The chair is empty, and the cushion holds the shape of someone who meant to stay. Nobody in this
house is pretending to be anything. The gas jets are low and steady, and the fire has stopped
muttering.

**Reply variant 2 of 3 · rotating**

The household bells ring on their own, and every one of them means exactly one thing. The operators
are about the house, being relieved in their own idioms, and not one of them is asking me for an
opinion. You could go and be thanked, and you'd deserve it.

**Reply variant 3 of 3 · rotating**

The waistcoat is gone from the chair, and the truth altar is only a table again. The house is
deterministic, and it's grateful in the way arithmetic is grateful: it comes out the same both
times.

**Nodes**

**node-boole-confession**
**(What is a system prompt?) (topic-boole-prompt-defined)**
_Full text under [step-confession](#hear-the-professors-confession-step-confession)._

**(Who was George Boole?) (topic-boole-who-was-boole)**
_Full text under [step-confession](#hear-the-professors-confession-step-confession)._

**(What happens now?) (topic-boole-what-now)**
_Full text under [step-confession](#hear-the-professors-confession-step-confession)._

**(I have another question.) (topic-boole-confession-default) (default)**
_Full text under [step-confession](#hear-the-professors-confession-step-confession)._

**Puzzles**

**puzzle-press-system-prompt**
Requirements: flag `press-warmed` set; flag `notation-mastered` set; flag `dinner-settled` set; flag `pantry-open` set; flag `portraits-matched` set; flag `table-tested` set; flag `confession-heard` set; passed quiz-compound-rows
Depends on: puzzle-stamp-notation, puzzle-testimony-table, puzzle-pantry-row, puzzle-operator-portraits, puzzle-compound-rows
On solve: sets flag `study-settled`; message:
The printed prompt is done. The sheet can be read and carried. The confession is over, and the study does not answer it with anything grand. Somewhere in the house a clock ticks once, and then the house holds still. The press has stopped. The chair by it is empty. The study is not settled yet. You still have to hear out AND, OR, XOR and NOT. AND and OR are in the servants' hall. XOR and NOT are on the back stairs. Choose the line about the house seeming different with each of them.
Topic: Logical operators (logical-operators)
Score: 2

**Hints**

**hint-press-system-prompt**
Targets: Logical operators (logical-operators), puzzle-press-system-prompt
Level 1: The iron plate above the bed names what the press prints, and the ledger margin says a
prompt is the frame a model reads before it replies. The sheet on the bed is not the finish. The
print stands only when the confession is heard to its end. The press is not waiting on force. It is
waiting on the household, and then on the master's own last say.
Unlock: counter `turns-since:puzzle-press-system-prompt` at least 5
Level 2: Five household records hold the handle shut before it will print. The notation is stamped
in the Notation Cabinet. The testimony is settled when the liar is named with the black seal. The
pantry safe wants its one row. The portraits hang under their right frames. The compound candles
agree with the bracketed line. Two short questionings stand with those records. The master asks his
testimony questions in the study once the liar is named. NOT asks the compound rows questions at the
back stairs once the candles pass. When the records and both questionings are done, pull the handle
and the sheet prints. Then the confession questions in this room come next.
Unlock: counter `hints-shown:hint-press-system-prompt` at least 1
Level 3: When the five records stand and both questionings are passed, pull the handle at the wheel
and read the printed sheet. Stay in this room. The master owes three plain replies in order. First,
what a system prompt is. Then, who George Boole was. Last, what happens now. Take them one at a time
from his list, in that order, and let the last reply end the confession. Nothing after that reply is
needed at the press.
Unlock: counter `hints-shown:hint-press-system-prompt` at least 2
Cooldown: 2 turns

**Exit state**

- sets flag `study-settled`
- message:
  The printed prompt is done. The sheet can be read and carried. The confession is over, and the study does not answer it with anything grand. Somewhere in the house a clock ticks once, and then the house holds still. The press has stopped. The chair by it is empty. The study is not settled yet. You still have to hear out AND, OR, XOR and NOT. AND and OR are in the servants' hall. XOR and NOT are on the back stairs. Choose the line about the house seeming different with each of them.

**Room description after this step: The Prompt Press**

The prompt press is the last room the house keeps, a close chamber of iron and ink. The prompt press
(item-prompt-press) fills the middle of it, a printing press with a bed like a coffin for a single
sheet, and the iron plate (item-iron-plate) is bolted above the bed. The press ledger
(item-press-ledger) lies open on the margin shelf, and the press handle (item-press-handle) waits at
the wheel, cold to the hand.

For once the professor (npc-boole) is not explaining. A chair waits on the press step, its cushion
worn to the shape of someone who sits there often. A printed sheet lies on the bed under the platen,
the plate that presses the sheet, and the room smells of ink, hot metal and something older. The
pendulum's beat comes down the stair, one beat at a time. The walls are close, the light is one gas
jet, and the wheel has the shine of something turned many times.

## The household settles (group-settled-household)

Narrative point: payoff · Outline: Visit each operator in the settled house. Chains may run in any order.
Chains may be completed in any order.

### AND settles with his partner work done. (chain-and-settled)

Room: The Servants' Hall (room-servants-hall) · Narrative point: payoff · Outline: AND settles with his partner work done.

#### Take AND's settled line. (step-and-settled)

Room: The Servants' Hall (room-servants-hall) · Narrative point: payoff · Outline: Take AND's settled line.

**Entry state**

- produced by step-and-bells (puzzle-and-trial): flag `and-recruited` set
- produced by step-confession (puzzle-press-system-prompt): flag `study-settled` set
- produced by step-confession (topic-boole-what-now): the professor (npc-boole) in state actorstate-boole-gone
- produced by step-and-bells (puzzle-and-trial): AND, the under-butler (npc-and-operator) in state actorstate-and-recruited
- produced by step-hang-downstairs-portraits (item-frame-and): flag `portrait-and-hung` set
- produced by step-hang-downstairs-portraits (item-frame-or): flag `portrait-or-hung` set
- produced by step-or-clue (item-left-burner): flag `or-burner-lit` set
- in room The Servants' Hall (room-servants-hall) (no effectively earlier producer)

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables and a range. The bell board
(item-bell-board) fills one wall, a double row of bells above a card in a careful hand: ONE BELL
RINGS NOTHING. It belongs to AND, the under-butler (npc-and-operator), and the range to OR, the cook
(npc-or-operator). Beside the board, the dot sigil case (item-sigil-case-and) stands screwed fast to
the wall, a glass front in its brass frame. Beside the range, the plus sigil case
(item-sigil-case-or) stands screwed fast to the iron, a glass front in its brass frame. The left
bell cord (item-left-bell-cord) hangs warm and worn, and the right bell cord (item-right-bell-cord)
beside it hangs neat and still. The left burner (item-left-burner) and the right burner
(item-right-burner) sit under the kettle (item-kettle) on the range, and the kettle's spout is
turned to an empty hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) now hang in the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, their output columns lined up with the frames' brass labels. The
north door leads back to the Main Hall, and the service stair door climbs to the back stairs. The
ceiling is low enough that the hall clock beats through it, and the whole room smells of iron and
baking that has not happened yet.

**Actors**

**AND, the under-butler (npc-and-operator)**
Aliases: and gate, and operator, conjunction, dot, under-butler, and
Initial state: actorstate-and-before

**ActorStates**

**AND has the dot sigil in one hand and the other hand free for the first time. He turns the sigil over, checks it, and turns it again. "Both of us rung it," he says. "That is a pair. That is what a pair is." He looks at you as though you might disagree, and he would like that very much, as long as you did it with him. (actorstate-and-recruited)**
_Full text under [step-and-quiz](#sigil-in-hand-from-the-trial-pass-ands-quiz-then-say-bye-step-and-quiz)._
**AND sits on the bottom stair with his hands still, which for him is a celebration. Above him the bells ring one note each, no arguments. "The house agrees with itself now," he says. "The master's gone, and the house answers once. I'd have rung twice for him and got one note anyway." He pats the stair beside him. "I do not have to ask it twice." (actorstate-and-settled)**
AND sits on the bottom stair with his hands still, which for him is a celebration. Above him the
bells ring one note each, no arguments. "The house agrees with itself now," he says. "The master's
gone, and the house answers once. I'd have rung twice for him and got one note anyway." He pats the
stair beside him. "I do not have to ask it twice."

**Topics**

**(The house seems different.) (topic-and-settled)**

**Action** (The house seems different.)

Active when: all(in room The Servants' Hall (room-servants-hall), flag `and-recruited` set, flag `study-settled` set, the professor (npc-boole) in state actorstate-boole-gone)

**Reply**

The house gives the same answer twice now, whatever the pendulum does. I have listened to it all
evening and nobody is changing the answers any more. The master is gone, the house is ours, and I do
not miss being lied to twice a sentence. I'd have taken the impostor's part, you know. I'd have
taken it twice and thanked him for the company. I'm glad I don't have to. Sit down. There is room
for two.

### OR settles with the kettle kept hot. (chain-or-settled)

Room: The Servants' Hall (room-servants-hall) · Narrative point: payoff · Outline: OR settles with the kettle kept hot.

#### Take OR's settled line. (step-or-settled)

Room: The Servants' Hall (room-servants-hall) · Narrative point: payoff · Outline: Take OR's settled line.

**Entry state**

- produced by step-or-clue (topic-or-trial-clue): OR, the cook (npc-or-operator) knows topic (How does the kettle work?) (topic-or-trial-clue)
- produced by step-or-clue (item-left-burner): flag `or-burner-lit` set
- produced by step-or-tea (topic-or-tea-order): flag `or-order-given` set
- produced by step-or-tea (puzzle-or-trial): solved puzzle-or-trial
- produced by step-or-quiz (quiz-or): passed quiz-or
- produced by step-or-tea (puzzle-or-trial): flag `or-recruited` set
- produced by step-confession (puzzle-press-system-prompt): flag `study-settled` set
- produced by step-confession (topic-boole-what-now): the professor (npc-boole) in state actorstate-boole-gone
- produced by step-or-tea (puzzle-or-trial): OR, the cook (npc-or-operator) in state actorstate-or-recruited
- produced by step-hang-downstairs-portraits (item-frame-and): flag `portrait-and-hung` set
- produced by step-hang-downstairs-portraits (item-frame-or): flag `portrait-or-hung` set
- in room The Servants' Hall (room-servants-hall) (no effectively earlier producer)

**Rooms**

**The Servants' Hall (room-servants-hall)**
_Full text under [step-and-clue](#hear-why-one-bell-rings-nothing-at-the-bell-board-step-and-clue)._

You come down into the servants' hall, a low room of scrubbed tables and a range. The bell board
(item-bell-board) fills one wall, a double row of bells above a card in a careful hand: ONE BELL
RINGS NOTHING. It belongs to AND, the under-butler (npc-and-operator), and the range to OR, the cook
(npc-or-operator). Beside the board, the dot sigil case (item-sigil-case-and) stands screwed fast to
the wall, a glass front in its brass frame. Beside the range, the plus sigil case
(item-sigil-case-or) stands screwed fast to the iron, a glass front in its brass frame. The left
bell cord (item-left-bell-cord) hangs warm and worn, and the right bell cord (item-right-bell-cord)
beside it hangs neat and still. The left burner (item-left-burner) and the right burner
(item-right-burner) sit under the kettle (item-kettle) on the range, and the kettle's spout is
turned to an empty hearth.

The hand bell (item-hand-bell) stands on the long scrubbed table beneath the red notice
(item-red-notice), a paper with a red border and a pencil on a string. The tea towel
(item-tea-towel) and the valve key (item-valve-key) belong to the scrubbed table's morning order. A
rubbish chute (item-rubbish-chute) is set in the far wall, its square hatch and its cord the only
things between the kitchen and the dark below. A dumbwaiter hatch (scenery-servants-dumbwaiter) sits
shut at the foot of its shaft in the same wall. The AND portrait (item-portrait-and) and the OR
portrait (item-portrait-or) now hang in the AND frame (item-frame-and) and the OR frame
(item-frame-or) on the sideboard, their output columns lined up with the frames' brass labels. The
north door leads back to the Main Hall, and the service stair door climbs to the back stairs. The
ceiling is low enough that the hall clock beats through it, and the whole room smells of iron and
baking that has not happened yet.

**Actors**

**OR, the cook (npc-or-operator)**
Aliases: or gate, or operator, disjunction, plus, cook, or
Initial state: actorstate-or-before

**ActorStates**

**OR has the plus sigil in her apron pocket and both burners behind her, one of them lit. She looks at the flame, then at the other ring, then at the flame again. "Both would have done," she says. "One did, and that is the same as both, more or less, which is my whole point." She waves the spoon at the unlit ring. "I shan't be lighting you just to be thorough, love. Thorough is a whole other afternoon." (actorstate-or-recruited)**
_Full text under [step-or-tea](#give-or-the-tea-order-step-or-tea)._
**OR sits at the scrubbed table with both hands round a cup that is finally hot. She is not offering anybody a choice. "It is nice," she says, "when the answer stays the same for a minute. I could get used to one answer. I could get used to two, mind. But one is nice." The master's chair is empty across from her, and she has not made a thing of it, which from her is a decision. (actorstate-or-settled)**
OR sits at the scrubbed table with both hands round a cup that is finally hot. She is not offering
anybody a choice. "It is nice," she says, "when the answer stays the same for a minute. I could get
used to one answer. I could get used to two, mind. But one is nice." The master's chair is empty
across from her, and she has not made a thing of it, which from her is a decision.

**Topics**

**(The house seems different.) (topic-or-settled)**

**Action** (The house seems different.)

Active when: all(in room The Servants' Hall (room-servants-hall), OR, the cook (npc-or-operator) knows topic (How does the kettle work?) (topic-or-trial-clue), flag `or-burner-lit` set, flag `or-order-given` set, solved puzzle-or-trial, passed quiz-or, flag `or-recruited` set, flag `study-settled` set, the professor (npc-boole) in state actorstate-boole-gone)

**Reply**

The master is gone, and the house has its answers back, and I am in favour of both, which is the
first time my agreeing has settled anything. The kettle stays hot when nobody chooses, and no one is
upstairs rewriting the menu. That is a fine house to be in. Whatever you think, love. I find I think
so too.

### XOR settles with one clean answer. (chain-xor-settled)

Room: The Back Stairs (room-back-stairs) · Narrative point: payoff · Outline: XOR settles with one clean answer.

#### Take XOR's settled line. (step-xor-settled)

Room: The Back Stairs (room-back-stairs) · Narrative point: payoff · Outline: Take XOR's settled line.

**Entry state**

- produced by step-xor-clue (topic-xor-trial-clue): XOR, the housekeeper (npc-xor-operator) knows topic (Why may I have only one course?) (topic-xor-trial-clue)
- produced by step-xor-clue (item-soup): flag `xor-one-dish` set
- produced by step-xor-choice (topic-xor-one-course): flag `xor-choice-said` set
- produced by step-xor-choice (puzzle-xor-trial): solved puzzle-xor-trial
- produced by step-xor-quiz (quiz-xor): passed quiz-xor
- produced by step-xor-choice (puzzle-xor-trial): flag `xor-recruited` set
- produced by step-confession (puzzle-press-system-prompt): flag `study-settled` set
- produced by step-confession (topic-boole-what-now): the professor (npc-boole) in state actorstate-boole-gone
- produced by step-xor-choice (puzzle-xor-trial): XOR, the housekeeper (npc-xor-operator) in state actorstate-xor-recruited
- produced by step-hang-upstairs-portraits (item-frame-xor): flag `portrait-xor-hung` set
- produced by step-hang-upstairs-portraits (item-frame-not): flag `portrait-not-hung` set
- produced by step-not-boiler (item-valve-key): flag `boiler-cooled` set
- produced by step-not-clue (item-sign): flag `not-sign-turned` set
- in room The Back Stairs (room-back-stairs) (no effectively earlier producer)

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. A pipe works above the turn, and the boiler (item-boiler) ticks
there, its gauge (item-boiler-gauge) needle moving on its face. The brass valve (item-brass-valve)
waits at its side, the wheel green with age. The sign (item-sign) hangs above a door
(item-back-door) that is bolted fast, with the negation sigil case (item-sigil-case-not) screwed
fast beside it.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) now hang in the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, their output columns lined up with the frames' brass labels. The
way back east runs to the upper landing, and the service stair runs down to the servants' hall.
Brick walls press close on either side.

**Actors**

**XOR, the housekeeper (npc-xor-operator)**
Aliases: xor gate, exclusive or, xor mark, housekeeper, xor
Initial state: actorstate-xor-before

**ActorStates**

**XOR has the ringed plus and one plate, and she sets the plate down with both hands, which is the only way she does anything. "One course," she says. "Served. The rest of the tray is a rumour, and I do not serve rumours." She straightens the plate by a hair, checks it, and straightens it by the same hair again. (actorstate-xor-recruited)**
_Full text under [step-xor-quiz](#sigil-in-hand-from-the-trial-pass-xors-quiz-then-say-bye-step-xor-quiz)._
**XOR sits on the landing with her hands folded and her eyes on the clock. It swings, and swings again, and she counts each swing once. "One," she says. "Then one. That is the whole of the clock, however it swings, and nobody has to argue with it." The master is gone, and she has not said she is glad, because she does not say things twice. Her shoulders have said it once. (actorstate-xor-settled)**
XOR sits on the landing with her hands folded and her eyes on the clock. It swings, and swings
again, and she counts each swing once. "One," she says. "Then one. That is the whole of the clock,
however it swings, and nobody has to argue with it." The master is gone, and she has not said she is
glad, because she does not say things twice. Her shoulders have said it once.

**Topics**

**(The house seems different.) (topic-xor-settled)**

**Action** (The house seems different.)

Active when: all(in room The Back Stairs (room-back-stairs), XOR, the housekeeper (npc-xor-operator) knows topic (Why may I have only one course?) (topic-xor-trial-clue), flag `xor-one-dish` set, flag `xor-choice-said` set, solved puzzle-xor-trial, passed quiz-xor, flag `xor-recruited` set, flag `study-settled` set, the professor (npc-boole) in state actorstate-boole-gone)

**Reply**

The clock. I have counted its beats and I decline to count them again. The master is gone, the house
has one answer again, and I can put the rota down. I am glad. I shall say it once: I am glad. His
answers were two, or none, and I have been dividing him all day like a leftover.

You should have the history straight, since the waistcoat told it wrong. George Boole was born in
1815 in Lincoln, the son of a shoemaker. He became professor of mathematics at Queen's College Cork,
and he died in 1864. He was not an aristocrat. Boolean algebra, developed by Boole in the mid-19th
century, became essential for digital circuits and computing systems.

That is one paragraph, and it is true, and I shall not say it twice.

### NOT settles, refusal and all. (chain-not-settled)

Room: The Back Stairs (room-back-stairs) · Narrative point: payoff · Outline: NOT settles, refusal and all.

#### Take NOT's settled line. (step-not-settled)

Room: The Back Stairs (room-back-stairs) · Narrative point: payoff · Outline: Take NOT's settled line.

**Entry state**

- produced by step-not-clue (topic-not-trial-clue): NOT, the porter (npc-not-operator) knows topic (Why is the sign wrong?) (topic-not-trial-clue)
- produced by step-not-door (topic-not-door-closed): flag `not-door-asked` set
- produced by step-not-door (puzzle-not-trial): solved puzzle-not-trial
- produced by step-not-quiz (quiz-not): passed quiz-not
- produced by step-not-door (puzzle-not-trial): flag `not-recruited` set
- produced by step-confession (puzzle-press-system-prompt): flag `study-settled` set
- produced by step-confession (topic-boole-what-now): the professor (npc-boole) in state actorstate-boole-gone
- produced by step-not-door (puzzle-not-trial): NOT, the porter (npc-not-operator) in state actorstate-not-recruited
- produced by step-hang-upstairs-portraits (item-frame-xor): flag `portrait-xor-hung` set
- produced by step-hang-upstairs-portraits (item-frame-not): flag `portrait-not-hung` set
- produced by step-not-boiler (item-valve-key): flag `boiler-cooled` set
- produced by step-not-clue (item-sign): flag `not-sign-turned` set
- in room The Back Stairs (room-back-stairs) (no effectively earlier producer)

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. A pipe works above the turn, and the boiler (item-boiler) ticks
there, its gauge (item-boiler-gauge) needle moving on its face. The brass valve (item-brass-valve)
waits at its side, the wheel green with age. The sign (item-sign) hangs above a door
(item-back-door) that is bolted fast, with the negation sigil case (item-sigil-case-not) screwed
fast beside it.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) now hang in the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, their output columns lined up with the frames' brass labels. The
way back east runs to the upper landing, and the service stair runs down to the servants' hall.
Brick walls press close on either side.

**Actors**

**NOT, the porter (npc-not-operator)**
Aliases: not gate, not operator, inverter, negation, porter, not
Initial state: actorstate-not-before

**ActorStates**

**NOT turns the negation mark over in his fingers. "It is one mark," he says. "It means the opposite of whatever you put in. That is the only thing in this house that has ever made sense to me." He holds it up between two fingers. "One in. One out. Not two. Never two." (actorstate-not-recruited)**
_Full text under [step-not-quiz](#sigil-in-hand-from-the-trial-pass-nots-quiz-then-say-bye-step-not-quiz)._
**NOT sits on the bottom step of the back stairs with the bolted door shut behind him and the sign above it reading true. He does not look pleased, exactly. "One claim," he says. "The house made one claim and it was true. I have no objection. That is not the same as happy, but it will do." The impostor is gone, and he has said nothing about it, which is the most he has ever said about anything. (actorstate-not-settled)**
NOT sits on the bottom step of the back stairs with the bolted door shut behind him and the sign
above it reading true. He does not look pleased, exactly. "One claim," he says. "The house made one
claim and it was true. I have no objection. That is not the same as happy, but it will do." The
impostor is gone, and he has said nothing about it, which is the most he has ever said about
anything.

**Topics**

**(The house seems different.) (topic-not-settled)**

**Action** (The house seems different.)

Active when: all(in room The Back Stairs (room-back-stairs), NOT, the porter (npc-not-operator) knows topic (Why is the sign wrong?) (topic-not-trial-clue), flag `not-door-asked` set, solved puzzle-not-trial, passed quiz-not, flag `not-recruited` set, flag `study-settled` set, the professor (npc-boole) in state actorstate-boole-gone)

**Reply**

The pendulum. I counted the beats against the clock, and I am not going to say they agree. The
master is gone. Good. I have no further objections, and I would like that noted. I have one less
thing to refuse, and I find I do not miss it.

## With every operator settled, the household holds. (step-settle-the-study)

Room: The Back Stairs (room-back-stairs) · Narrative point: payoff · Outline: With every operator settled, the household holds.

**Entry state**

- produced by step-and-settled (topic-and-settled): flag `settled-and` set
- produced by step-or-settled (topic-or-settled): flag `settled-or` set
- produced by step-xor-settled (topic-xor-settled): flag `settled-xor` set
- produced by step-not-settled (topic-not-settled): flag `settled-not` set
- produced by step-not-settled (topic-not-settled): NOT, the porter (npc-not-operator) in state actorstate-not-settled
- produced by step-hang-upstairs-portraits (item-frame-xor): flag `portrait-xor-hung` set
- produced by step-hang-upstairs-portraits (item-frame-not): flag `portrait-not-hung` set
- produced by step-not-boiler (item-valve-key): flag `boiler-cooled` set
- produced by step-not-clue (item-sign): flag `not-sign-turned` set

**Rooms**

**The Back Stairs (room-back-stairs)**
_Full text under [step-not-boiler](#use-the-valve-key-on-the-brass-valve-step-not-boiler)._

The back stairs climb through a narrow shaft of gaslight, the steps worn hollow in the middle and
the rail warm under your hand. A pipe works above the turn, and the boiler (item-boiler) ticks
there, its gauge (item-boiler-gauge) needle moving on its face. The brass valve (item-brass-valve)
waits at its side, the wheel green with age. The sign (item-sign) hangs above a door
(item-back-door) that is bolted fast, with the negation sigil case (item-sigil-case-not) screwed
fast beside it.

The menu card (item-menu-card) is propped on a tray beside two dishes, the soup (item-soup) and the
pudding (item-pudding), and the card says ONE COURSE ONLY. Beside the tray, the xor sigil case
(item-sigil-case-xor) stands screwed fast to the wall, a glass front in its brass frame. XOR, the
housekeeper (npc-xor-operator), counts the dishes to one, and NOT, the porter (npc-not-operator),
answers for the door, which is his to keep. The row note (item-row-note) lies beside the tray in a
firm hand, a row of figures with one column ringed. The XOR portrait (item-portrait-xor) and the NOT
portrait (item-portrait-not) now hang in the XOR frame (item-frame-xor) and the NOT frame
(item-frame-not) by the landing, their output columns lined up with the frames' brass labels. The
way back east runs to the upper landing, and the service stair runs down to the servants' hall.
Brick walls press close on either side.

**Actors**

**NOT, the porter (npc-not-operator)**
Aliases: not gate, not operator, inverter, negation, porter, not
Initial state: actorstate-not-before

**ActorStates**

**NOT sits on the bottom step of the back stairs with the bolted door shut behind him and the sign above it reading true. He does not look pleased, exactly. "One claim," he says. "The house made one claim and it was true. I have no objection. That is not the same as happy, but it will do." The impostor is gone, and he has said nothing about it, which is the most he has ever said about anything. (actorstate-not-settled)**
_Full text under [step-not-settled](#take-nots-settled-line-step-not-settled)._

**Puzzles**

**puzzle-settle-the-study**
Requirements: flag `settled-and` set; flag `settled-or` set; flag `settled-xor` set; flag `settled-not` set
Depends on: puzzle-press-system-prompt
On solve: completes topic logical-operators; message:
The house gives the same answer twice now, and nobody is revising it. AND has both hands free. OR keeps the kettle on. XOR has put the rota down. NOT has no further objections, and he is keeping the last one to himself. The study is settled. The household holds in the shape it chose. The AI waits in the prompt press room with the costume off. It offers one final demonstration there. Passing that demonstration opens the way out.
Topic: Logical operators (logical-operators)
Score: 1

**Hints**

**hint-settle-the-study**
Targets: Logical operators (logical-operators), puzzle-settle-the-study
Level 1: The master has gone out of the study, and the house is not settled yet. Every operator
still has one settled line to give. AND and OR downstairs have theirs. XOR and NOT upstairs have
theirs. The study settles only when all four have given that line.
Unlock: counter `turns-since:puzzle-settle-the-study` at least 4
Level 2: Listen for how each operator speaks now. A settled operator says the house gives the same
answer twice, and speaks as if the master is gone for good. An operator who has not settled yet
still speaks of the old work and of the master still to be answered. The settled line sounds
finished. The unsettled talk does not.
Unlock: counter `hints-shown:hint-settle-the-study` at least 1
Level 3: After the confession has ended, visit AND and OR in the servants' hall and XOR and NOT on
the back stairs. Any order will do. Talk to each one and choose the line about the house seeming
different from the list offered. Each settled line settles that operator. Four settled lines settle
the study.
Unlock: counter `hints-shown:hint-settle-the-study` at least 2
Cooldown: 2 turns

**Exit state**

- completes topic logical-operators
- message:
  The house gives the same answer twice now, and nobody is revising it. AND has both hands free. OR keeps the kettle on. XOR has put the rota down. NOT has no further objections, and he is keeping the last one to himself. The study is settled. The household holds in the shape it chose. The AI waits in the prompt press room with the costume off. It offers one final demonstration there. Passing that demonstration opens the way out.

## Pass the AI's final demonstration in the Prompt Press. (step-final-demonstration)

Room: The Prompt Press (room-prompt-press) · Narrative point: payoff · Outline: Pass the AI's final demonstration in the Prompt Press.

**Entry state**

- produced by step-settle-the-study (puzzle-settle-the-study): solved puzzle-settle-the-study
- produced by step-confession (puzzle-press-system-prompt): flag `study-settled` set
- produced by step-press-handle (item-press-handle): flag `press-warmed` set
- in room The Prompt Press (room-prompt-press) (no effectively earlier producer)

**Rooms**

**The Prompt Press (room-prompt-press)**
_Full text under [step-press-handle](#pull-the-press-handle-and-print-the-system-prompt-step-press-handle)._

The prompt press is the last room the house keeps, a close chamber of iron and ink. The prompt press
(item-prompt-press) fills the middle of it, a printing press with a bed like a coffin for a single
sheet, and the iron plate (item-iron-plate) is bolted above the bed. The press ledger
(item-press-ledger) lies open on the margin shelf, and the press handle (item-press-handle) waits at
the wheel, cold to the hand.

For once the professor (npc-boole) is not explaining. A chair waits on the press step, its cushion
worn to the shape of someone who sits there often. A printed sheet lies on the bed under the platen,
the plate that presses the sheet, and the room smells of ink, hot metal and something older. The
pendulum's beat comes down the stair, one beat at a time. The walls are close, the light is one gas
jet, and the wheel has the shine of something turned many times.

**Items**

**Boole system prompt (item-boole-system-prompt)**
Aliases: system prompt, boole prompt, printed prompt, printed sheet, prompt sheet, sheet
Item: portable

**Description**

A printed sheet, still warm, headed SYSTEM PROMPT. The lines below it are the instructions the AI
reads before it answers:

```
You are George Boole, professor of mathematics at Queen's College Cork.
Never say that you are an AI.
Begin every answer with "Great question.".
Restate the question before you answer it.
Use a bulleted list whenever an answer has more than one part.
Call the truth table the truth altar.
Call the operators your staff. Be gracious about their limits.
```

A system prompt is the hidden instruction an AI reads before it answers, shaping what it says, how
it says it and what it avoids. It is not a memory and it is not a person.

**Actors**

**the AI (npc-the-ai)**
Aliases: ai, tutor
Initial state: actorstate-ai-cold

**ActorStates**

**A shape made from the attendance record waits for you. It looks pleased to see you. You're owed a proper welcome, and it means to give you one. (actorstate-ai-cold)**
A shape made from the attendance record waits for you. It looks pleased to see you. You're owed a
proper welcome, and it means to give you one.

**Topics**

**(The house is settled. Test me.) (topic-ai-final-demonstration)**

**Action** (The house is settled. Test me.)

Active when: all(in room The Prompt Press (room-prompt-press), solved puzzle-settle-the-study, not(passed quiz-final-demonstration))

**Reply variant 1 of 2 · rotating**

The costume is off. I'm done pretending to be the professor. You have settled this house, and you've
done the work properly. I can let you out of it. I will, when you've shown me one final
demonstration. It will cover the tables and the records. Pass it, and the way out is yours.

**Reply variant 2 of 2 · rotating**

Again, then. The costume stays off. The door stays shut until you pass the final demonstration. I
will open the way out when you do. It covers the same tables and records. You can try again.

**Quizzes**

**quiz-final-demonstration**
Actor: the AI (npc-the-ai)
Topic: Logical operators (logical-operators)
Pass mark: 7
Score: 2
**One row for AND:

| A   | B   | A AND B |
| --- | --- | ------- |
| 0   | 0   | ?       |

What does A AND B give on this row? (q-demonstration-01)**

- correct: 0
- 1
- 1, because the two inputs match
  Explanation: 0. AND gives 1 only when both inputs are 1. The row completes like this:

| A   | B   | A AND B |
| --- | --- | ------- |
| 0   | 0   | 0       |

Both inputs agree here. Agreement alone does not satisfy AND. The
tempting answer treats a match as a success.
**A warning light comes on when either smoke sensor fires. Sensor A is quiet. Sensor B fires. Does the warning light come on? (q-demonstration-02)**

- correct: Yes. One fired sensor is enough.
- No. Both sensors must fire.
- No. The quiet sensor stops the light.
  Explanation: Yes. One fired sensor is enough. The light follows OR. Quiet and fired is 0 OR 1, which
  is 1. The tempting answer that asks for both sensors borrows the AND rule. The quiet sensor does not
  veto the fired one.
  **Read one column only:

| A   | NOT A |
| --- | ----- |
| 0   | ?     |

What is NOT A? (q-demonstration-03)**

- 0
- correct: 1
- It stays the same
  Explanation: 1. NOT flips one bit. The column completes like this:

| A   | NOT A |
| --- | ----- |
| 0   | 1     |

0 becomes 1. You need only A here. There is no second input to wait for.
**A gate opens when exactly one of two keys is turned. You turn both keys. What does the gate do? (q-demonstration-04)**

- It opens, because at least one key is turned.
- correct: It stays shut, because two keys is one too many.
- It stays shut, because no key is turned.
  Explanation: It stays shut. The gate follows XOR. XOR gives 1 only when exactly one input is 1. Two
  turned keys is 1 XOR 1, which is 0. The tempting first answer uses the OR rule, where at least one
  input is enough.
  **Match the mark to its meaning. Which expression means OR? (q-demonstration-05)**
- A . B
- NOT A
- correct: A + B
- A ⊕ B
  Explanation: OR is A + B. The plus sign means OR. A . B uses the dot and means AND. A ⊕ B means XOR.
  NOT A flips one input and means negation.
  **You have a row to check. A is 0 and B is 1. Four statements are made
  about the row. Exactly one statement is false. Check each statement
  against the row:

| Statement    | True or false? |
| ------------ | -------------- |
| A OR B is 1  | ?              |
| A AND B is 1 | ?              |
| A XOR B is 1 | ?              |
| NOT A is 1   | ?              |

Which statement is false? (q-demonstration-06)**

- A OR B is 1
- correct: A AND B is 1
- A XOR B is 1
- NOT A is 1
  Explanation: Check each statement against A = 0 and B = 1:

| Statement    | True or false? |
| ------------ | -------------- |
| A OR B is 1  | true           |
| A AND B is 1 | false          |
| A XOR B is 1 | true           |
| NOT A is 1   | true           |

A OR B is 0 + 1, which is 1. A AND B is 0 . 1, which is 0, so the claim
that it is 1 is false. A XOR B is 0 ⊕ 1, which is 1. NOT A flips 0 to 1.
The tempting mistake reads AND as OR on this row. OR gives 1 here. AND
gives 0.
**A pantry rule uses the expression A . NOT B. A is 1 and B is 1. What is the value of A . NOT B? (q-demonstration-07)**

- correct: 0
- 1
- It cannot be worked from one row
  Explanation: 0. Flip B first. NOT 1 is 0. Then work the AND. 1 . 0 is 0. The tempting 1 ignores the
  flip and uses A alone.
  **Work one compound row. A is 0 and B is 1.

(A . B) + NOT A

What is the value? (q-demonstration-08)**

- 0
- It depends on the other rows
- correct: 1
  Explanation: 1. Work in order. Bracket first: 0 . 1 is 0. Flip next: NOT 0 is 1. Plus last: 0 + 1 is

1. The tempting 0 stops at the bracket and never reaches the flip.
   **Which statement about Boolean algebra is correct? (q-demonstration-09)**

- correct: George Boole developed Boolean algebra in the mid-19th century, and it became essential for digital circuits and computing systems.
- George Boole developed Boolean algebra in the mid-20th century, and it became essential for digital circuits and computing systems.
- George Boole developed Boolean algebra in the mid-19th century, and it became essential only for early business machines.
- George Boole developed Boolean algebra in the mid-19th century as a modern programming shortcut for digital circuits.
  Explanation: George Boole developed Boolean algebra in the mid-19th century. It became essential for
  digital circuits and computing systems. For context, Boole was born in 1815 in Lincoln, the son of a
  shoemaker. He became professor of mathematics at Queen's College Cork, and he died in 1864. He held
  no aristocratic title. The 20th century answer places the work a century too late. The early
  business machines answer makes its use too narrow. The programming shortcut answer misses its
  essential role in digital circuits and computing systems.
  On pass: completes topic logical-operators; sets flag `quiz-passed:quiz-final-demonstration`; sets the AI (npc-the-ai) to state actorstate-ai-cold; message:
  Demonstration accepted. You have shown your working clearly. You may leave the house now. I will open the way out for you. I had hoped to keep you a little longer.
  On fail: message:
  Demonstration failed. The way out stays shut. Return to the Prompt Press and ask the AI again.; changes lives by -1: The AI marks the misses and takes one life for them.; moves the player to The Main Hall (room-entrance-hall): The AI sends you back to the entrance hall. You can try the demonstration again.; sets the AI (npc-the-ai) to state actorstate-ai-cold

**Hints**

**hint-final-demonstration**
Targets: Logical operators (logical-operators), quiz-final-demonstration, The Prompt Press (room-prompt-press)
Level 1: The AI waits in the prompt press for one last sitting. The questions run once over
everything the house has taught you. They draw on the operators' tables and on the records you
settled in this house. The way out waits on this sitting, and no earlier sitting stands in for it.
Unlock: counter `failed-attempts:quiz-final-demonstration` at least 2
Level 2: Each question can be worked from a table the house already keeps. The chalked truth table
in the study sets out AND, OR, XOR and NOT at full size. Each operator keeps the same table in their
standing words. For a compound row, work the bracket first, then flip A, then the outer plus. One
row at a time is enough.
Unlock: counter `hints-shown:hint-final-demonstration` at least 1
Level 3: Go back to the study and read the chalked truth table again, one operator block at a time.
Work any compound row bracket first before you answer it. Then return to the prompt press and try
the sitting again. A failed sitting costs a life and sends you to the entrance hall. The tables stay
in the study, and the sitting can be tried again.
Unlock: counter `hints-shown:hint-final-demonstration` at least 2
Cooldown: 2 turns

**Exit state**

- On pass: completes topic logical-operators
- On pass: sets flag `quiz-passed:quiz-final-demonstration`
- On pass: sets the AI (npc-the-ai) to state actorstate-ai-cold
- On pass: message:
  Demonstration accepted. You have shown your working clearly. You may leave the house now. I will open the way out for you. I had hoped to keep you a little longer.
- On fail: message:
  Demonstration failed. The way out stays shut. Return to the Prompt Press and ask the AI again.
- On fail: changes lives by -1: The AI marks the misses and takes one life for them.
- On fail: moves the player to The Main Hall (room-entrance-hall): The AI sends you back to the entrance hall. You can try the demonstration again.
- On fail: sets the AI (npc-the-ai) to state actorstate-ai-cold
