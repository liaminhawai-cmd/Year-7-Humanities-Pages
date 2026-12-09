# Ancient Australia word book: three options

A paper vocab booklet for Year 7 History. Each option is in this folder twice:
a short sample (`Word book sample A/B/C.pdf`) and the whole unit
(`Word book A/B/C - full unit.pdf`). Each has the same page 1 (the unit's
morpheme bank) and its own page 2 (how the book works, with a worked example).
A and C then go lesson by lesson (14 and 20 A4 portrait pages for the unit);
B drills week by week on landscape fold sheets (10 pages, five sheets printed on both sides). Page counts measured
in Word. Build the whole unit with `node build.js <template-dir> <out-dir> full`.

All three use the same data: the 67 words, parts, meanings and gap-fill
sentences of the unit's Vocab Hub (`Year-7-Humanities-Pages/history/batman/vocab-hub.html`),
pulled into `aus.json` by hand from the hub. `build.js` makes the three .docx
files; edit `aus.json` or `build.js` and rebuild, never the .docx.

## Decisions the samples make, which you may want to change

- **Tier tags are my call, not a master list.** 18 words are Tier 3 (topic
  words): Aboriginal, Dreaming, custodian, semi-nomadic, artefact, Country,
  kinship, Elder, songline, funerary, corroboree, archaeologist, excavation,
  ochre, sacred, era, chronological, myth-making. The other 49 are Tier 2. The
  tag is one field per word in `aus.json`.
- **Students never see the word "tier".** The page says *key words* (used in
  every subject) and *topic words* (this unit). Differentiation is in what each
  word asks for, not a label on the student.
- **Colours are the Year 7 History colours** (prefix blue, root orange, suffix
  green), as on the Vocab Hub and the weekly homework, not the ELC vocab-book
  colours. A hyphen marks the same split for anyone who cannot see colour.
- **The hub's lessons have 3 to 5 words, not 5 to 10.** To reach 5 to 10 per
  page, either pair lessons (2.1 + 2.2 is 8 words) or add the hub's "base"
  words (immigrant and the like) to each lesson.
- **Overlap with the weekly homework.** `history/homework/` already has four
  weekly rounds whose Part A is a morpheme build. The word book would either
  replace Part A or sit beside it. That is your call.

## Option A: one routine, two depths (closest to what you described)

Bank at the front, worked example on page 2, then each lesson:
- Key words: four boxes per word (parts and their meanings, meaning in my
  words, my sentence), then the gap fill.
- Topic words: write the word next to its meaning (word box with one decoy from
  another lesson), then the gap fill.
- Gap fill: the hub's own sentences, with decoys from earlier lessons in the
  word box. Any lesson word that appears inside another sentence is blanked too,
  so no sentence hands over an answer.
- Revision: Look, Say, Cover, Write, Check on page 2.

Pros
- Same four moves every lesson, so students stop learning the format and start
  learning the words (HITS 2, structuring lessons).
- Morphology does real work: students take the parts from the bank themselves.
- The gap fill and decoys mean a thoughtless attempt does worse.
- About half a page per lesson, so the full unit fits in about 10 to 12 pages
  if lessons are paired on a page.

Cons
- Most of the work is producing the word on the day it was taught. Nothing
  brings a word back a week later, so forgetting is not addressed unless the
  teacher adds review.
- Revision is described on page 2 but nothing in the lesson pages makes
  students do it.
- "Meaning in my words" can be copied from the hub. It only catches copying
  if someone reads it.

## Option B: fold and test, week by week (retrieval and spacing first)

Drilling is not done lesson by lesson. The unit is split into three parts of
about a week each, balanced by word count: Part 1 is Lessons 1.1 to 2.3
(23 words), Part 2 is 2.4 to 3.3 (23), Part 3 is 3.4 to 4.3 (21). Plus a mixed
whole-unit sheet: eight words from each part, dealt in turn (24 words).

Paper: landscape throughout, printed on both sides, five sheets (10 pages,
measured in Word). Sheet 1 is the bank (front) and how-to (back). Each other
sheet is one part, a fold side on the front and on the back, so a fold never
bends a page that is not for folding. Hand them out loose, one a week; do not
staple them into a booklet.

Each side, left to right: Meaning | Test 3 | Test 2 | Test 1 | Word and parts.
Dotted fold lines sit between the last four columns. Each test rolls the right
edge one more strip behind (Test 1: line 1; Test 2: lines 1 and 2; Test 3:
lines 1, 2 and 3), so the word and every earlier try are out of sight while the
meaning stays in view. The right edge is the free edge, so a corner staple at
the top left does not stop the fold. The strips are 51, 46, 46 and 44 mm wide,
right to left: each is no wider than the one to its left, so the rolled bundle
lies flat and is never caught in the next crease. The how-to page draws the
sheet as it looks for each test: narrower each time, the rest rolled behind.

