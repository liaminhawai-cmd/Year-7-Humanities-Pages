#!/usr/bin/env python3
"""Copies teacher files from the private Year-7-Humanities repo into teacher/files/.

    python3 tools/publish_teacher_files.py        (run on a machine with both repos cloned side by side)

Why: the teacher index linked these files on GitHub, where a private repository
shows a 404 to anyone not signed in as its owner. In December 2026 the teacher
asked for them to be live, provided they carry no student data. This copies the
files that passed that check and strips author fields (Word core and app
properties, comment authors, PDF metadata) on the way.

Each file in PUBLISH was checked by hand before it was added, for:
  - student or staff names, in the text and in the file's metadata;
  - third-party copyright: only the teacher's own work, public domain sources,
    CC-licensed text with its credit, and textbook page references (not copies);
  - pictures of unknown origin.
Files that failed stay private and are listed in HELD with the reason. Do not
move one to PUBLISH without doing that check again.

The CI cannot run this (it has no access to the private repository); it runs
locally, and its output is committed. build_teacher_index.py links a site copy
when one exists and the private repository when not.
"""
import io
import pathlib
import re
import subprocess
import sys
import zipfile

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from build_teacher_index import site_copy  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
PRIVATE = ROOT.parent / "Year-7-Humanities"
DRAFTS = "origin/claude/ancient-australia-vocab-homework-xn8oiq"  # never merged in the private repo

AR = "curriculum/history/ancient-rome/"
AC = "curriculum/history/ancient-china/"
AA = "curriculum/history/ancient-australia/"
HW = AA + "vocabulary-homework/"

# (git ref, path). Ref "main" means the private repo's main branch.
PUBLISH = [("main", p) for p in [
    "1.4 Cause and Effect + Chronology task.docx",
    AR + "social-classes-role-cards.docx",
    AR + "3.2 Religion formative - Why did Rome become Christian.docx",
    AR + "lesson-4-1-roman-law-worksheet.docx",            # picture: Maccari, Cicero Denounces Catiline, 1889, public domain
    AR + "lesson-4-1-roman-law-worksheet-low-literacy.docx",
    AR + "lesson-4-3-roman-army-plan.docx",
    AR + "lesson-4-3-roman-army-worksheet.docx",
    AR + "lesson-4-3-roman-army-worksheet-low-literacy.docx",
    AR + "cat/Rome - Why did the Western Roman Empire fall - worksheet.docx",
    # China: pictures public domain or CC0 via Wikimedia Commons, text from Wikipedia (CC BY-SA 4.0)
    # or Project Gutenberg (public domain), each credited on the page; Oxford Big Ideas cited by page only.
    AC + "lesson-2-1-sources-and-significance-lesson-page.docx",
    AC + "lesson-2-1-sources-and-significance.pdf",
    AC + "lesson-2-1-sources-and-significance-teacher-notes.pdf",
    AC + "lesson-2-2-lesson-page.docx",
    AC + "lesson-2-2-stop-and-jot.pdf",
    AC + "lesson-2-2-stop-and-jot-key.pdf",
    AC + "lesson-2-4-lesson-page.docx",
    AC + "lesson-2-4-stop-and-jot.pdf",
    AC + "lesson-2-4-key.pdf",
    AC + "lesson-2-4-reading-buddhism.pdf",
    AC + "lesson-2-4-reading-confucianism.pdf",
    AC + "lesson-2-4-reading-daoism.pdf",
    AC + "lesson-3-1-lesson-page.docx",
    AC + "lesson-3-1-stop-and-jot.pdf",
    AC + "lesson-3-1-key.pdf",
    AC + "lesson-3-2-lesson-page.docx",
    AC + "lesson-3-2-stop-and-jot.pdf",
    AC + "lesson-3-2-key.pdf",
    AC + "lesson-4-3-booklet.pdf",
    AC + "lesson-4-3-key.pdf",
    AC + "lesson-4-3-debate-lesson-plan.pdf",
    AC + "lesson-4-3-debate-planner.pdf",
    AC + "lesson-4-3-debate-info-pack.pdf",
    AC + "lesson-4-3-debate-rubric.pdf",
    AC + "ancient-china-reading-pack.pdf",
    AC + "ancient-china-reading-pack-teacher-key.pdf",
    AC + "final-six-lessons.docx",
    "kinshipsourceanalysisworkshdeet2.docx",               # Kanyini quote, short and credited
    AA + "aboriginal-culture-answers.docx",
    AA + "word-book-options/OPTIONS.md",
    AA + "word-book-options/Word book A - full unit.pdf",
    AA + "word-book-options/Word book B - full unit.pdf",
    AA + "word-book-options/Word book C - full unit.pdf",
    # Class OneNote pages (PDF exports, curriculum/history/export-onenote.ps1). Published:
    # the China lesson pages built for this site, whose pictures are public domain and
    # credited, and pages with no pictures. Every other OneNote page stays private: they
    # carry textbook illustrations, a scanned textbook page, stock graphics and video
    # stills of unknown licence.
    AR + "onenote/01-vocabulary.pdf",
    AR + "onenote/02-sequence.pdf",
    AR + "onenote/03-topic-1-introduction-to-ancient-rome.pdf",
    AR + "onenote/05-1.1-cause-and-effect.pdf",
    AR + "onenote/08-1.2-table.pdf",
    AR + "onenote/11-event-summary.pdf",
    AR + "onenote/13-topic-2-roman-society.pdf",
    AR + "onenote/19-topic-3-politics-beliefs-and-values.pdf",
    AR + "onenote/22-topic-4-law-force-and-technology.pdf",
    AC + "onenote/02-introduction-to-ancient-china.pdf",
    AC + "onenote/06-society-in-ancient-china.pdf",
    AC + "onenote/07-2.1-sources-and-significance-alternative-lesson.pdf",
    AC + "onenote/08-2.1r-sources-and-significance-the-reading.pdf",
    AC + "onenote/09-2.1w-sources-and-significance-the-worksheet.pdf",
    AC + "onenote/12-2.4-the-three-ways.pdf",
    AC + "onenote/13-historical-significance-and-source-analysis.pdf",
    AC + "onenote/14-3.1-the-terracotta-army.pdf",
    AC + "onenote/15-3.2-the-great-wall.pdf",
    AC + "onenote/16-2.5-source-analysis-skills.pdf",
]] + [(DRAFTS, p) for p in [
    HW + "README.md",
    HW + "word-list.md",
    HW + "homework-worksheets-1-3.md",
    HW + "notes-for-vocab-hub.md",
    "curriculum/history/Year-7-History-Tier-2-Vocabulary-List.docx",
]]

