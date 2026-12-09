# Notes for whoever builds the Ancient Australia vocab hub

Written for the next model or person picking this up. It records what was done here, what
was decided and why, and what is left. Read `README.md` first for the design of the homework
itself.

## What exists now

Three drafted files in this folder, on branch
`claude/ancient-australia-vocab-homework-xn8oiq` in the private `Year-7-Humanities`
repository:

- `word-list.md`, the three worksheets' word sets grouped by lesson, with morpheme
  breakdowns and the corroboration table against the Tier 2 master list.
- `homework-worksheets-1-3.md`, the three worksheets in full.
- `README.md`, the design and the open items.

Plus one page in `Year-7-Humanities-Pages`, same branch:
`history/batman/vocab-homework.html`. **This is live**, wired into `SITE` in
`tools/build_index_pages.py` with a card on `history/batman/index.html`, per an explicit
instruction to publish rather than leave it as an unlinked draft. That instruction was taken
as covering the navigation wiring and the push to the feature branch; it was not taken as
authorisation to push this branch to `main`, which is the actual publish step per `AGENTS.md`
rule 22. Do that once a human has looked at it, the same way the Batman wall itself went from
branch to `main` on "a teacher's decision" per rule 21's own account of that page.

**The cultural consultation is still open regardless of live status.** Going live wires the
page into the site's navigation. It does not close the Wurundjeri Woi Wurrung consultation
item, and the page says so on itself, the same way the Batman wall's own topic note does. See
Open item 3 below before this goes in front of a class.

Nothing has been added to `eal.js`, nothing has been generated into the Word Builder, and no
existing file has been changed beyond the nav wiring. This work is additive only, so far.

## The one thing this unblocks

`AGENTS.md` rule 8 says the five History vocab hubs are 2 KB pages over a flat alphabetical
list, and the thing to converge on is `geography/water/water-vocab-hub.html`: words split
into the unit's own lessons, six per lesson, a morpheme bank per lesson, base camp and
stretch tiers, a warm-up review, and a printable report.

It then says: **"Splitting a topic's words across its lessons is a curriculum decision. Bring
the lesson breakdown, then build. Do not allocate words to lessons by guessing."**

`word-list.md` is that lesson breakdown. **Eight lessons**, not three: the hub should split by
the real L1 to L8 lessons even though the printed homework bundles them into three weekly
worksheets. The homework's grouping is a delivery decision about how often paper goes home;
the hub's grouping should stay lesson by lesson, because that is what the water build does and
what a student working ahead of or behind the class needs. Do not flatten the hub to three
units just because the homework is packaged in three.

The morpheme breakdowns are in the `word-list.md` table, in the shape `eal.js` uses for
`morph`. The base and stretch split exists already: Lesson 2 marks `civilisation` and
`fertile` as notice-only, Lesson 6 marks `cremation` and `desiccation` as stretch.

So the hub can now be built on the water pattern without the curriculum decision being made
by a model.

## Decisions made here, so you do not have to remake them

1. **Homework is three worksheets, matched to the real cadence of about three lessons a
   week**, not one sheet per lesson. Worksheet 1 is Lessons 1 to 3, Worksheet 2 is Lessons 4
   to 6, Worksheet 3 is Lessons 7 and 8 plus the unit review. The vocab hub itself should
   still split by all eight lessons; see above.
2. **Lesson 5 has five new words, not six.** L5 only has four topic words worth teaching, plus
   `obligation` from the Tier 2 list. Padding it to six meant inventing a word the lesson does
   not use. It carries a review word instead.
3. **Lesson 8 is half review.** `significance` returns from Lesson 4, `initiation` from
   Lesson 5. The unit ends there and those two are what the CAT needs. The true new-word count
   is 45, not 48: `significance` and `initiation` are not counted twice.
4. **`civilisation` and `fertile` are not taught in Ancient Australia**, even though the
   Lesson 2 list names them, because the Tier 2 master list places them in Ancient China
   Week 1.
5. **`Country` and `Elder` keep their capitals**, and each worksheet says why in one line.
6. **The morphology task on paper uses one shared bank with decoys**, not tiles printed under
   the word. That is the same fix `AGENTS.md` records for the hub: the answer must not be in
   the question.
7. **Words that do not divide fall through to a word family round**, again matching the hub.
   `Country`, `Elder`, `clan`, `mourn`, `sacred`, `ancient`, `customs`, `roots`, `tubers`,
   `First Nations`, `the Dreaming` and `Mungo Man` are the ones with no morphology.
