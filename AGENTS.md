# Read this first

Rules for anyone building teaching resources in this repository, human or model.
Every rule below is here because it was got wrong once. The example that
produced it is attached, because the example is the part that transfers.

## What each repository is for

Three repositories, and work goes wrong when they are confused for each other.

- **`Year-7-Humanities-Pages`** (this one, public, live) is the student site. Runtime
  HTML, the walls, the vocab hubs, the simulations, reviewed student-facing data,
  the print masters that are already cleared for publication.
- **`Year-7-Humanities`** (private) is the source and decision record. Curriculum
  documents, assessment booklets, rubrics, unit notebooks, source packs, planning.
  None of it crosses over.
- **`EAL-Vocabulary-Site`** (public, live) is the Word Builder: spaced vocabulary
  practice in eighteen languages, across every year level, not only Humanities. It
  carries a generated copy of each topic's words, and it is a deployment repo, not
  a place to author content.

A CAT, a rubric or a booklet belongs in the private repository and nowhere else.
A word list belongs in this repository, with a generated copy in the Word Builder.

## The walls

### 1. The wall teaches the skill. The CAT tests it. They do not share a source.

A WAGOLL wall models better thinking on a source the student will not be
assessed on. The CAT then asks for the same thinking on material they have not
seen.

Ancient Australia does this correctly, and has done it twice. The 2026 CAT 1 tests
source analysis on Fred Kruger's photograph of Kulin men (about 1883), the Bunjil
story from the History Alive textbook, and Giovanni Caselli's 1974 painting of Lake
Mungo. (Earlier versions used a woomera, an eel trap, a boomerang and a Joseph
Lycett painting; the revision lesson still does, and the practice CAT in the private
repository is built from those.) The wall taught from is now Batman's Treaty: Burtt's painting of the meeting at Merri
Creek and Governor Bourke's Proclamation, neither of which is in that CAT. The
GS73 wall it replaced cleared the same bar, on a grinding stone from Madjedbebe.
Either way a student who has worked the wall has rehearsed origin, context,
evidence and usefulness, and still has to think for themselves on the day.

Ancient China was the standing example of the failure. Until November 2026 its
wall was built on Task 3 of the assessment booklet, and modelled the thinking on
the same painting and the same Peter Bol interview the students are marked on. It
handed out the answers. It is now Emperor Wu of Han, on a Tang-dynasty mural from
Mogao Cave 323 and the Legacy section of his Wikipedia article (CC BY-SA), neither
of which is in any assessment. The teacher's bar is stricter than "not in this
CAT": a source used in no assessment at all. Task 3's big answer, Q5, evaluates a
ruler's significance, so the wall leads with significance and carries the two
rows that judgement rests on, perspectives and interpretations. He is a ruler
whose gains and costs both have to be weighed, so the thinking transfers to Q5
and the content does not. The old painting file is gone from the site.

Its `TASK_MAP` is not the problem. The booklet's rubric itself names the task and
question numbers against each row, "Task 1, Source 1: Q1-3", so the wall is
quoting the rubric rather than leaking anything. It was kept through the rebuild:
it is how a student finds the row they are marked on.

Before you build a wall, ask whether its source appears in the CAT. If it does,
choose another source.

### 2. The wall carries the CAT's key skills. Not the topic.

A wall is not a map of the discipline. It is a rehearsal of the two, three or four
things this CAT actually marks, at every level from Foundation to Year 10. Each
extra row costs a colour, an underline pattern, a glyph, a rubric line and a
marked phrase in six worked examples, so a row that is not being assessed makes
the assessed ones harder to see.

The rubric sets the ceiling, and the rubric is a document you can open.
`context/UNIT-SKILL-MAP.md` in the private repository names the assessed and
repeatedly practised skills for every Year 7 unit. Start there, open the rubric it
points to, and carry what that rubric weights.

Where the walls sit now:

| Wall | Rows | Against its rubric |
|---|---|---|
| Ancient Australia (Batman) | 4 | CAT 1's four, on two sources that disagree. |
| GS73 | 4 | The same four, archived. Metacognition is written and withdrawn. |
| Ancient Rome (Vesuvius) | 2 | CAT 2's two thinking rows, chronology and cause and effect, in the 2025 rubric's words at Levels 6 to 9. Metacognition and presentation off. |
| Ancient Egypt | 4 | The same four, archived. |
| Water in the World | 4 | Geographical inquiry, not source analysis. |
| Pigeon Patrol | 3 | Business success, innovation, decisions. |
| Ancient China (Emperor Wu) | 3 | Task 3's significance row, led, plus perspectives and interpretations, verbatim. The other three rubric rows are marked from Tasks 1, 2 and 4. |

