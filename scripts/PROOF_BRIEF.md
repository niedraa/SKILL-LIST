# Proof brief: show, with real evidence, what every skill does

SkillList sells Claude Skills at €2.99. Every skill page gets a **Proof** section: a real run of the skill on sample input, presented as numbered exhibits (terminal run, input file, output files, renders/screenshots, before/after). This is the main reason a visitor buys, so it must be **concrete, impressive and 100% genuine**.

The reference example (read it first) is `public/proof/blender-procedural-buildings/proof.json`, with its two images. Match that level of specificity.

## Non-negotiable honesty rules

1. **Everything shown was actually produced by a run you did.**
   - Terminal output is pasted from the real run.
   - Output files are the real files.
   - Images are real renders, plots of the real numbers, or screenshots of real output.
   - Never type output by hand, "improve" numbers or mock up a result.
   - You may trim long output, but mark the gap with a line `… (N lines omitted)` and keep what remains verbatim.
2. **Script skills (method `script`).** Run the bundled scripts exactly as the SKILL.md documents, on sample input you create. If the skill also needs Claude's judgement (writing the report from the script output), do that part yourself by following the SKILL.md, and use method `script+claude`.
3. **Instruction-only skills (method `claude`).** You are Claude.
   - Read the **full** SKILL.md.
   - Take one of the skill's `examplePrompts` plus a realistic sample input.
   - Follow the skill's workflow and output format exactly, and produce the deliverable. That deliverable is the proof.
   - The summary must say plainly that Claude produced it by following the skill.
4. **Sample inputs are fictional and must say so** ("synthetic 90-day GA4 export", "demo store Northwind Coffee").
   - Never present a real company as a client.
   - Never claim real-world results (rankings, revenue, conversions) — only what the run itself produced.
   - Emails must use `@example.com`.
   - No real people's personal data.
5. **No third-party UI look-alikes.** Don't fake Google, Amazon, X or Figma screenshots or put brand logos into images. Showing a screenshot of an HTML page that the skill itself generated is fine.
6. **No secrets, no machine paths.** Show commands with relative paths (`scripts/x.py`, `out/report.csv`). The validator rejects `/tmp/claude-…`, `/home/user/` and `/root/`.
7. If something genuinely cannot run here (needs a paid API key, a GPU, proprietary software), say so in `limitations`. Then prove what *can* be run: the script's offline or dry-run mode, a mock client, a smaller input.

## Files you write

Only `public/proof/<slug>/` for the slugs you own:

- `proof.json`, following the `ProofDoc` type in `src/lib/proof-types.ts` (read it).
- 0–3 images (`.webp`, ≤ 200 KB, ≤ 2000 px), named in kebab-case.
- No other files: the validator rejects stray files.

**Bug fixes.** You may fix a bundled script that is genuinely broken, but only inside your own category files `src/content/skills/<category>.ts`.
- Keep the escaping correct (backticks, `${`, backslashes).
- Then run `npx tsx scripts/validate-content.ts <your categories>`.
- Do not run `scripts/export-content.ts`; the lead runs it. Work from your fixed copy.

## The ProofDoc, field by field

- `headline` (≤ 90 chars). Past-tense, concrete claim with numbers from the run. Examples:
  - "Clustered 1,240 keywords into 86 SERP-overlap groups in 4 s"
  - "Turned a 9-minute interview into 3 vertical clips with burned-in captions"
- `summary` (≤ 280 chars). What was given, what was run, what came out.
- `method`, `environment` (versions), and `input` (≤ 200 chars, says "synthetic"/"demo" when it is).
- `stats`: 0–4 numbers measured in this run.
  - Labels ≤ 28 chars, values ≤ 18 chars ("37 issues", "4.2 s", "AA 4.9:1").
  - No vanity numbers you didn't measure.
- `items`: **3–6 exhibits** telling the story **input → run → output**. Kinds:
  - `file`, role `input`: an excerpt of the sample input (CSV, brief, code…). `lang` is `csv`, `markdown`, `json`, `python`, `text`, etc. Set `elided: true` when excerpted. A CSV renders as a table, markdown as formatted text.
  - `terminal`, role `run`: the exact `command`, the real `output` (≤ 90 lines) and `durationMs` if you timed it.
  - `file`, role `output`: the deliverable (report, generated code, copy, JSON…), ≤ 160 lines.
  - `image`, role `output`: renders, charts plotted from the run's real numbers, screenshots of generated HTML/UI. Max 3. Give `width`/`height` exactly as printed by the tools below.
  - `compare`: before/after — the most persuasive exhibit for copy, prompts, refactors, configs, Dockerfiles, metadata… Content must be the real before (your sample) and the real after (the output).
- `cover`: index of the most impressive exhibit (an image if you have one).
- `limitations`: optional, honest, one or two sentences.

Aim for at least **one visual exhibit (image) whenever the output is visual or can be honestly visualised**:
- 3D renders and UI screenshots;
- charts of real analysis results, plotted with `scripts/proof/proof.mplstyle`;
- generated HTML pages, emails or components rendered in Chromium;
- thumbnails and contact sheets of real frames;
- timelines and calendars rendered from real output.

When the output is text, prefer `compare` and well-chosen `file` exhibits over a forced image.

## Tools available

- **Unpack a skill:** `node scripts/proof/extract-skill.mjs <slug> <dir>` writes SKILL.md plus the bundled files (read the SKILL.md fully!).
- **Python environments:**
  - `/tmp/claude-0/s/618503206717/scratchpad/venv/bin/python` has pandas, matplotlib, scipy and Pillow.
  - `/tmp/claude-0/s/618503206717/scratchpad/bpyenv/bin/python` has Blender 5.3 as the `bpy` module. Run `python script.py -- --args`; it behaves like `blender -b -P`. Use Cycles CPU at low samples.
  - Create a venv in your own scratch folder if you need more packages (pip works).
  - System Python is 3.13; ffmpeg and ImageMagick are installed.
- **Node:** run npm installs only inside your own scratch folder, never in the repo.
- **Browser:** Chromium + Playwright work from any directory.
- **Screenshot an HTML file into a WebP:** `node scripts/proof/shoot.mjs out/page.html public/proof/<slug>/page.webp --w 1280 --h 800 [--full] [--selector "#x"]`.
- **Convert any PNG/JPG:** `node scripts/proof/to-webp.mjs in.png public/proof/<slug>/name.webp [--max 1600]`. It prints `WxH size`; copy W and H into proof.json.
- **Charts:**

  ```python
  plt.style.use("scripts/proof/proof.mplstyle")
  ```

  Ink-on-paper palette. Save as PNG at 160 dpi, then run to-webp.
- **Validate:** `npx tsx scripts/export-proofs.ts <slug> [<slug>…]`. It must print `✓ N proof(s) valid`; it checks schema, sizes, image dimensions, secrets, emails and paths.

Work in your own scratch folder: `/tmp/claude-0/s/618503206717/scratchpad/proof-<your-group>/`. Run commands from the repo root `/home/user/SKILL-LIST` when using the helper scripts.

## Quality bar (what makes a visitor buy)

- Specific beats generic: real counts, real filenames, real thresholds from the run.
- Show the hard part the skill solves: the flagged bug, the fixed contrast pair, the cannibalised keyword, the miskeyed quiz item.
- A good sample input contains the problems the skill is meant to catch (planted issues are fine, but say so in `input`).
- Captions explain why the exhibit matters, in one sentence.
- Keep everything in English.

## Report back

When all your slugs validate, reply with a short list: each slug, its method, exhibit count, image count, the headline, and anything you could not run or had to fix.
