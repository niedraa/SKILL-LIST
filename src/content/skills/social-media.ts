import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "x-thread-growth-engine",
    trending: true,
    title: "X Thread & Growth Engine",
    category: "social-media",
    tagline: "Write X threads that get read to the last post, plus a weekly system to grow a real audience.",
    description: "Writes high-retention X (Twitter) threads and single posts, and designs a repeatable weekly growth system: positioning, content pillars, reply strategy, posting cadence and a metrics review loop. Use when the user asks to write a thread, turn an idea or article into an X thread, grow on X/Twitter, improve hooks, plan a posting schedule, or audit why their tweets get no engagement.",
    tools: ["X (Twitter)","Typefully","Hypefury","X Analytics"],
    tags: ["x","twitter","threads","copywriting","audience growth","hooks"],
    level: "beginner",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: ["3 scored hook variants and a complete thread ready to paste into Typefully","Standalone single-post versions of the strongest thread ideas","Weekly growth plan: pillars, cadence, reply targets and time blocks","Engagement audit of past posts with a prioritized fix list"],
    examplePrompts: ["Turn this blog post about cold email into an X thread","I have 400 followers on X and nothing works. Build me a 30-day growth system.","Give me 10 thread ideas for a solo SaaS founder building in public"],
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
   **Score each hook 1–3 on four tests** and recommend the highest total (ties → the more specific one): *Stranger test* (would someone who has never heard of the author care?), *Specificity* (number, named tool, timeframe), *Tension* (a gap, cost or surprise), *Payoff fit* (the body delivers exactly this). Any hook scoring 1 on Payoff fit is rejected regardless of total.
   **Thread or long post?** If the user has Premium and the idea is one continuous argument (essay, story with no list structure), offer a single long post with the hook as line 1 and a hard line break after it — only the opening lines show before "Show more", so line 1 still does the work. Lists, step-by-steps and breakdowns stay threads: each post is a separate shareable unit.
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

## Example
Input: "Turn my notes into a thread — I'm a solo SaaS founder (2.1k followers, no Premium). Notes: raised prices from $19 to $49 in May, churn went from 4.1% to 3.2%, lost 11 customers in the first week, added annual plan, support tickets dropped."

Output (beginning):
\`\`\`
## Hooks (pick one)
A) I raised my SaaS price from $19 to $49. Churn went DOWN. Here's what happened in the 90 days after:   [Stranger 3, Specific 3, Tension 3, Payoff 3 = 12]
B) Most founders undercharge. I did too — until May.   [2, 1, 2, 3 = 8]
C) 5 things nobody tells you about raising prices:   [2, 1, 2, 2 = 7]
Recommended: A — real numbers, a counter-intuitive result, and the body pays it off.

## Thread (8 posts)
1/ I raised my SaaS price from $19 to $49.
Churn went down, not up.
Here's exactly what happened in the 90 days after:
2/ Week 1 was rough.
11 customers cancelled. I refreshed Stripe more than I'd like to admit.
But look at who left: …
\`\`\`
Format chosen: Story (setback → turning point → result → lesson). Re-hook at post 4 ("The annual plan was the part I almost skipped."). Every number above comes from the user's notes.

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
      {
        path: "templates/thread-templates.md",
        content: `# Thread templates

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
`,
      },
    ],
  },
  {
    slug: "linkedin-post-carousel-studio",
    trending: true,
    title: "LinkedIn Post & Carousel Studio",
    category: "social-media",
    tagline: "Thought-leadership posts and swipeable PDF carousels that B2B buyers actually stop to read.",
    description: "Writes LinkedIn text posts and document carousels (slide-by-slide copy plus design specs for a 1080x1350 PDF) for founders, consultants and B2B teams. Covers hook lines above the see-more fold, formatting, comment strategy and profile optimization. Use when the user asks for a LinkedIn post, carousel, document post, B2B thought leadership, a personal brand on LinkedIn, or to rewrite a post that got low reach.",
    tools: ["LinkedIn","Canva","Figma","Taplio"],
    tags: ["linkedin","carousel","b2b","thought leadership","personal brand","copywriting"],
    level: "beginner",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: ["Ready-to-publish LinkedIn post with 3 alternative opening lines and a format decision (text, carousel, image, article)","8-12 slide carousel script with headline, body and visual direction per slide","Design spec sheet for building the carousel in Canva or Figma","First-comment and engagement plan for the first hour"],
    examplePrompts: ["Write a LinkedIn post about what I learned from losing our biggest client","Make a 10-slide LinkedIn carousel on how to run a pricing experiment","Rewrite my profile headline and About section for a fractional CMO"],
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

### Choose the format first
- **Text post** — one opinion, story or lesson that fits in ~1,500 characters. Default.
- **Carousel** — 5+ parallel items (steps, mistakes, examples) or anything visual (frameworks, before/after, charts). If the idea has a list of ≥5 and each item needs an example, it's a carousel.
- **Image + text** — one strong artifact (a screenshot of a result, a chart, a whiteboard photo) that proves the post's claim.
- **Article/newsletter** — anything needing more than ~3,000 characters or sources and links throughout.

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
   **Specificity pass:** replace every abstraction with the user's concrete detail — "a big client" → "our largest account (31% of revenue)", "recently" → "in March", "a tool" → "Clay". If the user hasn't given the detail, ask for it rather than inventing it.
   **"So what?" test:** after each paragraph, ask what the reader can now do or believe. Paragraphs that only set up the next one get merged or cut.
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

## Example
Input: "Post about losing our biggest client. Agency, 14 people. They left because we missed two deadlines while I was busy selling. We now have a delivery lead and weekly client health scores."

Opening options:
1) We lost our biggest client in March. It was my fault, and the reason wasn't the work.
2) 31% of our revenue walked out the door in one email. Here's what I changed the next morning.
3) The most expensive mistake I've made as an agency founder: being the best salesperson in the company.

Post (recommended opening: #1):
\`\`\`
We lost our biggest client in March. It was my fault, and the reason wasn't the work.

We missed two deadlines in six weeks.
Not because the team was slow — because every decision waited for me, and I was out selling.

What I changed:
→ A delivery lead who owns timelines (and can say no to me)
→ A weekly 0–10 health score per client, red at 6
→ I stopped being the escalation path

[Result since then — ask the user; never invent it.]

Founders: what was the first role you hired to get yourself out of the way?
\`\`\`
(Uses only facts the user gave. Option 2's "31%" and the result line are placeholders until the user supplies real figures.)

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
      {
        path: "templates/carousel-brief.md",
        content: `# Carousel design brief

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
`,
      },
    ],
  },
  {
    slug: "tiktok-reels-script-writer",
    trending: true,
    title: "TikTok & Reels Script Writer",
    category: "social-media",
    tagline: "Shot-by-shot short-form video scripts with hooks, on-screen text and retention beats.",
    description: "Writes production-ready scripts for TikTok, Instagram Reels and YouTube Shorts: a 3-second visual and verbal hook, beat-by-beat timing, on-screen text, B-roll and shot list, captions and a posting checklist. Use when the user asks for a TikTok script, Reels idea, short-form video, UGC ad script, faceless video concept, or wants to batch-film a week of short videos.",
    tools: ["TikTok","Instagram Reels","YouTube Shorts","CapCut","Python"],
    tags: ["tiktok","reels","short-form video","scripts","ugc","hooks"],
    level: "beginner",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: ["Timed script table: seconds, voiceover, on-screen text, shot","Three hook variants (visual + spoken + text overlay) per video","Shot list and batch-filming plan grouped by location and outfit","Caption, cover text and posting checklist for each platform","Re-timed script with retention issues flagged (hook length, held shots, overlay length, total vs target)"],
    examplePrompts: ["Write 5 TikTok scripts for my coffee subscription brand","Script a 30-second UGC-style Reel for a habit tracker app","I want to start a faceless TikTok about personal finance. Give me a week of scripts."],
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
   - **Spoken hook:** lands within 3 seconds (≈ 8 words at a natural 2.5 words/s), starts mid-action. "This $9 tool replaced my morning routine."
   - **Text hook:** on-screen, max ~7 words, placed in the upper-middle safe zone, different from the spoken line so they reinforce each other.
   Write 3 hook combinations per script.
3. **Beat the script in seconds.** Change something every 2–4 seconds: angle, zoom, B-roll, text, location. Mark these as cuts. Time beats from word count, not guesswork: seconds = spoken words ÷ 2.5 (measure the creator if possible: words in a 30-s take ÷ 30). In Claude Code, run \`python scripts/script_timer.py script.md --target 30\` on the finished table — it re-times every beat, flags hooks longer than 3 s, shots held longer than 4 s, overlays over 7 words in the hook, missing shot notes, and a total more than 15% off target (exit code 1 if anything is flagged).
   **Hook-to-payoff distance:** the first piece of the promised payoff must appear by second 5–8. If the script needs setup, move the result to frame 0 (flash-forward) and then rewind.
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
After all videos: a **batch filming plan** table (location, outfit, videos/shots to film). Use \`templates/script-sheet.md\` when the user wants a printable shoot sheet, and \`scripts/script_timer.py\` to re-time a table the user edited.

## Quality checklist
- [ ] \`script_timer.py\` (or a manual words ÷ 2.5 count) shows no flagged beat.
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
      {
        path: "templates/script-sheet.md",
        content: `# Short-form shoot sheet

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
`,
      },
      {
        path: "scripts/script_timer.py",
        content: `#!/usr/bin/env python3