Rome is the clearest case of choosing a source for the rows rather than the other
way round. CAT 2 is a guidebook for a traveller arriving in 300 CE, with a
timeline and a one-page history, and its rubric marks chronology and cause and
effect. Those can look content-heavy: a student cannot sequence what they do not
know. Pliny's two letters about Vesuvius solve that, because the times, the days
and the reasons are inside the text ("about one in the afternoon", "the third
day", Rectina's note that changes the plan), so the wall rehearses both rows
without first teaching a body of content. Until October 2026 the same letter
carried the four source-analysis rows instead, which no Rome rubric marks. That
version and an earlier deleted CAT 2 wall are in the git history.

Three or four rows is the working shape and six is the practical ceiling. Ancient
China used to carry all six of its booklet rubric's rows; it now carries the three
Task 3 marks, which is the "prefer a second wall over a wider one" rule applied.
If you meet another wide rubric, do the same, and say in the topic note which CAT
task each wall rehearses.

The failure this rule guards against is the other direction: a row added because
it is part of history, or part of geography, rather than because this rubric marks
it. Wanting a skill taught is not evidence that this CAT marks it. Rome is the
model, it dropped two rows the rubric does have, because neither was a way of
thinking about the past. If it is not in the rubric, it does not get a row, and if
it is in the rubric but is really about formatting, it still does not.

### 3. Every row is a way of thinking, not a way of presenting.

Rome's CAT rubric marks four things: chronology, cause and effect, metacognition
and presentation. The Pliny wall carries the first two. The other two are
deliberately left off.

"I can present information creatively" teaches a student to improve their
formatting. Metacognition is about managing your own learning. Both can be worth
marking. Neither is a way of thinking about the past, and a wall that models them
is teaching PowerPoint.

The test for a row: does climbing it make the student's thinking better, or their
document tidier?

### 4. Quote rubric wording exactly.

A student is marked against the rubric's own sentence. `CONTINUUM` carries that
wording verbatim and the comment above it says so. Do not paraphrase it, tighten
it or improve it. If the wording is poor, say so and leave it alone.

### 5. Say when the curriculum is blank.

Economics has no innovation descriptor below Level 7, so that cell reads "Not on
the continuum until Level 7" rather than a descriptor written to fill the hole.
Geography's S04 and S05 do not exist below Levels 5 and 6, so the lower rungs
claim fewer codes than the upper ones.

Do not invent a descriptor, a code or a level to make a grid look complete.

### 6. Check a curriculum claim against the document before making it.

The Economics wall's five single levels are the school's own wording, not
Victorian Curriculum 2.0, which bands the subject 5 to 6, 7 to 8 and 9 to 10. The
wall was not rewritten, because changing the level structure changes the printed
A3 sheets and that is the teacher's call. The footer was corrected instead, and
now names the closest real descriptors.

Correct the claim rather than the artefact, unless you have been asked to rebuild
the artefact.

### 7. Measure rather than assert.

Whether one wall works and another does not was settled by counting. China's fact
load falls across the rungs (4, then +3, +3, +2) while Rome's rises (6, then +6,
+3, +7), and 67% of China's Level 8 example is grounded in its source against
Rome's 11%. Reading levels are tuned against per-rung Flesch-Kincaid targets, not
by feel.

If you claim a wall works, produce the number that says so.

## Vocabulary

### 8. Every topic's vocab hub is the Water in the World build.

`geography/water/water-vocab-hub.html` is the format. It is not one long word
list. It is:

- the words split into the unit's own lessons, 1.1 to 3.2, six per lesson
- a morpheme bank per lesson, with the word built from tiles against plausible
  decoys, not typed into a box
- base-camp and stretch tiers inside each lesson, so one page carries the range
- a warm-up that reviews earlier lessons before the new ones
- meaning, example sentence, root and translation on every word
- a printable report at the end

Two history hubs are now this build: `history/batman/vocab-hub.html`
(Ancient Australia, 16 lessons) and `history/vesuvius/vocab-hub.html` (Ancient
Rome, 13 lessons, 1.1 to 5.1, from the unit's OneNote lesson pages, extracted with
`tools/onenote_extract.py` in the private repository). They share one engine. The
GS73 and Egypt hubs are still the 2 KB page over `assets/vocab-hub.js`: one flat
list, no lessons, no tiers, no review, no report.

`history/china/vocab-hub.html` (Ancient China, 14 lessons, 1.1 to 4.4, 102 words)
is the third. It is the Rome engine, copied whole, with China's lesson data and
translations in place of Rome's, so a fix to the engine is patched in all three.
Its lessons and keywords come from the unit's OneNote pages as the teacher pasted
them (Topic 1 Introduction 1.1 to 1.3, Topic 2 Society 2.1 to 2.5, Topic 3
Historical Significance and Source Analysis 3.1 and 3.2, Topic 4 Dynasties 4.1 to
4.4); where a page defines a keyword the meaning is that definition word for word,
and 1.1, 1.2, 2.2, 2.3 and 2.4 front-load their lesson video's terms. A word on two
lesson pages belongs to the first. The old flat list's words are all in it except
the wall's tier-2 phrases. Its storage key is `ancientchina.vocabhub.v1`. Measured
when built: the answer is the longest option in 15% of 317 multiple-choice items
and the shortest in 13%. The eight translations were written by a model and have
not been checked by speakers; Amharic, Malayalam and Urdu most need it. The
lesson data and the script that assembles it onto the Rome engine live outside
this repository; to change a word, edit this file's data block directly.

The two lesson hubs differ in one engine line, on purpose. Rome's morpheme index
is keyed by spelling and meaning, because Latin reuses spellings: `leg` is law in
*legal* and to choose in *legion*. Australia's is keyed by spelling alone, because
its doubles are wording variants of one meaning, and splitting them would list
`re-` three times. Before you add a word, make its glosses match the ones already
in that hub, or the index fills with near-duplicates. A word whose ending would
teach a false rule if cut into tiles (*centurion*, where `-ion` means the person in
charge) is a word-origin question instead.

Rome's hub carries 91 words, six to eight a lesson, numbered exactly as the
OneNote pages the class is taught from: Topic 1 (1.1 to 1.4), Topic 2 (2.1 Social
Groups, 2.2 Rights of Citizens, 2.3 Peasants and Slaves), Topic 3 (3.1 Republic to
Empire, 3.2 Religion), Topic 4 (4.1 Law, 4.2 Technology, 4.3 Army) and 5.1 The Fall
of Rome. Each OneNote page links to its lesson as `vocab-hub.html#2.1`, so a
lesson id is a page number and must not drift. It drifted once: the hub followed
the notebook's "ROME UNIT 2025" section, a different order that is not the one
taught, and the teacher's 2.1 link opened the army. Check against the pages the
teacher actually uses, not the newest-looking section. Every word on the unit's own
vocabulary list (27 words, strategic to civic) is in it, with the teacher's
definition used word for word, and lesson 1.1 front-loads the Ancient Rome 101
video's terms (civilisation, monarchy, republic, millennium). Base camp is two
items a lesson, a build and a question, so a lesson's time goes on its words
rather than on consolidation. Its Word list screen is the unit word list: one
row per word, the word with its parts highlighted, the meaning, then each part
with what it means, printable. When you add words, rerun the longest-option
check: it was 34% after the first pass and is back under 27% because twelve
distractors were lengthened.

Each word carries its family in `forms` (conquer, conquest, conqueror; strategise,
strategic, strategy), shown on the study card and in the word list, and most words
have a second apply item whose answer is a different form from the headword, so a
student has to choose the form. Lesson ids are the storage key's contents: when
the order changed the key moved on (now `ancientrome.vocabhub.v3`), because
progress saved under the old ids would have attached to different words. Do the same if you
renumber lessons again.

