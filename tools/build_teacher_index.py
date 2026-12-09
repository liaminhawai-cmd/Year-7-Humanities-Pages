#!/usr/bin/env python3
"""Builds teacher/index.html, the teacher's index of everything on this site.

    python3 tools/build_teacher_index.py

One section per unit, in the order of the teacher's end-of-year reflection
(December 2026): Business and Economics, Ancient Australia, Ancient Rome,
Ancient China, Landforms, Water in the World, Civics, then the archive. Each
section has, in this order:
  1. A short note on how the unit's worked examples were used.
  2. Groups, as the reflection is organised: Key task, Worked examples (bump it
     up walls), Accessible versions, Simulations, Vocab, Homework.
  3. Lesson by lesson (History units): the OneNote lesson PDF, everything on
     this site for that lesson, and the teacher files from the private
     Year-7-Humanities repository. Files cleared for publishing are copied to
     teacher/files/ by tools/publish_teacher_files.py and linked there; the
     rest link to the private repository, which opens only for its owner.
  4. Everything else in the unit's folders, read from the files themselves.
Files in no unit's folders are listed at the end, so nothing on the site can
be missing from this page.

The page is hidden on purpose, at the teacher's request: it is not in SITE in
build_index_pages.py, carries noindex, and no page a student reaches links to
it. Several walls are hidden so the class does not see the models before
drafting (AGENTS.md), and this page lists them all.

OneNote lessons come from tools/onenote_pages.json: PDF copies of the
skill-based lessons built for this course, exported from the class notebook.
No links to the school's SharePoint OneNote go on this page (the teacher's
decision, December 2026), and the school's original pages are not copied. To
refresh, run curriculum/history/export-onenote.ps1 in the private repo, then
copy the rows that have a PDF into onenote_pages.json, without their links,
with each "file" given as the repo path.

The workflow regenerates this page and fails if it differs, so a new file on
the site cannot go unlisted. Everything below DATA is the data block: add a
path to a group or a lesson when something new is made.
"""
import fnmatch
import html
import json
import pathlib
import re
import subprocess
from urllib.parse import quote, unquote

PRIVATE = "https://github.com/liaminhawai-cmd/Year-7-Humanities/blob/main/"

# ======================= DATA: edit this block =======================
# Paths are site paths (globs allowed) unless they start with "private:", which
# names a file in the private repository. A site path that matches nothing
# stops the build, so a typo cannot hide an item.
# Lessons: (id, title, site paths, private paths). OneNote lesson PDFs need no
# typing: each joins the row whose id starts its title ("2.1r - ..." joins 2.1),
# or ONENOTE_ROW, or the Unit row. A row with nothing in it is left out.
AR = "private:curriculum/history/ancient-rome/"
AC = "private:curriculum/history/ancient-china/"
AA = "private:curriculum/history/ancient-australia/"

