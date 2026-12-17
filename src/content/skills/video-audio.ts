import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "youtube-script-retention-editor",
    title: "YouTube Script & Retention Editor",
    category: "video-audio",
    tagline: "Write and tighten YouTube scripts built for retention — hooks, pacing, open loops and B-roll cues.",
    description:
      "Writes and edits YouTube video scripts for viewer retention: packaging-first ideation (title and thumbnail promise), 30-second hooks, structure with open loops and payoffs, pattern interrupts, B-roll and on-screen text cues, and a retention-graph diagnosis of existing videos. Use when the user asks to write a YouTube script, improve a hook, fix audience retention drop-offs, or turn notes into a video script.",
    tools: ["YouTube Studio", "Google Docs", "Notion"],
    tags: ["youtube", "scriptwriting", "retention", "hooks", "content creation"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Title and thumbnail promise options aligned with the script",
      "Full two-column script (voice + visuals) with timestamps",
      "Hook variants (3) for the first 30 seconds",
      "Retention diagnosis and edit list for existing videos",
      "Line-by-line timing sheet with words to cut or add (script_timing.py)",
    ],
    examplePrompts: [
      "Write a 10-minute YouTube script about how I built a SaaS in 30 days.",
      "My videos lose 45% of viewers in the first 30 seconds. Rewrite this intro.",
      "Here's my retention graph data and transcript — where and why do people leave?",
    ],
    publishedAt: "2026-01-15",
    featured: true,
    body: `# YouTube Script & Retention Editor

Write scripts where every line earns the next 10 seconds of attention. The title and thumbnail make a promise; the script delivers it fast, then keeps creating reasons to stay.

## When to use
- New video scripts (tutorials, essays, stories, reviews, listicles, vlogs with voiceover).
- Rewriting intros and fixing drop-offs found in YouTube Studio's audience retention report.
- Converting a blog post, notes or a livestream into a scripted video.

## Inputs to gather
1. Topic and target viewer (what they already know, why they would click).
2. Planned title and thumbnail idea (or ask to generate them first).
3. Target length and format (talking head, faceless voiceover, screen recording).
4. The creator's voice: 1-2 past scripts or transcripts, banned phrases.
5. For edits: transcript with timestamps and retention data (key moments: intro retention at 30s, dips, spikes).

## Workflow
1. **Package first.** Write 5 title options (under ~60 characters where possible, specific, curiosity plus clarity) and 3 thumbnail concepts (one focal subject, 0-4 words of text that complement rather than repeat the title). Pick the strongest promise; the script must pay it off.
2. **Hook (0-30s).** Structure:
   - Line 1 confirms the click: restate the promise in different words, show the payoff visually if possible.
   - Raise the stakes or tension (what is at risk, what is surprising, what most people get wrong).
   - Establish credibility in one line (result, experience) only if needed.
   - Preview the path with an open loop ("and the third one is the one nobody talks about").
   No logo intros, no "hey guys welcome back", no long context. Write 3 hook variants.
3. **Structure the body.** Choose: list (ranked, best last or best first with escalating stakes), story (setup, conflict, turning point, resolution), tutorial (result shown first, then steps), or argument (claim, evidence, counterpoint, conclusion). Each segment: mini-hook, value, transition that opens the next question.
4. **Retention devices** every 30-60 seconds: open loops closed later, pattern interrupts (visual change, B-roll, graphic, location/angle change, sound cue), concrete examples and numbers, re-hooks before likely drop-off points ("but this is where it went wrong").
5. **Tighten.** Cut setup that does not change understanding; prefer short spoken sentences; remove hedges and repetition; read aloud test (~150 words per minute for conversational delivery; adjust to the creator's pace — measure it from one of their past videos: transcript words / minutes). Run \`python scripts/script_timing.py script.md --wpm <pace> --target mm:ss\` on the two-column script: it reads only the Voice column, counts numbers as spoken words, adds pause marks, prints a start time per line (paste into the Time column), flags lines over 25 words and stretches over 90 s with no visual change, and says how many words to cut or add.
   - "But/therefore" test between beats: if two consecutive segments connect with "and then", the second has no reason to exist yet — rewrite the transition so it raises a question ("but that meant...") or answers one ("so...").
   - Callback the hook: the last 20% of the video should explicitly refer back to the opening promise, so viewers who stayed feel the loop close.
6. **Visual layer.** Two-column script: left = voice, right = visuals (A-roll, B-roll, screen capture, on-screen text, SFX). Every 5-10 seconds something on screen should change for fast-paced formats.
7. **Ending.** Deliver the final payoff, then end quickly. Point to one specific next video (end screen) with a reason to watch it; avoid "that's it for today" signals that trigger exits before the end screen.
8. **Diagnose existing videos** (when data provided):
   - Intro retention at 30s below the channel's usual: hook mismatch with packaging or slow start.
   - Sharp drop at a specific moment: tangent, sponsor read, repeated point, confusing visual.
   - Gradual steep decline: pacing too slow or promise already delivered too early.
   - Spikes: rewatched moments; reuse that style.
   Output timestamped edit instructions (cut, tighten, add B-roll, move segment).

## Output format
\`\`\`
## Packaging
Titles (5) | Thumbnail concepts (3) | Chosen promise
## Hook variants (A, B, C)
## Script
| Time | Voice | Visuals / text / SFX |
## Retention notes (where re-hooks and interrupts are placed)
## Word count and estimated runtime
\`\`\`
Use \`templates/two-column-script.md\` as the layout.

## Quality checklist
- The promise from title/thumbnail is addressed within the first 15 seconds.
- At least one open loop introduced in the hook and closed later.
- No segment longer than ~90 seconds without a change in visual or energy.
- Runtime estimate within 10% of the target.
- The ending pays off the promise and links to a specific next video.

## Pitfalls to avoid
- Clickbait the video does not deliver (hurts satisfaction and long-term reach).
- Front-loading context ("before we start, a bit of background").
- Writing for reading instead of speaking (long sentences, parentheticals).
- Generic CTAs mid-video that interrupt momentum.
- Copying the creator's competitors' phrasing instead of their own voice.

## Example
Input: "My videos lose 45% of viewers in the first 30 seconds. Here's the intro of 'I built a SaaS in 30 days': 'Hey guys, welcome back to the channel! Before we start, don't forget to subscribe. So a few months ago I was thinking about side projects...'"

Expected output (beginning):
\`\`\`
## Diagnosis
0:00-0:12 is channel housekeeping and backstory; the title promised a 30-day build and a result, and neither
appears until 1:40. Viewers who clicked for the result have no reason to stay.

## Hook variants
A (result first)
| 0:00 | Thirty days ago this app didn't exist. This week it made fifteen hundred dollars. | Stripe dashboard, numbers ticking |
| 0:06 | But on day twelve I almost deleted the whole thing. | Hard cut: empty terminal, error log |
| 0:11 | Here's every decision, including the one I'd never make again. | Day-by-day timeline graphic, 30 dots |
B (mistake first) ...
C (challenge framing) ...

Retention notes: open loop "day twelve" is closed at ~6:30; re-hook before the tech-stack section (typical dip).
\`\`\`
`,
    files: [
      {
        path: "templates/two-column-script.md",
        content: `# <Video title>
Target length: <mm:ss> | Format: <talking head / voiceover / screen> | Promise: <one sentence>

## Hook (0:00-0:30)
| Time | Voice | Visuals / on-screen text / SFX |
|---|---|---|
| 0:00 | <line that confirms the click> | <payoff shot / bold visual> |
| 0:05 | <stakes / surprise> | <B-roll> |
| 0:15 | <credibility, optional> | <proof screenshot> |
| 0:22 | <open loop + path preview> | <list graphic> |

## Segment 1: <name> (mini-hook -> value -> transition)
| Time | Voice | Visuals |
|---|---|---|

## Segment 2: <name>
| Time | Voice | Visuals |
|---|---|---|

## Payoff and ending
| Time | Voice | Visuals |
|---|---|---|
| | <final payoff, close open loop> | |
| | <reason to watch next video> | End screen: <video> |

Word count: <n> | Estimated runtime at <wpm> wpm: <mm:ss>
`,
      },
      {
        path: "scripts/script_timing.py",
        content: `#!/usr/bin/env python3
"""Estimate spoken runtime and timecodes for a script. Standard library only.

python script_timing.py script.md [--wpm 150] [--target 10:00] [--column Voice] [--csv timing.csv]

Input: a Markdown two-column script (a table whose header has a "Voice", "VO" or "Narration" column;
only that column is timed) or plain text (each non-empty line or paragraph is one unit).
Headings (# ...) start a new section. Pause marks add silence: "/" = 0.3 s, "//" = 0.8 s,
"[pause 2s]" or "[beat]" (= 1 s). Numbers are counted as the words a speaker says ("2026" -> 2 words,
"$1,500" -> 3), which matters for narration-heavy scripts.

Prints a start timecode per line, section totals, total runtime vs target, and flags lines over
25 words (hard to say in one breath) and sections over 90 s without a visual cue in the table.
"""
import argparse
import csv
import re
import sys

PAUSE_RE = re.compile(r"\\[(?:pause\\s*(\\d+(?:\\.\\d+)?)\\s*s|beat)\\]", re.I)


def spoken_words(text: str) -> float:
    text = PAUSE_RE.sub(" ", text)
    text = re.sub(r"\\*\\*|__|\\*|_|\`", "", text)
    words = 0.0
    for tok in re.findall(r"[$€£]?\\d[\\d,.]*%?|[A-Za-zÀ-ÿ'’-]+", text):
        if tok[0].isdigit() or tok[0] in "$€£":
            digits = re.sub(r"\\D", "", tok)
            n = 1 if len(digits) <= 2 else 2 if len(digits) <= 4 else 3
            n += 1 if tok[0] in "$€£" or tok.endswith("%") else 0
            words += n
        else:
            words += 1
    return words


def pauses(text: str) -> float:
    t = 0.0
    for m in PAUSE_RE.finditer(text):
        t += float(m.group(1)) if m.group(1) else 1.0
    stripped = PAUSE_RE.sub("", text)
    stripped = re.sub(r"https?://\\S+", "", stripped)
    t += stripped.count("//") * 0.8
    t += (stripped.count("/") - 2 * stripped.count("//")) * 0.3
    return t


def tc(seconds: float) -> str:
    s = int(round(seconds))
    return f"{s // 60}:{s % 60:02d}"


def parse(path, column):
    units, section, col_idx, visual_idx = [], "Intro", None, None
    for raw in open(path, encoding="utf-8"):
        line = raw.rstrip("\\n")
        if line.startswith("#"):
            section = line.lstrip("#").strip() or section
            col_idx = None
            continue
        if line.strip().startswith("|"):
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if col_idx is None:
                names = [c.lower() for c in cells]
                wanted = [column.lower()] if column else ["voice", "vo", "narration", "voiceover", "vo (with / pauses and emphasis)"]
                for i, n in enumerate(names):
                    if any(n == w or n.startswith(w) for w in wanted):
                        col_idx = i
                        break
                visual_idx = next((i for i, n in enumerate(names) if n.startswith("visual")), None)
                continue
            if set("".join(cells)) <= set("-: "):
                continue
            if col_idx is not None and col_idx < len(cells) and cells[col_idx]:
                visual = cells[visual_idx] if visual_idx is not None and visual_idx < len(cells) else ""
                units.append((section, cells[col_idx], visual))
            continue
        if line.strip() and not line.strip().startswith(("Target", "Word count", "---")):
            units.append((section, line.strip(), ""))
    return units


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--wpm", type=float, default=150)
    ap.add_argument("--target", help="mm:ss")
    ap.add_argument("--column")
    ap.add_argument("--csv")
    a = ap.parse_args()
    units = parse(a.path, a.column)
    if not units:
        sys.exit("No spoken lines found (is there a Voice/VO column or plain text?)")
    t, rows, sections, warnings = 0.0, [], {}, []
    since_visual, last_section = 0.0, None
    for section, text, visual in units:
        w = spoken_words(text)
        dur = w / a.wpm * 60 + pauses(text)
        rows.append((tc(t), section, round(w), round(dur, 1), text))
        sections[section] = sections.get(section, 0.0) + dur
        if w > 25:
            warnings.append(f"{tc(t)} line has {round(w)} words — split it for breath and pacing")
        if section != last_section:
            since_visual, last_section = 0.0, section
        since_visual = 0.0 if visual else since_visual + dur
        if since_visual > 90:
            warnings.append(f"{tc(t)} over 90 s without a visual change noted in '{section}'")
            since_visual = 0.0
        t += dur
    print(f"{'start':>6}  {'words':>5}  {'sec':>5}  line")
    for start, section, w, d, text in rows:
        print(f"{start:>6}  {w:>5}  {d:>5}  {text[:80]}")
    print("\\nSections:")
    for s, d in sections.items():
        print(f"  {tc(d):>6}  {s}")
    total_words = sum(r[2] for r in rows)
    print(f"\\nTotal: {total_words} spoken words, about {tc(t)} at {a.wpm:.0f} wpm (pauses included)")
    if a.target:
        m, s = a.target.split(":")
        target = int(m) * 60 + int(s)
        diff = t - target
        pct = diff / target * 100
        verdict = "within 10%" if abs(pct) <= 10 else ("too long: cut about %d words" % (diff / 60 * a.wpm) if diff > 0 else
                                                      "too short: add about %d words" % (-diff / 60 * a.wpm))
        print(f"Target {a.target}: {pct:+.0f}% -> {verdict}")
    for w in warnings:
        print("WARN", w)
    if a.csv:
        with open(a.csv, "w", newline="", encoding="utf-8") as f:
            cw = csv.writer(f)
            cw.writerow(["start", "section", "words", "seconds", "text"])
            cw.writerows(rows)
        print(f"Wrote {a.csv}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "davinci-resolve-editing-workflow",
    title: "DaVinci Resolve Editing Workflow",
    category: "video-audio",
    tagline: "A pro DaVinci Resolve pipeline from ingest to delivery — proxies, color, Fairlight loudness and scripted render queues.",
    description:
      "Plans and runs efficient DaVinci Resolve post-production: project and media organization, proxy or optimized media, editing on the Cut and Edit pages, color management and node structure on the Color page, Fairlight audio to loudness targets, Deliver presets for YouTube and social, and Python scripting of render queues. Use when the user asks for a DaVinci Resolve workflow, color grading steps, export settings, or to automate Resolve renders.",
    tools: ["DaVinci Resolve", "DaVinci Resolve Studio", "Python", "Fairlight", "FFmpeg"],
    tags: ["davinci resolve", "video editing", "color grading", "post-production", "fairlight"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Project setup and folder/bin structure",
      "Page-by-page workflow checklist (Media to Deliver)",
      "Color node tree template and color management settings",
      "Delivery specs per platform, a render-queue script and an automated render QC script",
    ],
    examplePrompts: [
      "Set up a DaVinci Resolve workflow for a weekly YouTube show shot on Sony S-Log3.",
      "What node structure should I use for color grading interviews?",
      "Write a script that queues renders for every timeline in my Resolve project.",
    ],
    publishedAt: "2026-02-12",
    body: `# DaVinci Resolve Editing Workflow

Run Resolve projects like a post house: consistent organization, decisions made once in settings rather than per clip, and repeatable delivery. Covers the free version and Studio (Studio-only features are marked).

## When to use
- Setting up a recurring editing pipeline (YouTube, podcasts, client work).
- Color pipeline questions (log footage, color management, node trees).
- Export/delivery settings and automating renders.

## Inputs to gather
1. Camera(s), codec, resolution, frame rate, and log profile (S-Log3, V-Log, C-Log, BRAW, iPhone Apple Log, Rec.709).
2. Computer (GPU, OS) and storage layout.
3. Deliverables: platforms, resolutions, aspect ratios, loudness targets, deadlines.
4. Resolve version (free or Studio) and collaborators.

## Workflow
### 1. Project setup
- Set timeline resolution and frame rate BEFORE importing (frame rate cannot be changed after timelines exist). Match the main camera frame rate.
- Color management: Project Settings > Color Management > Color science "DaVinci YRGB Color Managed", preset "SDR" (or "HDR" if delivering HDR); set input color space per clip (or let Resolve read camera metadata) and output color space Rec.709 Gamma 2.4 (or Rec.709-A on Mac when viewing on Apple displays and delivering to web — explain the trade-off).
- Working folders: Project Settings > Master Settings > Working Folders (cache and gallery on a fast SSD).
- Bins: 01_Footage (by camera/day), 02_Audio, 03_Music, 04_Graphics, 05_Timelines, 06_Exports. Use Smart Bins for keywords.

### 2. Media and performance
- Heavy codecs (H.265 10-bit 4:2:2, long-GOP 4K+) on modest machines: generate proxies (Media Pool > right-click > Generate Proxy Media; ProRes Proxy or DNxHR LB) or Optimized Media. Toggle Playback > Proxy Handling to switch.
- Render Cache "Smart" for effects-heavy timelines.
- Sync dual-system audio: select clips > right-click > Auto Sync Audio > Based on Waveform.

### 3. Editing (Cut / Edit page)
- Assembly on the Cut page (Source Tape, Sync Bin for multicam), refine on the Edit page.
- Track layout convention: V1 A-roll, V2 B-roll, V3 graphics/titles, V4 adjustment clips; A1-A2 dialogue, A3 SFX, A4 music.
- Use markers by color (red = fix, blue = B-roll needed, green = approved) and Timeline > Find Gaps before handoff.
- Duplicate timelines with version suffixes (_v01, _v02) before major changes.

### 4. Color (Color page)
Node tree template (serial unless noted):
1. Input/denoise (Studio: Spatial/Temporal NR) — only if needed, before grading.
2. Exposure/white balance (primaries: Offset for overall, Lift/Gamma/Gain, or HDR wheels).
3. Contrast/curves.
4. Saturation and color balance.
5. Secondaries: skin (qualifier + window, keep skin near the vectorscope skin-tone line), sky, distractions.
6. Look (parallel or layer node; film emulation LUT at reduced Key Output Gain if used).
7. Output: vignette, grain, final trims.
Use Shared Nodes or Group grading (pre-clip / post-clip) to apply camera corrections across clips. Check scopes (waveform, parade, vectorscope) on a calibrated or at least consistent display. Keep legal levels unless the platform expects full range.

### 5. Audio (Fairlight)
- Dialogue chain: high-pass ~80 Hz, noise reduction (Studio: Voice Isolation), EQ to taste, compressor (2:1-4:1), de-esser, limiter on the bus.
- Target loudness for web (YouTube, Spotify-style normalization): around -14 LUFS integrated, true peak at or below -1 dBTP. Broadcast deliverables follow their spec (EBU R128: -23 LUFS; ATSC A/85: -24 LKFS). Use the Loudness meter on the main bus.
- Music ducking: sidechain compressor or automation, music bed roughly 15-20 dB under dialogue.

### 6. Deliver
- YouTube: H.264 or H.265, matching frame rate, 4K if source allows (YouTube allocates higher bitrate to 4K uploads), audio AAC 320 kbps 48 kHz.
- Social vertical: create a separate 1080x1920 timeline (Timeline > Timeline Settings, uncheck "Use Project Settings") and reframe; Studio offers Smart Reframe.
- Masters: ProRes 422 HQ or DNxHR HQX for archive.
- Save custom render presets; queue all timelines and render overnight.
- Verify every render automatically: \`bash scripts/export_qc.sh render.mp4 --res 3840x2160 --fps 23.976 --lufs -14 --tp -1\` checks codec, resolution, frame rate, loudness, true peak, black segments, silences and frozen frames with ffmpeg, and exits non-zero on failure.
- Gamma shift check on Mac: if a Rec.709 Gamma 2.4 export looks brighter/washed out in QuickTime or browsers than in Resolve, that is the 2.4 vs display-gamma mismatch, not a render bug. Decide once per project (tag Rec.709-A, or grade on a calibrated 2.4 reference and accept the web shift) and write the decision in the setup sheet.

### 7. Automation
\`scripts/resolve_render_queue.py\` uses Resolve's Python scripting API to add a render job for every timeline in the current project using a saved preset, then starts rendering. Run it from Workspace > Scripts (place it in the Resolve Scripts folder) or externally with the scripting environment variables set (see the comments in the script). External scripting requires Resolve Studio; the in-app Scripts menu works in both.

## Output format
1. Setup sheet (project settings values).
2. Page-by-page checklist tailored to the user's footage.
3. Node tree and audio chain.
4. Delivery table (platform, codec, resolution, frame rate, bitrate/quality, audio, loudness).

## Quality checklist
- Timeline frame rate, resolution and colour management set before the first edit (values recorded in the setup sheet).
- Every clip has the correct input colour space; no LUT applied before exposure/white balance.
- Scopes, not the viewer, confirm levels: no unintended clipping on the waveform, skin tones near the skin-tone line.
- Main bus loudness meets the deliverable spec (e.g. -14 LUFS integrated, true peak at or below -1 dBTP for web) and \`scripts/export_qc.sh\` passes on each render.
- Render queue contains every deliverable with the right preset, file name and version suffix.
- Project archive (Project Manager > Export Project, or Media Management for footage) made before deleting cache or proxies.

## Pitfalls to avoid
- Starting edits before setting frame rate and color management.
- Applying LUTs designed for a different log profile or before exposure correction.
- Grading on an uncalibrated laptop screen with night shift / true tone on.
- Exporting with "Data levels" mismatches causing washed-out blacks.
- Rendering in place of proper delivery codecs for the web (e.g. uploading ProRes 422 HQ when bandwidth is limited — fine for quality, slow for upload).

## Example
Input: "Set up a DaVinci Resolve workflow for a weekly YouTube show shot on Sony S-Log3 (FX30, 4K 23.976, XAVC S-I) and a Zoom H6 for audio. M2 MacBook Pro, Resolve Studio."

Expected output (beginning):
\`\`\`
## Setup sheet
Timeline: 3840x2160, 23.976 fps (set before import)
Color science: DaVinci YRGB Color Managed, SDR; input Sony S-Gamut3.Cine/S-Log3 (from metadata — verify per clip);
timeline/output: Rec.709 Gamma 2.4 for grading; deliver tagged Rec.709-A for web on Mac (decision recorded)
Proxies: not needed for XAVC S-I on M2 — test playback first; generate ProRes Proxy only if playback drops frames
Audio: Auto Sync Audio > Based on Waveform (H6 track 1 + camera scratch)

## Weekly checklist
Media: [ ] copy cards with checksum [ ] bins 01_Footage/<date> ...
Fairlight: dialogue bus HPF 80 Hz -> Voice Isolation (Studio) -> compressor 3:1 -> limiter -1 dBTP; target -14 LUFS
Deliver: preset "YT_4K_H265" (H.265, 23.976, AAC 320 kbps 48 kHz); run resolve_render_queue.py --preset YT_4K_H265 --start
QC: export_qc.sh ep42.mp4 --res 3840x2160 --fps 23.976 --lufs -14 --tp -1
\`\`\`
`,
    files: [
      {
        path: "scripts/resolve_render_queue.py",
        content: `#!/usr/bin/env python3
"""Queue a render job for every timeline in the current DaVinci Resolve project.

Usage:
  - Inside Resolve: copy to the Scripts folder (e.g. macOS:
    ~/Library/Application Support/Blackmagic Design/DaVinci Resolve/Fusion/Scripts/Utility/)
    and run from Workspace > Scripts.
  - Externally (Resolve Studio, Resolve running), set:
      RESOLVE_SCRIPT_API, RESOLVE_SCRIPT_LIB and PYTHONPATH as described in
      Resolve's Help > Documentation > Developer > Scripting README.
    then: python resolve_render_queue.py --preset "YouTube 1080p" --target /Volumes/Exports

Options:
  --preset   name of a render preset saved in the Deliver page (default: keep current settings)
  --target   output folder
  --filter   only timelines whose name contains this text
  --start    start rendering after queueing
"""
import argparse
import os
import sys


def get_resolve():
    try:
        return resolve  # noqa: F821  (injected when run from the Scripts menu)
    except NameError:
        pass
    try:
        import DaVinciResolveScript as dvr  # type: ignore
    except ImportError:
        sys.exit("DaVinciResolveScript module not found: set RESOLVE_SCRIPT_API / PYTHONPATH (see script header)")
    r = dvr.scriptapp("Resolve")
    if r is None:
        sys.exit("Could not connect to Resolve. Is it running (Studio required for external scripting)?")
    return r


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--preset")
    ap.add_argument("--target", default=os.path.expanduser("~/Movies/Exports"))
    ap.add_argument("--filter", default="")
    ap.add_argument("--start", action="store_true")
    a = ap.parse_args()

    r = get_resolve()
    project = r.GetProjectManager().GetCurrentProject()
    if project is None:
        sys.exit("No project open")
    r.OpenPage("deliver")
    os.makedirs(a.target, exist_ok=True)

    if a.preset and not project.LoadRenderPreset(a.preset):
        sys.exit(f"Render preset '{a.preset}' not found. Save it on the Deliver page first.")

    queued = []
    for i in range(1, project.GetTimelineCount() + 1):
        tl = project.GetTimelineByIndex(i)
        name = tl.GetName()
        if a.filter and a.filter not in name:
            continue
        project.SetCurrentTimeline(tl)
        safe = "".join(ch if ch.isalnum() or ch in "-_ " else "_" for ch in name).strip()
        ok = project.SetRenderSettings({"SelectAllFrames": True, "TargetDir": a.target, "CustomName": safe})
        if not ok:
            print(f"Could not apply render settings for {name}", file=sys.stderr)
            continue
        job_id = project.AddRenderJob()
        if job_id:
            queued.append((name, job_id))
            print(f"Queued: {name} -> {a.target}/{safe}")
        else:
            print(f"Failed to queue {name}", file=sys.stderr)

    print(f"{len(queued)} job(s) queued")
    if a.start and queued:
        project.StartRendering([job for _, job in queued])
        print("Rendering started")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "scripts/export_qc.sh",
        content: `#!/usr/bin/env bash
# Automated QC of an exported video against a delivery spec. Requires ffmpeg + ffprobe.
#
# Usage: export_qc.sh FILE [--res 1920x1080] [--fps 25] [--lufs -14] [--tp -1] [--lu-tol 1]
#                          [--max-black 0.5] [--max-silence 2] [--duration SECONDS]
#
# Checks: video codec / resolution / frame rate / pixel format, audio codec / sample rate / channels,
# integrated loudness and true peak (EBU R128 meter), black segments longer than --max-black seconds,
# silences longer than --max-silence seconds (-50 dB), frozen frames (> 2 s) and duration.
# Prints PASS / WARN / FAIL per check; exit code 1 if any FAIL. It does not replace watching the file.
set -uo pipefail

[ $# -ge 1 ] || { sed -n '2,10p' "$0"; exit 2; }
f="$1"; shift
[ -f "$f" ] || { echo "file not found: $f" >&2; exit 2; }
command -v ffprobe >/dev/null || { echo "ffprobe not found" >&2; exit 2; }

RES=""; FPS=""; LUFS="-14"; TP="-1"; LUTOL="1"; MAXBLACK="0.5"; MAXSIL="2"; DUR=""
while [ $# -gt 0 ]; do
  case "$1" in
    --res) RES="$2"; shift 2 ;;
    --fps) FPS="$2"; shift 2 ;;
    --lufs) LUFS="$2"; shift 2 ;;
    --tp) TP="$2"; shift 2 ;;
    --lu-tol) LUTOL="$2"; shift 2 ;;
    --max-black) MAXBLACK="$2"; shift 2 ;;
    --max-silence) MAXSIL="$2"; shift 2 ;;
    --duration) DUR="$2"; shift 2 ;;
    *) echo "unknown option $1" >&2; exit 2 ;;
  esac