"""Re-time a short-form script table from its word count and flag retention problems.

Reads the Markdown table this skill outputs (| Time | Voiceover | On-screen text | Shot |)
or a CSV with columns voiceover,on_screen,shot. Recomputes each beat's duration from the
spoken words, then checks the rules the skill enforces:
  - hook beat (first row) spoken within 3 s (about 8 words at 2.5 words/s)
  - no beat longer than --max-beat seconds without a new shot (default 4 s)
  - on-screen text <= 7 words in the hook, <= 12 words elsewhere
  - total length within +/-15% of --target seconds
  - no greeting / channel intro in the first beat

Usage:
  python script_timer.py script.md --target 30
  python script_timer.py script.csv --wps 2.8 --target 25 --out retimed.md
Standard library only. Words-per-second default 2.5 (natural conversational pace; fast
TikTok delivery is closer to 3). Measure the creator: words in a 30 s take / 30.
"""
import argparse
import csv
import re
import sys

GREETINGS = re.compile(r"\\b(hey (guys|everyone|y'?all)|welcome back|in this video|hi,? i'?m|what'?s up)\\b", re.I)


def words(text: str) -> int:
    return len(re.findall(r"[\\w'$%€£.-]+", text or ""))


def read_rows(path: str) -> list:
    if path.lower().endswith(".csv"):
        with open(path, newline="", encoding="utf-8") as fh:
            return [{"vo": r.get("voiceover", ""), "text": r.get("on_screen", ""), "shot": r.get("shot", "")}
                    for r in csv.DictReader(fh)]
    rows = []
    for line in open(path, encoding="utf-8"):
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 4 or set("".join(cells)) <= set("-: ") or cells[0].lower() == "time":
            continue
        rows.append({"vo": cells[1].strip('"'), "text": cells[2].strip('"'), "shot": cells[3]})
    return rows


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("script")
    ap.add_argument("--wps", type=float, default=2.5, help="spoken words per second")
    ap.add_argument("--target", type=float, default=0, help="target length in seconds")
    ap.add_argument("--max-beat", type=float, default=4.0)
    ap.add_argument("--min-beat", type=float, default=1.0, help="silent/visual beats get this length")
    ap.add_argument("--out", default="")
    a = ap.parse_args()
    rows = read_rows(a.script)
    if not rows:
        sys.exit("No script rows found (expected a | Time | VO | Text | Shot | table or CSV)")

    t, out, issues = 0.0, [], []
    for i, r in enumerate(rows):
        n = words(r["vo"])
        dur = max(a.min_beat, n / a.wps)
        start, t = t, t + dur
        tw = words(r["text"])
        label = f"beat {i + 1} ({start:.1f}-{t:.1f}s)"
        if i == 0:
            if dur > 3.0:
                issues.append(f"{label}: hook takes {dur:.1f}s ({n} words) - cut to <= {int(3 * a.wps)} words so it lands within 3 s")
            if tw > 7:
                issues.append(f"{label}: hook text overlay has {tw} words - max 7")
            if GREETINGS.search(r["vo"]):
                issues.append(f"{label}: greeting/intro in the hook - start mid-action")
        elif tw > 12:
            issues.append(f"{label}: {tw} words of on-screen text - viewers cannot read it while listening")
        if dur > a.max_beat:
            issues.append(f"{label}: {dur:.1f}s on one shot - split it or add a cut/zoom/B-roll every {a.max_beat:.0f}s")
        if not r["shot"].strip():
            issues.append(f"{label}: no shot described")
        out.append((f"{start:.1f}-{t:.1f}s", r["vo"], r["text"], r["shot"], n))

    if a.target:
        dev = (t - a.target) / a.target
        if abs(dev) > 0.15:
            verb = "cut" if dev > 0 else "add"
            issues.append(f"total {t:.1f}s vs target {a.target:.0f}s ({dev:+.0%}) - {verb} ~{abs(t - a.target) * a.wps:.0f} words")

    md = ["| Time | Voiceover | On-screen text | Shot | Words |", "|---|---|---|---|---|"]
    md += [f"| {tm} | {vo} | {tx} | {sh} | {n} |" for tm, vo, tx, sh, n in out]
    md += ["", f"**Total: {t:.1f} s at {a.wps} words/s, {sum(o[4] for o in out)} spoken words, {len(out)} beats.**", ""]
    md += ["## Issues"] + ([f"- {x}" for x in issues] or ["- none"])
    text = "\\n".join(md) + "\\n"
    if a.out:
        open(a.out, "w", encoding="utf-8").write(text)
    print(text)
    sys.exit(1 if issues else 0)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "youtube-shorts-hook-lab",
    title: "YouTube Shorts Hook Lab",
    category: "social-media",
    tagline: "Generate, score and A/B-plan the first 3 seconds of your Shorts so viewers stop swiping.",
    description: "Generates and scores hooks for YouTube Shorts (and other vertical video) using 12 proven hook patterns, a 5-criterion scoring rubric, and retention-graph diagnosis. Also writes titles, and plans hook tests across uploads. Use when the user asks for Shorts hooks, better openings, why viewers swipe away, how to improve viewed-vs-swiped-away, or wants hook ideas for a video topic.",
    tools: ["YouTube Shorts","YouTube Studio","CapCut","Python"],
    tags: ["youtube shorts","hooks","retention","short-form video","titles"],
    level: "intermediate",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: ["15+ hooks across 12 patterns for one topic, each scored on a 25-point rubric","Top 3 hooks fully storyboarded (visual, spoken, text) for the first 3 seconds","Retention-curve diagnosis with specific edits for existing Shorts","A hook-testing log plus a summary script that ranks patterns by median viewed % with sample-size labels"],
    examplePrompts: ["Give me hooks for a Short about the 3 worst budgeting mistakes","My Shorts get 60% swiped away. Here are my last 5 scripts, what's wrong?","Score these 6 hooks and tell me which to film"],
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
2. **Generate** at least 15 hooks across at least 8 patterns. Spoken lines said within 3 s (≈ 8–10 words); on-screen text ≤ 7 words and different from the spoken line (they should add up, not echo).
   **Frame-0 rule:** write the visual of the very first frame for every hook before writing the words — if the first frame alone (muted, no text read yet) doesn't signal the topic, the hook scores ≤ 2 on Visual strength.
   **Specificity ladder:** for the top candidates, climb one rung — category → named thing → number → named thing + number ("budget tips" → "the 50/30/20 rule" → "3 budget mistakes" → "the $5 rule that fixed my budget"). Stop at the rung the video can honestly pay off.
3. **Score** every hook in a table. Show your reasoning for the top 5 in one line each.
4. **Storyboard the top 3** frame by frame for 0–3 s:
   - Frame 0 (first frame): what the viewer sees before anything is said — this matters because the Short starts playing in the feed immediately.
   - 0–1 s: motion and the first words.
   - 1–3 s: text overlay, and the first cut.
5. **Align the title** (shown in some surfaces) with the hook but not identical; include the search keyword.
6. **Plan the test.** YouTube doesn't allow A/B testing hooks on a single Short, so test across uploads: keep topic type and length similar and vary only the hook pattern. Log in \`templates/hook-test-log.csv\` (fill viewed %, average % viewed, 7-day views and subs from YouTube Studio a week after upload). In Claude Code run \`python scripts/hook_test_summary.py templates/hook-test-log.csv\` — it reports per-pattern medians, subs per 1k views, lift over the channel median, a per-topic breakdown, and labels any pattern with fewer than 5 uploads "too few". Decide after at least 5 uploads per pattern and a ≥ 15% lift; compare viewed-vs-swiped and average percentage viewed, not views alone (views depend on many factors).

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

## Example
Input: "Short about the 3 worst budgeting mistakes, talking head, finance channel, payoff = mistake #3 is paying subscriptions you forgot about."

\`\`\`
Payoff: forgotten subscriptions cost more than people think — check your bank app's recurring payments.

| # | Pattern | Spoken hook | Text overlay | C | Cu | S | V | P | Total |
|---|---------|-------------|--------------|---|----|---|---|---|-------|
| 1 | Negative/warning | "Stop budgeting until you check this one screen." | "Mistake #3 is sneaky" | 4 | 5 | 3 | 4 | 5 | 21 |
| 2 | Specific number | "3 budget mistakes keeping you broke." | "#3 costs the most" | 5 | 4 | 4 | 2 | 5 | 20 |
| 3 | Callout | "If you have Netflix, watch this." | "check your bank app" | 4 | 4 | 4 | 3 | 3 | 18 |
...
Top storyboard #1 — Frame 0: phone screen showing a list of recurring payments, finger hovering | 0-1s: "Stop budgeting—" over a fast zoom | 1-3s: "—until you check this one screen." + overlay
\`\`\`
Hook #3 loses on Payoff integrity: the video is not about Netflix specifically.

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
      {
        path: "templates/hook-test-log.csv",
        content: `upload_date,video_title,topic_type,length_s,hook_pattern,spoken_hook,text_overlay,viewed_pct,swiped_away_pct,avg_pct_viewed,views_7d,subs_gained_7d,notes