UNITS = [
  dict(id="economics", name="Business and Economics", page="economics/pigeon-patrol/",
       folders=["economics/*", "print/Pigeon-Patrol-*"],
       note="The first try at a worked-example wall: one WAGOLL wall at the back of the room, "
            "not tied to the lesson plans.",
       groups=[
         ("Worked examples (bump it up walls)", [
           "economics/pigeon-patrol/wagoll-wall.html", "print/Pigeon-Patrol-WAGOLL-Wall*",
           "economics/pigeon-patrol/level-sheets.html", "print/Pigeon-Patrol-Level-Sheets-A3.pdf",
           "economics/pigeon-patrol/interactive.html", "economics/pigeon-patrol/build-the-wall.html",
           "economics/pigeon-patrol/paragraph-builder.html"]),
       ], lessons=[]),

  dict(id="australia", name="Ancient Australia", page="history/batman/", onenote="ancient-australia",
       folders=["history/batman/*", "history/homework/*", "print/Batman-*", "print/Ancient-Australia-*"],
       note="One bump it up wall, the Batman's Treaty print pack: a lesson to unpack, then easy to "
            "refer back to. For 2027: a straight source analysis of an artefact, such as a spearhead, "
            "in place of the colonisation sources and historical interpretations.",
       groups=[
         ("Key task", [
           AA + "cat-2026/Year 7 History CAT 1 - Source Analysis (2026) - by skill.docx",
           AA + "cat-2026/Year 7 History CAT 1 - ELC (2026).docx",
           AA + "cat-2026/Year 7 History CAT 1 - Practice (revision sources).docx",
           AA + "cat-2026/Year 7 History CAT 1 - ELC Practice.docx"]),
         ("Worked examples (bump it up walls)", [
           "print/Batman-Treaty-Print-Pack.pdf", "history/batman/bump-it-up.html",
           "history/batman/bump-it-up-standalone.html", "history/batman/wagoll-wall.html",
           "print/Batman-Treaty-WAGOLL-Wall.docx", "history/batman/level-sheets.html",
           "history/batman/source-sheet.html", "history/batman/rubric-tour.html",
           "history/batman/sort-wall.html", "history/batman/sort-cards.html", "history/batman/sort-key.html",
           "print/Batman-Treaty-Sort-*", "print/Ancient-Australia-*"]),
         ("Vocab", [
           "history/batman/vocab-hub.html",
           AA + "word-book-options/OPTIONS.md", AA + "word-book-options/Word book A - full unit.pdf",
           AA + "word-book-options/Word book B - full unit.pdf", AA + "word-book-options/Word book C - full unit.pdf"]),
         ("Homework", [
           "history/homework/index.html", "history/batman/vocab-homework.html",
           AA + "vocabulary-homework/README.md", AA + "vocabulary-homework/word-list.md",
           AA + "vocabulary-homework/homework-worksheets-1-3.md", AA + "vocabulary-homework/notes-for-vocab-hub.md",
           "private:curriculum/history/Year-7-History-Tier-2-Vocabulary-List.docx"]),
       ], lessons=[
         ("1", "Migration to Australia", [], []),
         ("2", "Geography, languages, seasons", [], []),
         ("3", "Beliefs and values", [], []),
         ("4", "Living off the land", [], []),
         ("5", "Kinship and family relationships", [], ["private:kinshipsourceanalysisworkshdeet2.docx"]),
         ("6", "Trade, warfare and funerary customs", [], []),
         ("7", "Significance of Lake Mungo", [], []),
         ("8", "Conserving the past", [], []),
         ("Unit", "Across the unit", [],
          [AA + "aboriginal-culture-answers.docx", AA + "aboriginal-culture-answers-visual.docx"]),
       ]),

  dict(id="rome", name="Ancient Rome", page="history/vesuvius/", hub="history/vesuvius/vocab-hub.html",
       onenote="ancient-rome",
       folders=["history/vesuvius/*", "history/hannibal/*", "history/army/*", "history/fall/*", "history/rome-cat/*"],
       note="Chronology and cause and effect walls, each on the exact topic students write about that "
            "lesson: Grade 2 to 5 at the start, Grade 6 to 10 opened at the end.",
       groups=[
         ("Key task", [
           "history/rome-cat/index.html", "history/vesuvius/revision.html", "history/fall/bump-it-up.html",
           AR + "cat/Year 7 History - Ancient Rome CAT - From Republic to Empire.docx",
           AR + "cat/Year 7 History - Ancient Rome CAT - Chronology and Cause and Effect (by skill).docx",
           AR + "cat/Rome CAT - cause and effect table (scaffolded).docx",
           AR + "cat/Rome - Why did the Western Roman Empire fall - worksheet.docx",
           AR + "Rome CAT draft - Why did the Republic become an empire.docx"]),
         ("Worked examples (bump it up walls)", [
           "history/hannibal/bump-it-up.html", "history/army/bump-it-up.html",
           "history/vesuvius/bump-it-up.html", "history/vesuvius/bump-it-up-standalone.html"]),
         ("Accessible versions", [
           AR + "cat/Rome CAT - accessible digital version.html", "history/vesuvius/rights-of-citizens.html"]),
         ("Vocab", ["history/vesuvius/vocab-hub.html"]),
       ], lessons=[
         ("1.1", "The Origins of Rome", [],
          [AR + "romulus-and-remus-student.pdf", AR + "romulus-and-remus-teacher-guide.pdf"]),
         ("1.2", "Geography of Ancient Rome", [], []),
         ("1.3", "The Rise of the Romans", [], []),
         ("1.4", "The Spreading Empire", ["history/hannibal/bump-it-up.html"],
          ["private:1.4 Cause and Effect + Chronology task.docx"]),
         ("2.1", "Social Groups and Classes", [],
          [AR + "social-classes-role-cards.docx", AR + "social-classes-roleplay-guide.docx", AR + "social-classes-roleplay.pptx"]),
         ("2.2", "The Rights of Citizens", ["history/vesuvius/rights-of-citizens.html"], []),
         ("2.3", "Peasants and Slaves", [], []),
         ("3.1", "Roman Republic to Roman Empire", [], []),
         ("3.2", "Religion", [], [AR + "3.2 Religion formative - Why did Rome become Christian.docx"]),
         ("4.1", "Roman Law", [],
          [AR + "lesson-4-1-roman-law-worksheet.docx", AR + "lesson-4-1-roman-law-worksheet-low-literacy.docx"]),
         ("4.2", "Roman Technology", [],
          [AR + "lesson-4-2-roman-technology-worksheet.docx", AR + "lesson-4-2-roman-technology-worksheet-low-literacy.docx"]),
         ("4.3", "The Roman Army", ["history/army/bump-it-up.html", "history/army/*.docx"],
          [AR + "lesson-4-3-roman-army-lesson-page.docx", AR + "lesson-4-3-roman-army-plan.docx",
           AR + "lesson-4-3-roman-army-worksheet.docx", AR + "lesson-4-3-roman-army-worksheet-low-literacy.docx"]),
         ("5.1", "The Fall of Rome", ["history/fall/bump-it-up.html"], []),
         ("Unit", "Across the unit", [],
          [AR + "ancient-rome-101-student-worksheet.docx", AR + "ancient-rome-101-answer-key.docx"]),
       ]),

  dict(id="china", name="Ancient China", page="history/china/", hub="history/china/vocab-hub.html",
       onenote="ancient-china",
       folders=["history/china/*", "history/cai-lun/*", "history/fu-hao/*", "history/daily-life/*",
                "history/three-ways/*", "history/terracotta/*", "history/great-wall/*", "history/qin/*",
                "history/debate/*", "print/China-*"],
       note="A task-specific digital wall each lesson: the lower grades until the last 10 minutes, then "
            "students edit their own. Accessible versions with text to speech and speech to text.",
       groups=[
         ("Key task", [
           "history/china/bump-it-up.html", "history/china/bump-it-up-standalone.html",
           AC + "source-analysis-assessment.docx", AC + "source-analysis-rubric.docx"]),
         ("Worked examples (bump it up walls)", [
           "history/cai-lun/bump-it-up.html", "history/fu-hao/bump-it-up.html", "history/three-ways/bump-it-up.html",
           "history/terracotta/bump-it-up.html", "history/great-wall/bump-it-up.html", "history/qin/bump-it-up.html"]),
         ("Accessible versions", [
           "history/cai-lun/accessible*.html", "history/fu-hao/accessible.html", "history/three-ways/accessible.html",
           "history/terracotta/accessible.html", "history/great-wall/accessible.html", "history/qin/accessible.html"]),
         ("Vocab", ["history/china/vocab-hub.html"]),
       ], lessons=[
         ("1.1", "Chronology of Ancient China", [], []),
         ("1.2", "Geography of Ancient China", [], []),
         ("1.3", "Chronology Skills", [], []),
         ("2.1", "Introduction to Source Analysis (Cai Lun)",
          ["history/cai-lun/bump-it-up.html", "history/cai-lun/accessible.html", "history/cai-lun/*.docx", "print/China-2.1w-*"],
          [AC + "lesson-2-1-sources-and-significance-lesson-page.docx", AC + "lesson-2-1-sources-and-significance.pdf",
           AC + "lesson-2-1-sources-and-significance-teacher-notes.pdf"]),
         ("2.2", "Social Groups in Ancient China (Fu Hao)",
          ["history/fu-hao/bump-it-up.html", "history/fu-hao/accessible.html", "print/China-2.2-*"],
          [AC + "lesson-2-2-lesson-page.docx", AC + "lesson-2-2-stop-and-jot.pdf", AC + "lesson-2-2-stop-and-jot-key.pdf"]),
         ("2.3", "Daily Life in Ancient China", ["history/daily-life/module.html"], []),
         ("2.4", "Confucianism, Religion and Law (the three ways)",
          ["history/three-ways/bump-it-up.html", "history/three-ways/accessible.html", "print/China-2.4-*"],
          [AC + "lesson-2-4-lesson-page.docx", AC + "lesson-2-4-stop-and-jot.pdf", AC + "lesson-2-4-key.pdf",
           AC + "lesson-2-4-reading-buddhism.pdf", AC + "lesson-2-4-reading-confucianism.pdf", AC + "lesson-2-4-reading-daoism.pdf"]),
         ("2.5", "Source Analysis Skills", [], []),
         ("3.1", "Terracotta Warriors",
          ["history/terracotta/bump-it-up.html", "history/terracotta/accessible.html", "print/China-3.1-*"],
          [AC + "lesson-3-1-lesson-page.docx", AC + "lesson-3-1-stop-and-jot.pdf", AC + "lesson-3-1-key.pdf"]),
         ("3.2", "Great Wall of China",
          ["history/great-wall/bump-it-up.html", "history/great-wall/accessible.html", "print/China-3.2-*"],
          [AC + "lesson-3-2-lesson-page.docx", AC + "lesson-3-2-stop-and-jot.pdf", AC + "lesson-3-2-key.pdf"]),
         ("4.3", "Qin Shi Huang: two views, and the debate",
          ["history/qin/index.html", "history/qin/bump-it-up.html", "history/qin/accessible.html", "print/China-4.3-*",
           "history/debate/*.html"],
          [AC + "lesson-4-3-booklet.pdf", AC + "lesson-4-3-key.pdf", AC + "lesson-4-3-debate-lesson-plan.pdf",
           AC + "lesson-4-3-debate-planner.pdf", AC + "lesson-4-3-debate-info-pack.pdf", AC + "lesson-4-3-debate-rubric.pdf"]),
         ("Unit", "Across the unit", [],
          [AC + "ancient-china-reading-pack.pdf", AC + "ancient-china-reading-pack-teacher-key.pdf", AC + "final-six-lessons.docx"]),
       ]),

  dict(id="landforms", name="Geography: Landscapes and Landforms", page="geography/landforms/",
       folders=["geography/landforms/*"],
       note="Three simulations with open-ended decisions and stakeholders who want different things, so "
            "students navigate the trade-offs between aesthetic, cultural, spiritual and economic value. "
            "Each ends in a reflection; with the reflections developed, they could be formative tasks or a "
            "folio for the summative.",
       groups=[
         ("Simulations", [
           "geography/landforms/himalaya-trek-planner.html", "geography/landforms/kestrel-range-mine-inquiry.html",
           "geography/landforms/wattle-bay-coastal-manager.html"]),
       ], lessons=[]),

  dict(id="water", name="Geography: Water in the World", page="geography/water/",
       folders=["geography/water/*"],
       note="Due for revision. Drop the presentation as an assessment task.",
       groups=[
         ("Worked examples (bump it up walls)", [
           "geography/water/bump-it-up.html", "geography/water/bump-it-up-standalone.html",
           "geography/water/lesson-2-3-worked-example.html", "geography/water/paragraph-builder.html",
           "geography/water/reading-data-pqe.html"]),
         ("Simulations", ["geography/water/every-drop.html", "geography/water/share-the-river.html"]),
         ("Vocab", ["geography/water/water-vocab-hub.html"]),
       ], lessons=[]),

  dict(id="civics", name="Civics and Citizenship", page="civics/",
       folders=["civics/*"],
       note="Due for revision.",
       groups=[], lessons=[]),

  dict(id="archive", name="Archive: earlier units", page="history/",
       folders=["history/gs73/*", "history/egypt/*", "print/GS73-*"],
       note="Earlier versions, kept for reference: GS73, the grinding stone (Ancient Australia before "
            "Batman's Treaty), and Ancient Egypt.",
       groups=[], lessons=[]),
]

