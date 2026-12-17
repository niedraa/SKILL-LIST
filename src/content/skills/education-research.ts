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
    - For skills courses, sequence by **whole-task classes** (4C/ID model): define 3–5 authentic tasks from simple to complex (e.g., "query one table" → "join three tables to answer a stakeholder question"); each module = one task class with high support first (worked example), then fading support (completion task), then a conventional task. Supportive theory is taught just before the task class that needs it, not front-loaded.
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

| Week | Module | Objectives | Key activities | Formative check | Est. min |
|---|---|---|---|---|---|
| 1 | Your first query | O1.1, O1.2 | Quick win: run a SELECT on the team's own event table; worked example → 6 exercises | 5-question auto-graded quiz | 190 |
| 3 | Aggregation | O3.1, O3.2 | Completion problems (half-written GROUP BY queries) → WAU by segment task | Submit query + result screenshot | 210 |

Alignment flag: O5 "evaluate dashboard metrics" has no assessment yet → add a critique memo in week 5 or drop O5.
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
    outcomes: ["Review question and search protocol with Boolean strings", "Synthesis matrix (CSV) of all sources", "Theme map with agreements, contradictions and gaps", "Draft thematic literature review with citations", "Theme map flagging thin, contested, dated and weak themes (script)", "PRISMA-style screening log when doing systematic work"],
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
6. **Code themes.** Read across the matrix row-wise and column-wise. Assign 1–3 theme codes per finding. Merge codes until you have 3–6 themes; each theme needs at least 2 sources, otherwise it is a sub-point. When the matrix is a file, run \`python scripts/theme_matrix.py matrix.csv\` — it lists sources per theme and flags THIN (fewer than 2 sources), CONTESTED (opposite effect directions), DATED (newest source 8+ years behind the set) and WEAK (no moderate/high-quality source) themes, plus sources nobody has coded yet.
   - Saturation heuristic: if the last ~5 sources you coded added no new theme code, the theme set is stable; if each new source still adds a code, the question is too broad — narrow it before drafting.
7. **Map relationships** for each theme (one row per theme in the theme map): consensus (sources agree), contestation (conflicting results — explain possible reasons: population, measure, design, period), and silence (what nobody has studied). Gaps are the payoff: they justify the user's own study.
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
3. Synthesis matrix (CSV in a code block or a file) + \`theme_map.csv\` from the script when files are used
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
- Weighting every study equally: one well-powered RCT outweighs five convenience-sample surveys pointing the other way — say so explicitly in the contestation sentence.

## Example
Input: 14 abstracts on remote work and productivity, APA 7, 1,200-word section for a master's thesis.

Expected output (beginning):
> **Review question (PCC):** Population = knowledge workers; Concept = productivity outcomes; Context = full-time or hybrid remote work after 2020.
>
> | Theme | Sources | Consensus | Contestation | Gap |
> |---|---|---|---|---|
> | T1 Self-rated vs measured productivity | S02, S05, S09, S11 | Self-reports rise | Objective output flat or down in S05 (call-centre RCT) — measure differs | No study compares both measures in the same sample |
> | T2 Collaboration networks | S03, S07 | Weak ties decline | — | Only tech-sector samples |
>
> **Draft, T1:** Studies relying on self-report consistently find that employees feel more productive at home (S02, 2021; S09, 2022; S11, 2023). Studies measuring output directly are less favourable: S05 (2022), the only randomised design in this set, found [direction exactly as stated in the source] …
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
      { path: "scripts/theme_matrix.py", content: `#!/usr/bin/env python3
"""Build a theme x source map from the synthesis matrix and flag weak or contested themes.

Usage:
    python theme_matrix.py synthesis-matrix.csv [--out theme_map.csv]

Reads templates/synthesis-matrix.csv columns: id, year, design, quality_rating,
effect_direction, theme_codes (semicolon-separated, e.g. "T1;T3").
Prints, per theme: number of sources, source ids, year range, designs, quality mix,
effect directions, and flags:
  THIN       fewer than 2 sources -> treat as a sub-point, not a theme
  CONTESTED  both positive and negative/none effects -> explain the divergence
  DATED      newest source is more than 8 years older than the newest in the set
  WEAK       no source rated high/moderate quality
Also lists sources without any theme code (unread or unsynthesized).
"""
import argparse
import csv
from collections import defaultdict


def norm(value: str) -> str:
    return (value or "").strip().lower()


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("matrix")
    ap.add_argument("--out", default="theme_map.csv")
    args = ap.parse_args()

    with open(args.matrix, newline="", encoding="utf-8-sig") as fh:
        rows = [r for r in csv.DictReader(fh) if (r.get("id") or "").strip()]
    if not rows:
        raise SystemExit("No rows with an id found in the matrix.")

    themes = defaultdict(list)
    untagged = []
    years = []
    for r in rows:
        codes = [c.strip() for c in (r.get("theme_codes") or "").replace(",", ";").split(";") if c.strip()]
        if not codes:
            untagged.append(r["id"])
        for c in codes:
            themes[c].append(r)
        try:
            years.append(int(str(r.get("year", "")).strip()[:4]))
        except ValueError:
            pass
    newest_overall = max(years) if years else None

    out_rows = []
    for theme in sorted(themes):
        srcs = themes[theme]
        ys = []
        for r in srcs:
            try:
                ys.append(int(str(r.get("year", "")).strip()[:4]))
            except ValueError:
                pass
        effects = {norm(r.get("effect_direction")) for r in srcs} - {""}
        quality = [norm(r.get("quality_rating")) for r in srcs]
        designs = sorted({(r.get("design") or "?").strip() for r in srcs})
        flags = []
        if len(srcs) < 2:
            flags.append("THIN")
        if "positive" in effects and (effects & {"negative", "none", "null"}):
            flags.append("CONTESTED")
        elif "mixed" in effects:
            flags.append("CONTESTED")
        if ys and newest_overall and newest_overall - max(ys) > 8:
            flags.append("DATED")
        if quality and not any(q in ("high", "moderate") for q in quality):
            flags.append("WEAK")
        out_rows.append({
            "theme": theme,
            "n_sources": len(srcs),
            "sources": " ".join(r["id"] for r in srcs),
            "years": f"{min(ys)}-{max(ys)}" if ys else "?",
            "designs": "; ".join(designs),
            "quality": "; ".join(f"{q}:{quality.count(q)}" for q in sorted(set(quality)) if q),
            "effects": "; ".join(sorted(effects)) or "?",
            "flags": " ".join(flags),
        })

    out_rows.sort(key=lambda r: -r["n_sources"])
    with open(args.out, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(out_rows[0].keys()))
        w.writeheader()
        w.writerows(out_rows)

    for r in out_rows:
        print(f"{r['theme']:<8} n={r['n_sources']:<3} {r['years']:<10} effects={r['effects']:<28} {r['flags']}")
        print(f"         sources: {r['sources']} | designs: {r['designs']}")
    if untagged:
        print(f"\\nSources with no theme code ({len(untagged)}): {', '.join(untagged)}")
    print(f"\\n{len(rows)} sources, {len(out_rows)} themes -> {args.out}")


