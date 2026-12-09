#!/usr/bin/env python3
"""Builds teacher/index.html, the teacher's index of everything on this site.

    python3 tools/build_teacher_index.py

What it lists:
  1. Lesson by lesson, for Ancient Rome and Ancient China (and what Ancient
     Australia has): the class OneNote page, everything on this site made for
     that lesson, and the worksheets, keys, lesson pages and plans from the
     private Year-7-Humanities repository. Those cleared for publishing are
     copied to teacher/files/ by tools/publish_teacher_files.py and linked
     there; the rest link to the private repository, which opens only for its
     owner, and say so.
  2. Every page and document on this site, folder by folder, read from the
     files themselves, each marked with whether a student can click their way
     to it from the home page. Nothing can be missing from this part.

The page is hidden on purpose, at the teacher's request (December 2026): it is
not in SITE in build_index_pages.py, carries noindex, and no page a student
reaches links to it. Several walls are hidden so the class does not see the
models before drafting (AGENTS.md), and this page lists them all.

Class OneNote pages come from tools/onenote_pages.json: every lesson page in
the class notebook's History sections, with its web link, and a PDF copy of
the skill-based lessons built for this course (on this site where cleared,
otherwise in the private repo). The school's original pages are linked only. To refresh, run
curriculum/history/export-onenote.ps1 in the private repo, then copy its
onenote-pages.json here with each "file" given as the repo path.

The workflow regenerates this page and fails if it differs, so a new file on
the site cannot go unlisted. The lesson tables are the data block below: add a
row, or a path to a row, when a lesson gets something new.
"""
import html
import pathlib
import re
import subprocess
from urllib.parse import quote, unquote

PRIVATE = "https://github.com/liaminhawai-cmd/Year-7-Humanities/blob/main/"

# ======================= DATA: edit this block =======================
# Each lesson: (id, title, [], site paths or globs, private repo paths).
# Class OneNote pages need no typing: they come from tools/onenote_pages.json and
# join the row whose id starts their title ("2.1r - ..." joins 2.1), or ONENOTE_ROW.
# Site paths are relative to the site root; a glob may match several files.
# A site path that matches nothing stops the build, so a typo cannot hide a row.
AR = "curriculum/history/ancient-rome/"
AC = "curriculum/history/ancient-china/"
AA = "curriculum/history/ancient-australia/"