# OneNote pages whose title does not start with their lesson number.
ONENOTE_ROW = {"Revision Task: The origins of Ancient Rome": "1.1", "Event summary": "1.4"}
# ======================= END OF DATA =======================

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = "teacher/index.html"
FILES = "teacher/files/"
PAGES_REPO = "https://github.com/liaminhawai-cmd/Year-7-Humanities-Pages/blob/main/"
DOCS = re.compile(r"\.(html|pdf|docx|pptx)$", re.I)
HIDDEN = '<span class="hid">not linked for students</span>'


def site_copy(private_path):
    """Where tools/publish_teacher_files.py puts its copy of a private file."""
    p = private_path.replace("curriculum/history/", "", 1)
    p = re.sub(r"[^a-z0-9./-]+", "-", p.lower())
    return FILES + re.sub(r"-+(?=[./])|(?<=[./])-+", "", re.sub(r"-{2,}", "-", p))


def tracked():
    out = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    return sorted(f for f in out.splitlines() if f)


def onenote_pages():
    """Class OneNote pages by unit folder name, in notebook order."""
    by_unit = {}
    for r in json.loads((ROOT / "tools/onenote_pages.json").read_text(encoding="utf-8")):
        by_unit.setdefault(r["unit"], []).append(r)
    return by_unit