2026-01-05,Example: 3 budget mistakes,finance-list,32,specific number,"3 budget mistakes keeping you broke","Mistake #3 is sneaky",,,,,,
`,
      },
      {
        path: "scripts/hook_test_summary.py",
        content: `#!/usr/bin/env python3
"""Summarize templates/hook-test-log.csv: which hook patterns win on THIS channel.

Usage:
  python hook_test_summary.py hook-test-log.csv
  python hook_test_summary.py hook-test-log.csv --metric avg_pct_viewed --min-n 5

For each hook_pattern: number of uploads, median viewed %, median average-percentage-viewed,
median subs gained per 1k views, and the lift of the pattern's median over the channel median.
Patterns with fewer than --min-n uploads are labelled "too few" and never declared winners.
Within a topic_type the comparison is fairer, so a per-topic table is printed too.
Medians, not means: one breakout Short should not crown a pattern. Standard library only.
"""
import argparse
import csv
import statistics as st
import sys
from collections import defaultdict


def num(v):
    try:
        return float(str(v).replace("%", "").replace(",", "").strip())
    except ValueError:
        return None


def summarize(rows, key, metric, min_n):
    groups = defaultdict(list)
    for r in rows:
        groups[r[key]].append(r)
    overall = st.median([r[metric] for r in rows])
    table = []
    for g, rs in groups.items():
        vals = [r[metric] for r in rs]
        subs = [r["subs_per_1k"] for r in rs if r["subs_per_1k"] is not None]
        med = st.median(vals)
        n = len(rs)
        conf = "too few" if n < min_n else ("directional" if n < 10 else "pattern")
        table.append((g, n, med, st.median(subs) if subs else None, med / overall if overall else None, conf))
    return sorted(table, key=lambda x: -x[2]), overall


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("log")
    ap.add_argument("--metric", default="viewed_pct", choices=["viewed_pct", "avg_pct_viewed", "views_7d"])
    ap.add_argument("--min-n", type=int, default=5)
    a = ap.parse_args()
    rows = []
    with open(a.log, newline="", encoding="utf-8") as fh:
        for r in csv.DictReader(fh):
            m = num(r.get(a.metric, ""))
            if m is None:
                continue  # not measured yet
            views, subs = num(r.get("views_7d", "")), num(r.get("subs_gained_7d", ""))
            rows.append({**r, a.metric: m, "subs_per_1k": subs / views * 1000 if views and subs is not None else None})
    if len(rows) < 2:
        sys.exit("Need at least 2 uploads with the metric filled in")
    table, overall = summarize(rows, "hook_pattern", a.metric, a.min_n)
    print(f"{len(rows)} uploads with {a.metric}; channel median {overall:.4g}\\n")
    print(f"| Hook pattern | n | median {a.metric} | subs/1k views | lift | confidence |\\n|---|---|---|---|---|---|")
    for g, n, med, subs, lift, conf in table:
        print(f"| {g} | {n} | {med:.4g} | {'' if subs is None else f'{subs:.2f}'} | "
              f"{'' if lift is None else f'{lift:.2f}x'} | {conf} |")
    by_topic = defaultdict(list)
    for r in rows:
        by_topic[r.get("topic_type", "")].append(r)
    for topic, rs in by_topic.items():
        if len({r["hook_pattern"] for r in rs}) < 2:
            continue
        t, o = summarize(rs, "hook_pattern", a.metric, a.min_n)
        print(f"\\n### topic_type = {topic or '(blank)'} (median {o:.4g})")
        for g, n, med, _, lift, conf in t:
            print(f"- {g}: n={n}, median {med:.4g} ({lift:.2f}x) {conf}")
    winners = [g for g, n, med, _, lift, conf in table if conf != "too few" and lift and lift >= 1.15]
    print("\\nNext test:", f"keep {winners[0]} as control and test one new pattern against it" if winners
          else f"no pattern has >= {a.min_n} uploads and a >= 15% lift yet - keep rotating patterns")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "social-content-calendar-planner",
    title: "Social Content Calendar Planner",
    category: "social-media",
    tagline: "A 30-90 day multi-platform content calendar built from pillars, with a CSV you can import anywhere.",
    description: "Builds a multi-platform social media content calendar from business goals: content pillars, platform mix, cadence, themed weeks, campaign moments and a production workflow. Ships a Python script that generates a ready-to-import CSV calendar (Notion, Airtable, Google Sheets, Buffer). Use when the user asks for a content calendar, posting schedule, editorial plan, monthly social plan, or what to post this quarter.",
    tools: ["Notion","Airtable","Google Sheets","Buffer","Python"],
    tags: ["content calendar","social media strategy","editorial planning","content pillars","scheduling"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: ["Content pillar map with ratios tied to business goals","Platform-by-platform cadence and format plan","30-90 day calendar CSV (date, time, platform, pillar, format, topic, hook, CTA, status) plus a Markdown week view","Production workflow with deadlines and owners","Launch ramp with teaser, launch-day and proof slots generated around each key date"],
    examplePrompts: ["Plan a 3-month content calendar for my yoga studio on Instagram, TikTok and Facebook","Generate a 30-day LinkedIn and X calendar for a B2B cybersecurity startup as a CSV","We launch a product on March 10. Build the social plan around it."],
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
6. **Generate the calendar.** If running in Claude Code, write a \`config.json\` and run \`python scripts/build_calendar.py config.json calendar.csv --md calendar.md\`. Otherwise output the table directly. Then fill the \`topic\` column with specific topics (not "tip post") — specific topics are the difference between a plan and a template.
7. **Production workflow.** Batch by format: one day for writing, one for filming, one for design. Assign status flow: Idea → Drafted → Designed/Filmed → Scheduled → Published → Reviewed. Deadlines: content finished at least 3 working days before publish date.
8. **Review loop.** Monthly: top 5 posts by the goal metric (saves for educate, clicks for convert, comments for connect); move 10–20% of next month's slots toward winning pillars/formats.

## Output format
1. Pillar table (pillar, purpose, ratio, formats, example topics).
2. Cadence table per platform with weekly hours estimate.
3. Calendar (CSV or table): \`date, weekday, time, platform, pillar, format, series, topic, hook, cta, source, status, owner, notes\`.
4. Campaign ramp plan for each key date.
5. Weekly production rhythm.

## Using the script
\`scripts/build_calendar.py\` (standard library only) reads a JSON config — start from \`templates/config.example.json\`:
\`\`\`json
{
  "start_date": "2026-03-02", "days": 28,
  "platforms": {
    "linkedin": {"weekdays": [1, 2, 3], "formats": ["text", "carousel", "text"], "time": "08:30"},
    "tiktok": {"weekdays": [0, 1, 3, 5], "formats": ["talking head", "screen recording"], "time": "19:00"}
  },
  "pillars": {"educate": 40, "prove": 25, "connect": 20, "convert": 15},
  "series": {"0": {"name": "Myth Monday", "platforms": ["tiktok"]}, "4": "Friday wins"},
  "key_dates": {"2026-03-18": "Product launch"}, "lead_up_days": 2,
  "skip_dates": ["2026-03-27"], "repurpose_from": "tiktok"
}
\`\`\`
Run \`python scripts/build_calendar.py config.json calendar.csv --md calendar.md\`. Behaviour:
- Weekdays 0 = Monday … 6 = Sunday; formats rotate per platform (repeat a format in the list to weight it); \`time\` fills the time column — use the user's own analytics for times, not generic "best time" lists.
- Pillars are balanced **per platform** with largest-remainder allocation and interleaved, so no platform ends up with all the convert posts.
- Each key date becomes a \`convert\` slot on every platform posting that day; the \`lead_up_days\` slots before it become \`prove\` teasers.
- \`skip_dates\` removes holidays/blackouts; a series can be limited to some platforms; \`repurpose_from\` marks the other platforms' rows with a "repurpose latest … post" source hint.
- Output columns: \`date, weekday, time, platform, pillar, format, series, topic, hook, cta, source, status, owner, notes\` (UTF-8 CSV for Notion, Airtable, Google Sheets, or a scheduler's bulk import after column mapping) plus an optional Markdown week-by-week view. The script prints posts/week and the pillar mix per platform — paste it into the capacity check.
Then fill \`topic\`, \`hook\` and \`cta\` for every row yourself.

## Example
Input: "Yoga studio, owner + 1 part-timer, ~6 h/week for social, Instagram + TikTok, goal: fill the new 7 am class launching April 7."
Capacity math: Instagram 3 Reels × 1.5 h + 2 carousels × 1 h = 6.5 h; TikTok reuses the Reels (+15 min each to re-edit/caption) = 0.75 h → 7.25 h vs 6 h available, 21% over → cut to 2 Reels + 2 carousels (5.75 h). Pillars for the month: educate 35 / prove 25 / connect 20 / convert 20 (launch month). Ramp: April 2–6 teasers (instructor intro, "what a 7 am class feels like"), April 7 launch on both platforms, April 8–14 proof (first-class clips, member quotes with permission).
Calendar rows then read like: \`2026-04-03, Friday, 18:00, instagram, prove, reel, , "Meet Léa: why she teaches at 7 am", "3 things I tell first-timers", "Book the first class — link in bio", …\`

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
      {
        path: "scripts/build_calendar.py",
        content: `#!/usr/bin/env python3
"""Generate a social media content calendar (CSV + optional Markdown week view) from a JSON config.

Usage:
  python build_calendar.py config.json calendar.csv
  python build_calendar.py config.json calendar.csv --md calendar.md

Standard library only (Python 3.9+). Config keys (see templates/config.example.json):
  start_date    "YYYY-MM-DD"
  days          number of days to plan (default 30)
  platforms     {name: {"weekdays": [0..6], "formats": [...], "time": "HH:MM"}}  (0 = Monday)
  pillars       {pillar: weight}  - balanced PER PLATFORM with largest-remainder allocation
  series        {"weekday": "Series name"} or {"weekday": {"name": ..., "platforms": [...]}}
  key_dates     {"YYYY-MM-DD": "Launch"} - that day becomes "convert"; the \`lead_up_days\`
                slots before it on each platform become teaser posts ("prove")
  lead_up_days  default 2
  skip_dates    ["YYYY-MM-DD", ...] - holidays / blackout days, nothing scheduled
  repurpose_from  platform whose posts seed the others (adds a "source" column hint)
"""
import argparse
import csv
import json
import sys
from collections import Counter, defaultdict
from datetime import date, timedelta

WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
FIELDS = ["date", "weekday", "time", "platform", "pillar", "format", "series", "topic", "hook",
          "cta", "source", "status", "owner", "notes"]


def allocate(pillars: dict, total: int) -> list:
    """Largest-remainder allocation of \`total\` slots across pillar weights, returned as an
    interleaved sequence (each step picks the pillar furthest behind its target share)."""
    if total == 0:
        return []
    weight_sum = sum(pillars.values()) or 1
    raw = {k: v * total / weight_sum for k, v in pillars.items()}
    counts = {k: int(v) for k, v in raw.items()}
    for k in sorted(raw, key=lambda k: raw[k] - counts[k], reverse=True)[: total - sum(counts.values())]:
        counts[k] += 1
    seq, used = [], {k: 0 for k in counts}
    for i in range(total):
        k = max(counts, key=lambda p: (counts[p] * (i + 1) / total - used[p]) if used[p] < counts[p] else -1e9)
        seq.append(k)
        used[k] += 1
    return seq


def series_for(series_cfg: dict, weekday: int, platform: str) -> str:
    v = series_cfg.get(weekday)
    if isinstance(v, dict):
        return v.get("name", "") if platform in v.get("platforms", [platform]) else ""
    return v or ""


def build(cfg: dict) -> list:
    start = date.fromisoformat(cfg["start_date"])
    days = int(cfg.get("days", 30))
    platforms = cfg["platforms"]
    pillars = cfg.get("pillars", {"educate": 40, "prove": 25, "connect": 20, "convert": 15})
    series = {int(k): v for k, v in cfg.get("series", {}).items()}
    key_dates = {date.fromisoformat(k): v for k, v in cfg.get("key_dates", {}).items()}
    lead = int(cfg.get("lead_up_days", 2))
    skip = {date.fromisoformat(d) for d in cfg.get("skip_dates", [])}
    source_platform = cfg.get("repurpose_from", "")
    if source_platform and source_platform not in platforms:
        sys.exit(f"repurpose_from '{source_platform}' is not one of the platforms")

    per_platform = defaultdict(list)
    for name, spec in platforms.items():
        formats = spec.get("formats", ["post"])
        wd = spec.get("weekdays", list(range(7)))
        i = 0
        for offset in range(days):
            d = start + timedelta(days=offset)
            if d.weekday() in wd and d not in skip:
                per_platform[name].append({"date": d, "platform": name, "format": formats[i % len(formats)],
                                           "time": spec.get("time", "")})
                i += 1

    rows = []
    for name, slots in per_platform.items():
        seq = allocate(pillars, len(slots))  # balance pillars inside each platform
        for slot, pillar in zip(slots, seq):
            slot["pillar"], slot["notes"] = pillar, ""
        for kd, label in key_dates.items():
            if kd in skip:
                print(f"warning: key date {kd} is in skip_dates", file=sys.stderr)
            same_day = [s for s in slots if s["date"] == kd]
            for s in same_day:
                s["pillar"], s["notes"] = "convert", f"{label} (day of)"
            before = [s for s in slots if kd - timedelta(days=14) <= s["date"] < kd][-lead:] if lead else []
            for s in before:
                s["pillar"], s["notes"] = "prove", f"Teaser for {label} ({(kd - s['date']).days} d before)"
        for s in slots:
            rows.append({
                "date": s["date"].isoformat(), "weekday": WEEKDAYS[s["date"].weekday()], "time": s["time"],
                "platform": name, "pillar": s["pillar"], "format": s["format"],
                "series": series_for(series, s["date"].weekday(), name), "topic": "", "hook": "", "cta": "",
                "source": "" if not source_platform or name == source_platform else f"repurpose latest {source_platform} post",
                "status": "Idea", "owner": "", "notes": s["notes"],
            })
    rows.sort(key=lambda r: (r["date"], r["time"], r["platform"]))
    return rows


def write_md(rows: list, path: str) -> None:
    weeks = defaultdict(list)
    for r in rows:
        d = date.fromisoformat(r["date"])
        weeks[d - timedelta(days=d.weekday())].append(r)
    out = ["# Content calendar", ""]
    for monday, items in sorted(weeks.items()):
        out += [f"## Week of {monday.isoformat()}", "", "| Day | Time | Platform | Pillar | Format | Series | Notes |",
                "|---|---|---|---|---|---|---|"]
        out += [f"| {r['weekday'][:3]} {r['date'][5:]} | {r['time']} | {r['platform']} | {r['pillar']} | "
                f"{r['format']} | {r['series']} | {r['notes']} |" for r in items]
        out.append("")
    with open(path, "w", encoding="utf-8") as fh:
        fh.write("\\n".join(out))


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("config")
    ap.add_argument("out_csv")
    ap.add_argument("--md", default="", help="also write a Markdown week-by-week view")
    a = ap.parse_args()
    with open(a.config, encoding="utf-8") as fh:
        cfg = json.load(fh)
    rows = build(cfg)
    if not rows:
        sys.exit("No slots generated - check weekdays, days and skip_dates")
    with open(a.out_csv, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)
    if a.md:
        write_md(rows, a.md)
    print(f"Wrote {len(rows)} slots to {a.out_csv}" + (f" and {a.md}" if a.md else ""))
    by_platform = defaultdict(Counter)
    for r in rows:
        by_platform[r["platform"]][r["pillar"]] += 1
    for p, c in by_platform.items():
        n = sum(c.values())
        mix = ", ".join(f"{k} {v} ({v / n:.0%})" for k, v in c.most_common())
        print(f"  {p:<10} {n:>3} posts (~{n / (int(cfg.get('days', 30)) / 7):.1f}/week)  {mix}")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/config.example.json",
        content: `{
  "start_date": "2026-03-02",
  "days": 28,
  "platforms": {
    "linkedin": {"weekdays": [1, 2, 3], "formats": ["text", "carousel", "text"], "time": "08:30"},
    "instagram": {"weekdays": [0, 2, 4], "formats": ["reel", "carousel", "reel", "single image"], "time": "18:00"},
    "tiktok": {"weekdays": [0, 1, 3, 5], "formats": ["talking head", "screen recording"], "time": "19:00"}
  },
  "pillars": {"educate": 40, "prove": 25, "connect": 20, "convert": 15},
  "series": {"0": {"name": "Myth Monday", "platforms": ["instagram", "tiktok"]}, "4": "Friday wins"},
  "key_dates": {"2026-03-18": "Product launch"},
  "lead_up_days": 2,
  "skip_dates": ["2026-03-27"],
  "repurpose_from": "tiktok"
}
`,
      },
    ],
  },
  {
    slug: "community-reply-manager",
    title: "Community Reply Manager",
    category: "social-media",
    tagline: "On-brand replies to comments, DMs and reviews, with triage rules and crisis escalation built in.",
    description: "Triages and drafts replies to social media comments, DMs, mentions and public reviews: classifies each message (question, praise, complaint, bug, lead, troll, crisis), applies an escalation matrix, and writes on-brand responses with tone variants. Builds a saved-replies library and a brand voice guide. Use when the user asks to reply to comments, handle negative feedback, manage a community, write review responses, or set up a social customer care playbook.",
    tools: ["Meta Business Suite","Sprout Social","Hootsuite","Zendesk","Google Business Profile"],
    tags: ["community management","customer care","replies","reviews","crisis communication","brand voice"],
    level: "intermediate",
    compatibility: ["claude-ai","claude-api","claude-code","agent-sdk"],
    outcomes: ["Triage table: each message classified with priority and action","Drafted replies in brand voice with a warmer and a shorter variant","Escalation decisions with who to notify and holding statements","A reusable saved-replies library for the 20 most common situations"],
    examplePrompts: ["Here are 40 comments from our Instagram launch post. Triage them and draft replies.","Help me respond to this 1-star Google review without sounding defensive","Build a community management playbook for our gaming Discord and TikTok"],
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

Default response targets (agree real ones with the team; these are sensible starting SLAs, not platform rules): P0 escalated within 15 minutes, any hour; P1 first reply within 2 business hours; P2 within 1 business day; P3 within 2 business days or batch weekly.

Escalation triggers (any one = escalate): message mentions injury, legal action, regulators, press; personal data exposed in public; same complaint from 5+ unique people within an hour (possible incident); a creator/journalist with large reach is involved; anything you'd be uncomfortable seeing in a headline.

## Workflow (replies)
1. **Read the whole thread**, not just the message — context changes the right reply.
2. **Decide public vs private.** Public: answers, apologies, acknowledgements. Private (DM/email): order numbers, addresses, account details, compensation specifics. Always acknowledge publicly before moving to DM so onlookers see the brand responded.
3. **Draft with the HEARD structure for complaints:** Hear (reflect their specific issue), Empathize (one genuine line), Apologize (for the experience, without admitting legal fault if unconfirmed), Resolve (concrete next step), Diagnose (internally log root cause).
4. **Write like a person:** use their name, reference the specific detail, sign with a first name/initials if that's the brand practice. 1–3 sentences publicly. No copy-paste replies on the same post — vary wording; identical replies look automated.
5. **Two-exchange rule:** maximum two public back-and-forths with the same upset person. On the third, move it private with a named route ("I've sent you a DM from Sam — reply there and I'll sort the refund today"). Long public threads become a stage for onlookers.
6. **Correct misinformation without arguing:** state the fact once, neutrally, with a source or link ("Quick clarification for anyone reading: the plan includes 2 TB, details here: …"), then stop.
7. **Never:** argue facts in public, blame the customer, disclose other customers' info, share internal speculation about causes, promise what policy doesn't allow, use sarcasm with an upset person.
8. **Variants:** for each draft give a default, a warmer version, and a shorter version.
9. **Log** recurring issues for the product team (count + example quotes).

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

## Example
Input (Instagram comment on a launch post): "Ordered 2 weeks ago, still nothing, and no one answers emails. Starting to think this is a scam."
\`\`\`
| # | Platform | Author | Category | Priority | Public/DM | Escalate? |
| 7 | Instagram comment | @marie.lpz | Complaint – service failure | P1 | Public ack + DM | No (single case) |

#7 — Reply (default): Marie, two weeks with no update and no email answer isn't OK — sorry. We've just sent you a DM so we can look up your order and get you a real answer today. — Jo
     Warmer: Marie, I'd be frustrated too — two weeks of silence is not the experience we want for you. Check your DMs: I'm on it personally today. — Jo
     Shorter: Sorry Marie — that's not OK. DM sent, we'll sort it today. — Jo
     DM follow-up: Hi Marie, Jo here from the team. Could you send your order number (or the email you ordered with)? I'll check the shipment and update you within 2 hours.
     Internal note: 3rd "no email reply" comment today → check support inbox backlog; log under "support response time".
\`\`\`
No defensive line about the scam remark: the fastest proof the brand is real is a fast, specific resolution in public view.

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
      {
        path: "templates/saved-replies.md",
        content: `# Saved replies library (customize per brand)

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
`,
      },
    ],
  },
  {
    slug: "instagram-caption-hashtag-pro",
    title: "Instagram Caption & Hashtag Pro",
    category: "social-media",
    tagline: "Captions that stop the scroll, earn saves and get found in Instagram search.",
    description: "Writes Instagram captions for feed posts, carousels and Reels, plus alt text, keyword-optimized bios and a focused hashtag set. Matches caption length and structure to the post goal (reach, saves, comments, sales) and optimizes for Instagram search keywords. Use when the user asks for an Instagram caption, hashtags, carousel copy, a bio rewrite, or wants their IG posts to get more saves, comments or discovery.",
    tools: ["Instagram","Meta Business Suite","Canva"],
    tags: ["instagram","captions","hashtags","copywriting","alt text","carousel"],
    level: "beginner",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: ["Three caption options per post (short, medium, long-form micro-blog)","Keyword-led first line and a focused hashtag set","Accessible alt text for every image","Optimized bio with name-field keyword and clear CTA","Keyword, first-line formula and CTA picked from a goal-matched reference sheet"],
    examplePrompts: ["Write a caption for this photo of our new matcha latte, we're a café in Lyon","Carousel copy and caption for '5 stretches for desk workers'","Fix my Instagram bio, I'm a wedding photographer in Lisbon"],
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
2. **Find the search keyword before writing.** Ask what a customer would type into Instagram search for this post; if unsure, propose 3 candidates and have the user type them into Instagram search to see the suggested terms (follow the worksheet in \`references/caption-formulas.md\`). One primary keyword per post, phrased the way people search ("vegan meal prep", not "plant-forward batch cooking").
3. **First line (≤ 125 chars):** keyword + hook, using a formula matched to the goal from \`references/caption-formulas.md\`. Patterns: bold claim, "Save this for…", relatable confession, result, question. Don't repeat what the image already says. Test: cover the image — does the first line still make someone curious? Then cover the caption — does the image still work? Each must carry something the other doesn't.
4. **Body:** short paragraphs, line breaks (use a blank line; if an app strips them, use a single invisible-friendly character such as a period on its own line sparingly). Lists with emoji bullets only if the brand uses emojis.
5. **CTA:** one per post, matched to the goal (save → save CTA; comments → an A/B question, which gets more replies than an open "thoughts?") — pick from the CTA bank in the reference file.
6. **Hashtags:** 3–5, mixing: 1 niche-specific (#deskstretches), 1 community (#physiotherapystudents), 1 local if relevant (#lisbonweddings), 1 branded. Put them at the end of the caption.
7. **Alt text:** describe what's in the image for screen-reader users in 1–2 sentences, include meaningful text in the image. Instagram lets you write custom alt text under Advanced settings.
8. **Carousel copy:** slide 1 = promise (max ~8 words), slides 2–N = one point each, final slide = recap + CTA (save/share). The caption then adds context, not a repeat.
9. **Variants:** output 3 options (short / medium / long) and recommend one for the stated goal.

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

Use \`references/caption-formulas.md\` for first-line formulas by goal, the CTA bank, the hashtag/keyword worksheet and the alt-text formula.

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
    files: [
      {
        path: "references/caption-formulas.md",
        content: `# Caption formulas, CTA bank and hashtag worksheet

## First-line formulas (≤ 125 characters, keyword early)
| Goal | Formula | Example |
|---|---|---|
| Saves | "Save this for [moment of need]: [keyword] in [N] steps" | "Save this for Sunday: easy vegan meal prep in 4 steps" |
| Saves | "[Keyword] cheat sheet I wish I had [time] ago" | "Desk stretches cheat sheet I wish I had 5 years ago" |
| Shares | "Send this to the friend who [specific behaviour]" | "Send this to the friend who still stretches cold" |
| Comments | "[Option A] or [Option B]? (Wrong answers only… kidding)" | "Hot or iced matcha? Lyon is divided." |
| Comments | "Unpopular opinion: [mild, defensible take]" | "Unpopular opinion: you don't need a 5 am routine" |
| Reach | "[Result] with [surprising constraint]" | "A 3-room flat painted in one weekend, €140 total" |
| Sales/DMs | "[Outcome] without [main objection]" | "Wedding photos that feel like you — without stiff posing" |
| Local | "[Keyword] in [city/neighbourhood]: [hook]" | "Lisbon wedding photographer: the 3 viewpoints couples ask for" |

Never open with: "Happy Monday", "New post!", "Link in bio", a hashtag, or a sentence that describes what the image already shows.

## CTA bank (pick exactly one)
- Save: "Save this so it's there next time you [situation]."
- Share: "Send this to [specific person]."
- Comment (easy): "Reply with A or B." / "Drop your city and I'll recommend one."
- Comment-to-DM (only with a person or an approved automation ready): "Comment GUIDE and I'll send it."
- Profile/link: "The full [thing] is at the link in my bio — first link." (Make sure the link goes to that exact page.)
- Booking/sales: "2 dates left for [month] — DM 'DATES' for availability."

## Hashtag & keyword worksheet (3–5 hashtags)
1. Seed keyword: the phrase a customer would type into Instagram search ("matcha latte lyon").
2. Type it into Instagram search; note the suggested searches and the accounts/hashtags shown. Keep terms that describe this post exactly.
3. Fill the slots: niche (exact topic) · community (who it is for) · local (city/area, if relevant) · branded (only if people actually use it).
4. Drop any tag that is generic (#love, #instagood), unrelated to the post, or whose top posts are spam.
5. Put the seed keyword in the first line and in the alt text too; keywords in the caption matter more than tag count.

## Alt text formula
"[Subject] [doing what] [where/context], [key visual detail]. Text in image: '[exact words]'." — 1–2 sentences, no "image of", no hashtags.
`,
      },
    ],
  },
  {
    slug: "content-repurposing-engine",
    title: "Content Repurposing Engine",
    category: "social-media",
    tagline: "Turn one podcast, video or article into 20+ native posts for every platform in one pass.",
    description: "Repurposes one long-form source (podcast, YouTube video, webinar, blog post, newsletter, talk transcript) into a full set of platform-native assets: X thread and posts, LinkedIn post and carousel, short-video clip scripts with timestamps, Instagram carousel, newsletter blurb, Pinterest pins and quote cards. Use when the user asks to repurpose content, turn a podcast or video into posts, get more mileage from a blog article, or create a content atomization plan.",
    tools: ["Descript","Opus Clip","CapCut","Typefully","Canva","Python"],
    tags: ["repurposing","content atomization","podcast","video clips","cross-platform","transcripts"],
    level: "intermediate",
    compatibility: ["claude-ai","claude-api","claude-code","agent-sdk"],
    outcomes: ["Insight map: the 8-15 strongest ideas, quotes and stories from the source","Clip shortlist from SRT/VTT captions (sentence-aligned 20-60 s windows) plus final clip list with hooks and captions","Native drafts for X, LinkedIn, Instagram, newsletter and Pinterest","A 2-3 week distribution schedule so assets don't all drop at once"],
    examplePrompts: ["Here's the transcript of our 50-minute podcast. Repurpose it into a week of content.","Turn this 2,500-word blog post into LinkedIn, X and Instagram content","Find the 6 best clips in this webinar transcript with timestamps"],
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
4. **Clip selection (video/audio sources).** With an .srt/.vtt (or "[hh:mm:ss] text" lines) in Claude Code, first run \`python scripts/clip_candidates.py episode.srt --min 20 --max 60 --top 15 --out clips.csv\`: it merges captions into timed sentences, builds windows that start and end on sentence boundaries, scores them on visible text signals (numbers, story markers, contrast words, questions, laughter tags, a strong opening line) and penalises filler or mid-thought openings. Treat its list as a shortlist only — read every candidate and keep a clip only if it passes the **cold-open test**: a stranger who hears only these seconds understands the setup, the point and why it matters. Tighten start/end to the exact sentence. A good clip: 20–60 s, starts on a strong sentence (no "so, um, yeah"), contains one complete thought, ends on a punchline or resolution. For each clip give: start–end timestamps, the opening line, a text hook overlay, a title, and the caption. Prefer moments with emotion, laughter, disagreement or a concrete number. Flag where a clip needs a cut to remove a tangent.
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
Use \`templates/repurpose-map.csv\` to track assets in a spreadsheet and \`scripts/clip_candidates.py\` to shortlist clip windows from a caption file.

## Example
Input: 48-minute podcast transcript (SRT) with a founder guest; targets X, LinkedIn, Instagram; CTA = episode link.
\`\`\`
## Insight map
| # | Type | Atom (1 line) | Timestamp | Score /20 |
| 1 | Story | Cut price 40% with 11 days of cash left; revenue doubled in 3 months | 00:12:30–00:13:15 | 18 |
| 2 | Framework | Hiring scorecard: list 90-day outcomes, interview only for those | 00:21:05–00:22:40 | 16 |
| 3 | Hot take | "Most founders never write a scorecard" | 00:21:40 | 14 |

## Clips
| Clip | Start-End | Opening line | Text hook | Title | Caption |
| C1 | 00:12:30–00:13:02 | "I remember the day we almost shut the company down." | "11 days of cash left" | The price cut that saved us | What would you have done — raise or cut? Full episode in bio. |
\`\`\`
Atom 1 becomes the X story thread and the LinkedIn post; atom 2 the carousel and the Pinterest pin; atom 3 a single X post and a Reel caption — and they go out on different days.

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
      {
        path: "templates/repurpose-map.csv",
        content: `asset_id,source_title,atom_number,atom_type,platform,format,hook,draft_status,publish_date,url,impressions,engagements,saves_or_bookmarks,clicks,notes
A01,Episode 42,3,story,tiktok,clip 00:12:30-00:13:15,"I almost shut the company down that day",drafted,,,,,,,
A02,Episode 42,5,framework,linkedin,carousel,"The 4-step pricing test we run every quarter",idea,,,,,,,
`,
      },
      {
        path: "scripts/clip_candidates.py",
        content: `#!/usr/bin/env python3
"""Turn an .srt / .vtt transcript (or "[hh:mm:ss] text" lines) into clip candidates.

Usage:
  python clip_candidates.py episode.srt --min 20 --max 60 --top 15 --out clips.csv
  python clip_candidates.py episode.vtt --sentences sentences.csv   # also dump timed sentences

What it does:
  1. Merges caption cues into sentences with start/end timestamps.
  2. Builds windows that START on a sentence start and END on a sentence end, 20-60 s long.
  3. Scores each window with transparent text signals (+2 when the opening sentence is itself
     strong) (numbers, first-person story markers,
     contrast words, questions, strong claims, laughter tags) and penalises filler openings
     ("so", "um", "yeah", "anyway") and windows that start mid-thought ("and", "but", "because").
  4. Keeps the best non-overlapping windows.

The score only ranks CANDIDATES. Claude must still read each candidate and judge whether it
is one complete, standalone thought before recommending it. Standard library only.
"""
import argparse
import csv
import re
import sys

TS = re.compile(r"(\\d{1,2}):(\\d{2}):(\\d{2})[,.](\\d{1,3})")
TS_SHORT = re.compile(r"^(?:(\\d{1,2}):)?(\\d{1,2}):(\\d{2})(?:[,.](\\d{1,3}))?$")
BRACKET = re.compile(r"^\\[(\\d{1,2}:)?\\d{1,2}:\\d{2}\\]\\s*(.*)")
SIGNALS = {
    "number": (re.compile(r"\\b\\d[\\d,.]*\\s*(%|percent|k|x|times|million|billion|dollars|euros|days|weeks|months|years)?\\b", re.I), 2),
    "story": (re.compile(r"\\b(i remember|the day|that's when|i was|we were|i realized|turned out|story)\\b", re.I), 2),
    "contrast": (re.compile(r"\\b(but|actually|instead|the truth is|most people|nobody|wrong|myth|mistake)\\b", re.I), 1),
    "claim": (re.compile(r"\\b(never|always|the (only|biggest|best|worst)|secret|rule|framework|step one|first,)\\b", re.I), 1),
    "question": (re.compile(r"\\?"), 1),
    "emotion": (re.compile(r"\\[(laughter|laughs|applause)\\]|\\b(crazy|insane|terrified|scared|cried|furious|shocked)\\b", re.I), 2),
}
FILLER_START = re.compile(r"^(so|um+|uh+|yeah|anyway|okay|ok|like|you know)\\b[ ,]*", re.I)
MID_THOUGHT = re.compile(r"^(and|but|because|which|that|or)\\b", re.I)


def to_s(h, m, s, ms):
    return int(h or 0) * 3600 + int(m) * 60 + int(s) + int((ms or "0").ljust(3, "0")[:3]) / 1000


def fmt(t):
    t = int(round(t))
    return f"{t // 3600:02d}:{t % 3600 // 60:02d}:{t % 60:02d}"


def parse(path):
    raw = open(path, encoding="utf-8-sig", errors="replace").read()
    cues = []
    if "-->" in raw:
        for block in re.split(r"\\n\\s*\\n", raw):
            lines = [l for l in block.strip().splitlines() if l.strip()]
            for i, l in enumerate(lines):
                if "-->" in l:
                    a, b = l.split("-->")[:2]
                    ma, mb = TS.search(a) or TS_SHORT.search(a.strip()), TS.search(b) or TS_SHORT.search(b.strip().split(" ")[0])
                    if not (ma and mb):
                        break
                    text = re.sub(r"<[^>]+>", "", " ".join(lines[i + 1:])).strip()
                    if text:
                        cues.append((to_s(*ma.groups()), to_s(*mb.groups()), text))
                    break
    else:  # "[00:12:30] text" lines; each cue ends where the next begins
        stamps = []
        for l in raw.splitlines():
            m = BRACKET.match(l.strip())
            if m:
                parts = l.strip()[1:l.strip().index("]")].split(":")
                parts = (["0"] * (3 - len(parts))) + parts
                stamps.append((to_s(parts[0], parts[1], parts[2], "0"), m.group(2)))
        cues = [(t, stamps[i + 1][0] if i + 1 < len(stamps) else t + 5, txt) for i, (t, txt) in enumerate(stamps)]
    # de-duplicate rolling auto-captions (YouTube repeats the previous line)
    clean = []
    for s, e, t in cues:
        if clean and t.startswith(clean[-1][2]) and s - clean[-1][0] < 10:
            clean[-1] = (clean[-1][0], e, t)
        elif clean and clean[-1][2].endswith(t):
            clean[-1] = (clean[-1][0], e, clean[-1][2])
        else:
            clean.append((s, e, t))
    return clean


def sentences(cues):
    out, buf, start = [], "", None
    for s, e, t in cues:
        for piece in re.split(r"(?<=[.!?])\\s+", t):
            if not piece:
                continue
            if re.fullmatch(r"\\[[^\\]]+\\]", piece.strip()) and out and not buf:
                out[-1] = (out[-1][0], e, out[-1][2] + " " + piece)  # reaction tag ends the last sentence
                continue
            if start is None:
                start = s
            buf = (buf + " " + piece).strip()
            if re.search(r"[.!?][\\"')\\]]*$", piece):
                out.append((start, e, buf))
                buf, start = "", None
    if buf:
        out.append((start, cues[-1][1], buf))
    merged = []  # "[laughter]"-only sentences belong to the sentence before them
    for s, e, t in out:
        if merged and re.fullmatch(r"\\[[^\\]]+\\]", t.strip()):
            merged[-1] = (merged[-1][0], e, merged[-1][2] + " " + t)
        else:
            merged.append((s, e, t))
    return merged


def score(text):
    sc, why = 0, []
    for name, (rx, w) in SIGNALS.items():
        hits = len(rx.findall(text))
        if hits:
            sc += min(hits, 3) * w
            why.append(f"{name}x{hits}")
    if FILLER_START.match(text):
        sc -= 3
        why.append("filler-start")
    if MID_THOUGHT.match(text):
        sc -= 3
        why.append("mid-thought-start")
    return sc, why


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("transcript")
    ap.add_argument("--min", type=float, default=20)
    ap.add_argument("--max", type=float, default=60)
    ap.add_argument("--top", type=int, default=12)
    ap.add_argument("--out", default="clip_candidates.csv")
    ap.add_argument("--sentences", default="", help="also write timed sentences to this CSV")
    a = ap.parse_args()
    cues = parse(a.transcript)
    if not cues:
        sys.exit("No timed cues found - expected SRT, VTT or '[hh:mm:ss] text' lines")
    sents = sentences(cues)
    if a.sentences:
        with open(a.sentences, "w", newline="", encoding="utf-8") as fh:
            w = csv.writer(fh)
            w.writerow(["start", "end", "text"])
            w.writerows([(fmt(s), fmt(e), t) for s, e, t in sents])
    cands = []
    for i, (s0, _, first) in enumerate(sents):
        text = ""
        for j in range(i, len(sents)):
            text = (text + " " + sents[j][2]).strip()
            dur = sents[j][1] - s0
            if dur > a.max:
                break
            if dur >= a.min:
                sc, why = score(text)
                opener, _ = score(first)
                if opener > 0:  # clips must open on a strong line, not on set-up
                    sc += 2
                    why.append("strong-opener")
                sc += 1 if sents[j][2].rstrip().endswith(("!", "?")) else 0
                density = len(text.split()) / max(dur, 1)
                if density < 1.5:  # long silences / music: weak for short-form
                    sc -= 2
                    why.append("low-speech-density")
                cands.append((sc, s0, sents[j][1], text, why))
    cands.sort(key=lambda c: (-c[0], c[1]))
    chosen = []
    for c in cands:
        if all(c[2] <= o[1] or c[1] >= o[2] for o in chosen):
            chosen.append(c)
        if len(chosen) >= a.top:
            break
    chosen.sort(key=lambda c: c[1])
    with open(a.out, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["start", "end", "seconds", "score", "signals", "opening_line", "text"])
        for sc, s, e, text, why in chosen:
            w.writerow([fmt(s), fmt(e), round(e - s), sc, " ".join(why), re.split(r"(?<=[.!?])\\s", text)[0][:140], text])
    print(f"{len(cues)} cues -> {len(sents)} sentences -> {len(cands)} windows; wrote {len(chosen)} candidates to {a.out}")
    for sc, s, e, text, why in chosen:
        print(f"  {fmt(s)}-{fmt(e)} ({e - s:.0f}s) score {sc:>2}  {text[:80]}...")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "social-analytics-post-mortem",
    title: "Social Analytics Post-Mortem",
    category: "social-media",
    tagline: "Upload your post export, get the patterns behind your winners and a data-backed plan for next month.",
    description: "Analyzes exported social media post data (CSV from LinkedIn, Instagram, TikTok, X, YouTube, Buffer, Metricool or Sprout) with a pandas script: normalizes metrics, computes engagement and save/share rates, compares formats, pillars, weekdays and hours, flags outliers and produces a monthly report with concrete next actions. Use when the user asks why posts underperform, what content works best, to analyze social analytics, or to build a monthly social media report.",
    tools: ["Python","pandas","Google Sheets","Metricool","Buffer"],
    tags: ["social analytics","reporting","pandas","engagement rate","kpis","data analysis"],
    level: "advanced",
    compatibility: ["claude-code","agent-sdk","claude-ai"],
    outcomes: ["Cleaned, normalized dataset of all posts with derived rates","Breakdown tables by week, format, pillar, weekday, hour and caption length with n, median, lift and confidence","Top and bottom 10% posts with pattern notes","Monthly report in Markdown with 3-5 prioritized experiments"],
    examplePrompts: ["Here's my LinkedIn analytics export for the last 6 months. What actually works?","Analyze this Instagram CSV and tell me which formats to double down on","Build our monthly social report from these exports"],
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
2. **Run** \`python scripts/analyze_posts.py export.csv --goal saves --tz Europe/Paris --out report\` (in Claude Code). Options: \`--goal\` one of \`engagement, saves, shares, clicks, follows\`; \`--tz\` the timezone for weekday/hour analysis (the audience's, not the server's); \`--source-tz\` the timezone of naive timestamps in the export (defaults to \`--tz\`; most native exports use the account's local time — check one post you remember); \`--min-n\` minimum group size (default 5). Rates fall back to reach as the denominator when the export has no impressions (the report says which was used).
3. **Read the outputs:** \`report/posts_clean.csv\`, \`report/by_*.csv\` (week, format, pillar, weekday, hour, caption length — each with n, median, mean, \`lift_vs_median\` and a confidence label) and \`report/summary.md\`. **Read \`by_week\` first:** if the goal metric trends strongly over time (algorithm change, follower growth, a viral spike), compare formats within the same weeks before believing a format effect. Top/bottom lists exclude posts below 25% of median impressions so a 40-view post with 3 saves cannot top the ranking.
4. **Mean vs median check:** where a group's mean is far above its median (e.g. Reels mean 0.05 vs median 0.006), one outlier is carrying the group — name the post and judge the format on the median.
5. **Apply the sample-size rule:** never claim a group difference when n < 5 per group; flag "directional" when n is 5–14; call it a pattern only when n ≥ 15 and the median difference is large (≥ 25% relative). Use medians, not means — social metrics are heavy-tailed and one viral post distorts averages.
6. **Explain outliers.** Look at the top and bottom 10%: what do they share (format, hook style, topic, length, visual type, time)? Read the actual captions. Viral outliers are often one-offs; note them, don't build strategy on them alone.
7. **Check confounders:** follower growth over the period (use impression-based rates), boosted/paid posts (exclude or separate), reposts, platform outages, seasonality.
8. **Write recommendations as experiments:** "Post 2 carousels/week on pillar X for 4 weeks; success = median save rate ≥ current carousel median." Each has a hypothesis, change, metric, duration, decision rule.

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

## Example
Input: Instagram export, 60 posts Sept–Nov, goal = saves, audience in France.
Command: \`python scripts/analyze_posts.py posts.csv --goal saves --tz Europe/Paris --out report\`
Reading the output: "Carousels: median save rate 0.024 vs images 0.0085 and Reels 0.0058 (n = 19/20/17, all 'pattern'); lift 2.6x. Reels' mean (0.050) is 8x their median — one Reel on Sept 7 carries it; excluded from the conclusion. Weekly medians are flat except two weeks, so the format gap is not a time artefact."
Experiment: "Shift 2 Reel slots/week to carousels on the educate pillar for 4 weeks; success = carousel median save rate stays ≥ 0.02 at the higher volume; decision: keep if yes, revert if < 0.015."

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
      {
        path: "scripts/analyze_posts.py",
        content: `#!/usr/bin/env python3
"""Analyze a social media post export.

Usage:
  python analyze_posts.py export.csv [--goal saves] [--tz Europe/Paris] [--source-tz UTC] [--min-n 5] [--out report]
Requires: pandas (pip install pandas). Reads .csv or .xlsx (xlsx needs openpyxl).

--tz         timezone the report is written in (posting-hour analysis uses it).
--source-tz  timezone of NAIVE timestamps in the export (no offset). Defaults to --tz,
             because most native exports (Meta Business Suite, LinkedIn) use the account's
             local time. Timestamps that carry an offset/Z are converted, never re-labelled.
Rates use impressions as the denominator; when the export has no impressions, reach is used
(and the report says so). Posts below 25% of median impressions are excluded from the top /
bottom lists so tiny-sample posts with freak rates do not dominate.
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
    out["date"] = pd.to_datetime(out["date"], errors="coerce", format="mixed")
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


def localize(df: pd.DataFrame, tz: str, source_tz: str) -> pd.DataFrame:
    d = df["date"]
    if getattr(d.dt, "tz", None) is None:
        d = d.dt.tz_localize(source_tz, ambiguous="NaT", nonexistent="shift_forward")
    df["date"] = d.dt.tz_convert(tz)
    return df.dropna(subset=["date"])


def add_rates(df: pd.DataFrame) -> pd.DataFrame:
    base = "impressions" if (df["impressions"] > 0).any() else "reach"
    df.attrs["denominator"] = base
    denom = df[base].where(df[base] > 0)
    df["engagements"] = df[["likes", "comments", "shares", "saves"]].sum(axis=1)
    df["engagement_rate"] = df["engagements"] / denom
    df["save_rate"] = df["saves"] / denom
    df["share_rate"] = df["shares"] / denom
    df["comment_rate"] = df["comments"] / denom
    df["ctr"] = df["clicks"] / denom
    df["follows_per_1k"] = df["follows"] / denom * 1000
    df["week"] = (df["date"] - pd.to_timedelta(df["date"].dt.weekday, unit="D")).dt.strftime("%Y-%m-%d")  # Monday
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
    overall = df[metric].median()
    g["lift_vs_median"] = (g["median"] / overall).round(2) if overall else float("nan")
    g["confidence"] = pd.cut(g["n"], [-1, min_n - 1, 14, 10**9], labels=["too few", "directional", "pattern"])
    return g.sort_values("median", ascending=False)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--goal", default="engagement", choices=list(GOAL_COL))
    ap.add_argument("--tz", default="UTC")
    ap.add_argument("--source-tz", default="", help="timezone of naive timestamps (default: --tz)")
    ap.add_argument("--min-n", type=int, default=5)
    ap.add_argument("--out", default="report")
    a = ap.parse_args()

    raw = pd.read_excel(a.path) if a.path.lower().endswith((".xlsx", ".xls")) else pd.read_csv(a.path)
    df = standardize(raw)
    df = localize(df, a.tz, a.source_tz or a.tz)
    df = add_rates(df)
    os.makedirs(a.out, exist_ok=True)
    df.to_csv(os.path.join(a.out, "posts_clean.csv"), index=False)

    organic = df[~df["paid"]]
    metric = GOAL_COL[a.goal]
    if organic[metric].notna().sum() == 0:
        sys.exit("Goal metric could not be computed (missing impressions?).")

    lines = [f"# Social performance report — {df['date'].min():%Y-%m-%d} to {df['date'].max():%Y-%m-%d}",
             f"Goal metric: {metric} (per {df.attrs.get('denominator', 'impressions')}) | Organic posts: {len(organic)} | Paid excluded: {int(df['paid'].sum())} | TZ: {a.tz}", ""]
    lines.append("## Medians (organic)")
    for c in ["impressions", "engagement_rate", "save_rate", "share_rate", "comment_rate", "ctr", "follows_per_1k"]:
        lines.append(f"- {c}: {organic[c].median():.4g}")
    for dim in ["week", "format", "pillar", "weekday", "hour", "len_bucket"]:
        if organic[dim].nunique() < 2:
            continue  # nothing to compare (e.g. no pillar column in the export)
        t = group_table(organic, dim, metric, a.min_n)
        if dim in ("week", "hour"):
            t = t.sort_values(dim)  # chronological: read trends, not rankings
        t.to_csv(os.path.join(a.out, f"by_{dim}.csv"), index=False)
        lines += ["", f"## By {dim}", as_table(t)]

    base = df.attrs.get("denominator", "impressions")
    floor = 0.25 * organic[base].median()
    ranked = organic[organic[base] >= floor].dropna(subset=[metric]).sort_values(metric, ascending=False)
    k = max(1, len(ranked) // 10)
    cols = ["date", "format", "pillar", base, metric, "text"]
    top, bottom = ranked.head(k)[cols].copy(), ranked.tail(k)[cols].copy()
    for t in (top, bottom):
        t["text"] = t["text"].str.slice(0, 90)
        t["date"] = t["date"].dt.strftime("%Y-%m-%d %H:%M")
    top.to_csv(os.path.join(a.out, "top_posts.csv"), index=False)
    bottom.to_csv(os.path.join(a.out, "bottom_posts.csv"), index=False)
    lines += ["", f"## Top {k} posts (min {floor:,.0f} {base})", top.to_string(index=False), "",
              f"## Bottom {k} posts", bottom.to_string(index=False)]

    with open(os.path.join(a.out, "summary.md"), "w", encoding="utf-8") as fh:
        fh.write("\\n".join(lines) + "\\n")
    print("\\n".join(lines))


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "personal-brand-positioning-kit",
    title: "Personal Brand Positioning Kit",
    category: "social-media",
    tagline: "Find your niche, pillars and signature point of view, then turn them into bios and 50 post ideas.",
    description: "Defines a creator's or professional's personal brand for social media: audience, positioning statement, signature point of view, content pillars, proof assets, platform choice, bios for every network and a 50-idea content bank. Use when the user asks how to build a personal brand, what to post about, how to find their niche, how to stand out on LinkedIn, X, Instagram or TikTok, or wants a cohesive bio and profile set.",
    tools: ["LinkedIn","X (Twitter)","Instagram","TikTok","YouTube"],
    tags: ["personal brand","positioning","niche","content pillars","bio","creator"],
    level: "beginner",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: ["Positioning statement chosen from 3 scored options (expertise, proof, demand, enjoyment, distinctiveness) plus signature point of view","3-4 content pillars with formats and example topics","Optimized bios for LinkedIn, X, Instagram, TikTok and YouTube","A 50-idea content bank tagged by pillar and format","A 90-day roadmap with milestones"],
    examplePrompts: ["I'm a data engineer who wants to build a personal brand. Where do I start?","Help me find my niche, I coach first-time managers","Write bios for all my social profiles, I'm a freelance brand designer"],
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
2. **Find the intersection** of: what they know deeply (expertise), what they've done (proof), what the audience pays for (demand), and what they enjoy (sustainability). Generate 3 positioning options and score each 1–5 on Expertise, Proof, Demand evidence, Enjoyment and Distinctiveness (worksheet in \`templates/positioning-worksheet.md\`). Demand evidence must be concrete: communities where the audience asks this question, job posts or RFPs that pay for it, search suggestions, creators already monetising adjacent topics. Rules: reject an option with Proof ≤ 2 unless the roadmap creates proof first; reject Demand ≤ 2; on ties pick higher Enjoyment — the brand only works if they keep posting for a year. Recommend one and say why the others lost.
3. **Positioning statement:** "I help [audience] [achieve outcome] by [method/angle], unlike [common alternative] because [proof/belief]." Then compress to a 1-line version for bios. Run two tests: *dinner-party* (a stranger could repeat it after one hearing) and *competitor swap* (if a competitor's name fits the sentence equally well, it isn't positioning yet — sharpen the method or the audience).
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

## Example
Input: "I'm a data engineer (6 yrs, fintech, migrated a 40-person team off nightly batch to streaming). I want consulting clients in 12 months. 4 h/week, OK with writing, not video yet."
\`\`\`
## Positioning (3 options → recommended)
A) Data engineering tips for beginners — Expertise 4, Proof 2, Demand 4, Enjoy 2, Distinct 1 = 13 (crowded, weak fit with consulting goal)
B) Batch-to-streaming migrations for fintech data teams — 5, 4, 3, 4, 5 = 21 ← recommended
C) Modern data stack reviews — 3, 2, 4, 3, 2 = 14
Statement: I help fintech data teams move from nightly batch to real-time pipelines without a rewrite, unlike tool-first advice, because I've done it with a 40-person team under audit.
One-liner: Batch → streaming for fintech data teams. Migrated a 40-person team; sharing what worked.
Platforms: LinkedIn primary (buyers: heads of data), X secondary (practitioner reach); text-first fits 4 h/week.
\`\`\`
Then: 3 points of view from the interview, pillars, bios with character counts, 50 ideas, and a 90-day plan sized to 4 h/week (≈ 3 posts + 30 min/day of replies).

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
    files: [
      {
        path: "templates/positioning-worksheet.md",
        content: `# Positioning worksheet

## 1. Raw material (from the interview)
| Expertise (could talk 1 h, no notes) | Proof (results, numbers, names you may cite) | Beliefs peers disagree with | Enjoy creating about |
|---|---|---|---|
| | | | |

## 2. Audience sentence
Role: ______ · Situation/trigger: ______ · Desire: ______ · Where they hang out online: ______
"I'm for [role] who [situation] and want [desire]."

## 3. Positioning options — score 1–5 each
| Option | Expertise | Proof | Demand evidence | Enjoyment | Distinctiveness | Total /25 |
|---|---|---|---|---|---|---|
| A | | | | | | |
| B | | | | | | |
| C | | | | | | |
Rules: reject any option with Proof ≤ 2 unless the 90-day plan creates proof first; reject Demand ≤ 2 (no communities, job posts, searches or paying customers for it); ties → higher Enjoyment (it decides whether they keep posting).

Demand evidence found (links/notes): ______

## 4. Statements
Full: I help [audience] [outcome] by [method/angle], unlike [common alternative], because [proof/belief].
One-liner (≤ 100 chars): ______
Dinner-party test — a stranger could repeat it after one hearing: yes / no
Competitor swap test — would it still be true with a competitor's name in it? (it must not be): yes / no

## 5. Signature points of view (user's real beliefs only)
1. ______ — evidence/story: ______
2. ______
3. ______

## 6. Pillars
| Pillar | % | Purpose (trust / reach / proof / conversion) | Formats | 3 example topics |
|---|---|---|---|---|

## 7. Proof gaps → fastest way to close
| Missing proof | Action (e.g. public case study, 3 free audits with permission, build-in-public project) | By week |
|---|---|---|

## 8. Bios (count characters)
X (160): ______ · Instagram (150): ______ · TikTok (80): ______ · LinkedIn headline (220): ______
`,
      },
    ],
  },
];

export default skills;