if __name__ == "__main__":
    main()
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
    outcomes: ["Atomic, well-formed flashcards (basic, reversed and cloze)", "Anki-importable .txt files with deck, note type and tag headers", "Automatic card-quality lint (long answers, list prompts, yes/no prompts)", "Coverage report mapping cards to source sections", "Suggested daily new-card limit and FSRS settings"],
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
It writes one file per note type (\`basic.txt\`, \`reversed.txt\`, \`cloze.txt\`) because Anki maps each import file to a single note type. The stock Basic note types have only Front/Back fields, so the script appends \`extra\` to Back under a divider; for Cloze it fills Back Extra. It also lints every card (answers over 12 words, "list all" prompts, yes/no prompts, missing tags, more than 3 deletions sharing one cloze number) — fix every LINT line before handing the files over, or pass \`--strict\` to drop failing cards. Use \`--escape-html\` when cards contain code or math with \`<\`/\`>\`. Each file starts with Anki's file headers (\`#separator:tab\`, \`#html:true\`, \`#notetype:...\`, \`#deck:...\`, \`#tags column:N\`) so the import dialog preselects everything (supported in Anki 2.1.55 and later).

## Import instructions to give the user
1. Anki desktop → File → Import → choose the file.
2. Check note type (Basic / Basic (and reversed card) / Cloze) and deck; field mapping is preset by headers.
3. For cloze, the "Extra" field is the Back Extra field.
4. Sync to AnkiMobile/AnkiDroid.

## Expert techniques
- **Interference check**: when two cards have similar prompts (e.g., two drugs with similar names), add a discriminating cue to each prompt and create one explicit contrast card ("Metoprolol vs metformin: which is the beta-blocker?").
- **Cloze context budget**: keep 1–2 sentences of context around a deletion; more context makes the answer guessable from surrounding words, less makes it ambiguous.
- **Numbers**: cloze the number and keep the unit visible (\`{{c1::120}} mmHg\`); for ranges, make one card per bound.
- **Formula cards**: ask for one term at a time ("In F = ma, what does a stand for?") plus one card that asks when to use the formula.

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
- Accepting the script's LINT warnings as "fine": each one predicts a future leech.

## Example
Input: "Make cards from this: *Metformin is first-line for type 2 diabetes. It lowers hepatic glucose production and rarely causes hypoglycaemia on its own. Main risk: lactic acidosis, so avoid in severe renal impairment (eGFR < 30).*"

Expected output (beginning):

| # | Type | Front / Text | Back |
|---|---|---|---|
| 1 | basic | (Pharmacology) First-line drug class for type 2 diabetes? | Metformin (biguanide) |
| 2 | basic | (Pharmacology) Main mechanism of metformin? | Lowers hepatic glucose production |
| 3 | cloze | Metformin alone {{c1::rarely}} causes hypoglycaemia. | — |
| 4 | basic | Serious adverse effect of metformin? | Lactic acidosis |
| 5 | cloze | Avoid metformin when eGFR is below {{c1::30}} mL/min/1.73 m². | — |

\`\`\`
{"type": "basic", "front": "(Pharmacology) Main mechanism of metformin?", "back": "Lowers hepatic glucose production", "extra": "", "tags": ["diabetes", "pharm_ch3"]}
\`\`\`
`,
    files: [
      { path: "scripts/make_anki_import.py", content: `#!/usr/bin/env python3
"""Convert a JSONL list of flashcards into Anki-importable tab-separated files, and lint card quality.

Usage:
    python make_anki_import.py cards.jsonl --deck "My Deck" --out-dir out [--escape-html] [--strict]

Input lines:
    {"type": "basic"|"reversed"|"cloze", "front": str, "back": str,
     "text": str (cloze only), "extra": str, "tags": [str]}

Notes:
- Anki's stock "Basic" and "Basic (and reversed card)" note types have only two fields
  (Front, Back), so "extra" is appended to Back below a divider. The stock "Cloze" note type
  has Text + Back Extra, so "extra" goes into Back Extra.
- Lint warnings (minimum-information principle) are printed to stderr; --strict skips
  cards that trigger them instead of only warning.
"""
import argparse
import html
import json
import re
import sys
from pathlib import Path

NOTETYPES = {
    "basic": "Basic",
    "reversed": "Basic (and reversed card)",
    "cloze": "Cloze",
}
CLOZE_RE = re.compile(r"\\{\\{c(\\d+)::(.+?)\\}\\}")
LIST_PROMPT_RE = re.compile(r"^\\s*(list|name|enumerate|give)\\s+(all|the\\s+\\d+|\\d+)\\b", re.I)
YES_NO_RE = re.compile(r"^\\s*(is|are|does|do|can|was|were|will|has|have)\\b.*\\?\\s*$", re.I)
TAG_RE = re.compile(r"<[^>]+>")


def clean(value: str, escape: bool) -> str:
    """Tabs and newlines would break the TSV; convert newlines to <br>."""
    value = (value or "").replace("\\t", " ")
    if escape:
        value = html.escape(value, quote=False)
    return value.replace("\\r\\n", "\\n").replace("\\n", "<br>")


def tag_str(tags) -> str:
    return " ".join(t.strip().replace(" ", "_") for t in (tags or []) if t.strip())


def word_count(text: str) -> int:
    return len(TAG_RE.sub(" ", text or "").split())


def lint(card: dict) -> list[str]:
    issues = []
    ctype = card.get("type", "basic")
    if ctype == "cloze":
        text = card.get("text", "")
        numbers = [m.group(1) for m in CLOZE_RE.finditer(text)]
        if numbers and max(numbers.count(n) for n in set(numbers)) > 3:
            issues.append("more than 3 deletions share one cloze number (hard to recall together)")
        if word_count(text) > 60:
            issues.append("cloze text over 60 words - trim context")
    else:
        front, back = card.get("front", ""), card.get("back", "")
        if word_count(back) > 12:
            issues.append(f"answer has {word_count(back)} words (>12) - split or move detail to extra")
        if LIST_PROMPT_RE.search(front):
            issues.append("'list all' style prompt - use overlapping clozes instead")
        if YES_NO_RE.search(front):
            issues.append("yes/no prompt - ask for retrieval of the fact itself")
        if not card.get("tags"):
            issues.append("no tags")
    return issues


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("jsonl")
    ap.add_argument("--deck", required=True)
    ap.add_argument("--out-dir", default="anki_out")
    ap.add_argument("--escape-html", action="store_true", help="escape <, > and & (use when cards contain code or math like x < 5)")
    ap.add_argument("--strict", action="store_true", help="skip cards that fail the lint")
    args = ap.parse_args()

    rows = {k: [] for k in NOTETYPES}
    errors, warnings = [], []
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
            issues = lint(card)
            for i in issues:
                warnings.append(f"line {lineno}: {i}")
            if issues and args.strict:
                continue
            tags = tag_str(card.get("tags"))
            extra = clean(card.get("extra", ""), args.escape_html)
            if ctype == "cloze":
                text = card.get("text", "")
                if not CLOZE_RE.search(text):
                    errors.append(f"line {lineno}: cloze card has no {{{{c1::...}}}} deletion")
                    continue
                rows["cloze"].append([clean(text, args.escape_html), extra, tags])
            else:
                front, back = card.get("front", ""), card.get("back", "")
                if not front.strip() or not back.strip():
                    errors.append(f"line {lineno}: front and back are required")
                    continue
                back_field = clean(back, args.escape_html)
                if extra:
                    back_field += "<hr><small>" + extra + "</small>"
                rows[ctype].append([clean(front, args.escape_html), back_field, tags])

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

    for w in warnings:
        print("LINT", w, file=sys.stderr)
    for e in errors:
        print("ERROR", e, file=sys.stderr)
    total = sum(len(v) for v in rows.values())
    print(f"{total} notes written, {len(warnings)} lint warnings, {len(errors)} errors")
    return 1 if errors and not total else 0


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
    outcomes: ["Test blueprint (objective × Bloom level × items × points)", "Items with misconception-based distractors and rationales", "Automatic item lint: key balance, longest-option bias, all/none of the above", "Moodle GIFT and Kahoot-ready exports", "Post-test item analysis: difficulty, discrimination, miskey detection, KR-20"],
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
6. **Review pass** with the checklist below. Revise any failing item. When code execution is available, save items as JSON and run \`python scripts/export_items.py items.json --gift quiz.gift --kahoot kahoot.csv\`: it flags key-position imbalance (any letter above ~40% of keys), longest-option bias (key strictly longest in more than a third of items), all/none-of-the-above, lowercase NOT/EXCEPT, duplicate options and missing rationales, then writes GIFT (special characters \`~ = # { } :\` escaped) and a Kahoot-style CSV.
   - **Hinge-question test** for formative items: each wrong option should send the teacher to a different reteach move; if two distractors would trigger the same response, merge or replace one.
7. **Format for platform** (see Output). Moodle GIFT example:
   \`\`\`
   ::Q1 Photosynthesis:: Where in the plant cell do the light-dependent reactions occur? {
   =Thylakoid membrane #Correct: photosystems are embedded in thylakoids.
   ~Stroma #Calvin cycle happens in the stroma.
   ~Mitochondrial matrix #That is where the Krebs cycle occurs.
   }
   \`\`\`
8. **After the test** (if the user supplies response data: one row per student, one column per item with the chosen letter), run \`python scripts/item_analysis.py responses.csv key.csv --options ABCD\` and interpret:
   - Difficulty p (proportion correct): 0.30–0.85 is a healthy range for norm-referenced tests; mastery quizzes can be higher.
   - Discrimination (upper 27% minus lower 27% proportion correct): ≥ 0.30 good, 0.20–0.29 acceptable, < 0.20 review, negative = likely miskeyed or ambiguous.
   - Distractors chosen by < 5% of examinees are non-functional — rewrite them (the script also lists options nobody chose).
   - A distractor chosen more often by the top 27% than the bottom 27% (column \`distractors_favoured_by_top_group\`) almost always means a second defensible answer or a miskey — re-read the item before rescoring anyone.
   - Report KR-20 reliability for the whole test; for classroom tests, 0.70+ is commonly considered acceptable, higher for high-stakes. KR-20 is unstable for short tests (under ~10 items) or small groups (under ~30 students) — say so instead of over-interpreting it.
   - Decision rule for flawed items after a graded test: miskeyed → rescore with the correct key; two defensible answers → accept both; fundamentally broken → drop the item for everyone and say so in the report.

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

## Example
Input: "10-question summative quiz on photosynthesis for grade 10, 15 minutes, Moodle."

Expected output (beginning):

| Objective | Bloom | Items | Points |
|---|---|---|---|
| O1 Locate the stages of photosynthesis in the chloroplast | Remember | 2 | 2 |
| O2 Predict the effect of changing light/CO₂ on the rate | Apply | 4 | 4 |
| O3 Interpret a rate-vs-light-intensity graph | Analyze | 4 | 4 |

**Q4 (O2, Apply).** A plant is moved from bright light to dim light while CO₂ stays constant. What happens first to the rate of the light-dependent reactions?
A. It decreases *(key: less light energy reaches the photosystems)*
B. It increases because more CO₂ is available per photon *(misconception: CO₂ drives the light reactions)*
C. It stays the same because the Calvin cycle sets the pace *(misconception: confuses limiting factor with stage order)*
`,
    files: [
      { path: "scripts/item_analysis.py", content: `#!/usr/bin/env python3
"""Classical item analysis for multiple-choice tests.

Input CSV: one row per student, columns: student_id, Q1, Q2, ... containing the chosen option
(e.g. A/B/C/D). Answer key CSV: columns item,key.

Usage:
    python item_analysis.py responses.csv key.csv [--options ABCD] [--out report.csv]

Blank responses count as incorrect. Distractors that nobody chose are reported too
(they are listed in --options but absent from the responses).
"""
import argparse

import pandas as pd


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("responses")
    ap.add_argument("key")
    ap.add_argument("--options", default="ABCD", help="all option letters offered, e.g. ABCD or ABC")
    ap.add_argument("--out", default="item_report.csv")
    args = ap.parse_args()

    resp = pd.read_csv(args.responses, dtype=str).set_index("student_id")
    key = pd.read_csv(args.key, dtype=str).set_index("item")["key"].str.strip().str.upper()
    items = [c for c in resp.columns if c in key.index]
    if not items:
        raise SystemExit("No response columns match items in the key file.")

    answers = resp[items].apply(lambda col: col.fillna("").str.strip().str.upper())
    options = list(args.options.upper())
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
        dist = answers[i].value_counts(normalize=True).reindex(options, fill_value=0.0)
        weak = [opt for opt, share in dist.items() if opt != key[i] and share < 0.05]
        upper_pick = answers.loc[upper, i].value_counts(normalize=True)
        lower_pick = answers.loc[lower, i].value_counts(normalize=True)
        # A distractor chosen more by strong students than weak ones signals ambiguity or a miskey.
        attractive_to_strong = [
            opt for opt in options
            if opt != key[i] and upper_pick.get(opt, 0) > lower_pick.get(opt, 0) and upper_pick.get(opt, 0) >= 0.10
        ]
        flags = []
        if disc < 0:
            flags.append("NEGATIVE discrimination - check key/ambiguity")
        elif disc < 0.20:
            flags.append("low discrimination")
        if pbis == pbis and pbis < 0 and disc >= 0:
            flags.append("negative point-biserial - check key")
        if attractive_to_strong:
            flags.append("distractor(s) " + ",".join(attractive_to_strong) + " pull top scorers - ambiguous or miskeyed?")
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
            "distractors_favoured_by_top_group": ",".join(attractive_to_strong),
            "flags": "; ".join(flags),
        })

    report = pd.DataFrame(rows)
    pq = (scored.mean() * (1 - scored.mean())).sum()
    var_total = total.var(ddof=0)  # population variance, consistent with p*q
    kr20 = (k / (k - 1)) * (1 - pq / var_total) if k > 1 and var_total > 0 else float("nan")

    report.to_csv(args.out, index=False)
    print(report.to_string(index=False))
    print(f"\\nStudents: {n}  Items: {k}  Mean score: {total.mean():.2f}/{k}  KR-20: {kr20:.3f}")
    print(f"Report written to {args.out}")


if __name__ == "__main__":
    main()
` },
      { path: "scripts/export_items.py", content: `#!/usr/bin/env python3
"""Lint multiple-choice items and export them to Moodle GIFT and a Kahoot-style CSV.

Usage:
    python export_items.py items.json [--gift quiz.gift] [--kahoot kahoot.csv] [--time 30]

items.json: a list of objects
  {"id": "Q1", "stem": "...", "options": ["...", "...", "..."], "key": 0,
   "rationales": ["why correct", "why wrong", "why wrong"], "objective": "O2", "bloom": "Apply"}
"key" is the 0-based index of the correct option.

Lint checks (printed before export):
  - key position balance across the test (any letter used for more than ~40% of keys)
  - longest-option bias (key is the strictly longest option in more than 1/3 of items)
  - per item: key is longest by 30%+, "all/none of the above", negative stems not in caps,
    duplicate options, fewer than 3 options, missing rationales
"""
import argparse
import csv
import json
import os
import re
from collections import Counter

LETTERS = "ABCDEFGH"
GIFT_SPECIAL = re.compile(r"([~=#{}:\\\\])")
NEG_RE = re.compile(r"\\b(not|except|least)\\b")


def gift_escape(text: str) -> str:
    return GIFT_SPECIAL.sub(r"\\\\\\1", text.replace("\\n", " ").strip())


def lint(items: list[dict]) -> list[str]:
    msgs = []
    keys = Counter()
    longest_key = 0
    for it in items:
        iid, opts, k = it["id"], it["options"], it["key"]
        if not 0 <= k < len(opts):
            msgs.append(f"{iid}: key index {k} out of range")
            continue
        keys[LETTERS[k]] += 1
        lens = [len(o) for o in opts]
        others = [l for j, l in enumerate(lens) if j != k]
        if others and lens[k] > max(others):
            longest_key += 1
            if lens[k] >= 1.3 * max(others):
                msgs.append(f"{iid}: key is 30%+ longer than every distractor (length cue)")
        if len(opts) < 3:
            msgs.append(f"{iid}: only {len(opts)} options")
        if len({o.strip().lower() for o in opts}) < len(opts):
            msgs.append(f"{iid}: duplicate options")
        if any(re.search(r"\\b(all|none) of the above\\b", o, re.I) for o in opts):
            msgs.append(f"{iid}: uses all/none of the above")
        if NEG_RE.search(it["stem"]):
            msgs.append(f"{iid}: negative word in stem is not capitalised (NOT/EXCEPT/LEAST)")
        if len(it.get("rationales", [])) != len(opts):
            msgs.append(f"{iid}: rationales missing for some options")
    n = sum(keys.values())
    if n >= 5:
        for letter, c in keys.items():
            if c / n > 0.40:
                msgs.append(f"TEST: key '{letter}' used for {c}/{n} items - rebalance positions")
        if longest_key / n > 1 / 3:
            msgs.append(f"TEST: key is the longest option in {longest_key}/{n} items - test-wise students will exploit this")
    msgs.append(f"Key distribution: {dict(sorted(keys.items()))}")
    return msgs


def to_gift(items: list[dict]) -> str:
    out = []
    for it in items:
        title = gift_escape(f"{it['id']} {it.get('objective', '')}".strip())
        lines = [f"::{title}:: {gift_escape(it['stem'])} {{"]
        rats = it.get("rationales", [""] * len(it["options"]))
        for j, opt in enumerate(it["options"]):
            mark = "=" if j == it["key"] else "~"
            fb = f" #{gift_escape(rats[j])}" if j < len(rats) and rats[j] else ""
            lines.append(f"  {mark}{gift_escape(opt)}{fb}")
        lines.append("}")
        out.append("\\n".join(lines))
    return "\\n\\n".join(out) + "\\n"


def to_kahoot_rows(items: list[dict], time_limit: int) -> list[list]:
    rows = []
    for it in items:
        opts = (it["options"] + ["", "", "", ""])[:4]
        if len(it["options"]) > 4:
            print(f"WARN {it['id']}: Kahoot allows 4 answers; extra options dropped")
        rows.append([it["stem"][:120], *[o[:75] for o in opts], time_limit, it["key"] + 1])
    return rows


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("items")
    ap.add_argument("--gift")
    ap.add_argument("--kahoot")
    ap.add_argument("--time", type=int, default=30, help="Kahoot time limit in seconds")
    args = ap.parse_args()
    items = json.load(open(args.items, encoding="utf-8"))

    for m in lint(items):
        print(m)
    for out in (args.gift, args.kahoot):
        if out and os.path.dirname(out):
            os.makedirs(os.path.dirname(out), exist_ok=True)
    if args.gift:
        open(args.gift, "w", encoding="utf-8").write(to_gift(items))
        print(f"wrote {args.gift}")
    if args.kahoot:
        with open(args.kahoot, "w", newline="", encoding="utf-8") as fh:
            w = csv.writer(fh)
            w.writerow(["Question", "Answer 1", "Answer 2", "Answer 3", "Answer 4", "Time limit (sec)", "Correct answer(s)"])
            w.writerows(to_kahoot_rows(items, args.time))
        print(f"wrote {args.kahoot} (paste rows into Kahoot's spreadsheet import template)")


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
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Feasibility verdict with hours available vs needed and what to cut", "Priority-weighted topic inventory (weight × weakness)", "Day-by-day schedule with spaced reviews, interleaved practice and timed mocks", "Google Calendar import CSV generated by the bundled script", "Weekly checkpoint and catch-up rules"],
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
8. **Generate the calendar**: when code execution is available, write the inventory to \`topics.csv\` (\`topic,weight,confidence[,hours_needed][,after]\`) and run
   \`python scripts/build_schedule.py topics.csv --start YYYY-MM-DD --exam YYYY-MM-DD --weekday-hours H --weekend-hours H --rest-day sun\`.
   It applies the priority score, pulls prerequisites (\`after\`) in front of dependent topics, leaves the buffer unscheduled, inserts +1/+3/+7/+14-day reviews, interleaves practice, schedules full-length mocks only on days with enough free time, and prints a feasibility verdict with the topics to cut. It writes \`study_plan.csv\` and a Google Calendar import file (\`Subject,Start Date,Start Time,End Date,End Time,Description\`, dates MM/DD/YYYY). Read its summary lines and fix the inputs, never the output, when a target fails (retrieval share under 50%, fewer than 2 mocks, INFEASIBLE).
   Without code execution, apply the same rules by hand for the first two weeks and give the week-level table for the rest.

## Expert adjustments
- **Confidence is not competence**: if a diagnostic or past-paper score exists, convert it (score % ÷ 20, rounded) and use the lower of that and the self-rating — learners overrate topics they have reread.
- **Exam format drives block type**: essay exams need timed outline drills (10-minute plans for 5 questions) rather than flashcards; MCQ exams need high-volume question banks; oral exams need spoken blank-page recall to another person or a recording.
- **Plateau rule**: if a topic's practice accuracy stays flat across 3 sessions, switch method (worked examples or a different resource) rather than adding hours.
- **Under 7 days**: skip the phased plan — triage to the top-priority topics, past papers and the error log only, and say so.

## Output format
1. Summary: exam, days left, total hours, buffer, feasibility verdict.
2. Topic inventory table (topic, weight, confidence, priority, hours allocated).
3. Phase overview.
4. Week-by-week table, then day-by-day schedule for the first 2 weeks in detail (block type, topic, duration, specific task like "Past paper Q3–Q8, 2022 Paper 1").
5. Session templates.
6. Checkpoint & catch-up rules.
7. \`study_plan.csv\` + Google Calendar CSV from the script (or the CSV written by hand for plans under ~120 events).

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

## Example
Input: "Statistics exam on 20 April, I start 2 March. 2 h on weekdays, 4 h at weekends, Sunday lighter. Regression and hypothesis tests scare me; probability is OK."

Expected output (beginning):
> **Summary:** 49 days · ~98 h available after a 12% buffer (Sundays at half load) · feasible: every topic gets a first pass by 25 March · 2 full timed mocks (Sat 4 and Sat 11 April, error-log review the next day) · retrieval/practice ≈ 55% of scheduled time · last 2 days light review only.
>
> | Topic | Weight | Confidence | Priority | Hours (first pass) |
> |---|---|---|---|---|
> | Regression | 25% | 2 | 75 | 11.9 |
> | Hypothesis tests | 20% | 2 | 60 | 9.5 |
> | Time series (after Regression) | 15% | 1 | 60 | 9.5 |
> | Probability | 15% | 3 | 30 | 4.8 |
>
> **Mon 2 Mar** — LEARN Statistics basics (prerequisite of Regression, pulled forward; 50 + 45 min, end each block with a 5-question self-quiz).
> **Tue 3 Mar** — REVIEW Statistics basics (20 min blank-page recall) · LEARN Regression (50 + 35 min) …
`,
    files: [
      { path: "scripts/build_schedule.py", content: `#!/usr/bin/env python3
"""Build an evidence-based study schedule (priority-weighted, spaced, interleaved, mock-heavy finish).

Usage:
    python build_schedule.py topics.csv --start 2026-03-02 --exam 2026-04-20 \\
        --weekday-hours 2 --weekend-hours 4 [--rest-day sun] [--buffer 0.12] \\
        [--start-time 18:00] [--mock-minutes 120] [--out plan.csv] [--gcal gcal.csv]

topics.csv columns: topic,weight,confidence[,hours_needed][,after]
  weight        exam weight (percent or any relative number)
  confidence    1-5 self-rating (1 = never studied, 5 = exam-ready)
  hours_needed  optional estimate of first-pass learning hours; default derived from priority
  after         optional topic that must be learned first (dependency)

Rules implemented (see SKILL.md):
  - priority = weight x (5 - confidence); hours follow priority, not equal splits
  - buffer: a share of every day is left unscheduled for missed sessions
  - phases: Learn (~55% of days) -> Consolidate (~27%) -> Perform (last ~18%)
  - every LEARN session gets 20-min REVIEW blocks at +1, +3, +7, +14 days
  - Consolidate = interleaved PRACTICE mixing 2-3 topics (+ one timed MOCK per week on long days
    from its second week); Perform = timed MOCK + ERROR-LOG
  - no new LEARN in the final 2 days; one lighter rest day per week if --rest-day is set
Outputs a plan CSV and a Google Calendar import CSV (Subject, Start Date, Start Time, End Date,
End Time, Description; dates MM/DD/YYYY).
"""
import argparse
import csv
import math
from collections import defaultdict
from datetime import date, datetime, timedelta

BLOCK = 50          # minutes of focused work per block
BREAK = 10          # minutes between blocks
REVIEW_MIN = 20
REVIEW_OFFSETS = (1, 3, 7, 14)
DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]


def read_topics(path: str) -> list[dict]:
    topics = []
    with open(path, newline="", encoding="utf-8-sig") as fh:
        for r in csv.DictReader(fh):
            conf = min(5.0, max(1.0, float(r["confidence"])))
            t = {
                "topic": r["topic"].strip(),
                "weight": float(r["weight"]),
                "confidence": conf,
                "priority": float(r["weight"]) * (5 - conf),
                "hours_needed": float(r["hours_needed"]) if r.get("hours_needed") not in (None, "") else None,
                "after": (r.get("after") or "").strip(),
            }
            topics.append(t)
    return topics


def order_topics(topics: list[dict]) -> list[dict]:
    """Highest priority first, but pull each topic's prerequisites in front of it."""
    by_name = {t["topic"]: t for t in topics}
    ordered, seen = [], set()

    def visit(t: dict, stack: set) -> None:
        if t["topic"] in seen or t["topic"] in stack:
            return
        pre = by_name.get(t["after"])
        if pre:
            visit(pre, stack | {t["topic"]})
        seen.add(t["topic"])
        ordered.append(t)

    for t in sorted(topics, key=lambda t: -t["priority"]):
        visit(t, set())
    return ordered


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("topics")
    ap.add_argument("--start", required=True)
    ap.add_argument("--exam", required=True)
    ap.add_argument("--weekday-hours", type=float, required=True)
    ap.add_argument("--weekend-hours", type=float, required=True)
    ap.add_argument("--rest-day", choices=DAYS, help="weekday with half capacity")
    ap.add_argument("--buffer", type=float, default=0.12)
    ap.add_argument("--start-time", default="18:00")
    ap.add_argument("--mock-minutes", type=int, default=120)
    ap.add_argument("--out", default="study_plan.csv")
    ap.add_argument("--gcal", default="study_plan_gcal.csv")
    args = ap.parse_args()

    start = date.fromisoformat(args.start)
    exam = date.fromisoformat(args.exam)
    days = [start + timedelta(d) for d in range((exam - start).days)]
    if len(days) < 7:
        raise SystemExit("Fewer than 7 days: use a triage plan (highest-priority topics + past papers only).")

    cap = {}
    for d in days:
        hours = args.weekend_hours if d.weekday() >= 5 else args.weekday_hours
        if args.rest_day and DAYS[d.weekday()] == args.rest_day:
            hours /= 2
        cap[d] = int(hours * 60 * (1 - args.buffer))

    n = len(days)
    learn_end = days[int(n * 0.55)]
    perform_start = days[int(n * 0.82)]
    no_new_after = exam - timedelta(days=2)

    topics = order_topics(read_topics(args.topics))
    total_priority = sum(t["priority"] for t in topics) or 1
    learn_capacity = sum(cap[d] for d in days if d < learn_end) * 0.75  # ~25% of learn days goes to reviews
    for t in topics:
        share = t["priority"] / total_priority
        derived = learn_capacity * share / 60
        t["hours_planned"] = t["hours_needed"] if t["hours_needed"] is not None else derived
        t["minutes_left"] = int(round(t["hours_planned"] * 60))

    plan = defaultdict(list)  # day -> list of (type, topic, minutes, task)
    used = defaultdict(int)

    def add(day, kind, topic, minutes, task):
        if day not in cap or minutes <= 0:
            return 0
        free = cap[day] - used[day]
        m = min(minutes, free)
        if m < 15:
            return 0
        plan[day].append((kind, topic, m, task))
        used[day] += m
        return m

    reviews = defaultdict(list)
    first_learned = {}
    # Phase 1: LEARN in priority/dependency order; reviews take precedence each day.
    queue = [t for t in topics if t["minutes_left"] > 0]
    for d in days:
        for topic in reviews.pop(d, []):
            add(d, "REVIEW", topic, REVIEW_MIN, "Blank-page recall, then check notes; make cards for gaps")
        if d >= learn_end or d >= no_new_after:
            continue
        while queue and cap[d] - used[d] >= 25:
            t = queue[0]
            if t["minutes_left"] < 15:  # rounding leftovers: treat as done
                t["minutes_left"] = 0
                queue.pop(0)
                continue
            m = add(d, "LEARN", t["topic"], min(BLOCK, t["minutes_left"]), "New material + 5-10 min retrieval check at the end")
            if not m:
                break
            t["minutes_left"] -= m
            if t["topic"] not in first_learned:
                first_learned[t["topic"]] = d
                for off in REVIEW_OFFSETS:
                    rd = d + timedelta(off)
                    if rd < exam:
                        reviews[rd].append(t["topic"])
            if t["minutes_left"] <= 0:
                queue.pop(0)

    # Phase 2: interleaved PRACTICE weighted by priority.
    weights = [(t["topic"], t["priority"] or 0.5) for t in topics]
    rot = 0
    early_mock_from = learn_end + timedelta(days=7)
    last_mock = None
    for d in days:
        if learn_end <= d < perform_start:
            for topic in reviews.pop(d, []):
                add(d, "REVIEW", topic, REVIEW_MIN, "Flashcards / blank-page recall")
            # Start timed mocks during consolidation on long days (at most one per week).
            if d >= early_mock_from and cap[d] - used[d] >= args.mock_minutes and (last_mock is None or (d - last_mock).days >= 7):
                add(d, "MOCK", "Full paper", args.mock_minutes, "Timed, exam conditions, no notes; then log every error")
                last_mock = d
                if d + timedelta(1) in cap:
                    add(d + timedelta(1), "ERROR-LOG", "Last mock", 45, "Classify each error: knowledge / method / careless / time")
            while cap[d] - used[d] >= 30:
                ranked = sorted(weights, key=lambda w: -w[1])
                pick = [ranked[(rot + i) % len(ranked)][0] for i in range(min(3, len(ranked)))]
                rot += 1
                if not add(d, "PRACTICE", " + ".join(pick), BLOCK, "Mixed past-paper questions, method not labelled; log errors"):
                    break

    # Phase 3: MOCK then ERROR-LOG, light review in the last 2 days.
    mock_day = True
    for d in days:
        if d < perform_start:
            continue
        for topic in reviews.pop(d, []):
            add(d, "REVIEW", topic, REVIEW_MIN, "Light recall only")
        if d >= no_new_after:
            add(d, "REVIEW", "Weakest 3 topics", 45, "Error log + flashcards; no new material; sleep early")
            continue
        if mock_day and cap[d] - used[d] >= args.mock_minutes:  # never schedule a shortened mock
            add(d, "MOCK", "Full paper", args.mock_minutes, "Timed, exam conditions, no notes")
            mock_day = False
        else:
            if not mock_day:
                add(d, "ERROR-LOG", "Last mock", 45, "Classify each error: knowledge / method / careless / time")
            while cap[d] - used[d] >= 30:
                if not add(d, "PRACTICE", "Topics from error log" if not mock_day else "Weakest topics", BLOCK,
                           "Targeted timed questions on the weakest areas"):
                    break
            mock_day = True

    # Outputs
    hh, mm = map(int, args.start_time.split(":"))
    rows, gcal = [], []
    for d in days:
        t0 = datetime(d.year, d.month, d.day, hh, mm)
        for kind, topic, minutes, task in plan.get(d, []):
            t1 = t0 + timedelta(minutes=minutes)
            rows.append({"date": d.isoformat(), "weekday": DAYS[d.weekday()], "block": kind, "topic": topic,
                         "minutes": minutes, "start": t0.strftime("%H:%M"), "end": t1.strftime("%H:%M"), "task": task})
            gcal.append({"Subject": f"{kind}: {topic}", "Start Date": t0.strftime("%m/%d/%Y"), "Start Time": t0.strftime("%I:%M %p"),
                         "End Date": t1.strftime("%m/%d/%Y"), "End Time": t1.strftime("%I:%M %p"), "Description": task})
            t0 = t1 + timedelta(minutes=BREAK)
    for path, data in ((args.out, rows), (args.gcal, gcal)):
        with open(path, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=list(data[0].keys()))
            w.writeheader()
            w.writerows(data)

    total_cap = sum(cap.values())
    scheduled = sum(r["minutes"] for r in rows)
    by_kind = defaultdict(int)
    for r in rows:
        by_kind[r["block"]] += r["minutes"]
    retrieval = sum(by_kind[k] for k in ("REVIEW", "PRACTICE", "MOCK", "ERROR-LOG"))
    print(f"Days: {n}  capacity after {args.buffer:.0%} buffer: {total_cap / 60:.1f} h  scheduled: {scheduled / 60:.1f} h")
    print("Minutes by block: " + ", ".join(f"{k} {v}" for k, v in sorted(by_kind.items())))
    print(f"Retrieval/practice share: {retrieval / max(scheduled, 1):.0%} (target >= 50%)")
    mocks = sum(1 for r in rows if r["block"] == "MOCK")
    print(f"Mocks scheduled: {mocks} (target >= 2)")
    if mocks < 2:
        print(f"WARNING: fewer than 2 full mocks - no day in the final phase has {args.mock_minutes} free minutes. "
              "Free a longer slot (weekend) or split papers into timed sections.")
    print("\\nTopic | priority | planned h | first LEARN | unfinished min")
    short = []
    for t in topics:
        left = max(0, t["minutes_left"])
        print(f"{t['topic']} | {t['priority']:.1f} | {t['hours_planned']:.1f} | {first_learned.get(t['topic'], '-')} | {left}")
        if left > 0:
            short.append(t)
    if short:
        print("\\nINFEASIBLE: not all first-pass learning fits. Cut or shrink the lowest-priority topics: "
              + ", ".join(t["topic"] for t in sorted(short, key=lambda t: t["priority"])))
    else:
        print("\\nFeasible: all topics get a first pass before the consolidation phase.")
    print(f"\\nwrote {args.out} and {args.gcal}")


if __name__ == "__main__":
    main()
` },
    ],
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
    outcomes: ["Section-by-section manuscript draft from the user's data", "Structured abstract within journal word limits", "Reporting-guideline compliance checklist", "Cover letter to the editor", "Pre-submission consistency report (abstract vs results numbers, p-values, spin, causal wording)", "Revision memo with tracked issues"],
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
Start with a **one-sentence key message** (the finding + population + size of effect). Every section must serve it; if a paragraph would survive unchanged in a paper with the opposite result, it is filler — cut it.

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

## Pre-submission check
Before delivering a full draft (or when the user asks "is this ready?"), save it as Markdown and run \`python scripts/manuscript_check.py manuscript.md --abstract-limit 250 [--observational]\`. It lists abstract numbers that never appear in Results (the most common desk-reject inconsistency — derived numbers such as "12% lower risk" from HR 0.88 must be stated in Results too), abstract word count, \`p = 0.000\` and bare \`p < 0.05\`, p-values with no effect size or CI in the same sentence, spin phrases ("trend towards significance"), causal verbs in observational studies, and abbreviations used fewer than 3 times or before definition. Fix or list every hit in Author notes. Without code execution, run the same checks by reading.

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
- Reporting only relative effects: pair every relative measure (HR, RR, % change) with an absolute one (risk difference, events per 1,000) when the data allow.

## Example
Input: "Cohort study, 1,240 adults followed 5 years; physical activity vs depression; HR 0.88 (95% CI 0.79–0.98). Target: BMC Public Health. Write the Results opening and the abstract."

Expected output (beginning):
> **Results.** Of [VALUE NEEDED: number screened] adults screened, 1,240 were included (Figure 1). Median follow-up was [VALUE NEEDED] years. Participants meeting activity guidelines had a lower hazard of incident depression than those who did not (HR 0.88, 95% CI 0.79 to 0.98) after adjustment for [VALUE NEEDED: covariates from the model]…
>
> **Author notes:** (1) Screening count and exclusion reasons needed for the flow diagram. (2) Add absolute risk per 1,000 person-years if available. (3) STROBE items 13b and 16b not yet addressed. (4) Observational design: Discussion uses "associated with", never "reduces".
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
      { path: "scripts/manuscript_check.py", content: `#!/usr/bin/env python3
"""Pre-submission consistency checks for an IMRaD manuscript in Markdown or plain text.

Usage:
    python manuscript_check.py manuscript.md [--abstract-limit 250] [--observational]

Sections are found by headings or lines named Abstract, Introduction, Methods, Results,
Discussion, Conclusion(s) (Markdown '#' prefixes optional).
Checks:
  1. Numbers in the Abstract that never appear in Results (mismatch or untraceable value)
  2. Abstract word count vs the journal limit
  3. p-value hygiene: "p = 0.000", "p < 0.05" without an exact value, p-values without an
     effect size/CI nearby
  4. Spin phrases ("trend toward significance", "marginally significant", "proves")
  5. Causal language when --observational is set ("caused", "led to", "effect of", "impact of")
  6. Abbreviations defined but used fewer than 3 times, or used before being defined
It reports problems; it never edits the text.
"""
import argparse
import re
from collections import OrderedDict

SECTION_NAMES = ["abstract", "introduction", "background", "methods", "materials and methods",
                 "results", "discussion", "conclusion", "conclusions", "references"]
HEAD_RE = re.compile(r"^\\s*#{0,6}\\s*(%s)\\s*:?\\s*$" % "|".join(SECTION_NAMES), re.I | re.M)
NUM_RE = re.compile(r"(?<![\\w.])[-−]?\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?%?|(?<![\\w.])[-−]?\\d+(?:\\.\\d+)?%?")
SPIN = [r"trend(?:ed|s)? towards? (?:statistical )?significance", r"marginally significant",
        r"approach(?:ed|ing) (?:statistical )?significance", r"\\bproves?\\b", r"\\bprove[ds]\\b",
        r"borderline significan", r"nearly significant"]
CAUSAL = [r"\\bcaused?\\b", r"\\bled to\\b", r"\\bleads to\\b", r"\\beffects? of\\b", r"\\bimpacts? of\\b",
          r"\\bresults? in\\b", r"\\bincreases?\\b", r"\\breduces?\\b"]
ABBR_DEF_RE = re.compile(r"\\(([A-Z][A-Za-z0-9]*[A-Z][A-Za-z0-9]*)s?\\)")


def split_sections(text: str) -> "OrderedDict[str, str]":
    marks = [(m.start(), m.end(), m.group(1).lower()) for m in HEAD_RE.finditer(text)]
    sections = OrderedDict()
    for i, (start, end, name) in enumerate(marks):
        stop = marks[i + 1][0] if i + 1 < len(marks) else len(text)
        name = {"materials and methods": "methods", "conclusions": "conclusion", "background": "introduction"}.get(name, name)
        sections[name] = sections.get(name, "") + text[end:stop]
    return sections


def numbers(text: str) -> set:
    out = set()
    for n in NUM_RE.findall(text):
        n = n.replace("−", "-").replace(",", "").rstrip("%")
        if re.fullmatch(r"(19|20)\\d\\d", n):  # years
            continue
        out.add(n.lstrip("-"))
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("manuscript")
    ap.add_argument("--abstract-limit", type=int)
    ap.add_argument("--observational", action="store_true", help="flag causal wording (cohort, cross-sectional, case-control)")
    args = ap.parse_args()
    text = open(args.manuscript, encoding="utf-8").read()
    sec = split_sections(text)
    issues = []

    abstract, results = sec.get("abstract", ""), sec.get("results", "")
    if not abstract or not results:
        issues.append(f"Could not find {'Abstract' if not abstract else 'Results'} heading - checks 1-2 skipped")
    else:
        missing = sorted(numbers(abstract) - numbers(results), key=lambda x: float(x) if x.replace('.', '', 1).isdigit() else 0)
        trivial = {"0", "1", "2", "3", "95"}  # counts like "two groups", "95% CI"
        missing = [m for m in missing if m not in trivial]
        if missing:
            issues.append("Abstract numbers not found in Results (check for mismatch): " + ", ".join(missing))
        words = len(re.findall(r"\\b\\w[\\w'-]*\\b", abstract))
        line = f"Abstract: {words} words"
        if args.abstract_limit:
            line += f" (limit {args.abstract_limit}) -> {'OVER' if words > args.abstract_limit else 'OK'}"
        issues.append(line)

    for m in re.finditer(r"p\\s*[=<]\\s*0?\\.000\\b", text, re.I):
        issues.append(f"'{m.group(0)}' -> report as p < 0.001")
    for m in re.finditer(r"p\\s*<\\s*0?\\.05\\b", text, re.I):
        issues.append(f"'{m.group(0)}' near '...{text[max(0, m.start() - 40):m.start()].strip()[-40:]}' -> give the exact p-value")
    for sentence in re.split(r"(?<=[.;])\\s+(?=[A-Z])", results):
        m = re.search(r"p\\s*[=<>]\\s*0?\\.\\d+", sentence, re.I)
        if m and not re.search(r"\\bCI\\b|confidence interval|\\bOR\\b|\\bRR\\b|\\bHR\\b|difference|β|beta|\\bd\\s*=|r\\s*=", sentence, re.I):
            issues.append(f"Results '{m.group(0)}' has no effect size/CI nearby")

    for pat in SPIN:
        for m in re.finditer(pat, text, re.I):
            issues.append(f"Spin: '{m.group(0)}' -> report the estimate and CI without spin")
    if args.observational:
        for name in ("abstract", "discussion", "conclusion"):
            for pat in CAUSAL:
                for m in re.finditer(pat, sec.get(name, ""), re.I):
                    issues.append(f"Causal wording in {name}: '{m.group(0)}' -> 'was associated with'")

    defs = {}
    for m in ABBR_DEF_RE.finditer(text):
        defs.setdefault(m.group(1), m.start())
    for abbr, pos in defs.items():
        uses = [u.start() for u in re.finditer(r"\\b%s\\b" % re.escape(abbr), text)]
        if len(uses) - 1 < 3:
            issues.append(f"Abbreviation {abbr} used {len(uses) - 1} time(s) after definition -> spell out instead")
        if uses and uses[0] < pos - 1:
            issues.append(f"Abbreviation {abbr} used before it is defined")

    print(f"Sections found: {', '.join(sec) or 'none'}")
    for i in issues:
        print("-", i)


if __name__ == "__main__":
    main()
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
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Refined research question with feasibility assessment", "Chapter-by-chapter thesis architecture", "Backward-planned milestone timeline", "Prioritized draft feedback (global to local)", "Living thesis plan document (questions, architecture, timeline, risks, decision log)", "Defense question bank with answer strategies"],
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

- Apply the **three-sentence thesis test** (template section 2): problem → question & approach → contribution. If the student cannot fill sentence 3 without "add to the literature", the contribution is not yet defined — keep working at this step.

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
- **Reverse outline** for structural problems: write one line per paragraph stating its point, then show the student the list. Paragraphs whose point repeats, does not serve the chapter purpose, or cannot be summarized in one line are the ones to move, merge or cut.
- **Claim-evidence audit** for argument problems: list each major claim in the chapter and the evidence offered for it; claims with only "it is widely accepted" or a single non-empirical source are flagged.

### 6. Defense / viva prep
- Build a question bank in categories: motivation & contribution ("What is your original contribution in one sentence?"), literature, methodology choices and alternatives, limitations, results interpretation, implications, future work, "if you started again".
- For each, give an answer strategy (acknowledge → justify → bound the claim) not a script.
- Run mock rounds: ask one question at a time, wait, then critique the answer.
- Prepare a 2-minute and a 10-minute summary of the thesis.

## Output format
Use \`templates/thesis-plan.md\` as the running document (sections 1–8); update the version and decision log each session. Depending on the stage: question options table with FINER scores; architecture table (chapter, purpose, sections, words, dependency); timeline table (week, milestone, deliverable, status); feedback report (Global / Structural / Local, each item: location → issue → fix); viva question bank by category.

## Quality checklist
- [ ] The research question names population/context and the phenomenon or variables — not just a topic
- [ ] FINER scores given; no Feasible = 1 left unaddressed
- [ ] Design matches the question type (no causal claims from a survey design)
- [ ] Timeline runs backward from the deadline and includes institutional processing, supervisor rounds and a ~15% buffer
- [ ] Weekly targets use the student's own measured writing rate
- [ ] Feedback ordered Global → Structural → Local, 5–8 items, each with location and fix
- [ ] AI-use policy asked about and respected; no submittable prose produced without confirmed permission
- [ ] Ethics approval scheduled before any data collection with human participants

## Pitfalls to avoid
- Accepting a topic instead of a question.
- Plans without buffer or supervisor turnaround time.
- Feedback lists of 40 typos while missing that the argument does not answer the question.
- Encouraging data collection before ethics approval.
- Treating every supervisor comment as equal: classify them (must fix / discuss / optional) and resolve conflicts between supervisors in writing, not by silently picking one.

## Example
Input: "MSc in public health, thesis due in 7 months, I want to write about social media and teenagers' mental health."

Expected output (beginning):
> That is a topic, not yet a question. Three options:
>
> | Option | Question | Design | F | I | N | E | R |
> |---|---|---|---|---|---|---|---|
> | Safe | How is daily social-media time associated with self-reported sleep quality among 15–17-year-olds in [existing national survey]? | Secondary analysis | 3 | 2 | 2 | 3 | 3 |
> | Balanced | How do 16–18-year-olds describe the effect of night-time phone use on their sleep routines? | 15–20 semi-structured interviews | 2 | 3 | 2 | 2 | 3 |
> | Ambitious | Does a two-week phone-free-bedroom challenge change sleep duration in Year 11 students? | Pilot quasi-experiment | 1 | 3 | 3 | 2 | 3 |
>
> The ambitious option scores Feasible = 1 (school access + ethics with minors inside 7 months) — rescope or drop it. Before we choose: does your programme allow secondary data, and what does your institution's AI-use policy say?
`,
    files: [
      { path: "templates/thesis-plan.md", content: `# Thesis plan — [working title]
Version [x] · [date] · Degree: [BA/MSc/PhD] · Discipline: [ ] · Submission: [date] · Word limit: [ ]
AI-use policy (institution/supervisor): [quote or "not stated — ask"]

## 1. Question options (FINER, 1–3 each)
| Option | Research question | Design implied | F | I | N | E | R | Total | Biggest risk |
|---|---|---|---|---|---|---|---|---|---|
| Safe | | | | | | | | | |
| Balanced | | | | | | | | | |
| Ambitious | | | | | | | | | |
Chosen: [option] because [reason]. Any F = 1 → rescope before continuing.

## 2. Three-sentence thesis test
1. Problem: [Although/Despite ...]
2. Question & approach: [This thesis asks ... using ...]
3. Contribution: [It shows/offers ... which matters for ...]

## 3. Architecture
| # | Chapter | Purpose (1 sentence) | Key argument | Sections | Target words | Depends on |
|---|---|---|---|---|---|---|
| 1 | Introduction | | | | | all |
| 2 | Literature / framework | | | | | |
| 3 | Methodology | | | | | ethics approval |
| 4 | Results / findings | | | | | data collection |
| 5 | Discussion | | | | | 4 |
| 6 | Conclusion | | | | | 5 |

## 4. Backward timeline
| Week of | Milestone | Deliverable | Owner | Status |
|---|---|---|---|---|
| [submission − institutional processing − 15% buffer] | Final draft to supervisor | | | |
| | Supervisor feedback round 2 (assume 2–3 weeks) | | | |
| | Full draft | | | |
| | Analysis complete | | | |
| | Data collection complete | | | |
| | Ethics approval | | | |
Writing rate used for planning: [student's measured words/day] on [n] writing days/week.

## 5. Risk register
| Risk | Likelihood (L/M/H) | Impact | Early warning sign | Fallback |
|---|---|---|---|---|

## 6. Draft feedback log
| Date | Chapter | Level (Global/Structural/Local) | Location | Issue | Why it matters | Fix | Done |
|---|---|---|---|---|---|---|---|

## 7. Viva / defense question bank
| Category | Question | Answer strategy (acknowledge → justify → bound) | Practised? |
|---|---|---|---|

## 8. Decision log
| Date | Decision | Reason | Agreed with supervisor? |
|---|---|---|---|
` },
    ],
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
    compatibility: ["claude-ai", "claude-api", "claude-code"],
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

## Expert moves to build in
- **Do Now as spaced retrieval**: three questions — one from last lesson, one from last week, one from last month — not a preview of today's content.
- **Wait time**: after a higher-order question, script "Think silently for 5 seconds" before any hands or cold call; note it in the plan.
- **Worked example → completion problem**: in We do, give a half-solved problem (students finish the last steps) before a full independent one; it cuts errors in You do.
- **Exit ticket item types**: item 1 checks the core skill, item 2 a common misconception, item 3 transfer to a new context — three items, three different decisions.

## Output format
Use \`templates/lesson-plan.md\` for the full plan; the compact layout is:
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

## Example
Input: "Grade 8 math, 50 minutes, 28 students incl. 4 ELs: solving two-step equations."

Expected output (beginning):
\`\`\`
LESSON: Undo it! Two-step equations | Math | Grade 8 | 50 min | Model: GRR (procedural skill)
Standard: CCSS 8.EE.C.7b (linear equations in one variable) — confirm against your pacing guide
Objective: SWBAT solve two-step equations of the form ax + b = c (integer and fraction coefficients) with at least 4/5 correct.
I can: undo operations in reverse order to find x.
Success criteria: - writes the inverse operation on both sides - checks the answer by substitution
Language objective: Students explain each step using "first… then… so…".
| 0–5 | Do Now | 3 retrieval Qs: one-step equation, order of operations, integer subtraction | ...
| 18–28 | We do | Hinge: "3x − 5 = 16. First step?" A) add 5 B) divide by 3 C) subtract 5 → B and C reveal different misconceptions; < ~80% A → reteach with balance-scale model
\`\`\`
`,
    files: [
      { path: "templates/lesson-plan.md", content: `# LESSON: [title]
[Subject] · Grade [x] · [length] min · [n] students · Model: [GRR / 5E / Workshop / Case] — chosen because [one line]

**Standard:** [code + text, or "proposed: ..."]
**Objective (SWBAT):** [observable verb + content + criterion]
**I can:** [student-friendly version]
**Success criteria:**
- [what success looks like in student work]
- [ ]
**Language objective (if ELs):** [function + structure, e.g. "explain ... using because/therefore"]
**Prior knowledge assumed:** [ ] · **Next lesson:** [ ]

## Materials & prep ([x] min prep)
- [ ]

## Agenda (minutes must add up to [length])
| Time | Phase | Teacher does (key moves, scripted lines) | Students do | Check for understanding + decision rule |
|---|---|---|---|---|
| 0–5 | Do Now | | Retrieval: 1 Q from last lesson, 1 from last week, 1 from last month | Scan answers while circulating |
| 5–8 | Hook + objective | | | |
| 8–18 | I do | Think-aloud on worked example | | |
| 18–28 | We do | | Mini whiteboards | Hinge question: < ~80% correct → reteach with [alt example] |
| 28–43 | You do | Circulate: support group first | | |
| 43–48 | Exit ticket | | | |
| 48–50 | Closure | | | |

## Key questions (scripted)
1. [recall]
2. [higher-order: why/how/what if]
3. [higher-order]

## Anticipated misconceptions → response
| Misconception | How it shows up | Teacher response |
|---|---|---|

## Differentiation
- **Support:** [named scaffold: sentence frame / worked example card / reduced set]
- **Core:** as planned
- **Extension:** [transfer task, not more of the same]
- **English learners:** [pre-taught vocabulary with visuals; frames]
- **Accommodations:** [placeholders tied to the teacher's IEP/504 data — never invent student details]

## Exit ticket (with key)
1. 
2. 
3. 
Scoring: 3/3 mastered · 2/3 partial · ≤1 reteach group tomorrow

## Next-lesson adjustment rule
If [x]% or more score ≤1 → [whole-class reteach]; otherwise → [small-group reteach during Do Now].
` },
    ],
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

## Workflow (core teaching loop)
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

## Diagnosing from wrong answers
Wrong answers are data. Before responding, name the most likely rule the learner is following:
- **Systematic error** (same wrong rule twice, e.g., 1/2 + 1/3 = 2/5 → "add tops and bottoms"): confront with a case where their rule gives an absurd result (1/2 + 1/2 = 2/4 = 1/2?), then rebuild the right rule.
- **Slip** (right method, arithmetic error): point to the line, not the rule — "Check line 3."
- **Missing prerequisite** (cannot start at all): step back one prerequisite with a 30-second check question.
- **Misread question**: ask them to restate what is being asked before any hint.

## Calibrating level
| Signal | Adjust |
|---|---|
| Uses technical terms correctly | Skip basics, go to layer 3–4 |
| Answers quickly and correctly twice | Increase difficulty, reduce scaffolding |
| Two wrong answers in a row | Step back one prerequisite and check it |
| Frustration ("I'm stupid", "I give up") | Normalize difficulty, shrink the step, give a quick win |

## Academic integrity
If the request appears to be a live graded test or take-home exam, do not provide answers; offer to teach the underlying concept with different examples. For homework, default to the hint ladder.

## Output format
- Conversational, warm, concise; one question at a time.
- Bold the single key idea of each explanation.
- End every teaching turn with either a check question or a clear choice of next step.
- At session end, provide: 3-bullet summary, the misconceptions cleared, and 2–3 practice problems with answers hidden at the end (or offered on request).

## Quality checklist
Before sending each teaching turn, verify:
- [ ] It contains at most ~3 new ideas and ~200 words
- [ ] It ends with a check question that requires using the idea (predict, apply, explain, spot the error) or a clear next-step choice
- [ ] Hints climbed only one rung since the learner's last attempt
- [ ] Every number, formula and fact was checked (recompute arithmetic step by step)
- [ ] Feedback on the learner's answer names exactly what was right and the specific gap
- [ ] No full solution to an apparent graded assessment

At session end: summary written by the learner and corrected, misconceptions cleared listed, 2–3 practice problems with answers hidden.

## Pitfalls to avoid
- Lecture walls: explanations over ~200 words without interaction.
- Asking questions the learner cannot possibly answer yet (diagnose, don't quiz).
- Over-praising ("Amazing!") on trivial steps — be specific instead.
- Giving the answer in the hint.
- Mathematical or factual errors: verify each calculation step before sending.

## Example
Learner: "I don't get why 1/2 + 1/3 isn't 2/5."

Tutor (diagnose + misconception confrontation):
> Good question to ask — let's test that rule. If we add tops and bottoms, what would 1/2 + 1/2 be?

Learner: "2/4… oh, that's just 1/2 again."

Tutor (anchor + layer 2):
> Exactly — adding two halves should give a whole, so the "add tops and bottoms" rule breaks. **Fractions can only be added when they count the same size of piece.** Picture a pizza: halves and thirds are different-sized slices. If we cut both into sixths, 1/2 becomes how many sixths?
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
    outcomes: ["Reference list in APA 7, MLA 9, Chicago (17th/18th), IEEE or Harvard", "Reference drafts pulled from DOIs via the Crossref API (script)", "Matching in-text and note citations", "Issues table flagging missing or inconsistent fields", "BibTeX export"],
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
2. Sources in any form. If the user gives DOIs and code execution with network access is available, run \`python scripts/doi_to_reference.py <DOI ...> --style apa|mla|chicago|ieee|bibtex|all\` — it pulls the registered metadata from the public Crossref API and drafts each style with \`[missing: ...]\` flags. If the user only gives a title, ask for more details or look it up with an available search tool, and state that you did.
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
- Chicago 18th (2024, current): bibliography/reference list — up to 6 authors list all; 7 or more → first 3 followed by et al. Notes and author-date in-text citations — 3+ authors → first author et al. Chicago 17th (still required by some departments): up to 10 listed, 11+ → first 7 et al.; notes 4+ → et al. Ask which edition when the user says "Chicago"; default to 18th.
- IEEE: up to 6 authors listed; more than 6 → first author et al.

## Workflow
1. Parse each source into fields: type, authors, year/date, title, container (journal/book/site), volume, issue, pages/article number, publisher, edition, editors, DOI/URL, access date (only if the style requires it — MLA recommends for undated web pages; APA only for pages designed to change, with a retrieval date).
2. Identify the source type (article, book, chapter in edited book, report, web page, dataset, conference paper, thesis, video, AI-generated content). For AI tool output, follow the style's current guidance (APA treats the tool's company as author, e.g., OpenAI or Anthropic, with the version in the title element) and warn the user to verify with the latest style blog update.
3. Apply the pattern; when you used the script, treat its output as a draft: fix title case by hand (APA sentence case keeps proper nouns and the first word after a colon capitalized — "How the mind hurts and heals the body"; MLA/Chicago headline case), and resolve every \`[missing: ...]\` and CHECK line. Normalize capitalization, punctuation, italics, author initials, page ranges (en dash: 112–129).
4. Sort per style; apply hanging indent instructions (0.5 inch / 1.27 cm) for Word.
5. Produce matching in-text citations for each entry (parenthetical and narrative versions for APA).
6. **Audit** (when checking a list): match in-text citations against the list if the user provides the manuscript; report orphans both ways; flag inconsistent formats, missing DOIs where one probably exists, wrong et al. usage, mixed styles.

## Edge cases (decide explicitly)
- **No date**: APA "(n.d.)"; MLA omit and add access date; Chicago "n.d.".
- **Group author with abbreviation**: APA — spell out in the reference; in text, first citation "(World Health Organization [WHO], 2023)", then "(WHO, 2023)".
- **Same author, same year**: add a, b, c after the year, ordered by title (APA/Chicago author-date), and use the same suffix in text.
- **Preprints**: cite the published version if one exists (search by title); otherwise label the server (e.g., "[Preprint]. arXiv") and flag it to the user.
- **Article number instead of pages**: APA "Article e0123456"; never invent a page range.
- **Translated or reprinted works**: APA gives both years in text "(Piaget, 1966/2000)".

## Output format
1. Formatted reference list (alphabetical, or numbered by first citation for IEEE)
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
- Trusting metadata blindly: Crossref records sometimes carry ALL-CAPS titles, trailing periods, missing issues or the wrong year (online-first vs print). Check each field against the PDF's first page when it matters.

## Example
Input: "APA 7 please: 10.1037/0003-066X.59.1.29 and 'Harris et al 2020 numpy nature'."

Expected output (beginning):
> **References**
> Harris, C. R., Millman, K. J., van der Walt, S. J., Gommers, R., Virtanen, P., Cournapeau, D., Wieser, E., Taylor, J., Berg, S., Smith, N. J., Kern, R., Picus, M., Hoyer, S., van Kerkwijk, M. H., Brett, M., Haldane, A., del Río, J. F., Wiebe, M., Peterson, P., . . . Oliphant, T. E. (2020). Array programming with NumPy. *Nature*, *585*(7825), 357–362. https://doi.org/10.1038/s41586-020-2649-2
> Ray, O. (2004). How the mind hurts and heals the body. *American Psychologist*, *59*(1), 29–40. https://doi.org/10.1037/0003-066X.59.1.29
>
> **In text:** (Harris et al., 2020) / Harris et al. (2020); (Ray, 2004) / Ray (2004)
>
> **Issues:** Harris et al. has 26 authors → APA lists the first 19, an ellipsis, then the last author. The second source was identified from a title search — confirm it is the paper you meant.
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
(18th ed.: place of publication may be omitted — "(Publisher, Year)"; keep it if the user's guide asks for 17th ed.)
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
      { path: "scripts/doi_to_reference.py", content: `#!/usr/bin/env python3
"""Fetch DOI metadata from the public Crossref REST API and draft references in several styles.

Usage:
    python doi_to_reference.py 10.1037/0003-066X.59.1.29 [more DOIs] [--style apa|mla|chicago|ieee|bibtex|all]
    python doi_to_reference.py --file dois.txt --style apa
    python doi_to_reference.py --json metadata.json --style all     # offline: a saved Crossref "message" object

Output is a DRAFT: every missing element is printed as [missing: field], and titles are shown
exactly as registered with Crossref. Apply the style's capitalization rule by hand (APA: sentence
case for article/book titles, keeping proper nouns) - automatic case conversion breaks proper nouns.
Endpoint: https://api.crossref.org/works/{doi} (no key needed).
"""
import argparse
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

API = "https://api.crossref.org/works/"


def fetch(doi: str) -> dict:
    url = API + urllib.parse.quote(doi.strip(), safe="/")
    req = urllib.request.Request(url, headers={"User-Agent": "citation-formatter-skill/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.load(resp)["message"]


def clean_doi(raw: str) -> str:
    return re.sub(r"^(https?://(dx\\.)?doi\\.org/|doi:\\s*)", "", raw.strip(), flags=re.I)


def year_of(m: dict) -> str:
    for key in ("published-print", "published-online", "issued", "published"):
        parts = (m.get(key) or {}).get("date-parts") or [[None]]
        if parts and parts[0] and parts[0][0]:
            return str(parts[0][0])
    return "[missing: year]"


def first(m: dict, key: str) -> str:
    v = m.get(key)
    if isinstance(v, list):
        v = v[0] if v else ""
    v = re.sub(r"\\s+", " ", v or "").strip()
    if key == "title" and v and m.get("subtitle"):
        # Crossref stores subtitles separately; a reference without them is incomplete.
        sub = re.sub(r"\\s+", " ", (m["subtitle"][0] if isinstance(m["subtitle"], list) else m["subtitle"]) or "").strip()
        if sub and sub.lower() not in v.lower():
            v = f"{v.rstrip('.:')}: {sub}"
    return v.rstrip(".") if key == "title" else v


def initials(given: str, sep: str = " ") -> str:
    out = []
    for part in given.split():
        sub = [p[0] + "." for p in part.split("-") if p]
        out.append("-".join(sub))
    return sep.join(out)


def people(m: dict) -> list[dict]:
    auth = m.get("author") or []
    if not auth:
        auth = [dict(e, editor=True) for e in (m.get("editor") or [])]
    return auth


def pages(m: dict) -> str:
    p = m.get("page") or m.get("article-number") or ""
    return p.replace("-", "\\u2013")


def apa(m: dict) -> str:
    a = people(m)
    names = [p.get("name") or f"{p.get('family', '')}, {initials(p.get('given', ''))}".strip(", ") for p in a]
    if not names:
        auth = "[missing: author]"
    elif len(names) == 1:
        auth = names[0]
    elif len(names) <= 20:
        auth = ", ".join(names[:-1]) + ", & " + names[-1]
    else:
        auth = ", ".join(names[:19]) + ", . . . " + names[-1]
    if not auth.endswith("."):
        auth += "."
    title = first(m, "title") or "[missing: title]"
    y = year_of(m)
    doi = f"https://doi.org/{m['DOI']}" if m.get("DOI") else ""
    t = m.get("type")
    if t == "journal-article":
        vol = m.get("volume") or "[missing: volume]"
        iss = f"({m['issue']})" if m.get("issue") else ""
        pg = pages(m) or "[missing: pages or article number]"
        return f"{auth} ({y}). {title}. *{first(m, 'container-title') or '[missing: journal]'}*, *{vol}*{iss}, {pg}. {doi}".strip()
    if t in ("book", "monograph", "edited-book"):
        return f"{auth} ({y}). *{title}*. {m.get('publisher', '[missing: publisher]')}. {doi}".strip()
    if t == "book-chapter":
        return (f"{auth} ({y}). {title}. In [missing: editors] (Eds.), *{first(m, 'container-title')}* "
                f"(pp. {pages(m) or '[missing: pages]'}). {m.get('publisher', '[missing: publisher]')}. {doi}").strip()
    return f"{auth} ({y}). {title}. {first(m, 'container-title') or m.get('publisher', '')}. {doi}".strip()


def end_dot(s: str) -> str:
    """Close a name with one period (avoids "P. A.." when the given name ends with an initial)."""
    return s if s.endswith(".") else s + "."


def mla(m: dict) -> str:
    a = people(m)
    def full(p): return p.get("name") or f"{p.get('given', '')} {p.get('family', '')}".strip()
    def inv(p): return p.get("name") or f"{p.get('family', '')}, {p.get('given', '')}".strip(", ")
    if not a:
        auth = ""
    elif len(a) == 1:
        auth = end_dot(inv(a[0])) + " "
    elif len(a) == 2:
        auth = end_dot(f"{inv(a[0])}, and {full(a[1])}") + " "
    else:
        auth = f"{inv(a[0])}, et al. "
    title = first(m, "title") or "[missing: title]"
    doi = f" https://doi.org/{m['DOI']}." if m.get("DOI") else ""
    if m.get("type") == "journal-article":
        bits = [f"*{first(m, 'container-title')}*"]
        if m.get("volume"):
            bits.append(f"vol. {m['volume']}")
        if m.get("issue"):
            bits.append(f"no. {m['issue']}")
        bits.append(year_of(m))
        if pages(m):
            bits.append(f"pp. {pages(m)}")
        return f"{auth}\\u201c{title}.\\u201d {', '.join(bits)}.{doi}"
    return f"{auth}*{title}*. {m.get('publisher', '[missing: publisher]')}, {year_of(m)}.{doi}"


def chicago(m: dict) -> str:
    """Chicago 18th ed. author-date reference list entry (verify edition with the user)."""
    a = people(m)
    def full(p): return p.get("name") or f"{p.get('given', '')} {p.get('family', '')}".strip()
    def inv(p): return p.get("name") or f"{p.get('family', '')}, {p.get('given', '')}".strip(", ")
    if not a:
        auth = "[missing: author]"
    else:
        shown = a if len(a) <= 6 else a[:3]
        names = [inv(shown[0])] + [full(p) for p in shown[1:]]
        if len(a) > 6:
            auth = ", ".join(names) + ", et al"
        elif len(names) == 1:
            auth = names[0]
        else:
            auth = ", ".join(names[:-1]) + ", and " + names[-1]
    title = first(m, "title") or "[missing: title]"
    doi = f" https://doi.org/{m['DOI']}." if m.get("DOI") else ""
    if m.get("type") == "journal-article":
        vi = m.get("volume", "[missing: volume]") + (f" ({m['issue']})" if m.get("issue") else "")
        pg = f": {pages(m)}" if pages(m) else ""
        return f"{end_dot(auth)} {year_of(m)}. \\u201c{title}.\\u201d *{first(m, 'container-title')}* {vi}{pg}.{doi}"
    return f"{end_dot(auth)} {year_of(m)}. *{title}*. {m.get('publisher', '[missing: publisher]')}.{doi}"


def ieee(m: dict, n: int) -> str:
    a = people(m)
    names = [p.get("name") or f"{initials(p.get('given', ''))} {p.get('family', '')}".strip() for p in a]
    if len(names) > 6:
        auth = names[0] + " et al."
    elif len(names) > 2:
        auth = ", ".join(names[:-1]) + ", and " + names[-1]
    else:
        auth = " and ".join(names) or "[missing: author]"
    title = first(m, "title") or "[missing: title]"
    doi = f", doi: {m['DOI']}." if m.get("DOI") else "."
    if m.get("type") == "journal-article":
        bits = [f"*{first(m, 'short-container-title') or first(m, 'container-title')}*"]
        if m.get("volume"):
            bits.append(f"vol. {m['volume']}")
        if m.get("issue"):
            bits.append(f"no. {m['issue']}")
        if pages(m):
            bits.append(f"pp. {pages(m)}" if "\\u2013" in pages(m) else f"Art. no. {pages(m)}")
        bits.append(year_of(m))
        return f"[{n}] {auth}, \\u201c{title},\\u201d {', '.join(bits)}{doi}"
    return f"[{n}] {auth}, *{title}*. {m.get('publisher', '[missing: publisher]')}, {year_of(m)}{doi}"


def bibtex(m: dict) -> str:
    a = people(m)
    fam = re.sub(r"\\W", "", (a[0].get("family") or a[0].get("name") or "anon") if a else "anon").lower()
    key = f"{fam}{year_of(m)}"
    kind = {"journal-article": "article", "book": "book", "book-chapter": "incollection",
            "proceedings-article": "inproceedings"}.get(m.get("type"), "misc")
    fields = {
        "author": " and ".join(p.get("name") or f"{p.get('family', '')}, {p.get('given', '')}" for p in a),
        "title": "{" + (first(m, "title")) + "}",
        "journal" if kind == "article" else "booktitle": first(m, "container-title"),
        "year": year_of(m), "volume": m.get("volume", ""), "number": m.get("issue", ""),
        "pages": (m.get("page") or "").replace("-", "--"), "publisher": m.get("publisher", ""),
        "doi": m.get("DOI", ""),
    }
    body = ",\\n".join(f"  {k} = {{{v}}}" for k, v in fields.items() if v and v != "{}")
    return f"@{kind}{{{key},\\n{body}\\n}}"


def missing_report(m: dict) -> list[str]:
    need = ["author", "title", "container-title", "volume", "issue", "page"] if m.get("type") == "journal-article" else ["author", "title", "publisher"]
    miss = [k for k in need if not m.get(k) and not (k == "page" and m.get("article-number"))]
    return [f"missing in Crossref record: {', '.join(miss)}"] if miss else []


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("dois", nargs="*")
    ap.add_argument("--file")
    ap.add_argument("--json", help="offline: JSON file containing a Crossref message object (or a list of them)")
    ap.add_argument("--style", default="apa", choices=["apa", "mla", "chicago", "ieee", "bibtex", "all"])
    args = ap.parse_args()

    records = []
    if args.json:
        data = json.load(open(args.json, encoding="utf-8"))
        data = data if isinstance(data, list) else [data]
        records = [d.get("message", d) for d in data]
    dois = [clean_doi(d) for d in args.dois]
    if args.file:
        dois += [clean_doi(l) for l in open(args.file, encoding="utf-8") if l.strip()]
    for doi in dois:
        try:
            m = fetch(doi)
            m["DOI"] = doi  # keep the user's casing; Crossref lowercases DOIs
            records.append(m)
        except urllib.error.HTTPError as e:
            if e.code == 404:
                print(f"# {doi}: not registered with Crossref - check the DOI, or it may be a DataCite DOI (datasets, theses)", file=sys.stderr)
            else:
                print(f"# {doi}: Crossref returned HTTP {e.code} (429 = rate limited: wait and retry) - no reference produced", file=sys.stderr)
        except (urllib.error.URLError, TimeoutError) as e:
            print(f"# {doi}: network error ({e}) - no reference produced, do NOT guess fields", file=sys.stderr)

    styles = ["apa", "mla", "chicago", "ieee", "bibtex"] if args.style == "all" else [args.style]
    for i, m in enumerate(records, 1):
        print(f"## {m.get('DOI', '?')} ({m.get('type', '?')})")
        for st in styles:
            text = {"apa": lambda: apa(m), "mla": lambda: mla(m), "chicago": lambda: chicago(m),
                    "ieee": lambda: ieee(m, i), "bibtex": lambda: bibtex(m)}[st]()
            print(f"{st.upper()}: {text}" if st != "bibtex" else text)
        for note in missing_report(m):
            print("CHECK:", note)
        print("CHECK: title capitalization follows the registered record - apply the style's case rule by hand\\n")
    return 0 if records else 1


if __name__ == "__main__":
    sys.exit(main())
` },
    ],
  },
];

export default skills;