def onenote_row(title, ids):
    """The lesson row a OneNote page belongs in: its leading number, else Unit."""
    if title in ONENOTE_ROW:
        return ONENOTE_ROW[title]
    m = re.match(r"(\d+(?:\.\d+)?)[a-z]?(?:\s|$)", title)
    return m.group(1) if m and m.group(1) in ids else "Unit"


def reachable(files):
    """Files a student can click their way to from index.html."""
    have = set(files)
    seen, queue = {"index.html"}, ["index.html"]
    ref = re.compile(r"""["'`(=]\s*((?:\.{0,2}/)?[\w\-./%]+?\.(?:html|pdf|docx|pptx|js))(?:[#?][^"'`)\s]*)?\s*["'`)]""", re.I)
    folder = re.compile(r"""href=["']([\w\-./]+/)["']""")
    while queue:
        f = queue.pop(0)
        src = (ROOT / f).read_text(encoding="utf-8", errors="ignore")
        base = pathlib.PurePosixPath(f).parent
        targets = [m.group(1) for m in ref.finditer(src)] + [m.group(1) + "index.html" for m in folder.finditer(src)]
        for t in targets:
            t = unquote(t)
            if t.startswith(("http:", "https:")):
                continue
            p = pathlib.PurePosixPath(t.lstrip("/")) if t.startswith("/") else base / t
            parts = []
            for seg in p.parts:
                if seg == "..":
                    parts = parts[:-1]
                elif seg != ".":
                    parts.append(seg)
            n = "/".join(parts)
            if n not in have and n + "/index.html" in have:
                n += "/index.html"
            if n in have and n not in seen:
                seen.add(n)
                if n.endswith((".html", ".js")):
                    queue.append(n)
    return seen