Access mode in the two lesson hubs turns the build board into a full-screen
layout for students with motor barriers such as cerebral palsy. The word list
scrolls on its own; the bank never leaves the screen (beside the words on a wide
screen, docked underneath on a tall one). One word is always active, so tapping
a piece fills its one open slot. Targets are at least 56px, a repeat tap within
0.4s is ignored, and the bank is capped near ten tiles so it fits a 360x740
phone without scrolling: check that across every lesson if you change tile
sizes or add words. The code is identical in both hubs; patch both.

**Neither history hub is on the Word Builder yet as rule 9 describes.** Ancient
Australia's Word Builder words are a separate ELC build with a different word
set, and the Year 7 `hist-rome` folder still holds 31 words from a Rome wall
deleted in August 2026. Until they match, the Rome topic page carries no Word
Builder card, because a card promising "the same words" would be false.

In the three flat hubs, the morpheme bank is the part of the water build that has
been brought across. The build stage used to print the word above its own two tiles, so the answer was in the question and
the task was to tap in order. It now shows the meaning only, and puts one shared
bank above the whole board, deduped and grouped prefix, root and suffix, with
three decoys drawn from real morphemes elsewhere in the topic. A word leaves the
board once it is built correctly. Words with nothing to cut up fall through to a
meaning-match round rather than being faked into tiles.

Still missing from those three: the lesson split, the tiers, the warm-up review,
an example sentence per word, and the report.

Splitting a topic's words across its lessons is a curriculum decision. Bring the
lesson breakdown, then build. Do not allocate words to lessons by guessing. For
Rome the breakdown came from the notebook's own sequence page (week 1: 1.1, 1.2,
2.1, and so on) and each lesson page's text; the OneNote `.mht` export keeps page
order, the `.one` file does not.

### 9. The same words, in both places, generated once, linked both ways.

`eal.js` holds the words. `tools/build_vocab_entries.py` reads it and writes the
unit into the Word Builder's `data/vocab.json`. Nothing is typed twice, and the
two sites cannot drift apart because there is only one source.

Both directions carry a link, and the link goes to the topic, not the subject:

- the Word Builder folder for a topic carries `sourceUrl` back to that topic's hub
- the topic's `index.html` carries a card out to that Word Builder folder,
  generated from `build_index_pages.py`, never hand-written

Water in the World is the model here too: nine lesson units in the Word Builder,
matching the nine lessons in the hub, six words each.

## Writing

### 10. No em dashes. Anywhere.

Use a comma, a colon or a full stop. An en dash between two numbers in a range is
fine. This applies to code comments as much as to student-facing text.

### 11. Australian spelling.

organised, behaviour, prioritise, centre, modelled, colour, analyse.

### 12. Write like a teacher, not a content marketer.

Cut on sight:

- "not just X, but Y", and "it isn't X, it's Y"
- three-part flourishes built for rhythm rather than accuracy
- unlock, unleash, delve, elevate, seamless, robust, harness, empower, foster,
  tapestry, testament, navigate, realm, embark, leverage, holistic, myriad, journey
- micro-subheadings sitting over one-sentence paragraphs
- a closing sentence that restates what the paragraph just said

Name the specific thing. Attach a number where one exists. Let a short flat
sentence carry the weight.

**Labels name the thing. They are not riddles.** The Pliny wall's hotspots were
labelled "The part the ground can check", "The comparison that became a technical
term" and "He tells you what this is". A teacher read the first and asked what it
meant. Each is a clever noun phrase standing in for a plain one, which is a model
habit, not a teacher's. They are now "The courtyard fills", "Rectina's note",
"Fortune favours the brave": the words a student would use to point at that bit
of the page. The caption under a label says what is there, in one or two short
sentences, and stops.

**A source is the source.** Do not modernise its wording, abridge it without
saying so, or insert notes, dates or brackets into it. The Pliny letters had been
cut to five sentences "adapted from Melmoth, sentence length and spelling
modernised". They are now both letters in full, Melmoth's translation as revised
in 1909, with paragraph breaks added and scanning errors fixed, and the foot of the
wall lists exactly what was cleaned. Commentary goes in a hotspot caption or a
fact card, never inside `paragraphs`.

A hard source can be made shorter, and it can have a plain version beside it, as
long as neither touches the source. The Pliny letters open shortened: each
paragraph's entry in `SOURCES[].short` is a list of exact pieces of that
paragraph, shown joined with an ellipsis, and "Read it in full" brings back
`paragraphs`. Before publishing, check that every piece is found in its
paragraph, in order, and that every hotspot phrase survives the cut; both letters
were checked this way. The plain English sits in `SOURCES[].plain`, one per
paragraph, in its own column, labelled as written for the page. Nothing is
reworded inside the source itself.

A related bug to know about: `cite` strings are escaped when rendered, so HTML in
them prints as text. Two walls showed a raw `<i>Letters</i>` and
`<i>Histories</i>` for that reason. Write citations as plain text.

Explain an outcome by the mechanism that produced it, and let the reader infer
the disposition. "The generator rebuilds every index page from one site map"
says more than "we care about consistency", because a reader can check the
first claim and can only take the second on trust.

These rules govern the teacher-facing layer: the topic notes, this file, the
README, the source notices and commit messages. The levelled text inside
`content.js` is a different register with different duties, and much of it is
imperfect on purpose. A Grade 5 worked example says "very old" because that is
what Grade 5 writing sounds like; a `warn:` line models a weak answer so a
student can see why it is weak; an EAL gloss defines "ancient" as "very old"
because a gloss must be plainer than the word it explains. Seventeen of the
nineteen "very"s in the topics' `content.js` files sit in that layer, and each
is doing a job. Do not tighten levelled student text to make it read like this
file.

## Structure and generated files

### 13. One file holds the words.

`content.js` in a topic folder is the only place that topic's wall text lives.
`tools/build_index_pages.py` is the only place the navigation lives. Edit the
source and regenerate. Never hand-edit a generated `index.html` or a
`*-standalone.html`, because the next regeneration silently discards it.