done

fails=0
report() { printf '%-5s %-14s %s\\n' "$1" "$2" "$3"; [ "$1" = "FAIL" ] && fails=$((fails+1)); return 0; }
probe() { ffprobe -v error -select_streams "$1" -show_entries "stream=$2" -of default=nw=1:nk=1 "$f" | head -n1; }
cmp() { awk -v a="$1" -v b="$2" -v t="$3" 'BEGIN { d = a - b; if (d < 0) d = -d; exit !(d <= t) }'; }

echo "QC: $f"
vcodec=$(probe v:0 codec_name); w=$(probe v:0 width); h=$(probe v:0 height)
rate=$(probe v:0 avg_frame_rate); pix=$(probe v:0 pix_fmt)
fps=$(awk -v r="$rate" 'BEGIN { split(r, p, "/"); if (p[2] == 0 || p[2] == "") print p[1]; else printf "%.3f", p[1] / p[2] }')
if [ -z "$vcodec" ]; then report FAIL video "no video stream"; else
  report PASS video "$vcodec \${w}x\${h} @ \${fps} fps, $pix"
  [ -n "$RES" ] && { [ "\${w}x\${h}" = "$RES" ] && report PASS resolution "$RES" || report FAIL resolution "\${w}x\${h} (expected $RES)"; }
  [ -n "$FPS" ] && { cmp "$fps" "$FPS" 0.01 && report PASS frame-rate "$fps" || report FAIL frame-rate "$fps (expected $FPS)"; }
  case "$pix" in yuv420p|yuvj420p) ;; *) [ "$vcodec" = "h264" ] || [ "$vcodec" = "hevc" ] && report WARN pixel-format "$pix: many phones/browsers expect yuv420p" ;; esac
fi