def title_of(path):
    if path.endswith(".html"):
        m = re.search(r"<title>([^<]*)</title>", (ROOT / path).read_text(encoding="utf-8", errors="ignore"))
        if m and m.group(1).strip():
            return html.unescape(m.group(1).strip()).replace(" \u2014 ", ": ").replace(" -- ", ": ")  # no em dashes
    return pathlib.PurePosixPath(path).name


def label(path, private=False):
    """The words a teacher would point with: the page's title, or the file's name and kind."""
    parts = pathlib.PurePosixPath(path).parts
    name = parts[-1]
    folder = parts[-2] if len(parts) > 1 else ""
    names = {"cai-lun": "Cai Lun", "fu-hao": "Fu Hao", "three-ways": "the three ways", "terracotta": "the Terracotta Army",
             "great-wall": "the Great Wall", "qin": "Qin Shi Huang", "hannibal": "Hannibal", "army": "the Roman Army",
             "fall": "the fall of the West", "vesuvius": "Pliny and Vesuvius", "china": "the China CAT",
             "batman": "Batman's Treaty", "water": "Water in the World", "gs73": "GS73", "egypt": "Ancient Egypt"}
    who = names.get(folder)
    fixed = {
        "bump-it-up.html": f"Bump it up wall: {who}" if who else "Bump it up wall",
        "bump-it-up-standalone.html": f"Bump it up wall: {who}, single file for a USB stick" if who else
                                      "Bump it up wall, single file for a USB stick",
        "accessible.html": f"Whole lesson online: {who}" if who else "Whole lesson online",
        "accessible-standalone.html": f"Whole lesson online: {who}, single file for a USB stick" if who else
                                      "Whole lesson online, single file for a USB stick",
    }
    if name in fixed and not private:
        return fixed[name]
    if name.endswith(".html") and not private:
        return title_of(path)
    stem, ext = name.rsplit(".", 1)
    kind = {"pdf": "PDF", "docx": "Word", "pptx": "PowerPoint", "md": "notes", "html": "web page"}.get(ext.lower(), ext)
    return f"{stem.replace('-', ' ').replace('_', ' ')} ({kind})"