UNITS = [
  dict(name="Ancient Rome", page="history/vesuvius/", hub="history/vesuvius/vocab-hub.html", lessons=[
    ("1.1", "The Origins of Rome", [], [],
     [AR + "romulus-and-remus-student.pdf", AR + "romulus-and-remus-teacher-guide.pdf"]),
    ("1.2", "Geography of Ancient Rome", [], [], []),
    ("1.3", "The Rise of the Romans", [], [], []),
    ("1.4", "The Spreading Empire", [], ["history/hannibal/bump-it-up.html"],
     ["1.4 Cause and Effect + Chronology task.docx"]),
    ("2.1", "Social Groups and Classes", [], [],
     [AR + "social-classes-role-cards.docx", AR + "social-classes-roleplay-guide.docx", AR + "social-classes-roleplay.pptx"]),
    ("2.2", "The Rights of Citizens", [], ["history/vesuvius/rights-of-citizens.html"], []),
    ("2.3", "Peasants and Slaves", [], [], []),
    ("3.1", "Roman Republic to Roman Empire", [], [], []),
    ("3.2", "Religion", [], [], [AR + "3.2 Religion formative - Why did Rome become Christian.docx"]),
    ("4.1", "Roman Law", [], [],
     [AR + "lesson-4-1-roman-law-worksheet.docx", AR + "lesson-4-1-roman-law-worksheet-low-literacy.docx"]),
    ("4.2", "Roman Technology", [], [],
     [AR + "lesson-4-2-roman-technology-worksheet.docx", AR + "lesson-4-2-roman-technology-worksheet-low-literacy.docx"]),
    ("4.3", "The Roman Army", [], ["history/army/bump-it-up.html", "history/army/*.docx"],
     [AR + "lesson-4-3-roman-army-lesson-page.docx", AR + "lesson-4-3-roman-army-plan.docx",
      AR + "lesson-4-3-roman-army-worksheet.docx", AR + "lesson-4-3-roman-army-worksheet-low-literacy.docx"]),
    ("5.1", "The Fall of Rome", [], [], []),
    ("CAT", "Assessment and revision", [],
     ["history/vesuvius/bump-it-up.html", "history/fall/bump-it-up.html", "history/vesuvius/revision.html", "history/rome-cat/index.html"],
     [AR + "cat/Year 7 History - Ancient Rome CAT - From Republic to Empire.docx",
      AR + "cat/Year 7 History - Ancient Rome CAT - Chronology and Cause and Effect (by skill).docx",
      AR + "cat/Rome CAT - cause and effect table (scaffolded).docx",
      AR + "cat/Rome - Why did the Western Roman Empire fall - worksheet.docx",
      AR + "cat/Rome CAT - accessible digital version.html",
      AR + "Rome CAT draft - Why did the Republic become an empire.docx"]),
    ("Unit", "Across the unit", [], [],
     [AR + "ancient-rome-101-student-worksheet.docx", AR + "ancient-rome-101-answer-key.docx"]),
  ]),
  dict(name="Ancient China", page="history/china/", hub="history/china/vocab-hub.html", lessons=[
    ("1.1", "Chronology of Ancient China", [], [], []),
    ("1.2", "Geography of Ancient China", [], [], []),
    ("1.3", "Chronology Skills", [], [], []),
    ("2.1", "Introduction to Source Analysis (Cai Lun)", [],
     ["history/cai-lun/bump-it-up.html", "history/cai-lun/accessible.html", "history/cai-lun/*.docx", "print/China-2.1w-*"],
     [AC + "lesson-2-1-sources-and-significance-lesson-page.docx", AC + "lesson-2-1-sources-and-significance.pdf",
      AC + "lesson-2-1-sources-and-significance-teacher-notes.pdf"]),
    ("2.2", "Social Groups in Ancient China (Fu Hao)", [],
     ["history/fu-hao/bump-it-up.html", "history/fu-hao/accessible.html", "print/China-2.2-*"],
     [AC + "lesson-2-2-lesson-page.docx", AC + "lesson-2-2-stop-and-jot.pdf", AC + "lesson-2-2-stop-and-jot-key.pdf"]),
    ("2.3", "Daily Life in Ancient China", [], ["history/daily-life/module.html"], []),
    ("2.4", "Confucianism, Religion and Law (the three ways)", [],
     ["history/three-ways/bump-it-up.html", "history/three-ways/accessible.html", "print/China-2.4-*"],
     [AC + "lesson-2-4-lesson-page.docx", AC + "lesson-2-4-stop-and-jot.pdf", AC + "lesson-2-4-key.pdf",
      AC + "lesson-2-4-reading-buddhism.pdf", AC + "lesson-2-4-reading-confucianism.pdf", AC + "lesson-2-4-reading-daoism.pdf"]),
    ("2.5", "Source Analysis Skills", [], [], []),
    ("3.1", "Terracotta Warriors", [],
     ["history/terracotta/bump-it-up.html", "history/terracotta/accessible.html", "print/China-3.1-*"],
     [AC + "lesson-3-1-lesson-page.docx", AC + "lesson-3-1-stop-and-jot.pdf", AC + "lesson-3-1-key.pdf"]),
    ("3.2", "Great Wall of China", [],
     ["history/great-wall/bump-it-up.html", "history/great-wall/accessible.html", "print/China-3.2-*"],
     [AC + "lesson-3-2-lesson-page.docx", AC + "lesson-3-2-stop-and-jot.pdf", AC + "lesson-3-2-key.pdf"]),
    ("4.3", "Qin Shi Huang: two views, and the debate", [],
     ["history/qin/index.html", "history/qin/bump-it-up.html", "history/qin/accessible.html", "print/China-4.3-*",
      "history/debate/*.html"],
     [AC + "lesson-4-3-booklet.pdf", AC + "lesson-4-3-key.pdf", AC + "lesson-4-3-debate-lesson-plan.pdf",
      AC + "lesson-4-3-debate-planner.pdf", AC + "lesson-4-3-debate-info-pack.pdf", AC + "lesson-4-3-debate-rubric.pdf"]),
    ("CAT", "Assessment", [], ["history/china/bump-it-up.html"],
     [AC + "source-analysis-assessment.docx", AC + "source-analysis-rubric.docx"]),
    ("Unit", "Across the unit", [], [],
     [AC + "ancient-china-reading-pack.pdf", AC + "ancient-china-reading-pack-teacher-key.pdf", AC + "final-six-lessons.docx"]),
  ]),
  dict(name="Ancient Australia", page="history/batman/", hub=None, lessons=[
    ("1", "Migration to Australia", [], [], []),
    ("2", "Geography, languages, seasons", [], [], []),
    ("3", "Beliefs and values", [], [], []),
    ("4", "Living off the land", [], [], []),
    ("5", "Kinship and family relationships", [], [], ["kinshipsourceanalysisworkshdeet2.docx"]),
    ("6", "Trade, warfare and funerary customs", [], [], []),
    ("7", "Significance of Lake Mungo", [], [], []),
    ("8", "Conserving the past", [], [], []),
    ("CAT", "Assessment", [], [],
     [AA + "cat-2026/Year 7 History CAT 1 - Source Analysis (2026) - by skill.docx",
      AA + "cat-2026/Year 7 History CAT 1 - ELC (2026).docx",
      AA + "cat-2026/Year 7 History CAT 1 - Practice (revision sources).docx",
      AA + "cat-2026/Year 7 History CAT 1 - ELC Practice.docx"]),
    ("HW", "Vocabulary homework, as set (from September)", [], ["history/homework/index.html"], []),
    ("HW draft", "Vocabulary homework, August drafts (never set)", [], ["history/batman/vocab-homework.html"],
     [AA + "vocabulary-homework/README.md", AA + "vocabulary-homework/word-list.md",
      AA + "vocabulary-homework/homework-worksheets-1-3.md", AA + "vocabulary-homework/notes-for-vocab-hub.md",
      "curriculum/history/Year-7-History-Tier-2-Vocabulary-List.docx"]),
    ("Unit", "Across the unit", [],
     ["print/Ancient-Australia-*"],
     [AA + "aboriginal-culture-answers.docx", AA + "aboriginal-culture-answers-visual.docx",
      AA + "word-book-options/OPTIONS.md", AA + "word-book-options/Word book A - full unit.pdf",
      AA + "word-book-options/Word book B - full unit.pdf", AA + "word-book-options/Word book C - full unit.pdf"]),
  ]),
]