After editing a `content.js` or a `bump-it-up.html`:

```
python3 tools/build_index_pages.py
python3 tools/build_standalone.py <topic>/bump-it-up.html
```

The workflow fails the build if an index page differs from what the generator
produces.

`bump-it-up.html` is not one of the generated files, and it is not unique per
topic either: `gs73`, `china`, `egypt`, `vesuvius`, `batman` and `hannibal` each carry their
own copy. `history/hannibal/` is a hidden lesson wall (Rome 1.4, why Rome beat
Hannibal): it is deliberately not in the site map, carries a noindex tag, and is
opened by its address after students have drafted, so the models are not seen
first. Keep it out of `tools/build_index_pages.py`.
`history/cai-lun/` is hidden the same way: the teacher-screen wall for Ancient China
lesson 2.1, Sources and significance. Students work on paper (the sheet, teacher
notes and their builder are in the private repository, `curriculum/history/ancient-china/`);
the teacher shows the Cai Lun ladder here. Its ladder is the paper sheet's page 2
word for word, so change both together. Zhang Qian, the students' own figure, has no
worked example anywhere on this site. `accessible.html` in the same folder is the whole
lesson online for a student who works better on a device, built like the accessible Rome
CAT (Big buttons, Read to me, Voice typing, zoom, backgrounds, saved as typed) with its
full-screen lock but no password, at the teacher's request: leaving full screen or the page
covers the lesson until the student goes back, and every exit is logged in the printout
and the class-sheet row. It reads the ladder from `content.js`, so it cannot drift from the
wall. Students mark their own paragraph (source, significance, link) and choose their
own level; nothing judges the writing. `accessible-standalone.html` is the USB copy. Three marks match the paper legend: source, significance,
and the link words, which this copy alone draws as a box (`box:true` in `CRITERIA`, one
extra clause in the `.m-KEY` style). Keep it out of the generator.
`history/fu-hao/` is the bump-it-up wall for Ancient China 2.2, linked from the China page's
Lessons section. The lesson's own source, an ox-shaped zun, has no record that could be checked,
so the wall uses the Fu Hao owl zun, the same kind of vessel, in no assessment. Three rows
(origin, context, accuracy/usefulness/reliability) in the Ancient Australia colours. Every fact
comes from the Wikipedia revisions listed in its SOURCE-NOTICE.md; keep it that way. The opening
screen pairs four object cards with four Shang context cards. Every rung and its rubric rows show from the start; only the worked examples of Levels 7 to 10 wait for "hierarchy" typed on the page (the army wall's teacher unlock, adapted so rungs stay visible, with the teacher's own word). It is a curtain, not a lock. `history/fu-hao/accessible.html` is the whole of 2.2 online for a student who works better on a device (linked from the China page at the teacher's request): the stop-and-jot sheet's four stops and going-further question word for word, with sentence starters, then Source A with starters by rubric row. Built by gluing the accessible Cai Lun page's machinery (read to me, voice typing, zoom, full-screen lock with no password) to new pages, so patch both if that machinery changes. Checking an answer opens the model in place so the video is not reloaded; the student marks themselves.
`history/three-ways/` is the 2.4 bump-it-up wall (The Three Vinegar Tasters), linked from the China page's Lessons section. Its `content.js` is GENERATED by `tools/gen_three_ways_wall.js`, which copies the rubric rows, task map and curriculum codes word for word from `history/fu-hao/content.js`; edit the generator, not the output. The engine is the Fu Hao copy, changed so a source can carry its own worked examples and be locked: tab A (the Vinegar Tasters) is the open teacher model, and tabs C, D and B (the students' own sources, data in `tools/three-ways-sources.js`) stay locked until "harmony" is typed near the end. Each student analyses their own tradition's source (Admonitions Scroll, Laozi Riding an Ox, Diamond Sutra) on the printed packs in `print/China-2.4-*`, built in the private repository (`lesson-2-4-build/build24.js`, which quotes Wikipedia and Legge/Muller word for word and stops if a passage is missing).
`history/terracotta/` is the 3.1 bump-it-up wall (a kneeling archer from the Terracotta Army), linked from the China page's Lessons section. It practises historical perspectives (rubric row 3), which no other wall models. Its `content.js` is GENERATED by `tools/gen_terracotta_wall.js`, which copies rows 1 and 5 from `history/fu-hao` and the perspectives row from `history/china`, word for word. The engine is the Fu Hao copy with the password "mausoleum" and one change: a locked rung with no rubric wording for a row shows that row's plain line. The printed sheet is `print/China-3.1-*`, built in the private repository (`lesson-3-1-build/build31.js`).

`history/great-wall/` is the 3.2 bump-it-up wall (Was the Great Wall a success?), linked from the China page's Lessons section. It practises historical interpretations (rubric row 4) with three sources: a CC0 photo of the Ming wall at Mutianyu, Wikipedia's summary of Arthur Waldron's book, and the TED-Ed video's own words. Its `content.js` is GENERATED by `tools/gen_great_wall_wall.js`, which copies rows 1 and 5 from `history/fu-hao` and the interpretations row from `history/china`, word for word. Interpretations is magenta ▼ here, because purple ◆ is already accuracy, usefulness and reliability on this wall. The engine is the terracotta copy with the password "impregnable". The printed sheet is `print/China-3.2-*`, built in the private repository (`lesson-3-2-build/build32.js`).