def link(href, text, up="../"):
    return f'<a href="{html.escape(up + href if not href.startswith("http") else href)}">{html.escape(text)}</a>'


def private_item(p):
    """A teacher file: its copy on this site if published, else the private repository."""
    copy = site_copy(p)
    if not (ROOT / copy).exists():
        return (link(PRIVATE + quote(p), label(p, private=True), up="")
                + ' <span class="hid">private: opens only when signed in to GitHub</span>')
    if copy.endswith(".md"):  # GitHub shows Markdown as a page; the site would serve it raw
        return link(PAGES_REPO + copy, label(p, private=True), up="")
    return link(copy, label(p, private=True))


def pdf_link(private_path, text):
    copy = site_copy(private_path)
    if (ROOT / copy).exists():
        return link(copy, text + " (PDF)")
    return link(PRIVATE + quote(private_path), text + " (PDF)", up="") + ' <span class="hid">private</span>'


class Unit:
    def __init__(self, spec, docs, reach, where):
        self.spec, self.docs, self.reach, self.where = spec, docs, reach, where
        self.shown = set()

    def items(self, paths):
        out = []
        for pat in paths:
            if pat.startswith("private:"):
                out.append(private_item(pat[len("private:"):]))
                continue
            matched = [f for f in self.docs if fnmatch.fnmatchcase(f, pat)]
            if not matched:
                raise SystemExit(f"teacher index: {self.where}: no file matches {pat}")
            for f in matched:
                self.shown.add(f)
                out.append(link(f, label(f)) + ("" if f in self.reach else " " + HIDDEN))
        return out


def build():
    files = tracked()
    # teacher/ is this page and its copies of the teacher files, all listed in the unit sections
    docs = [f for f in files if DOCS.search(f) and not f.startswith(("tools/", ".github/", "teacher/"))]
    reach = reachable(files)
    notes = onenote_pages()
    sections, nav, claimed = [], [], set()

    for spec in UNITS:
        u = Unit(spec, docs, reach, spec["name"])
        body = [f'<p class="unitnote">{html.escape(spec["note"])}</p>']

        boxes = []
        for heading, paths in spec["groups"]:
            lis = "".join(f"<li>{i}</li>" for i in u.items(paths))
            boxes.append(f'<div class="group"><h3>{html.escape(heading)}</h3><ul>{lis}</ul></div>')
        if boxes:
            body.append(f'<div class="groups">{"".join(boxes)}</div>')

        if spec["lessons"]:
            ids = {lesson[0] for lesson in spec["lessons"]}
            pages = notes.get(spec.get("onenote", ""), [])
            placed, rows = 0, []
            for lid, title, site, private in spec["lessons"]:
                one = []
                for pg in pages:
                    if onenote_row(pg["title"], ids) == lid:
                        placed += 1
                        one.append(pdf_link(pg["file"], pg["title"]))
                here = []
                if spec.get("hub") and re.match(r"^\d\.\d$", lid):
                    here.append(link(f"{spec['hub']}#{lid}", f"Vocab hub, lesson {lid}"))
                u.where = f"{spec['name']} {lid}"
                here += u.items(site)
                mine = [private_item(p[len("private:"):]) for p in private]
                if not (one or here or mine):
                    continue
                none = '<span class="hid">none</span>'
                rows.append(
                    f"<tr><th>{html.escape(lid)}</th><td><b>{html.escape(title)}</b></td>"
                    f"<td>{'<br>'.join(one) or none}</td><td>{'<br>'.join(here) or none}</td>"
                    f"<td>{'<br>'.join(mine) or none}</td></tr>")
            if placed != len(pages):
                raise SystemExit(f"teacher index: {spec['name']}: {len(pages) - placed} OneNote pages have no row")
            body.append(
                f'<details><summary>Lesson by lesson: OneNote lessons, this site and teacher files '
                f'<span class="sub">{len(rows)} lessons</span></summary>'
                '<table><thead><tr><th>Lesson</th><th>Title</th><th>OneNote lesson</th>'
                '<th>On this site</th><th>Teacher files</th></tr></thead><tbody>'
                + "".join(rows) + "</tbody></table></details>")

        mine = [f for f in docs if any(fnmatch.fnmatchcase(f, pat) for pat in spec["folders"]) and f not in claimed]
        claimed.update(mine)
        rest = [f for f in mine if f not in u.shown]
        if rest:
            lis = "".join(f'<li>{link(f, label(f))} <span class="path">{html.escape(f)}</span>'
                          + ("" if f in reach else " " + HIDDEN) + "</li>" for f in rest)
            body.append(f'<details><summary>Everything else in this unit <span class="sub">{len(rest)} files'
                        f'</span></summary><ul class="cols">{lis}</ul></details>')

        nav.append(f'<a href="#{spec["id"]}">{html.escape(spec["name"])}</a>')
        sections.append(
            f'<section class="unit" id="{spec["id"]}"><h2>{html.escape(spec["name"])} '
            f'<span class="sub">{link(spec["page"], "the topic page")}</span></h2>{"".join(body)}</section>')

    rest = [f for f in docs if f not in claimed]
    lis = "".join(f'<li>{link(f, label(f))} <span class="path">{html.escape(f)}</span>'
                  + ("" if f in reach else " " + HIDDEN) + "</li>" for f in rest)
    nav.append('<a href="#other">Menus and shared pages</a>')
    sections.append(f'<section class="unit" id="other"><h2>Menus and shared pages <span class="sub">{len(rest)} files'
                    f'</span></h2><ul class="cols">{lis}</ul></section>')
    n_hidden = sum(1 for f in docs if f not in reach)

    doc = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<!-- GENERATED by tools/build_teacher_index.py. Edit that file and re-run it; never edit this page. -->