# OneNote pages whose title does not start with their lesson number.
ONENOTE_ROW = {"Revision Task: The origins of Ancient Rome": "1.1", "Event summary": "1.4"}
UNIT_DIR = {"Ancient Rome": "ancient-rome", "Ancient China": "ancient-china", "Ancient Australia": "ancient-australia"}
# ======================= END OF DATA =======================

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = "teacher/index.html"
FILES = "teacher/files/"
PAGES_REPO = "https://github.com/liaminhawai-cmd/Year-7-Humanities-Pages/blob/main/"


def site_copy(private_path):
    """Where tools/publish_teacher_files.py puts its copy of a private file."""
    p = private_path.replace("curriculum/history/", "", 1)
    p = re.sub(r"[^a-z0-9./-]+", "-", p.lower())
    return FILES + re.sub(r"-+(?=[./])|(?<=[./])-+", "", re.sub(r"-{2,}", "-", p))
DOCS = re.compile(r"\.(html|pdf|docx|pptx)$", re.I)


def tracked():
    out = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    return sorted(f for f in out.splitlines() if f)


def onenote_pages():
    """Class OneNote pages by unit, from tools/onenote_pages.json.

    That file is written from the private repo's onenote-pages.json, which
    curriculum/history/export-onenote.ps1 makes from desktop OneNote: each
    page's title, web link and PDF copy, in notebook order."""
    import json
    rows = json.loads((ROOT / "tools/onenote_pages.json").read_text(encoding="utf-8"))
    by_unit = {}
    for r in rows:
        by_unit.setdefault(r["unit"], []).append(r)
    return by_unit