`history/terracotta/accessible.html`, `history/great-wall/accessible.html` and `history/three-ways/accessible.html` are the lessons online for students who need big buttons, Read to me and Voice typing. 3.1 and 3.2 are GENERATED from `tools/accessible/lesson_access_body.js` plus one config per lesson (`cfg31.js`, `cfg32.js`) by `tools/accessible/build_lesson_access.js`; the three-ways page by `tools/accessible/build_threeways_access.js`, and read their sources, facts and rubric rows from the folder's own `content.js`; the stops and model answers are the paper sheet's. All share the machinery of `history/cai-lun/accessible.html`: patch it in every copy in the same change. After the source answer, a Check it step works as the 2.3 module does: the answer is locked, then each level's checklist (`levels` in the config, one item per thing a student can point at) needs words highlighted in the student's own answer, by tapping the first and last word. They can choose any amount of the answer: drag the mouse across it (the page handles the drag, so it works from any point in a word), use the browser's touch handles, tap the first and last word (tapping outside a chosen range grows it), or tap a word and press Select the sentence or Select all. "Not yet" lets them add it in their own words (kept, shown as added after seeing the list) or skip it. The report, print, Copy my work and class row show each highlight against its tick, and the level each rubric row reached by the student's own ticks, first answer and with additions. The 2.2 owl page and the 2.4 three-ways page are generated the same way (`cfg22.js`, `cfg24.js`); on 2.4 each group chooses the source for its own tradition (`pick` in the config: a question, facts and checklist per source), and the error hunt has no model answer, the group's reading decides. The expert readings and the recording sheet stay on paper. The old `build_threeways_access.js` and `threeways24_access_body.js` in `tools/accessible` are retired; delete them, they would rebuild the old stop-and-jot-only page. Interpretations is magenta on the 3.2 page as on its wall.
`history/daily-life/` is linked from the China page's Lessons section (at the teacher's request,
November 2026; it was hidden at first): Ancient China 2.3 as a full-screen module
(`module.html`, engine in `module.js`) for a work-from-home day. It follows the 2.3 OneNote
lesson plan: the hub's lesson 2.3 inside it, the video with marked questions (two wrong in a
row goes back to question 1, at the teacher's request), readings as slides at Year 6, 7
(the lesson plan's own text) or 8, concept boxes, the ruling and working classes table,
and Sources 1 (Loewe) and 2 (the Shang chariot burial) answered blind and then checked
against Level 5 to 9 checklists, where a tick needs a highlight and an addition is recorded
as added. Hub words open a card from `vocab-data.js` (generated from the China hub by
`make-vocab-data.js`; rerun it when the hub changes), reading the hub's saved progress to
know whether the student has built the word. Same lock as `history/cai-lun/accessible.html`.
After the first run (November 2026): the reading is one deck of six slides with a photo each
and two diagrams, and the table is its own step after it, so a student has to go back to the
slides to look something up; pasting is off in every writing box, and a box counts only with
enough real words (mostly English the page knows) and no long run copied from the reading or,
for a checklist addition, from the checklist line. Each source is one answer box with the
lesson's questions as prompts. The checklist's rubric panel shows the China rubric's rows in
the Ancient Australia wall's colours, with historical significance added in red as the new
fifth row. The China wall's content.js can give a big idea more than its definition, with a
link to the lesson that teaches it (`GLOSS_MORE`); only `history/china/bump-it-up.html` shows it.
`history/fall/` is hidden the same way: the Rome rehearsal task, why the Western
Roman Empire fell, with its own worksheet in the private repository. It rehearses
the CAT's chronology and cause and effect rows on different events from the CAT
(the Republic becoming an empire), so rule 1 holds. Keep it out of the generator too.
`history/vesuvius/revision.html` is hidden too: the revision session before the
Rome CAT. A "Catch up" tab lists every lesson page in the class OneNote (1.1 to
4.3) with a done tick saved on the device. "Challenge" is a timed, scored run in
full screen, at the teacher's request: leaving full screen, the page or the
window sends the score back to zero, and the teacher row counts the resets. Its
seven stages are drag-and-drop timelines scored by closeness (with years, then
from memory at double value), the three periods, cause and effect, a Bump it up
that sorts short stems about the fall of the West into Years 4, 6, 7 and 9 (stem
length does not rise with level; measured), key words and durations. Right
first time earns 10, a fix after a rule hint earns 5, and the first try is kept.
"Finish and see my report" works at any point: goals by points lost, lessons by
priority with links, and the student's missed words with a practice round. The
score, timer and reset are the teacher's call against the house "no points"
and "never wipe earned progress" rules; they were raised. Its events come from
lessons the CAT does not test item by item, never the CAT's own timeline or
table rows. Its OneNote links are single-quoted in the JavaScript on purpose:
the link check reads every double-quoted href as a path.
`history/rome-cat/` is hidden and teacher-only: the download page for the
accessible digital version of the Rome CAT, at the teacher's request. Both files
are GENERATED by `cat/accessible/build.js` in the private repository; rebuild
there, never edit here. `package.bin` is the zip (the locked test and how to run
it) encrypted with the teacher password (PBKDF2-SHA256, 250,000 rounds, then
AES-GCM 256), and the page asks for that password before it hands the zip over.
The CAT is never here in readable form, which is how the "CATs stay private"
rule was squared with hosting it; the teacher chose this knowing the encrypted
copy stays in the public history. Keep it out of the generator and the site map.
`history/vesuvius/rights-of-citizens.html` is hidden the same way: the 2.2 rights
table as a tap-and-type page for a student with a motor disability, opened by its
address. `history/army/` is hidden too: Rome 4.3, how the army contributed to
Rome's success. The class does lesson 4.3 in the Rome vocab hub, and its finish
screen goes straight to `history/army/bump-it-up.html` (the lesson's
`next:{ label, to }` in the hub's data; any lesson can carry one, and only 4.3
does). `module.html` was a three-step shell around both and now only forwards to
the hub. The wall has one row, cause and effect, and its examples lean on earlier
lessons (Cannae from 1.4, roads from 4.2, citizenship from 2.2) rather than new
facts. Its copy of `bump-it-up.html` is the only one with a TEACHER UNLOCK block:
the class sees the rungs in `STUDENT_LEVELS` (Foundation to Level 2, Levels 3
and 4), and typing "teacher" outside a text box opens the rest up to Level 10
until reload. It is a curtain, not a lock. When you patch shared machinery into
this copy, keep that block. The folder also holds the lesson's two worksheets as
downloads (`Rome-4.3-The-Roman-Army-Worksheet*.docx`), linked from the 4.3 lesson
page. They are copies of the masters in the private repository: when a master
changes, copy it over again rather than editing the download. A fix to the shared machinery, the translate popup, the zoom viewer,
the source panel, the rubric pane, is a fix that has to be pasted into every copy
or the topics silently drift apart. When you make one, patch every copy in the
same change, verify the diff is identical across files before you write it, and
say in the commit which files got it. There is no generator for this file yet;
until there is, treat "the same edit in five places" as the job, not a shortcut
you can take on one file and forget.

The full-screen guards watch focus as well as full screen and visibility (November
2026): students found Alt+Tab left the page visible and still in full screen, so nothing
noticed. A window blur counts only when `document.hasFocus()` is false, so a click into an
embedded video or hub does not; the module and the accessible page also check every second,
because after a click into a frame the page gets no second blur. Patched identically in
the five vocab hub guards (`assets/vocab-hub.js`, china, batman, vesuvius, water). The
EAL-Vocabulary-Site `focus-guard.js` it was copied from still has the gap.

`fitPlate()` (November 2026) is shared machinery in every copy: a tall picture in the
short source column used to be drawn letterboxed inside a wider plate, so the hotspots,
which are percentages of the plate, sat beside what they pointed at. It narrows the plate
to the picture's shape and does nothing to a wide picture. Measured at 1024, 1366 and
1920 wide on every wall.

The five copies are not identical. Check which axis they differ on before you
patch. The **source panel** is now the same in all five: a
`SOURCES` list, a tab per source, and a fallback that wraps an older single
`SOURCE_PANEL` into a one-item list, so a wall with one source renders exactly as
it did. What still differs is the **rubric pane**: `china`, `egypt` and
`vesuvius` show the school continuum with the Victorian Curriculum codes and the
`KID` band underneath, and `gs73` and `batman` show the continuum alone. That is
a real difference in what those walls are for, not drift, but check which side
you are on before you edit that function.

The third axis is the **background panel's label**. `batman` and `vesuvius` label
it with the level, "A Level 8 student already knows", through `bgLabel()`, and
their `BUMP.background` text is written in that register: history the year level
has been taught, which is what lets them make the rung's inference. `gs73`,
`china` and `egypt` still say "You need to know", because their background text
is topic content a student is being given ("That Clarkson and Williams disagree
about how the site formed"), and no Year 8 already knows that. Changing their
label without rewriting that text would print false sentences. Rewrite the text
first, then copy `bgLabel()` across.

### 14. Paper size is one block. The phone layout must never reach paper.

`level-sheets.html` is shared machinery: it reads `WALL`, `CRITERIA`, `LEVELS`,
`EXAMPLES`, `EXPLANATIONS` and `CONTINUUM` from `content.js`, plus the three
optional `EARLY_*` globals below. The three copies (`history/gs73`,
`history/batman`, `economics/pigeon-patrol`) differ in exactly two places, the
`<title>` and the **PAPER** block at the top of the `<style>`:

```
:root{ --sheet-w; --sheet-h; --sheet-pad; --sheet-bleed; --paper-k; }
@page{ size: ...; margin: ... }
```

Every size in the file is `calc(X * var(--paper-k))`, so A3 to A4 is those values
and nothing else. A3 is the reference at `--paper-k:1`, where `calc(44pt * 1)` is
exactly 44pt: the GS73 and Pigeon Patrol sheets were pixel-compared before and
after this refactor and are byte-identical renders. Keep it that way. If you edit
anything outside the PAPER block, paste the same edit into all three copies.

**The trap this rule exists for.** Every one of these print pages carries a
phone-layout override, `@media screen and (max-width:860px)`, that collapses
multi-column grids to one column. It was written as `@media (max-width:860px)`,
and that was silently wrong: **A4 portrait is 794px**, under the breakpoint, so
the first A4 sheet built came out of `page.pdf()` with its continuum rows
collapsed. A3 is 1123px and A2 landscape is 2245px, which is the only reason it
had never bitten. Print media does not match `screen`, so the `screen and` prefix
is what keeps a phone rule off paper. Any new print page needs it, and any new
paper size needs checking against the breakpoint before you trust the output.

It prints the **whole ladder**, not just `LEVELS`: `EARLY_LEVELS` first, then
`LEVELS`, the same order `bump-it-up.html` climbs. A topic with no rungs below
the continuum declares `EARLY_LEVELS` empty (Ancient China) or not at all
(Pigeon Patrol) and gets `LEVELS` unchanged, so Pigeon Patrol stayed at five
sheets while Batman and GS73 went from six to eight. Two things about an access
rung are deliberate and must not be "fixed": it names **fewer criteria** than
the wall does, because the criteria appear one at a time on the way up, and it
has **no continuum column at all**, because `CONTINUUM` is written against
`LEVELS` only. The sheet says so in the same words the interactive uses rather
than printing a row of blanks, which reads like missing work.

The per-sheet type scale is the other thing to know. `scale()` sizes the worked
example against a 700-character target so a short level still fills its page.
Its ceiling was 1.5, set when the shortest sheet was Grade 5; Foundation to
Level 2 is about a hundred characters and printed at under half a page until the
ceiling went to 2.35. If you add a rung shorter than the current shortest, check
the fill before assuming the formula covers it. The fit check will not tell you:
it catches overflow, never underflow.

`wagoll-wall.html` is NOT shared. It hand-codes its source band, wired to that
topic's own file names and citations. Build a new one by adapting the closest
existing copy, not by assuming the file is generic.

`source-sheet.html` is per topic, and the Batman one is worth copying from when a
topic has more than one source: it renders one A3 landscape sheet per entry in
`SOURCES`, taking the plate, the citation and the standfirst from `content.js`.

**It prints the source and its provenance, and nothing else.** The hotspots are
deliberately left off. They are the reading of the source, and the reading is
what the wall and the interactive are for; a source sheet that hands it over has
done the student's task for them. What does belong is who made it, when, and how
long after the event, because that is what a student needs BEFORE they can weigh
anything. It is also why the plate gets the full width of the page: at 400mm on
A3 landscape a 2:1 painting is already at its maximum, and the only way to make
it larger is a larger sheet.

One trap in that file. `batman-treaty-source.jpg` is 1600x800, but the painting
occupies rows 30 to 768: 61px of black letterbox padding that prints as two black
bands. The file cannot simply be cropped, because `bump-it-up.html` positions its
hotspots as percentages of the full 1600x800 frame and every one would shift. The
crop is done in CSS on the print sheet, where there are no hotspots to break.
Check any new plate for baked-in padding before trusting its aspect ratio.

`build-pdf.mjs` is per topic: each names its own jobs, paper sizes and `expect`
page count. It checks three things and you should know what each cannot see. The
**fit** check catches a sheet taller than its page, and never underflow: a sheet
printing at half its height passes silently, which is how the Foundation rung got
to production at 46% fill. The **clipped** check catches content a fixed-height
sheet swallowed, because `.sheet{overflow:hidden}` means overgrown content goes
missing rather than making the page taller, and the PDF still looks fine. Neither
catches a layout that collapsed to one column but still fits. Look at the render.

`tools/build_docx.py` takes a `SUBJECTS` registry, not a folder name: a topic's
`content.js` path differs from where the finished `.docx` lands (`print/`, not
the topic folder), and the version of this script that predates the topic-folder
split conflated the two, so running it for "history" silently failed once GS73
moved into `history/gs73/`. Add a topic to `SUBJECTS` when you give it a wall; do
not reintroduce the folder-name shortcut.

Every `build-pdf.mjs` writes its output beside itself, but the copy that ships
is in `print/`. Those topic-folder PDFs are gitignored scratch, and for most
topics the move to `print/` is just that, a move: run `build-pdf.mjs`, move the
named files, done. Batman's is not a move, it is a merge: `build-pdf.mjs`
produces two separate PDFs (the sources, the level sheets), and
`tools/merge_pdfs.py` concatenates them into the one file `print/` actually
carries and the site links to, preserving each source's own page size, an A3
landscape page sitting next to an A4 portrait one in the same file. Regenerate
the HTML without also running the merge and the shipped PDF goes stale while
looking untouched, because nothing about the topic folder's own files changed.
Add whichever step your topic needs to `tools/build_index_pages.py`'s print
pack entry, or the output exists and nobody can reach it.

Do not add a second nav card for `bump-it-up-standalone.html`. It used to get
one, "single file" beside `bump-it-up.html`'s "big screen", and both opened
the identical interactive: the only difference is whether `content.js` and the
source image are inlined, which nobody clicking a card can see. The file still
exists, `tools/build_standalone.py` still builds it, and it still works for
the USB-stick case the landing page promises; it is just not a second thing to
click. `wagoll()` in `tools/build_index_pages.py` takes one blurb now, not a
`screen`/`single` pair, and mentions the download inside it. If a resource
looks the same to whoever clicks it, it gets one card, not one per way of
serving it.

### 15. Arrays paired by position must be spliced together.

`KID.lines` maps to `CRITERIA` by index. Removing a criterion through
`HIDDEN_CRITERIA` without removing its matching "I can" line shifts every caption
below it onto the wrong row. That bug shipped once. Withdraw a criterion and you
splice both arrays at the same index.

### 16. Withdraw a criterion, do not delete it.

Metacognition is fully written into `history/gs73/content.js`: a continuum row, an
explanation at every level, a marked phrase in all six worked examples. It is off
the wall because it is not being assessed, not because the work was wrong.

`HIDDEN_CRITERIA = ["meta"]` does the withdrawal in one place, and all seven pages
that read the file agree without any of them knowing about it. It drops the row,
unwraps `{meta|phrase}` so the reflection still reads as prose, and strips the
`<!--meta--> … <!--/meta-->` teaching text that only makes sense when the
criterion is marked. Emptying the list brings it back.

Use that mechanism. Deleting the text loses six levels of authored examples that
the next rubric change may want, and leaves nothing to bring back.

### 17. Never change a unit's `path`.

`path` is the localStorage key holding a student's saved progress. Civics moved
from Year 7 to Year 8 and its path still reads
`year-7/humanities-civics/civics`, because renaming it would wipe the progress of
every student who had used it. A label that is slightly wrong beats data loss.

### 18. Two channels for every signal.

Each criterion carries a colour and an underline pattern, plus a glyph in the
explanation band. A wall has to survive a greyscale photocopy and a colour-blind
reader. Contrast stays above 4.5:1.

## Publishing

### 19. Check copyright and privacy before every public push.

This repository is public and live. The private `Year-7-Humanities` repository
holds curriculum documents, assessment booklets, source packs and planning. None
of that crosses over.

An image inside a teacher-compiled booklet is not cleared for publication by
virtue of sitting in the booklet. Find the original, confirm it is public domain
or licensed, and cite it. GS73 is CC BY 4.0 and carries its attribution, with no
commercial use without Mirarr consent.

### 20. No student or staff personal information.

No names, emails, IDs, marks, class lists or support notes. No accounts, no
analytics, no trackers. Student progress stays in `localStorage` in the browser.

### Teacher index: everything, findable, in one place

`teacher/index.html` is the teacher's bookmark (December 2026, at the teacher's
request): every lesson's class OneNote page, walls, online lessons and printed
sheets, plus the worksheets, keys, lesson pages and plans in the private
repository, then every page and document on the site, each marked with whether a
student can click their way to it. It is GENERATED by
`tools/build_teacher_index.py`; never edit it by hand. It is hidden like the
walls above: not in `SITE`, noindex, linked from no student page.

- The "every file" part is read from the files, so nothing on the site can be
  missing from it. The workflow re-runs the generator and fails if the page
  differs, so after adding any page or document, run
  `python3 tools/build_teacher_index.py` and commit the result.
- The page has one section per unit, in the order of the teacher's
  end-of-year reflection (Business and Economics, Ancient Australia, Rome,
  China, Landforms, Water in the World, Civics, archive), each grouped as the
  reflection is: Key task, Worked examples (bump it up walls), Accessible
  versions, Simulations, Vocab, Homework, then the lesson table and the rest
  of the unit's folders. All of it is the `UNITS` data block at the top of the
  script: add a path to a group or a lesson when something new is made. A
  site path that matches no file stops the build. A file in no unit's
  `folders` lands in "Menus and shared pages".
- Teacher files from the private repository are live in `teacher/files/`
  (December 2026, the teacher's decision: "make em live as long as they don't
  have any student data"). `tools/publish_teacher_files.py` copies them with
  author fields stripped; it runs locally, because the CI cannot read the
  private repository. Its `PUBLISH` list was checked file by file for names
  and third-party copyright; `HELD` lists the 21 that stay private and why
  (assessments, a commercial play, textbook and stock pictures). Re-check a
  file before moving it from `HELD` to `PUBLISH`. This overrides "planning
  documents never go to a public repo" for these files only.
- Class OneNote links: every History lesson page in the class notebook (49,
  Rome, China and Ancient Australia) comes from `tools/onenote_pages.json`
  with its web link, and joins the lesson row its title starts with
  (`ONENOTE_ROW` places the rest). Only the seven skill-based lessons built
  for this course also get a PDF copy (December 2026, the teacher's decision:
  the school's original pages are linked, never copied or published): China
  2.1, 2.1r, 2.1w, 2.4, 3.1 and 3.2 on this site, and the Rome 4.3 modified
  lesson in the private repo only, because it carries a textbook
  illustration. The private repo's `curriculum/history/export-onenote.ps1`
  re-exports them. Only the notebook's `_Content Library` is ever read: never
  export a student section.
- A hidden page stays hidden from students: list it here, not in `SITE`.

### 21. A push to `main` is a publication. Draft on a branch.

There is no staging site. `.github/workflows/check.yml` fires on every push to
`main` and deploys, so merging is publishing, in front of students, immediately.

So a resource that is not ready does not go on `main`. It goes on a branch, and
it stays there until the things that are open have actually been closed. While it
is a draft:

- do not add it to `SITE` in `tools/build_index_pages.py`, because that is what
  puts a card on a page a student can reach
- say what is unfinished at the top of its `content.js`, not only in the commit
  message, because the next person opens the file and not the log
- state it in the topic note too, the way the Vesuvius and China notes do:
  "**Draft.** Written and levelled but not yet taught."

Three separate green lights, and they are not the same conversation: the wording
is right, then the page may go up as a draft, then it may go into the navigation.
Do not treat approval of one as approval of the next.

The Batman wall was the worked example, and in August 2026 it went the rest of
the way: it is now History 1, Ancient Australia, in the site map and on the page
a student reaches. That was a teacher's decision, made knowing the third light
had not been given.

**Its cultural-consultation item is still open.** The framing has not been
checked with the Wurundjeri Woi Wurrung Cultural Heritage Aboriginal
Corporation. Publishing did not close it; it moved it into public view, which is
why the item is now stated on the topic page and in
`history/batman/SOURCE-NOTICE.md` rather than only in a comment. Do not quietly
drop that paragraph because the page looks finished, and expect the wording to
change when the consultation happens.

### 22. Verify the deploy rather than assuming it.

The site is published by the `Check and publish` workflow in
`.github/workflows/check.yml`, and Settings > Pages > Source must stay on
**GitHub Actions**. It has been switched to a branch before, which quietly served
a stale snapshot while every push to `main` deployed nothing visible. After
pushing, confirm the run went green and its commit matches yours.

## Working method

### 23. One branch, folded back in.

Six stale branches sat across the three repositories in August 2026, and not one
held a commit that was not already in `main`. They were leftovers. Four of them,
in `Year-7-Humanities`, pointed at the same commit as each other, because a
workflow force-pushed one orphan commit over all four branch names every time it
ran. The effect was that superseded work looked as though it were live somewhere
unmerged, which is expensive to check and impossible to trust.

Work on the branch you were given, push it, get it into `main`, then delete the
branch. Do not leave one behind as a record of anything, `main` is the record.

Deleting a branch is a thing to do from the GitHub UI or a local clone. The
sandbox these sessions run in can push new refs but not delete them, the proxy
returns 403, so a model cannot tidy this up for you and should say so plainly
rather than report a deletion that did not happen.

### 24. Do the task that was asked.

Not the adjacent one that looks more interesting. If you find a real problem
somewhere else, name it and finish the asked task first.

### 25. Do not invent curriculum content unprompted.

If a topic has no glossary, report that it has no glossary. Writing one and
shipping it quietly puts words in front of students that no teacher chose.

A lesson config can set `hub` (4.3 does): the online lesson then has a Word builder step holding `history/china/vocab-hub.html?only=build#<id>` across the whole page. `?only=build` opens that lesson's Meet the words, whose button starts the word builder, and nothing else: no warm-up review, no Use the words, no base camp or stretch, no hub navigation, and no hub fullscreen lock (the lesson page keeps its own). Progress saves to the same hub storage, so it shows on the hub's report. Reading stops open on "Read ... in your textbook"; a Textbook / Short version toggle shows the simpler retelling, remembered per student and listed in the report as a support used. Never make the short version the default.

The online lessons' source analysis runs as a loop with the folder's own wall (`bump-it-up.html`, in a frame): Source analysis (first draft, kept as `A.sa.d1`) → Bump it up (the wall with worked examples to Level 6; the student edits the same answer) → Check it (annotate and add; the answer is locked) → Levels 7 to 10 (the page sends the wall `{ y7hTeacher: true }`, the message its password also sends, so Levels 7 to 10 open; the student edits a third time, `A.txt.final`) → Hand in. A toggle swaps the wall and the answer, each at full size; the wall stays loaded. Levels 7 to 10 wait for Check it to be finished, which is the teacher's decision. Hand in, print and Copy my work show the first draft, the final answer and the checked answer with highlights; the class row adds four columns at its end (words in the first draft, words in the final answer, the first draft, the final answer). 2.4's wall has no locked levels, so its Levels 7 to 10 step changes nothing on the wall.

4.3 textbook pages (teacher's decision, until 31 December 2026; their words for Read to me come from the private transcription, built in only while the photos exist): `history/qin/textbook-p396.jpg`, `-p397.jpg` and `-p424.jpg` show in the 4.3 online lesson's Textbook view (tap to open big, no right-click or drag). `make_cfg43.js` adds a stop's `pages` only while the files exist. The 4.3 online lesson (`history/qin/accessible.html`) is linked from no page, so only students given its address reach it; keep it unlinked while the pages are there. To take them off: delete the three files, run `node tools/accessible/make_cfg43.js` and `node tools/accessible/build_lesson_access.js 43`. The encrypted-text route (`textbook.enc.js`, class link with `#k=`) was replaced by the pages and its file deleted; the page code for it stays dormant.
