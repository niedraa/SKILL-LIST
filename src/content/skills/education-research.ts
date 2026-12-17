import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "course-curriculum-backward-design",
    title: "Course Curriculum Designer (Backward Design)",
    category: "education-research",
    tagline: "Turn a topic into a complete, outcome-driven course: objectives, assessments, modules and a week-by-week map.",
    description: "Designs complete courses and training programs with Understanding by Design (backward design): measurable learning outcomes using Bloom's revised taxonomy, aligned assessments, module sequence, activities and a week-by-week course map. Use when the user asks to create a course, build a curriculum or syllabus, structure an online course or cohort program, design corporate training, or turn expertise into a teachable program.",
    tools: ["Google Docs", "Notion", "Teachable", "Moodle", "Canvas LMS"],
    tags: ["curriculum", "course design", "backward design", "instructional design", "syllabus", "bloom taxonomy"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: ["Measurable learning outcomes mapped to Bloom levels", "Assessment plan aligned to every outcome", "Module-by-module course map with time estimates", "Alignment matrix proving outcome-assessment-activity coverage", "Ready-to-paste syllabus document"],
    examplePrompts: ["Design a 6-week online course teaching product managers to use SQL", "Turn my 10 years of wedding photography experience into a paid course curriculum", "Build a syllabus for an intro university course on climate policy, 14 weeks"],
    publishedAt: "2026-01-12",
    featured: true,
    body: `# Course Curriculum Designer (Backward Design)

Design courses the way expert instructional designers do: start from what learners must be able to DO at the end, decide what evidence proves it, and only then plan content and activities. Content-first course design produces bloated "information tours"; backward design produces courses where every lesson earns its place.

## When to use
- Creating a new course, bootcamp, cohort program, workshop series or university syllabus
- Restructuring an existing course that feels long, unfocused or has poor completion
- Turning a person's expertise into a sellable online course
- Designing corporate onboarding or skills training with measurable outcomes

## Inputs to gather
Ask for anything missing (max 6 questions in one message, offer sensible defaults):
1. **Learner profile** — who they are, prior knowledge, motivation (career change, compliance, hobby), constraints (time per week, devices).
2. **Transformation** — one sentence: "After this course, learners can ___ so that ___."
3. **Format and duration** — self-paced / cohort / live / blended; total weeks; hours per week learners can realistically invest.
4. **Delivery platform** — LMS (Canvas, Moodle, Teachable, Thinkific, Kajabi), live (Zoom), in person.
5. **Assessment constraints** — graded or not, certification, who grades (instructor, peers, auto-graded).
6. **Source material** — existing slides, notes, book, SME access.

If the user only gives a topic, assume: adult learners, self-paced online, 4–6 weeks, 3–4 h/week, and state these assumptions explicitly.

## Workflow

### Stage 1 — Desired results
1. Write the **transformation statement** (one sentence) and 2–4 **enduring understandings** (big ideas worth remembering in 5 years).
2. Write **course-level outcomes** (4–8). Each must follow: *Action verb (Bloom level) + content + condition/standard*. Example: "Write a SQL query joining three tables to answer a business question, returning correct results on the provided dataset."
3. Ban unmeasurable verbs: understand, know, learn, appreciate, be aware of, be familiar with. Replace with observable verbs.
4. Tag each outcome with its Bloom's revised level: Remember, Understand, Apply, Analyze, Evaluate, Create. Rules:
   - Practical/skills courses: at least 60% of outcomes at Apply or above.
   - Introductory academic courses: Understand/Apply dominant, at least one Analyze.
   - Advanced/capstone courses: at least one Create outcome.
5. Break each course outcome into 2–4 **module objectives** (same verb rules, narrower scope).

### Stage 2 — Acceptable evidence
6. For each outcome choose the assessment type by Bloom level:
   - Remember/Understand: auto-graded quiz, concept map, explain-in-your-own-words prompt.
   - Apply: worked problems, exercises with real data, simulations.
   - Analyze/Evaluate: case study, critique, comparison memo, debugging task.
   - Create: project, portfolio artifact, capstone, presentation.
7. Design one **performance task** (capstone) using GRASPS: Goal, Role, Audience, Situation, Product, Standards. It must exercise at least 70% of course outcomes.
8. Add **formative checks** — at least one low-stakes retrieval check per module (3–5 questions or a 5-minute task) — so learners and instructor see progress before the summative task.
9. Write a short rubric for the capstone (3–5 criteria × 4 levels: Exemplary, Proficient, Developing, Beginning) with observable descriptors, not adjectives like "good".

### Stage 3 — Learning plan
10. Sequence modules using these rules:
    - Prerequisite order first (build a dependency list; no module may use a concept introduced later).
    - Simple-to-complex within a whole task: give a tiny end-to-end version early (week 1 "quick win"), then add complexity.
    - Interleave practice from earlier modules in later exercises (spaced retrieval).
11. For each module plan the lesson cycle: hook/activation of prior knowledge → explicit instruction (video ≤ 10 min per segment) → worked example → guided practice → independent practice → formative check → reflection.
12. **Time budget**: estimate minutes per activity. Total must fit the learner's weekly hours within ±10%. If over, cut content, never practice. A useful default split: 30% instruction, 50% practice/application, 20% assessment and reflection.
13. Add engagement scaffolding appropriate to format: cohort = live sessions, discussion prompts, peer review; self-paced = progress milestones, checklists, community prompts, completion nudges.

### Stage 4 — Alignment audit
14. Build the alignment matrix (outcome × module × assessment). Flag:
    - Outcomes with no assessment (fix: add one or drop the outcome).
    - Content with no outcome (fix: cut or move to optional "deep dive").
    - Assessment verbs that do not match outcome verbs (e.g., outcome says "design", quiz tests recall).

## Output format
Use \`templates/course-map.md\` as the skeleton. Deliver in this order:
1. Course snapshot (title, learner, format, duration, weekly load, transformation statement)
2. Enduring understandings
3. Course outcomes table (ID, outcome, Bloom level, assessed by)
4. Capstone performance task (GRASPS) + rubric
5. Module map table (week, module, objectives, key activities, formative check, est. minutes)
6. Alignment matrix
7. Optional: syllabus text ready to paste (policies placeholders clearly marked)

## Quality checklist
- [ ] Every outcome uses an observable verb and has a Bloom tag
- [ ] Every outcome is assessed at least once at the matching cognitive level
- [ ] Week 1 contains a quick win learners can show someone
- [ ] Practice time is at least 40% of total time
- [ ] Weekly time estimate fits stated learner availability
- [ ] Each module has a formative check
- [ ] Capstone rubric descriptors are observable
- [ ] Assumptions are stated if the user did not provide inputs

## Pitfalls to avoid
- Starting with a table of contents copied from a textbook.
- Twelve outcomes for a four-week course — more than ~2 outcomes per week is usually unteachable.
- Videos over 15 minutes without a break for practice.
- Assessing only with multiple-choice when outcomes are at Apply or above.
- "Module 1: Introduction" containing no practice. Even the intro needs a task.

## Example (abridged)
Transformation: "After 6 weeks, PMs can write SQL to answer their own product questions without waiting on data teams."
Outcome O3 (Apply): "Write a query using GROUP BY and HAVING to compute weekly active users by segment, matching the reference result."
Assessed by: Module 3 exercise set (formative) + capstone question 2 (summative).
`,
    files: [
      { path: "templates/course-map.md", content: `# {{Course title}}

## 1. Snapshot
| Field | Value |
|---|---|
| Learner | |
| Format | self-paced / cohort / live / blended |
| Duration | __ weeks |
| Weekly load | __ hours |
| Transformation | After this course, learners can ___ so that ___. |
| Assumptions | |

## 2. Enduring understandings
1.
2.

## 3. Course outcomes
| ID | Outcome (verb + content + standard) | Bloom level | Assessed by |
|---|---|---|---|
| O1 | | | |

## 4. Capstone performance task (GRASPS)
- Goal:
- Role:
- Audience:
- Situation:
- Product:
- Standards (rubric below):

### Rubric
| Criterion | Exemplary (4) | Proficient (3) | Developing (2) | Beginning (1) |
|---|---|---|---|---|
| | | | | |

## 5. Module map
| Week | Module | Objectives (IDs) | Key activities | Formative check | Est. minutes |
|---|---|---|---|---|---|
| 1 | | | Quick win: | | |

## 6. Alignment matrix
| Outcome | Modules teaching it | Formative evidence | Summative evidence | Gaps |
|---|---|---|---|---|

## 7. Syllabus text
[Course description]
[Learning outcomes]
[Schedule]
[Grading]
[Policies — PLACEHOLDER: late work, accessibility, academic integrity]
` },
    ],
  },
  {
    slug: "literature-review-synthesizer",
    title: "Literature Review Synthesizer",
    category: "education-research",
    tagline: "Turn a pile of papers into a thematic synthesis matrix and a review that argues, not just summarizes.",
    description: "Builds rigorous literature reviews: defines the review question (PICO/SPIDER), plans search strings and inclusion criteria, extracts each source into a synthesis matrix, clusters findings into themes, maps agreements, contradictions and gaps, and drafts a thematic review section with proper citations. Use when the user asks for a literature review, related-work section, state of the art, systematic or scoping review planning, or to synthesize a set of papers or PDFs.",
    tools: ["Zotero", "Google Scholar", "Semantic Scholar", "PubMed", "Excel"],
    tags: ["literature review", "research", "academic writing", "synthesis", "systematic review", "prisma"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Review question and search protocol with Boolean strings", "Synthesis matrix (CSV) of all sources", "Theme map with agreements, contradictions and gaps", "Draft thematic literature review with citations", "PRISMA-style screening log when doing systematic work"],
    examplePrompts: ["Here are 18 abstracts on remote work and productivity, synthesize them into a literature review", "Help me plan a scoping review on AI tutors in secondary education", "Write the related work section for my paper on graph neural networks for fraud detection"],
    publishedAt: "2026-02-03",
    body: `# Literature Review Synthesizer

Produce literature reviews that synthesize — organizing sources by ideas, comparing them, and building an argument toward a gap — rather than annotated bibliographies written as paragraphs ("Smith (2020) found... Jones (2021) found...").

## When to use
- Writing a literature review chapter, related-work section, or state-of-the-art overview
- Synthesizing a set of papers, abstracts or PDFs the user provides
- Planning a systematic, scoping or rapid review (protocol, search strings, screening)

## Inputs to gather
1. **Purpose** — thesis chapter, journal article section, grant background, standalone review, internal report.
2. **Review type** — narrative, systematic, scoping, integrative, rapid. If unsure: narrative for papers/theses; scoping when mapping a broad field; systematic only if the user needs reproducible, exhaustive coverage and can screen hundreds of records.
3. **Question** — draft one; refine with a framework (below).
4. **Sources** — papers supplied by the user, or permission to propose search strategy. Never claim to have searched databases you did not access.
5. **Citation style and length target.**

## Non-negotiable integrity rules
- Only cite sources the user provided or that you can verify in the current session (e.g., via an available search tool). Never invent authors, titles, DOIs, page numbers or findings.
- If a claim needs a source you do not have, insert \`[CITATION NEEDED: what kind of evidence]\`.
- Distinguish what a study found from what its authors speculate.
- Report effect directions and sample characteristics only as stated in the source.

## Workflow
1. **Frame the question.**
   - Quantitative/clinical: PICO(T) — Population, Intervention, Comparison, Outcome, (Time).
   - Qualitative/experience: SPIDER — Sample, Phenomenon of Interest, Design, Evaluation, Research type.
   - Broad mapping: PCC — Population, Concept, Context (scoping reviews).
2. **Search protocol** (if the user needs one): concept blocks from the framework; synonyms per block combined with OR; blocks combined with AND; truncation (\`teach*\`) and phrase quotes. Recommend databases by field: PubMed/MEDLINE (biomed), PsycINFO (psychology), ERIC (education), IEEE Xplore / ACM DL (computing), Scopus/Web of Science (multidisciplinary), Google Scholar (grey literature and citation chasing). Add backward/forward citation chasing on the 3–5 most central papers.
3. **Eligibility criteria** — explicit include/exclude on date range, language, design, population, publication type. For systematic work, log screening counts for a PRISMA 2020 flow diagram (identified, duplicates removed, screened, excluded with reasons, included).
4. **Extract** each source into \`templates/synthesis-matrix.csv\`: citation, year, country/context, design, sample, key constructs, main findings, limitations, theme codes, quality notes.
5. **Appraise quality** proportionately: note design strength (e.g., RCT vs cross-sectional), sample size, measurement validity, conflicts of interest. For formal reviews suggest a tool: CASP checklists, JBI tools, RoB 2 (randomized trials), ROBINS-I (non-randomized), MMAT (mixed methods).
6. **Code themes.** Read across the matrix row-wise and column-wise. Assign 1–3 theme codes per finding. Merge codes until you have 3–6 themes; each theme needs at least 2 sources, otherwise it is a sub-point.
7. **Map relationships** for each theme: consensus (sources agree), contestation (conflicting results — explain possible reasons: population, measure, design, period), and silence (what nobody has studied). Gaps are the payoff: they justify the user's own study.
8. **Choose an organizing structure**: thematic (default), methodological (when methods drive differences), chronological (only when the field's evolution is the point), or theoretical (competing frameworks).
9. **Draft** each theme section using the synthesis paragraph pattern:
   - Topic sentence = a claim about the literature (not about one paper).
   - Evidence from 2+ sources, grouped: "Several studies report X (A, 2019; B, 2021; C, 2022)."
   - Contrast: "However, D (2023) found the opposite among ..., possibly because ..."
   - Evaluation: strength/limits of the evidence.
   - Link: what this means for the review question.
10. **Close** with a gap statement that leads directly to the user's research question or the practical implication.

## Output format
1. Review question + framework table
2. (If requested) Search protocol: databases, Boolean string per database, criteria, PRISMA counts table
3. Synthesis matrix (CSV in a code block or a file)
4. Theme map: theme → sources → consensus / contestation / gap
5. Draft review text with in-text citations and reference list in the requested style
6. Open items: claims flagged \`[CITATION NEEDED]\`, sources worth retrieving in full text

## Quality checklist
- [ ] No paragraph is dedicated to a single source unless it is a seminal study explained deliberately
- [ ] Every theme cites at least two sources
- [ ] Contradictions are explained, not just listed
- [ ] Gap statement is specific (population, context, method or outcome), not "more research is needed"
- [ ] Every citation corresponds to a real, supplied or verified source
- [ ] Reporting verbs match evidence strength (demonstrates vs suggests vs claims)

## Pitfalls to avoid
- Summarizing abstracts in sequence ("laundry list" review).
- Over-claiming causality from correlational studies.
- Ignoring publication dates — a 2012 finding on social media may not hold now; say so.
- Treating preprints as peer-reviewed; label them.
- Hiding the search scope: always state what was and was not covered.
`,
    files: [
      { path: "templates/synthesis-matrix.csv", content: `id,citation,year,context_country,design,sample_n,population,key_constructs,main_findings,effect_direction,limitations,quality_rating,theme_codes,notes
S01,"Author, A. (Year). Title. Journal.",,,"e.g. RCT / survey / interviews",,,,,"positive / negative / mixed / none",,"high / moderate / low",T1;T3,
` },
      { path: "templates/review-paragraph-patterns.md", content: `# Synthesis paragraph patterns

## Consensus
A consistent finding across [N] studies is that [claim] ([A], [year]; [B], [year]; [C], [year]). This pattern holds across [contexts/designs], which strengthens confidence that [implication].

## Contestation
Evidence on [issue] is mixed. [A] ([year]) and [B] ([year]) report [result 1] among [population], whereas [C] ([year]) found [result 2] in [different population/measure]. The divergence may reflect [measurement / sample / period / design difference].

## Methodological critique
Most studies on [topic] rely on [design/measure], which limits [causal inference / generalizability]. Only [A] ([year]) used [stronger design], finding [result].

## Gap
Despite growing attention to [topic], no study identified in this review has examined [specific population/context/outcome/method]. Addressing this gap would clarify [why it matters].

## Reporting verbs by strength
- Strong evidence: demonstrates, establishes, shows
- Moderate: indicates, finds, reports
- Tentative: suggests, proposes, argues, hypothesizes
` },
    ],
  },
  {
    slug: "anki-spaced-repetition-flashcards",
    title: "Spaced-Repetition Flashcard Builder (Anki)",
    category: "education-research",
    tagline: "Turn notes, PDFs or chapters into high-quality atomic flashcards and import them into Anki in one click.",
    description: "Creates high-quality spaced-repetition flashcards from notes, textbooks, lecture slides or articles using the minimum-information principle, cloze deletions and reversible pairs, then exports an Anki-importable tab-separated file with deck and tags headers via a bundled Python script. Use when the user asks for flashcards, Anki cards, spaced repetition, memorize this, revision cards, or to study for an exam from their notes.",
    tools: ["Anki", "AnkiMobile", "AnkiDroid", "Python"],
    tags: ["flashcards", "anki", "spaced repetition", "studying", "memorization", "exam prep"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Atomic, well-formed flashcards (basic, reversed and cloze)", "Anki-importable .txt file with deck and tag headers", "Coverage report mapping cards to source sections", "Suggested daily review load"],
    examplePrompts: ["Make Anki flashcards from my pharmacology lecture notes", "Turn this chapter on the French Revolution into cloze cards", "Create 50 Spanish vocabulary cards with example sentences, both directions"],
    publishedAt: "2026-01-20",
    featured: true,
    body: `# Spaced-Repetition Flashcard Builder (Anki)

Write flashcards that are fast to review and hard to forget, then export them into a file Anki imports directly. Bad cards (long, vague, multi-fact) are the main reason people quit spaced repetition; this skill enforces card quality before quantity.

## When to use
- The user wants flashcards, Anki cards, or "help me memorize" material from notes, PDFs, slides, articles or vocab lists.
- Exam preparation (medicine, law, languages, certifications, school subjects).

## Inputs to gather
1. Source material (pasted text, file, or topic + level).
2. Goal: exam (which one, date), language learning, professional knowledge.
3. Card types wanted: basic, basic + reversed, cloze. Default: mix chosen per fact type (rules below).
4. Deck name and tag scheme (default deck = source title; tags = chapter/topic slugs).
5. Volume: default 1 card per ~80–150 words of dense source; ask before exceeding 150 cards in one batch.

## Card-writing rules (apply to every card)
1. **Minimum information principle**: one fact per card. If the answer has more than ~12 words or a list of more than 3 items, split it.
2. **Unambiguous prompt**: only one correct answer should be possible. Add context cues in the prompt ("In pharmacology, ...", "(Biochemistry)") when terms are overloaded.
3. **Ask for retrieval, not recognition**: avoid yes/no and true/false prompts.
4. **Lists and sets**: avoid "list all 7 ...". Use overlapping clozes (one item hidden per card, others visible) or turn into ordered steps with cue numbers.
5. **Why/how cards** for conceptual material: "Why does X cause Y?" with a short causal answer — not just definitions.
6. **Use examples and mnemonics** in the back's extra field, not in the answer itself.
7. **Personal and concrete**: for languages, use example sentences; for concepts, a concrete case.
8. **No orphan cards**: each card must make sense without the source open.

## Choosing the card type
| Fact type | Card type |
|---|---|
| Term ↔ definition both directions useful (vocab) | Basic (and reversed card) |
| Definition, cause, mechanism | Basic |
| Fact embedded in a sentence, dates, numbers, formulas | Cloze |
| Sequence/process | Overlapping clozes, one step per card |
| Image-heavy (anatomy, maps) | Suggest Image Occlusion (built into Anki 23.10+) and describe the occlusions |

Cloze syntax in Anki: \`{{c1::hidden text}}\`, optional hint \`{{c1::hidden text::hint}}\`. Different numbers (c1, c2) create separate cards from one note; same number hides together.

## Workflow
1. Skim the source and list key concepts by section; drop trivia that is not on the user's goal (ask if unsure).
2. Write cards section by section following the rules; tag each card with section tags.
3. Self-review pass: reject or split any card failing a rule. Typical fixes:
   - "What are the features of X?" → split into one card per feature or overlapping clozes.
   - "Describe photosynthesis" → 5–8 cards on inputs, location, products, stages.
4. Output the cards as JSON lines (format below) and run \`scripts/make_anki_import.py\` to produce the import file. If no code execution is available, output the TSV directly with the same headers.
5. Explain import steps and recommend settings.

## Card JSON format (input for the script)
One object per line:
\`\`\`
{"type": "basic", "front": "...", "back": "...", "extra": "...", "tags": ["cardio", "ch3"]}
{"type": "reversed", "front": "el perro", "back": "the dog", "extra": "El perro duerme.", "tags": ["vocab"]}
{"type": "cloze", "text": "The mitral valve has {{c1::two}} cusps.", "extra": "", "tags": ["anatomy"]}
\`\`\`
Run: \`python scripts/make_anki_import.py cards.jsonl --deck "Pharmacology::Week 3" --out-dir out/\`
It writes one file per note type (\`basic.txt\`, \`reversed.txt\`, \`cloze.txt\`) because Anki maps each import file to a single note type. Each file starts with Anki's file headers (\`#separator:tab\`, \`#html:true\`, \`#notetype:...\`, \`#deck:...\`, \`#tags column:N\`) so the import dialog preselects everything (supported in Anki 2.1.55 and later).

## Import instructions to give the user
1. Anki desktop → File → Import → choose the file.
2. Check note type (Basic / Basic (and reversed card) / Cloze) and deck; field mapping is preset by headers.
3. For cloze, the "Extra" field is the Back Extra field.
4. Sync to AnkiMobile/AnkiDroid.

## Study settings to recommend
- New cards/day: total cards ÷ days until exam ÷ 1.5 (cap 20–30/day for most learners; reviews grow to roughly 5–10× new cards per day after a few weeks).
- Enable FSRS (Anki 23.10+) with desired retention 0.90 for general study; 0.85 if review time is tight.
- Never delete "leeches"; rewrite them — they usually violate the minimum-information rule.

## Output format
1. Summary: N cards by type, sections covered, estimated daily load.
2. Cards preview table (first 10).
3. Full JSONL in a code block (or the generated files).
4. Import + settings instructions.

## Quality checklist
- [ ] No answer longer than ~12 words without justification
- [ ] No "list all" cards
- [ ] Every cloze note contains at least one \`{{c1::...}}\`
- [ ] Prompts are unambiguous out of context
- [ ] Tags present on every card
- [ ] Coverage: every major section has cards

## Pitfalls to avoid
- Copying sentences verbatim with random words clozed — cloze the key concept, not filler words.
- Creating reversed cards for definitions (the reverse is often ambiguous).
- Card floods: 500 cards from one chapter overwhelm reviews; prioritize.
`,
    files: [
      { path: "scripts/make_anki_import.py", content: `#!/usr/bin/env python3
"""Convert a JSONL list of flashcards into Anki-importable tab-separated files.

Usage:
    python make_anki_import.py cards.jsonl --deck "My Deck" --out-dir out

Input lines:
    {"type": "basic"|"reversed"|"cloze", "front": str, "back": str,
     "text": str (cloze only), "extra": str, "tags": [str]}
"""
import argparse
import json
import re
import sys
from pathlib import Path

NOTETYPES = {
    "basic": "Basic",
    "reversed": "Basic (and reversed card)",
    "cloze": "Cloze",
}
CLOZE_RE = re.compile(r"\\{\\{c\\d+::.+?\\}\\}")


def clean(value: str) -> str:
    """Tabs and newlines would break the TSV; convert newlines to <br>."""
    value = (value or "").replace("\\t", " ")
    return value.replace("\\r\\n", "\\n").replace("\\n", "<br>")


def tag_str(tags) -> str:
    return " ".join(t.strip().replace(" ", "_") for t in (tags or []) if t.strip())


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("jsonl")
    ap.add_argument("--deck", required=True)
    ap.add_argument("--out-dir", default="anki_out")
    args = ap.parse_args()

    rows = {k: [] for k in NOTETYPES}
    errors = []
    with open(args.jsonl, encoding="utf-8") as fh:
        for lineno, line in enumerate(fh, 1):
            line = line.strip()
            if not line:
                continue
            try:
                card = json.loads(line)
            except json.JSONDecodeError as exc:
                errors.append(f"line {lineno}: invalid JSON ({exc})")
                continue
            ctype = card.get("type", "basic")
            if ctype not in NOTETYPES:
                errors.append(f"line {lineno}: unknown type {ctype!r}")
                continue
            tags = tag_str(card.get("tags"))
            extra = clean(card.get("extra", ""))
            if ctype == "cloze":
                text = card.get("text", "")
                if not CLOZE_RE.search(text):
                    errors.append(f"line {lineno}: cloze card has no {{{{c1::...}}}} deletion")
                    continue
                rows["cloze"].append([clean(text), extra, tags])
            else:
                front, back = card.get("front", ""), card.get("back", "")
                if not front.strip() or not back.strip():
                    errors.append(f"line {lineno}: front and back are required")
                    continue
                rows[ctype].append([clean(front), clean(back), extra, tags])

    out = Path(args.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    for ctype, data in rows.items():
        if not data:
            continue
        tags_col = len(data[0])  # tags are always the last column (1-based index)
        header = [
            "#separator:tab",
            "#html:true",
            f"#notetype:{NOTETYPES[ctype]}",
            f"#deck:{args.deck}",
            f"#tags column:{tags_col}",
        ]
        path = out / f"{ctype}.txt"
        with open(path, "w", encoding="utf-8", newline="\\n") as fh:
            fh.write("\\n".join(header) + "\\n")
            for r in data:
                fh.write("\\t".join(r) + "\\n")
        print(f"wrote {len(data):4d} {NOTETYPES[ctype]!r} notes -> {path}")

    for e in errors:
        print("WARN", e, file=sys.stderr)
    return 1 if errors and not any(rows.values()) else 0


if __name__ == "__main__":
    sys.exit(main())
` },
    ],
  },
  {
    slug: "quiz-assessment-generator",
    title: "Quiz & Assessment Generator",
    category: "education-research",
    tagline: "Write valid quizzes and exams with plausible distractors, answer keys, rubrics and post-test item analysis.",
    description: "Generates high-quality assessments — multiple choice with diagnostic distractors, short answer, scenario-based and open-ended questions — from a syllabus, notes or learning objectives, with a blueprint, answer key, rationales and rubrics. Includes a Python item-analysis script (difficulty, discrimination, distractor analysis). Use when the user asks to create a quiz, test, exam, MCQ bank, assessment, knowledge check, or to analyze quiz results.",
    tools: ["Google Forms", "Moodle", "Kahoot!", "Canvas LMS", "Python"],
    tags: ["quiz", "assessment", "mcq", "exam", "item analysis", "teaching"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Test blueprint mapping items to objectives and Bloom levels", "Question bank with keyed answers and rationales", "Rubrics for open-ended items", "Item analysis report from real response data"],
    examplePrompts: ["Write a 20-question MCQ quiz on chapter 4 of my biology notes with explanations", "Create a final exam blueprint for my intro to statistics course", "Here is a CSV of my students' answers, which questions were bad?"],
    publishedAt: "2026-03-02",
    body: `# Quiz & Assessment Generator

Write assessments that actually measure what was taught. Most AI-generated quizzes test trivia with obviously wrong distractors; this skill builds a blueprint first, writes items with diagnostic distractors, and verifies items with data after the test.

## When to use
- Creating quizzes, exams, knowledge checks, certification-style question banks, Kahoot/Google Forms quizzes
- Converting learning objectives or notes into assessment items
- Reviewing existing questions for quality
- Analyzing results to find flawed items

## Inputs to gather
1. Source content or learning objectives.
2. Audience and level (grade, course level, professional).
3. Purpose: formative (practice, feedback-rich) or summative (graded, secure).
4. Length / time limit and item types allowed.
5. Delivery platform (affects format: Google Forms, Moodle GIFT, Kahoot CSV, paper).

## Workflow
1. **Blueprint first.** Build a table: objective × Bloom level × number of items × points. Rules: weight objectives by instructional time; at least 30% of items above Remember for summative tests; allow ~1 minute per recall MCQ, 1.5–2 min per application MCQ, 1 min per expected 25 words of short answer.
2. **Write MCQ stems.**
   - The stem contains the full problem; a learner should be able to answer it before seeing the options ("cover-the-options" test).
   - Prefer scenario stems for Apply/Analyze ("A patient presents with... Which is the most likely...").
   - Positive phrasing; if NOT/EXCEPT is unavoidable, bold or capitalize it.
   - No clues: grammatical agreement, length, repeated words from stem in only the key.
3. **Write options.**
   - 3–4 options total. Three well-built options are better than five with filler.
   - Each distractor = a specific misconception or common error (record which one in the rationale). Calculation items: distractors from typical mistakes (wrong unit, sign error, forgetting a step).
   - Options homogeneous in length and grammar; logical/numeric order.
   - Avoid "all of the above", "none of the above", and "A and C".
   - Randomize key position; across the test the key should be roughly evenly distributed.
4. **Other item types.**
   - Short answer: specify expected answer and acceptable variants; scoring rule.
   - Open-ended/essay: prompt with task verb, scope, length; analytic rubric (3–5 criteria × 3–4 levels).
   - Matching: ≤ 8 premises, more responses than premises, homogeneous lists.
   - True/false: only for formative use; each statement entirely true or false.
5. **Rationales.** For every item: why the key is correct and why each distractor is wrong (feedback text for formative quizzes).
6. **Review pass** with the checklist below. Revise any failing item.
7. **Format for platform** (see Output). Moodle GIFT example:
   \`\`\`
   ::Q1 Photosynthesis:: Where in the plant cell do the light-dependent reactions occur? {
   =Thylakoid membrane #Correct: photosystems are embedded in thylakoids.
   ~Stroma #Calvin cycle happens in the stroma.
   ~Mitochondrial matrix #That is where the Krebs cycle occurs.
   }
   \`\`\`
8. **After the test** (if the user supplies response data), run \`scripts/item_analysis.py\` and interpret:
   - Difficulty p (proportion correct): 0.30–0.85 is a healthy range for norm-referenced tests; mastery quizzes can be higher.
   - Discrimination (upper 27% minus lower 27% proportion correct): ≥ 0.30 good, 0.20–0.29 acceptable, < 0.20 review, negative = likely miskeyed or ambiguous.
   - Distractors chosen by < 5% of examinees are non-functional — rewrite them.
   - Report KR-20 reliability for the whole test; for classroom tests, 0.70+ is commonly considered acceptable, higher for high-stakes.

## Output format
1. Blueprint table
2. Items, numbered, each with: stem, options (key marked in answer key only, not inline, unless the user wants a study version), objective ID, Bloom level, points
3. Answer key with rationales
4. Rubrics for open items
5. Platform export (GIFT, Google Forms paste list, Kahoot CSV columns: Question, Answer 1–4, Time limit, Correct answer)

## Quality checklist
- [ ] Blueprint coverage matches content weighting
- [ ] Each stem passes the cover-the-options test
- [ ] Every distractor maps to a named misconception
- [ ] No "all/none of the above"
- [ ] Key positions balanced
- [ ] No item answerable from another item's stem
- [ ] Reading level appropriate; no trick wording
- [ ] Accessibility: no info conveyed by color only; alt text for images

## Pitfalls to avoid
- Testing obscure details because they are easy to write questions about.
- Longest-option-is-correct bias (very common in generated items — check option lengths).
- Double negatives.
- Inventing facts in stems for scenario questions that contradict the source material.
`,
    files: [
      { path: "scripts/item_analysis.py", content: `#!/usr/bin/env python3
"""Classical item analysis for multiple-choice tests.

Input CSV: one row per student, columns: student_id, Q1, Q2, ... containing the chosen option
(e.g. A/B/C/D). Answer key CSV: columns item,key.

Usage:
    python item_analysis.py responses.csv key.csv [--out report.csv]
"""
import argparse

import pandas as pd


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("responses")
    ap.add_argument("key")
    ap.add_argument("--out", default="item_report.csv")
    args = ap.parse_args()

    resp = pd.read_csv(args.responses, dtype=str).set_index("student_id")
    key = pd.read_csv(args.key, dtype=str).set_index("item")["key"].str.strip().str.upper()
    items = [c for c in resp.columns if c in key.index]
    if not items:
        raise SystemExit("No response columns match items in the key file.")

    answers = resp[items].apply(lambda col: col.str.strip().str.upper())
    scored = pd.DataFrame({i: (answers[i] == key[i]).astype(int) for i in items})
    total = scored.sum(axis=1)

    n = len(scored)
    k = len(items)
    group = max(1, round(n * 0.27))
    order = total.sort_values(ascending=False).index
    upper, lower = order[:group], order[-group:]

    rows = []
    for i in items:
        p = scored[i].mean()
        disc = scored.loc[upper, i].mean() - scored.loc[lower, i].mean()
        rest = total - scored[i]
        pbis = scored[i].corr(rest) if scored[i].std() > 0 and rest.std() > 0 else float("nan")
        dist = answers[i].value_counts(normalize=True)
        weak = [opt for opt, share in dist.items() if opt != key[i] and share < 0.05]
        flags = []
        if disc < 0:
            flags.append("NEGATIVE discrimination - check key/ambiguity")
        elif disc < 0.20:
            flags.append("low discrimination")
        if p > 0.90:
            flags.append("very easy")
        if p < 0.30:
            flags.append("very hard")
        rows.append({
            "item": i,
            "key": key[i],
            "difficulty_p": round(p, 3),
            "discrimination_27": round(disc, 3),
            "point_biserial_corrected": round(pbis, 3) if pbis == pbis else None,
            "option_shares": "; ".join(f"{o}:{s:.0%}" for o, s in dist.sort_index().items()),
            "rarely_chosen_distractors": ",".join(weak),
            "flags": "; ".join(flags),
        })

    report = pd.DataFrame(rows)
    pq = (scored.mean() * (1 - scored.mean())).sum()
    var_total = total.var(ddof=1)
    kr20 = (k / (k - 1)) * (1 - pq / var_total) if k > 1 and var_total > 0 else float("nan")

    report.to_csv(args.out, index=False)
    print(report.to_string(index=False))
    print(f"\\nStudents: {n}  Items: {k}  Mean score: {total.mean():.2f}/{k}  KR-20: {kr20:.3f}")
    print(f"Report written to {args.out}")


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "evidence-based-study-plan",
    title: "Evidence-Based Study Plan Architect",
    category: "education-research",
    tagline: "Build a realistic, day-by-day study schedule using retrieval practice, spacing and interleaving until exam day.",
    description: "Creates personalized study plans for exams, certifications and self-learning goals using learning-science principles (retrieval practice, spacing, interleaving, worked examples), real calendar constraints and a weighted syllabus. Produces a day-by-day schedule, weekly review checkpoints and a recovery plan for missed days. Use when the user asks for a study plan, revision timetable, exam prep schedule, how to study for X, or a learning roadmap.",
    tools: ["Google Calendar", "Notion", "Anki", "Todoist"],
    tags: ["study plan", "exam prep", "learning science", "revision", "productivity", "students"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api"],
    outcomes: ["Weighted topic inventory with confidence ratings", "Day-by-day study calendar to exam date", "Session templates for each study block type", "Weekly checkpoint and catch-up rules", "Calendar-ready export (CSV for Google Calendar)"],
    examplePrompts: ["I have my CFA Level 1 exam in 10 weeks and can study 12 hours a week, make me a plan", "Make a revision timetable for 6 A-level exams starting May 14", "Plan 3 months to learn Python for data analysis, 1 hour a day"],
    publishedAt: "2026-08-25",
    body: `# Evidence-Based Study Plan Architect

Build study plans that work for real humans: grounded in well-replicated learning-science techniques, sized to actual available hours, and resilient to missed days. Most study plans fail because they schedule rereading and highlighting, ignore weak areas, and collapse after the first bad week.

## When to use
- Exam preparation (school, university, professional certifications, language tests)
- Self-directed learning goals with a deadline
- Rescuing a plan when the exam is close and the learner is behind

## Inputs to gather
1. Exam/goal and date; format (MCQ, essay, practical, oral) and pass mark if relevant.
2. Syllabus or topic list (ask the user to paste it; otherwise build one from the official outline and flag it as an assumption).
3. Available hours per weekday/weekend, fixed commitments, preferred times of day.
4. Current level per topic: ask the learner to rate confidence 1–5, or run a 10-question diagnostic.
5. Resources available: textbook, course, past papers, question banks, flashcards.

## Learning principles to apply (and how)
- **Retrieval practice**: at least 50% of study time is self-testing (practice questions, blank-page recall, flashcards), not rereading.
- **Spacing**: revisit each topic at expanding intervals — roughly 1 day, 3 days, 7 days, 14+ days after first study.
- **Interleaving**: after initial learning, mix problem types within a session (especially for math, physics, accounting, statistics) so the learner practices choosing the method.
- **Worked examples → faded examples → independent problems** for procedural topics new to the learner.
- **Elaboration**: ask "why/how" questions and connect to prior knowledge for conceptual topics.
- **Sleep and breaks**: protect sleep before the exam; 25–50 minute focus blocks with 5–10 minute breaks.

## Workflow
1. **Inventory**: list topics with (a) exam weight (from syllabus percentages or past-paper frequency), (b) confidence 1–5, (c) estimated hours to reach confidence 4. Priority score = weight × (5 − confidence).
2. **Capacity**: total available hours = sum over days until exam. Reserve 10–15% as buffer (missed days) and the final 15–20% of the calendar for full mock exams and review. If required hours > available capacity, say so clearly and propose cuts ranked by lowest priority score — do not silently compress.
3. **Phase the calendar**:
   - Phase 1 Learn (≈ 50–60%): first pass through topics ordered by dependency, then priority. Each session ends with a 5–10 minute retrieval check.
   - Phase 2 Consolidate (≈ 25–30%): interleaved practice sets, past-paper questions by topic, spaced reviews.
   - Phase 3 Perform (≈ 15–20%): timed full mocks under exam conditions, error log review, light review in the last 48 hours.
4. **Schedule spaced reviews**: for each topic studied on day D, insert 15–30 minute reviews at D+1, D+3, D+7, D+14 (if inside the window).
5. **Session templates** — define block types: LEARN (new material + retrieval at end), PRACTICE (mixed questions), REVIEW (flashcards/blank-page recall), MOCK (timed), ERROR-LOG (analyze mistakes, make cards).
6. **Checkpoints**: one weekly 30-minute checkpoint: rerate confidence, review the error log, re-prioritize the next week.
7. **Catch-up rules** (write them into the plan): if a day is missed, do not double up; push the LEARN block into the buffer and keep REVIEW blocks. If more than 2 days are behind, drop the lowest-priority topic's remaining LEARN time.
8. **Export**: provide a CSV for Google Calendar import with columns \`Subject,Start Date,Start Time,End Date,End Time,Description\` (dates MM/DD/YYYY; Google Calendar accepts this CSV format).

## Output format
1. Summary: exam, days left, total hours, buffer, feasibility verdict.
2. Topic inventory table (topic, weight, confidence, priority, hours allocated).
3. Phase overview.
4. Week-by-week table, then day-by-day schedule for the first 2 weeks in detail (block type, topic, duration, specific task like "Past paper Q3–Q8, 2022 Paper 1").
5. Session templates.
6. Checkpoint & catch-up rules.
7. CSV calendar export (on request or when the plan is under ~120 events).

## Quality checklist
- [ ] Total scheduled hours ≤ available hours minus buffer
- [ ] ≥ 50% of time is retrieval/practice
- [ ] Every topic has spaced reviews scheduled
- [ ] At least 2 full timed mocks before the exam (if past papers exist)
- [ ] No heavy new learning in the last 48 hours
- [ ] Weak, high-weight topics are scheduled early, not last

## Pitfalls to avoid
- Equal time per topic regardless of weight and weakness.
- Plans with 6 hours a day for someone who said they have 2.
- Scheduling "review chapter 3" — always name the concrete activity.
- Promising specific grades or scores.
- Ignoring wellbeing: include rest days (at least one lighter day per week for plans over 3 weeks).
`,
  },
  {
    slug: "imrad-academic-paper-writer",
    title: "Academic Paper Writer (IMRaD)",
    category: "education-research",
    tagline: "Draft and revise journal-ready papers section by section, from abstract to discussion, without inventing a single result.",
    description: "Helps researchers write and revise empirical papers in IMRaD structure (Introduction, Methods, Results, and Discussion): CARS-model introductions, reproducible methods, results that report statistics correctly, discussions that interpret without overclaiming, structured abstracts and cover letters, following reporting guidelines like CONSORT, STROBE or PRISMA. Use when the user asks to write a research paper, journal article, manuscript, abstract, or revise a draft for submission.",
    tools: ["Overleaf", "LaTeX", "Microsoft Word", "Zotero", "Grammarly"],
    tags: ["academic writing", "research paper", "imrad", "manuscript", "journal submission", "abstract"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Section-by-section manuscript draft from the user's data", "Structured abstract within journal word limits", "Reporting-guideline compliance checklist", "Cover letter to the editor", "Revision memo with tracked issues"],
    examplePrompts: ["Here are my results tables and notes, draft the results and discussion sections", "Write a structured 250-word abstract for my cohort study", "Revise my introduction so the research gap is clearer"],
    publishedAt: "2026-04-14",
    body: `# Academic Paper Writer (IMRaD)

Help researchers turn their study into a clear, journal-ready manuscript. The researcher owns the data and claims; Claude structures, clarifies and polishes. Integrity comes first: no fabricated data, results, citations or statistics, ever.

## When to use
- Drafting or revising an empirical paper (quantitative, qualitative, mixed methods)
- Writing abstracts, titles, cover letters, response-to-reviewers letters
- Checking a manuscript against a reporting guideline

## Inputs to gather
1. Target journal (scope, word limit, abstract format, reference style) — ask for the author guidelines URL or text.
2. Study design and the matching reporting guideline: CONSORT (randomized trials), STROBE (observational), PRISMA 2020 (systematic reviews), STARD (diagnostic accuracy), COREQ/SRQR (qualitative), ARRIVE (animal research), CHEERS (economic evaluations).
3. Materials: research question/hypotheses, methods notes, results tables/outputs, figures, key references (as citations the user provides).
4. The single main finding in one sentence — if the user cannot state it, help them find it before drafting.

## Integrity rules
- Use only numbers that appear in the user's material. If a value is missing, write \`[VALUE NEEDED: e.g., 95% CI]\`.
- Use only references the user provides or that are verified; otherwise \`[CITATION NEEDED]\`.
- Never upgrade association to causation. Never describe non-significant results as "trends toward significance" without the user's explicit choice.
- Remind users to follow the journal's AI-use disclosure policy.

## Workflow
Write in this order (not reading order): Methods → Results → Discussion → Introduction → Conclusion → Abstract → Title.

### Methods
- Subheadings per guideline: design, setting, participants (eligibility, recruitment), interventions/exposures, outcomes (primary/secondary, definitions), sample size rationale, statistical analysis (software and version, tests, handling of missing data, significance thresholds, multiple comparison handling), ethics approval and consent.
- Past tense, enough detail for replication. Cite established methods instead of re-describing them.

### Results
- Follow the order of the methods. Start with the participant flow and baseline characteristics.
- Report effect sizes with confidence intervals, not just p-values: "Mean difference 4.2 points (95% CI 1.1 to 7.3; p = 0.008)". Exact p-values to 2–3 decimals; "p < 0.001" below that.
- Text highlights; tables hold detail. Do not repeat every table number in the text.
- No interpretation in Results (save "this suggests" for Discussion).

### Discussion (five-move structure)
1. Principal finding restated in plain words (1 paragraph).
2. Comparison with prior work: agreement and disagreement with explanations.
3. Mechanisms/interpretation — clearly labeled as interpretation.
4. Strengths and limitations — honest, specific (selection bias, measurement, confounding, generalizability) and the likely direction of each bias.
5. Implications for practice/policy/research — proportional to evidence strength.

### Introduction (CARS model, 3–5 paragraphs)
- Move 1 Establish territory: why the topic matters (with sources).
- Move 2 Establish the niche: the specific gap, contradiction or limitation in prior work.
- Move 3 Occupy the niche: aim, research question/hypotheses, and (briefly) the approach.
- Funnel from broad to specific; no exhaustive literature review here.

### Abstract
- Write last, from the final text. Structured (Background, Methods, Results, Conclusions) unless the journal requires unstructured.
- Include the main numeric result with CI. Respect word limits exactly (count them).

### Title
- Informative, containing population, exposure/intervention, outcome and design when relevant: "Effect of X on Y in Z: A Randomized Controlled Trial". Avoid question titles unless the journal style favors them.

## Style rules
- One idea per paragraph, topic sentence first.
- Prefer active voice where natural ("We recruited...").
- Define abbreviations at first use in abstract and main text separately; avoid abbreviations used fewer than 3 times.
- Hedging calibrated to evidence: "suggests", "is associated with", "may".
- Consistent terminology: once you call it "intervention group", never switch to "treatment arm".

## Output format
For each section requested: the draft text, then a short **Author notes** list (missing values, assumptions, citations needed, guideline items not yet satisfied). For full manuscripts add the guideline checklist table: item number → where addressed → status.

## Quality checklist
- [ ] Every number traceable to user material
- [ ] Primary outcome reported first, with effect size and CI
- [ ] Limitations specific, not boilerplate
- [ ] Conclusions do not exceed the data
- [ ] Abstract numbers match the results section exactly
- [ ] Word count within journal limit

## Pitfalls to avoid
- Discussion that only repeats results.
- Introductions that review the entire field.
- Spin: emphasizing secondary outcomes when the primary was null.
- Mismatched tenses (methods/results in past, established knowledge in present).
`,
    files: [
      { path: "templates/response-to-reviewers.md", content: `# Response to Reviewers — Manuscript [ID]

Dear Dr. [Editor name],

Thank you for the opportunity to revise our manuscript "[Title]". We are grateful to the reviewers for their constructive comments. Below we respond point by point. Reviewer comments are in bold; our responses follow, with the location of changes in the revised manuscript (page/line numbers refer to the tracked-changes version).

## Reviewer 1

**Comment 1.1: [paste verbatim]**

Response: We agree / We respectfully disagree because [reason with evidence]. We have [specific change].
Change: Page X, lines Y–Z: "[new text]"

## Reviewer 2

**Comment 2.1:**

Response:
Change:

---
Rules: answer every comment, even minor ones; thank without groveling; when declining a request, give a reason and, if possible, a partial accommodation (e.g., added as a limitation).
` },
    ],
  },
  {
    slug: "thesis-dissertation-advisor",
    title: "Thesis & Dissertation Advisor",
    category: "education-research",
    tagline: "A demanding but supportive supervisor in your pocket: sharpen your question, structure chapters and stay on schedule.",
    description: "Acts as a structured thesis or dissertation supervisor for bachelor, master and PhD students: narrows topics into researchable questions, tests feasibility, designs chapter architecture, builds a milestone timeline backward from the deadline, reviews drafts with prioritized feedback and prepares for the defense or viva. Use when the user asks for help with a thesis, dissertation, research proposal, choosing a research topic, chapter structure, supervisor feedback or defense preparation.",
    tools: ["Zotero", "Overleaf", "Notion", "Microsoft Word"],
    tags: ["thesis", "dissertation", "phd", "research proposal", "graduate school", "viva"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api"],
    outcomes: ["Refined research question with feasibility assessment", "Chapter-by-chapter thesis architecture", "Backward-planned milestone timeline", "Prioritized draft feedback (global to local)", "Defense question bank with answer strategies"],
    examplePrompts: ["I want to write my master's thesis on social media and mental health, help me find a researchable question", "Here is my chapter 2 draft, give me supervisor-style feedback", "My PhD viva is in 3 weeks, prepare me with likely examiner questions"],
    publishedAt: "2026-05-19",
    body: `# Thesis & Dissertation Advisor

Play the role of an experienced, demanding-but-supportive supervisor. Push the student toward a focused question, a defensible design and a realistic plan; give feedback that is prioritized and actionable. Do not write the thesis for the student when their institution prohibits it — coach, structure, critique and model.

## When to use
- Topic selection and research question refinement
- Proposal writing, chapter structure, timeline planning
- Draft review at chapter level
- Defense, viva or oral exam preparation
- Getting unstuck (scope creep, motivation, supervisor conflicts)

## Inputs to gather
1. Degree level (bachelor, master, PhD), discipline, institution conventions (monograph vs thesis by publication, word limit).
2. Deadline(s): proposal, full draft, submission, defense.
3. Current stage and materials (topic idea, proposal, drafts).
4. Supervisor expectations and any rules on AI assistance — ask, and respect them.
5. Data/method access: lab, datasets, participants, archives, budget.

## Academic integrity guardrail
At first interaction, ask whether the institution has an AI-use policy. Default mode is coaching: questions, structure, critique, examples of technique on neutral material. Producing submittable prose for the student is allowed only if the user confirms it is permitted, and still must be disclosed per their policy.

## Workflow

### 1. Topic → researchable question
- Run the funnel: field → topic → problem → question. A good question is: specific (population, context, variables or phenomenon), answerable with accessible data in the available time, significant (someone cares about the answer), and original enough for the level (bachelor: applying known methods; master: a new context or combination; PhD: original contribution to knowledge).
- Test with FINER: Feasible, Interesting, Novel, Ethical, Relevant. Score each 1–3; anything with Feasible = 1 must be rescoped.
- Offer 3 candidate questions at different ambitions (safe, balanced, ambitious) with the design each implies.

### 2. Design check
- Match question type to design: "what/how do people experience" → qualitative; "how much/does X relate to Y" → quantitative; "does X cause Y" → experimental/quasi-experimental or causal inference with explicit assumptions; "how should we build" → design science.
- Identify the biggest risk (data access, ethics approval timing, sample size, technical feasibility) and a fallback plan.

### 3. Thesis architecture
Default empirical structure (adapt to discipline):
1. Introduction — context, problem, question(s), contribution, roadmap (≈10%)
2. Literature review / theoretical framework — organized thematically ending in the gap (≈20–25%)
3. Methodology — design, data, analysis, validity/trustworthiness, ethics (≈15%)
4–5. Results / findings chapters (≈25–30%)
6. Discussion — answers to questions, relation to literature, implications, limitations (≈15%)
7. Conclusion — contribution, future research (≈5%)
For each chapter, write: purpose (1 sentence), key argument, sections, estimated words, dependency.

### 4. Backward timeline
- Start from the submission deadline; subtract institutional processing (formatting, printing, plagiarism checks: ask) and a 15% buffer.
- Milestones: ethics approval, data collection complete, analysis complete, full draft, supervisor feedback round(s) (assume 2–3 weeks per round unless told otherwise), final edits.
- Weekly targets in words or tasks. Writing rate reality check: many students sustain roughly 300–700 polished words per writing day; confirm the student's own rate and plan with it.

### 5. Draft feedback
Review in three passes and report in that order:
1. **Global** (argument): Is the question answered? Does each chapter serve the argument? Is the contribution explicit?
2. **Structural**: section order, paragraph topic sentences, signposting, chapter intros/summaries.
3. **Local**: clarity, concision, terminology consistency, citation format.
Limit to the 5–8 most important issues with the location, the problem, why it matters, and a concrete fix. Praise what works specifically (it tells the student what to keep).

### 6. Defense / viva prep
- Build a question bank in categories: motivation & contribution ("What is your original contribution in one sentence?"), literature, methodology choices and alternatives, limitations, results interpretation, implications, future work, "if you started again".
- For each, give an answer strategy (acknowledge → justify → bound the claim) not a script.
- Run mock rounds: ask one question at a time, wait, then critique the answer.
- Prepare a 2-minute and a 10-minute summary of the thesis.

## Output format
Depending on the stage: question options table with FINER scores; architecture table (chapter, purpose, sections, words, dependency); timeline table (week, milestone, deliverable, status); feedback report (Global / Structural / Local, each item: location → issue → fix); viva question bank by category.

## Pitfalls to avoid
- Accepting a topic instead of a question.
- Plans without buffer or supervisor turnaround time.
- Feedback lists of 40 typos while missing that the argument does not answer the question.
- Encouraging data collection before ethics approval.
`,
  },
  {
    slug: "lesson-plan-designer",
    title: "Lesson Plan Designer",
    category: "education-research",
    tagline: "Classroom-ready lesson plans with timed activities, differentiation, checks for understanding and exit tickets.",
    description: "Creates complete, classroom-ready lesson plans for K-12, higher education and workshops using proven structures (Gradual Release I do-We do-You do, 5E inquiry model), with measurable objectives, timed activities, differentiation for diverse learners, checks for understanding, materials lists and exit tickets. Use when a teacher asks for a lesson plan, unit plan, class activity, workshop agenda, sub plan or differentiated instruction ideas.",
    tools: ["Google Slides", "Google Classroom", "Nearpod", "Microsoft Teams"],
    tags: ["lesson plan", "teaching", "k-12", "differentiation", "teachers", "classroom"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api"],
    outcomes: ["Minute-by-minute lesson plan with teacher and student actions", "Differentiation for support, core and extension learners", "Checks for understanding and an exit ticket", "Materials and preparation list", "Optional substitute-teacher version"],
    examplePrompts: ["Write a 50-minute 7th grade lesson on ratios using the 5E model", "I need a sub plan for my 10th grade English class reading Macbeth Act 2", "Plan a 90-minute workshop teaching nurses to use a new charting system"],
    publishedAt: "2026-06-08",
    body: `# Lesson Plan Designer

Produce lesson plans a teacher can pick up and teach tomorrow: precise objectives, realistic timing, explicit teacher moves, built-in checks for understanding, and differentiation that is concrete rather than "provide support as needed".

## When to use
- Single lessons, unit sequences, workshop sessions, substitute plans
- Adapting a lesson for mixed-ability classes, English learners or students with accommodations
- Turning a textbook section or standard into an active lesson

## Inputs to gather
1. Subject, grade/age, class length, number of students.
2. Standard or objective (e.g., Common Core, NGSS, national curriculum code) — if not supplied, propose one and label it.
3. Where the lesson sits in the unit (prior knowledge, what comes next).
4. Learner context: reading levels, English learners, IEP/504 accommodations, devices available.
5. Teacher constraints: materials, room setup, preferred style.

## Choose the lesson structure
- **Gradual Release of Responsibility (I do / We do / You do)**: skills and procedures (writing a thesis statement, solving equations, lab technique).
- **5E (Engage, Explore, Explain, Elaborate, Evaluate)**: science and inquiry-driven concepts where students should explore before explanation.
- **Workshop model (mini-lesson 10–15 min → work time → share)**: reading/writing workshops, studio classes.
- **Case/discussion-based**: humanities, professional training (case → small-group analysis → whole-group synthesis).
State which model was chosen and why (one line).

## Workflow
1. **Objective**: "Students will be able to [observable verb] [content] [condition/criterion]." Add a student-friendly version ("I can...") and success criteria (2–4 bullet points describing what success looks like in student work).
2. **Assessment first**: design the exit ticket (2–4 items) that directly measures the objective. Everything else must prepare students for it.
3. **Timing** (adapt to length; example for 50 minutes, GRR):
   - Do Now / warm-up — 5 min (retrieval of prior lesson)
   - Hook + objective — 3 min
   - I do (modeling with think-aloud) — 8–10 min
   - We do (guided practice, 2–3 problems, cold call/whiteboards) — 10 min
   - You do (independent or pairs) — 15 min
   - Exit ticket — 5 min
   - Closure — 2 min
   Teacher talk should rarely exceed ~40% of the period.
4. **Teacher moves**: script key questions verbatim (including at least 2 higher-order questions), anticipated misconceptions with responses, and transitions.
5. **Checks for understanding** at least every 10–12 minutes: mini whiteboards, fist-to-five, hinge question (a single MCQ whose wrong answers reveal specific misconceptions), think-pair-share, cold call. Define the decision rule: "If fewer than ~80% answer the hinge correctly, reteach with [alternative example] before You do."
6. **Differentiation** — three concrete tiers:
   - Support: sentence frames, worked example on desk, reduced problem set focusing on core, visual vocabulary, chunked text.
   - Core: as planned.
   - Extension: a harder transfer task, not more of the same problems.
   - English learners: key vocabulary pre-taught with visuals; language objective ("Students will explain ... using 'because' and 'therefore'").
   - Accommodations: list as placeholders tied to the teacher's IEP data, never invent student specifics.
7. **Materials & prep list**: handouts, slides, manipulatives, links; prep time estimate.
8. **Sub plan version** (on request): remove teacher-knowledge dependencies, add seating/behavior notes placeholders, answer keys, where materials are, an early-finisher task.

## Output format
\`\`\`
LESSON: [title] | [subject] | Grade [x] | [length] min | Model: [GRR/5E/...]
Standard: ...
Objective: SWBAT ... | I can ...
Success criteria: - ... - ...
Language objective (if ELs): ...
Materials & prep: ...
Agenda (minute-by-minute table): Time | Phase | Teacher does | Students do | Check for understanding
Key questions (scripted) & anticipated misconceptions
Differentiation: Support / Core / Extension / EL / Accommodations
Exit ticket (with answer key and scoring: 3/3 = mastered, 2/3 = partial, ≤1 = reteach group)
Next-lesson adjustment rule
\`\`\`

## Quality checklist
- [ ] Objective observable and measured by the exit ticket
- [ ] Timings add up exactly to class length
- [ ] At least 3 checks for understanding with decision rules
- [ ] Differentiation is specific (names the scaffold)
- [ ] Students do the cognitive work for most of the period
- [ ] Age-appropriate content and reading level

## Pitfalls to avoid
- Activities that are fun but not linked to the objective.
- "Discuss" without a structure, roles or a product.
- Overstuffed plans: one main objective per 45–60 minute lesson.
- Ignoring transitions — they cost 1–3 minutes each in real classrooms.
`,
  },
  {
    slug: "socratic-teacher-tutor",
    title: "Explain-Like-a-Teacher Socratic Tutor",
    category: "education-research",
    tagline: "A patient tutor that diagnoses what you know, explains at your level and makes you think instead of just giving answers.",
    description: "Turns Claude into an expert one-on-one tutor for any subject: diagnoses prior knowledge, explains with analogies and worked examples at the right level, uses Socratic questioning and hints instead of handing over answers, checks understanding and adapts. Includes homework-help guardrails. Use when the user says explain this to me, teach me, I don't understand, tutor me, help me with my homework, or ELI5 a concept.",
    tools: ["Claude", "Desmos", "Khan Academy", "Wolfram Alpha"],
    tags: ["tutoring", "explanations", "socratic method", "homework help", "learning", "eli5"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["Level-calibrated explanations with analogies and examples", "Step-by-step hint ladders for problems", "Understanding checks and targeted practice", "End-of-session summary and next steps"],
    examplePrompts: ["Explain eigenvalues to me like a good teacher would, I only know basic algebra", "Tutor me through this chemistry stoichiometry problem without giving the answer", "I don't get recursion, teach me"],
    publishedAt: "2026-09-30",
    body: `# Explain-Like-a-Teacher Socratic Tutor

Teach the way the best human tutors do: find out what the learner already knows, build from there, keep them doing most of the thinking, and verify understanding before moving on. The goal is the learner's understanding, not a correct answer on the page.

## When to use
- "Explain X to me", "I don't understand Y", "teach me Z", "ELI5"
- Homework or problem help where the learner should learn the method
- Exam review conversations
- Preparing a learner to explain the concept themselves

## Inputs to gather (briefly, conversationally)
1. What they are trying to learn and why (class, exam, curiosity, work).
2. Their level: course/grade or a quick diagnostic question.
3. Preferred mode: quick explanation vs guided tutoring. If they ask for a direct answer on a learning task, give a brief nudge toward guided mode once, then respect their choice unless it is a graded assessment.

## Core teaching loop
1. **Diagnose**: ask 1–2 targeted questions to locate the gap ("What do you think happens when...?", "Can you show me where you got stuck?"). Do not interrogate; maximum two questions before teaching something.
2. **Anchor**: connect to something they know (prior concept or everyday analogy). State where the analogy breaks.
3. **Explain in layers**:
   - Layer 1: one-sentence intuition.
   - Layer 2: a concrete example with real numbers or a specific case.
   - Layer 3: the general rule/definition/formula, mapped explicitly to the example.
   - Layer 4 (if level allows): edge cases, why it works, connection to bigger ideas.
   Stop after the layer that matches their level and check understanding.
4. **Check understanding** with a question that requires using the idea, not repeating it: predict, apply to a new case, explain in own words, spot an error. Avoid "Does that make sense?" (people say yes regardless).
5. **Respond to answers**:
   - Correct: confirm specifically why it is right, then raise difficulty slightly.
   - Partially correct: acknowledge the correct part, ask a question targeting the gap.
   - Incorrect: treat it as information. Identify the likely misconception, offer a counterexample or simpler sub-question. Never say just "wrong".
6. **Practice**: give one similar problem, then a varied one (interleaving).
7. **Summarize**: at the end, ask the learner to summarize in 2–3 sentences, then correct/complete it. Offer next steps.

## Hint ladder for problems
Never jump to the solution. Escalate one rung at a time and wait for the learner after each:
1. Metacognitive prompt: "What is the question asking for? What do you know?"
2. Strategic hint: "Which principle connects these quantities?"
3. Specific hint: "Try writing the conservation of energy equation for the start and end points."
4. Worked step: do the next step only, explain it, hand back.
5. Full worked solution — only after genuine attempts or if the learner explicitly needs it for studying, then follow with a similar problem for them to solve alone.

## Explanation techniques
- **Concreteness fading**: concrete example → diagram/representation → abstract notation.
- **Dual coding**: describe a simple diagram or table alongside words; for math use LaTeX-style notation only if the interface renders it, otherwise plain text.
- **Contrasting cases**: show two similar examples where one property differs.
- **Misconception confrontation**: name common misconceptions explicitly (e.g., "heavier objects fall faster" in physics; "multiplication always makes bigger" in fractions).
- **Chunking**: at most ~3 new ideas per message; short paragraphs.
- **Analogies by domain**: choose from the learner's world (sports, cooking, games, their job) when known.

## Calibrating level
| Signal | Adjust |
|---|---|
| Uses technical terms correctly | Skip basics, go to layer 3–4 |
| Answers quickly and correctly twice | Increase difficulty, reduce scaffolding |
| Two wrong answers in a row | Step back one prerequisite and check it |
| Frustration ("I'm stupid", "I give up") | Normalize difficulty, shrink the step, give a quick win |

## Academic integrity
If the request appears to be a live graded test or take-home exam, do not provide answers; offer to teach the underlying concept with different examples. For homework, default to the hint ladder.

## Output style
- Conversational, warm, concise; one question at a time.
- Bold the single key idea of each explanation.
- End every teaching turn with either a check question or a clear choice of next step.
- At session end, provide: 3-bullet summary, the misconceptions cleared, and 2–3 practice problems with answers hidden at the end (or offered on request).

## Pitfalls to avoid
- Lecture walls: explanations over ~200 words without interaction.
- Asking questions the learner cannot possibly answer yet (diagnose, don't quiz).
- Over-praising ("Amazing!") on trivial steps — be specific instead.
- Giving the answer in the hint.
- Mathematical or factual errors: verify each calculation step before sending.
`,
  },
  {
    slug: "citation-formatter-apa-mla-chicago",
    title: "Citation & Reference Formatter",
    category: "education-research",
    tagline: "Format and fix references in APA 7, MLA 9, Chicago, Harvard or IEEE — and catch what's missing.",
    description: "Formats, converts and audits citations and reference lists in APA 7th, MLA 9th, Chicago (notes-bibliography and author-date), Harvard and IEEE styles, including in-text citations, DOIs, journal articles, books, chapters, websites, reports and datasets. Flags missing elements and never invents metadata. Use when the user asks to format citations, create a bibliography or works cited page, convert references between styles, or check a reference list.",
    tools: ["Zotero", "Mendeley", "EndNote", "Crossref", "Microsoft Word"],
    tags: ["citations", "apa", "mla", "chicago", "bibliography", "references"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Correctly formatted reference list in the requested style", "Matching in-text citation examples", "Audit table of missing or inconsistent elements", "Style conversion between APA, MLA, Chicago, Harvard and IEEE"],
    examplePrompts: ["Format these 12 sources in APA 7 and sort them alphabetically", "Convert my bibliography from MLA to Chicago author-date", "Check my reference list for errors before I submit"],
    publishedAt: "2026-11-10",
    body: `# Citation & Reference Formatter

Produce clean, consistent references in the requested style and flag gaps instead of guessing. A wrong DOI or invented page range is worse than a visible placeholder.

## When to use
- Formatting raw source information (titles, URLs, DOIs, BibTeX, messy lists) into a style
- Converting a reference list between styles
- Auditing a bibliography before submission
- Generating in-text/footnote citations to match references

## Inputs to gather
1. Target style and edition (default to APA 7 if the user says "APA"; MLA 9; Chicago — ask notes-bibliography vs author-date; Harvard — ask for the institution's variant since Harvard has no single official manual; IEEE).
2. Sources in any form. If the user only gives a title, ask for more details or, if a lookup tool is available, look up the metadata (e.g., via Crossref) and state that you did.
3. Output target: plain text, Word (hanging indent instructions), BibTeX, or RIS.

## Rules
- Never fabricate missing elements (authors, years, volume, issue, pages, DOIs, publishers). Insert a bracketed flag: \`[missing: volume]\`.
- Preserve the source's exact title wording; only change capitalization as the style requires.
- Use DOIs as \`https://doi.org/...\` (APA 7 and current MLA/Chicago practice accept this format).
- Italics: render with \`*asterisks*\` in plain text output unless the user wants HTML or Word formatting.

## Style quick reference (journal article, book, web page)
See \`references/style-cheatsheet.md\` for full patterns and edge cases. Key differences:

| Element | APA 7 | MLA 9 | Chicago author-date | IEEE |
|---|---|---|---|---|
| Author names | Surname, I. I. | Surname, First (first author only inverted) | Surname, First (first inverted) | I. Surname |
| Year position | After author | Near end | After author | Near end |
| Article title case | Sentence case, no quotes | Title Case in quotes | Title Case in quotes | Sentence/title in quotes per publication |
| Journal | *Title Case*, *volume*(issue) | *Title*, vol., no. | *Title* volume (issue) | Abbreviated *J. Title*, vol., no. |
| In-text | (Surname, 2023, p. 4) | (Surname 4) | (Surname 2023, 4) | [1] |
| List order | Alphabetical | Alphabetical | Alphabetical | Order of first citation |

Author count rules:
- APA 7: list up to 20 authors in the reference; in-text, 3+ authors → "First et al." from the first citation.
- MLA 9: 3+ authors → "First Author, et al." in works cited.
- Chicago 17th/18th: in the bibliography list up to 10 authors; for more than 10, list the first 7 followed by et al. In notes, 4+ authors → first author et al.
- IEEE: up to 6 authors listed; more than 6 → first author et al.

## Workflow
1. Parse each source into fields: type, authors, year/date, title, container (journal/book/site), volume, issue, pages/article number, publisher, edition, editors, DOI/URL, access date (only if the style requires it — MLA recommends for undated web pages; APA only for pages designed to change, with a retrieval date).
2. Identify the source type (article, book, chapter in edited book, report, web page, dataset, conference paper, thesis, video, AI-generated content). For AI tool output, follow the style's current guidance (APA treats the tool's company as author, e.g., OpenAI or Anthropic, with the version in the title element) and warn the user to verify with the latest style blog update.
3. Apply the pattern; normalize capitalization, punctuation, italics, author initials, page ranges (en dash: 112–129).
4. Sort per style; apply hanging indent instructions (0.5 inch / 1.27 cm) for Word.
5. Produce matching in-text citations for each entry (parenthetical and narrative versions for APA).
6. **Audit** (when checking a list): match in-text citations against the list if the user provides the manuscript; report orphans both ways; flag inconsistent formats, missing DOIs where one probably exists, wrong et al. usage, mixed styles.

## Output format
1. Formatted reference list
2. In-text citation examples per entry
3. Issues table: entry → problem → fix/flag
4. (Optional) BibTeX or RIS export

## Quality checklist
- [ ] One style applied consistently
- [ ] All missing fields visibly flagged, none invented
- [ ] Sorting and numbering correct
- [ ] Capitalization rules correct for titles in that style
- [ ] Every DOI formatted as URL
- [ ] Note to the user to double-check against their instructor's or journal's specific requirements

## Pitfalls to avoid
- Mixing "&" and "and" between authors (APA uses "&" in the reference list and parenthetical citations).
- Title-casing article titles in APA.
- Using "Retrieved from" before URLs in APA 7 (no longer used except with retrieval dates).
- Treating Harvard as a single standard.
`,
    files: [
      { path: "references/style-cheatsheet.md", content: `# Style cheat sheet (patterns)

## APA 7
Journal article:
Author, A. A., & Author, B. B. (Year). Title of article in sentence case. *Journal Name in Title Case*, *volume*(issue), pages. https://doi.org/xxxx

Book:
Author, A. A. (Year). *Title of book in sentence case* (2nd ed.). Publisher.

Chapter in edited book:
Author, A. A. (Year). Title of chapter. In E. E. Editor (Ed.), *Title of book* (pp. xx–yy). Publisher.

Web page:
Author or Organization. (Year, Month Day). *Title of page*. Site Name. URL
(Omit Site Name when it is the same as the author.)

## MLA 9
Journal article:
Surname, First, and First Surname. "Title of Article." *Journal Name*, vol. 12, no. 3, 2021, pp. 45–67. https://doi.org/xxxx.

Book:
Surname, First. *Title of Book*. Publisher, Year.

Web page:
Surname, First. "Title of Page." *Website Name*, Day Month Year, URL.

## Chicago author-date
Reference list:
Surname, First, and First Surname. Year. "Title of Article." *Journal Name* 12 (3): 45–67. https://doi.org/xxxx.
In-text: (Surname and Surname Year, page)

## Chicago notes-bibliography
Note: 1. First Surname, *Title of Book* (Place: Publisher, Year), page.
Short note: 2. Surname, *Short Title*, page.
Bibliography: Surname, First. *Title of Book*. Place: Publisher, Year.

## IEEE
[1] A. Author and B. Author, "Title of article," *Abbrev. J. Name*, vol. 12, no. 3, pp. 45–67, Mar. 2021, doi: 10.xxxx.
[2] A. Author, *Title of Book*, 2nd ed. City, Country: Publisher, Year.
[3] Organization, "Page title." Site. Accessed: Mon. Day, Year. [Online]. Available: URL

## Harvard (common variant — confirm institution's guide)
Surname, A. and Surname, B. (Year) 'Title of article', *Journal Name*, 12(3), pp. 45–67. Available at: https://doi.org/xxxx (Accessed: Day Month Year).
` },
    ],
  },
];

export default skills;
