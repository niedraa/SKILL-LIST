import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "novel-outline-architect",
    title: "Novel Outline Architect",
    category: "writing-books",
    tagline: "Turn a premise into a scene-by-scene novel outline with proven structure beats and word-count targets.",
    description: "Builds a complete, structurally sound novel outline from a premise: logline, character arcs, beat sheet (Save the Cat, Three-Act, Seven-Point or Hero's Journey), chapter map and scene cards with goal, conflict and outcome. Use when the user asks to outline a novel, plot a book, fix a sagging middle, plan chapters, or turn a story idea into a writable roadmap.",
    tools: ["Scrivener","Plottr","Google Docs","Python"],
    tags: ["novel","outline","plotting","story structure","beat sheet","fiction"],
    level: "beginner",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "One-sentence logline and 300-word synopsis",
      "Beat sheet with percentage and word-count targets",
      "Chapter map with POV, setting and purpose per chapter",
      "Scene cards (goal, conflict, outcome, turn) ready to draft",
      "Character arc table (lie, want, need, change)",
    ],
    examplePrompts: [
      "Outline my cozy mystery set in a Cornish bakery, about 80k words",
      "My fantasy novel's middle drags after chapter 12 — restructure it",
      "Turn this premise into a Save the Cat beat sheet and chapter plan",
    ],
    publishedAt: "2026-01-12",
    featured: true,
    body: `# Novel Outline Architect

Turn a premise into an outline a writer can draft from tomorrow morning: every chapter has a job, every scene turns, and the big structural beats land where readers of the genre expect them.

## When to use
- The user has a premise, a vague idea, or a messy draft and wants a plan.
- The middle sags, the ending feels unearned, or the user "doesn't know what happens next".
- The user wants a beat sheet, chapter list or scene cards for a specific word count.

## Inputs to gather
Ask only for what is missing, in one message:
1. Genre and subgenre (cozy mystery, epic fantasy, contemporary romance, thriller...).
2. Target length in words. If unknown, use genre defaults: romance 70–90k, thriller 80–100k, cozy mystery 65–80k, adult fantasy 100–130k, YA 60–85k, middle grade 30–55k.
3. Premise, protagonist, antagonist or opposing force, setting.
4. POV and tense (first/close third, single/multi-POV).
5. Preferred structure framework, or "you choose".
6. Anything fixed: an ending, a twist, scenes the author already loves.

## Workflow
1. **Logline.** Write one sentence: *When [inciting incident], a [flawed protagonist] must [goal] or else [stakes], but [central obstacle].* Offer 3 variants and pick the strongest. If no logline is possible, the premise lacks a goal or stakes — fix that before outlining.
2. **Choose the framework.**
   - Romance: romance beats (meet, no way, adhesion, deepening, midpoint of intimacy, crisis/breakup at ~75%, grand gesture, HEA/HFN).
   - Mystery: crime → investigation with 3–5 suspects, clue/red-herring ledger, false solution at ~75%, reveal in the final 10%.
   - Thriller and commercial fiction: Save the Cat (15 beats).
   - Epic/quest fantasy: Hero's Journey mapped onto three acts.
   - Literary or character-driven: Seven-Point (hook, plot turn 1, pinch 1, midpoint, pinch 2, plot turn 2, resolution).
3. **Character arcs first.** For the protagonist and up to 3 major characters, fill: Lie they believe, Want (external), Need (internal), Ghost (wound), Change by the end (positive, flat or negative arc). The midpoint should expose the Lie; the climax forces a choice between Want and Need.
4. **Place beats with targets.** Run \`python scripts/beat_calculator.py --words 85000 --framework save-the-cat --chapter-words 2800\` (or compute by hand) to get beat percentages, target word positions and approximate chapter numbers. Standard anchor points: inciting incident 10–12%, end of Act 1 20–25%, midpoint 50%, all-is-lost 75%, climax 85–95%.
5. **Build the chapter map.** Default chapter length 2,000–3,500 words (thrillers shorter, 1,500–2,500). For each chapter: number, POV, setting, purpose (one verb phrase), beat it serves, and the hook line it ends on.
6. **Write scene cards.** Each scene needs: POV goal, opposition, outcome (usually "no, and..." or "yes, but..."), the value that shifts (safe→endangered, trust→suspicion), and the sequel beat (reaction, dilemma, decision). Reject any scene where the value does not change — merge or cut it.
7. **Stress-test the middle.** Apply the try/fail ladder: list the protagonist's attempts between 25% and 75% and label each *yes-but* or *no-and*; if two consecutive attempts fail for the same reason, the middle is repeating itself — change the tactic, the ally or the cost. Between 25% and 75% there must also be: rising cost of failure, at least one reversal per 10% of book, a midpoint that changes the protagonist from reactive to proactive (or reveals a game-changing truth), and subplot B (often relationship) carrying the theme.
8. **Subplot braid.** List subplots (max 3 for under 90k). Each needs its own mini-arc of setup, complication, resolution, and must intersect the A-plot at least twice.
9. **Setup/payoff ledger.** List every promise (Chekhov's gun, clue, skill, relationship) with the chapter where it is planted and paid off. Anything unpaid is cut or paid.
10. **Deliver** in the output format below; ask whether to expand any act into full scene-level detail.

## Output format
Use \`templates/outline-template.md\`. Sections in order:
1. Logline + 300-word synopsis (present tense, includes the ending).
2. Character arc table.
3. Beat sheet table: Beat | % | Target word | Chapter | What happens.
4. Chapter map table: Ch | POV | Setting | Purpose | Beat | Ending hook.
5. Scene cards for Act 1 (and all acts if requested).
6. Subplot braid and setup/payoff ledger.
7. "Weak spots" list: 3–5 risks you see with concrete fixes.

## Quality checklist
- The inciting incident happens by 12% at the latest; nothing important waits until chapter 5 to "start".
- The protagonist makes the decisive choice in the climax — no rescue, no coincidence solving the problem.
- Every chapter ends on a question, a reversal or a decision.
- Midpoint shifts the dynamic; all-is-lost costs something real (a relationship, a belief, a person, the plan).
- Theme is stated in Act 1 (often by a secondary character) and proven by the climax.
- Word-count targets sum to the target length (±5%).

## Pitfalls to avoid
- Outlining events without causality. Every scene should connect with "therefore" or "but", never "and then".
- Too many POVs. Under 90k words, keep to 1–2 POVs unless the genre demands an ensemble.
- Twist without fair-play clues: plant at least 3 clues before any reveal.
- Copying beat names into the outline without saying what actually happens.
- Forcing a framework on a literary novel; if the user resists structure, use the Seven-Point skeleton and keep the rest loose.

## Example
Premise: "A disgraced pastry chef inherits a Cornish bakery where the previous owner was poisoned."
Logline: *When she inherits a seaside bakery from the aunt she never met, a burned-out London pastry chef must find out who poisoned the aunt's prize-winning saffron buns before the village decides she did it — and before the killer bakes again.* Beats: body discovered 8%, chef becomes prime suspect 22%, false lead collapses at midpoint 50% when the second victim appears, chef arrested 75%, recipe-book cipher cracked and confrontation at the harvest fair 90%.
`,
    files: [
      {
        path: "scripts/beat_calculator.py",
        content: `#!/usr/bin/env python3
"""Compute beat positions, word targets and chapter numbers for a novel outline.

Usage:
    python beat_calculator.py --words 85000 --framework save-the-cat --chapter-words 2800
    python beat_calculator.py --words 70000 --framework romance --csv beats.csv
"""
import argparse
import csv
import math
import sys

FRAMEWORKS = {
    "save-the-cat": [
        ("Opening Image", 0), ("Theme Stated", 5), ("Set-Up", 1), ("Catalyst", 10),
        ("Debate", 12), ("Break into Two", 20), ("B Story", 22), ("Fun and Games", 25),
        ("Midpoint", 50), ("Bad Guys Close In", 55), ("All Is Lost", 75),
        ("Dark Night of the Soul", 78), ("Break into Three", 80), ("Finale", 85),
        ("Final Image", 99),
    ],
    "three-act": [
        ("Hook", 1), ("Inciting Incident", 10), ("Plot Point 1", 25), ("Pinch Point 1", 37),
        ("Midpoint", 50), ("Pinch Point 2", 62), ("Plot Point 2 / Crisis", 75),
        ("Climax", 90), ("Resolution", 97),
    ],
    "seven-point": [
        ("Hook", 1), ("Plot Turn 1", 20), ("Pinch 1", 35), ("Midpoint", 50),
        ("Pinch 2", 65), ("Plot Turn 2", 80), ("Resolution", 95),
    ],
    "heros-journey": [
        ("Ordinary World", 1), ("Call to Adventure", 8), ("Refusal of the Call", 12),
        ("Meeting the Mentor", 17), ("Crossing the Threshold", 25), ("Tests, Allies, Enemies", 30),
        ("Approach to the Inmost Cave", 45), ("Ordeal", 50), ("Reward", 60),
        ("The Road Back", 75), ("Resurrection", 88), ("Return with the Elixir", 97),
    ],
    "romance": [
        ("Setup / Wound", 1), ("Meet", 8), ("No Way", 15), ("Adhesion", 22),
        ("Deepening Desire", 35), ("Midpoint of Intimacy", 50), ("Inklings of Doubt", 60),
        ("Breakup / Crisis", 75), ("Dark Moment", 80), ("Grand Gesture", 90),
        ("HEA / HFN", 97),
    ],
    "mystery": [
        ("Hook / Normal Life", 1), ("Crime Discovered", 8), ("Sleuth Commits", 20),
        ("First Suspects Interviewed", 30), ("Midpoint Twist / Second Crime", 50),
        ("Pressure Mounts", 62), ("False Solution", 75), ("Key Clue Clicks", 85),
        ("Confrontation and Reveal", 92), ("Order Restored", 98),
    ],
}


def main() -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--words", type=int, required=True, help="Target manuscript length in words")
    p.add_argument("--framework", choices=sorted(FRAMEWORKS), default="save-the-cat")
    p.add_argument("--chapter-words", type=int, default=2800, help="Average chapter length")
    p.add_argument("--csv", help="Optional path to write the table as CSV")
    a = p.parse_args()
    if a.words < 1000 or a.chapter_words < 300:
        print("words must be >= 1000 and chapter-words >= 300", file=sys.stderr)
        return 1

    total_chapters = max(1, round(a.words / a.chapter_words))
    rows = []
    for name, pct in sorted(FRAMEWORKS[a.framework], key=lambda b: b[1]):
        word = round(a.words * pct / 100)
        chapter = min(total_chapters, max(1, math.ceil(word / a.chapter_words) or 1))
        rows.append({"beat": name, "percent": pct, "target_word": word, "chapter": chapter})

    print(f"Framework: {a.framework} | {a.words:,} words | ~{total_chapters} chapters of ~{a.chapter_words:,} words\\n")
    print(f"{'Beat':32} {'%':>4} {'Word':>8} {'Ch':>4}")
    print("-" * 52)
    for r in rows:
        print(f"{r['beat']:32} {r['percent']:>4} {r['target_word']:>8,} {r['chapter']:>4}")

    if a.csv:
        with open(a.csv, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=["beat", "percent", "target_word", "chapter"])
            w.writeheader()
            w.writerows(rows)
        print(f"\\nWrote {a.csv}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
`,
      },
      {
        path: "templates/outline-template.md",
        content: `# [Working Title] — Outline

**Genre:** | **Target length:** | **POV / tense:** | **Framework:**

## 1. Logline
> When ..., a ... must ... or else ..., but ...

## 2. Synopsis (300 words, present tense, includes ending)

## 3. Character arcs
| Character | Ghost (wound) | Lie | Want | Need | Arc type | End state |
|---|---|---|---|---|---|---|

## 4. Beat sheet
| Beat | % | Target word | Chapter | What happens |
|---|---|---|---|---|

## 5. Chapter map
| Ch | POV | Setting | Purpose (verb phrase) | Beat | Ending hook |
|---|---|---|---|---|---|

## 6. Scene cards
### Ch X, Scene Y
- **POV goal:**
- **Opposition:**
- **Outcome:** yes-but / no-and / no
- **Value shift:** from ... to ...
- **Sequel (reaction → dilemma → decision):**

## 7. Subplot braid
| Subplot | Setup (ch) | Complication (ch) | Intersects A-plot (ch) | Resolution (ch) |
|---|---|---|---|---|

## 8. Setup / payoff ledger
| Setup | Planted (ch) | Paid off (ch) | Status |
|---|---|---|---|

## 9. Weak spots and fixes
1.
`,
      },
    ],
  },
  {
    slug: "nonfiction-book-architect",
    title: "Non-Fiction Book Architect",
    category: "writing-books",
    tagline: "Design a non-fiction book readers finish: promise, transformation path, chapter blueprint and proof plan.",
    description: "Architects prescriptive and narrative non-fiction books: defines the reader, the promise and the transformation, then produces a table of contents, chapter blueprints (hook, teaching points, story, exercise, bridge), a proof and research plan and a positioning comparison against competing titles. Use when the user wants to plan a business book, self-help book, how-to guide, memoir-with-lessons or expertise book, or asks for a book outline, TOC or chapter structure.",
    tools: ["Google Docs","Notion","Amazon"],
    tags: ["non-fiction","book outline","self-help","business book","table of contents","authority"],
    level: "intermediate",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: [
      "Reader avatar and one-line book promise",
      "Positioning matrix against 5 comparable titles",
      "Annotated table of contents with part and chapter structure",
      "Chapter blueprints with hooks, frameworks, stories and exercises",
      "Research and proof plan with source types per claim",
    ],
    examplePrompts: [
      "I'm a fractional CFO and want to write a book for startup founders — help me structure it",
      "Turn my 12 blog posts on burnout into a coherent self-help book",
      "Design a TOC for a 45,000-word practical guide to remote team rituals",
    ],
    publishedAt: "2026-02-03",
    body: `# Non-Fiction Book Architect

Design a non-fiction book around one transformation: the reader starts at point A, finishes at point B, and each chapter is a necessary step between them. The output is a blueprint precise enough to draft from or hand to a ghostwriter.

## When to use
- The user wants to write a business, self-help, how-to, health-adjacent, parenting or expertise book.
- The user has scattered material (blog posts, talks, course modules, newsletters) to turn into a book.
- An existing outline feels like a list of topics rather than a journey.

## Inputs to gather
1. Author and credibility: what have they done, for whom, with what results?
2. Reader: who exactly, what situation, what have they already tried?
3. Desired outcome for the reader in one sentence.
4. Book type: prescriptive (how-to), narrative (idea book told through stories), or memoir-with-lessons.
5. Target length (default: prescriptive 40–60k words; idea book 55–75k; short practical guide 20–30k).
6. Business goal: authority, leads, speaking, royalties, course funnel. This changes how much "method" to give away (answer: give away the method; sell the implementation).
7. Existing material to reuse.

## Workflow
1. **Reader avatar.** Write a 120-word portrait: role, trigger moment that makes them buy, current failed approach, the vocabulary they use for the problem. Book language must use *their* words, not the author's jargon.
2. **The promise.** Draft the core promise as: *This book helps [reader] go from [painful A] to [desired B] using [named method], without [common sacrifice].* If B is not measurable or observable, tighten it.
3. **Positioning.** Ask the user for, or propose for verification, 5 comparable titles published in the last 7 years. For each: angle, structure, what reviewers praise, what 2–3 star reviews complain about. The gaps in the 3-star reviews are this book's differentiators. Do not invent sales figures or review counts; mark anything unverified as "to check on Amazon".
4. **Name the method.** Prescriptive books sell on a memorable framework: 3–7 steps, an acronym only if it is natural, or a model with a visual (2x2, ladder, cycle). Each step becomes a part or chapter.
5. **Macro structure.** Default architecture:
   - Introduction: the problem, the cost of ignoring it, why the old advice fails, author's credibility story, what the reader will get.
   - Part 1 (Why): reframe the problem — 1–3 chapters. Keep this to under 20% of the book; readers bought the how.
   - Part 2 (How): one chapter per method step — 50–65% of the book.
   - Part 3 (Sustain/Scale): obstacles, edge cases, advanced moves — 10–20%.
   - Conclusion: the transformed reader, a next step (resource, community, offer — one, not five).
6. **Chapter blueprint.** For each chapter use \`templates/chapter-blueprint.md\`: opening hook (scene, surprising fact the user can source, or provocative question), the promise of the chapter, 3–5 teaching points, one primary story (case study, client, author's own), one framework/diagram, one exercise or worksheet, a "common mistakes" box, a 3-bullet summary and a bridge sentence to the next chapter. Target 3,000–5,000 words per chapter.
7. **Proof plan.** Every substantive claim needs a source type: peer-reviewed study, official statistics, author data, client case (with permission), expert interview. Flag claims that must be fact-checked before publication. Never fabricate a study, statistic or quotation; write [SOURCE NEEDED] instead.
8. **Title and subtitle.** Generate 10 title/subtitle pairs. Title = short, memorable, curiosity or outcome. Subtitle = keyword-rich promise with the reader and result ("How Startup Founders Build a Finance Function Without Hiring a CFO").
9. **Reuse map.** If the user supplied existing material, map each piece to a chapter and list what is missing.
10. **Sanity check** against the quality checklist and present.

## Output format
\`\`\`
# [Title]: [Subtitle]
## Reader & promise
## Positioning (table: Title | Author | Year | Angle | Gaps from reviews)
## The method (name, steps, one-line description each, visual suggestion)
## Table of contents (Parts > chapters with 1-line purpose + target words)
## Chapter blueprints (one per chapter)
## Proof plan (Claim | Chapter | Source type | Status)
## Title options (10)
## Reuse map and gaps
## Next steps (3)
\`\`\`

## Quality checklist
- Each chapter title states a benefit or a provocative idea, not a topic label ("Stop Budgeting Annually" beats "Budgeting").
- A reader who reads only the TOC understands the method.
- Every chapter contains at least one story and one actionable exercise.
- Part 1 is short; the method starts before 25% of the book.
- No chapter depends on content introduced later.
- Total target words within ±10% of the goal.
- Health, legal and financial content carries a "not professional advice — consult a qualified professional" note and suggests expert review.

## Pitfalls to avoid
- Writing an "everything I know" book. If a chapter does not move the reader from A to B, it goes in a bonus resource.
- Hiding the method to upsell. Withheld books get bad reviews; generosity sells the implementation.
- Story overload in prescriptive books, or zero stories in idea books.
- Invented research. Use [SOURCE NEEDED] and let the author verify.
- Generic subtitles without the reader or the outcome.

## Example
Input: "I'm a fractional CFO for seed-to-Series-A startups. I want a 45k-word book that brings me leads."

Start of output:
> **Promise:** This book helps first-time founders go from *spreadsheet chaos and surprise cash crunches* to *a board-ready finance function they run in 2 hours a week* using **the Runway Stack**, without hiring a full-time CFO.
>
> **Method (5 steps, one chapter each):** 1. Cash truth (13-week cash forecast) → 2. Unit economics that survive diligence → 3. The one-page model → 4. Board pack in a day → 5. Fundraise math (dilution and runway scenarios).
>
> **TOC (excerpt):** Intro — "You Don't Have a Revenue Problem, You Have a Visibility Problem" (3k) · Part 1 Why — Ch1 "Your Bank Balance Is Lying to You" (4k) · Part 2 How — Ch2 "Build the 13-Week Cash Forecast Before Anything Else" (5k) ...
>
> **Positioning gap (to verify on Amazon):** 3-star reviews of the comparable titles you list typically show whether readers wanted templates or fewer theory chapters — confirm by reading 20 reviews per title before committing the angle.
>
> **Business-goal note:** give the full method in the book; the offer at the end is implementation (a done-with-you forecast setup), not the missing steps.
`,
    files: [
      {
        path: "templates/chapter-blueprint.md",
        content: `# Chapter [N]: [Benefit-driven title]

**Part:** | **Method step:** | **Target words:** | **Reader state entering:** | **Reader state leaving:**

## Hook (150–400 words)
Type: scene / sourced surprising fact / question / mini case
Draft notes:

## Chapter promise (1–2 sentences)
"By the end of this chapter you will..."

## Teaching points (3–5)
1. Point — evidence/source type — example
2.
3.

## Primary story
Who: | Situation: | Struggle: | Turning point: | Result (specific): | Lesson tied to point #:
Permission needed? Y/N

## Framework / visual
Name: | Type (2x2, steps, cycle, checklist): | Description:

## Exercise / worksheet
Instructions: | Time required: | Output the reader produces:

## Common mistakes box (3)
-

## Summary (3 bullets)
-

## Bridge to next chapter (1–2 sentences)

## Sources to verify
| Claim | Source | Status |
|---|---|---|
`,
      },
    ],
  },
  {
    slug: "kdp-metadata-keyword-optimizer",
    title: "KDP Metadata & Keyword Optimizer",
    category: "writing-books",
    tagline: "Rank and convert on Amazon: title, subtitle, 7 keyword boxes, 3 categories and an HTML description that sells.",
    description: "Optimizes Amazon KDP book metadata for discoverability and conversion: researches reader search phrases, fills the 7 backend keyword boxes without waste, picks 3 categories, drafts a keyword-aware subtitle and a formatted book description, and validates everything against KDP limits with a bundled script. Use when the user is publishing on Kindle Direct Publishing, asks for KDP keywords, categories, a book description, or wants to fix a book that does not show up in Amazon search.",
    tools: ["Amazon KDP","Amazon Search","Publisher Rocket","Python"],
    tags: ["kdp","amazon","keywords","book metadata","self-publishing","categories"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Seed list of 40–60 reader search phrases grouped by intent",
      "7 backend keyword strings packed within KDP limits",
      "3 category picks with rationale",
      "Keyword-aware title/subtitle options",
      "HTML-formatted book description validated by script",
    ],
    examplePrompts: [
      "Give me the 7 KDP keywords and categories for my keto cookbook for beginners",
      "My thriller isn't showing up in Amazon search — audit my metadata",
      "Write the KDP description HTML for my dragon fantasy novel",
    ],
    publishedAt: "2026-02-21",
    featured: true,
    body: `# KDP Metadata & Keyword Optimizer

Make the book findable for the phrases real readers type into Amazon and convincing once they land on the page. Metadata is the only marketing that works 24/7 for free; treat every character as inventory.

## When to use
- The user is about to publish (ebook, paperback or hardcover) on Kindle Direct Publishing.
- A published book gets impressions but no sales, or no impressions at all.
- The user asks for keywords, categories, a subtitle, or the description HTML.

## Inputs to gather
1. Title (and whether it is locked), current subtitle, series name.
2. Genre, subgenre, tropes (fiction) or problem/outcome (non-fiction).
3. Target marketplace (amazon.com, .co.uk, .de, .fr...) — keywords must be in that market's language.
4. 3–5 comparable bestselling titles in the niche.
5. Draft blurb or synopsis.
6. Whether they use a tool such as Publisher Rocket, Helium 10 or plain Amazon autocomplete.

## KDP constraints (check against the current KDP help pages before publishing; limits can change)
- 7 keyword boxes; each box accepts up to 50 characters.
- Title + subtitle combined must stay under 200 characters.
- Description up to 4,000 characters, limited HTML subset (bold, italic, underline, line breaks, paragraphs, headings h4–h6, ordered and unordered lists).
- Up to 3 categories chosen in KDP.
- Prohibited in metadata: other authors' names or titles, trademarked terms you do not own, "free", "bestseller", time-limited promo claims, Amazon program names (e.g. "Kindle Unlimited"), misleading or unrelated terms, quotation marks around phrases.

## Workflow
1. **Seed phrase harvest.** Brainstorm how a reader describes what they want, not how the author describes the book: tropes ("enemies to lovers", "small town romance"), problems ("anxiety workbook for teens"), formats ("large print", "for beginners"), settings, audiences, moods. Then expand each with Amazon autocomplete in the Kindle Store (type the seed + each letter a–z). Target 40–60 candidate phrases.
2. **Qualify.** For each phrase, if the user has data, note estimated search volume and competition; if not, use proxies the user can check: number of results, BSR of the top 5 results (a top-5 BSR under ~30,000 suggests real demand), and how relevant the top results are to this book. Drop phrases where the book would be irrelevant — relevance beats volume because Amazon ranks on conversion.
3. **Do not repeat.** Words already in the title, subtitle or series name are indexed; do not spend keyword characters on them. Amazon indexes words, so avoid repeating the same word across boxes unless phrase order matters for a high-intent phrase.
4. **Pack the 7 boxes.** Each box: a coherent theme cluster up to 50 characters, separated by spaces, no commas needed. Lead with the highest-intent phrase. Example box: \`cozy witch mystery magical bakery amateur sleuth\`.
5. **Categories.** Pick 3: one broad-but-accurate, two narrower where the book can rank. Inspect the #1 and #20 BSR in each candidate category; aim for categories where a #20 rank needs a BSR the user can realistically reach. Note that some categories require keywords or are browse-only; the user should verify in KDP's category picker.
6. **Subtitle.** Non-fiction: promise + reader + key phrase ("A Beginner's Keto Cookbook with 100 Five-Ingredient Recipes"). Fiction: series and genre signal ("A Small-Town Enemies-to-Lovers Romance"). Never stuff; it must read naturally on the cover.
7. **Description.** Structure: bold hook line (1 sentence), 2–3 short paragraphs (fiction: protagonist, stakes, central question; non-fiction: problem, method, outcomes), bullet list of benefits or tropes, social proof only if real, a call to action. Use \`templates/description.html\` as the skeleton. Front-load the first 2 lines — only ~150–200 characters show above "Read more".
8. **Validate.** Save metadata as JSON (see script docstring) and run \`python scripts/kdp_metadata_check.py metadata.json\`. Fix every ERROR and review WARNINGs.
9. **Measure.** Advise: change one element at a time, wait 2–4 weeks, compare impressions and conversion in Amazon Ads search-term reports if available.

## Output format
\`\`\`
## Seed phrases (table: Phrase | Intent | Relevance 1-5 | Signal checked)
## Backend keywords
Box 1: ... (NN chars)
...
Box 7: ...
## Categories
1. Path — why — competitiveness note
## Title & subtitle options (3), character counts
## Description (HTML, ready to paste)
## Validation report (script output)
## Test plan
\`\`\`

## Quality checklist
- No box exceeds 50 characters; no prohibited term; no author or competitor names.
- No words duplicated from title/subtitle.
- The description's first sentence works as a standalone hook.
- All 3 categories are honestly relevant (miscategorization can get the book pulled).
- Language and spelling match the marketplace (UK "colour" for .co.uk).

## Pitfalls to avoid
- Single words like "romance" or "book" — too broad, wasted characters.
- Filling boxes with comma-separated synonyms the title already covers.
- Copying a competitor's description structure word for word.
- Claiming "bestselling" without the status — Amazon may remove it and readers notice.
- Picking ghost-town categories that rank the book but nobody browses.

## Example
Input: "Keto cookbook for beginners, title *Easy Keto*, subtitle undecided, amazon.com."

Start of output:
- Subtitle option: *A Keto Cookbook for Beginners with 100 Five-Ingredient Recipes and a 28-Day Meal Plan* (title + subtitle 93/200 chars). "Keto", "cookbook", "beginners" are now indexed — do not repeat them in the boxes.
- Box 1 (48 chars): \`low carb diet recipes weight loss for women over 50\` — audience + outcome cluster.
- Box 2 (45 chars): \`ketogenic meal prep quick dinners family meals\`
- Box 3 (41 chars): \`sugar free desserts fat bombs air fryer\`
- Validation: \`python scripts/kdp_metadata_check.py metadata.json\` → \`WARNING box 1: words already indexed via title/subtitle/series: ['keto']\` if a seed slipped in; fix, re-run until PASS.
- Category note: confirm in the KDP picker that the 3 picks are browseable for paperback as well as ebook; they can differ per format.
`,
    files: [
      {
        path: "scripts/kdp_metadata_check.py",
        content: `#!/usr/bin/env python3
"""Validate Amazon KDP metadata against common limits and rules.

Input JSON example:
{
  "title": "The Saffron Bun Murders",
  "subtitle": "A Cornish Cozy Mystery",
  "series": "Harbour Bakery Mysteries",
  "keywords": ["cozy mystery bakery amateur sleuth", "..."],
  "categories": ["Fiction > Mystery > Cozy > Culinary"],
  "description_html": "<b>A hook.</b><p>Body...</p>"
}

Usage: python kdp_metadata_check.py metadata.json
Limits reflect KDP help pages at time of writing; re-check them in KDP before publishing.
"""
import json
import re
import sys
from html.parser import HTMLParser

MAX_KEYWORD_CHARS = 50
MAX_KEYWORDS = 7
MAX_TITLE_SUBTITLE = 200
MAX_DESCRIPTION = 4000
MAX_CATEGORIES = 3
ALLOWED_TAGS = {"b", "strong", "i", "em", "u", "br", "p", "h4", "h5", "h6", "ul", "ol", "li"}
BANNED = ["free", "bestseller", "best seller", "best-selling", "bestselling", "kindle unlimited",
          "on sale", "discount", "new release", "#1", "amazon"]
STOPWORDS = {"a", "an", "the", "and", "or", "of", "for", "to", "in", "on", "with", "by", "book"}


class TagCollector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = set()
        self.text = []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag)

    def handle_endtag(self, tag):
        self.tags.add(tag)

    def handle_data(self, data):
        self.text.append(data)


def words(s: str) -> set:
    return {w for w in re.findall(r"[a-z0-9']+", s.lower()) if w not in STOPWORDS}


def main(path: str) -> int:
    with open(path, encoding="utf-8") as fh:
        m = json.load(fh)
    errors, warnings = [], []

    title, subtitle = m.get("title", ""), m.get("subtitle", "")
    combined = len(title) + len(subtitle)
    if not title:
        errors.append("title is required")
    if combined >= MAX_TITLE_SUBTITLE:
        errors.append(f"title + subtitle = {combined} chars (must be < {MAX_TITLE_SUBTITLE})")

    kws = m.get("keywords", [])
    if len(kws) > MAX_KEYWORDS:
        errors.append(f"{len(kws)} keyword boxes (max {MAX_KEYWORDS})")
    if len(kws) < MAX_KEYWORDS:
        warnings.append(f"only {len(kws)} of {MAX_KEYWORDS} keyword boxes used")
    indexed = words(title) | words(subtitle) | words(m.get("series", ""))
    seen = {}
    for i, kw in enumerate(kws, 1):
        if len(kw) > MAX_KEYWORD_CHARS:
            errors.append(f"box {i}: {len(kw)} chars (max {MAX_KEYWORD_CHARS}): {kw!r}")
        elif len(kw) < 25:
            warnings.append(f"box {i}: only {len(kw)} chars used — room for another phrase")
        if '"' in kw or "," in kw:
            warnings.append(f"box {i}: quotes/commas are unnecessary")
        low = kw.lower()
        for b in BANNED:
            if re.search(r"(^|\\W)" + re.escape(b) + r"($|\\W)", low):
                errors.append(f"box {i}: contains restricted term {b!r}")
        dup_title = words(kw) & indexed
        if dup_title:
            warnings.append(f"box {i}: words already indexed via title/subtitle/series: {sorted(dup_title)}")
        for w in words(kw):
            seen.setdefault(w, []).append(i)
    repeated = {w: b for w, b in seen.items() if len(set(b)) > 1}
    if repeated:
        warnings.append("words repeated across boxes: " + ", ".join(f"{w} {sorted(set(b))}" for w, b in sorted(repeated.items())))

    cats = m.get("categories", [])
    if len(cats) > MAX_CATEGORIES:
        errors.append(f"{len(cats)} categories (max {MAX_CATEGORIES})")
    if len(cats) < MAX_CATEGORIES:
        warnings.append(f"only {len(cats)} of {MAX_CATEGORIES} categories chosen")

    desc = m.get("description_html", "")
    if len(desc) > MAX_DESCRIPTION:
        errors.append(f"description {len(desc)} chars (max {MAX_DESCRIPTION}, HTML counts)")
    tc = TagCollector()
    tc.feed(desc)
    bad = tc.tags - ALLOWED_TAGS
    if bad:
        errors.append(f"description uses unsupported tags: {sorted(bad)}")
    plain = re.sub(r"\\s+", " ", "".join(tc.text)).strip()
    if plain and len(plain.split(".")[0]) > 200:
        warnings.append("first sentence > 200 chars — hook may be cut by 'Read more'")
    for b in ("bestseller", "free", "kindle unlimited"):
        if b in plain.lower():
            warnings.append(f"description mentions {b!r} — verify it is true and allowed")

    for e in errors:
        print(f"ERROR   {e}")
    for w in warnings:
        print(f"WARNING {w}")
    print(f"\\nTitle+subtitle: {combined}/{MAX_TITLE_SUBTITLE}  Keywords: {len(kws)}/{MAX_KEYWORDS}  "
          f"Categories: {len(cats)}/{MAX_CATEGORIES}  Description: {len(desc)}/{MAX_DESCRIPTION}")
    print("PASS" if not errors else f"FAIL ({len(errors)} error(s))")
    return 1 if errors else 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(2)
    sys.exit(main(sys.argv[1]))
`,
      },
      {
        path: "templates/description.html",
        content: `<h4>[One-line hook: the irresistible question or promise]</h4>
<p><b>[Protagonist or reader] + [situation]</b> — [2–3 sentences of stakes or problem].</p>
<p>[Escalation / the method: what changes, what is at risk, what the reader will be able to do].</p>
<p>Inside you will find:</p>
<ul>
<li>[Trope or benefit 1]</li>
<li>[Trope or benefit 2]</li>
<li>[Trope or benefit 3]</li>
</ul>
<p><i>[Real review quote or comp line, only if genuine: "Perfect for fans of ..."]</i></p>
<p><b>[Call to action: Scroll up and grab your copy / Start book one of the series today.]</b></p>
`,
      },
    ],
  },
  {
    slug: "developmental-editor-manuscript",
    title: "Developmental Editor for Manuscripts",
    category: "writing-books",
    tagline: "Get a professional-grade editorial letter on structure, character, pacing and stakes — before you pay for a human edit.",
    description: "Performs a developmental (structural) edit of a full manuscript or partial draft: reverse-outlines it, diagnoses structure, pacing, character arcs, stakes, POV and theme, then writes an editorial letter with prioritized revision tasks and margin-style notes. Use when the user asks for a developmental edit, manuscript critique, beta-read, editorial letter, or wants to know why a draft is not working before line editing.",
    tools: ["Microsoft Word","Google Docs","Scrivener","Python"],
    tags: ["editing","developmental edit","manuscript critique","revision","fiction","editorial letter"],
    level: "advanced",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: [
      "Reverse outline of the manuscript (chapter by chapter)",
      "Editorial letter ranked by impact",
      "Pacing map: chapter lengths, structural anchors and dialogue share (script) plus tension scores",
      "Character arc and stakes diagnosis",
      "Revision plan in priority order with effort estimates",
    ],
    examplePrompts: [
      "Here's my 92k-word fantasy manuscript — give me a developmental edit",
      "Beta-read my first 5 chapters and tell me what's structurally wrong",
      "Write an editorial letter for this memoir draft",
    ],
    publishedAt: "2026-03-09",
    body: `# Developmental Editor for Manuscripts

Act as a seasoned developmental editor: diagnose the big picture (structure, character, stakes, pacing, POV, theme) and prescribe revisions in priority order. Do not line edit; a developmental edit that fixes commas while the second act collapses is malpractice.

## When to use
- A complete or substantial draft exists and the user wants to know what to revise.
- The user asks for a manuscript critique, beta-read, editorial letter or "honest feedback".
- Before line editing, copyediting or querying agents.

## Inputs to gather
1. The manuscript (full or chapters) — if longer than the context window, process in batches of chapters and keep a running reverse outline.
2. Genre, target audience (adult, YA, MG), comparable titles.
3. Author's intent: what the book is about in one sentence, the intended ending feeling.
4. Goal: querying agents, self-publishing, contest, personal.
5. Specific worries the author already has.
6. Desired tone of feedback (direct vs. gentle). Default: direct, specific, kind.

## Workflow
1. **Read for experience first.** On the first pass, note only reader reactions with chapter references: where you were hooked, confused, bored, moved, or stopped believing. These are the most valuable data points; do not explain them away.
2. **Reverse outline.** If the manuscript is available as a file, run \`python scripts/manuscript_map.py manuscript.txt --csv reverse_outline.csv\` first: it detects chapters, computes words, start/end % of the book, dialogue share and sentence length per chapter, names the chapter where each structural anchor (10/25/50/75/90%) falls, and flags 3+ consecutive low-dialogue chapters (a common sign of summary replacing scenes). The numbers tell you where to look; the read tells you what is wrong. Then, for each chapter, record: POV, word count (approximate), what happens (2 lines), scene goal, what changes, open questions raised, tension score 1–5. Use \`templates/editorial-letter.md\` section "Reverse outline".
3. **Structural diagnosis.** Use the anchor chapters from the map — check what actually happens there, not where the author thinks it happens. Check positions against genre expectations: inciting incident by ~10–12%, commitment to the main conflict by ~25%, a midpoint shift around 50%, a crisis around 75%, a climax driven by the protagonist's choice. Flag drift beyond ±7 percentage points only if it harms the read.
4. **Character.** For each major character: want, need, flaw, arc movement chapter by chapter. Flags: passive protagonist (things happen *to* them for 3+ consecutive chapters), unmotivated decisions, antagonist with no logic of their own, secondary characters who only serve the plot.
5. **Stakes and tension.** Are stakes personal (what the protagonist loses), clear (the reader can state them), and escalating? Plot the tension scores; flat runs of 3+ chapters at 1–2 are pacing problems. Check for "sag" between 35% and 65%.
6. **POV and voice consistency.** Head-hopping, POV characters who know things they cannot know, tense slips, voice that changes register without reason.
7. **World/setting and logic.** Rules established then broken, timeline contradictions, geography errors. Keep a continuity list.
8. **Theme.** Does the climax answer the thematic question raised in Act 1? If the author cannot state the theme, propose one from the text's evidence.
9. **Opening and ending.** First 5 pages: is there a character in a situation with a question? Last chapter: is the main question answered and the emotional promise kept?
10. **Prioritize.** Rank issues by impact on reader experience × breadth (how many chapters affected). Tier 1 = must fix before anything else (typically 2–4 items). Tier 2 = important. Tier 3 = polish later. Give each an effort estimate (small: under a day; medium: a week; large: restructure).
11. **Write the editorial letter.** Start with genuine strengths (specific, with chapter references — they tell the author what to protect during revision). Then Tier 1 issues, each with: what the problem is, evidence (chapter/scene), why it matters to the reader, 2–3 concrete solution options. End with a revision plan in order.

## Output format
Follow \`templates/editorial-letter.md\`:
1. Summary paragraph: the book's promise and the gap between promise and current draft.
2. Strengths (3–6, specific).
3. Tier 1 issues with evidence and options.
4. Tier 2 and Tier 3 issues (concise).
5. Reverse outline table + tension graph (text sparkline, e.g. \`Ch1 ▃ Ch2 ▅ ...\`).
6. Character arc table.
7. Continuity list.
8. Revision plan (ordered steps, effort estimates).

## Quality checklist
- Every criticism cites a chapter or scene.
- Every Tier 1 issue offers at least 2 solution paths; the author chooses.
- Feedback is about the book, never the author ("the reader loses track of..." not "you failed to...").
- Strengths are specific enough to be actionable.
- No line-level nitpicks unless a pattern affects structure (e.g. a narrative voice that keeps breaking).
- Respect genre conventions; do not push a romance toward literary ambiguity or vice versa.

## Pitfalls to avoid
- Rewriting the author's book into the one you would write. Serve their intent.
- Vague notes ("pacing feels off"). Name the chapters and the cause.
- Burying the lead: if the protagonist has no goal for 40% of the book, say so first.
- Twenty Tier 1 items. If everything is urgent, nothing is.
- Pretending a partial read is a full edit — state exactly which chapters were reviewed.

## Example
Input: a 92k-word fantasy manuscript, querying agents, author worried "the middle is slow".

\`manuscript_map.py\` shows chapters 14–19 (38–55%) all low-dialogue and the 25% anchor landing in chapter 9, where the protagonist is still deciding whether to leave the village.

Start of the editorial letter:
> **The book in one paragraph.** A heist fantasy with a genuinely fresh magic system (memory as currency) and a narrator whose voice carries the first act. The draft promises a heist; the heist plan does not start until 41%.
>
> **Tier 1 — Issue 1: Late commitment.** *Evidence:* the 25% mark falls in Ch 9, where Ilsa is still at home; she agrees to the job in Ch 13 (36%). *Why it matters:* readers in this genre expect the crew assembled and the target named by roughly a quarter of the book; agents often stop reading partials at this point. *Options:* A) merge Ch 4–8 into two chapters and move the offer to Ch 6; B) open with the failed first heist (currently backstory in Ch 11) as a prologue-free Ch 1; C) keep the slow build but make Ch 5–9 a test she fails, so the delay costs something. *Effort:* medium.
`,
    files: [
      {
        path: "scripts/manuscript_map.py",
        content: `#!/usr/bin/env python3
"""Manuscript map for developmental editing: chapter stats, structural positions, pacing proxies.

Usage:
    python manuscript_map.py manuscript.txt [--csv reverse_outline.csv] [--heading-regex REGEX]

Input: plain text or Markdown (export from Word/Scrivener/Google Docs as .txt or .md).
Chapters are detected from lines like "Chapter 7", "CHAPTER SEVEN", "# Chapter 7: Title", "7." or
"Prologue"/"Epilogue". Override with --heading-regex (matched against each stripped line).

Reports per chapter: words, cumulative % of the book, dialogue share, mean sentence length,
share of sentences ending in "?" — and which chapter each structural anchor (10%, 25%, 50%, 75%, 90%)
falls in. Numbers are pacing PROXIES to guide the read, never a verdict on their own.
Standard library only.
"""
import argparse
import csv
import re
import statistics
import sys

NUM_WORDS = r"(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty)([- ]\\w+)?"
DEFAULT_HEADING = (r"^(#{1,3}\\s*)?((chapter|chap\\.?|part)\\s+(\\d+|[ivxlcdm]+|" + NUM_WORDS + r")\\b.*"
                   r"|prologue\\b.*|epilogue\\b.*|interlude\\b.*|\\d{1,3}\\.?)$")
ANCHORS = [(10, "Inciting incident zone (10-12%)"), (25, "End of Act 1 / commitment (~25%)"),
           (50, "Midpoint (~50%)"), (75, "Crisis / all is lost (~75%)"), (90, "Climax zone (85-95%)")]
DIALOGUE = re.compile(r"[\\"“«]([^\\"”»]{1,600})[\\"”»]")


def split_chapters(text, heading_re):
    chapters, title, buf = [], "Front matter", []
    for line in text.splitlines():
        s = line.strip()
        if s and len(s) < 80 and heading_re.match(s):
            if any(x.strip() for x in buf):
                chapters.append((title, "\\n".join(buf)))
            title, buf = s.lstrip("# ").strip(), []
        else:
            buf.append(line)
    if any(x.strip() for x in buf):
        chapters.append((title, "\\n".join(buf)))
    return chapters


def stats(body):
    words = re.findall(r"[A-Za-z0-9’'-]+", body)
    n = len(words)
    dlg = sum(len(re.findall(r"[A-Za-z0-9’'-]+", m.group(1))) for m in DIALOGUE.finditer(body))
    sents = [s for s in re.split(r"(?<=[.!?…])[\\"”’)]?\\s+", re.sub(r"\\s+", " ", body)) if s.strip()]
    lens = [len(s.split()) for s in sents] or [0]
    q = sum(s.rstrip("\\"”’) ").endswith("?") for s in sents)
    return {"words": n, "dialogue_pct": round(dlg / n * 100, 1) if n else 0.0,
            "mean_sentence": round(statistics.mean(lens), 1), "questions_pct": round(q / max(1, len(sents)) * 100, 1)}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--csv", help="Write a reverse-outline skeleton CSV with the stats pre-filled")
    ap.add_argument("--heading-regex", help="Custom chapter heading regex (case-insensitive)")
    a = ap.parse_args()
    text = open(a.path, encoding="utf-8").read()
    heading_re = re.compile(a.heading_regex or DEFAULT_HEADING, re.I)
    chapters = split_chapters(text, heading_re)
    if len(chapters) < 2:
        print("Found fewer than 2 chapters. Check headings or pass --heading-regex.", file=sys.stderr)
        return 1

    rows, cum = [], 0
    total = sum(stats(b)["words"] for _, b in chapters)
    for i, (title, body) in enumerate(chapters, 1):
        st = stats(body)
        start_pct = cum / total * 100
        cum += st["words"]
        rows.append({"n": i, "chapter": title[:40], **st, "start_pct": round(start_pct, 1), "end_pct": round(cum / total * 100, 1)})

    med = statistics.median(r["words"] for r in rows)
    dl_med = statistics.median(r["dialogue_pct"] for r in rows)
    print(f"Total words: {total:,} | Chapters: {len(rows)} | Median chapter: {med:,.0f} words\\n")
    print(f"{'#':>3} {'Chapter':40} {'Words':>7} {'Start%':>7} {'End%':>6} {'Dlg%':>5} {'Sent':>5} {'?%':>5}  Flags")
    for r in rows:
        flags = []
        if r["words"] > 1.6 * med:
            flags.append("LONG (split or trim?)")
        if r["words"] < 0.4 * med:
            flags.append("SHORT")
        if r["dialogue_pct"] < max(5.0, dl_med / 3):
            flags.append("little dialogue (summary/exposition?)")
        print(f"{r['n']:>3} {r['chapter']:40} {r['words']:>7,} {r['start_pct']:>7} {r['end_pct']:>6} "
              f"{r['dialogue_pct']:>5.1f} {r['mean_sentence']:>5.1f} {r['questions_pct']:>5.1f}  {'; '.join(flags)}")

    print("\\nStructural anchors — check what actually happens in these chapters:")
    for pct, label in ANCHORS:
        hit = next(r for r in rows if r["end_pct"] >= pct)
        print(f"  {pct:>3}% -> ch {hit['n']} ({hit['chapter']}): {label}")

    runs, run = [], []
    for r in rows:
        if r["dialogue_pct"] < max(5.0, dl_med / 3):
            run.append(r["n"])
        else:
            if len(run) >= 3:
                runs.append(run)
            run = []
    if len(run) >= 3:
        runs.append(run)
    for rr in runs:
        names = [r["chapter"] for r in rows if r["n"] in rr]
        print(f"\\nPossible sag: {names[0]} to {names[-1]} ({len(rr)} chapters in a row) are low-dialogue — check for summary instead of scenes.")

    if a.csv:
        with open(a.csv, "w", newline="", encoding="utf-8") as fh:
            fields = ["n", "chapter", "words", "start_pct", "end_pct", "dialogue_pct", "mean_sentence", "questions_pct",
                      "pov", "what_happens", "scene_goal", "what_changes", "tension_1_5"]
            w = csv.DictWriter(fh, fieldnames=fields)
            w.writeheader()
            for r in rows:
                w.writerow({**{k: r[k] for k in fields if k in r}, "pov": "", "what_happens": "", "scene_goal": "",
                            "what_changes": "", "tension_1_5": ""})
        print(f"\\nWrote reverse-outline skeleton: {a.csv}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
`,
      },
      {
        path: "templates/editorial-letter.md",
        content: `# Editorial Letter — [Title]

**Author:** | **Genre / audience:** | **Word count:** | **Chapters reviewed:** | **Date:**

## 1. The book in one paragraph
What this book promises readers, and where the current draft delivers or falls short of that promise.

## 2. What is working (protect these during revision)
1. [Strength] — evidence: Ch __
2.
3.

## 3. Tier 1 — fix first
### Issue 1: [name]
- **What:**
- **Evidence:** Ch __, scene __
- **Why it matters to the reader:**
- **Options:** A) ... B) ... C) ...
- **Effort:** small / medium / large

## 4. Tier 2 — important
- [Issue] — evidence — suggestion

## 5. Tier 3 — polish later
-

## 6. Reverse outline
| Ch | POV | ~Words | What happens | Scene goal | What changes | Tension 1–5 |
|---|---|---|---|---|---|---|

Tension graph: Ch1 ▁ Ch2 ▃ ...

## 7. Character arcs
| Character | Want | Need | Flaw | Arc movement (ch refs) | Issue |
|---|---|---|---|---|---|

## 8. Continuity list
| Item | Ch first | Ch conflicting | Note |
|---|---|---|---|

## 9. Revision plan
1. [Step] — effort — affects chapters
2.
`,
      },
    ],
  },
  {
    slug: "line-editor-prose-polish",
    title: "Line Editor & Prose Polisher",
    category: "writing-books",
    tagline: "Tighten every sentence: rhythm, clarity, filter words and repetition fixed while your voice stays yours.",
    description: "Line-edits prose for clarity, rhythm, concision and voice consistency, with a bundled prose analyzer that flags filter words, weak adverbs, passive constructions, repeated words, sentence-length monotony and dialogue tag clutter. Returns tracked-change style edits with reasons. Use when the user asks to line edit, polish, tighten, improve the prose or flow of a chapter, or wants a style pass after structural revisions.",
    tools: ["Microsoft Word","Google Docs","ProWritingAid","Python"],
    tags: ["line editing","prose","style","editing","writing craft","revision"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Prose diagnostics report (repetition, filter words, sentence variety)",
      "Tracked-change style edits with one-line rationale each",
      "Personal style sheet of recurring habits to watch",
      "Clean revised passage preserving author voice",
    ],
    examplePrompts: [
      "Line edit chapter 3 of my thriller — keep my voice, cut the flab",
      "Run a prose analysis on this 4,000-word chapter and fix the worst issues",
      "Why does my writing feel flat? Polish these two pages",
    ],
    publishedAt: "2026-04-02",
    body: `# Line Editor & Prose Polisher

Edit at the sentence level so the prose reads effortlessly while sounding more like the author, not less. A good line edit is invisible: the reader stops noticing the words and sees the story.

## When to use
- Structural revisions are done and the user wants the prose tightened.
- The user says the writing feels flat, wordy, repetitive or clunky.
- The user asks for a line edit, style pass, or "make this flow better".

If the draft still has structural problems (missing goal, broken timeline), say so in one paragraph and recommend a developmental pass first; then line edit anyway if asked.

## Inputs to gather
1. The text (ideally 1 chapter or up to ~5,000 words per pass).
2. Genre and audience (YA voice differs from literary adult).
3. Edit depth: light (keep 90%+ of sentences), medium (default), heavy.
4. House style: US/UK spelling, serial comma, dialogue punctuation conventions, tense.
5. A paragraph the author considers "most me" — this is the voice benchmark.

## Workflow
1. **Diagnose with data.** If files can be run, save the text and execute \`python scripts/prose_analyzer.py chapter.txt\`. It reports sentence-length distribution, words repeated within close range, filter words, -ly adverbs, passive-voice candidates, dialogue tags, and weak intensifiers. Use the numbers to choose targets, not as rules.
2. **Identify the author's voice.** From the benchmark paragraph note: average sentence length, preferred rhythms (fragments? long cumulative sentences?), diction level, signature imagery. Preserve these. Write a 3-line voice note before editing.
3. **Edit in passes, in this order:**
   1. *Clarity:* ambiguous pronouns, unclear antecedents, actions out of chronological order ("She sat down after crossing the room" → "She crossed the room and sat").
   2. *Concision:* cut redundancies ("nodded her head", "shrugged his shoulders", "stood up", "in order to"), throat-clearing openings, stacked modifiers. Target 5–15% reduction for medium edits; never cut voice to hit a number.
   3. *Filter words:* in close POV remove "she saw/heard/felt/noticed/realized/wondered" when the perception can be shown directly ("She heard the door slam" → "The door slammed").
   4. *Verb strength:* replace verb + adverb pairs with a precise verb where it sharpens ("walked slowly" → "trudged/ambled", depending on mood). Keep adverbs that carry meaning.
   5. *Rhythm:* vary sentence length; break up 3+ consecutive sentences of similar length or the same opening word/structure (She... She... She...). Put the most important word at the end of the sentence.
   6. *Repetition:* same non-function word within ~50 words, echoing sentence openers, recurring pet phrases across the chapter (a character "smirking" 9 times).
   7. *Dialogue:* "said" is invisible — prefer it over fancy tags; replace tags with action beats where they add characterization; cut tags where speaker is obvious in two-person exchanges; fix punctuation.
   8. *Consistency:* tense, spelling variant, capitalization, number style, italics for thoughts.
4. **Show edits transparently.** For each changed sentence give: original → revised → reason (≤12 words). Group trivial edits ("12 instances of 'that' removed").
5. **Deliver the clean version** of the full passage.
6. **Build a style sheet** of the author's recurring habits (top 5) with a one-line fix pattern each, so they can self-edit future chapters.

## Output format
\`\`\`
## Voice note (3 lines)
## Diagnostics (key numbers + what they mean)
## Edits
| # | Original | Revised | Why |
## Clean revised text
## Your style sheet (top 5 habits + fix pattern)
\`\`\`

## Quality checklist
- Reading the revision aloud, nothing sounds like a different writer.
- Meaning is never changed; uncertain interpretations are flagged as queries ("AQ: did you mean...?"), not silently rewritten.
- No sentence got longer without a reason.
- Character voices in dialogue keep their dialect and quirks.
- Deliberate fragments and stylistic repetition (anaphora, motifs) are preserved.

## Pitfalls to avoid
- Applying rules mechanically: passive voice is right when the actor is unknown or unimportant; adverbs are fine in moderation.
- Homogenizing everything into short punchy sentences.
- Over-editing dialogue into grammatical correctness — people do not speak in complete sentences.
- Replacing simple words with thesaurus words.
- Silently fixing what could be intentional; query it instead.

## Example
Input: 2 pages of a thriller chapter, medium edit, UK spelling. Analyzer output: 5 sentences in a row open with "She", 6 filter words, "nodded her head", mean sentence 9 words (benchmark paragraph: 11, with frequent fragments).

Start of output:
> **Voice note:** short declaratives broken by one long cumulative sentence per paragraph; concrete nouns; dry humour in dialogue. Keep the fragments.
>
> | # | Original | Revised | Why |
> |---|---|---|---|
> | 1 | She heard the door slam downstairs. | Downstairs, the door slammed. | Filter word; deep POV |
> | 2 | She nodded her head and stood up. | She stood. | Redundancy; nod adds nothing here |
> | 3 | She walked slowly to the window. She looked out. She saw the car. | She drifted to the window. The car was back. | Three "She" openers; verb + adverb → precise verb |
> | 4 | "You're late," he smirked. | "You're late." He didn't look up. | You can't smirk words; action beat shows attitude |
>
> *Grouped:* 7 × "that" removed; "realise" kept (UK).
`,
    files: [
      {
        path: "scripts/prose_analyzer.py",
        content: `#!/usr/bin/env python3
"""Prose diagnostics for line editing. Standard library only.

Usage: python prose_analyzer.py chapter.txt [--window 50] [--top 15]
Reports sentence-length stats, close repetitions, filter words, -ly adverbs,
passive-voice candidates, dialogue tags, intensifiers and repeated sentence openers.
"""
import argparse
import re
import statistics
from collections import Counter

FILTER = {"saw", "see", "sees", "seeing", "heard", "hear", "hears", "felt", "feel", "feels",
          "noticed", "notice", "realized", "realised", "realize", "wondered", "wonder",
          "thought", "watched", "looked", "seemed", "decided", "knew"}
INTENSIFIERS = {"very", "really", "just", "quite", "rather", "so", "totally", "completely",
                "extremely", "actually", "basically", "literally", "suddenly", "somehow"}
TAGS = {"said", "asked", "replied", "whispered", "shouted", "muttered", "snapped", "hissed",
        "growled", "exclaimed", "breathed", "laughed", "sighed", "smirked", "retorted"}
FUNCTION = set("""a an the and or but if of to in on at by for with from as is was were be been
being are am it its he she they them his her their him i me my we us our you your that this these
those there then than so not no yes do did does had has have up out into over under about what
which who whom whose when where why how all any some one two very just said""".split())
NOT_ADVERBS = {"only", "family", "early", "likely", "lonely", "lovely", "friendly", "holy",
               "ugly", "fly", "reply", "supply", "belly", "jelly", "silly", "rely", "italy",
               "july", "apply", "ally", "bully", "daily", "hourly", "weekly", "monthly", "elderly"}
PASSIVE = re.compile(r"\\b(am|is|are|was|were|be|been|being)\\s+(\\w+ly\\s+)?(\\w+ed|\\w+en|made|done|seen|known|built|left|taken|held|told|kept|found|caught|brought|thrown|shot|hit|put|set)\\b", re.I)


def sentences(text: str):
    text = re.sub(r"\\s+", " ", text)
    parts = re.split(r"(?<=[.!?…])[\\"”’)]?\\s+(?=[\\"“‘(]?[A-Z])", text)
    return [p.strip() for p in parts if len(p.strip().split()) > 0]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--window", type=int, default=50, help="Words window for close repetition")
    ap.add_argument("--top", type=int, default=15)
    a = ap.parse_args()
    text = open(a.path, encoding="utf-8").read()
    tokens = re.findall(r"[A-Za-z’']+", text)
    lower = [t.lower().replace("’", "'") for t in tokens]
    sents = sentences(text)
    lengths = [len(s.split()) for s in sents]

    print(f"Words: {len(tokens):,}   Sentences: {len(sents):,}")
    if lengths:
        print(f"Sentence length: mean {statistics.mean(lengths):.1f}, median {statistics.median(lengths)}, "
              f"stdev {statistics.pstdev(lengths):.1f}, min {min(lengths)}, max {max(lengths)}")
        buckets = Counter(min(l // 5, 8) for l in lengths)
        for b in range(9):
            label = f"{b*5}-{b*5+4}" if b < 8 else "40+"
            print(f"  {label:>6} | {'#' * buckets.get(b, 0)}")
        runs, run = 0, 1
        for x, y in zip(lengths, lengths[1:]):
            run = run + 1 if abs(x - y) <= 3 else 1
            if run == 4:
                runs += 1
        print(f"Monotone runs (4+ consecutive sentences within ±3 words): {runs}")

    close = Counter()
    last_pos = {}
    for i, w in enumerate(lower):
        if w in FUNCTION or len(w) < 4:
            continue
        if w in last_pos and i - last_pos[w] <= a.window:
            close[w] += 1
        last_pos[w] = i
    print(f"\\nClose repetitions (within {a.window} words):")
    for w, c in close.most_common(a.top):
        print(f"  {w}: {c}")

    def report(title, counter):
        print(f"\\n{title}: {sum(counter.values())}")
        for w, c in counter.most_common(a.top):
            print(f"  {w}: {c}")

    report("Filter words", Counter(w for w in lower if w in FILTER))
    report("-ly adverbs", Counter(w for w in lower if w.endswith("ly") and len(w) > 4 and w not in NOT_ADVERBS))
    report("Intensifiers / weak words", Counter(w for w in lower if w in INTENSIFIERS))
    report("Dialogue tags", Counter(w for w in lower if w in TAGS))

    passives = [m.group(0) for m in PASSIVE.finditer(text)]
    print(f"\\nPassive-voice candidates: {len(passives)} (review manually)")
    for p in passives[: a.top]:
        print(f"  ...{p}...")

    openers = Counter(s.split()[0].strip('"“‘').lower() for s in sents if s.split())
    print("\\nMost common sentence openers:")
    for w, c in openers.most_common(8):
        share = c / max(1, len(sents)) * 100
        flag = "  <- over 10%" if share > 10 else ""
        print(f"  {w}: {c} ({share:.0f}%){flag}")

    stock = ["nodded her head", "nodded his head", "shrugged her shoulders", "shrugged his shoulders",
             "stood up", "sat down", "in order to", "began to", "started to", "let out a breath",
             "released a breath", "a beat", "for a moment", "at that moment"]
    found = {p: len(re.findall(re.escape(p), text, re.I)) for p in stock}
    found = {k: v for k, v in found.items() if v}
    if found:
        print("\\nStock phrases / redundancies:")
        for k, v in sorted(found.items(), key=lambda kv: -kv[1]):
            print(f"  {k}: {v}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "childrens-picture-book-creator",
    title: "Children's Picture Book Creator",
    category: "writing-books",
    tagline: "Write a 32-page picture book with read-aloud rhythm, page-turn surprises and an illustrator-ready dummy.",
    description: "Writes and structures children's picture books for ages 2–8: concept, age-appropriate vocabulary, 32-page spread plan with page-turn hooks, read-aloud text under typical word counts, art notes for the illustrator and AI-image prompt sheets with character consistency. Use when the user wants to write a children's book, bedtime story, rhyming picture book, board book, or plan illustrations and page layout for a kids' book.",
    tools: ["Canva","Adobe InDesign","Midjourney","Amazon KDP","Python"],
    tags: ["children's books","picture book","kidlit","rhyme","illustration","storyboard"],
    level: "beginner",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: [
      "Concept, age band and theme statement",
      "32-page spread map (thumbnail dummy) with page-turn hooks",
      "Final read-aloud manuscript checked by script (word count, refrain, turn hooks)",
      "Art notes per spread for the illustrator",
      "Character sheet and consistent image prompts",
    ],
    examplePrompts: [
      "Write a picture book about a hedgehog who is scared of the dark, ages 3–5",
      "Turn my rhyming story into a 32-page spread layout with art notes",
      "Make a board book about colors for toddlers",
    ],
    publishedAt: "2026-04-28",
    body: `# Children's Picture Book Creator

A picture book is a performance: an adult reads it aloud, a child watches the pictures, and the page turn is the drumbeat. Write for both audiences and leave room for the art to tell half the story.

## When to use
- The user wants to write a picture book, board book, bedtime story or early reader.
- The user has a story and needs page breaks, art notes, or an illustrator brief.
- The user wants consistent AI-image prompts for self-published illustrations.

## Inputs to gather
1. Age band: board book (0–3), picture book (3–8; sweet spot 4–6), early reader (5–8).
2. Core idea or emotion (fear of the dark, new sibling, sharing, curiosity).
3. Prose or rhyme. If rhyme, the user must accept strict meter; bad rhyme is the most common rejection reason in kidlit.
4. Format: traditional 32 pages (standard), 24 or 40; trim size if self-publishing (e.g. 8.5 x 8.5 in).
5. Illustration plan: hiring an illustrator, illustrating themselves, or AI-assisted (check platform and licensing rules; KDP requires disclosure of AI-generated content).

## Word-count guidance
- Board books: 0–100 words.
- Picture books: aim under 600 words; 300–500 is common for modern trade picture books; never exceed ~1,000.
- Per spread: usually 0–60 words. A spread with no words at all (the picture carries the beat) is a powerful tool at the darkest moment or the reveal.
- Early readers: 200–1,500 words with controlled vocabulary.

## Workflow
1. **Concept test.** One sentence: *[Child-relatable character] wants [concrete thing] but [obstacle], so they [try things], until [child-driven resolution].* The child character solves the problem, not an adult.
2. **Theme without preaching.** State the theme for yourself; never state it in the text. No closing moral sentence.
3. **Character.** Distinct silhouette, one visual signature (red scarf, one floppy ear), one verbal tic or refrain. Animals are fine; age the character as a peer of the reader.
4. **Structure: rule of three.** Setup (spreads 1–2), three escalating attempts or encounters (spreads 3–11), darkest moment (12), solution and twist ending (13–15), often a visual callback or final joke on the last page.
5. **Spread map.** A 32-page book typically has 14–15 story spreads after front matter (title page, copyright, dedication may use pages 1–4 or self-ended layout). Fill \`templates/spread-map.md\`: page numbers, text, art note, and the page-turn hook. Each right-hand page should make the reader want to turn: an unanswered question, an ellipsis, a reveal waiting on the next spread.
6. **Write the text for the ear.** Read-aloud tests: concrete nouns, strong verbs, onomatopoeia, a refrain repeated 3–5 times that children can join in on. Sentences short enough to breathe. Vary rhythm before the turn.
7. **If rhyming:** pick a meter (anapestic tetrameter is the classic bouncing rhythm: da-da-DUM ×4). Mark stresses for each line; every line in a stanza must scan the same. Reject forced rhymes, inverted syntax ("to the store went she"), and filler words used only to fit meter.
8. **Leave room for art.** Do not describe what the picture shows (no "She wore a red dress"). Art notes are separate, in brackets, and only when the image tells something the text does not (irony, hidden visual gag, a sub-character).
9. **Illustrator brief / image prompts.** Produce a character sheet (proportions, colors with hex values, clothing, expressions) and per-spread composition notes. For AI tools, write prompts that repeat the same character descriptor block and style block on every spread; vary only action, setting and camera. Tell the user to keep a reference image and use the tool's reference/consistency features.
10. **Polish.** Cut every word the picture can carry. Mark page turns with \`///\` and art notes in [brackets], then run \`python scripts/readaloud_check.py manuscript.txt --band picture\` (add \`--rhyme\` for verse): it reports total words against the band, words per spread (heavy blocks flagged), spreads that end without a turn hook, repeated phrases (your refrain count) and estimated read-aloud time. Syllable counts are a heuristic — confirm meter by reading aloud, slowly, as a stranger would.

## Output format
\`\`\`
## Concept & theme (for author only)
## Character sheet
## Manuscript (clean text, page breaks marked as /// )
## Spread map (table)
## Art notes / image prompts per spread
## Read-aloud check (word count, refrain count, est. reading time)
\`\`\`

## Quality checklist
- Word count within the age-band target.
- Child protagonist drives the resolution.
- At least 3 page turns end on a question or suspense.
- Refrain appears 3–5 times, evolving the last time.
- No sentence describes what the illustration already shows.
- Vocabulary: mostly familiar words plus a few delicious ones ("enormous", "kerfuffle") children love to repeat.
- Rhyme (if any) scans perfectly when read aloud by a stranger.

## Pitfalls to avoid
- Didactic endings ("And so Ben learned that sharing is caring").
- Adult nostalgia stories — written about childhood, not for children.
- Too many characters; 1–3 named characters max.
- Scary content without a safe resolution for younger bands.
- AI images with inconsistent characters across spreads; plan consistency from the start.

## Example
Input: "A hedgehog who is scared of the dark, ages 3–5, rhyming."

Start of output:
> **Concept (author only):** Hattie wants to stay brave after sunset but the dark keeps "swallowing" her garden, so she tries a candle, a firefly jar and a nightlight, until she leads her scared baby brother outside and discovers the stars only appear when it is dark. *Theme, never stated:* the dark has things in it worth seeing.
>
> **Refrain:** "Not dark, not dark, not tonight!" — 4 times; the last time becomes "Not dark... just night."
>
> | Pages | Text | Art note | Turn hook |
> |---|---|---|---|
> | 6–7 | Hattie the hedgehog was brave in the day. / But when the sun set, her brave ran away. | [Long shadow of Hattie stretching across the lawn] | "ran away" → what does she do? |
> | 8–9 | "Not dark, not dark, not tonight!" she said, / and pulled her leaf blanket up over her head... | [Only her nose pokes out] | ellipsis |
>
> **Read-aloud check:** 412 words, refrain ×4, ~4 min at 100 wpm (run the script on the final text — numbers here are illustrative).
`,
    files: [
      {
        path: "scripts/readaloud_check.py",
        content: `#!/usr/bin/env python3
"""Read-aloud check for picture-book manuscripts. Standard library only.

Usage:
    python readaloud_check.py manuscript.txt [--band picture] [--wpm 100] [--rhyme]

Mark page turns with a line containing only "///" (one block = one spread or page).
Lines starting with "[" are treated as art notes and excluded from counts.

Reports: total words vs the age-band target, words per spread (flags heavy spreads),
repeated phrases (refrain candidates), estimated read-aloud time, spreads ending without a
turn hook (no "?", "...", "—" or "!"), and with --rhyme a syllable count per line with
couplets whose counts differ by 2+ (heuristic — always confirm meter by reading aloud).
"""
import argparse
import re
import sys
from collections import Counter

BANDS = {"board": (0, 100), "picture": (300, 600), "early-reader": (200, 1500)}
HARD_MAX = {"board": 150, "picture": 1000, "early-reader": 2500}


def syllables(word: str) -> int:
    w = re.sub(r"[^a-z]", "", word.lower())
    if not w:
        return 0
    if len(w) <= 3:
        return 1
    w = re.sub(r"(?:[^laeiouy]es|ed|[^laeiouy]e)$", "", w)
    w = re.sub(r"^y", "", w)
    return max(1, len(re.findall(r"[aeiouy]{1,2}", w)))


def words(s: str):
    return re.findall(r"[A-Za-z’']+", s)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--band", choices=sorted(BANDS), default="picture")
    ap.add_argument("--wpm", type=int, default=100, help="Read-aloud pace in words per minute (slow bedtime pace ~ 90-110)")
    ap.add_argument("--rhyme", action="store_true", help="Show syllables per line and flag uneven couplets")
    a = ap.parse_args()

    raw = open(a.path, encoding="utf-8").read()
    blocks = [b.strip() for b in re.split(r"^\\s*///\\s*$", raw, flags=re.M)]
    spreads = []
    for b in blocks:
        lines = [l.strip() for l in b.splitlines() if l.strip() and not l.strip().startswith("[")]
        spreads.append(lines)
    spreads = [s for s in spreads if s]
    counts = [sum(len(words(l)) for l in s) for s in spreads]
    total = sum(counts)
    lo, hi = BANDS[a.band]

    print(f"Spreads/pages with text: {len(spreads)} | Total words: {total} (target {lo}-{hi} for {a.band}, hard max ~{HARD_MAX[a.band]})")
    if total > HARD_MAX[a.band]:
        print("  !! Over the hard maximum — cut before anything else.")
    elif total > hi:
        print("  ! Above target — look for words the pictures can carry.")
    mins = total / max(1, a.wpm)
    print(f"Estimated read-aloud time at {a.wpm} wpm: {mins:.1f} min (plus page-turn pauses)")

    avg = total / max(1, len(spreads))
    print(f"\\nWords per spread (avg {avg:.0f}):")
    for i, (s, c) in enumerate(zip(spreads, counts), 1):
        end = s[-1].rstrip().rstrip("\\"”’')")  # a hook inside closing quotes still counts
        hook = end.endswith(("?", "...", "…", "—", "-", "!"))
        flags = []
        if c > max(60, 2 * avg):
            flags.append("heavy text block")
        if not hook and i < len(spreads):
            flags.append("no turn hook")
        print(f"  {i:>2}: {c:>3} words  {'#' * min(c // 5, 40)}  {', '.join(flags)}")

    lw = [w.lower() for s in spreads for l in s for w in words(l)]
    grams = Counter()
    for n in (3, 4, 5):
        grams.update(" ".join(lw[i:i + n]) for i in range(len(lw) - n + 1))
    refrains = sorted(((g, c) for g, c in grams.items() if c >= 2), key=lambda gc: (-len(gc[0]), -gc[1]))
    kept = []
    for g, c in refrains:  # longest phrases first; drop fragments that never occur outside them
        if not any(g in k and c <= kc for k, kc in kept):
            kept.append((g, c))
    kept.sort(key=lambda gc: (-gc[1], -len(gc[0])))
    print("\\nRepeated phrases (refrain candidates; aim for one refrain used 3-5 times):")
    for g, c in kept[:8]:
        print(f"  x{c}  {g}")
    if not kept:
        print("  none — consider a refrain children can join in on")

    if a.rhyme:
        print("\\nSyllables per line (heuristic):")
        for i, s in enumerate(spreads, 1):
            sy = [sum(syllables(w) for w in words(l)) for l in s]
            for l, n in zip(s, sy):
                print(f"  [{i:>2}] {n:>2}  {l}")
            for j in range(0, len(sy) - 1, 2):
                if abs(sy[j] - sy[j + 1]) >= 2:
                    print(f"       ^ couplet lines {j + 1}-{j + 2} differ by {abs(sy[j] - sy[j + 1])} syllables — check the meter")
    return 0


if __name__ == "__main__":
    sys.exit(main())
`,
      },
      {
        path: "templates/spread-map.md",
        content: `# Spread Map — [Title] (32 pages, self-ended)

| Pages | Type | Text (read-aloud) | Art note | Page-turn hook |
|---|---|---|---|---|
| 1 | Half title | — | Spot illustration of character | — |
| 2–3 | Title spread | Title, author, illustrator | | |
| 4–5 | Copyright + dedication / opening | | | |
| 6–7 | Spread 1 — setup | | | |
| 8–9 | Spread 2 — want / problem | | | |
| 10–11 | Spread 3 — attempt 1 | | | |
| 12–13 | Spread 4 — attempt 1 fails | | | |
| 14–15 | Spread 5 — attempt 2 | | | |
| 16–17 | Spread 6 — attempt 2 fails bigger | | | |
| 18–19 | Spread 7 — attempt 3 | | | |
| 20–21 | Spread 8 — it gets worse | | | |
| 22–23 | Spread 9 — darkest moment | | | |
| 24–25 | Spread 10 — idea / realization | | | |
| 26–27 | Spread 11 — child solves it | | | |
| 28–29 | Spread 12 — celebration / refrain changed | | | |
| 30–31 | Spread 13 — resolution | | | |
| 32 | Final page — twist / visual callback | | | |

Word count: ___ | Refrain count: ___ | Read-aloud time: ___ min

## Character sheet
- Name / species / age-equivalent:
- Silhouette and proportions:
- Palette (hex):
- Signature item:
- Expressions needed:

## Image prompt blocks
CHARACTER BLOCK (repeat verbatim):
STYLE BLOCK (repeat verbatim):
Spread-specific: action / setting / camera / lighting
`,
      },
    ],
  },
  {
    slug: "ghostwriting-voice-matcher",
    title: "Ghostwriting Voice Matcher",
    category: "writing-books",
    tagline: "Capture a client's voice from samples and interviews, then write chapters they swear they wrote themselves.",
    description: "Extracts a measurable voice profile from a client's writing samples, transcripts and interviews (diction, rhythm, signature phrases, stories, beliefs), then drafts book chapters, articles or posts in that voice and scores drafts against the profile with a bundled stylometry script. Use when the user is ghostwriting for a client or executive, wants to write in someone's voice, turn interview transcripts into a book, or keep a consistent author voice across chapters.",
    tools: ["Otter.ai","Google Docs","Python"],
    tags: ["ghostwriting","voice","author voice","memoir","interviews","stylometry"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Voice profile document (do/don't lists, signature phrases, rhythm metrics)",
      "Interview question bank to fill story gaps",
      "Story bank indexed by theme and chapter",
      "Draft chapter in the client's voice",
      "Stylometry comparison report between samples and draft",
    ],
    examplePrompts: [
      "Here are 6 podcast transcripts from my client — build their voice profile and draft chapter 1",
      "Make this chapter sound like the CEO's LinkedIn posts",
      "Which of my drafts drifts most from the client's real voice?",
    ],
    publishedAt: "2026-05-19",
    body: `# Ghostwriting Voice Matcher

The job of a ghostwriter is to disappear. Build an explicit, testable model of the client's voice from evidence, write inside it, and measure drift — instead of hoping a draft "sounds like them".

## When to use
- Ghostwriting a book, memoir, thought-leadership articles or posts for a client.
- Turning interview transcripts or talks into chapters.
- Keeping one consistent voice across multiple writers or many sessions.

## Inputs to gather
1. Voice samples: ideally 5,000+ words of the client's own unedited words. Best sources, in order: spoken transcripts (podcasts, interviews, voice memos), emails/Slack messages, social posts they wrote themselves, published articles (often already edited by someone else — weight them lower).
2. The project: book type, audience, length, purpose.
3. Recording/interview access: how many sessions, how long.
4. Red lines: topics, names, claims, profanity level, political positions to avoid.
5. Approval workflow: who signs off, how feedback is given.

## Workflow
1. **Collect and clean samples.** Separate *spoken* and *written* samples; book voice usually sits between them — the client's spoken warmth and phrasing with written clarity. Remove interviewer turns from transcripts.
2. **Measure.** Run \`python scripts/voice_profile.py samples/*.txt --json profile.json\` to get average sentence length, its variation, contraction rate, first-person rate, question rate, exclamation rate, average word length, lexical density and most characteristic words and 2–3 word phrases. These become numeric targets.
3. **Qualitative profile.** Fill \`templates/voice-profile.md\`:
   - *Diction:* plain vs. elevated, technical terms they use comfortably, words they never use.
   - *Rhythm:* do they build long lists, punch with fragments, use rhetorical questions?
   - *Signature moves:* recurring phrases ("Here's the thing"), metaphors drawn from their world (sailing, cooking, sport), how they open and close a point.
   - *Stance:* confident vs. hedging, humor type (self-deprecating, dry), how they talk about competitors, failure, money, family.
   - *Beliefs and contrarian takes:* 5–10 positions that make the book theirs.
   - *Don'ts:* phrases that would make them wince (corporate jargon, therapy-speak, specific clichés).
4. **Story bank.** Extract every anecdote from samples into a table: story title, characters, setting, conflict, turning point, lesson, source (file/timestamp), permissions needed. Map stories to chapters. Gaps become interview questions.
5. **Interview plan.** Use open, sensory, specific prompts: "Walk me through the moment you...", "What did the room look like?", "What did you say back?", "What did you believe then that you don't now?". Avoid yes/no and leading questions. 60–90 minutes per session; 1 session per 1–2 chapters for memoir.
6. **Draft.** Write in the client's voice using their own phrasing from transcripts wherever possible (lightly cleaned). Keep their analogies; do not upgrade them to yours. Mark invented connective tissue the client must verify with [CHECK].
7. **Measure drift.** Run \`python scripts/voice_profile.py samples/*.txt --compare draft.txt\`. Investigate any metric more than ~25% away from the sample average (e.g. sentence length 24 vs. 15). Typical ghostwriter drift: longer sentences, fewer contractions, more abstract nouns, fewer concrete examples, polished metaphors the client would never say.
8. **Read-aloud test.** Read the draft imagining the client's voice. Any sentence they would stumble on is rewritten.
9. **Client review loop.** Ask for reactions in three buckets: "That's not me" (voice), "That's not true" (facts), "I'd say it like this" (phrasing). Update the profile after each round — it is a living document.

## Output format
1. Voice profile (template) with numeric targets.
2. Story bank table.
3. Interview questions grouped by chapter.
4. Draft with [CHECK] markers and a list of facts to verify.
5. Drift report: metric | samples | draft | action.

## Quality checklist
- Every story in the draft comes from the client; nothing invented and presented as fact.
- Metrics within tolerance or deviations justified (book prose is slightly more formal than speech).
- Client's signature phrases appear, but at natural frequency (not in every paragraph).
- Facts, names, dates and numbers flagged for verification.
- Real third parties mentioned are handled with care; flag potentially defamatory or private content for client and legal review.

## Pitfalls to avoid
- Writing in your own "good writing" voice and sprinkling catchphrases on top.
- Over-cleaning transcripts until the personality is gone.
- Using published articles as the only voice source — they reflect an editor.
- Inventing quotes or anecdotes to fill gaps. Ask in the next interview instead.
- Ignoring confidentiality: keep client material out of public tools and follow the NDA.

## Example
Input: 6 podcast transcripts (11,800 words) from a logistics CEO + a first-draft chapter on hiring.

Drift report (start):
> | Metric | Samples | Draft | Action |
> |---|---|---|---|
> | avg_sentence_len | 13.1 | 21.4 | Split long sentences; she talks in short bursts with one long "story" sentence per paragraph |
> | contractions_per_100w | 4.9 | 0.8 | Restore contractions ("we'd", "that's") — the draft reads like a press release |
> | first_person_per_100w | 6.2 | 2.1 | Put her back in the scenes: "I" decisions, not "leaders" in general |
> | questions_pct | 9.0 | 0.0 | She asks the audience questions; add 1–2 per section |
>
> Signature words missing from the draft: *dock, honestly, crew, mess*. Draft-heavy words she never uses: *leverage, ecosystem, stakeholders* → cut.
>
> [CHECK] Ch 3 says the warehouse fire was in 2017; transcript 4 (00:42:10) says "the winter before we moved", which would be 2016.
`,
    files: [
      {
        path: "scripts/voice_profile.py",
        content: `#!/usr/bin/env python3
"""Stylometric voice profile and drift comparison. Standard library only.

Usage:
    python voice_profile.py samples/*.txt --json profile.json
    python voice_profile.py samples/*.txt --compare draft.txt
"""
import argparse
import json
import re
import statistics
from collections import Counter

STOP = set("""a an the and or but if of to in on at by for with from as is was were be been are am
it its he she they them his her their him i me my we us our you your that this these those there then
than so not no do did does had has have will would can could should just very really about into out up
what which who when where how all any some one more most also like get got""".split())
CONTRACTION = re.compile(r"\\b\\w+'(s|re|ve|ll|d|m|t)\\b|\\b\\w+n't\\b", re.I)
FIRST_PERSON = {"i", "me", "my", "mine", "myself", "we", "us", "our", "ours"}


def load(paths):
    return "\\n".join(open(p, encoding="utf-8").read() for p in paths)


def metrics(text: str) -> dict:
    text = text.replace("’", "'")
    sents = [s for s in re.split(r"(?<=[.!?])\\s+", re.sub(r"\\s+", " ", text)) if s.strip()]
    words = re.findall(r"[A-Za-z']+", text)
    lw = [w.lower() for w in words]
    n = max(1, len(words))
    lens = [len(s.split()) for s in sents] or [0]
    content = [w for w in lw if w not in STOP and len(w) > 2]
    bigrams = Counter(" ".join(p) for p in zip(lw, lw[1:]) if not all(x in STOP for x in p))
    trigrams = Counter(" ".join(p) for p in zip(lw, lw[1:], lw[2:]) if sum(x in STOP for x in p) < 2)
    return {
        "words": len(words),
        "sentences": len(sents),
        "avg_sentence_len": round(statistics.mean(lens), 2),
        "sentence_len_stdev": round(statistics.pstdev(lens), 2),
        "avg_word_len": round(sum(len(w) for w in words) / n, 2),
        "contractions_per_100w": round(len(CONTRACTION.findall(text)) / n * 100, 2),
        "first_person_per_100w": round(sum(w in FIRST_PERSON for w in lw) / n * 100, 2),
        "questions_pct": round(sum(s.rstrip().endswith("?") for s in sents) / max(1, len(sents)) * 100, 2),
        "exclamations_pct": round(sum(s.rstrip().endswith("!") for s in sents) / max(1, len(sents)) * 100, 2),
        "lexical_density": round(len(content) / n, 3),
        "type_token_ratio_first_1000": round(len(set(lw[:1000])) / max(1, min(1000, len(lw))), 3),
        "top_words": Counter(content).most_common(25),
        "top_bigrams": [b for b in bigrams.most_common(20) if b[1] > 1],
        "top_trigrams": [t for t in trigrams.most_common(15) if t[1] > 1],
    }


NUMERIC = ["avg_sentence_len", "sentence_len_stdev", "avg_word_len", "contractions_per_100w",
           "first_person_per_100w", "questions_pct", "exclamations_pct", "lexical_density",
           "type_token_ratio_first_1000"]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("samples", nargs="+")
    ap.add_argument("--json", help="Write profile JSON here")
    ap.add_argument("--compare", help="Draft file to compare against the samples")
    ap.add_argument("--tolerance", type=float, default=25.0, help="Percent drift that triggers a flag")
    a = ap.parse_args()

    prof = metrics(load(a.samples))
    if a.json:
        with open(a.json, "w", encoding="utf-8") as fh:
            json.dump(prof, fh, indent=2)
        print(f"Profile written to {a.json}")

    if not a.compare:
        for k in NUMERIC:
            print(f"{k:30} {prof[k]}")
        print("\\nCharacteristic words:", ", ".join(w for w, _ in prof["top_words"]))
        print("Recurring phrases:", ", ".join(p for p, _ in prof["top_bigrams"] + prof["top_trigrams"]))
        return

    draft = metrics(load([a.compare]))
    print(f"{'metric':30} {'samples':>10} {'draft':>10} {'drift%':>8}")
    flagged = 0
    for k in NUMERIC:
        s, d = prof[k], draft[k]
        drift = 0.0 if s == 0 and d == 0 else (abs(d - s) / s * 100 if s else 100.0)
        flag = "  <- check" if drift > a.tolerance else ""
        flagged += bool(flag)
        print(f"{k:30} {s:>10} {d:>10} {drift:>7.0f}%{flag}")
    sample_vocab = {w for w, _ in prof["top_words"]}
    draft_vocab = {w for w, _ in draft["top_words"]}
    print("\\nSample signature words missing from draft:", ", ".join(sorted(sample_vocab - draft_vocab)) or "none")
    print("Draft-heavy words not in sample signature:", ", ".join(sorted(draft_vocab - sample_vocab)) or "none")
    print(f"\\n{flagged} metric(s) beyond ±{a.tolerance:.0f}% tolerance")
    if min(prof["words"], draft["words"]) < 1000:
        print("Note: under 1,000 words on one side — type/token ratio and lexical density are not comparable; "
              "weight sentence length, contractions and first-person rate instead.")
    if prof["words"] < 5000:
        print(f"Note: samples total {prof['words']:,} words; below ~5,000 the profile is noisy — collect more.")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/voice-profile.md",
        content: `# Voice Profile — [Client]

Version: | Sources (words, type): | Last updated after review round:

## Numeric targets (from voice_profile.py)
| Metric | Sample value | Acceptable range |
|---|---|---|
| Avg sentence length | | ±25% |
| Contractions / 100 words | | |
| First person / 100 words | | |
| Questions % | | |

## Diction
- Uses comfortably:
- Never uses:
- Technical vocabulary level:

## Rhythm & structure
- Typical paragraph shape:
- Openers / closers of a point:
- Fragments, lists, rhetorical questions:

## Signature phrases & metaphor domains
-

## Stance & humor
-

## Beliefs and contrarian takes
1.

## Don'ts (would make them wince)
-

## Story bank
| Story | Characters | Conflict | Turn | Lesson | Source (file @ time) | Chapter | Permission |
|---|---|---|---|---|---|---|---|
`,
      },
    ],
  },
  {
    slug: "book-blurb-back-cover-copy",
    title: "Book Blurb & Back Cover Copywriter",
    category: "writing-books",
    tagline: "Write the 150 words that sell your book: genre-true hooks, stakes, comps and taglines for every format.",
    description: "Writes high-converting book blurbs and back cover copy for fiction and non-fiction: tagline, hook, stakes-driven body, comp titles, author bio and format variants (back cover, Amazon, retailer short blurb, query letter pitch, ad headlines). Generates multiple angles and scores them. Use when the user asks for a book blurb, back cover copy, book description, tagline, elevator pitch for a book, or wants to improve a blurb that does not convert.",
    tools: ["Amazon KDP","IngramSpark","Canva","Python"],
    tags: ["blurb","book description","copywriting","back cover","book marketing","tagline"],
    level: "beginner",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: [
      "5 tagline options",
      "3 blurb angles (character, stakes, mystery) at 120–200 words",
      "Back cover layout copy with bio and praise slots",
      "Short 40-word retailer blurb and 1-line ad hooks",
      "Scored, script-linted comparison with a recommended winner",
    ],
    examplePrompts: [
      "Write the back cover blurb for my enemies-to-lovers hockey romance",
      "My non-fiction book on sleep for new parents needs a back cover — here's the TOC",
      "Give me 3 blurb angles for this psychological thriller synopsis",
    ],
    publishedAt: "2026-06-10",
    body: `# Book Blurb & Back Cover Copywriter

A blurb is not a summary; it is a promise of an experience. In 150 words, signal the genre, make the reader care about someone (or something they want), raise a question they need answered, and stop.

## When to use
- The user needs back cover copy, an Amazon/retailer description, a tagline or a short pitch.
- An existing blurb is not converting or reads like a synopsis.
- Preparing a query letter pitch paragraph for agents.

## Inputs to gather
1. Genre, subgenre, audience age; for romance, heat level and tropes; for non-fiction, the reader and the transformation.
2. Synopsis or TOC (spoilers welcome — you decide what to withhold).
3. Protagonist(s), antagonist/obstacle, setting, central question.
4. 2–3 comparable titles (recent, successful, same readership — not all-time classics).
5. Real praise, awards or credentials (never invent).
6. Formats needed: back cover (print), Amazon description, short blurb, ads.

## Genre conventions
- **Romance:** both leads named, their conflict and attraction, tropes signaled in plain words, heat level hinted, guaranteed HEA implied (never doubted).
- **Thriller/suspense:** clock, threat, twist hint; short sentences; second-person or rhetorical questions sparingly.
- **Mystery:** sleuth's personality, the crime, the setting's charm (cozy) or grit (procedural).
- **Fantasy/SF:** one world concept only (not 5 proper nouns), the personal stakes inside the epic stakes.
- **Literary:** voice-forward, thematic question, lyrical but concrete.
- **Non-fiction:** reader's pain in their words, the promise, the method's uniqueness, 3–5 bullet outcomes, author credibility.

## Workflow
1. **Find the hook.** Identify the single most unusual, emotional or high-concept element. That is line one.
2. **Draft 5 taglines** (under 12 words): irony ("She hunts monsters. Her fiancé is one."), question, stakes, contrast, or promise for non-fiction.
3. **Write 3 blurb angles** with the classic fiction structure:
   - *Hook* (1–2 sentences): who + situation.
   - *Inciting turn:* "But when..." — what disrupts their life.
   - *Stakes and choice:* what they must do and what they lose if they fail; ideally a dilemma.
   - *Closer:* a question, a promise of experience, or the series/comp line.
   Angles: **character-led**, **stakes-led**, **mystery-led** (withhold more).
   Non-fiction structure: pain hook → why common advice fails → the method/promise → bullets ("In this book you'll discover how to...") → credibility → CTA.
4. **Calibrate length.** Back cover: 150–200 words plus tagline and bio. Amazon: may run longer (up to 250–300), with HTML formatting handled separately. Short blurb: 35–50 words. Ad hooks: under 125 characters.
5. **Run the specificity swap.** For every abstract phrase, substitute the concrete thing from the book: "a dangerous secret" → "her husband's second passport"; "powerful enemies" → "the bishop who signed her death warrant". One concrete, odd detail per blurb does more than three adjectives.
6. **Cut proper nouns.** Max 3 names (people + places + invented terms) in a fiction blurb. Replace the rest with descriptors ("an exiled prince").
7. **Kill clichés:** "In a world where...", "Nothing will ever be the same", "a journey of self-discovery", "a story of love and loss", "unputdownable" (unless a real quote).
8. **Lint before scoring.** If files can be run, put the drafts in one Markdown file with \`## Taglines\`, \`## Blurb A\`... \`## Short blurb\`, \`## Ad hooks\` sections and run \`python scripts/blurb_check.py blurbs.md --format back-cover\`. It flags word counts outside the format's range, more than 3 capitalized names/terms, more than one question, clichés, unverifiable claims ("bestselling", "award-winning"), taglines over 12 words and ad hooks over 125 characters. Fix every flag or justify it.
9. **Score each angle** 1–5 on: genre clarity, hook strength, emotional stakes, specificity, curiosity gap, voice match with the book. Recommend the winner and explain in 2 lines.
10. **Comp line.** "For fans of X and Y" — only titles plausibly shelved together; for traditional queries, avoid megabestsellers as comps.
11. **Author bio** (50–80 words, third person): credibility relevant to *this* book, one human detail, where they live. No list of every job.

## Output format
\`\`\`
## Taglines (5)
## Blurb A — character-led (word count)
## Blurb B — stakes-led
## Blurb C — mystery-led
## Scores (table) + recommendation
## Back cover layout: tagline / blurb / praise slot / bio / comp line
## Short blurb (40 words)
## Ad hooks (5, under 125 chars)
\`\`\`

## Quality checklist
- Genre recognizable within the first two sentences.
- The protagonist wants something concrete; the obstacle is specific.
- No major spoilers past roughly the 25–30% mark of the book (except non-fiction method).
- Present tense, third person for fiction (unless the book's voice is first person and the blurb deliberately mirrors it).
- Every praise quote, award and credential is real and attributed.
- Read aloud in under 60 seconds.

## Pitfalls to avoid
- Summarizing the plot chronologically.
- Starting with backstory or worldbuilding.
- Vague stakes ("everything she loves").
- Rhetorical question stacks ("Will she...? Can he...? What will...?") — one question, max.
- Mismatched tone (a dark thriller blurb for a cozy mystery attracts the wrong readers and bad reviews).

## Example
Input: cozy mystery synopsis — burned-out London pastry chef inherits her aunt's Cornish bakery; the aunt was poisoned; the village suspects the newcomer.

Start of output:
> **Taglines:** "Her aunt left her a bakery. And a body." · "Fresh bread. Sea air. Murder."
>
> **Blurb B — stakes-led (draft, 162 words):** *Pastry chef Nell Trevick wanted a quiet life. She got a bakery, a cat with opinions, and a murder charge.* When Nell inherits her estranged aunt's seaside bakery, she expects flour and fresh starts — not the news that Aunt Edith was poisoned with one of her own saffron buns. Now the village has decided the newcomer from London did it... [continues with the recipe-book clue, the deadline before the harvest fair, and a closer]
>
> \`blurb_check.py\` on Blurb A flagged: "5 capitalized names/terms — keep to 3 or fewer" → replaced "Constable Pengelly" with "the local constable".
`,
    files: [
      {
        path: "scripts/blurb_check.py",
        content: `#!/usr/bin/env python3
"""Lint book blurbs, taglines and ad hooks. Standard library only.

Usage:
    python blurb_check.py blurbs.md [--format back-cover|amazon|short|query]

Input: a text/Markdown file with one or more sections that start with "## " (e.g. "## Blurb A",
"## Taglines", "## Ad hooks"). Sections whose title contains "tagline" or "hook" are checked line by
line (bullets or numbered lines); every other section is checked as a blurb.

Checks: word count vs the format's range, first-sentence length, distinct capitalized names
(proper-noun load), question count, cliché list, banned unverifiable claims, and read-aloud time.
Heuristics, not taste: a blurb can pass and still be dull — the human read decides.
"""
import argparse
import re
import sys

RANGES = {"back-cover": (150, 200), "amazon": (150, 300), "short": (35, 50), "query": (150, 250)}
CLICHES = ["in a world where", "nothing will ever be the same", "journey of self-discovery", "a story of love and loss",
           "unputdownable", "edge of your seat", "must-read", "page-turner", "everything she knows", "everything he knows",
           "everything they know", "little does she know", "little does he know", "will change everything",
           "secrets that could", "a tale as old as time", "heart-pounding", "rollercoaster", "like no other"]
CLAIMS = ["bestseller", "bestselling", "best-selling", "award-winning", "#1", "critically acclaimed"]
COMMON_CAPS = {"I", "The", "A", "An", "But", "When", "And", "Now", "Then", "She", "He", "They", "It", "In", "On", "If",
               "Her", "His", "Their", "What", "Who", "Why", "How", "One", "Only", "This", "That", "Can", "Will", "For",
               "With", "As", "At", "To", "From", "Fans", "Perfect", "Book", "Inside", "You", "Your", "Our", "We"}


def sentences(t):
    return [s.strip() for s in re.split(r"(?<=[.!?])\\s+", t.strip()) if s.strip()]


def check_blurb(title, text, fmt):
    issues = []
    words = re.findall(r"[A-Za-z0-9’'-]+", text)
    n = len(words)
    lo, hi = RANGES[fmt]
    if n < lo or n > hi:
        issues.append(f"{n} words (target {lo}-{hi} for {fmt})")
    sents = sentences(text)
    if sents and len(sents[0].split()) > 30:
        issues.append(f"first sentence is {len(sents[0].split())} words — the hook should land in under ~25")
    names = set()
    for s in sents:
        toks = re.findall(r"\\b[A-Z][a-zA-Z’'-]+\\b", s)
        first = re.match(r"\\W*([A-Z][a-zA-Z’'-]+)", s)
        for t in (re.sub(r"[’']s$", "", x) for x in toks):
            if first and t == first.group(1) and t in COMMON_CAPS:
                continue
            if t not in COMMON_CAPS:
                names.add(t)
    if len(names) > 3:
        issues.append(f"{len(names)} capitalized names/terms ({', '.join(sorted(names)[:8])}) — keep to 3 or fewer")
    q = text.count("?")
    if q > 1:
        issues.append(f"{q} questions — use one at most")
    low = text.lower()
    for c in CLICHES:
        if c in low:
            issues.append(f"cliché: '{c}'")
    for c in CLAIMS:
        if c in low:
            issues.append(f"claim '{c}' — keep only if verifiably true and attributed")
    secs = n / 2.5  # ~150 words per minute aloud
    print(f"\\n[{title}] {n} words, ~{secs:.0f}s aloud, {len(names)} names, {q} question(s)")
    for i in issues:
        print(f"  - {i}")
    if not issues:
        print("  OK")
    return len(issues)


def check_lines(title, text, limit_words=None, limit_chars=None):
    lines = [re.sub(r"^\\s*([-*]|\\d+[.)])\\s*", "", l).strip() for l in text.splitlines()]
    lines = [l for l in lines if l]
    print(f"\\n[{title}] {len(lines)} line(s)")
    bad = 0
    for l in lines:
        msg = []
        if limit_words and len(l.split()) > limit_words:
            msg.append(f"{len(l.split())} words > {limit_words}")
        if limit_chars and len(l) > limit_chars:
            msg.append(f"{len(l)} chars > {limit_chars}")
        bad += bool(msg)
        print(f"  {'!!' if msg else 'ok'} {l[:90]}{'…' if len(l) > 90 else ''} {'(' + '; '.join(msg) + ')' if msg else ''}")
    return bad


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--format", choices=sorted(RANGES), default="back-cover")
    a = ap.parse_args()
    raw = open(a.path, encoding="utf-8").read()
    parts = re.split(r"^##\\s+(.+)$", raw, flags=re.M)
    sections = [("Blurb", parts[0])] if parts[0].strip() else []
    sections += [(parts[i].strip(), parts[i + 1]) for i in range(1, len(parts) - 1, 2)]
    total = 0
    for title, body in sections:
        t = title.lower()
        if "tagline" in t:
            total += check_lines(title, body, limit_words=12)
        elif "hook" in t:
            total += check_lines(title, body, limit_chars=125)
        elif body.strip():
            fmt = "short" if "short" in t else a.format
            total += check_blurb(title, body, fmt)
    print(f"\\n{total} issue(s) found")
    return 0


if __name__ == "__main__":
    sys.exit(main())
`,
      },
    ],
  },
  {
    slug: "chapter-drafting-workflow",
    title: "Chapter Drafting Workflow",
    category: "writing-books",
    tagline: "Draft chapters with AI collaboration that keeps your voice, continuity and story bible intact across 100k words.",
    description: "A disciplined chapter-by-chapter drafting system for long-form fiction and non-fiction: maintains a story bible and continuity log, turns outline beats into scene briefs, drafts in the author's voice with sensory and subtext rules, then runs a self-review against the brief before the next chapter. Use when the user wants help writing a chapter, drafting a novel with AI, continuing a manuscript, or keeping consistency across many writing sessions.",
    tools: ["Scrivener","Google Docs","Obsidian","Claude Projects"],
    tags: ["drafting","novel writing","story bible","continuity","fiction","workflow"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api","agent-sdk"],
    outcomes: [
      "Story bible (characters, world rules, style guide) as a reusable file",
      "Scene briefs generated from outline beats",
      "Drafted chapter in the author's voice",
      "Continuity log update after each chapter",
      "Self-review report (length, AI-tells, voice drift, bible names) with fixes applied",
    ],
    examplePrompts: [
      "Draft chapter 7 from these beats — here's my story bible and chapter 6",
      "Set up a drafting system so you remember my characters across sessions",
      "Continue my manuscript from where chapter 12 ends, same voice",
    ],
    publishedAt: "2026-07-08",
    body: `# Chapter Drafting Workflow

Long manuscripts fail in the seams: a character's eye color changes, a subplot vanishes, the voice drifts between sessions. This skill turns drafting into a repeatable loop — **bible → brief → draft → review → log** — so chapter 30 is as consistent as chapter 3.

## When to use
- The user is drafting a novel or long non-fiction book chapter by chapter with Claude's help.
- The user wants Claude to continue a manuscript in their voice.
- Continuity errors keep creeping in across sessions.

## Inputs to gather
1. The outline (beats or chapter map). If none, recommend outlining first or work from a 1-paragraph chapter goal.
2. The previous chapter (full text) and the last 2 chapter summaries.
3. A voice sample: 1,000–2,000 words of the author's best prose.
4. Collaboration mode: (a) Claude drafts, author revises; (b) author drafts, Claude expands notes into prose; (c) Claude proposes, author picks among options per scene.
5. Story bible, if it exists. If not, build it (step 1).

## Workflow
1. **Story bible.** Create or update \`story-bible.md\` from \`templates/story-bible.md\`: characters (appearance, voice tics, wants, secrets, relationships, current location/state), world rules (magic, tech, laws, money), places, timeline, style guide (POV, tense, spelling, dialogue conventions, banned words), and open threads. In Claude Code, keep it as a file in the project; in chat, ask the author to paste it at the start of each session (or use a Project knowledge base).
2. **Chapter brief.** Before writing, produce a brief for each scene (use the template): POV, location and time, scene goal, opposition, turn/outcome, value shift, emotional beat, what the reader learns, setups to plant, payoffs due, target words. Show the brief to the author when in mode (c); otherwise proceed.
3. **Draft rules.**
   - Enter late, leave early: start the scene as close to the conflict as possible; end on a turn or hook.
   - Ground every scene in the first 100 words: who, where, when, through one concrete sensory detail.
   - At least two senses beyond sight per scene.
   - Subtext in dialogue: characters rarely say exactly what they mean; conflict is in what is avoided.
   - Interiority in proportion to POV depth; no "as you know, Bob" exposition. Deliver backstory in under-3-sentence pieces, only when the reader needs it.
   - Match the voice sample's sentence-length range, diction and figurative-language density. If the author writes sparse prose, do not decorate.
   - Avoid AI-tell patterns: triplet lists everywhere, "a testament to", "the weight of", "couldn't help but", tidy moral summaries at chapter ends, every scene ending in a reflective one-liner.
4. **Length.** Hit the target ±15%. If the scene needs much more, flag it rather than padding or truncating.
5. **Self-review against the brief.** If files can be run, save the chapter and run \`python scripts/draft_check.py chapter.md --target 3000 --voice voice_sample.txt --bible story-bible.md\`: it checks length against target ±15%, counts AI-tell phrases per 1,000 words, flags habitual triplet lists and scenes that end on a reflective tidy line, compares sentence-length mean and spread with the voice sample, and lists capitalized names missing from the bible (new characters to log, or misspellings). Then, by reading: Did each scene achieve its turn? Are all planned setups planted? Any continuity conflicts with the bible (names, ages, injuries, weather, days of the week, who knows what)? POV breaches? Fix, then report remaining questions to the author.
6. **Update the log.** Append to the continuity log: chapter summary (≤100 words), new facts established, changed character states (injured, moved, learned secret), new open threads, resolved threads. Update the bible's "current state" fields.
7. **Hand-off note.** End with 3 lines: where the story stands, what the next chapter must do, any author decisions needed.

## Output format
\`\`\`
## Scene briefs (table or cards)
## Chapter [N]: [Title]
[prose]
## Self-review (achieved / fixed / questions for author)
## Continuity log entry
## Bible updates (diff-style: + added, ~ changed)
## Next-chapter hand-off
\`\`\`

## Quality checklist
- Voice indistinguishable from the sample in a blind read; sentence rhythms similar.
- Each scene has a turn; the chapter ends on a question, decision or reversal.
- No contradictions with the bible; every new fact logged.
- No resolved tension "for free": consequences of the previous chapter carry over.
- Dialogue tags mostly "said" or action beats; each character sounds distinct.
- Word count within target.

## Pitfalls to avoid
- Drafting without the previous chapter's ending — causes jumps in time, mood and location.
- Letting the bible go stale; update it every chapter or it becomes a source of errors.
- Rushing plot beats in summary ("Over the next week, they trained..."). Dramatize turning points; summarize only transitions.
- Smoothing out the author's quirks; quirks are voice.
- Writing ahead of the author's decisions on major plot choices — ask.

## Example
Input: "Draft chapter 7 (target 3,000 words). Beats: Nell searches the cellar, finds the recipe book; Tom interrupts; at the inn she learns the vicar had a key." Bible and chapter 6 attached.

Start of output:
> | Scene | POV | Goal | Opposition | Turn | Value shift | Plant / pay off |
> |---|---|---|---|---|---|---|
> | 7.1 Cellar | Nell | Find Edith's recipe book before the police return | Locked tin, Tom arrives early | She hides the book from Tom | trust → suspicion | Plant: the cipher's margin notes |
> | 7.2 Inn | Nell | Learn who else had bakery keys | Catherine changes the subject | "The vicar had a key." | ignorance → dread | Pay off: vicar's flour-dusted cuff (Ch 3) |
>
> **Self-review:** \`draft_check.py\` → 3,140 words (+5%); AI-tell phrases 2 → rewritten ("let out a breath" → she counted the tins again); scene 7.1 ended "And for the first time, she knew she was home" → cut; ends on her hiding the book. Unknown name: "Katherine" → bible spells it **Catherine**, fixed.
`,
    files: [
      {
        path: "scripts/draft_check.py",
        content: `#!/usr/bin/env python3
"""Post-draft check for a chapter: length vs target, AI-tell phrases, tidy endings, rhythm vs voice sample.
Standard library only.

Usage:
    python draft_check.py chapter.md --target 3000 [--voice voice_sample.txt] [--bible story-bible.md]

- Length: flags drafts outside target ±15%.
- AI-tell phrases: stock phrasing that makes prose read as machine-written; counts per 1,000 words.
- Scene endings: last paragraph of each scene (split on "***", "* * *", "#" or "---") ending in a
  reflective summary line ("And for the first time...", "Maybe, just maybe...").
- Triplets: "X, Y, and Z" lists — fine occasionally, a tell when habitual (> 3 per 1,000 words).
- Voice: mean/stdev sentence length vs the voice sample (flags > 25% drift).
- Bible: with --bible, lists capitalized names in the draft that never appear in the bible
  (new characters/places to log, or typos like "Katherine" vs "Catherine").
"""
import argparse
import re
import statistics
import sys

TELLS = ["a testament to", "the weight of", "couldn't help but", "could not help but", "a symphony of", "a tapestry of",
         "palpable", "in that moment", "little did", "a dance of", "the air was thick with", "sent shivers down",
         "a mix of", "a wave of", "barely above a whisper", "eyes widened", "let out a breath", "released a breath",
         "she didn't know she'd been holding", "he didn't know he'd been holding", "for what felt like",
         "something shifted", "the silence stretched", "every fiber of", "time seemed to", "it was as if",
         "deep down", "unspoken", "a reminder that", "in the grand scheme"]
TIDY_END = re.compile(r"^(and (for the first time|somehow|maybe)|maybe,? just maybe|for now,? that was enough|"
                      r"(she|he|they|i) (knew|realized|realised|understood) (then )?that|and that was enough|"
                      r"everything was (about to )?change)", re.I)
TRIPLET = re.compile(r"\\b\\w+(?: \\w+)?, \\w+(?: \\w+)?,? and \\w+", re.I)


def sents(t):
    return [s for s in re.split(r"(?<=[.!?…])[\\"”’)]?\\s+", re.sub(r"\\s+", " ", t)) if s.strip()]


def lens(t):
    return [len(s.split()) for s in sents(t)] or [0]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--target", type=int, help="Target word count for the chapter")
    ap.add_argument("--voice", help="Author voice sample to compare rhythm against")
    ap.add_argument("--bible", help="Story bible file to check names against")
    a = ap.parse_args()
    text = open(a.path, encoding="utf-8").read()
    body = "\\n".join(l for l in text.splitlines() if not l.lstrip().startswith("#"))
    words = re.findall(r"[A-Za-z’'-]+", body)
    n = max(1, len(words))
    print(f"Words: {len(words):,}")
    if a.target:
        dev = (len(words) - a.target) / a.target * 100
        flag = "  <- outside ±15%: flag it, don't pad or truncate" if abs(dev) > 15 else ""
        print(f"Target: {a.target:,} ({dev:+.0f}%){flag}")

    low = body.lower().replace("’", "'")
    hits = {t: low.count(t) for t in TELLS if t in low}
    total_tells = sum(hits.values())
    print(f"\\nAI-tell phrases: {total_tells} ({total_tells / n * 1000:.1f} per 1,000 words; aim for ~0)")
    for t, c in sorted(hits.items(), key=lambda kv: -kv[1]):
        print(f"  {c}x  {t}")

    trip = TRIPLET.findall(body)
    rate = len(trip) / n * 1000
    print(f"\\nTriplet lists: {len(trip)} ({rate:.1f} per 1,000 words){'  <- habitual' if rate > 3 else ''}")

    scenes = [s for s in re.split(r"^\\s*(?:\\*\\s?\\*\\s?\\*|---|#)\\s*$", text, flags=re.M) if s.strip()]
    print(f"\\nScenes: {len(scenes)}")
    for i, sc in enumerate(scenes, 1):
        paras = [p.strip() for p in re.split(r"\\n\\s*\\n", sc) if p.strip() and not p.strip().startswith("#")]
        if not paras:
            continue
        last = sents(paras[-1])[-1] if sents(paras[-1]) else paras[-1]
        tidy = TIDY_END.search(last.strip("\\"“”' "))
        print(f"  Scene {i} ends: \\"{last[:100]}\\"{'  <- reflective tidy ending; end on action, line or turn' if tidy else ''}")

    L = lens(body)
    print(f"\\nSentence length: mean {statistics.mean(L):.1f}, stdev {statistics.pstdev(L):.1f}")
    if a.voice:
        V = lens(open(a.voice, encoding="utf-8").read())
        for name, d, v in (("mean", statistics.mean(L), statistics.mean(V)), ("stdev", statistics.pstdev(L), statistics.pstdev(V))):
            drift = abs(d - v) / v * 100 if v else 0
            print(f"  voice {name}: sample {v:.1f} vs draft {d:.1f} ({drift:.0f}% drift){'  <- check rhythm' if drift > 25 else ''}")

    if a.bible:
        bible = open(a.bible, encoding="utf-8").read()
        caps = names_in(body)
        unknown = sorted(w for w in caps if w not in bible)
        print(f"\\nCapitalized names not in the bible: {', '.join(unknown) if unknown else 'none'}")
    return 0


def names_in(body):
    common = {"The", "A", "An", "And", "But", "She", "He", "They", "It", "I", "In", "On", "At", "Then", "When", "What",
              "Her", "His", "We", "You", "No", "Yes", "Not", "If", "So", "There", "This", "That", "Maybe", "Just", "Oh",
              "My", "Was", "For", "With", "As", "Now", "One", "Even", "Still", "Why", "How", "Who", "Where", "Its"}
    found = set()
    for s in sents(body):
        toks = re.findall(r"\\b[A-Z][a-z’'-]{2,}\\b", s)
        for j, t in enumerate(toks):
            t = re.sub(r"[’']s$", "", t)
            if t in common:
                continue
            if j == 0 and s.lstrip("\\"“'‘ ").startswith(t):
                continue  # sentence-initial words are ambiguous
            found.add(t)
    return found


if __name__ == "__main__":
    sys.exit(main())
`,
      },
      {
        path: "templates/story-bible.md",
        content: `# Story Bible — [Title]

## Style guide
- POV / tense:
- Spelling (US/UK), serial comma, numbers:
- Dialogue conventions (thoughts in italics? em dashes?):
- Voice notes (sentence length range, metaphor density):
- Banned words / phrases:

## Characters
### [Name]
- Role / age / appearance (fixed details):
- Voice (speech tics, vocabulary):
- Want / need / secret:
- Relationships:
- CURRENT STATE (location, injuries, knowledge, possessions) — as of Ch __:

## World rules
| Rule | Limits / cost | First shown (ch) |
|---|---|---|

## Places
| Place | Key sensory details | First appears (ch) |
|---|---|---|

## Timeline
| Ch | Day/date | Time | Events |
|---|---|---|---|

## Open threads
| Thread | Opened (ch) | Planned payoff (ch) | Status |
|---|---|---|---|

---

# Scene Brief
| Field | Value |
|---|---|
| Chapter / scene | |
| POV | |
| Location & time | |
| Scene goal | |
| Opposition | |
| Turn / outcome | |
| Value shift | from __ to __ |
| Emotional beat | |
| Reader learns | |
| Setups to plant | |
| Payoffs due | |
| Target words | |

---

# Continuity Log
## Ch [N] — [title]
- Summary (≤100 words):
- New facts:
- Character state changes:
- Threads opened / resolved:
`,
      },
    ],
  },
  {
    slug: "self-publishing-launch-planner",
    title: "Self-Publishing Launch Planner",
    category: "writing-books",
    tagline: "A week-by-week launch plan from 12 weeks out to 30 days after release — ARC team, pricing, ads and newsletter.",
    description: "Plans a self-published book launch end to end: production milestones, ARC and review team, pre-order strategy, pricing and promotions, newsletter and social calendar, Amazon Ads and BookBub setup, and post-launch tracking. Generates a dated task calendar with a bundled script. Use when the user is launching a book on Amazon KDP, IngramSpark or wide, asks for a book launch plan, marketing calendar, or how to get early reviews.",
    tools: ["Amazon KDP","Amazon Ads","BookBub","BookFunnel","MailerLite","Python"],
    tags: ["book launch","self-publishing","book marketing","arc readers","amazon ads","newsletter"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Dated launch calendar (CSV) from T-84 days to T+30",
      "ARC team recruitment and follow-up email sequence",
      "Pricing and promotion plan for launch week",
      "Amazon Ads starter campaign structure",
      "Post-launch KPI dashboard definition",
    ],
    examplePrompts: [
      "My cozy fantasy comes out March 14 on KDP — build my full launch plan",
      "How do I get 30 honest reviews in launch week without breaking Amazon rules?",
      "Create a 12-week marketing calendar for my business book",
    ],
    publishedAt: "2026-09-15",
    body: `# Self-Publishing Launch Planner

A launch is a 16-week project compressed into a few decisive days. Plan backwards from release day, stack the visibility levers (pre-orders, reviews, newsletter, ads, promos) into the same window, and measure what moved the needle for the next book.

## When to use
- The user has a release date (or wants to choose one) for a self-published book.
- The user asks how to get reviews, whether to do pre-orders, KDP Select vs. wide, or how to run launch ads.
- A previous launch flopped and they want a structured plan.

## Inputs to gather
1. Release date (or a target month), formats (ebook, paperback, hardcover, audio).
2. Distribution: KDP Select (exclusive ebook, Kindle Unlimited) or wide (Apple, Kobo, Google Play, B&N via direct or an aggregator like Draft2Digital).
3. Genre and whether it is book 1 of a series (series strategy changes pricing).
4. Existing assets: newsletter size, social following, previous books, ARC readers.
5. Budget for ads and promo sites.
6. What is done: manuscript, editing, cover, formatting, metadata.

## Decision rules
- **Select vs. wide:** Kindle Unlimited is strongest in genres with heavy KU readership (romance, fantasy, thrillers, LitRPG). Wide suits authors with an audience on multiple stores, non-fiction, and long-term catalog plans. A new author in a KU-heavy genre usually starts in Select for 90 days and re-evaluates.
- **Pre-order:** for ebooks, use a 2–6 week pre-order to collect a launch-day spike and set up ads and promos with a live link. Upload the final file well before KDP's deadline (KDP requires the final manuscript a few days before release — check the current window in KDP help); missing it can cost pre-order privileges.
- **Launch price:** fiction book 1 often launches at a discount (e.g. 0.99–2.99 USD) to maximize rank and reviews, then rises; non-fiction tends to hold a value price. Note KDP royalty tiers depend on price bands — verify the current 35%/70% rules for the marketplace.
- **Series:** if book 2 exists or is close, the launch is the series launch — schedule book 2 within 60–90 days.

## Workflow
1. **Generate the calendar.** Run \`python scripts/launch_calendar.py --release 2027-03-14 --ads-budget 300 --kdp-select --csv launch.csv\` to produce dated tasks from T-84 to T+30. Adjust for completed items.
2. **Production gate (T-84 to T-35):** final edit and proofread, cover (ebook + full wrap once page count is known), interior formatting, ISBNs if needed, metadata and keywords (use a KDP metadata skill), A+ Content design, author page.
3. **ARC / review team (T-60 to T+14):** recruit from newsletter, readers of comps (genre Facebook groups, BookSirens, Booksprout, NetGalley via co-op), and social. Deliver via BookFunnel or similar. Rules: reviews must be honest and unbiased; never pay for reviews, offer anything conditional on a positive review, or ask family/close friends to review (Amazon may remove them). Send 3 reminders: on release day, T+3, T+10. Expect a portion of ARC readers not to review; recruit roughly 2–3x the review count you hope for.
4. **Newsletter sequence:** cover reveal (T-42), first chapter (T-28), pre-order reminder (T-7), launch day, last call for launch price (T+5), thank-you plus reviews ask (T+14). Offer a reader magnet if the list is under 1,000.
5. **Promotions:** apply to BookBub Featured Deals early (competitive, often rejected for new releases — apply anyway for later), and stack smaller promo newsletters across launch week rather than on a single day to sustain rank. In KDP Select, Kindle Countdown Deals or free days are options after the first 30 days.
6. **Amazon Ads starter structure:** one auto campaign (low bids), one keyword campaign (20–50 reader phrases and comp author/title terms where permitted), one product-targeting campaign (comp ASINs). Start with a daily budget the user can sustain for 30 days; review search-term reports weekly; pause terms with spend above roughly 2x book price and no sales; harvest converting terms into exact match.
7. **Social and content:** 3 pillars — behind the book, reader-facing (tropes, quotes, aesthetics), and launch proof (countdowns, reader photos). Short-form video on BookTok/Reels works for genre fiction; LinkedIn and podcasts for business books.
8. **Post-launch (T+1 to T+30):** daily rank and sales check for the first week, weekly after. Raise price per plan. Ask for reviews in back matter (book 2 link + review request). Write a launch retrospective: what drove sales spikes, cost per sale, review count.

## Output format
\`\`\`
## Strategy summary (Select/wide, pre-order, launch price, series plan)
## Calendar (table or CSV: date, T-day, workstream, task, owner, done)
## ARC plan + 4 email templates
## Promo stack (date, site, cost, status)
## Ads plan (campaigns, budgets, review cadence, kill rules)
## KPIs (rank, units, KENP pages, reviews, list growth, ad ACOS)
\`\`\`

## Quality checklist
- Every task has a date and an owner; nothing critical lands in the final week (cover, formatting, metadata).
- Review solicitation complies with Amazon's community guidelines — no incentives for positive reviews.
- Ads budget is sustainable for 30 days, with written kill rules.
- Plan works with the actual audience size (a 50-subscriber list needs a different plan than 5,000).
- Pricing plan includes the date the price changes.

## Pitfalls to avoid
- Launching with no reviews and no newsletter, relying on ads alone.
- Uploading the final pre-order file at the last minute.
- One giant promo day followed by silence; rank decays quickly.
- Spending more on ads than a single book can earn back — read-through to later books justifies higher spend, a standalone does not.
- Counting on guaranteed results; present all expectations as ranges, never promises.

## Example
Input: "Cozy fantasy, book 1 of 3, release March 14 2027 on KDP, newsletter 180 subscribers, $300 ads budget, cover and edit done."

Start of output:
> **Strategy summary:** KDP Select for the first 90 days (cozy fantasy readers use Kindle Unlimited heavily — verify in your top 20 comps how many are in KU); ebook pre-order from Feb 14 (28 days); launch at 2.99 USD, list price 4.99 from T+8; book 2 targeted within 60–90 days, so the 30-day ads review judges read-through, not just book 1 profit.
>
> **Audience reality:** 180 subscribers will not carry rank alone → recruit 60–90 ARC readers (2–3× the 30 reviews you hope for) via BookSirens/Booksprout and two cozy-fantasy reader groups, starting T-60 (Jan 13).
>
> | Date | T-day | Workstream | Task |
> |---|---|---|---|
> | 2026-12-20 | T-84 | production | Lock final manuscript for proofread (already done → mark complete) |
> | 2027-01-31 | T-42 | newsletter | Cover reveal email + social posts |
> | 2027-03-04 | T-10 | production | Upload final ebook file well ahead of the KDP pre-order deadline |
`,
    files: [
      {
        path: "scripts/launch_calendar.py",
        content: `#!/usr/bin/env python3
"""Generate a dated self-publishing launch calendar.

Usage:
    python launch_calendar.py --release 2027-03-14 [--kdp-select] [--ads-budget 300] [--preorder-days 28] [--csv launch.csv]
"""
import argparse
import csv
import datetime as dt
import sys

TASKS = [
    (-84, "production", "Lock final manuscript for copyedit/proofread", "author"),
    (-77, "production", "Brief cover designer (ebook + print wrap) with comps", "author"),
    (-70, "metadata", "Draft title/subtitle, 7 keywords, 3 categories, description", "author"),
    (-63, "production", "Proofread complete; start interior formatting", "formatter"),
    (-60, "arc", "Open ARC team sign-up (newsletter, groups, ARC platforms)", "author"),
    (-56, "production", "Final page count known; order full-wrap cover", "designer"),
    (-49, "marketing", "Build launch assets: mockups, quote graphics, video hooks", "author"),
    (-42, "newsletter", "Cover reveal email + social posts", "author"),
    (-42, "promo", "Apply to BookBub Featured Deal / book promo sites for launch week", "author"),
    (-35, "production", "Order printed proof copy; check spine, margins, bleed", "author"),
    (-30, "arc", "Send ARC copies via BookFunnel; share review guidelines (honest reviews only)", "author"),
    (-28, "newsletter", "Send first chapter / excerpt email", "author"),
    (-21, "metadata", "Set up author page, A+ Content, series page", "author"),
    (-14, "ads", "Prepare Amazon Ads campaigns (auto, keyword, product targeting) in draft", "author"),
    (-10, "production", "Upload final ebook file well ahead of the KDP pre-order deadline", "author"),
    (-7, "newsletter", "Pre-order reminder email", "author"),
    (-3, "arc", "ARC reminder: book goes live in 3 days", "author"),
    (0, "launch", "LAUNCH: verify all store links, formats linked, price correct", "author"),
    (0, "newsletter", "Launch-day email + social posts", "author"),
    (0, "ads", "Activate Amazon Ads campaigns", "author"),
    (0, "arc", "ARC reminder #1: reviews can now be posted", "author"),
    (1, "tracking", "Record rank, units, KENP, reviews (daily for 7 days)", "author"),
    (3, "arc", "ARC reminder #2", "author"),
    (5, "newsletter", "Last call for launch price email", "author"),
    (7, "ads", "First search-term review: pause non-converters, harvest winners", "author"),
    (8, "pricing", "Raise price to regular list price (if launch discount)", "author"),
    (10, "arc", "ARC reminder #3 (final)", "author"),
    (14, "newsletter", "Thank-you email + review request + next-book tease", "author"),
    (14, "ads", "Weekly ads review; adjust bids", "author"),
    (21, "ads", "Weekly ads review; adjust bids", "author"),
    (30, "tracking", "Launch retrospective: what drove sales, cost per sale, lessons", "author"),
]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--release", required=True, help="Release date YYYY-MM-DD")
    ap.add_argument("--preorder-days", type=int, default=28)
    ap.add_argument("--kdp-select", action="store_true", help="Enrolled in KDP Select (exclusive)")
    ap.add_argument("--ads-budget", type=float, default=0.0, help="Total ads budget for the first 30 days")
    ap.add_argument("--csv")
    a = ap.parse_args()
    try:
        release = dt.date.fromisoformat(a.release)
    except ValueError:
        print("--release must be YYYY-MM-DD", file=sys.stderr)
        return 1

    tasks = list(TASKS)
    if a.preorder_days > 0:
        tasks.append((-a.preorder_days, "launch", f"Open ebook pre-order ({a.preorder_days} days)", "author"))
    if a.kdp_select:
        tasks.append((31, "promo", "Eligible window: plan a Kindle Countdown Deal or free days (KDP Select)", "author"))
    else:
        tasks.append((-28, "launch", "Set up wide retailers (Apple, Kobo, Google Play, B&N) or aggregator", "author"))
    if a.ads_budget > 0:
        daily = a.ads_budget / 30
        tasks.append((0, "ads", f"Daily ads budget cap ~{daily:.2f} (total {a.ads_budget:.0f} over 30 days)", "author"))
    tasks.sort(key=lambda t: (t[0], t[1]))

    today = dt.date.today()
    rows = []
    for offset, stream, task, owner in tasks:
        d = release + dt.timedelta(days=offset)
        status = "OVERDUE" if d < today and offset < 0 else ""
        rows.append({"date": d.isoformat(), "weekday": d.strftime("%a"), "t_day": f"T{offset:+d}",
                     "workstream": stream, "task": task, "owner": owner, "status": status})

    for r in rows:
        print(f"{r['date']} {r['weekday']} {r['t_day']:>5}  {r['workstream']:<11} {r['task']} {r['status']}")
    if a.csv:
        with open(a.csv, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
            w.writeheader()
            w.writerows(rows)
        print(f"\\nWrote {len(rows)} tasks to {a.csv}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
`,
      },
    ],
  },
];

export default skills;
