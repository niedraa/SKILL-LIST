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
5. **Tighten.** Cut setup that does not change understanding; prefer short spoken sentences; remove hedges and repetition; read aloud test (~150 words per minute for conversational delivery; adjust to the creator's pace).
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
    ],
  },
  {
    slug: "davinci-resolve-editing-workflow",
    title: "DaVinci Resolve Editing Workflow",
    category: "video-audio",
    tagline: "A pro DaVinci Resolve pipeline from ingest to delivery — proxies, color, Fairlight loudness and scripted render queues.",
    description:
      "Plans and runs efficient DaVinci Resolve post-production: project and media organization, proxy or optimized media, editing on the Cut and Edit pages, color management and node structure on the Color page, Fairlight audio to loudness targets, Deliver presets for YouTube and social, and Python scripting of render queues. Use when the user asks for a DaVinci Resolve workflow, color grading steps, export settings, or to automate Resolve renders.",
    tools: ["DaVinci Resolve", "DaVinci Resolve Studio", "Python", "Fairlight"],
    tags: ["davinci resolve", "video editing", "color grading", "post-production", "fairlight"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Project setup and folder/bin structure",
      "Page-by-page workflow checklist (Media to Deliver)",
      "Color node tree template and color management settings",
      "Delivery specs per platform and a render-queue script",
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

### 7. Automation
\`scripts/resolve_render_queue.py\` uses Resolve's Python scripting API to add a render job for every timeline in the current project using a saved preset, then starts rendering. Run it from Workspace > Scripts (place it in the Resolve Scripts folder) or externally with the scripting environment variables set (see the comments in the script). External scripting requires Resolve Studio; the in-app Scripts menu works in both.

## Output format
1. Setup sheet (project settings values).
2. Page-by-page checklist tailored to the user's footage.
3. Node tree and audio chain.
4. Delivery table (platform, codec, resolution, frame rate, bitrate/quality, audio, loudness).

## Pitfalls to avoid
- Starting edits before setting frame rate and color management.
- Applying LUTs designed for a different log profile or before exposure correction.
- Grading on an uncalibrated laptop screen with night shift / true tone on.
- Exporting with "Data levels" mismatches causing washed-out blacks.
- Rendering in place of proper delivery codecs for the web (e.g. uploading ProRes 422 HQ when bandwidth is limited — fine for quality, slow for upload).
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
    ],
  },
  {
    slug: "premiere-pro-editing-checklist",
    title: "Premiere Pro Editing Checklist",
    category: "video-audio",
    tagline: "A battle-tested Adobe Premiere Pro workflow — organized projects, faster edits, clean audio and error-free exports.",
    description:
      "Guides Adobe Premiere Pro projects from ingest to export with a professional checklist: project and bin structure, proxies, sequence settings, editing passes (assembly, rough, fine, picture lock), Essential Sound and loudness, Lumetri color basics, captions, Media Encoder export presets and a final QC pass. Use when the user asks for a Premiere Pro workflow, editing checklist, export settings, or help organizing or speeding up Premiere edits.",
    tools: ["Adobe Premiere Pro", "Adobe Media Encoder", "Adobe After Effects", "Frame.io"],
    tags: ["premiere pro", "video editing", "adobe", "export settings", "post-production"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Project template structure and naming conventions",
      "Editing pass checklist from assembly to picture lock",
      "Audio and color finishing checklist with targets",
      "Export presets per platform and a QC checklist",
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
3. **Rough cut**: structure and pacing; remove repetition; aim 10-20% over target length.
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
- Watch the full export at 100% (not only the timeline): flash frames, black gaps, missing media, offline clips.
- Audio: loudness reading, no clipping, music fades, left/right balance.
- Spelling in titles and captions; legal (music licenses, logos, releases).
- File name, resolution, frame rate and duration as specified.

## Output format
1. Tailored checklist (sections above, with ticks).
2. Project folder tree.
3. Export preset table for the user's deliverables.
4. QC sheet.

## Pitfalls to avoid
- Mixing frame rates without a plan (stutter); conform slow-motion clips intentionally (Modify > Interpret Footage).
- Editing directly from cards or external slow drives.
- Exporting with "Use Previews" on low-quality previews.
- Skipping picture lock, then redoing sound and color.
- Relying on auto captions without proofreading.
`,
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
      "Ready-to-run ffmpeg_toolkit.sh with 12 subcommands",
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
Run it without arguments to list all subcommands.

## Workflow
1. Probe the input. 2. Choose the recipe and parameters for the target. 3. Test on a 10-30 second excerpt (\`-t 20\`) before full runs. 4. Run. 5. Verify output with ffprobe (codec, resolution, duration, audio) and, for loudness, re-measure with loudnorm or \`ebur128\`. 6. For batches, log failures and continue.

## Output format
- The command(s) in a code block, one flag explanation table, expected output properties, and a verification command.

## Pitfalls to avoid
- \`-c copy\` trims that start on a non-keyframe (frozen or black first frames).
- Forgetting \`-pix_fmt yuv420p\` for 10-bit or 4:2:2 sources (won't play in browsers/phones).
- Single-pass loudnorm on short clips when accuracy matters (dynamic mode can pump); use two-pass linear.
- Upscaling to "improve" quality.
- Overwriting inputs: never use the same file as input and output; use \`-n\` to refuse overwrite in batch jobs.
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
    tools: ["Descript", "Riverside", "Spotify for Creators", "Apple Podcasts Connect", "YouTube"],
    tags: ["podcast", "show notes", "chapters", "transcript", "seo", "repurposing"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "5 episode title options and a 2-sentence hook summary",
      "Timestamped chapters formatted for YouTube and podcast apps",
      "Full show notes with key takeaways, resources and guest bio",
      "Pull quotes and clip candidates with timestamps",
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
3. **Titles.** 5 options under ~70 characters, leading with the most compelling idea or outcome; include the guest name when the guest is known to the audience. Avoid episode numbers at the start (wastes the visible part on mobile).
4. **Summary/description.** First 1-2 sentences are what shows in app previews: state who, what, and why it matters to the listener. Then 3-5 key takeaways as bullets. Include natural keywords people search for (the topic, guest name, problem solved) without stuffing.
5. **Show notes body.** Takeaways, resources and links mentioned (with exact names; flag any unclear references as "[verify link]"), guest bio (2-3 sentences, from the transcript or provided info only), sponsor block, CTA (subscribe/review/newsletter — one primary).
6. **Pull quotes.** 3-6 verbatim quotes (lightly cleaned of filler words only), each with speaker and timestamp, under ~200 characters for social images.
7. **Clip candidates.** 3-5 moments of 30-90 seconds that stand alone: strong opener line, complete thought, emotional or contrarian payoff. Give start/end timestamps and a hook caption.
8. **QC.** Check every timestamp exists in the transcript, names are spelled consistently, no invented facts, links flagged where uncertain.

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
      "Timing shift or re-sync applied across the file",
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
3. **Timing.** Start the cue at speech onset (word-level timestamps) and end when speech ends, extended to satisfy min duration and reading speed if there is room before the next cue. Do not cross shot changes when known (move the in/out to the cut if within ~0.5 s).
4. **Edit for reading speed.** If CPS is too high: merge with a neighbour cue if timing allows, else condense the text (remove fillers, repetitions, false starts) without changing meaning. Verbatim is required only for some accessibility/legal contexts; ask.
5. **SDH extras** (captions): speaker labels when off-screen or ambiguous ("JANE:"), sound descriptions in brackets, music notes (♪) for lyrics.
6. **Translate** (if requested): translate per cue keeping meaning across cue boundaries; then re-apply line and CPS limits in the target language (German/French often run 20-30% longer than English: condense).
7. **Validate** with \`scripts/srt_tools.py validate file.srt\`; fix all errors and review warnings.
8. **Deliver**: UTF-8 (no BOM unless the target requires it), CRLF or LF as specified, sequential numbering from 1. Convert to VTT if needed with \`scripts/srt_tools.py to-vtt\`.

## Using the bundled script
\`\`\`bash
python scripts/srt_tools.py validate subs.srt --max-cps 17 --max-chars 42
python scripts/srt_tools.py shift subs.srt fixed.srt --ms 2500      # delay by 2.5 s (negative to advance)
python scripts/srt_tools.py fix subs.srt fixed.srt                  # renumber, fix overlaps/min gaps, rewrap lines
python scripts/srt_tools.py to-vtt subs.srt subs.vtt
\`\`\`
Standard library only (Python 3.9+).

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

## Pitfalls to avoid
- Fixed-length chunking that cuts sentences mid-phrase.
- Applying a constant shift when drift is progressive (frame-rate mismatch such as 23.976 vs 25 fps): use a linear re-time (scale) instead.
- Three-line cues and lines over 42 characters on TV/web players.
- Translating with machine output only; review idioms, names and numbers.
- Burned-in subtitles in the platform UI safe zones (bottom of TikTok/Reels covered by captions and buttons).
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


def fix(a) -> int:
    cues = sorted(parse(a.input), key=lambda c: c.start)
    cues = [c for c in cues if c.lines]
    for i, c in enumerate(cues):
        c.lines = rewrap(c.lines, a.max_chars)
        nxt = cues[i + 1].start if i + 1 < len(cues) else None
        if c.end - c.start < a.min_dur_ms:
            c.end = c.start + a.min_dur_ms
        if nxt is not None and c.end > nxt - a.min_gap_ms:
            c.end = max(c.start + 1, nxt - a.min_gap_ms)
    long = sum(1 for c in cues if len(c.lines) > 2)
    write(cues, a.output)
    print(f"wrote {len(cues)} cues -> {a.output}" + (f" ({long} cues still exceed 2 lines: split or condense them)" if long else ""))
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
    tools: ["YouTube Studio", "Photoshop", "Figma", "Canva"],
    tags: ["youtube", "thumbnails", "ctr", "design brief", "packaging"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "3-5 thumbnail concepts tied to title options",
      "Designer brief per concept (layout, assets, colors, text)",
      "Image-generation or photo-shoot prompts",
      "A/B test plan and critique checklist",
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
   - Legibility test: view at ~160 px wide (mobile feed size). If it reads, it works.
   - Consistency: recognizable channel style without making every thumbnail look identical.
4. **Specs.** 1280x720 px (16:9), minimum width 640 px, JPG/PNG/GIF under 2 MB (check YouTube's current limits). Design safe from the timestamp corner and with good legibility in dark and light mode.
5. **Write briefs** for each concept: layout sketch description (left/right thirds), assets, background, text and font, colors, emotion/pose direction, and reference examples.
6. **Generate prompts** if mockups are needed (for AI image tools or a photo shoot shot list). Never fabricate misleading imagery of real people or events; don't use others' copyrighted images or trademarks without rights.
7. **Plan the test.** Use YouTube Studio's Test & Compare (up to three thumbnails tested on the same video; results based on watch time share). Test concepts that differ in idea, not tiny tweaks. Decide winners after the experiment concludes rather than early impressions.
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
`,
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
    tools: ["CapCut", "Descript", "Premiere Pro", "Opus Clip", "YouTube Shorts", "TikTok"],
    tags: ["short-form video", "repurposing", "tiktok", "reels", "youtube shorts", "clips"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Ranked list of clip candidates with in/out timestamps",
      "Hook rewrite and on-screen text for each clip",
      "Edit spec (reframe, captions style, B-roll, length)",
      "Platform captions, hashtags and a posting calendar",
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
3. **Set in/out points.** Start on the most compelling line, not the beginning of the answer; cut wind-up ("so, um, yeah, I think..."). End on the payoff or a punchline; avoid trailing summaries. Typical lengths: 20-60 s performs reliably; up to ~90 s for strong stories; LinkedIn tolerates 30-90 s. Check current platform maximums before planning longer clips.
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
7. **Rank and schedule.** Score each clip 1-5 on hook strength, standalone clarity, value, and emotion; publish the best first, spread topics, and track retention (average percentage viewed, rewatches) to learn which clip types to make more of.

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
`,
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

## Voiceover workflow
1. **Budget the words.** Typical pace: ~130-160 words per minute for conversational narration; slower (~110-130) for e-learning or luxury brands; faster (~170+) for energetic social ads. A 30-second spot usually holds ~65-80 words. Leave breathing room for music and visual moments.
2. **Write for the ear.** Short sentences; one idea per sentence; active voice; concrete nouns; numbers written as spoken ("twenty-four seven"); no parentheticals or abbreviations the talent must interpret. Read every line aloud.
3. **Sync to picture.** Two-column script with timecodes; the VO names what the viewer sees only when it adds meaning; leave space for on-screen text instead of narrating it word-for-word.
4. **Structure.** Hook (problem or intrigue) -> value (what it is, why it matters) -> proof (specific) -> CTA (one, clear). For tutorials: outcome first, then steps.
5. **Direction.** Mark emphasis (CAPS on one word per sentence at most, or bold), pauses (/ short, // long), tone shifts per section ("warm and curious", "confident, slight smile"), and pace changes. Provide a pronunciation guide (phonetic respelling, e.g. "Nuance — NOO-ahns").
6. **AI voice notes** (e.g. ElevenLabs): pick a voice matching the brief; use punctuation and line breaks to control pacing; write numbers and acronyms phonetically; render in short sections to fix lines individually; check the tool's commercial-use terms for your plan; never clone a real person's voice without explicit written consent.
7. **Recording specs** (human talent): 48 kHz/24-bit WAV, treated room, consistent mic distance, room tone 10 s, 2-3 takes of key lines with different reads, slate with file naming.
8. **Deliver** the script, direction notes, pronunciation guide and timing table.

## Music licensing workflow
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
`,
    files: [
      {
        path: "templates/music-license-log.csv",
        content: `project,track_title,artist_or_composer,source,license_type,license_id_or_certificate,date_licensed,covered_platforms,paid_ads_covered,territory,term,client_work_covered,content_id_cleared,notes
Spring launch video,Example Track,Example Composer,Epidemic Sound,Subscription (Commercial plan),CERT-12345,2026-03-02,YouTube; Instagram; TikTok; Website,yes,worldwide,perpetual for content published during subscription,yes,channel whitelisted,
`,
      },
    ],
  },
];

export default skills;