The geometry has one limit. The column written in is always the next strip to
be rolled away, so Test 1 sits at the edge beside the word, not beside the
meaning (students read across two empty columns). Putting every test next to
the meaning needs a pleat, three creases per test, which is too fiddly.

- Test 1 at the end of the week the words are learnt, Test 2 a week later,
  Test 3 two weeks after that. The whole-unit sheet before the unit test.
- Test 3 asks for the word with a line between its parts (kin | ship), so the
  last test checks the morphology as well as the spelling.
- Each try has "sure / guess" to circle before checking. The score row counts
  right answers and "sure but wrong": the words a student thinks they know.

Pros
- Built on the two study methods with the strongest evidence: practice testing
  and spaced practice (Dunlosky et al. 2013 rated both "high utility"; rereading
  and highlighting rated "low"). The spacing is in the sheet, not left to the
  student, and the whole-unit sheet mixes the parts (interleaving).
- The answer is the fold: no answer page, and a student cannot see an earlier
  try while writing the next one.
- "Sure but wrong" teaches students to tell knowing from guessing (HITS 9,
  metacognitive strategies), and points them at what to test first next time.
- Five sheets of paper for the unit.

Cons
- Morphology is printed in Tests 1 and 2 and only produced in Test 3. Unless
  something like A's lesson page sits beside it, students do no part-building
  during the week.
- Depends on honest self-marking at home.
- Key words get no sentence: B drills form and meaning, not use.
- Needs double-sided printing and a crease along each dotted line; not yet
  tried on paper.

## Option C: word squares for key words (depth first)

Bank and worked example, plus a finished word square for "migration". Each
key word gets a square: parts and meanings, meaning in my words, an example
from this unit, *not* an example and why, and other words with the same part.
Topic words get one line: read the meaning and draw or label it. Each lesson
ends with "explain two words to someone at home" and a can-say / can-spell /
can-explain / can-use grid.

Pros
- The deepest processing of the key words. The non-example box makes students
  find the edge of a meaning (Frayer model), and the page shows the near-miss
  answer to beat ("too thin" against "aim for").
- "Same part, other words" carries the morphology beyond the unit: the bank
  becomes a tool for new words.
- Explaining to someone else is a self-test with a listener.

Cons
- Space: two squares fill half a page. With 49 key words the unit runs to
  about 24 pages.
- Non-examples are hard for EAL students and weaker readers without modelling
  in class.
- The can-say / can-use grid is a self-report, and students rate themselves
  too high, especially straight after the lesson. It does not test anything.
- No spaced review.

## How they line up against HITS

| HITS | A | B | C |
|---|---|---|---|
| 2 Structuring lessons | same four moves every lesson | same fold-test every week | same square every lesson |
| 4 Worked examples | migration, five steps | migration, five steps | migration, five steps, plus a finished square |
| 6 Multiple exposures | one lesson's worth | three tests over about three weeks, plus a mixed whole-unit sheet | one lesson's worth |
| 8 Feedback | teacher checks | self-check against the fold | teacher checks |
| 9 Metacognitive strategies | Look, Say, Cover, Write, Check described | sure-or-guess on every try, "sure but wrong" counted | explain-it and self-rating |
| 10 Differentiated teaching | key words do more, topic words less | none: every word drilled the same way | key words get a square, topic words a line |

## A possible mix

A's lesson pages during the week (parts from the bank, gap fill with decoys),
then B's fold sheet for that week's words, tested three times over the next
three weeks. A gives the morphology and use; B brings every word back.

## Sources

- Beck, McKeown and Kucan, *Bringing Words to Life* (2nd ed., 2013): the tier model.
- Goodwin and Ahn (2013), meta-analysis of morphological instruction: gains in
  vocabulary and spelling, larger for students with literacy difficulties and EAL.
- Dunlosky et al. (2013), *Improving students' learning with effective learning
  techniques*: practice testing and distributed practice high utility; rereading,
  highlighting and summarising low.
- Roediger and Karpicke (2006): testing beats restudying for long-term recall.
- Frayer, Frederick and Klausmeier (1969): the concept square with examples and
  non-examples.
- Victorian Department of Education, High Impact Teaching Strategies (HITS).
- Look, Say, Cover, Write, Check comes from spelling teaching. Foldables (Zike)
  have little research of their own; their value is that they are a self-test.