<title>Teacher index</title>
<link rel="stylesheet" href="../assets/hub.css">
<style>
main{{max-width:1500px}}
.jump{{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0 0 18px;font-size:.95em}}
.unit{{margin:0 0 30px;padding-top:6px;border-top:3px solid #223f43}}
.unit h2{{margin:10px 0 4px}}
.unitnote{{margin:0 0 12px;max-width:75ch;color:#333}}
.groups{{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin:0 0 12px}}
.group{{background:#fff;border:1px solid #cfd6d8;border-radius:8px;padding:10px 14px}}
.group h3{{margin:0 0 6px;font-size:1em}}
.group ul{{margin:0;padding-left:18px}}
.group li{{margin:2px 0}}
details{{margin:8px 0}}
summary{{cursor:pointer;font-weight:600;padding:4px 0}}
table{{border-collapse:collapse;width:100%;font-size:.92em;background:#fff;margin-top:6px}}
th,td{{border:1px solid #cfd6d8;padding:6px 8px;text-align:left;vertical-align:top}}
thead th{{background:#e8eeef}}
tbody th{{white-space:nowrap}}
.hid{{color:#6b6b6b;font-style:italic;font-size:.88em}}
.path{{color:#6b6b6b;font-size:.82em}}
.sub{{font-weight:400;font-size:.8em;color:#555}}
.cols{{columns:2 420px;column-gap:28px;padding-left:18px}}
.cols li{{break-inside:avoid}}
a:focus-visible,summary:focus-visible{{outline:3px solid #c99a2e;outline-offset:2px}}
@media print{{details{{display:block}} .jump{{display:none}}}}
</style>
</head>
<body>
<header class="history">
  <div class="kicker">Year 7 Humanities</div>
  <h1>Teacher index</h1>
  <p>Unit by unit: the key task, worked examples, simulations, vocab and homework, then the lessons. Not linked from any student page.</p>
  <a class="back" href="../">&larr; Home</a>
</header>
<main>
<nav class="jump" aria-label="Units">{"".join(nav)}</nav>
{"".join(sections)}
<p class="note">{len(docs)} pages and documents on the site, {n_hidden} of them not linked for students: those are
reached only by their address, most so the class does not see the models before drafting. Teacher files marked
<i>private</i> stay in the private repository because they are assessments or hold someone else's copyright; they
open only when signed in to GitHub as its owner. The 4.3 Qin page online shows textbook pages until 31 December
2026, so it stays unlinked for students.</p>
</main>
</body>
</html>
"""
    p = ROOT / OUT
    p.parent.mkdir(parents=True, exist_ok=True)
    with open(p, "w", encoding="utf-8", newline="\n") as fh:  # LF on Windows too, so the CI diff is clean
        fh.write(doc)
    return len(docs), n_hidden


if __name__ == "__main__":
    n, h = build()
    print(f"wrote {OUT}: {n} files, {h} not linked for students")