def onenote_row(title, ids):
    """The lesson row a OneNote page belongs in: its leading number, else Unit."""
    if title in ONENOTE_ROW:
        return ONENOTE_ROW[title]
    m = re.match(r"(\d+(?:\.\d+)?)[a-z]?(?:\s|$)", title)
    return m.group(1) if m and m.group(1) in ids else "Unit"


def pdf_link(private_path):
    """The PDF copy of a file: on this site if published, else the private repo."""
    copy = site_copy(private_path)
    if (ROOT / copy).exists():
        return link(copy, "PDF")
    return link(PRIVATE + quote(private_path), "PDF", up="") + ' <span class="hid">private</span>'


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
            return html.unescape(m.group(1).strip()).replace(" \u2014 ", ": ")  # house style: no em dashes
    return pathlib.PurePosixPath(path).name


def label(path, private=False):
    name = pathlib.PurePosixPath(path).name
    fixed = {
        "bump-it-up.html": "Bump it up wall",
        "bump-it-up-standalone.html": "Bump it up, single file for a USB stick",
        "accessible.html": "The whole lesson online",
        "accessible-standalone.html": "The whole lesson online, single file for a USB stick",
    }
    if name in fixed:
        return fixed[name]
    if name.endswith(".html") and not private:
        return title_of(path)
    stem, ext = name.rsplit(".", 1)
    kind = {"pdf": "PDF", "docx": "Word", "pptx": "PowerPoint", "md": "notes"}.get(ext.lower(), ext)
    return f"{stem.replace('-', ' ').replace('_', ' ')} ({kind})"


def link(href, text, up="../"):
    return f'<a href="{html.escape(up + href if not href.startswith("http") else href)}">{html.escape(text)}</a>'