acodec=$(probe a:0 codec_name)
if [ -z "$acodec" ]; then report WARN audio "no audio stream"; else
  sr=$(probe a:0 sample_rate); ch=$(probe a:0 channels)
  report PASS audio "$acodec \${sr} Hz, \${ch} ch"
  [ "$sr" = "48000" ] || report WARN sample-rate "$sr Hz (video deliverables are usually 48000)"
  meter=$(ffmpeg -hide_banner -nostats -i "$f" -map 0:a:0 -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary:/,$p')
  I=$(echo "$meter" | awk '/I:/ { print $2; exit }')
  P=$(echo "$meter" | awk '/Peak:/ { print $2; exit }')
  if [ -z "$I" ]; then report WARN loudness "could not measure"; else
    cmp "$I" "$LUFS" "$LUTOL" && report PASS loudness "$I LUFS integrated (target $LUFS ±$LUTOL)" \\
      || report FAIL loudness "$I LUFS integrated (target $LUFS ±$LUTOL)"
    awk -v p="$P" -v t="$TP" 'BEGIN { exit !(p <= t) }' && report PASS true-peak "$P dBTP (max $TP)" \\
      || report FAIL true-peak "$P dBTP (max $TP)"
  fi
  sil=$(ffmpeg -hide_banner -nostats -i "$f" -map 0:a:0 -af "silencedetect=noise=-50dB:d=$MAXSIL" -f null - 2>&1 | grep -c "silence_end")
  [ "$sil" -eq 0 ] && report PASS silence "no gaps over \${MAXSIL}s" || report WARN silence "$sil silence(s) over \${MAXSIL}s — intended?"
fi

if [ -n "$vcodec" ]; then
  black=$(ffmpeg -hide_banner -nostats -i "$f" -map 0:v:0 -vf "blackdetect=d=$MAXBLACK:pix_th=0.10" -an -f null - 2>&1 | grep -o "black_start:[0-9.]* black_end:[0-9.]*")
  if [ -z "$black" ]; then report PASS black "no black segments over \${MAXBLACK}s"; else
    n=$(echo "$black" | wc -l); report WARN black "$n black segment(s) — check: $(echo "$black" | head -3 | tr '\\n' ' ')"; fi
  frz=$(ffmpeg -hide_banner -nostats -i "$f" -map 0:v:0 -vf "freezedetect=n=0.003:d=2" -an -f null - 2>&1 | grep -c "freeze_start")
  [ "$frz" -eq 0 ] && report PASS freeze "no frozen frames over 2 s" || report WARN freeze "$frz frozen segment(s) over 2 s (stills are fine if intended)"
fi

d=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$f")
if [ -n "$DUR" ]; then
  cmp "$d" "$DUR" 0.5 && report PASS duration "\${d}s" || report FAIL duration "\${d}s (expected \${DUR}s)"
else
  report PASS duration "\${d}s"
fi

echo "---"
[ "$fails" -eq 0 ] && echo "RESULT: PASS (still watch the full export once)" || echo "RESULT: $fails FAIL(s)"
[ "$fails" -eq 0 ]
`,
      },
    ],
  },
  {
    slug: "premiere-pro-editing-checklist",
    title: "Premiere Pro Editing Checklist",
    category: "video-audio",
    tagline: "A battle-tested Adobe Premiere Pro workflow — organized projects, faster edits, clean audio and error-free exports.",
    description:
      "Guides Adobe Premiere Pro projects from ingest to export with a professional checklist: project and bin structure, proxies, sequence settings, editing passes (assembly, rough, fine, picture lock), Essential Sound and loudness, Lumetri color basics, captions, Media Encoder export presets and a final QC pass. Use when the user asks for a Premiere Pro workflow, editing checklist, export settings, or help organizing or speeding up Premiere edits.",
    tools: ["Adobe Premiere Pro", "Adobe Media Encoder", "Adobe After Effects", "Frame.io", "FFmpeg"],
    tags: ["premiere pro", "video editing", "adobe", "export settings", "post-production"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Project template structure and naming conventions",
      "Editing pass checklist from assembly to picture lock",
      "Audio and color finishing checklist with targets",
      "Export presets per platform and a QC checklist",
      "Automated export QC (specs, loudness, true peak, black and frozen frames) via export_qc.sh",
    ],
    examplePrompts: [
      "Give me a Premiere Pro checklist for editing client testimonial videos.",
      "My Premiere timeline is laggy with 4K footage — what should I do?",
      "Best Premiere export settings for YouTube, Instagram Reels and a client master?",
    ],
    publishedAt: "2026-03-18",
    body: `# Premiere Pro Editing Checklist

Edit in passes, decide technical settings once, and QC before anything leaves the building. This checklist scales from solo YouTube edits to client deliverables.

## When to use
- Starting a Premiere Pro project or building a reusable template.
- Performance problems, messy projects, or inconsistent exports.
- Training a junior editor on a house workflow.

## Inputs to gather
1. Footage specs (camera, codec, resolution, frame rate, log or Rec.709) and audio setup.
2. Deliverables (platforms, aspect ratios, lengths, captions, deadlines).
3. Machine specs and storage; collaboration (Team Projects, Productions, Frame.io review).
4. Premiere version (features such as Text-Based Editing and Enhance Speech depend on version).

## Workflow
### 1. Ingest and organize
- Copy cards with verification (checksum) to a dated folder structure: \`PROJECT/01_Footage/CamA_Day1\`, \`02_Audio\`, \`03_Music\`, \`04_GFX\`, \`05_Project\`, \`06_Exports\`. Keep two copies before formatting cards.
- Project bins mirror the folders; add \`Sequences\` and \`Selects\` bins. Use labels by type and the Metadata Display for scene/take notes.
- Name sequences \`Client_Project_Format_v01\`.

### 2. Performance
- Create proxies at ingest (Ingest Settings > Create Proxies, ProRes Proxy or H.264 low res) for long-GOP 4K/HEVC footage; toggle with the Proxy button.
- Set Playback Resolution to 1/2 or 1/4 during editing; render in-to-out for heavy effects (Sequence > Render In to Out).
- Media cache on a fast SSD; clean it periodically (Preferences > Media Cache).
- Enable hardware decoding (Preferences > Media) where the GPU supports the codec.

### 3. Sequence settings
- Create sequences from the main clip (drag clip to New Item) to match frame rate and resolution; for vertical deliverables create a separate 1080x1920 sequence and use Auto Reframe as a starting point.
- Log footage: apply the camera LUT via Lumetri input LUT or rely on the color management settings of your Premiere version; be consistent across clips.

### 4. Editing passes
1. **Selects**: mark usable takes (subclips or markers); Text-Based Editing to find quotes fast in interviews.
2. **Assembly**: story order, no trimming finesse.
3. **Rough cut**: structure and pacing; remove repetition; aim 10-20% over target length. Watch it once without stopping and log every moment your attention drifts with a marker — those are the cuts for the fine pass; fixing details while watching hides pacing problems.
4. **Fine cut**: J/L cuts for natural dialogue, B-roll coverage of jump cuts, rhythm to music, titles placeholder.
5. **Picture lock**: sign-off before sound and color finishing. Duplicate sequence and version up.
Shortcuts that pay off: Ripple Trim Previous/Next (Q/W), Add Edit (Cmd/Ctrl+K), Match Frame (F), Nest, adjustment layers for global effects.

### 5. Audio finishing
- Tag clips in Essential Sound (Dialogue, Music, SFX, Ambience).
- Dialogue: clean noise (DeNoise or Enhance Speech for poor recordings; check for artifacts), EQ, compression; consistent levels via Auto Match or Loudness.
- Music under dialogue with Auto Ducking (Essential Sound > Music > Ducking), then fine-tune keyframes.
- Loudness targets: web/social around -14 LUFS integrated, true peak at or below -1 dBTP; broadcast as per spec (EBU R128 -23 LUFS, ATSC A/85 -24 LKFS). Measure with the Loudness Meter on the mix track, or normalize in Media Encoder (Effects tab > Loudness Normalization).

### 6. Color
- Lumetri order: correct (white balance, exposure, contrast) on each clip; match shots with Comparison View; look on an adjustment layer above.
- Check scopes (Lumetri Scopes: waveform and vectorscope), not only the viewer.

### 7. Graphics and captions
- Essential Graphics templates (MOGRTs) for lower-thirds with brand fonts; check title-safe margins.
- Captions: Speech to Text > Create captions; style via track style; proofread names and jargon; export as sidecar SRT or burn in for social.

### 8. Export (Media Encoder)
| Deliverable | Format | Settings |
|---|---|---|
| YouTube | H.264 | Match Source - High Bitrate preset or VBR 2-pass, 1080p ~16-20 Mbps / 4K ~45-60 Mbps, AAC 320 kbps 48 kHz |
| Reels / TikTok / Shorts | H.264 | 1080x1920, matching frame rate, ~12-16 Mbps |
| Client master | ProRes 422 HQ (or DNxHR HQX) | Match source, PCM audio |
| Review link | H.264 | 1080p ~8 Mbps, burned-in timecode/watermark |
Queue exports in Media Encoder to keep editing while rendering. Save presets.

### 9. QC before delivery
- Run the automated pass first: \`bash scripts/export_qc.sh export.mp4 --res 1920x1080 --fps 25 --lufs -14 --tp -1 --duration 312\` (ffmpeg/ffprobe). It checks codec, resolution, frame rate, pixel format, sample rate, integrated loudness, true peak, black segments, long silences, frozen frames and duration, and exits non-zero on any FAIL — run it on every deliverable in the batch, not just the master.
- Watch the full export at 100% (not only the timeline): flash frames, black gaps, missing media, offline clips. Single-frame flashes are easiest to catch by scrubbing the export's thumbnail strip or stepping through every edit point with the Down arrow in the source monitor.
- Audio: loudness reading, no clipping, music fades, left/right balance.
- Spelling in titles and captions; legal (music licenses, logos, releases).
- File name, resolution, frame rate and duration as specified.

## Output format
1. Tailored checklist (sections above, with ticks).
2. Project folder tree.
3. Export preset table for the user's deliverables.
4. QC sheet.

## Quality checklist
- Sequence settings match the deliverable (frame size, frame rate, pixel aspect) before the first export.
- No offline or proxy media in the export (Export uses full-res media; check "Use Previews" is off unless previews are full quality).
- \`scripts/export_qc.sh\` returns PASS for each deliverable: loudness within ±1 LU of target, true peak at or below -1 dBTP, correct resolution and frame rate.
- Captions proofread against a name/term list; burned-in captions stay inside the title-safe area and platform UI zones.
- Picture lock signed off (name, date) before sound and colour finishing.
- Music and stock licences recorded for every asset in the timeline.
- File names follow the agreed convention and include the version.

## Pitfalls to avoid
- Mixing frame rates without a plan (stutter); conform slow-motion clips intentionally (Modify > Interpret Footage).
- Editing directly from cards or external slow drives.
- Exporting with "Use Previews" on low-quality previews.
- Skipping picture lock, then redoing sound and color.
- Relying on auto captions without proofreading.

## Example
Input: "Checklist for editing 6 client testimonial videos (2-3 min each, Sony FX3 S-Log3 4K 25p, two lav mics) plus 30-second vertical cutdowns for Instagram."

Expected output (beginning):
\`\`\`
## Project setup
PROJECT/01_Footage/FX3_A_Day1 ... 06_Exports | Sequences: Client_Testimonials_<Name>_16x9_v01, _9x16_v01
Proxies: ProRes Proxy 1/4 res at ingest (4K 10-bit long-GOP)
Log: Lumetri input LUT = Sony S-Log3/S-Gamut3.Cine to Rec.709 on a source-clip effect, then correct per clip

## Editing passes (per video)
[ ] Selects: Text-Based Editing transcript -> mark the 3 strongest quotes (result, emotion, recommendation)
[ ] Assembly: problem -> turning point -> result -> recommendation
[ ] Rough cut at ~2:45 for a 2:30 target ...

## Deliverables and QC
| Deliverable | Format | QC command |
| 16:9 master | H.264 3840x2160 25p, -14 LUFS | export_qc.sh f.mp4 --res 3840x2160 --fps 25 --lufs -14 |
| 9:16 cutdown | H.264 1080x1920 25p, -14 LUFS | export_qc.sh f.mp4 --res 1080x1920 --fps 25 --duration 30 |
\`\`\`
`,
    files: [
      {
        path: "scripts/export_qc.sh",
        content: `#!/usr/bin/env bash
# Automated QC of an exported video against a delivery spec. Requires ffmpeg + ffprobe.
#
# Usage: export_qc.sh FILE [--res 1920x1080] [--fps 25] [--lufs -14] [--tp -1] [--lu-tol 1]
#                          [--max-black 0.5] [--max-silence 2] [--duration SECONDS]
#
# Checks: video codec / resolution / frame rate / pixel format, audio codec / sample rate / channels,
# integrated loudness and true peak (EBU R128 meter), black segments longer than --max-black seconds,
# silences longer than --max-silence seconds (-50 dB), frozen frames (> 2 s) and duration.
# Prints PASS / WARN / FAIL per check; exit code 1 if any FAIL. It does not replace watching the file.
set -uo pipefail

[ $# -ge 1 ] || { sed -n '2,10p' "$0"; exit 2; }
f="$1"; shift
[ -f "$f" ] || { echo "file not found: $f" >&2; exit 2; }
command -v ffprobe >/dev/null || { echo "ffprobe not found" >&2; exit 2; }

RES=""; FPS=""; LUFS="-14"; TP="-1"; LUTOL="1"; MAXBLACK="0.5"; MAXSIL="2"; DUR=""
while [ $# -gt 0 ]; do
  case "$1" in
    --res) RES="$2"; shift 2 ;;
    --fps) FPS="$2"; shift 2 ;;
    --lufs) LUFS="$2"; shift 2 ;;
    --tp) TP="$2"; shift 2 ;;
    --lu-tol) LUTOL="$2"; shift 2 ;;
    --max-black) MAXBLACK="$2"; shift 2 ;;
    --max-silence) MAXSIL="$2"; shift 2 ;;
    --duration) DUR="$2"; shift 2 ;;
    *) echo "unknown option $1" >&2; exit 2 ;;
  esac
done

fails=0
report() { printf '%-5s %-14s %s\\n' "$1" "$2" "$3"; [ "$1" = "FAIL" ] && fails=$((fails+1)); return 0; }
probe() { ffprobe -v error -select_streams "$1" -show_entries "stream=$2" -of default=nw=1:nk=1 "$f" | head -n1; }
cmp() { awk -v a="$1" -v b="$2" -v t="$3" 'BEGIN { d = a - b; if (d < 0) d = -d; exit !(d <= t) }'; }

echo "QC: $f"
vcodec=$(probe v:0 codec_name); w=$(probe v:0 width); h=$(probe v:0 height)
rate=$(probe v:0 avg_frame_rate); pix=$(probe v:0 pix_fmt)
fps=$(awk -v r="$rate" 'BEGIN { split(r, p, "/"); if (p[2] == 0 || p[2] == "") print p[1]; else printf "%.3f", p[1] / p[2] }')
if [ -z "$vcodec" ]; then report FAIL video "no video stream"; else
  report PASS video "$vcodec \${w}x\${h} @ \${fps} fps, $pix"
  [ -n "$RES" ] && { [ "\${w}x\${h}" = "$RES" ] && report PASS resolution "$RES" || report FAIL resolution "\${w}x\${h} (expected $RES)"; }
  [ -n "$FPS" ] && { cmp "$fps" "$FPS" 0.01 && report PASS frame-rate "$fps" || report FAIL frame-rate "$fps (expected $FPS)"; }
  case "$pix" in yuv420p|yuvj420p) ;; *) [ "$vcodec" = "h264" ] || [ "$vcodec" = "hevc" ] && report WARN pixel-format "$pix: many phones/browsers expect yuv420p" ;; esac
fi

acodec=$(probe a:0 codec_name)
if [ -z "$acodec" ]; then report WARN audio "no audio stream"; else
  sr=$(probe a:0 sample_rate); ch=$(probe a:0 channels)
  report PASS audio "$acodec \${sr} Hz, \${ch} ch"
  [ "$sr" = "48000" ] || report WARN sample-rate "$sr Hz (video deliverables are usually 48000)"
  meter=$(ffmpeg -hide_banner -nostats -i "$f" -map 0:a:0 -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary:/,$p')
  I=$(echo "$meter" | awk '/I:/ { print $2; exit }')
  P=$(echo "$meter" | awk '/Peak:/ { print $2; exit }')
  if [ -z "$I" ]; then report WARN loudness "could not measure"; else
    cmp "$I" "$LUFS" "$LUTOL" && report PASS loudness "$I LUFS integrated (target $LUFS ±$LUTOL)" \\
      || report FAIL loudness "$I LUFS integrated (target $LUFS ±$LUTOL)"
    awk -v p="$P" -v t="$TP" 'BEGIN { exit !(p <= t) }' && report PASS true-peak "$P dBTP (max $TP)" \\
      || report FAIL true-peak "$P dBTP (max $TP)"
  fi
  sil=$(ffmpeg -hide_banner -nostats -i "$f" -map 0:a:0 -af "silencedetect=noise=-50dB:d=$MAXSIL" -f null - 2>&1 | grep -c "silence_end")
  [ "$sil" -eq 0 ] && report PASS silence "no gaps over \${MAXSIL}s" || report WARN silence "$sil silence(s) over \${MAXSIL}s — intended?"
fi

if [ -n "$vcodec" ]; then
  black=$(ffmpeg -hide_banner -nostats -i "$f" -map 0:v:0 -vf "blackdetect=d=$MAXBLACK:pix_th=0.10" -an -f null - 2>&1 | grep -o "black_start:[0-9.]* black_end:[0-9.]*")
  if [ -z "$black" ]; then report PASS black "no black segments over \${MAXBLACK}s"; else
    n=$(echo "$black" | wc -l); report WARN black "$n black segment(s) — check: $(echo "$black" | head -3 | tr '\\n' ' ')"; fi
  frz=$(ffmpeg -hide_banner -nostats -i "$f" -map 0:v:0 -vf "freezedetect=n=0.003:d=2" -an -f null - 2>&1 | grep -c "freeze_start")
  [ "$frz" -eq 0 ] && report PASS freeze "no frozen frames over 2 s" || report WARN freeze "$frz frozen segment(s) over 2 s (stills are fine if intended)"
fi

d=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$f")
if [ -n "$DUR" ]; then
  cmp "$d" "$DUR" 0.5 && report PASS duration "\${d}s" || report FAIL duration "\${d}s (expected \${DUR}s)"
else
  report PASS duration "\${d}s"
fi

echo "---"
[ "$fails" -eq 0 ] && echo "RESULT: PASS (still watch the full export once)" || echo "RESULT: $fails FAIL(s)"
[ "$fails" -eq 0 ]
`,
      },
    ],
  },
  {
    slug: "ffmpeg-automation-toolkit",
    title: "FFmpeg Automation Toolkit",
    category: "video-audio",
    tagline: "Battle-tested FFmpeg commands and a ready-to-run script for converting, normalizing, cropping, clipping and batch processing media.",
    description:
      "Generates correct FFmpeg and ffprobe commands and batch scripts for real media tasks: web-optimized H.264/H.265 encodes, two-pass EBU R128 loudness normalization, vertical 9:16 crops, proxies, trims, GIFs with palettes, frame grabs, subtitle burn-in, audio extraction for transcription, concatenation and silence detection. Use when the user asks for an ffmpeg command, to convert, compress, crop, normalize or batch process video or audio files.",
    tools: ["FFmpeg", "ffprobe", "Bash"],
    tags: ["ffmpeg", "video processing", "automation", "encoding", "audio normalization", "cli"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Exact FFmpeg commands for the task with each flag explained",
      "Ready-to-run ffmpeg_toolkit.sh with 15 subcommands, tested",
      "Batch processing loop for whole folders",
      "Verification steps with ffprobe",
    ],
    examplePrompts: [
      "Compress this 4 GB screen recording for the web without visible quality loss.",
      "Normalize all my podcast episodes to -16 LUFS.",
      "Turn a horizontal video into a 9:16 vertical clip from 1:20 to 2:05.",
    ],
    publishedAt: "2026-04-21",
    featured: true,
    body: `# FFmpeg Automation Toolkit

Produce FFmpeg commands that are correct the first time: right codec and container, preserved quality, compatible playback, and verified output. Explain flags briefly so the user can adapt them.

## When to use
- Converting, compressing, trimming, cropping, scaling, concatenating media.
- Loudness normalization for podcasts and video.
- Batch jobs over folders; pipelines in scripts or CI.
- Preparing audio for transcription; creating GIFs, thumbnails, proxies.

## Inputs to gather
1. Input details: run \`ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,channels,sample_rate -show_entries format=duration,bit_rate -of default=nw=1 input.mp4\`.
2. Target: platform/player, size limit, quality expectations, whether speed or file size matters more.
3. OS and FFmpeg version (\`ffmpeg -version\`), hardware encoders available (\`ffmpeg -encoders | grep -E "nvenc|qsv|videotoolbox|vaapi"\`).

## Core rules
- Quality-based encoding for files: \`-c:v libx264 -crf 18-23 -preset slow\` (lower CRF = better quality; 18 is visually near-lossless for most content; +6 CRF roughly halves the size). libx265: CRF ~22-28 for similar quality at smaller size, less compatible.
- Web compatibility: \`-pix_fmt yuv420p -movflags +faststart\` (moov atom at start for progressive playback), AAC audio \`-c:a aac -b:a 160k-192k\`.
- Bitrate-capped streaming: add \`-maxrate\` and \`-bufsize\` (e.g. 6M/12M).
- Stream copy (\`-c copy\`) for lossless remux/trims at keyframes; re-encode for frame-accurate cuts.
- Seeking: put \`-ss\` before \`-i\` for fast seek (FFmpeg re-encodes from the exact point when transcoding; with \`-c copy\` it snaps to keyframes).
- Even dimensions: scale with \`-2\` (e.g. \`scale=-2:720\`).
- Map streams explicitly when files have multiple audio/subtitle tracks (\`-map 0:v:0 -map 0:a:0\`).
- Hardware encoders (h264_nvenc, h264_videotoolbox, h264_qsv) are much faster but less efficient per bit; use for drafts or real-time.
- Target a file size instead of a quality: video bitrate (kbit/s) = (target MB x 8192 / duration s) - audio kbit/s; encode two-pass (\`-b:v <rate>k -pass 1 -an -f null /dev/null\`, then \`-pass 2\` with audio). Keep 3-5% headroom for container overhead.
- Variable-frame-rate sources (phone recordings, screen captures) drift out of sync in editors: conform with \`-fps_mode cfr -r 30\` (older builds: \`-vsync cfr\`) when converting for editing.
- Filter order matters: crop/scale before \`subtitles\` so text renders at output resolution; put \`setsar=1\` last after scaling to non-square sizes.

## Recipes
- **Web encode**: \`ffmpeg -i in.mov -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart out.mp4\`
- **Two-pass loudness (EBU R128)**: pass 1 measures with \`-af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null -\`; pass 2 applies the measured values with \`measured_I\`, \`measured_TP\`, \`measured_LRA\`, \`measured_thresh\`, \`offset\` and \`linear=true\`. Targets: podcasts -16 LUFS (stereo) common; YouTube-style web video around -14 LUFS; broadcast -23 LUFS (EBU R128).
- **Vertical 9:16 center crop**: \`-vf "crop=ih*9/16:ih,scale=1080:1920,setsar=1"\`; shift the crop with \`crop=ih*9/16:ih:x_offset:0\`.
- **Trim frame-accurate**: \`ffmpeg -ss 00:01:20 -i in.mp4 -t 45 -c:v libx264 -crf 18 -c:a aac out.mp4\` (input seeking plus a duration with \`-t\` is unambiguous; re-encoding makes the cut frame-accurate).
- **GIF with palette**: \`-vf "fps=15,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse"\`.
- **Audio for transcription**: \`ffmpeg -i in.mp4 -vn -ac 1 -ar 16000 -c:a pcm_s16le out.wav\`.
- **Burn subtitles**: \`-vf "subtitles=subs.srt:force_style='FontName=Arial,FontSize=18,Outline=2'"\` (requires libass; escape colons and special characters in paths).
- **Concat same-codec files**: list file with \`file 'a.mp4'\` lines, then \`ffmpeg -f concat -safe 0 -i list.txt -c copy out.mp4\`.
- **Silence detection** (find dead air): \`-af silencedetect=noise=-35dB:d=0.7 -f null -\`.
- **Contact sheet**: \`-vf "fps=1/10,scale=320:-1,tile=4x4" -frames:v 1 sheet.jpg\`.

## Using the bundled script
\`scripts/ffmpeg_toolkit.sh\` wraps these recipes with safe defaults:
\`\`\`bash
chmod +x scripts/ffmpeg_toolkit.sh
scripts/ffmpeg_toolkit.sh web input.mov output.mp4 20
scripts/ffmpeg_toolkit.sh loudnorm episode.wav episode_norm.wav -16
scripts/ffmpeg_toolkit.sh vertical input.mp4 vertical.mp4
scripts/ffmpeg_toolkit.sh clip input.mp4 clip.mp4 00:01:20 45
scripts/ffmpeg_toolkit.sh batch web ./raw ./out
\`\`\`
Run it without arguments to list all subcommands. \`loudnorm\` prints the measured input loudness and re-measures the output (\`result: I=-16.0 LUFS ...\`), so the log proves the target was hit; \`loudness IN\` measures a file without changing it. Tested with FFmpeg 6/7 on Linux; on macOS the default Bash 3.2 lacks the \`\${var,,}\` lowercase expansion used for extensions — run it with Homebrew Bash 4+.

## Workflow
1. Probe the input. 2. Choose the recipe and parameters for the target. 3. Test on a 10-30 second excerpt (\`-t 20\`) before full runs. 4. Run. 5. Verify output with ffprobe (codec, resolution, duration, audio) and, for loudness, re-measure with loudnorm or \`ebur128\`. 6. For batches, log failures and continue.

## Output format
- The command(s) in a code block, one flag explanation table, expected output properties, and a verification command.

## Quality checklist
- The command was tested on a 10-30 s excerpt before the full run, and the output was probed (codec, resolution, frame rate, duration, audio streams).
- Web deliverables use yuv420p, \`+faststart\` and AAC; Apple-targeted HEVC carries the \`hvc1\` tag.
- Loudness-normalized files were re-measured and are within ±1 LU of the target with true peak under the ceiling.
- Batch jobs skip existing outputs, never write over inputs, log failures and finish with a failure count.
- Paths with spaces, quotes and colons are quoted (and escaped inside filter arguments such as \`subtitles=\`).
- Each flag in the delivered command is explained in one line, so the user can adapt it.

## Pitfalls to avoid
- \`-c copy\` trims that start on a non-keyframe (frozen or black first frames).
- Forgetting \`-pix_fmt yuv420p\` for 10-bit or 4:2:2 sources (won't play in browsers/phones).
- Single-pass loudnorm on short clips when accuracy matters (dynamic mode can pump); use two-pass linear.
- Upscaling to "improve" quality.
- Overwriting inputs: never use the same file as input and output; use \`-n\` to refuse overwrite in batch jobs.

## Example
Input: "Compress this 4 GB screen recording (3840x2160, 60 fps, 22 min, mostly static code editor) for the web without visible quality loss."

Expected output (beginning):
\`\`\`bash
# 1. Probe
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt -of default=nw=1 rec.mov
# 2. Test 20 s first, then the full file
ffmpeg -ss 00:05:00 -t 20 -i rec.mov -vf "scale=-2:1440,fps=30" -c:v libx264 -crf 22 -preset slow \\
  -tune stillimage -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart test.mp4
\`\`\`
| Flag | Why |
| scale=-2:1440 | 1440p keeps small code text readable at a fraction of 4K's pixels; -2 keeps the width even |
| fps=30 | a static editor gains nothing from 60 fps; halves the frames to encode |
| -crf 22 -preset slow | quality-based; check text edges in the test clip, drop to 20 if letters smear |
| -tune stillimage | favours sharp detail for mostly static content (drop it if the recording has a lot of motion) |
Expected: roughly a tenth of the original size or less for static content; verify by viewing the test clip at 100%.
`,
    files: [
      {
        path: "scripts/ffmpeg_toolkit.sh",
        content: `#!/usr/bin/env bash
# FFmpeg toolkit: common media tasks with safe defaults.
# Requires ffmpeg + ffprobe in PATH. Run without arguments for help.
set -euo pipefail

die() { echo "error: $*" >&2; exit 1; }
need() { [ "$#" -ge "$1" ] || die "missing arguments (see usage)"; }
command -v ffmpeg >/dev/null || die "ffmpeg not found"
FF="ffmpeg -hide_banner -loglevel error -stats"

usage() {
  cat <<'EOF'
Usage: ffmpeg_toolkit.sh <command> [args]
  probe IN                         show streams and format
  web IN OUT [crf=20]              H.264 + AAC, faststart, yuv420p
  hevc IN OUT [crf=26]             H.265 (hvc1 tag for Apple players)
  proxy IN OUT.mov                 ProRes Proxy 720p for editing
  loudnorm IN OUT [I=-16] [TP=-1.5]  two-pass EBU R128 loudness normalization
  vertical IN OUT [x_offset]       9:16 1080x1920 crop (center if no offset)
  clip IN OUT START DURATION       frame-accurate clip (re-encode)
  gif IN OUT.gif [start=0] [dur=5] [width=480]
  frames IN OUTDIR [every_s=10]    extract JPG frames
  audio IN OUT.wav                 16 kHz mono WAV for transcription
  subs IN SUBS.srt OUT             burn subtitles (needs libass)
  concat LIST.txt OUT              concat same-codec files (file 'a.mp4' per line)
  silence IN [noise=-35dB] [min_s=0.7]   print silence ranges
  loudness IN                      measure integrated loudness, LRA and true peak (EBU R128)
  batch <web|hevc|loudnorm|audio> INDIR OUTDIR   process every media file
EOF
}

cmd="\${1:-}"; [ -n "$cmd" ] || { usage; exit 0; }
shift

case "$cmd" in
  probe)
    need 1 "$@"
    ffprobe -v error -show_entries stream=index,codec_type,codec_name,width,height,r_frame_rate,pix_fmt,channels,sample_rate,bit_rate \\
      -show_entries format=duration,size,bit_rate -of default=nw=1 "$1"
    ;;
  web)
    need 2 "$@"
    $FF -i "$1" -map 0:v:0 -map 0:a:0? -c:v libx264 -crf "\${3:-20}" -preset slow -pix_fmt yuv420p \\
      -c:a aac -b:a 192k -movflags +faststart "$2"
    ;;
  hevc)
    need 2 "$@"
    $FF -i "$1" -map 0:v:0 -map 0:a:0? -c:v libx265 -crf "\${3:-26}" -preset medium -tag:v hvc1 -pix_fmt yuv420p \\
      -c:a aac -b:a 160k -movflags +faststart "$2"
    ;;
  proxy)
    need 2 "$@"
    $FF -i "$1" -vf "scale=-2:720" -c:v prores_ks -profile:v 0 -c:a pcm_s16le "$2"
    ;;
  loudnorm)
    need 2 "$@"
    in="$1"; out="$2"; I="\${3:--16}"; TP="\${4:--1.5}"; LRA=11
    stats=$(ffmpeg -hide_banner -nostats -i "$in" -af "loudnorm=I=$I:TP=$TP:LRA=$LRA:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
    get() { echo "$stats" | grep "\\"$1\\"" | sed -E 's/.*: *"([^"]+)".*/\\1/'; }
    mI=$(get input_i); mTP=$(get input_tp); mLRA=$(get input_lra); mT=$(get input_thresh); off=$(get target_offset)
    [ -n "$mI" ] || die "could not measure loudness"
    echo "measured: I=$mI LUFS, TP=$mTP dBTP, LRA=$mLRA LU"
    filter="loudnorm=I=$I:TP=$TP:LRA=$LRA:measured_I=$mI:measured_TP=$mTP:measured_LRA=$mLRA:measured_thresh=$mT:offset=$off:linear=true"
    case "\${out,,}" in
      *.mp4|*.mov|*.mkv) $FF -i "$in" -map 0 -c:v copy -af "$filter" -ar 48000 -c:a aac -b:a 192k "$out" ;;
      *.mp3) $FF -i "$in" -af "$filter" -ar 44100 -c:a libmp3lame -b:a 192k "$out" ;;
      *) $FF -i "$in" -af "$filter" -ar 48000 "$out" ;;
    esac
    after=$(ffmpeg -hide_banner -nostats -i "$out" -map 0:a:0 -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary:/,$p')
    echo "result: I=$(echo "$after" | awk '/I:/ {print $2; exit}') LUFS, true peak=$(echo "$after" | awk '/Peak:/ {print $2; exit}') dBTP (target I=$I, TP=$TP)"
    ;;
  vertical)
    need 2 "$@"
    if [ -n "\${3:-}" ]; then crop="crop=ih*9/16:ih:$3:0"; else crop="crop=ih*9/16:ih"; fi
    $FF -i "$1" -vf "$crop,scale=1080:1920,setsar=1" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p \\
      -c:a aac -b:a 192k -movflags +faststart "$2"
    ;;
  clip)
    need 4 "$@"
    $FF -ss "$3" -i "$1" -t "$4" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$2"
    ;;
  gif)
    need 2 "$@"
    $FF -ss "\${3:-0}" -t "\${4:-5}" -i "$1" \\
      -vf "fps=15,scale=\${5:-480}:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" -loop 0 "$2"
    ;;
  frames)
    need 2 "$@"
    mkdir -p "$2"
    $FF -i "$1" -vf "fps=1/\${3:-10}" -q:v 2 "$2/frame_%04d.jpg"
    ;;
  audio)
    need 2 "$@"
    $FF -i "$1" -vn -ac 1 -ar 16000 -c:a pcm_s16le "$2"
    ;;
  subs)
    need 3 "$@"
    $FF -i "$1" -vf "subtitles=$2:force_style='FontName=Arial,FontSize=18,Outline=2,MarginV=40'" \\
      -c:v libx264 -crf 19 -preset medium -pix_fmt yuv420p -c:a copy "$3"
    ;;
  concat)
    need 2 "$@"
    $FF -f concat -safe 0 -i "$1" -c copy "$2"
    ;;
  loudness)
    need 1 "$@"
    ffmpeg -hide_banner -nostats -i "$1" -map 0:a:0 -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary:/,$p'
    ;;
  silence)
    need 1 "$@"
    ffmpeg -hide_banner -nostats -i "$1" -af "silencedetect=noise=\${2:--35dB}:d=\${3:-0.7}" -f null - 2>&1 | grep -E "silence_(start|end)" || echo "no silence found"
    ;;
  batch)
    need 3 "$@"
    op="$1"; indir="$2"; outdir="$3"; mkdir -p "$outdir"
    fails=0
    shopt -s nullglob nocaseglob
    for f in "$indir"/*.{mp4,mov,mkv,m4v,wav,mp3,m4a,flac}; do
      base=$(basename "\${f%.*}")
      case "$op" in
        web|hevc) out="$outdir/$base.mp4" ;;
        audio) out="$outdir/$base.wav" ;;
        loudnorm) out="$outdir/$base.\${f##*.}" ;;
        *) die "unsupported batch op: $op" ;;
      esac
      if [ -e "$out" ]; then echo "skip (exists): $out"; continue; fi
      echo ">> $f"
      "$0" "$op" "$f" "$out" || { echo "FAILED: $f" >&2; fails=$((fails+1)); }
    done
    echo "done, $fails failure(s)"
    [ "$fails" -eq 0 ]
    ;;
  -h|--help|help) usage ;;
  *) usage; exit 1 ;;
esac
`,
      },
    ],
  },
  {
    slug: "podcast-show-notes-chapters",
    title: "Podcast Show Notes & Chapters",
    category: "video-audio",
    tagline: "From transcript to publish-ready show notes, chapters, titles, quotes and SEO descriptions in one pass.",
    description:
      "Turns podcast transcripts into publish-ready assets: episode titles, summaries, timestamped chapters for YouTube, Spotify and Apple Podcasts, show notes with links and resources, guest bio, pull quotes, social clips list and an SEO-friendly description. Use when the user asks for podcast show notes, chapters or timestamps, an episode description, or to repurpose a podcast transcript.",
    tools: ["Descript", "Riverside", "Spotify for Creators", "Apple Podcasts Connect", "YouTube", "FFmpeg"],
    tags: ["podcast", "show notes", "chapters", "transcript", "seo", "repurposing"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "5 episode title options and a 2-sentence hook summary",
      "Timestamped chapters formatted for YouTube and podcast apps",
      "Full show notes with key takeaways, resources and guest bio",
      "Pull quotes and clip candidates with timestamps",
      "Validated chapters exported for YouTube, embedded MP3/M4A chapters and Podcasting 2.0 JSON",
    ],
    examplePrompts: [
      "Here's the transcript of episode 42 with timestamps — write show notes and chapters.",
      "Give me YouTube chapters for this 70-minute interview.",
      "Find the 5 best clip moments in this podcast transcript.",
    ],
    publishedAt: "2026-05-27",
    body: `# Podcast Show Notes & Chapters

Turn a long transcript into assets that help listeners decide to press play, navigate the episode and come back. Accuracy beats hype: every claim, name and timestamp must match the transcript.

## When to use
- After recording/editing an episode, with a transcript (timestamped preferred: SRT, VTT, Descript or Riverside export, or "[00:12:30] Speaker:" format).
- Batch-processing back catalogue episodes for SEO and YouTube.

## Inputs to gather
1. Transcript with timestamps and speaker labels.
2. Show name, host(s), guest name and role, episode number.
3. Links mentioned or to include (guest site, books, tools, sponsor with promo code).
4. Platforms (YouTube, Spotify, Apple) and any house format or character limits.
5. Whether timestamps refer to the final edit (if the intro/ads were added after transcription, ask for the offset).

## Workflow
1. **Read the whole transcript first.** Identify the arc: main topics, turning points, the most surprising claim, practical advice, stories.
2. **Chapters.**
   - YouTube requirements: the first chapter must start at 00:00, at least 3 chapters, each at least 10 seconds long, listed in ascending order in the description as \`MM:SS Title\` (or \`H:MM:SS\` past one hour).
   - Aim for one chapter every 4-10 minutes in interviews; split at topic changes, not mid-answer. Place the timestamp at the start of the question that opens the topic.
   - Titles: 3-7 words, specific and curiosity-driven ("Why we killed our best-selling product", not "Product discussion").
   - Apple Podcasts and Spotify can show chapters from timestamps in the description or from chapter metadata embedded in the file (ID3 CHAP frames for MP3; tools such as Forecast, Podcast Chapters or hosting-platform chapter editors). Recommend the user's host's supported method.
   - Validate and convert with \`scripts/chapters_tool.py\`: \`validate chapters.txt --duration H:MM:SS\` enforces the YouTube rules and flags generic or overlong chapters; \`shift --offset 0:45\` moves every chapter after the cold open when an intro or ad was inserted after transcription; \`export --format ffmetadata | podcast20 | vtt | youtube\` produces embeddable metadata (the script header has the ffmpeg command that writes MP3 CHAP frames or M4A chapters), Podcasting 2.0 JSON chapters, or WebVTT chapters.
3. **Titles.** 5 options under ~70 characters, leading with the most compelling idea or outcome; include the guest name when the guest is known to the audience. Avoid episode numbers at the start (wastes the visible part on mobile).
4. **Summary/description.** First 1-2 sentences are what shows in app previews: state who, what, and why it matters to the listener. Then 3-5 key takeaways as bullets. Include natural keywords people search for (the topic, guest name, problem solved) without stuffing.
5. **Show notes body.** Write takeaways as outcomes with the guest's specifics ("how Dana priced her first plan at 3x competitors and kept 90% of trials converting" — only if those numbers are said in the episode), not topics ("pricing"). Then: Takeaways, resources and links mentioned (with exact names; flag any unclear references as "[verify link]"), guest bio (2-3 sentences, from the transcript or provided info only), sponsor block, CTA (subscribe/review/newsletter — one primary).
6. **Pull quotes.** 3-6 verbatim quotes (lightly cleaned of filler words only), each with speaker and timestamp, under ~200 characters for social images.
7. **Clip candidates.** 3-5 moments of 30-90 seconds that stand alone: strong opener line, complete thought, emotional or contrarian payoff. Give start/end timestamps and a hook caption.
8. **QC.** Check every timestamp exists in the transcript, names are spelled consistently, no invented facts, links flagged where uncertain. Spot-check three chapter starts in the actual audio: transcripts exported from an unedited recording drift from the final file after every cut, not only at the intro.

## Output format
\`\`\`
# Episode <n>: <chosen title>
## Title options (5)
## Short description (preview, max ~250 characters)
## Show notes
<summary paragraph>
In this episode:
- takeaway 1 ...
Chapters:
00:00 Intro ...
Resources mentioned:
- <name> — <link or [verify link]>
About the guest: ...
## Pull quotes (quote — speaker, timestamp)
## Clip candidates (start-end, hook caption, why it works)
\`\`\`
See \`templates/show-notes.md\` for the full template.

## Quality checklist
- Chapters start at 00:00, ascending, at least 3, each at least 10 s.
- Every quote is verbatim and attributed correctly.
- No claim, number or link not supported by the transcript or user input.
- Preview text works standalone in 1-2 lines.
- Consistent spelling of names and brands.

## Pitfalls to avoid
- Chapter timestamps from the raw recording applied to an edited file (offsets).
- Generic chapter names ("Discussion", "Q&A part 2").
- Summaries that describe the conversation ("we talk about...") instead of the value ("how to...").
- Over-long show notes that bury links.
- Cleaning quotes so much that meaning changes.

## Example
Input: 68-minute interview transcript with "[00:12:30] Speaker:" timestamps; guest Dana Ruiz, founder of a bakery-software startup; a 45-second sponsor read was inserted at 00:00 after transcription.

Expected output (beginning):
\`\`\`
# Episode 42: Why Dana Ruiz Killed Her Best-Selling Product
## Title options
1. Why Dana Ruiz Killed Her Best-Selling Product (and Grew Anyway)
2. The Pricing Experiment That Doubled Bakery Software Revenue
...
## Short description
Dana Ruiz built software 400 bakeries pay for — then shut down the product that made most of her revenue.
How she decided, what she told customers, and the pricing test that replaced it.

Chapters (shifted +0:45 for the sponsor read; validated with chapters_tool.py):
00:00 Sponsor and cold open
02:59 Finding the first 10 bakeries
19:50 Why we killed our best-selling product
42:15 Pricing: the 3-tier experiment
\`\`\`
`,
    files: [
      {
        path: "templates/show-notes.md",
        content: `# <Show name> — Ep. <n>: <Title>
Guest: <Name>, <role @ company> | Host: <Name> | Duration: <hh:mm:ss> | Published: <date>

## Preview (max ~250 characters)
<Who + what + why it matters to the listener.>

## Summary
<3-5 sentences in plain language.>

## In this episode you'll learn
- <specific takeaway>
- <specific takeaway>
- <specific takeaway>

## Chapters
00:00 <Hook / cold open>
<MM:SS> <Chapter title>
<MM:SS> <Chapter title>

## Resources mentioned
- <Resource> — <URL or [verify link]>

## About <Guest>
<2-3 sentences. Where to find them: site / social.>

## Sponsor
<Sponsor> — <offer>, code <CODE>

## Connect
<One primary CTA: subscribe / review / newsletter link>

---
## Pull quotes
> "<quote>" — <Speaker>, <timestamp>

## Clip candidates
| Start | End | Hook caption | Why it works |
|---|---|---|---|
`,
      },
      {
        path: "scripts/chapters_tool.py",
        content: `#!/usr/bin/env python3
"""Validate, shift and export podcast/YouTube chapters. Standard library only.

chapters.txt: one chapter per line, "MM:SS Title" or "H:MM:SS Title" (as pasted in a YouTube description).

python chapters_tool.py validate chapters.txt [--duration 1:12:30]
python chapters_tool.py shift chapters.txt shifted.txt --offset 0:45      # intro/ad added before the content (+)
python chapters_tool.py export chapters.txt --format ffmetadata --duration 1:12:30 > chapters.ffmeta
python chapters_tool.py export chapters.txt --format podcast20 > chapters.json      # Podcasting 2.0 JSON chapters
python chapters_tool.py export chapters.txt --format vtt --duration 1:12:30 > chapters.vtt
python chapters_tool.py export chapters.txt --format youtube

Embed in the audio file (MP3 gets ID3 CHAP frames, M4A/MP4 gets chapter atoms):
  ffmpeg -i episode.mp3 -i chapters.ffmeta -map 0:a -map_metadata 0 -map_chapters 1 -c copy episode_chapters.mp3
"""
import argparse
import json
import re
import sys

LINE = re.compile(r"^\\s*(?:(\\d{1,2}):)?(\\d{1,2}):(\\d{2})\\s*[-–—:|]?\\s*(.+?)\\s*$")


def to_s(t: str) -> int:
    parts = [int(p) for p in t.strip().lstrip("+").split(":")]
    sign = -1 if t.strip().startswith("-") else 1
    parts = [abs(p) for p in parts]
    while len(parts) < 3:
        parts.insert(0, 0)
    h, m, s = parts
    return sign * (h * 3600 + m * 60 + s)


def fmt(s: int, force_hours: bool = False) -> str:
    h, rem = divmod(max(0, s), 3600)
    m, sec = divmod(rem, 60)
    return f"{h}:{m:02d}:{sec:02d}" if h or force_hours else f"{m:02d}:{sec:02d}"


def parse(path):
    chapters, bad = [], []
    for n, line in enumerate(open(path, encoding="utf-8"), 1):
        if not line.strip():
            continue
        m = LINE.match(line)
        if not m:
            bad.append((n, line.strip()))
            continue
        h, mi, se, title = m.groups()
        chapters.append([int(h or 0) * 3600 + int(mi) * 60 + int(se), title])
    return chapters, bad


def validate(a):
    ch, bad = parse(a.path)
    errors, warns = [], []
    for n, l in bad:
        errors.append(f"line {n} is not 'MM:SS Title': {l[:60]}")
    if not ch:
        errors.append("no chapters found")
    else:
        if ch[0][0] != 0:
            errors.append(f"first chapter starts at {fmt(ch[0][0])}; YouTube requires 00:00")
        if len(ch) < 3:
            errors.append(f"{len(ch)} chapters; YouTube requires at least 3")
        dur = to_s(a.duration) if a.duration else None
        for i, (t, title) in enumerate(ch):
            nxt = ch[i + 1][0] if i + 1 < len(ch) else dur
            if i and t <= ch[i - 1][0]:
                errors.append(f"{fmt(t)} '{title}' is not after the previous chapter")
            if nxt is not None and nxt - t < 10:
                errors.append(f"{fmt(t)} '{title}' lasts {nxt - t}s; YouTube requires at least 10 s")
            if dur is not None and t >= dur:
                errors.append(f"{fmt(t)} '{title}' starts after the episode ends ({fmt(dur)})")
            words = len(title.split())
            if words > 9 or len(title) > 60:
                warns.append(f"{fmt(t)} title is long ({len(title)} chars); 3-7 words read best")
            if re.fullmatch(r"(?i)(intro(duction)?|discussion|q&a|part \\d+|chapter \\d+|outro|misc)", title.strip()):
                warns.append(f"{fmt(t)} '{title}' is generic; name what the listener gets")
            if nxt is not None and nxt - t > 15 * 60:
                warns.append(f"{fmt(t)} '{title}' runs {(nxt - t) // 60} min; consider splitting at a topic change")
    for e in errors:
        print("ERROR", e)
    for w in warns:
        print("WARN ", w)
    print(f"{len(ch)} chapters, {len(errors)} errors, {len(warns)} warnings")
    return 1 if errors else 0


def shift(a):
    ch, bad = parse(a.path)
    if bad:
        sys.exit(f"unparseable lines: {bad[:3]}")
    off = to_s(a.offset)
    out = []
    for i, (t, title) in enumerate(ch):
        nt = 0 if i == 0 else t + off
        out.append((nt, title))
    hours = any(t >= 3600 for t, _ in out)
    with open(a.output, "w", encoding="utf-8") as f:
        f.write("\\n".join(f"{fmt(t, hours)} {title}" for t, title in out) + "\\n")
    print(f"shifted {len(out) - 1} chapters by {off:+d}s (first chapter kept at 00:00) -> {a.output}")
    return 0


def export(a):
    ch, bad = parse(a.path)
    if bad:
        sys.exit(f"unparseable lines: {bad[:3]}")
    dur = to_s(a.duration) if a.duration else None
    ends = [ch[i + 1][0] for i in range(len(ch) - 1)] + [dur]
    if a.format in ("ffmetadata", "vtt") and dur is None:
        sys.exit("--duration is required for this format (end time of the last chapter)")
    if a.format == "youtube":
        hours = any(t >= 3600 for t, _ in ch) or (dur or 0) >= 3600
        print("\\n".join(f"{fmt(t, hours)} {title}" for t, title in ch))
    elif a.format == "ffmetadata":
        print(";FFMETADATA1")
        for (t, title), end in zip(ch, ends):
            safe = re.sub(r"([=;#\\\\\\n])", r"\\\\\\1", title)
            print(f"\\n[CHAPTER]\\nTIMEBASE=1/1000\\nSTART={t * 1000}\\nEND={end * 1000}\\ntitle={safe}")
    elif a.format == "podcast20":
        print(json.dumps({"version": "1.2.0", "chapters": [{"startTime": t, "title": title} for t, title in ch]},
                         ensure_ascii=False, indent=2))
    elif a.format == "vtt":
        def v(s):
            return f"{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}.000"
        print("WEBVTT\\n")
        for i, ((t, title), end) in enumerate(zip(ch, ends), 1):
            print(f"{i}\\n{v(t)} --> {v(end)}\\n{title}\\n")
    return 0


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    v = sub.add_parser("validate")
    v.add_argument("path")
    v.add_argument("--duration")
    v.set_defaults(fn=validate)
    s = sub.add_parser("shift")
    s.add_argument("path")
    s.add_argument("output")
    s.add_argument("--offset", required=True, help="e.g. 0:45 or -0:12")
    s.set_defaults(fn=shift)
    e = sub.add_parser("export")
    e.add_argument("path")
    e.add_argument("--format", choices=["youtube", "ffmetadata", "podcast20", "vtt"], required=True)
    e.add_argument("--duration")
    e.set_defaults(fn=export)
    a = ap.parse_args()
    sys.exit(a.fn(a))


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "srt-subtitle-generator",
    title: "SRT Subtitle Generator & Fixer",
    category: "video-audio",
    tagline: "Create, clean and validate SRT/VTT subtitles that meet professional reading-speed and line-length standards.",
    description:
      "Creates and fixes subtitles in SRT and WebVTT: segments transcripts into readable cues, enforces line length, two-line limits, reading speed (characters per second), minimum durations and gaps, shifts timings, converts SRT to VTT, translates while preserving timing, and validates files with a bundled Python tool. Use when the user asks to create subtitles or captions, fix an SRT file, sync or shift subtitles, or convert SRT to VTT.",
    tools: ["Python", "Subtitle Edit", "Aegisub", "YouTube Studio", "Whisper"],
    tags: ["subtitles", "srt", "captions", "webvtt", "accessibility", "localization"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Valid SRT (and VTT) file following readability standards",
      "Validation report: overlaps, CPS, line length, durations",
      "Constant shift or linear drift correction (two sync points or frame-rate pair)",
      "Translated subtitles with preserved timing and line limits",
    ],
    examplePrompts: [
      "Turn this timestamped transcript into an SRT file for YouTube.",
      "My subtitles are 2.5 seconds late — fix the SRT.",
      "Check this SRT for reading-speed problems and convert it to VTT.",
    ],
    publishedAt: "2026-07-08",
    body: `# SRT Subtitle Generator & Fixer

Make subtitles people can actually read: short lines, sensible breaks, enough time on screen, and timing that matches speech. Validate with the bundled tool before delivery.

## When to use
- Generating SRT/VTT from a transcript or from speech-to-text output (Whisper, Descript, Premiere, YouTube auto-captions).
- Fixing broken numbering, overlaps, drift, or unreadable cues.
- Translating subtitles while keeping sync.
- Converting SRT to WebVTT for web players.

## Inputs to gather
1. The source: transcript with timestamps (word-level ideal), or an existing SRT/VTT.
2. Platform/spec: YouTube, Netflix-style professional spec, social burn-in, broadcast. Defaults below follow common professional practice.
3. Language(s) and whether these are subtitles (dialogue translation) or captions for deaf and hard-of-hearing viewers (SDH: include speaker IDs and sound cues like [door slams]).
4. Frame rate if timing must snap to frames.

## Default standards (adjust to spec)
| Rule | Default |
|---|---|
| Max characters per line | 42 (Latin scripts); 32-37 for vertical/mobile burn-in |
| Max lines per cue | 2 |
| Reading speed | at most 17 characters per second for adults (20 is a common upper bound for fast content); 13-15 for children |
| Min duration | 0.833 s (20 frames at 24 fps) |
| Max duration | 7 s |
| Min gap between cues | 2 frames (about 83 ms at 24 fps) |

## Workflow
1. **Segment by meaning.** Break cues at sentence ends, then at clause boundaries (after commas, before conjunctions or prepositions). Never split an article from its noun, a first name from a last name, or a verb from its auxiliary across lines.
2. **Line breaking.** Prefer a bottom-heavy pyramid (shorter top line) when both lines are needed; keep line lengths balanced otherwise. One line if it fits.
3. **Timing.** Diagnose sync problems before fixing them: compare the offset at the first and the last line of dialogue. Same offset -> \`shift\`. Offset grows steadily -> \`retime\` with two sync points (an offset ratio near 25/23.976 = 1.0427 means a frame-rate mismatch). Offset jumps at one point -> an edit was made after subtitling; shift only the cues after that point. Start the cue at speech onset (word-level timestamps) and end when speech ends, extended to satisfy min duration and reading speed if there is room before the next cue. Do not cross shot changes when known (move the in/out to the cut if within ~0.5 s).
4. **Edit for reading speed.** If CPS is too high: merge with a neighbour cue if timing allows, else condense the text (remove fillers, repetitions, false starts) without changing meaning. Verbatim is required only for some accessibility/legal contexts; ask.
5. **SDH extras** (captions): speaker labels when off-screen or ambiguous ("JANE:"), sound descriptions in brackets, music notes (♪) for lyrics.
6. **Translate** (if requested): translate per cue keeping meaning across cue boundaries; then re-apply line and CPS limits in the target language (German/French often run 20-30% longer than English: condense).
7. **Validate** with \`scripts/srt_tools.py validate file.srt\`; fix all errors and review warnings.
8. **Deliver**: UTF-8 (no BOM unless the target requires it), CRLF or LF as specified, sequential numbering from 1. Convert to VTT if needed with \`scripts/srt_tools.py to-vtt\`.

## Using the bundled script
\`\`\`bash
python scripts/srt_tools.py validate subs.srt --max-cps 17 --max-chars 42
python scripts/srt_tools.py shift subs.srt fixed.srt --ms 2500      # delay by 2.5 s (negative to advance)
python scripts/srt_tools.py fix subs.srt fixed.srt                  # renumber, rewrap, split 3+ line cues, fix overlaps/min gaps
python scripts/srt_tools.py retime subs.srt fixed.srt --sync 00:00:05,000=00:00:05,400 01:10:00,000=01:13:02,500
python scripts/srt_tools.py retime subs.srt fixed.srt --fps-from 25 --fps-to 23.976
python scripts/srt_tools.py to-vtt subs.srt subs.vtt
\`\`\`
\`fix\` splits cues that need more than two lines into several cues (at punctuation where possible) and shares the original time by character count, then reports cues it could not bring to the minimum duration — those need merging or condensing by hand. \`retime\` applies a linear correction for progressive drift from two sync points (subtitle time = correct time, one near the start and one near the end) or from a frame-rate pair. Standard library only (Python 3.9+).

## SRT format reminder
\`\`\`
1
00:00:01,000 --> 00:00:03,200
First line of the cue
second line

2
00:00:03,400 --> 00:00:05,900
Next cue
\`\`\`
Comma before milliseconds in SRT; WebVTT uses a period and starts with a "WEBVTT" header line.

## Output format
- The subtitle file content in a code block (or written to disk in Claude Code).
- Validation summary: cue count, errors fixed, remaining warnings with cue numbers.
- Notes on condensations made (for verbatim-sensitive content).

## Quality checklist
- \`srt_tools.py validate\` reports 0 errors; every remaining warning (CPS, line length, duration) was reviewed and either fixed or accepted for a stated reason.
- Spot-check sync at the start, the middle and the end of the video, not only the first minute.
- No cue splits a name, a number and its unit, or an article from its noun across lines or cues.
- Names, brands and technical terms match a provided glossary; numbers and units match the audio.
- SDH files include speaker IDs and meaningful sound cues; plain subtitles do not.
- Burned-in subtitles stay out of the platform's UI zones; sidecar files are UTF-8 and numbered from 1.

## Pitfalls to avoid
- Fixed-length chunking that cuts sentences mid-phrase.
- Applying a constant shift when drift is progressive (frame-rate mismatch such as 23.976 vs 25 fps): use a linear re-time (scale) instead.
- Three-line cues and lines over 42 characters on TV/web players.
- Translating with machine output only; review idioms, names and numbers.
- Burned-in subtitles in the platform UI safe zones (bottom of TikTok/Reels covered by captions and buttons).

## Example
Input: "My subtitles are fine at the start but about 3 minutes late by the end of this 70-minute film. Here is the SRT."

Expected output (beginning):
\`\`\`
## Diagnosis
First dialogue line: subtitle 00:00:05,000, audio 00:00:05,400 (+0.4 s). Last line: subtitle 01:10:00,000,
audio 01:13:02,500 (+182.5 s). The offset grows steadily, so this is drift, not a late start.
\`\`\`
Correction — the drift is progressive, so a constant shift cannot fix it:
\`\`\`bash
python scripts/srt_tools.py retime film.srt film_synced.srt --sync 00:00:05,000=00:00:05,400 01:10:00,000=01:13:02,500
# prints the scale factor (about 1.043 here); 25 / 23.976 = 1.0427, so the subtitles were timed for a 25 fps version
python scripts/srt_tools.py validate film_synced.srt
\`\`\`
Validation summary: 1184 cues, 0 errors; 23 warnings (CPS over 17 in fast dialogue at cues 212-219, condensed as listed below).
`,
    files: [
      {
        path: "scripts/srt_tools.py",
        content: `#!/usr/bin/env python3
"""SRT utilities: validate, shift, fix, to-vtt. Standard library only.

python srt_tools.py validate in.srt [--max-cps 17] [--max-chars 42] [--max-lines 2]
python srt_tools.py shift in.srt out.srt --ms 2500
python srt_tools.py fix in.srt out.srt [--max-chars 42] [--min-gap-ms 83] [--min-dur-ms 833]
python srt_tools.py to-vtt in.srt out.vtt
python srt_tools.py retime in.srt out.srt --sync 00:00:05,000=00:00:05,400 01:10:00,000=01:13:02,500
python srt_tools.py retime in.srt out.srt --fps-from 25 --fps-to 23.976

retime fixes progressive drift (the gap grows over the file): give two sync points (subtitle time =
correct time) near the start and the end, or the frame-rate pair when subtitles were timed for a
different frame rate. A constant offset only needs "shift".
"""
import argparse
import re
import sys
import textwrap
from dataclasses import dataclass

TS = re.compile(r"(\\d{1,2}):(\\d{2}):(\\d{2})[,.](\\d{1,3})")


@dataclass
class Cue:
    start: int  # ms
    end: int
    lines: list


def to_ms(s: str) -> int:
    m = TS.match(s.strip())
    if not m:
        raise ValueError(f"bad timestamp: {s}")
    h, mi, se, ms = m.groups()
    return ((int(h) * 60 + int(mi)) * 60 + int(se)) * 1000 + int(ms.ljust(3, "0"))


def fmt(ms: int, sep: str = ",") -> str:
    ms = max(0, ms)
    h, rem = divmod(ms, 3_600_000)
    m, rem = divmod(rem, 60_000)
    s, ms = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}{sep}{ms:03d}"


def parse(path: str) -> list:
    text = open(path, encoding="utf-8-sig").read().replace("\\r\\n", "\\n").replace("\\r", "\\n")
    cues = []
    for block in re.split(r"\\n\\s*\\n", text.strip()):
        lines = [l for l in block.split("\\n")]
        if lines and lines[0].strip().isdigit():
            lines = lines[1:]
        if not lines or "-->" not in lines[0]:
            if any(l.strip() for l in lines):
                print(f"warning: skipped malformed block: {block[:60]!r}", file=sys.stderr)
            continue
        a, b = lines[0].split("-->")
        cues.append(Cue(to_ms(a), to_ms(b.split()[0]), [l.strip() for l in lines[1:] if l.strip()]))
    return cues


def write(cues: list, path: str, vtt: bool = False) -> None:
    out = ["WEBVTT", ""] if vtt else []
    for i, c in enumerate(cues, 1):
        if not vtt:
            out.append(str(i))
        sep = "." if vtt else ","
        out.append(f"{fmt(c.start, sep)} --> {fmt(c.end, sep)}")
        out.extend(c.lines)
        out.append("")
    with open(path, "w", encoding="utf-8", newline="\\n") as f:
        f.write("\\n".join(out))


def visible_len(line: str) -> int:
    return len(re.sub(r"<[^>]+>|\\{[^}]+\\}", "", line))


def validate(a) -> int:
    cues = parse(a.input)
    errors, warnings = [], []
    for i, c in enumerate(cues, 1):
        dur = c.end - c.start
        chars = sum(visible_len(l) for l in c.lines)
        if dur <= 0:
            errors.append(f"#{i}: end before start")
            continue
        if i > 1 and c.start < cues[i - 2].end:
            errors.append(f"#{i}: overlaps previous cue by {cues[i - 2].end - c.start} ms")
        if not c.lines:
            errors.append(f"#{i}: empty cue")
        if len(c.lines) > a.max_lines:
            errors.append(f"#{i}: {len(c.lines)} lines (max {a.max_lines})")
        for l in c.lines:
            if visible_len(l) > a.max_chars:
                warnings.append(f"#{i}: line has {visible_len(l)} chars (max {a.max_chars}): {l[:50]}")
        cps = chars / (dur / 1000)
        if cps > a.max_cps:
            warnings.append(f"#{i}: {cps:.1f} chars/s (max {a.max_cps})")
        if dur < 833:
            warnings.append(f"#{i}: duration {dur} ms (< 833 ms)")
        if dur > 7000:
            warnings.append(f"#{i}: duration {dur} ms (> 7000 ms)")
    for e in errors:
        print("ERROR", e)
    for w in warnings:
        print("WARN ", w)
    print(f"{len(cues)} cues, {len(errors)} errors, {len(warnings)} warnings")
    return 1 if errors else 0


def shift(a) -> int:
    cues = parse(a.input)
    for c in cues:
        c.start += a.ms
        c.end += a.ms
    cues = [c for c in cues if c.end > 0]
    for c in cues:
        c.start = max(0, c.start)
    write(cues, a.output)
    print(f"shifted {len(cues)} cues by {a.ms} ms -> {a.output}")
    return 0


def rewrap(lines: list, width: int) -> list:
    text = " ".join(lines)
    if visible_len(text) <= width:
        return [text]
    wrapped = textwrap.wrap(text, width=width)
    if len(wrapped) == 2:
        # balance: try a break that minimizes the length difference
        words = text.split()
        best = None
        for k in range(1, len(words)):
            l1, l2 = " ".join(words[:k]), " ".join(words[k:])
            if len(l1) <= width and len(l2) <= width:
                score = abs(len(l1) - len(l2)) + (0 if len(l1) <= len(l2) else 2)
                if best is None or score < best[0]:
                    best = (score, [l1, l2])
        if best:
            return best[1]
    return wrapped


def split_text(text: str, width: int) -> list:
    """Split text into chunks that each fit in 2 lines, preferring sentence/clause boundaries."""
    words = text.split()
    chunks, cur = [], []
    for w in words:
        trial = " ".join(cur + [w])
        if cur and len(rewrap([trial], width)) > 2:
            # back off to the last punctuation inside cur if it leaves a reasonable chunk
            cut = max((i for i, x in enumerate(cur[:-1]) if x[-1] in ".,;:!?"), default=None)
            if cut is not None and cut >= len(cur) // 2:
                chunks.append(" ".join(cur[: cut + 1]))
                cur = cur[cut + 1:]
            else:
                chunks.append(" ".join(cur))
                cur = []
        cur.append(w)
    if cur:
        chunks.append(" ".join(cur))
    return chunks


def fix(a) -> int:
    cues = sorted(parse(a.input), key=lambda c: c.start)
    cues = [c for c in cues if c.lines]
    out = []
    n_split = 0
    for c in cues:
        text = " ".join(c.lines)
        lines = rewrap(c.lines, a.max_chars)
        if len(lines) <= 2:
            out.append(Cue(c.start, c.end, lines))
            continue
        parts = split_text(text, a.max_chars)
        n_split += 1
        total = sum(len(p) for p in parts)
        t = c.start
        for i, p in enumerate(parts):
            dur = (c.end - c.start) * len(p) / total
            end = c.end if i == len(parts) - 1 else round(t + dur)
            out.append(Cue(round(t), end, rewrap([p], a.max_chars)))
            t = end
    short = 0
    for i, c in enumerate(out):
        nxt = out[i + 1].start if i + 1 < len(out) else None
        if c.end - c.start < a.min_dur_ms:
            c.end = c.start + a.min_dur_ms
        if nxt is not None and c.end > nxt - a.min_gap_ms:
            c.end = max(c.start + 1, nxt - a.min_gap_ms)
        if c.end - c.start < a.min_dur_ms:
            short += 1
    write(out, a.output)
    msg = f"wrote {len(out)} cues -> {a.output}"
    if n_split:
        msg += f"; split {n_split} overlong cue(s) by character share of their time"
    if short:
        msg += f"; {short} cue(s) still under {a.min_dur_ms} ms because the next cue starts too soon: merge or condense them"
    print(msg)
    return 0


def retime(a) -> int:
    cues = parse(a.input)
    if a.sync:
        if len(a.sync) != 2:
            raise SystemExit("--sync needs exactly two points: OLD=NEW OLD=NEW")
        (o1, n1), (o2, n2) = [tuple(to_ms(x) for x in p.split("=")) for p in a.sync]
        if o1 == o2:
            raise SystemExit("sync points must be at different times")
        scale = (n2 - n1) / (o2 - o1)
        offset = n1 - o1 * scale
    elif a.fps_from and a.fps_to:
        scale, offset = a.fps_from / a.fps_to, 0.0
    else:
        raise SystemExit("give --sync OLD=NEW OLD=NEW or --fps-from/--fps-to")
    for c in cues:
        c.start = round(c.start * scale + offset)
        c.end = round(c.end * scale + offset)
    cues = [c for c in cues if c.end > 0]
    for c in cues:
        c.start = max(0, c.start)
    write(cues, a.output)
    print(f"retimed {len(cues)} cues: new = old x {scale:.6f} {offset:+.0f} ms -> {a.output}")
    return 0


def to_vtt(a) -> int:
    write(parse(a.input), a.output, vtt=True)
    print(f"wrote {a.output}")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    v = sub.add_parser("validate")
    v.add_argument("input")
    v.add_argument("--max-cps", type=float, default=17)
    v.add_argument("--max-chars", type=int, default=42)
    v.add_argument("--max-lines", type=int, default=2)
    v.set_defaults(fn=validate)
    s = sub.add_parser("shift")
    s.add_argument("input")
    s.add_argument("output")
    s.add_argument("--ms", type=int, required=True)
    s.set_defaults(fn=shift)
    f = sub.add_parser("fix")
    f.add_argument("input")
    f.add_argument("output")
    f.add_argument("--max-chars", type=int, default=42)
    f.add_argument("--min-gap-ms", type=int, default=83)
    f.add_argument("--min-dur-ms", type=int, default=833)
    f.set_defaults(fn=fix)
    r = sub.add_parser("retime")
    r.add_argument("input")
    r.add_argument("output")
    r.add_argument("--sync", nargs="+", help="two points OLD=NEW, e.g. 00:00:05,000=00:00:05,400")
    r.add_argument("--fps-from", type=float)
    r.add_argument("--fps-to", type=float)
    r.set_defaults(fn=retime)
    t = sub.add_parser("to-vtt")
    t.add_argument("input")
    t.add_argument("output")
    t.set_defaults(fn=to_vtt)
    a = ap.parse_args()
    return a.fn(a)


if __name__ == "__main__":
    sys.exit(main())
`,
      },
    ],
  },
  {
    slug: "youtube-thumbnail-concepts",
    title: "YouTube Thumbnail Concepts",
    category: "video-audio",
    tagline: "Thumbnail concepts that earn the click honestly — composition, text, contrast and A/B test variants.",
    description:
      "Creates YouTube thumbnail concepts and briefs: aligns thumbnail with the title promise, defines focal subject, emotion, composition, text (0-4 words), color contrast and mobile legibility, writes designer or AI image prompts, and plans A/B variants for YouTube's Test and Compare. Use when the user asks for thumbnail ideas, a thumbnail brief, to improve click-through rate, or to critique a thumbnail.",
    tools: ["YouTube Studio", "Photoshop", "Figma", "Canva", "Pillow"],
    tags: ["youtube", "thumbnails", "ctr", "design brief", "packaging"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "3-5 thumbnail concepts tied to title options",
      "Designer brief per concept (layout, assets, colors, text)",
      "Image-generation or photo-shoot prompts",
      "A/B test plan and critique checklist",
      "Spec check and mobile-size comparison sheet of thumbnail files (thumb_check.py)",
    ],
    examplePrompts: [
      "Give me thumbnail ideas for a video titled 'I tried living on $10 a day in Paris'.",
      "Critique my thumbnail — CTR is 2.1% and dropping.",
      "Write a brief for my designer for three thumbnail variants to A/B test.",
    ],
    publishedAt: "2026-08-19",
    body: `# YouTube Thumbnail Concepts

A thumbnail and title are one package: together they make a promise the video keeps. Design for a phone screen at a glance: one idea, one focal point, instantly readable.

## When to use
- Ideating packaging before or after filming.
- Briefing a designer or generating mockups.
- Diagnosing low click-through rate (CTR) or critiquing existing thumbnails.

## Inputs to gather
1. Video topic, title candidates and the single most interesting moment/result in the video.
2. Channel niche and audience; examples of the channel's best-performing thumbnails.
3. Available assets (raw frames, photos of the creator, product shots, screenshots) or whether a shoot is possible.
4. Brand constraints (fonts, colors, face/no face).
5. For critiques: the thumbnail image, title, impressions CTR and traffic source mix (browse vs search vs suggested).

## Workflow
1. **Find the visual promise.** What would make the target viewer think "I need to see this"? Options: a result (before/after, finished build), a tension (versus, risk, mystery object), an emotion (shock, joy, confusion), a transformation, a big number, an unusual object or setting.
2. **Title-thumbnail split.** The thumbnail should not repeat the title. Title gives context; thumbnail gives the emotional or visual hook. Example: title "I Tried Living on $10 a Day in Paris"; thumbnail: creator's face reacting next to a receipt showing "$9.87", text "DAY 7".
3. **Compose** (for each concept):
   - One focal subject occupying a large part of the frame; at most 3 elements.
   - Faces: clear, expressive emotion matching the video's tone, eyes visible, facing toward the key object or text.
   - Text: 0-4 words, very large, high-contrast, thick sans-serif; complements the title. Avoid the bottom-right corner (the duration badge covers it).
   - Contrast: separate subject from background (rim light, outline/glow, blurred or darkened background); use complementary colors; check in grayscale for value contrast.
   - Legibility test: view at ~160 px wide (mobile feed size). If it reads, it works. With mockups or exports on disk, run \`python scripts/thumb_check.py a.png b.png c.png --sheet compare.png [--dark]\`: it checks size, 16:9 ratio, the 2 MB limit and format, prints relative value contrast and colourfulness per variant, and renders all variants side by side at 320 px, 160 px and in grayscale with the duration-badge corner blacked out — the fastest way to spot text hidden by the badge or a subject that disappears in grayscale.
   - Squint test for value contrast: if the subject and background have similar brightness in grayscale, separation relies on hue alone and collapses on small or dimmed screens; push the subject at least clearly lighter or darker than its surroundings.
   - Consistency: recognizable channel style without making every thumbnail look identical.
4. **Specs.** 1280x720 px (16:9), minimum width 640 px, JPG/PNG/GIF under 2 MB (check YouTube's current limits). Design safe from the timestamp corner and with good legibility in dark and light mode.
5. **Write briefs** for each concept: layout sketch description (left/right thirds), assets, background, text and font, colors, emotion/pose direction, and reference examples.
6. **Generate prompts** if mockups are needed (for AI image tools or a photo shoot shot list). Never fabricate misleading imagery of real people or events; don't use others' copyrighted images or trademarks without rights.
7. **Plan the test.** Pre-write the hypothesis per variant ("B wins if the result-first image beats the face-first image") so the outcome teaches something reusable. Use YouTube Studio's Test & Compare (up to three thumbnails tested on the same video; results based on watch time share). Test concepts that differ in idea, not tiny tweaks. Decide winners after the experiment concludes rather than early impressions.
8. **Critique mode.** Score: clarity of focal point, promise strength, text legibility, contrast, emotional cue, title complementarity, mobile legibility, honesty (does the video deliver it?). Give specific fixes. Compare CTR only within similar traffic sources and against the channel's own typical range, not generic benchmarks.

## Output format
\`\`\`
## Concept A — <name>
Promise: ...  | Pairs with title: ...
Layout: <left third: ..., right two-thirds: ...>
Text: "<words>" (font, color, outline)
Subject & emotion: ...
Background & color: ...
Assets needed: ...
Prompt / shot list: ...
## Concept B ...
## Test plan (which concepts to test, success metric, duration)
\`\`\`

## Quality checklist
- Readable at mobile size; one clear focal point.
- Text 4 words or fewer and not a copy of the title.
- Nothing important in the bottom-right corner.
- The video actually delivers what the thumbnail shows.
- Rights cleared for every image element.

## Pitfalls to avoid
- Clutter: multiple faces, arrows, circles and text competing.
- Tiny or thin fonts; text with low contrast against busy backgrounds.
- Misleading imagery (high CTR followed by low retention damages performance and trust).
- Copying a viral thumbnail format without the matching video payoff.
- Judging a thumbnail on a desktop monitor only.

## Example
Input: "Thumbnail ideas for 'I Tried Living on $10 a Day in Paris'. I have footage of me at a bakery, a supermarket receipt, and the Eiffel Tower at night."

Expected output (beginning):
\`\`\`
## Concept A — "The receipt"
Promise: can it actually be done? | Pairs with title: I Tried Living on $10 a Day in Paris
Layout: left third — creator's face, eyebrows raised, looking at the receipt; right two-thirds — crumpled receipt
held toward camera, total circled
Text: "$9.87" (heavy sans, white with black outline, on the receipt area, top-right — away from the badge corner)
Subject & emotion: disbelief, half-smile
Background & color: Paris street blurred and darkened 40%; warm receipt paper vs cool blue background
Assets needed: new photo (5 min shoot), receipt prop
## Concept B — "Luxury vs budget" (split screen: Eiffel Tower dinner vs baguette on a bench, text "DAY 7")
## Concept C — ...
## Test plan
Test & Compare: A vs B (different ideas: proof vs contrast). Decide when YouTube reports a result; keep the loser's
lesson in the channel's thumbnail notes.
\`\`\`
`,
    files: [
      {
        path: "scripts/thumb_check.py",
        content: `#!/usr/bin/env python3
"""Check YouTube thumbnails and build a mobile-size comparison sheet. Requires Pillow (pip install pillow).

python thumb_check.py thumbA.png thumbB.jpg thumbC.png --sheet compare.png [--dark]

Per file: pixel size and aspect ratio, file size vs the upload limit, format, mean luminance,
RMS contrast of the luminance channel, and colourfulness (Hasler & Suesstrunk metric) — compare
variants against each other rather than against absolute targets.
The sheet shows each thumbnail at feed sizes (320 px and 160 px wide), a grayscale copy to judge
value contrast, and a shaded box where YouTube's duration badge sits (bottom-right).
"""
import argparse
import math
import os
import sys

from PIL import Image, ImageDraw, ImageOps, ImageStat

MAX_BYTES = 2 * 1024 * 1024  # YouTube custom thumbnail limit at the time of writing: check current help pages


def metrics(img):
    rgb = img.convert("RGB").resize((320, 180))
    gray = ImageOps.grayscale(rgb)
    st = ImageStat.Stat(gray)
    mean = st.mean[0]
    rms = st.stddev[0]
    r_, g_, b_ = rgb.split()
    px = list(zip(r_.tobytes(), g_.tobytes(), b_.tobytes()))
    rg = [r - g for r, g, b in px]
    yb = [0.5 * (r + g) - b for r, g, b in px]

    def ms(v):
        m = sum(v) / len(v)
        return m, math.sqrt(sum((x - m) ** 2 for x in v) / len(v))

    (mrg, srg), (myb, syb) = ms(rg), ms(yb)
    colourful = math.sqrt(srg ** 2 + syb ** 2) + 0.3 * math.sqrt(mrg ** 2 + myb ** 2)
    return mean, rms, colourful


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--sheet", help="write a comparison PNG")
    ap.add_argument("--dark", action="store_true", help="sheet background like YouTube dark mode")
    a = ap.parse_args()
    imgs, problems = [], 0
    print("| file | size px | ratio | KB | format | mean lum | RMS contrast | colourfulness | issues |")
    print("|---|---|---|---|---|---|---|---|---|")
    for f in a.files:
        try:
            im = Image.open(f)
            im.load()
        except Exception as e:
            print(f"| {f} | unreadable: {e} |")
            problems += 1
            continue
        w, h = im.size
        kb = os.path.getsize(f) / 1024
        issues = []
        if abs(w / h - 16 / 9) > 0.01:
            issues.append("not 16:9")
        if w < 640:
            issues.append("width under 640 px")
        if (w, h) != (1280, 720) and w >= 640:
            issues.append("1280x720 recommended")
        if os.path.getsize(f) > MAX_BYTES:
            issues.append("over 2 MB")
        if im.format not in ("JPEG", "PNG", "GIF", "BMP"):
            issues.append(f"format {im.format}")
        mean, rms, col = metrics(im)
        problems += any(i for i in issues if i != "1280x720 recommended")
        print(f"| {os.path.basename(f)} | {w}x{h} | {w / h:.3f} | {kb:.0f} | {im.format} | {mean:.0f} | {rms:.0f} | {col:.0f} | {', '.join(issues) or 'ok'} |")
        imgs.append((os.path.basename(f), im.convert("RGB")))
    if len(imgs) > 1:
        best = max(imgs, key=lambda x: metrics(x[1])[1])[0]
        print(f"\\nHighest value contrast: {best}. Contrast and colourfulness are relative signals only; "
              "judge the 160 px column for whether the idea reads in one glance.")
    if a.sheet and imgs:
        bg = (15, 15, 15) if a.dark else (255, 255, 255)
        fg = (240, 240, 240) if a.dark else (20, 20, 20)
        cols = [320, 160, 160]
        pad = 16
        row_h = 180 + 28
        W = sum(cols) + pad * (len(cols) + 1)
        H = pad + row_h * len(imgs)
        sheet = Image.new("RGB", (W, H), bg)
        d = ImageDraw.Draw(sheet)
        for r, (name, im) in enumerate(imgs):
            y = pad + r * row_h
            x = pad
            for i, cw in enumerate(cols):
                ch = round(cw * 9 / 16)
                thumb = im.resize((cw, ch), Image.LANCZOS)
                if i == 2:
                    thumb = ImageOps.grayscale(thumb).convert("RGB")
                sheet.paste(thumb, (x, y))
                bw, bh = round(cw * 0.16), round(ch * 0.13)
                d.rectangle([x + cw - bw - 4, y + ch - bh - 4, x + cw - 4, y + ch - 4], fill=(0, 0, 0))
                x += cw + pad
            d.text((pad, y + 182), f"{name}   (320 px | 160 px | grayscale; black box = duration badge)", fill=fg)
        sheet.save(a.sheet)
        print(f"Wrote {a.sheet}")
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "sound-design-brief",
    title: "Sound Design Brief",
    category: "video-audio",
    tagline: "Spec the sound of your video, game trailer or ad — cue sheet, sonic palette, mix targets and delivery specs.",
    description:
      "Produces professional sound design briefs and cue sheets for videos, ads, trailers, apps and games: sonic identity and references, scene-by-scene cue list (SFX, ambience, foley, music, silence), mix priorities, loudness and delivery specs, and a sourcing plan from licensed libraries. Use when the user asks for a sound design brief, audio direction, a cue sheet, SFX list, or how a video should sound.",
    tools: ["Pro Tools", "Logic Pro", "Reaper", "Fairlight", "Epidemic Sound", "Soundly"],
    tags: ["sound design", "audio post", "sfx", "cue sheet", "mixing", "foley"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Sonic identity statement with reference tracks/moments",
      "Timestamped cue sheet (SFX, ambience, foley, music, dialogue)",
      "Mix priorities and loudness/delivery specs",
      "Asset sourcing and licensing plan",
    ],
    examplePrompts: [
      "Write a sound design brief for our 45-second product launch video.",
      "Create a cue sheet of sound effects for this storyboard.",
      "How should our app's UI sounds feel? Write a brief for a sound designer.",
    ],
    publishedAt: "2026-10-07",
    body: `# Sound Design Brief

Sound carries emotion, rhythm and clarity; half of what viewers perceive as "production value" is audio. A good brief lets a sound designer deliver the right result on the first pass and gives the editor a clear plan if no designer is involved.

## When to use
- Ads, product videos, trailers, explainers, short films, YouTube intros, game or app audio.
- Turning a storyboard or edit into an SFX/music plan.
- Writing audio direction for freelancers or an agency.

## Inputs to gather
1. The project: format, duration, platform(s), audience, and the edit or storyboard (with timestamps if possible).
2. Desired feeling in 3 words (e.g. "precise, warm, confident") and brand attributes.
3. Existing assets: voiceover, music (licensed?), brand sonic logo.
4. References: videos, games, or films whose sound fits (timestamps of specific moments).
5. Delivery requirements (loudness, stems, file formats) and budget/time.

## Workflow
1. **Define the sonic identity.** Write a short statement: palette (organic vs synthetic, analog warmth vs digital precision), density (sparse vs layered), dynamic shape (build to a climax, constant energy, contrast of loud/silent), and what to avoid (e.g. "no cartoonish whooshes, no stock 'tech' bleeps"). Map each brand attribute to sonic choices (precise: short transients, clean high end; warm: low-mid body, room tone, soft attacks).
2. **Analyze the picture.** Go scene by scene: what is on screen, what is the emotional beat, where are the cuts, what must the viewer notice. Mark hit points (logo reveals, product interactions, transitions, text pops).
3. **Build the cue sheet** (\`templates/cue-sheet.csv\`): timestamp in/out, scene, layer (dialogue/VO, music, SFX hard effects, foley, ambience/room tone, UI, transition), description, purpose, sync type (hard sync to frame vs loose), source (record, library, synthesize), priority.
4. **Use silence and contrast.** Plan at least one moment of reduced sound before a key reveal; contrast makes impact.
5. **Music direction.** Tempo (BPM) and whether edits cut to the beat, instrumentation, energy curve, where music drops for VO, and ending (button ending vs fade). Licensing: confirm the license covers the platforms, paid ads, territory and duration; keep license records. Not legal advice — have someone qualified review licenses for paid campaigns.
6. **Mix priorities.** Ordered list (usually: dialogue/VO intelligibility > key hit SFX > music > ambience). Ducking amounts, stereo width, low-end management (high-pass non-bass elements), mono compatibility for phones.
   - Give each layer a frequency lane so nothing fights the voice: VO owns roughly 1-4 kHz for intelligibility, so ask for music that leaves that band open under speech (or a dynamic EQ dip keyed from the VO); sub and kick own the low end; UI and sparkle sounds sit above the voice; ambience stays wide and low in level.
   - Phone-speaker reality: most small speakers reproduce little below roughly 150-200 Hz. A hit that only lives in the sub disappears on phones — layer it with a mid-range transient (a click or knock) so it still reads.
   - Hard-sync cues must land on the exact frame of the visual event; for impacts, starting the sound a frame early often feels more in sync than a frame late — check by stepping frame by frame.
7. **Loudness and delivery specs.**
   - Online video: commonly mixed around -14 LUFS integrated, true peak at or below -1 dBTP (platforms normalize; check current platform specs).
   - Broadcast: EBU R128 -23 LUFS (Europe), ATSC A/85 -24 LKFS (US), per the broadcaster's spec sheet.
   - Podcasts: around -16 LUFS stereo is a common target.
   - Deliverables: full mix WAV 48 kHz/24-bit; stems (dialogue, music, effects, M&E for localization); alt versions (no-VO, cutdowns).
8. **Sourcing plan.** Libraries (Epidemic Sound, Artlist, Soundly, Splice, BOOM Library, Pro Sound Effects), foley to record (product handling, clothes, footsteps), synthesized UI sounds. Note license tier for each source.
9. **Review loop.** Specify review on both studio monitors/headphones and phone speakers; list acceptance criteria.

## Output format
\`\`\`
# Sound design brief — <project>
## Overview (format, duration, platforms, deadline)
## Sonic identity (statement, palette, do / don't, references with timestamps)
## Music direction (tempo, instrumentation, energy curve, licensing)
## Cue sheet (table)
## Mix priorities
## Technical specs (loudness, sample rate, bit depth, stems, versions, file naming)
## Sourcing and licensing plan
## Review criteria
\`\`\`

## Quality checklist
- Every key visual beat has an intentional sound decision (including silence).
- Cue sheet timestamps match the locked edit version (version noted).
- Loudness target and true peak specified per deliverable.
- Licensing scope covers all intended uses.
- Mix tested on phone speakers.

## Pitfalls to avoid
- Over-sounding everything (a whoosh on every cut).
- Music fighting the voiceover in the 1-4 kHz range; carve EQ or duck.
- Library sounds that every viewer recognizes (the overused "Wilhelm"-style clichés) unless intentional.
- Briefs with adjectives only ("make it epic") and no references or timestamps.
- Delivering only a full mix without stems, blocking later localization or edits.

## Example
Input: "Sound design brief for our 45-second launch video for a smart thermostat (VO + product shots + app demo). Feeling: calm, precise, premium. Delivery: YouTube, Instagram, and a 15-second paid cutdown."

Expected output (beginning):
\`\`\`
# Sound design brief — Thermostat launch (45 s + 15 s cutdown)
## Sonic identity
Statement: a quiet home that responds to you. Palette: organic room tone + soft, precise synthetic UI sounds;
sparse; one build to the reveal, then calm. Don't: whooshes on every cut, "tech" bleeps, risers longer than 2 s.
Brand mapping: calm -> low density, long reverb tails at low level; precise -> short, clean transients on every
dial tick; premium -> felt and metal foley recorded close, no plastic clicks.
## Cue sheet (excerpt)
| ID | TC in | Layer | Description | Purpose | Sync |
| AMB-01 | 00:00:00:00 | ambience | Living room at dawn, distant birds, no traffic | Sets "home" before any product | loose |
| FOL-03 | 00:00:06:12 | foley | Thumb rotates dial: 6 soft detents matching the 6 visible ticks | Precision | hard, per frame |
| SIL-01 | 00:00:20:00 | silence | Music cuts, room tone only for 0.8 s before the reveal | Contrast | loose |
## Technical specs
Web masters: -14 LUFS integrated, true peak -1 dBTP; stems: VO, music, SFX, M&E; 48 kHz / 24-bit WAV.
\`\`\`
`,
    files: [
      {
        path: "templates/cue-sheet.csv",
        content: `cue_id,tc_in,tc_out,scene,layer,description,purpose,sync,source,priority,notes
SFX-001,00:00:00:00,00:00:01:12,Cold open,ambience,Quiet office room tone with distant HVAC,Grounds the scene,loose,library (Soundly),medium,
SFX-002,00:00:01:12,00:00:01:20,Product reveal,hard sfx,Soft magnetic click as lid closes,Highlights premium build,hard,foley record,high,match frame 00:00:01:15
MUS-001,00:00:02:00,00:00:30:00,Main,music,Minimal pulse 110 BPM building to full beat at reveal,Energy and pacing,cut to beat,licensed track,high,duck -15 dB under VO
UI-001,00:00:12:05,00:00:12:10,App demo,ui,Short glassy tick on button tap,Feedback for interaction,hard,synthesized,medium,
SIL-001,00:00:24:00,00:00:25:00,Pre-logo,silence,Pull everything to room tone,Contrast before logo,loose,-,high,
LOGO-001,00:00:25:00,00:00:27:00,End card,sonic logo,Brand sonic logo,Brand recall,hard,brand asset,high,
`,
      },
    ],
  },
  {
    slug: "short-form-video-repurposing",
    title: "Short-Form Video Repurposing",
    category: "video-audio",
    tagline: "Turn one long video or podcast into a week of Shorts, Reels and TikToks — clip selection, hooks, captions and edit specs.",
    description:
      "Repurposes long-form videos, podcasts and webinars into short-form clips for YouTube Shorts, Instagram Reels, TikTok and LinkedIn: finds standalone moments in transcripts, rewrites hooks for the first 2 seconds, specifies vertical reframing, captions, on-screen text and B-roll, writes platform-specific captions and a posting plan. Use when the user asks to make clips, shorts, reels or TikToks from a long video or podcast.",
    tools: ["CapCut", "Descript", "Premiere Pro", "Opus Clip", "YouTube Shorts", "TikTok", "FFmpeg"],
    tags: ["short-form video", "repurposing", "tiktok", "reels", "youtube shorts", "clips"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Ranked list of clip candidates with in/out timestamps",
      "Hook rewrite and on-screen text for each clip",
      "Edit spec (reframe, captions style, B-roll, length)",
      "Platform captions, hashtags and a posting calendar",
      "Cut-ready 1080x1920 clips with re-timed burned-in captions (cut_clips.py)",
    ],
    examplePrompts: [
      "Find 8 clips for TikTok and Reels in this 1-hour podcast transcript.",
      "Turn my webinar into LinkedIn video clips with captions.",
      "Write hooks and on-screen text for these 5 Shorts.",
    ],
    publishedAt: "2026-11-04",
    body: `# Short-Form Video Repurposing

Extract moments that work without context, open them with a hook in the first seconds, and package each one natively for its platform. One strong long-form piece should yield 5-15 clips.

## When to use
- Podcasts, interviews, webinars, talks, livestreams, long YouTube videos.
- Building a consistent short-form posting schedule from existing content.

## Inputs to gather
1. Timestamped transcript (and speaker labels), plus the video file reference if editing guidance is needed.
2. Target platforms and account goals (followers, traffic to long-form, leads).
3. Brand caption style (font, colors, emoji use), on-screen text conventions.
4. Clip length preference and posting capacity per week.

## Workflow
1. **Scan for clip-worthy moments.** Signals in the transcript:
   - Strong claims or contrarian opinions ("Most founders get pricing backwards").
   - Specific, actionable tips with steps or numbers.
   - Stories with tension and a payoff.
   - Emotional peaks (laughter, vulnerability, surprise).
   - Clean question-answer pairs where the question itself is a hook.
2. **Check standalone-ness.** The clip must make sense without the rest: no unresolved references ("like I said earlier", "that thing"). If needed, add 1 line of on-screen context text or start at a cleaner sentence.
3. **Set in/out points.** Use the "first sentence test": read only the first sentence of the clip aloud to someone without context — if it needs the previous sentence to make sense, move the in-point or add an on-screen context line. Start on the most compelling line, not the beginning of the answer; cut wind-up ("so, um, yeah, I think..."). End on the payoff or a punchline; avoid trailing summaries. Typical lengths: 20-60 s performs reliably; up to ~90 s for strong stories; LinkedIn tolerates 30-90 s. Check current platform maximums before planning longer clips.
4. **Write the hook (first 1-2 seconds).** Combine a spoken opener with on-screen text that states the stakes or the question (e.g. text: "The pricing mistake that cost us $200k"). If the best line is mid-clip, consider a cold open: show the payoff line first, then the setup.
5. **Edit spec per clip.**
   - Reframe to 9:16 (1080x1920); keep the speaker's face in the upper-middle; split screen for two speakers when both react.
   - Captions burned in: large, high-contrast, 1-3 words or one short line at a time, centered in the safe area (keep clear of the bottom ~20% and right edge where platform UI overlays sit).
   - Remove pauses and filler for pace; add B-roll, zooms (punch-ins 110-120%) or graphics every 3-5 seconds for talking heads.
   - Audio: dialogue normalized (~-14 LUFS), music low or none under speech.
6. **Platform packaging.**
   - TikTok: caption with keywords for search, 3-5 relevant hashtags, on-screen text at start.
   - Instagram Reels: cover image readable in the grid (1080x1920 with center 1080x1350 safe for the grid crop), caption with first line hook.
   - YouTube Shorts: title-like caption with keywords; link to the related long video via the Shorts related video feature.
   - LinkedIn: native upload, subtitles essential (most viewers watch muted), post text that adds a takeaway, no more than ~3 hashtags.
7. **Cut the clips** (Claude Code, when the source file is available): write the selected clips to a CSV (\`name,start,end,x_center\`) and run \`python scripts/cut_clips.py episode.mp4 clips.csv --outdir clips --srt episode.srt\`. It re-encodes frame-accurate 1080x1920 clips cropped around the speaker (\`x_center\` = face position as a share of frame width), normalizes loudness to -14 LUFS, and burns in the episode's captions re-timed to each clip, raised above the bottom UI zone. Use \`--dry-run\` to print the ffmpeg commands. Check each clip's first frame: the face must be fully inside the crop at the hook line.
8. **Rank and schedule.** Score each clip 1-5 on hook strength, standalone clarity, value, and emotion; publish the best first, spread topics, and track retention (average percentage viewed, rewatches) to learn which clip types to make more of.

## Output format
\`\`\`
| # | In | Out | Length | Topic | Hook (on-screen text) | Opening line | Score |
## Clip 1 — <working title>
In/out: ... | Cold open: yes/no
On-screen text: ...
Edit notes: reframe, captions, B-roll, zooms, music
Captions:
- TikTok: ...
- Reels: ...
- Shorts: ...
- LinkedIn: ...
## Posting plan (date, platform, clip, goal)
\`\`\`

## Quality checklist
- Every clip passes the "stranger test": makes sense with zero context.
- Hook appears within the first 2 seconds in both audio and on-screen text.
- Captions inside platform safe zones.
- No clip ends on filler or a trailing "so yeah".
- Claims and quotes accurate to the source; guest approval sought where needed.

## Pitfalls to avoid
- Clipping chronologically instead of by strength.
- Starting with greetings or setup questions.
- Identical captions across platforms.
- Watermarks from one platform on another (re-export clean files).
- Overusing trending audio over speech content.

## Example
Input: "Find 8 clips for TikTok and Reels in this 1-hour podcast transcript" (founder interview, timestamped, speakers labelled).

Expected output (beginning):
\`\`\`
| # | In | Out | Length | Topic | Hook (on-screen text) | Opening line | Score |
| 1 | 12:31.5 | 13:20 | 49 s | Pricing | "We tripled our price. Sales went up." | "Most founders get pricing backwards." | 18/20 |
| 2 | 24:02 | 24:51 | 49 s | First customers | "How I found customer #1 on Reddit" | "I didn't build anything for six weeks." | 17/20 |
| 3 | 38:10 | 39:25 | 75 s | Near-death moment | "Day 12, $40 left in the bank" | "On day twelve I had forty dollars." | 16/20 |

## Clip 1 — Pricing backwards
In/out: 12:31.5-13:20 | Cold open: yes — starts on the punchline, setup question cut
On-screen text (0-2 s): "We tripled our price. Sales went up."
Edit notes: speaker at x_center 0.35; punch-in 115% at "three times"; captions 1 line, 3-4 words per beat
Captions:
- TikTok: Why charging more made it easier to sell #pricing #startup #saas
\`\`\`
`,
    files: [
      {
        path: "scripts/cut_clips.py",
        content: `#!/usr/bin/env python3
"""Cut vertical short-form clips from a long video with FFmpeg. Python 3.9+ standard library + ffmpeg in PATH.

python cut_clips.py episode.mp4 clips.csv --outdir clips [--srt episode.srt] [--lufs -14] [--dry-run]

clips.csv columns (header required; x_center optional):
  name,start,end,x_center
  pricing-mistake,00:12:31.5,00:13:20,0.35
  first-customers,00:24:02,00:24:51,
start/end: HH:MM:SS(.ms) or seconds. x_center: horizontal position of the speaker's face as a share
of the frame width (0 = left edge, 0.5 = centre, 1 = right) so the 9:16 crop keeps them in frame.

Per clip: frame-accurate re-encode, 9:16 crop around x_center scaled to 1080x1920, loudness
normalized (single-pass loudnorm, fine for short clips; use two-pass for masters), H.264/AAC with
faststart. With --srt, the cues inside the clip are re-timed to the clip and burned in, large,
centred and raised above the bottom ~25% where platform buttons and captions sit.
"""
import argparse
import csv
import re
import subprocess
import sys
import tempfile
from pathlib import Path

TS = re.compile(r"(\\d+):(\\d{2}):(\\d{2})[,.](\\d{1,3})")


def secs(t: str) -> float:
    t = t.strip()
    if re.fullmatch(r"\\d+(\\.\\d+)?", t):
        return float(t)
    parts = t.split(":")
    if len(parts) == 2:
        parts.insert(0, "0")
    h, m, s = parts
    return int(h) * 3600 + int(m) * 60 + float(s)


def srt_ts(x: float) -> str:
    ms = max(0, round(x * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def parse_srt(path):
    text = Path(path).read_text(encoding="utf-8-sig").replace("\\r\\n", "\\n")
    cues = []
    for block in re.split(r"\\n\\s*\\n", text.strip()):
        lines = block.split("\\n")
        idx = next((i for i, l in enumerate(lines) if "-->" in l), None)
        if idx is None:
            continue
        a, b = lines[idx].split("-->")
        ma, mb = TS.search(a), TS.search(b)
        if not ma or not mb:
            continue
        to = lambda m: int(m[1]) * 3600 + int(m[2]) * 60 + int(m[3]) + int(m[4].ljust(3, "0")) / 1000
        cues.append((to(ma), to(mb), " ".join(l.strip() for l in lines[idx + 1:] if l.strip())))
    return cues


def clip_srt(cues, start, end, path):
    out, n = [], 0
    for a, b, text in cues:
        if b <= start or a >= end:
            continue
        n += 1
        out.append(f"{n}\\n{srt_ts(max(a, start) - start)} --> {srt_ts(min(b, end) - start)}\\n{text}\\n")
    Path(path).write_text("\\n".join(out), encoding="utf-8")
    return n


def probe_size(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                        "-of", "csv=p=0", path], capture_output=True, text=True, check=True)
    w, h = r.stdout.strip().split(",")[:2]
    return int(w), int(h)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("clips")
    ap.add_argument("--outdir", default="clips")
    ap.add_argument("--srt")
    ap.add_argument("--lufs", type=float, default=-14)
    ap.add_argument("--crf", type=int, default=20)
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    w, h = probe_size(a.video)
    crop_w = min(w, round(h * 9 / 16 / 2) * 2)
    out = Path(a.outdir)
    out.mkdir(parents=True, exist_ok=True)
    cues = parse_srt(a.srt) if a.srt else []
    tmp = Path(tempfile.mkdtemp(prefix="clips_"))
    failures = 0
    with open(a.clips, newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    for row in rows:
        name = re.sub(r"[^\\w-]+", "-", row["name"].strip()).strip("-") or "clip"
        start, end = secs(row["start"]), secs(row["end"])
        if end <= start:
            print(f"skip {name}: end before start", file=sys.stderr)
            failures += 1
            continue
        xc = float(row.get("x_center") or 0.5)
        x = int(min(max(xc * w - crop_w / 2, 0), w - crop_w)) // 2 * 2
        vf = f"crop={crop_w}:{h}:{x}:0,scale=1080:1920:flags=lanczos,setsar=1"
        if cues:
            sub = tmp / f"{name}.srt"
            n = clip_srt(cues, start, end, sub)
            if n:
                style = "FontName=Arial,FontSize=13,Bold=1,Outline=2,Shadow=0,Alignment=2,MarginV=80"
                vf += f",subtitles=filename='{sub.as_posix()}':force_style='{style}'"
        dst = out / f"{name}.mp4"
        cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{start:.3f}", "-i", a.video,
               "-t", f"{end - start:.3f}", "-vf", vf,
               "-af", f"loudnorm=I={a.lufs}:TP=-1.5:LRA=11", "-ar", "48000",
               "-c:v", "libx264", "-crf", str(a.crf), "-preset", "medium", "-pix_fmt", "yuv420p",
               "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", str(dst)]
        print(f"{name}: {row['start']} -> {row['end']} ({end - start:.1f} s), crop x={x}")
        if a.dry_run:
            print("  " + " ".join(cmd))
            continue
        r = subprocess.run(cmd)
        if r.returncode != 0:
            print(f"  FAILED: {name}", file=sys.stderr)
            failures += 1
        elif end - start > 90:
            print("  note: over 90 s; check the platform's current maximum and whether the story holds")
    print(f"done: {len(rows) - failures} ok, {failures} failed -> {out}/")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "voiceover-script-music-licensing",
    title: "Voiceover Scripts & Music Licensing",
    category: "video-audio",
    tagline: "Timed voiceover scripts with performance direction, plus a music licensing checklist so your video never gets claimed.",
    description:
      "Writes timed voiceover scripts for ads, explainers, tutorials, documentaries and audiobooks-style narration with pacing, pronunciation guides and performance direction for human talent or AI voice tools, and plans music for the piece with a licensing checklist covering platforms, paid ads, territory, Content ID and records. Use when the user asks for a voiceover script, narration, VO direction, read timing, or which music they can legally use.",
    tools: ["ElevenLabs", "Descript", "Audition", "Artlist", "Epidemic Sound", "Musicbed"],
    tags: ["voiceover", "narration", "scriptwriting", "music licensing", "audio production"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Timed VO script matched to picture or target length",
      "Performance direction and pronunciation guide",
      "Casting or AI-voice settings brief",
      "Music brief and licensing checklist with record template",
    ],
    examplePrompts: [
      "Write a 60-second voiceover for our app explainer video.",
      "Give direction notes for the voice actor reading our brand film.",
      "Can I use this Spotify song in my YouTube ad? What license do I need?",
    ],
    publishedAt: "2026-12-10",
    body: `# Voiceover Scripts & Music Licensing

Write narration that is easy to speak, lands within the timing, and directs the performance; then choose music that fits and is licensed for every intended use.

## When to use
- Explainer videos, ads, product demos, tutorials, documentaries, e-learning, brand films.
- Directing a voice actor or configuring an AI voice tool.
- Deciding what music can be used and which license is needed.

## Inputs to gather
1. Purpose, audience, platform and length (or the edit with timestamps).
2. Key message and call to action.
3. Brand voice (3 adjectives, words to use/avoid); pronunciation of product and people names.
4. Voice preferences: gender-neutral description of tone, age range, accent, energy; human talent or AI voice.
5. Music: mood references, budget, and intended uses (organic social, paid ads, TV, events, client work, territories, duration).

## Workflow
### A. Voiceover
1. **Budget the words.** Typical pace: ~130-160 words per minute for conversational narration; slower (~110-130) for e-learning or luxury brands; faster (~170+) for energetic social ads. A 30-second spot usually holds ~65-80 words. Leave breathing room for music and visual moments. Check every draft with \`python scripts/script_timing.py script.md --wpm 140 --target 0:30\`: it times only the VO column of a two-column table (or plain lines), counts numbers as spoken words ("$1,500" is three), adds your pause marks (/ = 0.3 s, // = 0.8 s, [beat] = 1 s), prints a start time per line and says how many words to cut or add. For an existing edit, time each line against the picture slot it must fit rather than the total only.
2. **Write for the ear.** Short sentences; one idea per sentence; active voice; concrete nouns; numbers written as spoken ("twenty-four seven"); no parentheticals or abbreviations the talent must interpret. Read every line aloud.
3. **Sync to picture.** Two-column script with timecodes; the VO names what the viewer sees only when it adds meaning; leave space for on-screen text instead of narrating it word-for-word.
4. **Structure.** Hook (problem or intrigue) -> value (what it is, why it matters) -> proof (specific) -> CTA (one, clear). For tutorials: outcome first, then steps.
5. **Direction.** Direct with intent, not adjectives: tell the talent who they are speaking to and why ("you're telling a friend who just got burned by a bad contractor that this is different") — performers adjust delivery more reliably from a situation than from "warmer" or "more energy". Mark emphasis (CAPS on one word per sentence at most, or bold), pauses (/ short, // long), tone shifts per section ("warm and curious", "confident, slight smile"), and pace changes. Provide a pronunciation guide (phonetic respelling, e.g. "Nuance — NOO-ahns").
6. **AI voice notes** (e.g. ElevenLabs): pick a voice matching the brief; use punctuation and line breaks to control pacing; write numbers and acronyms phonetically; render in short sections to fix lines individually; check the tool's commercial-use terms for your plan; never clone a real person's voice without explicit written consent.
7. **Recording specs** (human talent): 48 kHz/24-bit WAV, treated room, consistent mic distance, room tone 10 s, 2-3 takes of key lines with different reads, slate with file naming.
8. **Deliver** the script, direction notes, pronunciation guide and timing table.

### B. Music licensing
1. **Define uses** precisely: platforms (YouTube, Instagram, TikTok), organic vs paid ads, client work, broadcast, events, territory, term (perpetual vs time-limited).
2. **Pick a source type.**
   - Royalty-free subscription libraries (Epidemic Sound, Artlist, Musicbed, Soundstripe): check whether the license covers your plan's channels, paid ads and client work, and whether coverage continues after the subscription ends for content published during it.
   - Production music libraries with per-use licenses.
   - Commissioned/custom music: written agreement assigning or licensing rights.
   - Commercial songs (artists on Spotify): require a sync license from the publisher (composition) and a master use license from the label (recording); costly and slow; platform audio libraries (e.g. TikTok's) often restrict commercial/brand use.
   - Creative Commons: check the exact license (BY, BY-SA, NC — NonCommercial excludes most business uses) and give the required attribution.
3. **Content ID.** Whitelist/clear your channel with the library to avoid claims; keep license certificates handy to dispute claims.
4. **Keep records**: track title, composer, source, license ID/certificate, date, covered uses, project. Use \`templates/music-license-log.csv\`.
5. **Add the note:** this is general information, not legal advice; for paid campaigns, broadcast or unusual uses, have the license terms reviewed by a qualified professional.

## Output format
\`\`\`
## VO script — <project> (<length>, ~<words> words at <wpm> wpm)
| TC | Visual | VO (with / pauses and emphasis) | Direction |
## Pronunciation guide
## Voice brief (tone, pace, accent, references) or AI voice settings
## Music brief (mood, tempo, instrumentation, edit points)
## Licensing checklist and recommended source
\`\`\`

## Quality checklist
- Word count fits the duration at the chosen pace.
- Every name/term has a pronunciation entry.
- One CTA, spoken clearly.
- License covers all listed uses; records template filled.
- Voice cloning only with documented consent.

## Pitfalls to avoid
- Scripts written to be read, not spoken (tongue-twisters, long clauses).
- Narrating exactly what is on screen.
- Assuming "royalty-free" means "free for any use".
- Using a commercial song because it is "only 10 seconds" (no such exemption).
- Forgetting the music license when the client publishes the video on new channels later.

## Example
Input: "60-second voiceover for our app explainer (Nuance: meeting recorder that writes summaries). Audience: busy team leads. CTA: free trial. Music for YouTube and paid Instagram ads."

Expected output (beginning):
\`\`\`
## VO script — Nuance explainer (60 s, ~135 words at 140 wpm; checked with script_timing.py: 0:58)
| TC | Visual | VO | Direction |
| 0:00 | Calendar wall-to-wall meetings | Six meetings today. / And you'll remember... // maybe two. | Dry, knowing smile |
| 0:06 | App icon opens | Meet NUANCE. | Warm, slower |
| 0:09 | Live transcript scrolling | It listens to every meeting / so you don't have to take notes. | Light, conversational |
...
| 0:52 | End card + "Try free" | Try Nuance free / for fourteen days. | Clear, unhurried; CTA once |

## Pronunciation guide
Nuance — NOO-ahns | SOC 2 — "sock two"

## Licensing checklist
Uses: YouTube organic + Instagram paid ads, worldwide, perpetual. Subscription libraries: confirm the plan
explicitly covers paid social ads and that content published during the subscription stays licensed after it ends.
Not legal advice — have the license terms reviewed for the paid campaign.
\`\`\`
`,
    files: [
      {
        path: "templates/music-license-log.csv",
        content: `project,track_title,artist_or_composer,source,license_type,license_id_or_certificate,date_licensed,covered_platforms,paid_ads_covered,territory,term,client_work_covered,content_id_cleared,notes
Spring launch video,Example Track,Example Composer,Epidemic Sound,Subscription (Commercial plan),CERT-12345,2026-03-02,YouTube; Instagram; TikTok; Website,yes,worldwide,perpetual for content published during subscription,yes,channel whitelisted,
`,
      },
      {
        path: "scripts/script_timing.py",
        content: `#!/usr/bin/env python3
"""Estimate spoken runtime and timecodes for a script. Standard library only.

python script_timing.py script.md [--wpm 150] [--target 10:00] [--column Voice] [--csv timing.csv]

Input: a Markdown two-column script (a table whose header has a "Voice", "VO" or "Narration" column;
only that column is timed) or plain text (each non-empty line or paragraph is one unit).
Headings (# ...) start a new section. Pause marks add silence: "/" = 0.3 s, "//" = 0.8 s,
"[pause 2s]" or "[beat]" (= 1 s). Numbers are counted as the words a speaker says ("2026" -> 2 words,
"$1,500" -> 3), which matters for narration-heavy scripts.

Prints a start timecode per line, section totals, total runtime vs target, and flags lines over
25 words (hard to say in one breath) and sections over 90 s without a visual cue in the table.
"""
import argparse
import csv
import re
import sys

PAUSE_RE = re.compile(r"\\[(?:pause\\s*(\\d+(?:\\.\\d+)?)\\s*s|beat)\\]", re.I)


def spoken_words(text: str) -> float:
    text = PAUSE_RE.sub(" ", text)
    text = re.sub(r"\\*\\*|__|\\*|_|\`", "", text)
    words = 0.0
    for tok in re.findall(r"[$€£]?\\d[\\d,.]*%?|[A-Za-zÀ-ÿ'’-]+", text):
        if tok[0].isdigit() or tok[0] in "$€£":
            digits = re.sub(r"\\D", "", tok)
            n = 1 if len(digits) <= 2 else 2 if len(digits) <= 4 else 3
            n += 1 if tok[0] in "$€£" or tok.endswith("%") else 0
            words += n
        else:
            words += 1
    return words


def pauses(text: str) -> float:
    t = 0.0
    for m in PAUSE_RE.finditer(text):
        t += float(m.group(1)) if m.group(1) else 1.0
    stripped = PAUSE_RE.sub("", text)
    stripped = re.sub(r"https?://\\S+", "", stripped)
    t += stripped.count("//") * 0.8
    t += (stripped.count("/") - 2 * stripped.count("//")) * 0.3
    return t


def tc(seconds: float) -> str:
    s = int(round(seconds))
    return f"{s // 60}:{s % 60:02d}"


def parse(path, column):
    units, section, col_idx, visual_idx = [], "Intro", None, None
    for raw in open(path, encoding="utf-8"):
        line = raw.rstrip("\\n")
        if line.startswith("#"):
            section = line.lstrip("#").strip() or section
            col_idx = None
            continue
        if line.strip().startswith("|"):
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if col_idx is None:
                names = [c.lower() for c in cells]
                wanted = [column.lower()] if column else ["voice", "vo", "narration", "voiceover", "vo (with / pauses and emphasis)"]
                for i, n in enumerate(names):
                    if any(n == w or n.startswith(w) for w in wanted):
                        col_idx = i
                        break
                visual_idx = next((i for i, n in enumerate(names) if n.startswith("visual")), None)
                continue
            if set("".join(cells)) <= set("-: "):
                continue
            if col_idx is not None and col_idx < len(cells) and cells[col_idx]:
                visual = cells[visual_idx] if visual_idx is not None and visual_idx < len(cells) else ""
                units.append((section, cells[col_idx], visual))
            continue
        if line.strip() and not line.strip().startswith(("Target", "Word count", "---")):
            units.append((section, line.strip(), ""))
    return units


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--wpm", type=float, default=150)
    ap.add_argument("--target", help="mm:ss")
    ap.add_argument("--column")
    ap.add_argument("--csv")
    a = ap.parse_args()
    units = parse(a.path, a.column)
    if not units:
        sys.exit("No spoken lines found (is there a Voice/VO column or plain text?)")
    t, rows, sections, warnings = 0.0, [], {}, []
    since_visual, last_section = 0.0, None
    for section, text, visual in units:
        w = spoken_words(text)
        dur = w / a.wpm * 60 + pauses(text)
        rows.append((tc(t), section, round(w), round(dur, 1), text))
        sections[section] = sections.get(section, 0.0) + dur
        if w > 25:
            warnings.append(f"{tc(t)} line has {round(w)} words — split it for breath and pacing")
        if section != last_section:
            since_visual, last_section = 0.0, section
        since_visual = 0.0 if visual else since_visual + dur
        if since_visual > 90:
            warnings.append(f"{tc(t)} over 90 s without a visual change noted in '{section}'")
            since_visual = 0.0
        t += dur
    print(f"{'start':>6}  {'words':>5}  {'sec':>5}  line")
    for start, section, w, d, text in rows:
        print(f"{start:>6}  {w:>5}  {d:>5}  {text[:80]}")
    print("\\nSections:")
    for s, d in sections.items():
        print(f"  {tc(d):>6}  {s}")
    total_words = sum(r[2] for r in rows)
    print(f"\\nTotal: {total_words} spoken words, about {tc(t)} at {a.wpm:.0f} wpm (pauses included)")
    if a.target:
        m, s = a.target.split(":")
        target = int(m) * 60 + int(s)
        diff = t - target
        pct = diff / target * 100
        verdict = "within 10%" if abs(pct) <= 10 else ("too long: cut about %d words" % (diff / 60 * a.wpm) if diff > 0 else
                                                      "too short: add about %d words" % (-diff / 60 * a.wpm))
        print(f"Target {a.target}: {pct:+.0f}% -> {verdict}")
    for w in warnings:
        print("WARN", w)
    if a.csv:
        with open(a.csv, "w", newline="", encoding="utf-8") as f:
            cw = csv.writer(f)
            cw.writerow(["start", "section", "words", "seconds", "text"])
            cw.writerows(rows)
        print(f"Wrote {a.csv}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "faceless-youtube-channel-planner",
    title: "Faceless YouTube Channel Planner",
    category: "video-audio",
    tagline: "Validate a faceless niche, plan 30 videos with retention-built scripts, and get an upload calendar that checks your titles.",
    description: "Plans a faceless YouTube channel end to end: niche validation with an explicit scorecard, content pillars, a 30-video plan (long-form and Shorts) with titles, hooks and thumbnail concepts, retention-structured script templates, and an upload and production calendar built by a bundled script that also checks title length, near-duplicate titles and pillar balance and exports CSV, ICS and an HTML calendar. Use when the user asks to start a faceless or automation YouTube channel, plan YouTube content, or build an upload schedule.",
    tools: ["YouTube Studio","Python","Google Calendar","vidIQ","TubeBuddy"],
    tags: ["youtube","faceless channel","content calendar","youtube shorts","scripts","content strategy"],
    level: "beginner",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: ["Niche scorecard with a go / pivot decision and the evidence behind it","30-video plan: titles, hooks, pillars, formats, thumbnail concepts","Retention-structured script template with word budgets per block","Upload and production calendar as CSV, ICS (import to Google Calendar) and HTML"],
    examplePrompts: ["I want to start a faceless YouTube channel about deep-sea creatures. Plan the first 30 videos and an upload schedule.","Is 'personal finance for nurses' a good faceless niche? Score it and give me content pillars.","Turn this list of video ideas into an upload calendar with deadlines for script, voiceover and editing."],
    publishedAt: "2026-12-15",
    trending: true,
    body: `# Faceless YouTube Channel Planner

Plan a channel where the voice, visuals and editing carry the video, not a presenter: pick a niche that can sustain 100+ videos, plan the first 30 so each one earns the click and the watch time, and turn the plan into a production calendar the creator can actually keep. The bundled script builds the calendar and catches title problems before any money is spent on voiceover or editing.

## When to use
- "Start a faceless / cash-cow / automation channel about X."
- A creator has ideas but no plan, cadence or deadlines.
- Checking whether a niche is worth committing six months to.

## Inputs to gather
1. Niche idea(s) and why the creator cares (sustained interest matters more than any trend).
2. Production capacity: hours per week, budget for voice (human or AI), stock footage/animation, editor.
3. Target cadence: long-form per week and Shorts per week (default 2 long + 3 Shorts, or 1 + 3 for solo creators).
4. Language/market and monetisation goal (AdSense, affiliates, own product).
5. Any data the creator has: channels they admire, vidIQ/TubeBuddy keyword scores, their own analytics. Without data, label every demand claim as a hypothesis to check.

## Workflow
1. **Niche scorecard** (score 1–5 each; go at ≥ 18/25, otherwise pivot or narrow):
   - *Demand*: 5+ channels in the niche whose recent uploads (last 90 days) get views well above their subscriber count. Name them only if the user supplied them or you can verify; otherwise list them as "to verify".
   - *Depth*: you can list 100 distinct video ideas without repeating a pillar more than ~35 times.
   - *Visual supply*: footage, archive, maps, animation or screen recordings exist for most ideas without copyright risk.
   - *Monetisation*: advertiser-friendly topics and a plausible affiliate/product path.
   - *Edge*: one thing this channel does that the top 5 don't (format, depth, angle, pace).
2. **Pillars**: 3–5 recurring themes. Each must hold 20+ ideas. Name them for the viewer ("Creatures", "Places", "Disasters"), not for SEO.
3. **30-video plan**: roughly 60% proven formats (lists, "what happens if", explainers of famous events), 30% the channel's edge, 10% experiments. For each video write: id, title, pillar, format (long/short), hook line, priority, thumbnail concept.
   - **Titles**: promise one specific payoff; ≤ 60 characters where possible (YouTube's hard limit is 100); a number, superlative or tension word only when true; no clickbait the video does not pay off.
   - **Hook line**: the first sentence of the video, restating the promise in a concrete image within 5 seconds.
   - **Thumbnail concept**: one subject, ≤ 3 words of text that add to (not repeat) the title, one contrast colour; describe it in one line.
   - **Shorts**: one fact or moment each, 20–45 s, ideally cut from a long video so each Short points to it.
4. **Order**: the first 10 long videos alternate pillars and lead with the strongest searchable and browse-friendly ideas; never three of one pillar in a row.
5. **Script structure**: use \`templates/script-template.md\` (cold open ≤ 15 s, open loops, a re-hook every 60–120 s, payoff before the end screen, one next-video pointer). Budget ~150 narrated words per minute.
6. **Build the calendar** from the plan CSV (\`templates/plan.example.csv\` shows the columns):
   \`\`\`bash
   python scripts/build_calendar.py plan.csv --start 2027-01-04 --slots "Tue:long,Thu:short,Sat:long,Sun:short" --channel "My Channel" --out out
   \`\`\`
   It schedules by priority into the weekly slots, adds due dates for script/voice/edit/thumbnail (\`--lead\`, days before publish), writes \`calendar.csv\`, \`calendar.ics\` (import into Google Calendar) and \`calendar.html\`, and flags: titles over 100 (error) or 60 characters, titles under 20, near-duplicate titles (> 80% similar), missing hooks, one pillar over half the long videos, three in a row. Fix and re-run until it reports 0 errors and every warning is deliberate.
7. **Review loop**: after 10 uploads, compare click-through rate and average view duration per pillar in YouTube Studio; double down on the top pillar and replace the weakest pillar's remaining slots.

## Output format
\`\`\`
## Niche scorecard: <niche>
| Criterion | Score | Evidence / to verify |
Total: n/25 → GO / NARROW TO ... / PIVOT

## Pillars
1. <Pillar>: what it covers · 3 sample titles

## 30-video plan
| # | Title (chars) | Pillar | Format | Hook line | Thumbnail concept |

## Calendar
<script summary line + warnings, verbatim>
First 4 weeks: date · title · due dates

## Script template
<link to template + one filled example cold open>
\`\`\`

## Quality checklist
- Scorecard evidence is real or explicitly marked "to verify"; no invented view counts or RPMs.
- 30 titles, all unique, none over 100 characters, most ≤ 60.
- Every video has a hook line and a thumbnail concept that adds information.
- Pillars balanced; calendar script reports 0 errors.
- Production deadlines fit the stated weekly hours (flag if they do not).

## Pitfalls to avoid
- Picking a niche only because "it has high RPM" with no ideas beyond 20 videos.
- Reuploading or lightly editing others' content; YouTube's reused-content policy can block monetisation. Faceless still has to be original: your script, your edit, your structure.
- AI voice over unchanged stock footage with no narrative: it reads as low-effort and retains poorly.
- Not disclosing realistic AI-generated or altered visuals when YouTube's altered/synthetic content setting applies.
- Promising a cadence the creator cannot keep for 6 months; consistency beats a launch burst.
- Shorts with no link to a long video: views that never become subscribers to the long-form.

## Example
Input: "Faceless channel about deep-sea creatures, 2 long + 2 Shorts a week, starting 4 January 2027."

Scorecard (beginning):
\`\`\`
| Demand     | 4 | several ocean-documentary channels upload weekly; verify recent views vs subs in vidIQ |
| Depth      | 5 | 120+ ideas across Creatures, Places, Expeditions, Mysteries |
| Visuals    | 3 | public-domain NOAA footage + animation; check each clip's licence |
\`\`\`
Calendar run (excerpt):
\`\`\`
The Abyssal Files: 30 uploads (16 long, 14 shorts) from 2027-01-05 to 2027-02-27
ERROR l04: title is 101 chars; YouTube's limit is 100
WARN  l12/l16: titles 89% similar: they will compete for the same viewers
\`\`\`
`,
    files: [
      {
        path: "scripts/build_calendar.py",
        content: `#!/usr/bin/env python3
"""Build an upload + production calendar from a video plan and check titles before anything is produced.

usage: python scripts/build_calendar.py plan.csv --start 2027-01-04 \\
          --slots "Tue:long,Thu:short,Sat:long" [--out out/] [--lead "script=7,voice=5,edit=3,thumb=2"]

plan.csv columns: id, title, pillar, format (long|short), hook, priority (1 = publish first)
Writes out/calendar.csv, out/calendar.ics (one all-day event per upload) and out/calendar.html (month grids).
Checks: YouTube's 100-character title limit, ~60-char truncation risk, near-duplicate titles,
pillar balance and streaks, missing hooks, shorts vs long counts vs slots. Exit 1 on errors.
Standard library only.
"""
import argparse
import csv
import calendar as cal
import datetime as dt
import difflib
import html
import os
import sys
from collections import Counter

DAYS = {d: i for i, d in enumerate(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])}
PALETTE = ["#2f5bea", "#d9480f", "#2b8a3e", "#ae3ec9", "#e67700", "#0b7285", "#c2255c"]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("plan")
    ap.add_argument("--start", required=True, help="first possible publish date YYYY-MM-DD")
    ap.add_argument("--slots", required=True, help='weekly slots, e.g. "Tue:long,Thu:short,Sat:long"')
    ap.add_argument("--out", default="out")
    ap.add_argument("--lead", default="script=7,voice=5,edit=3,thumb=2", help="days before publish each step is due")
    ap.add_argument("--channel", default="Channel")
    a = ap.parse_args()

    rows = list(csv.DictReader(open(a.plan, encoding="utf-8")))
    slots = []
    for s in a.slots.split(","):
        d, f = s.strip().split(":")
        slots.append((DAYS[d[:3].title()], f.strip().lower()))
    slots.sort()
    lead = {k: int(v) for k, v in (p.split("=") for p in a.lead.split(","))}
    msgs = []
    add = lambda lvl, where, m: msgs.append((lvl, where, m))

    for r in rows:
        t = r["title"].strip()
        n = len(t)
        if n > 100:
            add("ERROR", r["id"], f"title is {n} chars; YouTube's limit is 100")
        elif n > 60:
            add("WARN", r["id"], f"title is {n} chars; past ~60 it is often cut off in search and suggested on phones")
        elif n < 20:
            add("WARN", r["id"], f"title is only {n} chars; probably too vague to earn the click")
        if not r.get("hook", "").strip():
            add("WARN", r["id"], "no hook line: write the first sentence before scripting")
        if r.get("format", "long").lower() not in ("long", "short"):
            add("ERROR", r["id"], f"format must be long or short, got {r.get('format')}")
    for i in range(len(rows)):
        for j in range(i + 1, len(rows)):
            ratio = difflib.SequenceMatcher(None, rows[i]["title"].lower(), rows[j]["title"].lower()).ratio()
            if ratio > 0.8:
                add("WARN", f"{rows[i]['id']}/{rows[j]['id']}", f"titles {ratio:.0%} similar: they will compete for the same viewers")

    # schedule: walk the calendar, fill each slot with the best-priority video of that format
    queue = {"long": sorted([r for r in rows if r["format"].lower() == "long"], key=lambda r: (int(r.get("priority") or 99), r["id"])),
             "short": sorted([r for r in rows if r["format"].lower() == "short"], key=lambda r: (int(r.get("priority") or 99), r["id"]))}
    day = dt.date.fromisoformat(a.start)
    sched = []
    guard = 0
    while (queue["long"] or queue["short"]) and guard < 3650:
        for wd, fmt in slots:
            if day.weekday() == wd and queue.get(fmt):
                sched.append((day, queue[fmt].pop(0)))
        day += dt.timedelta(days=1)
        guard += 1
    unscheduled = [r for q in queue.values() for r in q]
    for r in unscheduled:
        add("ERROR", r["id"], f"no '{r['format']}' slot in --slots, so it was never scheduled")

    # pillar balance on the long-form sequence
    longs = [r for _, r in sched if r["format"].lower() == "long"]
    pc = Counter(r["pillar"] for r in longs)
    for p, c in pc.items():
        if longs and c / len(longs) > 0.5 and len(pc) > 1:
            add("WARN", "pillars", f"'{p}' is {c}/{len(longs)} long videos; one pillar over half the plan narrows who the channel is for")
    streak = 1
    for k in range(1, len(longs)):
        streak = streak + 1 if longs[k]["pillar"] == longs[k - 1]["pillar"] else 1
        if streak == 3:
            add("WARN", longs[k]["id"], f"3 long videos in a row from '{longs[k]['pillar']}'; interleave pillars")

    os.makedirs(a.out, exist_ok=True)
    with open(os.path.join(a.out, "calendar.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["publish_date", "weekday", "id", "format", "pillar", "title", "title_chars"] + [f"{k}_due" for k in lead])
        for d, r in sched:
            w.writerow([d.isoformat(), d.strftime("%a"), r["id"], r["format"], r["pillar"], r["title"], len(r["title"])]
                       + [(d - dt.timedelta(days=v)).isoformat() for v in lead.values()])
    stamp = dt.datetime.now(dt.timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//faceless-youtube-channel-planner//EN", "CALSCALE:GREGORIAN"]
    for d, r in sched:
        summ = f"[{r['format'].upper()}] {r['title']}".replace(",", "\\\\,").replace(";", "\\\\;")
        hook = r.get("hook", "").replace(",", "\\\\,").replace(";", "\\\\;")[:200]
        ics += ["BEGIN:VEVENT", f"UID:{r['id']}-{d.isoformat()}@planner", f"DTSTAMP:{stamp}",
                f"DTSTART;VALUE=DATE:{d.strftime('%Y%m%d')}", f"DTEND;VALUE=DATE:{(d + dt.timedelta(days=1)).strftime('%Y%m%d')}",
                f"SUMMARY:{summ[:250]}", f"DESCRIPTION:Pillar: {r['pillar']}\\\\nHook: {hook}", "END:VEVENT"]
    ics.append("END:VCALENDAR")
    open(os.path.join(a.out, "calendar.ics"), "w", encoding="utf-8", newline="\\r\\n").write("\\n".join(ics) + "\\n")
    write_html(os.path.join(a.out, "calendar.html"), sched, a.channel, sorted(pc) or sorted({r["pillar"] for r in rows}))

    # report
    nl = sum(1 for _, r in sched if r["format"].lower() == "long")
    ns = len(sched) - nl
    if sched:
        print(f"{a.channel}: {len(sched)} uploads ({nl} long, {ns} shorts) from {sched[0][0]} to {sched[-1][0]}")
    lens = sorted(len(r["title"]) for r in rows)
    if lens:
        print(f"title length: min {lens[0]}, median {lens[len(lens) // 2]}, max {lens[-1]} chars · pillars: " + ", ".join(f"{p} {c}" for p, c in pc.most_common()))
    print(f"wrote {a.out}/calendar.csv, calendar.ics, calendar.html\\n")
    order = {"ERROR": 0, "WARN": 1}
    for lvl, where, m in sorted(msgs, key=lambda x: (order[x[0]], x[1])):
        print(f"{lvl:5} {where}: {m}")
    ne = sum(m[0] == "ERROR" for m in msgs)
    print(f"\\n{ne} error(s), {len(msgs) - ne} warning(s)")
    sys.exit(1 if ne else 0)


def write_html(path, sched, channel, pillars):
    color = {p: PALETTE[i % len(PALETTE)] for i, p in enumerate(pillars)}
    by_day = {}
    for d, r in sched:
        by_day.setdefault(d, []).append(r)
    months = sorted({(d.year, d.month) for d, _ in sched})
    css = ("body{font:13px/1.35 system-ui,sans-serif;margin:0;padding:24px;background:#f7f6f3;color:#1b1b1b}"
           "h1{font-size:20px;margin:0 0 6px}.legend{display:flex;gap:14px;margin:0 0 16px;flex-wrap:wrap}.legend span{display:flex;align-items:center;gap:6px}"
           ".dot{width:10px;height:10px;border-radius:3px;display:inline-block}.months{display:grid;grid-template-columns:repeat(auto-fit,minmax(760px,1fr));gap:18px}"
           ".m{background:#fff;border:1px solid #e3e1dc;border-radius:12px;padding:12px}.m h2{font-size:15px;margin:0 0 8px}"
           "table{width:100%;border-collapse:collapse;table-layout:fixed}th{font-size:11px;color:#777;font-weight:600;padding:2px;text-align:left}"
           "td{vertical-align:top;height:74px;border-top:1px solid #eee;padding:3px}td .n{font-size:11px;color:#999}"
           ".ev{border-radius:6px;padding:3px 6px 4px;margin-top:2px;color:#fff;font-size:11.5px;line-height:1.25}"
           ".ev .t{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}"
           ".ev.short{background:#fff!important;border:1.5px solid;color:#1b1b1b}.fmt{font-weight:700;font-size:9px;letter-spacing:.05em;display:block}")
    out = [f"<!doctype html><meta charset=utf-8><title>{html.escape(channel)} upload calendar</title><style>{css}</style>",
           f"<h1>{html.escape(channel)}: upload calendar</h1><div class=legend>"]
    for p in pillars:
        out.append(f"<span><i class=dot style='background:{color[p]}'></i>{html.escape(p)}</span>")
    out.append("<span><i class=dot style='border:1.5px solid #555'></i>Short (outlined)</span></div><div class=months>")
    for y, m in months:
        out.append(f"<div class=m><h2>{cal.month_name[m]} {y}</h2><table><tr>" + "".join(f"<th>{d}</th>" for d in DAYS) + "</tr>")
        for week in cal.Calendar(0).monthdatescalendar(y, m):
            out.append("<tr>")
            for d in week:
                if d.month != m:
                    out.append("<td></td>")
                    continue
                cell = f"<span class=n>{d.day}</span>"
                for r in by_day.get(d, []):
                    c = color.get(r["pillar"], "#555")
                    short = r["format"].lower() == "short"
                    style = f"border-color:{c}" if short else f"background:{c}"
                    cell += f"<div class='ev {'short' if short else ''}' style='{style}'><span class=fmt>{'SHORT' if short else 'LONG'}</span><span class=t>{html.escape(r['title'])}</span></div>"
                out.append(f"<td>{cell}</td>")
            out.append("</tr>")
        out.append("</table></div>")
    out.append("</div>")
    open(path, "w", encoding="utf-8").write("".join(out))


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/plan.example.csv",
        content: `id,title,pillar,format,hook,priority
v01,The Fish That Lives 8 km Down (And How It Survives),Creatures,long,"At 8,000 metres the pressure would crush a car, yet this fish swims there.",1
v02,What Actually Happens at the Bottom of the Mariana Trench,Places,long,Only a handful of people have ever been to the deepest point on Earth.,2
s01,This fish has see-through head,Creatures,short,Look closely: you can see straight into its head.,1
`,
      },
      {
        path: "templates/script-template.md",
        content: `# Script template: faceless long-form (8–14 min)

Word budget: narration at ~150 words per minute → 10 min ≈ 1,500 words. Write to time, not to topic.

| Block | Time | Words | Job | Rules |
|---|---|---|---|---|
| Cold open (hook) | 0:00–0:15 | 35–40 | Deliver the title's promise as a question or a striking fact | First sentence = the hook line from the plan. No "welcome back", no logo sting, no channel intro. |
| Stakes + roadmap | 0:15–0:45 | 60–75 | Why it matters, what the viewer will know by the end | Open 1–2 loops: "…and the third one is the reason scientists still can't explain it." |
| Act 1 | 0:45–3:30 | ~400 | Context the viewer needs, as story | One concrete visual per 1–2 sentences (write the b-roll cue in [brackets]). |
| Re-hook 1 | ~3:30 | 20–30 | Pattern interrupt: new question, reveal, change of scene/music | Every 60–120 s there is a reason to keep watching. |
| Act 2 | 3:30–7:00 | ~550 | The core: the most surprising material | Close one loop, open a bigger one. |
| Re-hook 2 | ~7:00 | 20–30 | Tease the payoff | "But none of that compares to what they found in 2012." |
| Act 3 / payoff | 7:00–9:15 | ~350 | Pay off the title's promise fully | The promised answer must be on screen and said out loud. |
| Outro + next video | 9:15–9:45 | 50–70 | Point to ONE specific next video (end screen) | No "like and subscribe" monologue; one line max. |

Checklist per script:
- The title's promise is answered, explicitly, before the end screen.
- Each block has b-roll/visual cues; nothing is "talking head" (there is no head).
- Read it aloud at target pace; cut any sentence over ~25 words.
- Facts that could be wrong carry a source in a [src: ...] note for the description.
- AI voice or AI visuals: tick YouTube's altered/synthetic content disclosure when the content looks realistic.
`,
      },
    ],
  },
];

export default skills;