8. **The Upgrade task names one rubric row, never four**, except in Lesson 8 where all four
   get one clause each under a 60-word cap. Row names are quoted from `CRITERIA` in
   `history/batman/content.js`. The homework quotes the row name only, not the descriptor.
9. **The cap is 50 words, not 35.** Both were drafted. Thirty-five is the stronger time
   constraint and was rejected as too tight to hit with two prescribed words in the sentence.
10. **All eight lessons' upgrades use that lesson's own content, not the wall's sources.**
    Also a teacher's call, reversing an earlier draft that put Lessons 2 and 7 on the Burtt
    painting.
11. **The page went live in navigation on this branch, ahead of the cultural check.** A
    deliberate instruction, matching precedent already set on this site by the Batman wall.
    Recorded here so nobody reads the live status as the cultural item having been closed.

## TODO

Roughly in order.

### Blocked on a teacher

- [ ] Corroborate the three worksheets against Liam's own list. Sam's stated next step, and
      the one thing that could change every worksheet.
- [ ] Confirm the dates in Worksheet 1 and the ochre claim in Worksheet 2 against what this
      unit actually teaches.
- [ ] Cultural check on Lessons 3, 6 and 8. The Wurundjeri Woi Wurrung consultation item on
      the Batman wall is still open and this material sits closer to it.
- [ ] Decide whether to push this branch to `main`. The page is live in navigation on the
      branch; merging is the actual publish step and is a bigger decision than wiring it in,
      per `AGENTS.md` rule 22.

### The hub build

- [ ] Build `history/batman/vocab-hub.html` on the `geography/water/water-vocab-hub.html`
      pattern, using the lesson split in `word-list.md`. Do not extend the existing 2 KB
      `assets/vocab-hub.js` page: that is the thing being replaced. Split by all eight
      lessons, not by the homework's three worksheets.
- [ ] Lesson split: eight lessons, labelled the way the unit labels them, not 1.1 to 3.2.
      Water uses its own unit's numbering and this unit's is L1 to L8.
- [ ] Morpheme bank per lesson, deduped, grouped prefix, root and suffix, with three decoys
      drawn from real morphemes elsewhere in the topic. Decoys used on the paper worksheets are
      `sub`, `port`, `bio`, `graph`, `tele`, `scope`, `micro`, `phon`, `aqua`, `hydro`. Reuse
      them so paper and screen agree.
- [ ] Base camp and stretch tiers inside each lesson. The stretch words are named in
      `word-list.md`.
- [ ] Warm-up that reviews earlier lessons before the new ones. Lessons 3, 5 and 8 already
      name their review word, so the warm-up has a spine to follow.
- [ ] Example sentence per word. The Part C cloze sentences in `homework-worksheets-1-3.md`
      are written sentences, one or two per word, already in Year 7 register. Take them.
- [ ] Printable report at the end. Make it the same forty-five-word grid as Worksheet 3's
      Part F, so paper and screen hand in the same artefact.

### Word Builder

- [ ] Add the words to `eal.js` with `morph` from `word-list.md`, then run
      `tools/build_vocab_entries.py`. Rule 9: one source, generated once, linked both ways.
- [ ] Eight lesson units in the Word Builder folder, matching the eight lessons in the hub.
      Water is the model.
- [ ] `sourceUrl` back to the hub. `history/batman/index.html` already carries a card to the
      homework page; the hub needs its own when it exists, generated by
      `build_index_pages.py`, never hand-written.
- [ ] Translations. Machine-drafted and labelled unreviewed, same as every other table on the
      site. Do not claim reviewed Taiwan Traditional Chinese.

### The homework itself

- [ ] Answer key for Parts A, B and C. Single right answers, so it is mechanical.
- [ ] Two or three sample upgrades per lesson for Part D, at different levels, rather than a
      key.
- [ ] Lay the three worksheets out on A4 double-sided at 11pt and measure the fit. They are
      written to that target but have not been set. If a print page is built, note the trap in
      `AGENTS.md` rule 14: the phone-layout override must be `@media screen and (max-width:860px)`,
      because A4 portrait is 794px and would otherwise collapse to one column on paper.
- [ ] Decide what happens to the fourteen homeless Tier 2 words listed at the bottom of
      `word-list.md`.

## Things not to do

- Do not treat the page's live status as the cultural check being closed. It is not. See
  Open item 3 and Decision 11.
- Do not push this branch to `main` without a human decision, even though it is live in
  navigation on the branch. Publishing to `main` is the actual deploy step per rule 22, and
  the cultural item is still open.
- Do not write an answer key that invents content. Parts A, B and C answer from
  `word-list.md`; the Upgrade task has no single answer.
