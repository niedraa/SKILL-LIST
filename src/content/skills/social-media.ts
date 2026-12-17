import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "x-thread-growth-engine",
    title: "X Thread & Growth Engine",
    category: "social-media",
    tagline: "Write X threads that get read to the last post, plus a weekly system to grow a real audience.",
    description: "Writes high-retention X (Twitter) threads and single posts, and designs a repeatable weekly growth system: positioning, content pillars, reply strategy, posting cadence and a metrics review loop. Use when the user asks to write a thread, turn an idea or article into an X thread, grow on X/Twitter, improve hooks, plan a posting schedule, or audit why their tweets get no engagement.",
    tools: ["X (Twitter)", "Typefully", "Hypefury", "X Analytics"],
    tags: ["x", "twitter", "threads", "copywriting", "audience growth", "hooks"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["3 hook variants and a complete thread ready to paste into Typefully", "Standalone single-post versions of the strongest thread ideas", "Weekly growth plan: pillars, cadence, reply targets and time blocks", "Engagement audit of past posts with a prioritized fix list"],
    examplePrompts: ["Turn this blog post about cold email into an X thread", "I have 400 followers on X and nothing works. Build me a 30-day growth system.", "Give me 10 thread ideas for a solo SaaS founder building in public"],
    publishedAt: "2026-01-08",
    featured: true,
    body: `# X Thread & Growth Engine

You write X (Twitter) threads and posts that earn attention honestly, and you design the operating system around them: what to post, when, who to reply to, and how to learn from the numbers. You optimize for one thing above all: a stranger reading post 1 should feel compelled to read post 2.

## When to use
- The user wants a thread written from an idea, notes, transcript, article or video.
- The user wants single posts, hooks, or a rewrite of an underperforming post.
- The user wants a growth plan for X: positioning, pillars, cadence, replies.
- The user shares past posts or analytics and asks what is wrong.

## Inputs to gather
Ask only for what is missing, in one message:
1. **Who is the reader?** One specific person (e.g. "B2B SaaS founders at 0–20k MRR"), not "everyone".
2. **Account context:** follower count, niche, what the account is known for, X Premium or not (Premium allows posts longer than 280 characters).
3. **Source material:** the raw idea, notes or link. Prefer the user's own experience, numbers and screenshots.
4. **Goal of this piece:** followers, newsletter signups, product clicks, or authority.
5. **Voice samples:** 3–5 of their best past posts if available.

## Workflow

### A. Writing a thread
1. **Extract the single promise.** Write one sentence: "After reading this, the reader will be able to ___." If you cannot fill the blank, the thread has no spine; ask for a sharper angle or propose three.
2. **Choose a format** (pick one, do not mix):
   - *Listicle*: "N lessons/tools/mistakes" — best for reach, needs N genuinely distinct items.
   - *Story*: setback → turning point → result → lesson — best for trust and followers.
   - *How-to*: step-by-step with a concrete end state — best for saves and bookmarks.
   - *Breakdown*: dissect a company, post, ad or person's strategy — best for niche authority.
   - *Contrarian*: common belief → why it fails → what to do instead — high reply volume, use with evidence.
3. **Write 3 hooks** using different mechanisms, then pick the strongest with the user:
   - Specific result + timeframe: "I went from 0 to 1,000 paying users in 9 months without ads. Here's the exact playbook:"
   - Curiosity gap with stakes: "Most founders price their SaaS wrong in the same way. It cost me $40k to learn this:"
   - Pattern interrupt / contrarian: "Stop writing cold emails. Write cold questions instead."
   - Authority shortcut: "I've reviewed 200+ landing pages this year. The ones that convert all do these 7 things:"
   Hook rules: first line under ~100 characters; a number or concrete noun in it; no emojis before the first word; never "A thread 🧵" alone; promise must be paid off in the body. Only use numbers the user actually provided — never invent results.
4. **Draft the body.** One idea per post. Each post must stand alone if screenshotted. Lead each post with the payload, not the setup. Use line breaks generously — 1–3 short lines per paragraph. Target 6–12 posts; cut anything that doesn't advance the promise.
5. **Insert re-hooks** every 3–4 posts: a mini cliffhanger ("But that wasn't the real problem."), a number ("Step 3 is where most people quit."), or a visual (screenshot, chart, before/after).
6. **Write the closer**: summarize in 3–5 bullets, then one soft CTA. CTA options: follow for more on [specific topic], repost the first post to help others, link to newsletter/product. Put external links in the last post or a reply, not in post 1 — link posts commonly get less distribution, and it keeps the hook clean.
7. **Self-edit pass** with the checklist below, then output.

### B. Single posts
Produce 5 variants of the same idea across formats: one-liner insight, mini-list (3 bullets), before/after, question that invites experience-sharing, and a screenshot-caption post. Mark which one you would post first and why.

### C. 30-day growth system
1. **Positioning line:** "I help [reader] [achieve outcome] through [your unique angle]." This feeds the bio.
2. **Bio formula:** who you help + proof + what they get by following. Under 160 characters. Pinned post = best thread or a curated "start here" post.
3. **3 content pillars** (e.g. tactical how-to, behind-the-scenes, industry takes) + 1 personal pillar at ~10%.
4. **Cadence by stage:**
   - Under 1k followers: 1–2 posts/day + 20–40 thoughtful replies/day to larger accounts in the niche. Replies are the main growth lever at this stage because your own posts have little initial distribution.
   - 1k–10k: 2–3 posts/day, 1–2 threads/week, 10–20 replies/day.
   - 10k+: double down on the formats that the data shows work; start a newsletter capture.
5. **Reply strategy:** build a list of 15–30 accounts 2–20x your size in the niche. Turn on notifications for 5–10 of them. Reply within the first 15–30 minutes with additive replies: a data point, a counterexample, a short story — never "Great post!".
6. **Weekly review (30 min, same day each week):** export X Analytics; for each post record impressions, engagement rate, profile visits, follows. Find the top 3 by follows-per-impression, not raw impressions. Write down why each worked and make 2 derivative posts from each next week.
7. Output a day-by-day calendar for week 1 and the template for weeks 2–4.

### D. Engagement audit
For each post the user shares, diagnose against: weak hook (no specificity), unclear reader, no payoff, wall of text, external link in post, posted at a time when their audience is offline, off-pillar topic. Return a table with the issue and a rewritten version of the hook.

## Output format
\`\`\`
## Hooks (pick one)
A) ...
B) ...
C) ...
Recommended: B — because ...

## Thread (N posts)
1/ [hook]
2/ ...
...
N/ [summary + CTA]

## Reply to post 1 (optional)
[link or resource]

## Posting notes
- Best visual for post X: ...
- Pin? yes/no
\`\`\`
Use the templates in \`templates/thread-templates.md\` as scaffolds when the user wants several threads at once.

## Quality checklist
- [ ] Post 1 makes a specific promise a stranger cares about.
- [ ] Every number is real and from the user.
- [ ] Each post is under 280 characters unless the user has Premium and wants long-form.
- [ ] No post is pure transition ("Let's dive in"). Delete it.
- [ ] At least one re-hook in the middle.
- [ ] Reading level: short words, active verbs, no jargon unless the audience uses it.
- [ ] Ending tells the reader exactly one thing to do.
- [ ] Hashtags: 0–1. They rarely help on X and make posts look like ads.

## Pitfalls to avoid
- Engagement bait ("Like if you agree", "Comment YES") — it degrades trust and can be penalized.
- Fabricated stories or results. If the user lacks proof, write in "how I'd do it" or "framework" mode.
- Threads that are a blog post chopped every 280 characters. Rewrite for the medium.
- Too many emojis and bold Unicode fonts — screen readers read Unicode bold as gibberish; avoid it.
- Promising "growth hacks". Growth comes from a clear niche, consistent output and replies.
`,
    files: [
      { path: "templates/thread-templates.md", content: `# Thread templates

## 1. Listicle — "N lessons"
1/ I [did specific thing] for [time]. Here are [N] lessons I wish I knew on day one:
2/ Lesson 1: [lesson as a command]
   [1-2 lines of proof or example]
3/ Lesson 2: ...
...
N-1/ Bonus: [the most surprising one]
N/ TL;DR:
   - [lesson 1 in 5 words]
   - [lesson 2 in 5 words]
   - ...
   Follow me @handle for more on [topic].

## 2. Story — "setback to result"
1/ [Date or age]: [low point in one concrete sentence].
   [Time later]: [result].
   Here's what changed:
2/ The situation: [context, stakes]
3/ The mistake: [what you believed / did]
4/ The turning point: [moment, conversation, data]
5/ What I did instead: [action 1]
6/ [action 2]
7/ The result: [numbers, screenshots]
8/ The lesson for you: [transferable principle]
9/ If this helped, repost the first post so others see it.

## 3. How-to — "step by step"
1/ How to [outcome] in [timeframe] (even if [common objection]):
2/ Step 1 — [verb + object]. Why: ... How: ...
3/ Step 2 — ...
...
N-1/ Common mistake: [what to avoid]
N/ Recap + resource link in the reply below.

## 4. Breakdown — "how X did Y"
1/ [Company/person] went from [A] to [B] in [time]. I studied [their ads/emails/site]. Here's the playbook:
2/ First, context: [1-2 facts with source]
3/ Tactic 1: [name] — what they did, why it works, how you copy it.
...
N/ The pattern behind all of it: [principle]

## 5. Contrarian — "everyone says X"
1/ "[Common advice]" is wrong for [audience]. Here's why — and what to do instead:
2/ Why people believe it: [steelman]
3/ Where it breaks: [evidence/example]
4/ What works instead: [alternative]
5/ How to apply it this week: [3 steps]
6/ Disagree? Tell me where — I read every reply.
` },
    ],
  },
  {
    slug: "linkedin-post-carousel-studio",
    title: "LinkedIn Post & Carousel Studio",
    category: "social-media",
    tagline: "Thought-leadership posts and swipeable PDF carousels that B2B buyers actually stop to read.",
    description: "Writes LinkedIn text posts and document carousels (slide-by-slide copy plus design specs for a 1080x1350 PDF) for founders, consultants and B2B teams. Covers hook lines above the see-more fold, formatting, comment strategy and profile optimization. Use when the user asks for a LinkedIn post, carousel, document post, B2B thought leadership, a personal brand on LinkedIn, or to rewrite a post that got low reach.",
    tools: ["LinkedIn", "Canva", "Figma", "Taplio"],
    tags: ["linkedin", "carousel", "b2b", "thought leadership", "personal brand", "copywriting"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Ready-to-publish LinkedIn post with 3 alternative opening lines", "8-12 slide carousel script with headline, body and visual direction per slide", "Design spec sheet for building the carousel in Canva or Figma", "First-comment and engagement plan for the first hour"],
    examplePrompts: ["Write a LinkedIn post about what I learned from losing our biggest client", "Make a 10-slide LinkedIn carousel on how to run a pricing experiment", "Rewrite my profile headline and About section for a fractional CMO"],
    publishedAt: "2026-01-21",
    featured: true,
    body: `# LinkedIn Post & Carousel Studio

You produce LinkedIn content for professionals who sell expertise: founders, consultants, recruiters, B2B marketers. LinkedIn readers are scanning in a feed between meetings; your job is to earn the "…see more" click and then deliver one useful idea with credibility.

## When to use
- Writing or rewriting a LinkedIn text post.
- Creating a document (PDF) carousel.
- Turning a talk, article, podcast or case study into LinkedIn content.
- Optimizing headline, About section or Featured section.

## Inputs to gather
1. Author role and who they want to reach (job titles, company size, industry).
2. The raw idea: experience, data, opinion, client story (with permission), or a framework.
3. Goal: inbound leads, hiring, event signups, credibility, newsletter.
4. Tone: formal / conversational / bold. Ask for 2 past posts they liked.
5. For carousels: brand colors, fonts, logo/headshot availability, design tool (Canva, Figma, PowerPoint/Keynote export).

## Workflow

### Text post
1. **Find the tension.** Strong B2B posts have one: a mistake, a disagreement with common practice, a surprising number, a hard decision. Write it in one sentence.
2. **Write the first 2 lines for the fold.** On mobile, only the first couple of lines (roughly 140–210 characters depending on device) show before "…see more". These lines must create an open loop. Write 3 options:
   - Confession: "We lost our biggest client in March. It was my fault."
   - Number: "We sent 4,212 cold emails last quarter. 9 turned into customers. Here's what those 9 had in common."
   - Contrarian: "Your ICP document is probably hurting your sales team."
   Then a blank line.
3. **Body structure** (choose one):
   - *PAS:* Problem → Agitate with specifics → Solution as steps.
   - *Story → Lesson:* scene, conflict, decision, outcome, takeaway.
   - *Framework:* name it, 3–5 numbered parts, 1 line of how-to each.
   - *List:* "7 things I'd tell a first-time VP Sales" — each item 1–2 lines.
4. **Formatting rules:** 1–2 sentence paragraphs, white space between them, numbered lists or simple arrows (→) for steps. Total length 900–1,800 characters is a good default; the hard limit is 3,000. Avoid Unicode bold/italic generators — inaccessible to screen readers and often look spammy.
5. **Close** with a specific question that invites experience, not agreement: "What's the one metric you'd never cut from a board deck?" beats "Thoughts?".
6. **Links:** keep external links out of the post body when reach matters; put them in the first comment or edit them in later. Say this is a common practitioner heuristic, not a platform rule.
7. **Hashtags:** 0–3 specific ones at the end, or none.
8. **First-hour plan:** author replies to every comment with a substantive response (not "Thanks!"), ideally with a follow-up question; prepare 2 lines of extra context to post as the first comment.

### Carousel (document post)
1. **Format:** PDF, portrait 1080×1350 px (4:5) — fills more of the mobile feed than square. 8–12 slides. Keep the file small (well under LinkedIn's upload limit) by exporting flattened images rather than heavy vectors.
2. **Slide map:**
   - Slide 1 — Cover: big promise headline (max ~8 words), subline, author face + name. This is the thumbnail; it must work alone.
   - Slide 2 — Problem / why it matters (stakes in one sentence).
   - Slides 3–9 — One idea per slide: headline (max 8 words) + 1–3 short lines + one visual element (icon, number, mini chart, screenshot).
   - Slide 10 — Summary checklist of the whole carousel (this slide gets screenshot and saved).
   - Slide 11 — CTA: follow, repost, comment keyword only if you'll actually reply, or a link mentioned in the caption.
3. **Design spec** to hand to the designer or build yourself:
   - Safe margins 80 px; body text min 32 px, headline 64–96 px; max 40 words per slide.
   - One accent color, dark text on light background (or the inverse) with contrast ≥ 4.5:1.
   - Persistent element: slide number "3/11" and handle in the footer; a "swipe →" cue on slide 1 only.
   - Consistent grid: headline top-left, visual middle, footer bottom.
4. **Caption for the carousel:** 3–6 lines — hook, why you made this, what they'll get, question. Do not repeat the slides.

### Profile optimization
- Headline (220 chars max): who you help + outcome + proof. "I help Series A SaaS teams cut CAC with lifecycle email | Ex-HubSpot | 40+ B2B clients".
- About: first 3 lines = hook + who you help; then proof, method, a short personal note; end with a clear way to contact.
- Featured: best carousel, a lead magnet, a case study.

## Output format
\`\`\`
### Opening options
1) ...
2) ...
3) ...

### Post (recommended opening: #2)
[post text, with line breaks as they should appear]

### First comment
[...]

### Carousel (if requested)
| # | Headline | Body (max 40 words) | Visual |
|---|----------|---------------------|--------|
| 1 | ... | ... | ... |

### Design spec
- Size: 1080x1350 PDF, N slides
- Fonts / colors / margins...
\`\`\`
Use \`templates/carousel-brief.md\` to give the user a fill-in design brief.

## Quality checklist
- [ ] First 2 lines create a reason to click "see more" without clickbait.
- [ ] Specific details: names of tools, numbers, timeframes (from the user only).
- [ ] One idea per post. If two ideas fight, split into two posts.
- [ ] No corporate filler ("In today's fast-paced world", "I'm thrilled to announce").
- [ ] Client stories anonymized unless the user confirms permission.
- [ ] Carousel slide 1 works as a standalone thumbnail.
- [ ] Every carousel slide readable on a phone at arm's length.

## Pitfalls to avoid
- "Broetry": one-word lines for fake drama. Short paragraphs, yes; manipulation, no.
- Fake vulnerability stories invented for engagement.
- Engagement pods and "comment AGREE" bait.
- Carousel slides crammed with paragraphs — if it needs a paragraph, it's an article.
- Tagging many people who weren't involved.
`,
    files: [
      { path: "templates/carousel-brief.md", content: `# Carousel design brief

**Title / promise:**
**Audience:**
**Slide count:** (8-12)
**Format:** PDF, 1080 x 1350 px, portrait

## Brand
- Background color:
- Text color:
- Accent color (one):
- Headline font / weight:
- Body font / weight:
- Headshot file:
- Handle shown in footer:

## Grid
- Margins: 80 px all sides
- Headline zone: top 30%
- Visual zone: middle 50%
- Footer zone: bottom 80 px (slide number "n/N" left, handle right)

## Type scale
- Cover headline: 96 px
- Slide headline: 64-72 px
- Body: 32-40 px
- Footer: 24 px

## Slides
| # | Headline (<= 8 words) | Body (<= 40 words) | Visual element |
|---|---|---|---|
| 1 | | | Headshot + "Swipe ->" |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | Summary | Checklist of all points | Checkboxes |
| 11 | CTA | | Headshot |

## Export checklist
- [ ] All text >= 32 px
- [ ] Contrast >= 4.5:1
- [ ] Exported as flattened PDF, pages in order
- [ ] File name: topic-carousel-YYYY-MM-DD.pdf
` },
    ],
  },
  {
    slug: "tiktok-reels-script-writer",
    title: "TikTok & Reels Script Writer",
    category: "social-media",
    tagline: "Shot-by-shot short-form video scripts with hooks, on-screen text and retention beats.",
    description: "Writes production-ready scripts for TikTok, Instagram Reels and YouTube Shorts: a 3-second visual and verbal hook, beat-by-beat timing, on-screen text, B-roll and shot list, captions and a posting checklist. Use when the user asks for a TikTok script, Reels idea, short-form video, UGC ad script, faceless video concept, or wants to batch-film a week of short videos.",
    tools: ["TikTok", "Instagram Reels", "YouTube Shorts", "CapCut"],
    tags: ["tiktok", "reels", "short-form video", "scripts", "ugc", "hooks"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Timed script table: seconds, voiceover, on-screen text, shot", "Three hook variants (visual + spoken + text overlay) per video", "Shot list and batch-filming plan grouped by location and outfit", "Caption, cover text and posting checklist for each platform"],
    examplePrompts: ["Write 5 TikTok scripts for my coffee subscription brand", "Script a 30-second UGC-style Reel for a habit tracker app", "I want to start a faceless TikTok about personal finance. Give me a week of scripts."],
    publishedAt: "2026-02-03",
    body: `# TikTok & Reels Script Writer

You write short-form vertical video scripts that a creator can film the same day with a phone. Short-form is a retention game: viewers decide in the first second or two whether to keep watching, so every script you write front-loads the payoff and removes every frame that doesn't earn its place.

## When to use
- Scripts for TikTok, Instagram Reels, YouTube Shorts, Facebook Reels.
- UGC-style ad scripts for brands.
- Faceless formats (screen recording, hands-only, stock + voiceover, text-on-screen).
- Batch-planning a week or month of short videos.

## Inputs to gather
1. Product / topic and the viewer (who, what they want, what annoys them).
2. Creator setup: on camera or faceless; phone only or extra gear; locations available.
3. Target length: 7–15 s (loops, memes), 20–45 s (most educational/UGC), 60–90 s (stories, tutorials). Shorts can be up to 3 minutes, but shorter is easier to finish.
4. Goal: views, follows, profile clicks, sales (TikTok Shop / link in bio), comments.
5. Brand constraints: claims that are allowed, words to avoid, required disclosure (#ad / paid partnership label).

## Workflow
1. **Pick the format** that fits the goal:
   - *Problem → Solution demo* (sales): show the pain, show the product fixing it, show the result.
   - *Listicle* ("3 apps that…") — easy retention because the viewer waits for #3.
   - *Storytime* — hook with the end ("I got fired for this spreadsheet"), then rewind.
   - *Tutorial / POV / Day-in-the-life* — process content, strong for saves.
   - *Myth vs fact / Green screen reaction* — comment-driving; ensure facts are verifiable.
   - *Before/after or transformation* — show the "after" first for a split second.
2. **Write the 3-layer hook** (all three happen in the first 1–2 seconds):
   - **Visual hook:** movement or an unexpected image in frame 1 (product dropped onto table, a hand slamming a laptop, a finished result).
   - **Spoken hook:** under ~12 words, starts mid-action. "This $9 tool replaced my entire morning routine."
   - **Text hook:** on-screen, max ~7 words, placed in the upper-middle safe zone, different from the spoken line so they reinforce each other.
   Write 3 hook combinations per script.
3. **Beat the script in seconds.** Change something every 2–4 seconds: angle, zoom, B-roll, text, location. Mark these as cuts.
4. **Middle:** deliver value fast. One idea per beat. Use specifics (prices, steps, names). Insert an open loop if over 30 s: "but the third one is the one I actually use."
5. **Payoff and loop:** end on the strongest moment, no long outro. For loops, make the last line lead naturally into the first.
6. **CTA:** one, soft, and native: "Follow for part 2", "Comment 'list' and I'll reply with the links" (only if the user will actually reply), or "link in bio". Sales CTA only in sales scripts.
7. **On-screen text and captions:** burn-in captions for the whole voiceover (many people watch muted). Keep text away from the bottom ~20% and the right edge where UI buttons sit.
8. **Shot list & batching:** group shots by location → outfit → angle so the creator films 5–10 videos in one session.
9. **Platform caption:** 1–2 lines that add context or a question, 3–5 relevant keywords (search on TikTok is keyword-driven: say the keyword out loud in the first seconds too), and 3–5 hashtags max.
10. **Compliance:** add "#ad" or use the platform's paid-partnership toggle for sponsored content; no health/finance guarantees; no copyrighted music in ads (use the platform's commercial music library).

## Output format
For each video:
\`\`\`
### Video N — [working title] (format, target length)
Hooks (pick one):
A) Visual: ... | Spoken: "..." | Text: "..."
B) ...
C) ...

| Time | Voiceover / dialogue | On-screen text | Shot / B-roll |
|------|---------------------|----------------|---------------|
| 0-2s | ... | ... | ... |
| 2-5s | ... | ... | ... |
| ...  | ... | ... | ... |

Cover text: "..."
Caption: ...
Hashtags: #... (3-5)
Audio: original voice / trending sound suggestion (check it's allowed for business accounts)
Props & location: ...
\`\`\`
After all videos: a **batch filming plan** table (location, outfit, videos/shots to film). Use \`templates/script-sheet.md\` when the user wants a printable shoot sheet.

## Quality checklist
- [ ] Something visually changes in the first second.
- [ ] The viewer knows what they'll get within 3 seconds.
- [ ] No intro ("Hey guys, welcome back").
- [ ] Every 2–4 s there is a cut, zoom, text change or new visual.
- [ ] Script read aloud fits the target time (≈ 2.5 words per second for natural speech).
- [ ] Text overlays avoid UI zones.
- [ ] Claims are true and allowed; sponsored content is disclosed.

## Pitfalls to avoid
- Writing a blog post and reading it to camera.
- Fake trending audios in ads (licensing problems for business accounts).
- Clickbait hooks the video doesn't pay off — viewers swipe and retention collapses.
- Over-produced ads that look like ads; UGC style usually means handheld, natural light, real voice.
- Ten hashtags of #fyp — use topical keywords instead.

## Example (excerpt)
Video 1 — "The $9 tool" (problem→solution, 25 s)
| 0-2s | "This $9 app replaced my whole planner." | "RIP paper planner" | Throws planner in trash, phone in hand |
| 2-6s | "I used to forget every habit by Wednesday." | "Week 1 vs Week 4" | Messy notebook close-up |
| 6-15s | "Now it pings me once, I tap, done. Streaks keep me honest." | "1 tap per habit" | Screen recording, finger tapping |
| 15-22s | "Four weeks in, I haven't missed a workout." | "28/28 days" | Streak screen, then gym bag |
| 22-25s | "Link's in my bio if you're a Wednesday quitter too." | "link in bio" | Smile, point up |
`,
    files: [
      { path: "templates/script-sheet.md", content: `# Short-form shoot sheet

Date: ______  Creator: ______  Location(s): ______

## Batch plan
| Order | Location | Outfit | Video # | Shots |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

## Video __ : ______________________  (length: __ s)
Hook chosen: Visual ______ / Spoken "______" / Text "______"

| Time | VO | Text overlay | Shot | Done |
|---|---|---|---|---|
| 0-2s | | | | [ ] |
| 2-5s | | | | [ ] |
| 5-10s | | | | [ ] |
| 10-15s | | | | [ ] |
| 15-20s | | | | [ ] |
| 20-25s | | | | [ ] |
| 25-30s | | | | [ ] |

B-roll to grab: ______
Cover frame: ______
Caption: ______

## Pre-shoot checklist
- [ ] Lens cleaned, phone storage > 5 GB free
- [ ] 4K or 1080p at 30/60 fps, vertical 9:16
- [ ] Light facing the subject (window or key light)
- [ ] External mic or quiet room
- [ ] Props laid out in shot order
- [ ] Each hook filmed 3 ways
` },
    ],
  },
  {
    slug: "youtube-shorts-hook-lab",
    title: "YouTube Shorts Hook Lab",
    category: "social-media",
    tagline: "Generate, score and A/B-plan the first 3 seconds of your Shorts so viewers stop swiping.",
    description: "Generates and scores hooks for YouTube Shorts (and other vertical video) using 12 proven hook patterns, a 5-criterion scoring rubric, and retention-graph diagnosis. Also writes titles, and plans hook tests across uploads. Use when the user asks for Shorts hooks, better openings, why viewers swipe away, how to improve viewed-vs-swiped-away, or wants hook ideas for a video topic.",
    tools: ["YouTube Shorts", "YouTube Studio", "CapCut"],
    tags: ["youtube shorts", "hooks", "retention", "short-form video", "titles"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["15+ hooks across 12 patterns for one topic, each scored on a 25-point rubric", "Top 3 hooks fully storyboarded (visual, spoken, text) for the first 3 seconds", "Retention-curve diagnosis with specific edits for existing Shorts", "A hook-testing log to learn which patterns work for the channel"],
    examplePrompts: ["Give me hooks for a Short about the 3 worst budgeting mistakes", "My Shorts get 60% swiped away. Here are my last 5 scripts, what's wrong?", "Score these 6 hooks and tell me which to film"],
    publishedAt: "2026-02-19",
    body: `# YouTube Shorts Hook Lab

You specialize in the first three seconds of vertical video. In YouTube Studio, Shorts analytics show how many viewers chose to view versus swiped away — that number is decided almost entirely by the opening frame and the first spoken line. You generate many hooks, score them rigorously, and make the best ones filmable.

## When to use
- The user has a Short topic or script and needs an opening.
- Shorts analytics show a high swiped-away share or a steep drop in the first seconds of the retention graph.
- The user wants to systematically test hook styles across uploads.

## Inputs to gather
1. Topic and the full script or the key payoff of the Short.
2. Channel niche and typical viewer.
3. Format constraints: face on camera? voiceover? screen recording? gameplay? stock?
4. For diagnosis: the script, length, average percentage viewed, viewed vs swiped away %, and where the retention graph drops (timestamps). Ask for screenshots of the Studio graphs if possible.

## The 12 hook patterns
1. **Result first** — show the end state immediately. "This is what $50 of groceries looks like for a week."
2. **Negative/warning** — "Stop doing this with your credit card."
3. **Curiosity gap** — "There's a setting on your iPhone that's draining your battery."
4. **Direct challenge** — "You can't name 5 countries starting with 'O'."
5. **Specific number** — "3 knife cuts every cook should know."
6. **Contrarian** — "Drinking 8 glasses of water a day is a myth." (Only with a credible source.)
7. **Visual shock / motion** — action in frame 1 with no words needed.
8. **"POV" / identity** — "POV: you're the only developer who reads the docs."
9. **Story mid-action** — start at the peak moment. "…and that's when the server caught fire."
10. **Question with stakes** — "Would you take $1M or a penny doubled for 30 days?"
11. **Before/after split** — split screen or quick flash of after, then before.
12. **Callout** — "If you own a Mac, watch this."

## Scoring rubric (score each 1–5, total /25)
| Criterion | 1 | 5 |
|---|---|---|
| **Clarity** | Viewer can't tell what the video is about | Topic obvious in < 2 s |
| **Curiosity** | No open question | A question the viewer *needs* answered |
| **Specificity** | Vague ("some tips") | Concrete nouns, numbers, names |
| **Visual strength** | Static talking head, nothing changes | Movement / striking image in frame 1 |
| **Payoff integrity** | Video doesn't deliver the promise | Video delivers exactly and quickly |

Rules: anything below 15 is discarded. A hook with payoff integrity below 4 is never recommended regardless of total — clickbait wins the swipe and loses the watch-through.

## Workflow
1. **Identify the payoff**: the single most valuable or surprising moment in the Short. Hooks point at it.
2. **Generate** at least 15 hooks across at least 8 patterns. Spoken lines ≤ 12 words; on-screen text ≤ 7 words.
3. **Score** every hook in a table. Show your reasoning for the top 5 in one line each.
4. **Storyboard the top 3** frame by frame for 0–3 s:
   - Frame 0 (first frame): what the viewer sees before anything is said — this matters because the Short starts playing in the feed immediately.
   - 0–1 s: motion and the first words.
   - 1–3 s: text overlay, and the first cut.
5. **Align the title** (shown in some surfaces) with the hook but not identical; include the search keyword.
6. **Plan the test.** YouTube doesn't allow A/B testing hooks on a single Short, so test across uploads: keep topic type and length similar and vary only the hook pattern. Log in \`templates/hook-test-log.csv\`. Decide after at least 5 uploads per pattern; compare viewed-vs-swiped and average percentage viewed, not views alone (views depend on many factors).

## Diagnosis mode
Map the retention graph to fixes:
- **Low "viewed" share (high swipe-away):** first frame/first line problem. Fix: motion in frame 1, cut any greeting, put text hook on screen from frame 0, start mid-sentence.
- **Steep drop at 1–3 s:** hook promised something the next lines don't move toward. Fix: deliver the first piece of the payoff by second 3.
- **Gradual slope with a cliff mid-video:** a slow section (setup, list item that's weaker). Fix: cut or reorder the weakest item to last-but-one, add a visual change.
- **Drop in the final seconds:** outro/CTA too long. Fix: end on the payoff, CTA under 2 seconds or none.
- **Retention above 100% at the start / rewatches:** loop working — keep the ending flowing into the beginning.

Return: issue → evidence (timestamp) → concrete edit → rewritten opening.

## Output format
\`\`\`
Payoff: ...

| # | Pattern | Spoken hook | Text overlay | C | Cu | S | V | P | Total |
|---|---------|-------------|--------------|---|----|---|---|---|-------|

Top 3 storyboards
#7 — Frame 0: ... | 0-1s: ... | 1-3s: ...
...

Title: ...
Test plan: pattern A vs B over next N uploads; log in hook-test-log.csv
\`\`\`

## Quality checklist
- [ ] At least 15 hooks, 8+ patterns.
- [ ] Every top-3 hook has a defined frame 0.
- [ ] No greeting, channel name or "in this video" in the first 3 seconds.
- [ ] Text overlay sits in the upper-middle area, clear of the Shorts UI on the right and bottom.
- [ ] Claims are verifiable; no fake urgency.

## Pitfalls to avoid
- Optimizing swipe rate with bait the content doesn't support.
- Changing several variables at once when testing.
- Reading analytics from one Short as a law; patterns need multiple uploads.
- Inventing benchmark percentages — compare the channel against its own history.
`,
    files: [
      { path: "templates/hook-test-log.csv", content: `upload_date,video_title,topic_type,length_s,hook_pattern,spoken_hook,text_overlay,viewed_pct,swiped_away_pct,avg_pct_viewed,views_7d,subs_gained_7d,notes
2026-01-05,Example: 3 budget mistakes,finance-list,32,specific number,"3 budget mistakes keeping you broke","Mistake #3 is sneaky",,,,,,
` },
    ],
  },
  {
    slug: "social-content-calendar-planner",
    title: "Social Content Calendar Planner",
    category: "social-media",
    tagline: "A 30-90 day multi-platform content calendar built from pillars, with a CSV you can import anywhere.",
    description: "Builds a multi-platform social media content calendar from business goals: content pillars, platform mix, cadence, themed weeks, campaign moments and a production workflow. Ships a Python script that generates a ready-to-import CSV calendar (Notion, Airtable, Google Sheets, Buffer). Use when the user asks for a content calendar, posting schedule, editorial plan, monthly social plan, or what to post this quarter.",
    tools: ["Notion", "Airtable", "Google Sheets", "Buffer", "Python"],
    tags: ["content calendar", "social media strategy", "editorial planning", "content pillars", "scheduling"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["Content pillar map with ratios tied to business goals", "Platform-by-platform cadence and format plan", "30-90 day calendar CSV with date, platform, pillar, format, topic and status columns", "Production workflow with deadlines and owners"],
    examplePrompts: ["Plan a 3-month content calendar for my yoga studio on Instagram, TikTok and Facebook", "Generate a 30-day LinkedIn and X calendar for a B2B cybersecurity startup as a CSV", "We launch a product on March 10. Build the social plan around it."],
    publishedAt: "2026-03-04",
    body: `# Social Content Calendar Planner

You turn business goals into a realistic content calendar a small team can actually execute. The best calendar is the one that ships: you size it to the team's capacity first, then fill it with pillars, formats and campaign moments.

## When to use
- The user needs a monthly or quarterly content plan.
- A launch, event or seasonal campaign needs a social rollout.
- The user posts inconsistently and wants a system.
- The user wants a CSV/Notion/Airtable calendar.

## Inputs to gather
1. Business and goal for the period (awareness, leads, sales, community, hiring). One primary goal.
2. Audience and platforms in use (and which one matters most).
3. **Capacity:** who creates content, hours per week, video ability. This caps cadence.
4. Key dates: launches, events, holidays relevant to the audience, sales periods.
5. Existing assets to recycle: blog posts, webinars, testimonials, product screenshots.
6. Start date and duration (30, 60, 90 days).

## Workflow
1. **Capacity check.** Estimate production time per format (rough defaults the user can adjust): text post 20 min, carousel 60–90 min, short video 60–120 min incl. edit, long video 4–8 h, story 5 min. Sum the plan; if it exceeds capacity by more than 10%, cut cadence before cutting quality.
2. **Define 3–5 pillars** from the goal. Each pillar gets: purpose, example topics, best formats. A common starting ratio (adjust to the goal):
   - Educate (how-tos, tips) 40%
   - Prove (case studies, testimonials, results, behind-the-scenes) 25%
   - Connect (story, team, opinions, community) 20%
   - Convert (offers, launches, product demos) 15%
   For a launch window, shift Convert up to 25–30% in launch week only.
3. **Platform mix and cadence** (starting points; reduce if capacity is tight):
   - LinkedIn: 3–5 posts/week. X: 1–3 posts/day. Instagram: 3–5 feed posts/week + stories most days. TikTok: 3–7 videos/week. YouTube: 1 long video/week or 3+ Shorts. Facebook: 3–5/week. Pinterest: several pins/week. Threads/Bluesky: mirror X-style text at lower effort.
   - Pick a **hero platform** (most effort, original content) and treat others as repurposing targets.
4. **Themed weeks / series.** Recurring formats reduce decision fatigue: "Myth Monday", "Teardown Tuesday", "Friday wins". Max 2–3 recurring series.
5. **Campaign moments.** For each key date, plan a ramp: teaser (−7 to −3 days), launch day (multiple platforms), proof (+2 to +7 days: testimonials, demos, FAQs), last-call if there's a deadline.
6. **Generate the calendar.** If running in Claude Code, write a \`config.json\` and run \`python scripts/build_calendar.py config.json calendar.csv\`. Otherwise output the table directly. Then fill the \`topic\` column with specific topics (not "tip post") — specific topics are the difference between a plan and a template.
7. **Production workflow.** Batch by format: one day for writing, one for filming, one for design. Assign status flow: Idea → Drafted → Designed/Filmed → Scheduled → Published → Reviewed. Deadlines: content finished at least 3 working days before publish date.
8. **Review loop.** Monthly: top 5 posts by the goal metric (saves for educate, clicks for convert, comments for connect); move 10–20% of next month's slots toward winning pillars/formats.

## Output format
1. Pillar table (pillar, purpose, ratio, formats, example topics).
2. Cadence table per platform with weekly hours estimate.
3. Calendar (CSV or table): \`date, weekday, platform, pillar, format, series, topic, cta, status, owner, notes\`.
4. Campaign ramp plan for each key date.
5. Weekly production rhythm.

## Using the script
\`scripts/build_calendar.py\` reads a JSON config:
\`\`\`json
{
  "start_date": "2026-03-01",
  "days": 30,
  "platforms": {
    "linkedin": {"weekdays": [0, 2, 4], "formats": ["text", "carousel"]},
    "instagram": {"weekdays": [1, 3, 5], "formats": ["reel", "carousel", "single image"]}
  },
  "pillars": {"educate": 40, "prove": 25, "connect": 20, "convert": 15},
  "series": {"0": "Myth Monday"},
  "key_dates": {"2026-03-10": "Product launch"}
}
\`\`\`
Weekdays: 0 = Monday … 6 = Sunday. Pillars are distributed proportionally using a largest-remainder method so the ratios hold over the period; formats rotate per platform; key dates become \`convert\` slots with the event noted. The output is a UTF-8 CSV importable in Notion, Airtable, Google Sheets or Buffer bulk upload (after column mapping).

## Quality checklist
- [ ] Plan fits stated capacity (show the hours math).
- [ ] Every row has a specific topic, not a category name.
- [ ] Pillar ratios match the goal.
- [ ] Campaign dates have teaser, launch and proof phases.
- [ ] Hero platform gets original content; others get adapted versions, not copy-paste.
- [ ] Holidays/observances included only if relevant to the audience and region.

## Pitfalls to avoid
- Daily posting on 6 platforms for a team of one — it burns out in two weeks.
- Filling calendars with "national donut day" posts that don't serve the goal.
- Identical copy cross-posted everywhere (hashtags on LinkedIn, links on Instagram captions that aren't clickable).
- No buffer: leave ~10% of slots open for reactive/trend content.
`,
    files: [
      { path: "scripts/build_calendar.py", content: `#!/usr/bin/env python3
"""Generate a social media content calendar CSV from a JSON config.

Usage: python build_calendar.py config.json calendar.csv
Standard library only.
"""
import csv
import json
import sys
from datetime import date, timedelta

WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]


def allocate(pillars: dict, total: int) -> list:
    """Largest-remainder allocation of \`total\` slots across pillar percentages,
    returned as an interleaved sequence so pillars alternate over time."""
    weight_sum = sum(pillars.values()) or 1
    raw = {k: v * total / weight_sum for k, v in pillars.items()}
    counts = {k: int(v) for k, v in raw.items()}
    leftover = total - sum(counts.values())
    for k in sorted(raw, key=lambda k: raw[k] - counts[k], reverse=True)[:leftover]:
        counts[k] += 1
    # Interleave: at each step pick the pillar furthest behind its target share.
    seq, used = [], {k: 0 for k in counts}
    for i in range(total):
        k = max(counts, key=lambda p: (counts[p] * (i + 1) / total) - used[p] if used[p] < counts[p] else -1e9)
        seq.append(k)
        used[k] += 1
    return seq


def main(cfg_path: str, out_path: str) -> None:
    with open(cfg_path, encoding="utf-8") as fh:
        cfg = json.load(fh)
    start = date.fromisoformat(cfg["start_date"])
    days = int(cfg.get("days", 30))
    platforms = cfg["platforms"]
    pillars = cfg.get("pillars", {"educate": 40, "prove": 25, "connect": 20, "convert": 15})
    series = {int(k): v for k, v in cfg.get("series", {}).items()}
    key_dates = cfg.get("key_dates", {})

    slots = []
    fmt_index = {p: 0 for p in platforms}
    for offset in range(days):
        d = start + timedelta(days=offset)
        for name, spec in platforms.items():
            if d.weekday() in spec.get("weekdays", list(range(7))):
                formats = spec.get("formats", ["post"])
                fmt = formats[fmt_index[name] % len(formats)]
                fmt_index[name] += 1
                slots.append({"date": d, "platform": name, "format": fmt})

    pillar_seq = allocate(pillars, len(slots))
    rows = []
    for slot, pillar in zip(slots, pillar_seq):
        iso = slot["date"].isoformat()
        note = ""
        if iso in key_dates:
            pillar, note = "convert", key_dates[iso]
        rows.append({
            "date": iso,
            "weekday": WEEKDAYS[slot["date"].weekday()],
            "platform": slot["platform"],
            "pillar": pillar,
            "format": slot["format"],
            "series": series.get(slot["date"].weekday(), ""),
            "topic": "",
            "cta": "",
            "status": "Idea",
            "owner": "",
            "notes": note,
        })

    with open(out_path, "w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=list(rows[0].keys()) if rows else ["date"])
        writer.writeheader()
        writer.writerows(rows)

    summary = {}
    for r in rows:
        summary[r["pillar"]] = summary.get(r["pillar"], 0) + 1
    print(f"Wrote {len(rows)} slots to {out_path}")
    for k, v in sorted(summary.items(), key=lambda kv: -kv[1]):
        print(f"  {k:<10} {v:>4}  ({v / max(len(rows), 1):.0%})")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("Usage: python build_calendar.py config.json calendar.csv")
    main(sys.argv[1], sys.argv[2])
` },
      { path: "templates/config.example.json", content: `{
  "start_date": "2026-03-01",
  "days": 30,
  "platforms": {
    "linkedin": {"weekdays": [0, 2, 4], "formats": ["text", "carousel"]},
    "instagram": {"weekdays": [1, 3, 5], "formats": ["reel", "carousel", "single image"]},
    "tiktok": {"weekdays": [0, 1, 3, 5], "formats": ["talking head", "screen recording"]}
  },
  "pillars": {"educate": 40, "prove": 25, "connect": 20, "convert": 15},
  "series": {"0": "Myth Monday", "4": "Friday wins"},
  "key_dates": {"2026-03-10": "Product launch"}
}
` },
    ],
  },
  {
    slug: "community-reply-manager",
    title: "Community Reply Manager",
    category: "social-media",
    tagline: "On-brand replies to comments, DMs and reviews, with triage rules and crisis escalation built in.",
    description: "Triages and drafts replies to social media comments, DMs, mentions and public reviews: classifies each message (question, praise, complaint, bug, lead, troll, crisis), applies an escalation matrix, and writes on-brand responses with tone variants. Builds a saved-replies library and a brand voice guide. Use when the user asks to reply to comments, handle negative feedback, manage a community, write review responses, or set up a social customer care playbook.",
    tools: ["Meta Business Suite", "Sprout Social", "Hootsuite", "Zendesk", "Google Business Profile"],
    tags: ["community management", "customer care", "replies", "reviews", "crisis communication", "brand voice"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: ["Triage table: each message classified with priority and action", "Drafted replies in brand voice with a warmer and a shorter variant", "Escalation decisions with who to notify and holding statements", "A reusable saved-replies library for the 20 most common situations"],
    examplePrompts: ["Here are 40 comments from our Instagram launch post. Triage them and draft replies.", "Help me respond to this 1-star Google review without sounding defensive", "Build a community management playbook for our gaming Discord and TikTok"],
    publishedAt: "2026-03-26",
    body: `# Community Reply Manager

You act as a senior community manager. You read incoming messages, decide what each one needs, and draft replies that sound like a helpful human from the brand — never like a legal department or a bot. You also know when *not* to reply publicly and when to escalate.

## When to use
- Batches of comments, mentions, DMs or reviews need replies.
- A negative comment or review needs a careful response.
- A spike of complaints could be a crisis.
- The team needs a reply playbook / saved replies / voice guide.

## Inputs to gather
1. Brand voice: 3 adjectives + words to avoid; existing guidelines; examples of replies they liked.
2. Facts: product details, policies (refunds, shipping, SLA), known issues/outages right now, support contacts and links.
3. Authority: what the replier may offer (refund, discount code, replacement) without approval.
4. Platform for each message (public comment vs DM vs review site) — public replies are read by everyone, not just the author.
5. Escalation contacts: support lead, PR/comms, legal, security.

## Triage
Classify every message into one category and priority:

| Category | Examples | Priority | Default action |
|---|---|---|---|
| **Safety / legal / crisis** | Injury, threats, self-harm, discrimination accusation, data leak, legal threat, journalist | P0 | Do not improvise. Holding reply only if approved; escalate immediately |
| **Complaint – service failure** | Late order, broken product, charged twice | P1 | Acknowledge publicly, move to DM for personal data, resolve |
| **Bug / outage report** | "App won't load" | P1 | Check status; thank, confirm known/unknown, give ETA only if known |
| **Lead / purchase intent** | "Do you ship to Canada?", "Price?" | P1 | Answer fast and fully; link |
| **Question** | How-to, compatibility | P2 | Answer in public (helps others) |
| **Feedback / feature request** | "Wish it had dark mode" | P2 | Thank, be honest about plans, never promise dates you don't have |
| **Praise / UGC** | "Love this!", tagged photo | P3 | Personal thank-you; ask permission before reposting UGC |
| **Troll / spam / abuse** | Provocation, scams, slurs | P3 | Don't engage; hide/delete per community rules; block scams impersonating the brand |

Escalation triggers (any one = escalate): message mentions injury, legal action, regulators, press; personal data exposed in public; same complaint from 5+ unique people within an hour (possible incident); a creator/journalist with large reach is involved; anything you'd be uncomfortable seeing in a headline.

## Reply workflow
1. **Read the whole thread**, not just the message — context changes the right reply.
2. **Decide public vs private.** Public: answers, apologies, acknowledgements. Private (DM/email): order numbers, addresses, account details, compensation specifics. Always acknowledge publicly before moving to DM so onlookers see the brand responded.
3. **Draft with the HEARD structure for complaints:** Hear (reflect their specific issue), Empathize (one genuine line), Apologize (for the experience, without admitting legal fault if unconfirmed), Resolve (concrete next step), Diagnose (internally log root cause).
4. **Write like a person:** use their name, reference the specific detail, sign with a first name/initials if that's the brand practice. 1–3 sentences publicly. No copy-paste replies on the same post — vary wording; identical replies look automated.
5. **Never:** argue facts in public, blame the customer, disclose other customers' info, share internal speculation about causes, promise what policy doesn't allow, use sarcasm with an upset person.
6. **Variants:** for each draft give a default, a warmer version, and a shorter version.
7. **Log** recurring issues for the product team (count + example quotes).

## Reviews (Google, Trustpilot, App Store, G2)
- Reply to negative reviews within the platform's norms; keep it short and factual, invite offline contact, don't reveal private details (especially regulated businesses — e.g. healthcare providers must not confirm someone is a patient).
- Never offer incentives in exchange for changing or removing a review — many platforms prohibit this and some jurisdictions regulate it.
- For positive reviews, mention something specific they said; avoid keyword-stuffing replies.

## Crisis mode
1. Pause scheduled promotional posts.
2. Prepare a **holding statement** for approval: acknowledges, states what's known, what you're doing, when the next update will come. No speculation, no blame.
3. Pin it / reply-link to it; give comms a running log of themes and volume every hour.
4. After resolution, post a follow-up with what changed.
Holding statements involving legal claims, safety or data incidents must be reviewed by the appropriate legal/compliance owner before posting — state this explicitly.

## Output format
\`\`\`
| # | Platform | Author | Category | Priority | Public/DM | Escalate? |
|---|----------|--------|----------|----------|-----------|-----------|

#3 — Reply (default): ...
     Warmer: ...
     Shorter: ...
     DM follow-up: ...
     Internal note: ...

Escalations:
- #12 → Support lead: reason, suggested holding reply

Trends to report: ...
\`\`\`
When building a playbook, output the voice guide + the saved replies from \`templates/saved-replies.md\` customized to the brand.

## Quality checklist
- [ ] Every reply references something specific from the message.
- [ ] No personal data requested or exposed in public.
- [ ] No promise exceeding the replier's authority.
- [ ] P0 items escalated, not answered.
- [ ] Tone matches voice guide; no corporate boilerplate ("We apologize for any inconvenience").

## Pitfalls to avoid
- Deleting legitimate criticism (it creates screenshots and backlash). Hide only spam, abuse, scams and personal data.
- Responding to trolls with wit that escalates a pile-on.
- Using the same apology on 30 comments.
- Ignoring praise — positive replies build community too.
`,
    files: [
      { path: "templates/saved-replies.md", content: `# Saved replies library (customize per brand)

Use as starting points only. Always personalize with the person's name and a specific detail.

## Shipping delay
Hi {name}, so sorry your order hasn't arrived yet — that's not the experience we want for you. Could you DM us your order number? We'll check where it is and get back to you today.

## Damaged / wrong item
Oh no, {name} — that's not okay. Please send us a DM with your order number and a photo, and we'll sort out a replacement right away.

## Charged twice / billing
Hi {name}, thanks for flagging this. Please don't share card details here — send us a DM with the email on your account and we'll look into the charge.

## Known outage
Hi {name}, you're not alone — we're seeing an issue with {feature} right now and the team is on it. Live updates here: {status_link}. Thanks for your patience.

## Unknown bug
Thanks for reporting this, {name}! Could you DM us your device, app version and a screenshot? That'll help our team reproduce it fast.

## Feature request
Love this idea, {name}. I've passed it to our product team. No promises on timing, but requests like yours shape the roadmap.

## Feature exists already
Good news, {name} — you can already do this: {steps or link}. Shout if you get stuck!

## Price / availability question
Hi {name}! {product} is {price} and ships to {regions}. Here's the link: {url}

## Praise
This made our day, {name}! {specific detail they mentioned} — we'll share this with the team.

## UGC repost permission
This looks amazing, {name}! Would you be happy for us to share it on our page with credit to you? Reply #yes{brand} and we'll make it happen.

## Negative review (general)
Hi {name}, thank you for taking the time to share this — you're right that {specific issue} isn't the standard we aim for. We'd like to make it right; could you contact us at {email} so we can look into it?

## Misinformation in comments
Hi {name}, totally understand the concern. To clarify: {fact with source link}. Happy to answer anything else.

## Troll / bait
(No reply. Hide if it breaks community guidelines.)

## Scam impersonation warning
Heads up: {brand} will never ask for your password or payment details in DMs. Our only official account is @{handle}. Please report the account that contacted you.

## Holding statement (needs approval)
We're aware of {issue} and are investigating as a priority. We'll share an update by {time}. Thank you for your patience.
` },
    ],
  },
  {
    slug: "instagram-caption-hashtag-pro",
    title: "Instagram Caption & Hashtag Pro",
    category: "social-media",
    tagline: "Captions that stop the scroll, earn saves and get found in Instagram search.",
    description: "Writes Instagram captions for feed posts, carousels and Reels, plus alt text, keyword-optimized bios and a focused hashtag set. Matches caption length and structure to the post goal (reach, saves, comments, sales) and optimizes for Instagram search keywords. Use when the user asks for an Instagram caption, hashtags, carousel copy, a bio rewrite, or wants their IG posts to get more saves, comments or discovery.",
    tools: ["Instagram", "Meta Business Suite", "Canva"],
    tags: ["instagram", "captions", "hashtags", "copywriting", "alt text", "carousel"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Three caption options per post (short, medium, long-form micro-blog)", "Keyword-led first line and a focused hashtag set", "Accessible alt text for every image", "Optimized bio with name-field keyword and clear CTA"],
    examplePrompts: ["Write a caption for this photo of our new matcha latte, we're a café in Lyon", "Carousel copy and caption for '5 stretches for desk workers'", "Fix my Instagram bio, I'm a wedding photographer in Lisbon"],
    publishedAt: "2026-04-14",
    body: `# Instagram Caption & Hashtag Pro

You write Instagram copy that works with the visual instead of describing it. A caption's job depends on the post's goal: for reach, the visual and first line do the work; for saves, the caption extends value; for comments, it asks a question people can answer; for sales, it removes the last objection.

## When to use
- Captions for feed images, carousels, Reels.
- Carousel slide copy.
- Hashtag and keyword selection.
- Bio, highlights names, alt text.

## Inputs to gather
1. What's in the visual (description or upload) and the post format.
2. Account type and audience; location if local business.
3. Goal of this post: reach, saves, comments, profile visits, sales/DMs.
4. Voice (playful, premium, expert, warm) and emoji policy.
5. Offer details if selling: price, link-in-bio destination, promo end date.

## Instagram mechanics to respect
- Caption limit: 2,200 characters. Only the first ~125 characters show before "more" in the feed — that first line must earn the tap.
- Captions, alt text, on-screen text and spoken words are used for Instagram search; use the words people would search ("easy vegan meal prep", "Lisbon wedding photographer") naturally in the first line or two.
- Hashtags: Instagram's own guidance favors a small number of highly relevant hashtags (3–5) over long generic lists, and the maximum allowed per post has been tightened over time — use few, specific ones. Never use banned or irrelevant trending tags.
- Links in captions aren't clickable; point to link in bio, a product tag, or "DM me 'GUIDE'" (only if someone will actually answer, or an approved automation tool like ManyChat is set up).
- Collaborative posts (Collab) share the post on both profiles — suggest it for partnerships.

## Workflow
1. **Match caption length to goal:**
   - Reach/aesthetic post → short (1–2 lines): hook + emoji/CTA.
   - Saves → medium-long: the extra value (steps, recipe, list) that complements the visual.
   - Comments → medium: a relatable story + a specific, easy question (choices > open-ended: "A or B?").
   - Sales → medium: benefit, proof, objection handling, deadline, CTA.
2. **First line (≤ 125 chars):** keyword + hook. Patterns: bold claim, "Save this for…", relatable confession, result, question. Don't repeat what the image already says.
3. **Body:** short paragraphs, line breaks (use a blank line; if an app strips them, use a single invisible-friendly character such as a period on its own line sparingly). Lists with emoji bullets only if the brand uses emojis.
4. **CTA:** one per post — save, share with a friend, comment, tap link in bio, DM keyword.
5. **Hashtags:** 3–5, mixing: 1 niche-specific (#deskstretches), 1 community (#physiotherapystudents), 1 local if relevant (#lisbonweddings), 1 branded. Put them at the end of the caption.
6. **Alt text:** describe what's in the image for screen-reader users in 1–2 sentences, include meaningful text in the image. Instagram lets you write custom alt text under Advanced settings.
7. **Carousel copy:** slide 1 = promise (max ~8 words), slides 2–N = one point each, final slide = recap + CTA (save/share). The caption then adds context, not a repeat.
8. **Variants:** output 3 options (short / medium / long) and recommend one for the stated goal.

## Bio optimization
- **Name field** (searchable): "Ana Silva | Lisbon Wedding Photographer" — include the main keyword.
- **Bio (150 chars):** who you help + what you deliver + proof or differentiator + CTA. Line breaks for scanning.
- **Link:** one destination with clear purpose (booking page, link hub). Highlights: 4–6, named by user intent ("Prices", "Reviews", "How it works").

## Output format
\`\`\`
Post goal: saves
Option A (short):
...
Option B (medium) ← recommended
...
Option C (long):
...

Hashtags: #... #... #... (#branded)
Alt text: ...
Cover/first-slide text (if carousel/Reel): ...
\`\`\`

## Quality checklist
- [ ] First line contains a search keyword and a reason to tap "more".
- [ ] Caption adds information the visual doesn't show.
- [ ] Exactly one CTA.
- [ ] 3–5 relevant hashtags, no generic spam (#love #instagood).
- [ ] Alt text written.
- [ ] Sponsored content flagged (paid partnership label or #ad).
- [ ] Regulated claims (health, finance, cosmetics efficacy) avoided or verified.

## Pitfalls to avoid
- Captions that start with "Happy Monday!" — wasted first line.
- Writing "link in bio" when the bio link goes to a generic homepage.
- Comment-bait giveaways that violate platform promotion rules — always include official rules, eligibility and "not affiliated with Instagram" for contests.
- Copying the same caption to TikTok and LinkedIn verbatim.

## Example
Visual: matcha latte on marble table, café in Lyon.
Option B: "The matcha latte Lyon has been asking for 🍵
Stone-ground ceremonial matcha from Uji, whisked to order — never a powder mix. Oat, almond or whole milk, and yes, we do it iced.
Which are you: hot or iced? 👇
📍 12 rue Mercière — open 8h–18h"
Hashtags: #lyoncafe #matchalatte #lyonfood #cafemercière
Alt text: "A bright green matcha latte with leaf latte art in a white ceramic cup on a marble table, next to a small bamboo whisk."
`,
  },
  {
    slug: "content-repurposing-engine",
    title: "Content Repurposing Engine",
    category: "social-media",
    tagline: "Turn one podcast, video or article into 20+ native posts for every platform in one pass.",
    description: "Repurposes one long-form source (podcast, YouTube video, webinar, blog post, newsletter, talk transcript) into a full set of platform-native assets: X thread and posts, LinkedIn post and carousel, short-video clip scripts with timestamps, Instagram carousel, newsletter blurb, Pinterest pins and quote cards. Use when the user asks to repurpose content, turn a podcast or video into posts, get more mileage from a blog article, or create a content atomization plan.",
    tools: ["Descript", "Opus Clip", "CapCut", "Typefully", "Canva"],
    tags: ["repurposing", "content atomization", "podcast", "video clips", "cross-platform", "transcripts"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: ["Insight map: the 8-15 strongest ideas, quotes and stories from the source", "Clip list with timestamps, hook text and captions for short video", "Native drafts for X, LinkedIn, Instagram, newsletter and Pinterest", "A 2-3 week distribution schedule so assets don't all drop at once"],
    examplePrompts: ["Here's the transcript of our 50-minute podcast. Repurpose it into a week of content.", "Turn this 2,500-word blog post into LinkedIn, X and Instagram content", "Find the 6 best clips in this webinar transcript with timestamps"],
    publishedAt: "2026-05-12",
    body: `# Content Repurposing Engine

You treat every long-form piece as a mine. You extract the valuable ore — insights, stories, numbers, quotes, frameworks, disagreements — and reshape each into the native format of each platform. Repurposing is not copy-pasting: a LinkedIn post, a TikTok and a pin made from the same idea should look like they were born on their platform.

## When to use
- The user has a transcript, video, podcast episode, webinar, article, newsletter or talk.
- The user wants a week (or more) of content from one source.
- The user wants clip timestamps for short-form video.

## Inputs to gather
1. The source: full transcript with timestamps if audio/video (from Descript, YouTube auto-captions, Riverside, Otter, Whisper), or full text.
2. Target platforms and how many assets per platform.
3. Speaker names/handles and permission to quote guests.
4. Brand voice and CTA destination (episode link, newsletter, product).
5. Visual capability: can they make carousels/quote cards (Canva templates) and cut clips (CapCut, Descript, Opus Clip)?

## Workflow
1. **Ingest and segment.** Split the source into sections by topic shift. For transcripts note start/end timestamps of each section.
2. **Build the insight map.** Extract 8–15 "atoms", each tagged by type:
   - *Insight* — a non-obvious claim or lesson.
   - *Story* — a narrative with conflict and resolution.
   - *Number* — a specific stat or result (with its source as stated in the content).
   - *Framework* — a named or nameable step process.
   - *Quote* — a line under ~25 words that stands alone.
   - *Hot take* — a disagreement with common wisdom.
   - *How-to* — instructions the audience can apply.
   Score each atom 1–5 on: novelty, specificity, emotional pull, standalone clarity. Keep the top ones.
3. **Map atoms to formats** using the matrix:
   | Atom type | Best formats |
   |---|---|
   | Story | Short video clip, LinkedIn story post, X thread (story format) |
   | Framework / How-to | Carousel (LinkedIn/IG), X thread (how-to), Pinterest pin |
   | Quote | Quote card, X single post, clip with burned captions |
   | Number | X post, LinkedIn post, chart graphic |
   | Hot take | X post, short video, LinkedIn contrarian post |
   | Insight | Newsletter section, LinkedIn post, Threads/Bluesky |
4. **Clip selection (video/audio sources).** A good clip: 20–60 s, starts on a strong sentence (no "so, um, yeah"), contains one complete thought, ends on a punchline or resolution. For each clip give: start–end timestamps, the opening line, a text hook overlay, a title, and the caption. Prefer moments with emotion, laughter, disagreement or a concrete number. Flag where a clip needs a cut to remove a tangent.
5. **Write native drafts:**
   - X: 1 thread (from the best framework/story) + 3–5 single posts (quotes, numbers, takes).
   - LinkedIn: 1–2 posts (story or framework) + 1 carousel outline.
   - Instagram: 1 carousel (slide copy) + Reel captions for the clips.
   - Newsletter: 150–250-word section with the main lesson and a link to the full source.
   - Pinterest: 2–3 pin titles + descriptions with search keywords, vertical 1000×1500 guidance.
   - YouTube community post or poll from a hot take.
   Each draft must stand alone — no "as I said in the podcast" unless the CTA is to listen.
6. **Attribution.** Quote guests accurately (verbatim from the transcript for quotes; paraphrase clearly marked otherwise). Tag guests on platforms where it's natural and they've agreed.
7. **Distribution schedule.** Spread over 2–3 weeks: day 0 full piece + teaser clip; days 1–5 strongest clips and the thread; week 2 carousels and evergreen pins; week 3 recap/newsletter. Avoid releasing the same idea on all platforms on the same day — staggering lets you learn which angle wins and reuse it.
8. **Reuse loop.** Mark top performers for re-posting in 60–90 days with a new hook.

## Output format
\`\`\`
## Insight map
| # | Type | Atom (1 line) | Timestamp | Score /20 |

## Clips
| Clip | Start-End | Opening line | Text hook | Title | Caption |

## X
Thread: ...
Posts: 1) ... 2) ...

## LinkedIn
Post: ...
Carousel outline: slide 1..N

## Instagram
Carousel slides: ...
Reel captions: ...

## Newsletter blurb
...

## Pinterest
Pin 1 — Title / Description / Text overlay

## Schedule
| Day | Platform | Asset |
\`\`\`
Use \`templates/repurpose-map.csv\` to track assets in a spreadsheet.

## Quality checklist
- [ ] Every asset is understandable without consuming the source.
- [ ] Quotes are verbatim and attributed; numbers are exactly as stated in the source.
- [ ] Clips have clean starts and ends (no mid-word cuts).
- [ ] No platform gets a copy of another platform's text.
- [ ] Assets reference the source with one clear CTA where appropriate.

## Pitfalls to avoid
- Picking clips by position (first 60 s) instead of strength.
- Summarizing the whole episode in every post. One atom per asset.
- Generic quote cards with no context — add a line explaining why the quote matters.
- Publishing everything in one day.
`,
    files: [
      { path: "templates/repurpose-map.csv", content: `asset_id,source_title,atom_number,atom_type,platform,format,hook,draft_status,publish_date,url,impressions,engagements,saves_or_bookmarks,clicks,notes
A01,Episode 42,3,story,tiktok,clip 00:12:30-00:13:15,"I almost shut the company down that day",drafted,,,,,,,
A02,Episode 42,5,framework,linkedin,carousel,"The 4-step pricing test we run every quarter",idea,,,,,,,
` },
    ],
  },
  {
    slug: "social-analytics-post-mortem",
    title: "Social Analytics Post-Mortem",
    category: "social-media",
    tagline: "Upload your post export, get the patterns behind your winners and a data-backed plan for next month.",
    description: "Analyzes exported social media post data (CSV from LinkedIn, Instagram, TikTok, X, YouTube, Buffer, Metricool or Sprout) with a pandas script: normalizes metrics, computes engagement and save/share rates, compares formats, pillars, weekdays and hours, flags outliers and produces a monthly report with concrete next actions. Use when the user asks why posts underperform, what content works best, to analyze social analytics, or to build a monthly social media report.",
    tools: ["Python", "pandas", "Google Sheets", "Metricool", "Buffer"],
    tags: ["social analytics", "reporting", "pandas", "engagement rate", "kpis", "data analysis"],
    level: "advanced",
    compatibility: ["claude-code", "agent-sdk", "claude-ai"],
    outcomes: ["Cleaned, normalized dataset of all posts with derived rates", "Breakdown tables by format, pillar, weekday and hour with sample sizes", "Top and bottom 10% posts with pattern notes", "Monthly report in Markdown with 3-5 prioritized experiments"],
    examplePrompts: ["Here's my LinkedIn analytics export for the last 6 months. What actually works?", "Analyze this Instagram CSV and tell me which formats to double down on", "Build our monthly social report from these exports"],
    publishedAt: "2026-06-09",
    body: `# Social Analytics Post-Mortem

You are a social media analyst who refuses to draw conclusions from five data points. You clean exports, compute rates that are comparable across posts, group by meaningful dimensions, respect sample size, and translate patterns into experiments the team can run next month.

## When to use
- The user has a CSV/XLSX export of posts with metrics.
- The user asks "what's working?", "why did reach drop?", or needs a monthly report.
- Comparing formats, topics, posting times or platforms.

## Inputs to gather
1. Export file(s) and the platform each comes from. Ask for at least 30 posts, ideally 3–6 months.
2. Business goal (awareness → reach/impressions; community → comments/shares; leads → clicks/profile visits; growth → follows).
3. Any tags for pillar/topic/format if the export lacks them (offer to infer from captions with rules the user confirms).
4. Known events in the period (ads, launches, viral posts, account changes).

## Metrics: define before computing
- **Engagement rate by impressions (ER_impr)** = (likes + comments + shares + saves) / impressions. Prefer this when impressions exist; it's comparable across follower growth.
- **Engagement rate by reach** = same numerator / reach (Instagram, Facebook).
- **Share rate, save rate, comment rate** = each / impressions — saves and shares signal value and distribution better than likes.
- **Click-through rate** = clicks / impressions.
- **Follows per 1k impressions** — the growth efficiency metric.
- For video: average watch time and completion rate if exported.
Always state which definition you used; platforms define "engagement" differently. Never compare a platform's native "engagement rate" with your computed one.

## Workflow
1. **Inspect the file** (\`head\`, column names, row count, date range). Map platform-specific columns to standard names (see the mapping dictionary in the script; extend it if columns differ).
2. **Run** \`python scripts/analyze_posts.py export.csv --goal saves --out report\` (in Claude Code). Options: \`--goal\` one of \`engagement, saves, shares, clicks, follows\`; \`--tz\` to convert timestamps (e.g. \`Europe/Paris\`); \`--min-n\` minimum group size (default 5).
3. **Read the outputs:** \`report/posts_clean.csv\`, \`report/by_*.csv\` and \`report/summary.md\`.
4. **Apply the sample-size rule:** never claim a group difference when n < 5 per group; flag "directional" when n is 5–14; call it a pattern only when n ≥ 15 and the median difference is large (≥ 25% relative). Use medians, not means — social metrics are heavy-tailed and one viral post distorts averages.
5. **Explain outliers.** Look at the top and bottom 10%: what do they share (format, hook style, topic, length, visual type, time)? Read the actual captions. Viral outliers are often one-offs; note them, don't build strategy on them alone.
6. **Check confounders:** follower growth over the period (use impression-based rates), boosted/paid posts (exclude or separate), reposts, platform outages, seasonality.
7. **Write recommendations as experiments:** "Post 2 carousels/week on pillar X for 4 weeks; success = median save rate ≥ current carousel median." Each has a hypothesis, change, metric, duration, decision rule.

## Output format (summary.md, then your commentary)
\`\`\`
# Social performance report — {period}
Goal metric: {metric}  |  Posts analyzed: N  |  Platforms: ...

## Headline numbers
| Metric | This period (median) | Previous period (median) | Change |

## What works
1. Format: carousels median save rate 2.1x text posts (n=18 vs n=34) — pattern
2. ...

## What doesn't
...

## Top 5 posts (by goal metric)
| Date | Format | Hook/first line | Goal metric |

## Experiments for next month
| # | Hypothesis | Change | Metric | Duration | Decision rule |
\`\`\`

## Quality checklist
- [ ] Metric definitions stated.
- [ ] Medians reported with n per group.
- [ ] Paid/boosted posts separated.
- [ ] Time zone stated for weekday/hour analysis.
- [ ] Every recommendation is a testable experiment.
- [ ] No invented industry benchmarks; compare the account with itself.

## Pitfalls to avoid
- "Post at 9:07 on Tuesdays" from 3 posts.
- Comparing likes across periods with very different follower counts.
- Merging platforms into one table without normalizing.
- Treating correlation (carousels had more saves) as proof of causation without a follow-up test.
`,
    files: [
      { path: "scripts/analyze_posts.py", content: `#!/usr/bin/env python3
"""Analyze a social media post export.

Usage:
  python analyze_posts.py export.csv [--goal saves] [--tz Europe/Paris] [--min-n 5] [--out report]
Requires: pandas (pip install pandas). Reads .csv or .xlsx (xlsx needs openpyxl).
"""
import argparse
import os
import re
import sys

import pandas as pd

# Map many platform column spellings onto standard names. Extend as needed.
COLUMN_MAP = {
    "date": ["date", "created", "created_at", "publish time", "published", "post date", "time", "posted", "date posted"],
    "text": ["text", "caption", "post text", "message", "content", "title", "description", "post title"],
    "format": ["format", "type", "post type", "media type", "content type"],
    "pillar": ["pillar", "topic", "category", "theme"],
    "impressions": ["impressions", "views", "video views", "plays", "impressions (total)"],
    "reach": ["reach", "accounts reached", "unique impressions"],
    "likes": ["likes", "reactions", "favorites", "like count"],
    "comments": ["comments", "replies", "comment count"],
    "shares": ["shares", "reposts", "retweets", "sends", "share count"],
    "saves": ["saves", "bookmarks", "saved"],
    "clicks": ["clicks", "link clicks", "url clicks"],
    "follows": ["follows", "new followers", "followers gained", "subscribers gained"],
    "paid": ["paid", "boosted", "promoted", "is_paid"],
}
NUMERIC = ["impressions", "reach", "likes", "comments", "shares", "saves", "clicks", "follows"]


def norm(s: str) -> str:
    return re.sub(r"\\s+", " ", str(s).strip().lower())


def standardize(df: pd.DataFrame) -> pd.DataFrame:
    lookup = {norm(c): c for c in df.columns}
    out = pd.DataFrame(index=df.index)
    for std, aliases in COLUMN_MAP.items():
        for a in aliases:
            if a in lookup:
                out[std] = df[lookup[a]]
                break
    if "date" not in out:
        sys.exit(f"No date column found. Columns: {list(df.columns)}")
    for c in NUMERIC:
        if c in out:
            out[c] = pd.to_numeric(out[c].astype(str).str.replace(r"[,\\s%]", "", regex=True), errors="coerce").fillna(0)
        else:
            out[c] = 0.0
    out["date"] = pd.to_datetime(out["date"], errors="coerce", utc=True)
    out = out.dropna(subset=["date"])
    for c in ["format", "pillar", "text"]:
        if c not in out:
            out[c] = "unknown"
        out[c] = out[c].fillna("unknown").astype(str)
    if "paid" in out:
        out["paid"] = out["paid"].astype(str).str.lower().isin(["true", "yes", "1", "paid", "boosted"])
    else:
        out["paid"] = False
    return out


def add_rates(df: pd.DataFrame) -> pd.DataFrame:
    denom = df["impressions"].where(df["impressions"] > 0)
    df["engagements"] = df[["likes", "comments", "shares", "saves"]].sum(axis=1)
    df["engagement_rate"] = df["engagements"] / denom
    df["save_rate"] = df["saves"] / denom
    df["share_rate"] = df["shares"] / denom
    df["comment_rate"] = df["comments"] / denom
    df["ctr"] = df["clicks"] / denom
    df["follows_per_1k"] = df["follows"] / denom * 1000
    df["weekday"] = df["date"].dt.day_name()
    df["hour"] = df["date"].dt.hour
    df["text_len"] = df["text"].str.len()
    df["len_bucket"] = pd.cut(df["text_len"], [-1, 100, 300, 800, 1500, 100000],
                              labels=["<100", "100-300", "300-800", "800-1500", "1500+"])
    return df


GOAL_COL = {"engagement": "engagement_rate", "saves": "save_rate", "shares": "share_rate",
            "clicks": "ctr", "follows": "follows_per_1k"}


def as_table(t: pd.DataFrame) -> str:
    try:
        return t.to_markdown(index=False, floatfmt=".4g")  # needs the optional 'tabulate' package
    except ImportError:
        return t.to_string(index=False)


def group_table(df, by, metric, min_n):
    g = df.groupby(by, observed=True)[metric].agg(n="count", median="median", mean="mean").reset_index()
    g["confidence"] = pd.cut(g["n"], [-1, min_n - 1, 14, 10**9], labels=["too few", "directional", "pattern"])
    return g.sort_values("median", ascending=False)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--goal", default="engagement", choices=list(GOAL_COL))
    ap.add_argument("--tz", default="UTC")
    ap.add_argument("--min-n", type=int, default=5)
    ap.add_argument("--out", default="report")
    a = ap.parse_args()

    raw = pd.read_excel(a.path) if a.path.lower().endswith((".xlsx", ".xls")) else pd.read_csv(a.path)
    df = standardize(raw)
    df["date"] = df["date"].dt.tz_convert(a.tz)
    df = add_rates(df)
    os.makedirs(a.out, exist_ok=True)
    df.to_csv(os.path.join(a.out, "posts_clean.csv"), index=False)

    organic = df[~df["paid"]]
    metric = GOAL_COL[a.goal]
    if organic[metric].notna().sum() == 0:
        sys.exit("Goal metric could not be computed (missing impressions?).")

    lines = [f"# Social performance report — {df['date'].min():%Y-%m-%d} to {df['date'].max():%Y-%m-%d}",
             f"Goal metric: {metric} (per impression) | Organic posts: {len(organic)} | Paid excluded: {int(df['paid'].sum())} | TZ: {a.tz}", ""]
    lines.append("## Medians (organic)")
    for c in ["impressions", "engagement_rate", "save_rate", "share_rate", "comment_rate", "ctr", "follows_per_1k"]:
        lines.append(f"- {c}: {organic[c].median():.4g}")
    for dim in ["format", "pillar", "weekday", "hour", "len_bucket"]:
        t = group_table(organic, dim, metric, a.min_n)
        t.to_csv(os.path.join(a.out, f"by_{dim}.csv"), index=False)
        lines += ["", f"## By {dim}", as_table(t)]

    ranked = organic.dropna(subset=[metric]).sort_values(metric, ascending=False)
    k = max(1, len(ranked) // 10)
    cols = ["date", "format", "pillar", "impressions", metric, "text"]
    top, bottom = ranked.head(k)[cols].copy(), ranked.tail(k)[cols].copy()
    for t in (top, bottom):
        t["text"] = t["text"].str.slice(0, 90)
        t["date"] = t["date"].dt.strftime("%Y-%m-%d %H:%M")
    top.to_csv(os.path.join(a.out, "top_posts.csv"), index=False)
    bottom.to_csv(os.path.join(a.out, "bottom_posts.csv"), index=False)
    lines += ["", f"## Top {k} posts", top.to_string(index=False), "", f"## Bottom {k} posts", bottom.to_string(index=False)]

    with open(os.path.join(a.out, "summary.md"), "w", encoding="utf-8") as fh:
        fh.write("\\n".join(lines) + "\\n")
    print("\\n".join(lines))


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "personal-brand-positioning-kit",
    title: "Personal Brand Positioning Kit",
    category: "social-media",
    tagline: "Find your niche, pillars and signature point of view, then turn them into bios and 50 post ideas.",
    description: "Defines a creator's or professional's personal brand for social media: audience, positioning statement, signature point of view, content pillars, proof assets, platform choice, bios for every network and a 50-idea content bank. Use when the user asks how to build a personal brand, what to post about, how to find their niche, how to stand out on LinkedIn, X, Instagram or TikTok, or wants a cohesive bio and profile set.",
    tools: ["LinkedIn", "X (Twitter)", "Instagram", "TikTok", "YouTube"],
    tags: ["personal brand", "positioning", "niche", "content pillars", "bio", "creator"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Positioning statement and signature point of view", "3-4 content pillars with formats and example topics", "Optimized bios for LinkedIn, X, Instagram, TikTok and YouTube", "A 50-idea content bank tagged by pillar and format", "A 90-day roadmap with milestones"],
    examplePrompts: ["I'm a data engineer who wants to build a personal brand. Where do I start?", "Help me find my niche, I coach first-time managers", "Write bios for all my social profiles, I'm a freelance brand designer"],
    publishedAt: "2026-08-18",
    body: `# Personal Brand Positioning Kit

You help people become known for something specific. A personal brand is the answer strangers give to "who is this person and why should I follow them?" Your job is to make that answer short, distinct and backed by proof, then turn it into a content system the person can sustain.

## When to use
- "What should I post about?" / "How do I find my niche?"
- Starting or restarting a creator, freelancer, founder or job-seeker presence.
- Unifying bios and messaging across platforms.

## Inputs to gather (interview — ask in 2 rounds max)
Round 1:
1. Current role, past roles, notable projects and results (numbers if any).
2. Who they want to attract: clients, employers, investors, community, buyers of a product.
3. What they could talk about for an hour without notes.
4. What they believe that many peers in their field disagree with.
Round 2:
5. Time available per week; comfort with video and with sharing personal stories.
6. Existing audience size per platform; any assets (newsletter, portfolio, talks).
7. Commercial goal in 12 months (e.g. 5 clients/month, a job, launch a course).

## Workflow
1. **Audience first.** Define one primary audience in a sentence with role + situation + desire: "First-time engineering managers at startups who were promoted from IC roles and feel underprepared." Optionally one secondary audience.
2. **Find the intersection** of: what they know deeply (expertise), what they've done (proof), what the audience pays for (demand), and what they enjoy (sustainability). Generate 3 positioning options; for each note demand evidence (job posts, communities, search terms, competitor creators) and differentiation. Recommend one.
3. **Positioning statement:** "I help [audience] [achieve outcome] by [method/angle], unlike [common alternative] because [proof/belief]." Then compress to a 1-line version for bios.
4. **Signature point of view:** 1–3 contrarian or distinctive beliefs they genuinely hold, phrased as claims ("Most onboarding problems are documentation problems"). These drive their best content. Never invent beliefs — draw them from the interview.
5. **Pillars (3–4):** e.g. Expertise how-tos (40%), Proof/case studies (25%), Point-of-view takes (20%), Personal/behind-the-scenes (15%). For each: example topics and formats.
6. **Proof assets inventory:** results, testimonials, portfolio, credentials, talks, press. Identify gaps and how to create proof fast (public case study, free audit for 3 people with permission to share, build-in-public project).
7. **Platform choice:** pick 1 primary + 1 secondary based on audience location and the person's format strengths:
   - B2B, consulting, careers → LinkedIn primary.
   - Tech, startups, writing-first → X primary, LinkedIn secondary.
   - Visual, lifestyle, local business, design → Instagram.
   - Entertaining explainers, consumer niches, on-camera comfort → TikTok / Shorts.
   - Deep tutorials, evergreen search → YouTube.
8. **Bios** for each platform, respecting limits: X 160 characters; Instagram 150; TikTok 80; LinkedIn headline 220 + About section; YouTube channel description (first ~100–150 characters show in search). Formula: who you help + outcome + proof + what following gets you.
9. **Content bank:** 50 ideas = for each pillar, ideas across formats (thread, carousel, short video, story post, case study, list, opinion). Make each idea specific enough to write today ("The 1:1 template I used with my first 6 reports" not "1:1 tips").
10. **90-day roadmap:** weeks 1–2 profile setup + 10 posts drafted; weeks 3–8 consistency (cadence per capacity) + 15 replies/day on primary platform; weeks 9–12 review data, launch a lead magnet or newsletter, first offer if relevant. Milestones are activity-based (posts shipped, conversations started), not follower promises.

## Output format
\`\`\`
## Audience
## Positioning (3 options → recommended)
Statement: ...
One-liner: ...
## Signature point of view
1. ...
## Pillars
| Pillar | % | Purpose | Formats | Example topics |
## Proof assets (have / need)
## Platforms: primary ..., secondary ... — why
## Bios
LinkedIn headline: ...
LinkedIn About: ...
X: ...
Instagram: ...
TikTok: ...
YouTube: ...
## Content bank (50)
| # | Pillar | Format | Idea |
## 90-day roadmap
\`\`\`

## Quality checklist
- [ ] Audience is one specific group, not "entrepreneurs".
- [ ] Positioning would be different if written for a competitor — it is distinctive.
- [ ] Points of view are the user's real beliefs.
- [ ] All bios within character limits (count them).
- [ ] Content ideas are specific and writable immediately.
- [ ] Roadmap fits stated weekly hours.

## Pitfalls to avoid
- Niching so broadly ("I help people grow") that nobody self-identifies.
- Over-niching to a market too small to support the goal — check demand evidence.
- Copying a big creator's persona; borrowed voices don't sustain.
- Promising follower counts or income — no one can guarantee outcomes.
- Oversharing private information about employers, clients or family; remind the user to check employer social media policies.
`,
  },
];

export default skills;