def build():
    files = tracked()
    # teacher/ is this page and its copies of the teacher files, all listed in the lesson tables
    docs = [f for f in files if DOCS.search(f) and not f.startswith(("tools/", ".github/", "teacher/"))]
    reach = reachable(files)
    hidden = '<span class="hid">not linked for students</span>'
    notes = onenote_pages()
    out = []

    # ---- 1. lesson by lesson
    for unit in UNITS:
        rows = []
        ids = {lesson[0] for lesson in unit["lessons"]}
        pages = notes.get(UNIT_DIR[unit["name"]], [])
        placed = 0
        for lid, title, keys, site, private in unit["lessons"]:
            one = []
            for pg in pages:
                if onenote_row(pg["title"], ids) == lid:
                    placed += 1
                    one.append(link(pg["link"], pg["title"]) + (" &middot; " + pdf_link(pg["file"]) if pg["file"] else ""))
            items = []
            if unit["hub"] and re.match(r"^\d\.\d$", lid):
                items.append(link(f"{unit['hub']}#{lid}", f"Vocab hub, lesson {lid}"))
            for pat in site:
                matched = [f for f in docs if pathlib.PurePosixPath(f).match(pat)]
                if not matched:
                    raise SystemExit(f"teacher index: {unit['name']} {lid}: no file matches {pat}")
                for f in matched:
                    items.append(link(f, label(f)) + ("" if f in reach else " " + hidden))
            priv = []
            for p in private:
                copy = site_copy(p)
                if not (ROOT / copy).exists():
                    priv.append(link(PRIVATE + quote(p), label(p, private=True), up="")
                                + ' <span class="hid">private: opens only when signed in to GitHub</span>')
                elif copy.endswith(".md"):  # GitHub shows Markdown as a page; the site would serve it raw
                    priv.append(link(PAGES_REPO + copy, label(p, private=True), up=""))
                else:
                    priv.append(link(copy, label(p, private=True)))
            rows.append(
                f"<tr><th>{html.escape(lid)}</th><td><b>{html.escape(title)}</b></td>"
                f"<td>{'<br>'.join(one) or '<span class=hid>none</span>'}</td>"
                f"<td>{'<br>'.join(items) or '<span class=hid>nothing</span>'}</td>"
                f"<td>{'<br>'.join(priv) or '<span class=hid>nothing</span>'}</td></tr>")
        if placed != len(pages):
            raise SystemExit(f"teacher index: {unit['name']}: {len(pages) - placed} OneNote pages have no row")
        out.append(
            f'<section><h2>{html.escape(unit["name"])} <span class="sub">lesson by lesson; '
            f'{link(unit["page"], "the topic page")}</span></h2>'
            '<table><thead><tr><th>Lesson</th><th>Title</th><th>Class OneNote</th>'
            '<th>On this site</th><th>Teacher files</th></tr></thead><tbody>'
            + "".join(rows) + "</tbody></table></section>")

    # ---- 2. every file, folder by folder
    by_dir = {}
    for f in docs:
        by_dir.setdefault(str(pathlib.PurePosixPath(f).parent), []).append(f)
    blocks = []
    for d in sorted(by_dir):
        lis = "".join(
            f"<li>{link(f, label(f))} <span class=\"path\">{html.escape(pathlib.PurePosixPath(f).name)}</span>"
            + ("" if f in reach else " " + hidden) + "</li>" for f in by_dir[d])
        blocks.append(f'<div class="dir"><h3>{html.escape("site root" if d == "." else d + "/")}</h3><ul>{lis}</ul></div>')
    n_hidden = sum(1 for f in docs if f not in reach)
    out.append(
        f'<section><h2>Every page and document on the site <span class="sub">{len(docs)} files, '
        f'{n_hidden} not linked for students, read from the files themselves</span></h2>'
        f'<div class="dirs">{"".join(blocks)}</div></section>')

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
table{{border-collapse:collapse;width:100%;font-size:.92em;background:#fff}}
th,td{{border:1px solid #cfd6d8;padding:6px 8px;text-align:left;vertical-align:top}}
thead th{{background:#e8eeef}}
tbody th{{white-space:nowrap}}
.hid{{color:#6b6b6b;font-style:italic;font-size:.88em}}
.path{{color:#6b6b6b;font-size:.82em}}
.dirs{{columns:3 380px;column-gap:28px}}
.dir{{break-inside:avoid;margin:0 0 14px}}
.dir h3{{margin:0 0 4px;font-size:1em}}
.dir ul{{margin:0;padding-left:18px}}
a:focus-visible{{outline:3px solid #c99a2e;outline-offset:2px}}
@media print{{.dirs{{columns:2}}}}
</style>
</head>
<body>
<header class="history">
  <div class="kicker">Year 7 Humanities</div>
  <h1>Teacher index</h1>
  <p>Every lesson's OneNote page, walls and worksheets, then every file on the site. Not linked from any student page.</p>
  <a class="back" href="../">&larr; Home</a>
</header>
<main>
{"".join(out)}
<p class="note">Teacher files marked <i>private</i> stay in the private repository because they are assessments
or hold someone else's copyright; they open only when signed in to GitHub as its owner. Pages marked <i>not linked for students</i> are reached only by their address; most are hidden so the class
does not see the models before drafting. The 4.3 Qin page online shows textbook pages until 31 December 2026,
so it stays unlinked for students.</p>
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