HELD = {
    AR + "romulus-and-remus-student.pdf": "commercial play script (Zachary Hamby, Reaching Olympus, (c) 2020)",
    AR + "romulus-and-remus-teacher-guide.pdf": "from the same commercial book",
    AR + "social-classes-roleplay-guide.docx": "pictures of unknown origin",
    AR + "social-classes-roleplay.pptx": "eleven pictures of unknown origin",
    AR + "lesson-4-2-roman-technology-worksheet.docx": "textbook cutaway illustration and a published map",
    AR + "lesson-4-2-roman-technology-worksheet-low-literacy.docx": "the same pictures",
    AR + "lesson-4-3-roman-army-lesson-page.docx": "pictures exported from a textbook notebook",
    AR + "ancient-rome-101-student-worksheet.docx": "school worksheet with web pictures",
    AR + "ancient-rome-101-answer-key.docx": "key to the worksheet held above",
    AR + "cat/Year 7 History - Ancient Rome CAT - From Republic to Empire.docx": "assessment (the Rome CAT is encrypted on the site on purpose)",
    AR + "cat/Year 7 History - Ancient Rome CAT - Chronology and Cause and Effect (by skill).docx": "assessment",
    AR + "cat/Rome CAT - cause and effect table (scaffolded).docx": "assessment scaffold",
    AR + "cat/Rome CAT - accessible digital version.html": "assessment",
    AR + "Rome CAT draft - Why did the Republic become an empire.docx": "assessment",
    AC + "source-analysis-assessment.docx": "assessment; pictures and a quoted book without credit",
    AC + "source-analysis-rubric.docx": "assessment rubric",
    AA + "cat-2026/Year 7 History CAT 1 - Source Analysis (2026) - by skill.docx": "assessment; reproduces textbook text (Bunjil, History Alive)",
    AA + "cat-2026/Year 7 History CAT 1 - ELC (2026).docx": "assessment",
    AA + "cat-2026/Year 7 History CAT 1 - Practice (revision sources).docx": "assessment practice; museum photographs of unknown licence",
    AA + "cat-2026/Year 7 History CAT 1 - ELC Practice.docx": "assessment practice",
    AA + "aboriginal-culture-answers-visual.docx": "stock pictures",
}


def blank_office(data):
    """Return a .docx/.pptx with author, editor, company and comment authors emptied."""
    src = zipfile.ZipFile(io.BytesIO(data))
    out = io.BytesIO()
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as dst:
        for info in src.infolist():
            b = src.read(info.filename)
            if info.filename == "docProps/core.xml":
                s = b.decode("utf-8")
                s = re.sub(r"<(dc:creator|cp:lastModifiedBy)>[^<]*</\1>", r"<\1></\1>", s)
                b = s.encode("utf-8")
            elif info.filename == "docProps/app.xml":
                s = b.decode("utf-8")
                s = re.sub(r"<(Company|Manager)>[^<]*</\1>", r"<\1></\1>", s)
                b = s.encode("utf-8")
            elif re.match(r"word/(comments|document|people)\w*\.xml$", info.filename):
                s = b.decode("utf-8")
                s = re.sub(r'w:author="[^"]*"', 'w:author=""', s)
                s = re.sub(r'w:initials="[^"]*"', 'w:initials=""', s)
                b = s.encode("utf-8")
            dst.writestr(info, b)
    return out.getvalue()


def blank_pdf(data):
    import fitz  # PyMuPDF
    d = fitz.open(stream=data, filetype="pdf")
    d.set_metadata({})
    d.del_xml_metadata()
    return d.tobytes(garbage=3, deflate=True)


def main():
    if not PRIVATE.exists():
        raise SystemExit(f"needs the private repository at {PRIVATE}")
    subprocess.run(["git", "fetch", "-q", "origin"], cwd=PRIVATE, check=True)
    for ref, path in PUBLISH:
        if path in HELD:
            raise SystemExit(f"{path} is held: {HELD[path]}")
        data = subprocess.run(["git", "show", f"{ref}:{path}"], cwd=PRIVATE, capture_output=True, check=True).stdout
        low = path.lower()
        if low.endswith((".docx", ".pptx")):
            data = blank_office(data)
        elif low.endswith(".pdf"):
            data = blank_pdf(data)
        dest = ROOT / site_copy(path)
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)
        print(site_copy(path))
    print(f"{len(PUBLISH)} files copied, {len(HELD)} held")


if __name__ == "__main__":
    main()
