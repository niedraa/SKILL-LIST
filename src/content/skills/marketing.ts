import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "landing-page-copy-pas-aida",
    title: "Landing Page Copywriter (PAS & AIDA)",
    category: "marketing",
    tagline: "High-converting landing page copy built on PAS and AIDA, from hero to final CTA.",
    description:
      "Writes complete, conversion-focused landing page copy using proven frameworks (PAS, AIDA, Before-After-Bridge): hero headline and subheadline variants, benefit sections, social proof, objection handling, FAQ, pricing framing and CTAs, matched to the visitor's awareness level and traffic source. Use when the user asks for landing page copy, a sales page, homepage copy, hero section, conversion copywriting or rewriting a page that does not convert.",
    tools: ["Webflow", "Framer", "Unbounce", "Hotjar", "Google Analytics 4"],
    tags: ["copywriting", "landing page", "conversion", "pas", "aida", "cro"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Full landing page copy section by section, ready for design",
      "5 hero headline variants with angles to A/B test",
      "Objection-handling and FAQ blocks from real customer language",
      "Message-match notes per traffic source",
    ],
    examplePrompts: [
      "Write landing page copy for our AI meeting notes app",
      "Rewrite this sales page, conversion is 0.8% from paid traffic",
      "Give me 5 hero headlines for a B2B invoicing tool, PAS style",
    ],
    publishedAt: "2026-01-06",
    featured: true,
    body: `# Landing Page Copywriter (PAS & AIDA)

Write landing pages that convert because they say the right thing to the right visitor in the right order — not because of clever wording. Clarity beats cleverness. Specifics beat adjectives. The customer's words beat yours.

## When to use
- New landing page, homepage or sales page; a page that underperforms; a paid campaign needing a dedicated page.

## Inputs to gather
1. Product, offer, price, and the single conversion goal (signup, demo, purchase, waitlist).
2. Target customer and the trigger moment that makes them search for a solution.
3. Traffic source(s) and the ad/email/keyword promise that brings visitors (message match).
4. Awareness level of visitors (Eugene Schwartz's five levels: unaware, problem-aware, solution-aware, product-aware, most aware).
5. Proof: numbers, testimonials, logos, case studies, reviews, guarantees.
6. Customer language: reviews, interviews, support tickets, sales call notes. If none, ask for them — or flag the copy as hypothesis-based.

## Workflow
1. **Pick the framework by awareness.**
   - Problem-aware / unaware → PAS (Problem, Agitate, Solution): open on the pain in their words.
   - Solution-aware → AIDA (Attention, Interest, Desire, Action) with differentiation early.
   - Product-aware / most aware (retargeting, branded search) → lead with the offer, price, proof, and CTA above the fold.
   - Transformation products → Before-After-Bridge.
2. **Write the one-sentence value proposition first:** "{Product} helps {customer} {achieve outcome} {without pain/in timeframe}, unlike {alternative}." Everything else supports it.
3. **Hero section** (the most important 5 seconds):
   - Headline: the outcome or the pain removed, under ~10 words, specific. Test angles: outcome, pain, speed, identity, contrarian.
   - Subheadline: how it works + for whom, 15–25 words.
   - Primary CTA: verb + value ("Start my free trial", "Get the template") and a risk reducer below ("No credit card · Cancel anytime").
   - Proof near the CTA: rating, customer count, or recognizable logos (only true ones).
4. **Body sections in order:** problem (PAS) or interest hook → 3 core benefits (each: benefit headline, 1–2 sentence explanation, feature that delivers it, proof) → how it works in 3 steps → social proof (specific testimonials with name, role, result) → objection handling → offer/pricing framing → FAQ → final CTA repeating the value proposition.
5. **Objection handling.** List the top 5 reasons people do not buy (price, switching cost, trust, time, "not for me") and answer each with a fact, guarantee, or proof.
6. **Message match.** The hero must echo the promise of the ad or email that brought the visitor (same words for the core offer).
7. **Edit pass:** cut every sentence that does not move toward the CTA; replace adjectives with numbers; reading level around grade 6–8; one idea per paragraph; scannable subheads that tell the story alone.

## Output format
Use \`templates/landing-page-copy.md\`. Deliver: value proposition, hero (5 headline variants + subheadline + CTA + microcopy), each section with copy, FAQ, final CTA, and a short "testing plan" (which variants to test first).

## Quality checklist
- A visitor reading only the headings understands what, for whom, why it is better, and what to do.
- Every claim is true and supportable; testimonials are real.
- One primary CTA (secondary only for low-commitment alternatives).
- Customer language used in headline or problem section.
- No hype words without proof ("revolutionary", "best-in-class").

## Pitfalls to avoid
- Leading with the company story or features list.
- Multiple competing CTAs (demo, trial, newsletter, contact) at equal weight.
- Fake urgency or scarcity — it violates consumer protection rules in many markets and destroys trust.
- Writing for "everyone".

## Example
Product: meeting-notes AI for sales teams; traffic: Google Ads "automatic call notes".
Hero: "Never type call notes again" / "Acme records your Zoom and Meet calls, writes the notes and updates your CRM in under a minute — built for B2B sales teams." CTA: "Start free — 10 calls included" · "No credit card required".
`,
    files: [
      {
        path: "templates/landing-page-copy.md",
        content: `# Landing page copy — {product} — goal: {conversion}
Framework: {PAS | AIDA | BAB} · Awareness: {level} · Traffic: {source + promise}

## Value proposition (internal)
{Product} helps {customer} {outcome} {without pain / in time}, unlike {alternative}.

## Hero
Headline variants:
1. Outcome: ...
2. Pain: ...
3. Speed: ...
4. Identity: ...
5. Contrarian: ...
Subheadline: ...
Primary CTA: ... · Microcopy: ...
Proof line: ...

## Problem / Hook
...

## Benefits (x3)
### {Benefit headline}
{Explanation} · Feature: {feature} · Proof: {stat / quote}

## How it works
1. ...  2. ...  3. ...

## Social proof
"{quote with specific result}" — {Name}, {Role}, {Company}

## Objections
- {Objection}: {answer + proof}

## Offer / pricing framing
...

## FAQ
...

## Final CTA
{Restated value} · {CTA} · {risk reducer}

## Testing plan
Test 1: headline angle {x} vs {y} · Test 2: ...
`,
      },
    ],
  },
  {
    slug: "cold-email-sequence-writer",
    title: "Cold Email Sequence Writer",
    category: "marketing",
    tagline: "Personalized B2B cold email sequences that get replies — with deliverability and compliance built in.",
    description:
      "Writes B2B cold outbound sequences (4–6 touches) with ICP-based angles, personalization at scale, short reply-focused copy, follow-ups that add value, plus deliverability setup (SPF, DKIM, DMARC, warm-up, volume limits) and compliance notes. Use when the user asks for cold emails, outbound sequences, prospecting emails, SDR templates, follow-up emails or improving reply rates on Lemlist, Instantly, Apollo or Outreach.",
    tools: ["Apollo", "Lemlist", "Instantly", "Outreach", "Clay", "HubSpot"],
    tags: ["cold email", "outbound", "sales", "b2b", "copywriting", "deliverability"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: [
      "4–6 step sequence with timing and channel per step",
      "3 angle variants per persona for testing",
      "Personalization variables and research prompts for Clay or manual research",
      "Deliverability and compliance checklist",
    ],
    examplePrompts: [
      "Write a cold email sequence to sell our HR software to heads of people at 50–200 employee companies",
      "My reply rate is 0.5%, rewrite these emails",
      "Create first lines personalized from LinkedIn posts for these 20 prospects",
    ],
    publishedAt: "2026-02-11",
    featured: true,
    body: `# Cold Email Sequence Writer

A cold email earns a reply when it is obviously written for the recipient, about a problem they likely have, with a tiny ask. Short, plain, specific. Deliverability comes first: the best copy is worthless in spam.

## When to use
- Building or fixing outbound sequences for B2B sales, partnerships, recruiting or fundraising outreach.

## Inputs to gather
1. Offer: what you sell, price range, the main outcome, proof (customers, results).
2. ICP: company size, industry, tech stack, triggers (hiring, funding, new tool, expansion); persona: role, responsibilities, KPIs.
3. Sending setup: tool (Apollo, Lemlist, Instantly, Outreach), domains, daily volume.
4. Market/country of recipients (for compliance).
5. Current results (open/reply/positive reply rates) if rewriting.

## Workflow
1. **Deliverability check before copy.**
   - Send from a secondary domain (e.g., getacme.com) to protect the main domain's reputation; set SPF, DKIM, DMARC; custom tracking domain or disable open tracking.
   - Warm up new mailboxes for 2–4 weeks; keep volume modest per mailbox (a common practice is a few dozen cold emails per mailbox per day) and ramp gradually.
   - Verify emails (bounce rate target under 2%).
   - Gmail and Yahoo bulk-sender requirements (2024) include authentication, easy unsubscribe and keeping spam complaint rates below 0.3% — design the program to stay far below that.
2. **Choose the angle per persona** (write 3, test them):
   - Trigger-based: "Saw you're hiring 3 SDRs — usually means..."
   - Problem-based: a specific pain their role owns.
   - Peer proof: "We helped {similar company} {specific result}."
   - Insight: a useful observation about their site/product/market.
3. **Write email 1 (50–90 words):**
   - Subject: 2–4 words, lowercase-looking, internal-sounding ("sdr ramp time", "question about {topic}"). No clickbait.
   - First line: personalized and relevant to the problem — not flattery ("loved your post!").
   - Problem + consequence in one or two sentences.
   - Credibility: one proof point with a number.
   - Soft CTA: interest-based question ("Worth a quick look?", "Open to seeing how?") rather than "Book 30 minutes".
4. **Follow-ups:** each adds something new — a case study, a different pain, a resource, a short loom — never "just bumping this". Typical cadence: day 1, 3, 7, 12, 18; final "break-up" email that closes the loop politely.
5. **Multichannel (optional):** LinkedIn profile view/connection between emails 1 and 2; call for high-value accounts.
6. **Personalization at scale:** define variables (trigger, recent initiative, tech used, relevant customer) and the research rule for each (source + fallback when missing). Never fake personalization (e.g., invented compliments).
7. **Compliance.** Identify the sender, honor opt-outs immediately, include a simple way to opt out. Rules differ by country (e.g., the EU's GDPR and national ePrivacy laws treat B2B prospecting differently from country to country; CAN-SPAM in the US). Add a note: "Not legal advice — confirm your outbound practices with counsel for your target countries."
8. **Measure:** positive reply rate is the main KPI (opens are unreliable). Test one variable at a time with at least ~200 sends per variant before concluding.

## Output format
Use \`templates/sequence.md\`: sequence overview table (step, day, channel, goal), each email (subject, body with {variables}), angle variants, personalization rules, deliverability checklist, test plan.

## Quality checklist
- Email 1 under 90 words, readable on a phone without scrolling.
- One ask per email; no attachments or multiple links in email 1.
- Each follow-up adds new value.
- No false claims (fake "Re:" subjects, invented referrals).

## Pitfalls to avoid
- Talking about yourself in the first 2 sentences.
- Images, heavy HTML, link-shorteners — deliverability killers.
- Sending to unverified lists or scraping personal emails.
- Scaling volume before positive reply rate is proven on a small batch.
`,
    files: [
      {
        path: "templates/sequence.md",
        content: `# Outbound sequence — {persona} at {ICP}

| Step | Day | Channel | Goal |
|---|---|---|---|
| 1 | 1 | Email | Open conversation with trigger/problem |
| 2 | 3 | LinkedIn | Connect (no pitch) |
| 3 | 4 | Email | New angle + proof |
| 4 | 8 | Email | Resource / insight |
| 5 | 13 | Email | Case study |
| 6 | 19 | Email | Break-up |

## Email 1
Subject: {2-4 words}
{first_line_personalized}
{problem their role owns} — {consequence}.
We help {peer companies} {result with number}.
{soft CTA question}
{signature}

## Email 3
Subject: re: {topic}
{new angle in 1 sentence}. {proof}. {CTA}

## Email 4
{useful resource or insight, no ask beyond "want it?"}

## Email 5
{mini case study: situation -> action -> result}. {CTA}

## Email 6 (break-up)
Haven't heard back, so I'll assume {topic} isn't a priority right now. If that changes, {how to reach}. Either way, good luck with {their initiative}.

## Personalization rules
- {trigger}: source = {jobs page / news / funding DB}; fallback = {industry-level problem line}
- {recent_initiative}: source = {LinkedIn posts last 30 days}; fallback = {omit sentence}

## Deliverability
- [ ] Secondary domain, SPF/DKIM/DMARC pass
- [ ] Mailboxes warmed 2-4 weeks, gradual ramp
- [ ] List verified, bounce rate under 2%
- [ ] Unsubscribe / opt-out handling
- [ ] Plain text, no images, max 1 link after email 1
`,
      },
    ],
  },
  {
    slug: "meta-google-ad-copy-generator",
    title: "Meta & Google Ads Copy Generator",
    category: "marketing",
    tagline: "Platform-compliant ad copy at scale: RSAs, Meta primary text and hooks, with a length linter.",
    description:
      "Generates high-performing ad copy for Google Ads (responsive search ads: 15 headlines, 4 descriptions, paths) and Meta Ads (primary text, headlines, descriptions, hooks for video), structured by angle and funnel stage, with an included linter that checks character limits and common policy issues. Use when the user asks for ad copy, Google Ads headlines, RSA assets, Facebook or Instagram ad text, ad variations, or creative testing ideas.",
    tools: ["Google Ads", "Meta Ads Manager", "Python", "Google Sheets"],
    tags: ["ads", "ppc", "google ads", "meta ads", "copywriting", "paid social"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Complete RSA asset set per ad group (15 headlines, 4 descriptions, paths)",
      "Meta ad variants by angle (primary text, headline, description, CTA)",
      "Video hook scripts for the first 3 seconds",
      "Linted CSV ready to upload or paste",
    ],
    examplePrompts: [
      "Write Google RSA headlines for our 'project management software' ad group",
      "Create 10 Meta ad variations for our skincare launch",
      "Check these ads for character limits before upload",
    ],
    publishedAt: "2026-03-02",
    body: `# Meta & Google Ads Copy Generator

Search ads answer an intent the user typed; social ads interrupt a scroll and must earn attention. Write them differently. For both, structure variations by angle so tests teach you something, and respect platform limits and policies so nothing gets disapproved.

## When to use
- New campaigns, ad refreshes (creative fatigue), angle testing, or bulk asset creation.

## Inputs to gather
1. Product/offer, price, promotion (with real dates), USP, proof points.
2. Audience/persona and funnel stage (cold, warm/retargeting, existing customers).
3. For Google: keywords per ad group, landing page URL.
4. For Meta: format (single image, carousel, video, Reels), placements.
5. Brand voice constraints and forbidden claims (regulated industries: health, finance, legal — extra care).

## Workflow
1. **Define 4–6 angles:** outcome, pain, social proof, offer/price, objection-buster, identity ("for busy founders"), comparison, urgency (only if real).
2. **Google responsive search ads (RSA):**
   - Up to 15 headlines (max 30 characters each), up to 4 descriptions (max 90 characters), 2 display paths (max 15 characters each).
   - Headline mix: 3–4 with the keyword theme (relevance), 3 benefits, 2 proof, 2 offer/price, 2 CTA, 1–2 brand. Each headline must make sense alone and in any combination.
   - Pin only when necessary (legal text, brand) — pinning reduces combinations.
   - Descriptions: benefit + proof + CTA; one per angle.
   - Policy basics: no exclamation mark in headlines, no excessive capitalization or gimmicky punctuation, claims must be supported on the landing page.
3. **Meta ads:**
   - Primary text: first ~125 characters are what most placements show before "See more" — hook there. Optional longer body for warm audiences.
   - Headline: short (around 40 characters recommended), benefit or offer.
   - Description: optional, often hidden — do not rely on it.
   - Video hooks: first 3 seconds must state the pain/outcome visually and in text overlay (many watch muted). Provide 3 hook variants per concept.
   - Personal attributes policy: do not assert or imply personal characteristics of the viewer ("Are you depressed?", "Other overweight people...").
4. **Message match:** each ad's promise must be visible on the landing page above the fold.
5. **Lint** with \`scripts/ad_lint.py ads.csv\` (columns: platform, field, text). It checks limits and flags exclamation marks in Google headlines, all-caps words, and duplicate assets.
6. **Test plan:** in Google, let RSAs rotate and judge asset performance labels over weeks; in Meta, test angles as separate ads in one ad set (or use dynamic creative), one variable at a time, with enough spend per variant to reach meaningful conversion counts before deciding.

## Output format
1. Angle map table: Angle | Insight | Example line.
2. Google: per ad group, a table of headlines (with character counts) and descriptions, paths, suggested pins.
3. Meta: per concept, primary text (short + long), headline, CTA button, creative direction, 3 video hooks.
4. CSV for linting/upload.

## Quality checklist
- All assets within limits (linter passes).
- Each Google headline works standalone.
- Every claim supported on the landing page; promotions have real end dates.
- Regulated categories reviewed against platform policies (health, finance, employment, housing, credit, politics).

## Pitfalls to avoid
- 15 near-identical headlines (RSAs need diversity).
- Clickbait hooks the landing page does not pay off (hurts conversion and quality).
- Before/after imagery or claims prohibited for some categories on Meta.
- Fake scarcity ("only 2 left") — misleading and often illegal.

## Example
Ad group "project management software", angle = outcome:
- Headlines: "Project Management Software" (27), "Ship Projects 2x Faster" (only if proven), "Free for Teams Up to 5" (22), "Rated 4.8 by 3,000 Teams" (24, if true), "Start Free in 2 Minutes" (23).
- Description: "Plan, track and ship work in one place. Templates for every team. Start free today." (82)
`,
    files: [
      {
        path: "scripts/ad_lint.py",
        content: `#!/usr/bin/env python3
"""Lint ad copy for length limits and common policy issues.

Input CSV columns: platform (google|meta), field, text
  google fields: headline (30), description (90), path (15)
  meta fields:   primary_text (125 visible, soft), headline (40 soft), description (30 soft)
Usage:
  python ad_lint.py ads.csv
Standard library only. Soft limits = recommendations (warning), hard limits = errors.
"""
import csv
import sys
from collections import Counter

HARD = {("google", "headline"): 30, ("google", "description"): 90, ("google", "path"): 15}
SOFT = {("meta", "primary_text"): 125, ("meta", "headline"): 40, ("meta", "description"): 30}


def caps_words(text):
    return [w for w in text.split() if len(w) > 3 and w.isalpha() and w.isupper()]


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: ad_lint.py ads.csv")
    with open(sys.argv[1], newline="", encoding="utf-8") as fh:
        rows = list(csv.DictReader(fh))
    errors = warnings = 0
    seen = Counter((r["platform"].lower(), r["field"].lower(), r["text"].strip().lower()) for r in rows)
    for i, row in enumerate(rows, start=2):
        platform, field, text = row["platform"].lower(), row["field"].lower(), row["text"].strip()
        key = (platform, field)
        n = len(text)
        if key in HARD and n > HARD[key]:
            errors += 1
            print(f"ERROR line {i}: {platform} {field} is {n} chars (max {HARD[key]}): {text}")
        if key in SOFT and n > SOFT[key]:
            warnings += 1
            print(f"WARN  line {i}: {platform} {field} is {n} chars (recommended {SOFT[key]}): {text[:60]}...")
        if platform == "google" and field == "headline" and "!" in text:
            errors += 1
            print(f"ERROR line {i}: exclamation mark not allowed in Google headlines: {text}")
        if platform == "google" and field == "description" and text.count("!") > 1:
            warnings += 1
            print(f"WARN  line {i}: more than one exclamation mark in description: {text}")
        caps = caps_words(text)
        if caps:
            warnings += 1
            print(f"WARN  line {i}: all-caps words may be disapproved: {', '.join(caps)}")
        if seen[(platform, field, text.lower())] > 1:
            warnings += 1
            print(f"WARN  line {i}: duplicate asset: {text}")
    print(f"{len(rows)} assets checked: {errors} errors, {warnings} warnings")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "product-positioning-workshop",
    title: "Product Positioning Workshop",
    category: "marketing",
    tagline: "Find the market frame where your product obviously wins — then turn it into messaging.",
    description:
      "Runs a structured positioning workshop inspired by the competitive-alternatives method popularized by April Dunford: identifies best-fit customers, real competitive alternatives, unique attributes, the value they enable, the right market category and relevant trends, then converts it into a positioning statement, messaging hierarchy and sales narrative. Use when the user asks about positioning, differentiation, messaging, value proposition, category design or why prospects do not get the product.",
    tools: ["Notion", "Miro", "Google Docs", "Gong"],
    tags: ["positioning", "messaging", "strategy", "product marketing", "value proposition"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Positioning canvas: alternatives, unique attributes, value, best-fit customers, category",
      "Positioning statement and one-liner variants",
      "Messaging hierarchy (pillars, proof, objections)",
      "Sales narrative outline for decks and demos",
    ],
    examplePrompts: [
      "Help us reposition our analytics tool, prospects think we're 'just another dashboard'",
      "Run a positioning workshop for our B2B scheduling SaaS",
      "What market category should we claim?",
    ],
    publishedAt: "2026-04-01",
    body: `# Product Positioning Workshop

Positioning defines how a product is the best in the world at delivering some value that a well-defined set of customers cares a lot about. It is the context that makes the product's value obvious. This workshop follows the sequence of the competitive-alternatives approach described in April Dunford's book "Obviously Awesome" (summarized in our own words; read the book for the full method): start from what customers would do without you, not from a blank page.

## When to use
- Prospects misunderstand the product or compare it with the wrong competitors.
- Long sales cycles, low win rates against "do nothing", or a new product/market expansion.
- Before rewriting the website, pitch deck or sales narrative.

## Inputs to gather
1. Product description and feature list; pricing.
2. Your happiest customers (5–10): who they are, why they bought, what they used before, results.
3. Lost deals and churned customers with reasons.
4. Sales call recordings/notes (Gong, Chorus) if available.
5. Competitors as named by customers (not only the ones the team fears).

## Workflow
Run the steps in order — each depends on the previous one.
1. **Best customers first.** Identify the customers who bought fastest, got most value and stay longest. Everything is anchored on them.
2. **Competitive alternatives.** What would those customers do if the product did not exist? Include non-software alternatives: spreadsheets, an intern, an agency, doing nothing, an adjacent tool. List them as customers describe them.
3. **Unique attributes.** Capabilities you have that the alternatives lack: features, delivery model, expertise, business model, data. Be factual: "native two-way sync with Salesforce" not "easy to use".
4. **Value (and proof).** For each attribute, ask "so what?" until you reach a customer outcome, then attach proof (metric, story, third-party validation). Group into 2–4 value themes.
5. **Best-fit customer characteristics.** Who cares a lot about those value themes? Define observable characteristics (team size, tech stack, triggers, maturity) so sales and marketing can target them.
6. **Market category.** Choose the frame of reference that makes the value obvious and sets the right assumptions. Options: compete head-on in an existing category (you must be clearly better on key criteria), carve a subsegment ("CRM for agencies"), or create a new category (expensive; only with strong resources and a real shift). Test: when you say "We are a {category}", do prospects assume the right competitors, features and price?
7. **Relevant trends (optional).** A trend that makes the value urgent now (regulation, platform shift, AI capability). Use only if it genuinely connects.
8. **Translate into messaging.**
   - Positioning statement (internal): For {best-fit customers} who {need/trigger}, {product} is a {category} that {key value}. Unlike {main alternative}, we {unique attributes}.
   - One-liner (external): 10–15 words, category + value.
   - Messaging pillars = value themes, each with proof points and a feature list underneath.
   - Objections and responses, grounded in alternatives.
9. **Sales narrative:** problem/insight → how alternatives fail → our approach (category + value themes) → proof → demo of differentiated value → next steps.
10. **Validate** with 5+ customer and prospect conversations; watch whether they repeat your framing in their own words.

## Output format
1. Positioning canvas table (alternatives, unique attributes, value + proof, best-fit customers, category, trend).
2. Positioning statement + 3 one-liner options.
3. Messaging hierarchy: pillars → proof → features.
4. Objection table.
5. Sales narrative outline (slide by slide).

## Quality checklist
- Alternatives come from customers' words.
- Every value claim has proof.
- Category choice tested against prospect assumptions.
- Best-fit customers defined by observable characteristics.

## Pitfalls to avoid
- Starting with the tagline.
- Positioning for everyone to avoid excluding anyone.
- Claiming "category creation" for a feature.
- Copying the book's text into deliverables — keep the method, write original material.
`,
  },
  {
    slug: "product-hunt-launch-playbook",
    title: "Product Hunt Launch Playbook",
    category: "marketing",
    tagline: "A day-by-day launch plan, assets and copy for a top-of-the-day Product Hunt launch.",
    description:
      "Plans a complete Product Hunt launch: timing, hunter and maker setup, listing assets (tagline, description, gallery, first comment, video), community preparation, launch-day hour-by-hour schedule within Product Hunt's rules, multi-channel amplification and post-launch follow-up. Use when the user asks to launch on Product Hunt, prepare a PH listing, write a maker comment, or plan a startup launch day.",
    tools: ["Product Hunt", "X", "LinkedIn", "Slack", "Loops"],
    tags: ["product hunt", "launch", "startup", "go-to-market", "community"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "6-week launch timeline with owners",
      "Complete listing copy: name, tagline, description, first comment, gallery captions",
      "Launch-day hour-by-hour run sheet",
      "Supporter messages for email, Slack communities and social",
    ],
    examplePrompts: [
      "We launch on Product Hunt in 4 weeks — build the full plan",
      "Write our Product Hunt tagline, description and maker comment",
      "What should we do hour by hour on launch day?",
    ],
    publishedAt: "2026-05-19",
    body: `# Product Hunt Launch Playbook

A Product Hunt launch is a one-day concentration of attention. Results come from preparation (an audience that cares, a clear listing, a compelling demo) and from engaging genuinely all day. Follow Product Hunt's community guidelines: ask people to check out the launch and share feedback — do not ask for upvotes directly, buy votes or use vote rings; Product Hunt detects and penalizes these.

## When to use
- Launching a new product, major version, or new feature set.
- Preparing listing copy and the launch-day plan.

## Inputs to gather
1. Product, target users, what is new, pricing and any launch offer.
2. Launch date candidates; team members available that day and their time zones.
3. Existing audience: email list size, social followers, communities, customers, beta users.
4. Assets available: demo video, screenshots, logo, founder story.

## Workflow
1. **Timing.** Product Hunt's daily cycle starts at 12:01 a.m. Pacific Time; launching at the start of the day maximizes time on the homepage. Weekdays bring more traffic and more competition; weekends bring less of both — choose based on your audience size. Avoid dates with major tech events or holidays for your audience.
2. **6 weeks out:** create/refresh maker profiles (real activity on PH helps credibility), decide self-hunting vs a hunter (self-hunting is fine; a hunter helps mainly through their audience), create an "upcoming" page to collect followers.
3. **4 weeks out — listing assets** (use \`templates/launch-kit.md\`):
   - Name + tagline (short, concrete: what it is and for whom; avoid buzzwords).
   - Description: problem, solution, 3 key features, who it is for, launch offer.
   - Gallery: first image is the hook (clear value statement + product UI); 4–8 images showing the main workflow; a 30–90 second demo video.
   - Maker first comment: who you are, why you built it, what is new, the special offer, and a specific question to spark discussion.
4. **3–2 weeks out — warm the community:** list supporters (customers, beta users, friends, communities you actively belong to); give them a heads-up with the date; prepare personalized messages. Prepare a launch offer for PH users.
5. **Launch day run sheet:**
   - 00:01 PT: publish; post maker comment immediately.
   - First hours: notify closest supporters personally (DMs > mass blasts), then email list, then social posts, then communities where self-promotion is allowed.
   - All day: reply to every comment within ~15 minutes with substance; thank, answer, ask follow-ups. Rotate team shifts across time zones.
   - Midday PT: second wave of posts (behind-the-scenes, demo clips, milestones).
   - Evening: thank-you post; never stop answering comments.
6. **Product readiness:** onboarding works for a traffic spike, landing page has a PH-specific welcome/offer, analytics with UTM tags, support coverage.
7. **After launch:** follow up with every commenter, email new signups, publish a launch recap, add the PH badge if you placed well, and reuse feedback for the roadmap.

## Output format
1. Timeline table (week, task, owner, status).
2. Listing copy: tagline options (5), description, first comment, gallery captions, video script outline.
3. Launch-day run sheet (time PT, local time, action, owner).
4. Message templates: email, personal DM, LinkedIn post, X thread, community post.
5. Success metrics: signups, activation, comments, followers, revenue — not only rank.

## Quality checklist
- No message asks for upvotes; all ask to check it out and give feedback.
- Tagline understandable by a stranger in 5 seconds.
- Demo shows the core value within the first 10 seconds.
- Team coverage for comment replies for the full 24 hours.

## Pitfalls to avoid
- Launching with a waitlist only (visitors want to try now).
- Mass-messaging strangers or buying engagement.
- Spending all preparation on the video and none on the audience.
- Judging success solely by rank instead of qualified signups.

## Example
Product: a screenshot-annotation tool for developers.
- Tagline options: "Annotate screenshots right inside your pull requests" / "Visual bug reports in one keystroke".
- First comment hook: "I'm Sam, I spent two years pasting blurry screenshots into GitHub issues. So we built..." followed by 3 bullets, a 3-month Pro offer for the PH community, and the question "What's the most annoying part of reporting UI bugs on your team?"
- Supporter list: 140 beta users (personal email), 2 developer Slack communities where launch posts are allowed, founders' X and LinkedIn audiences.
`,
    files: [
      {
        path: "templates/launch-kit.md",
        content: `# Product Hunt launch kit — {product}

## Listing
Name: {product}
Tagline options (concrete, for whom, no buzzwords):
1. ...
2. ...
Description (up to ~260 chars): {problem} -> {solution}. {feature 1}, {feature 2}, {feature 3}. Free for {who} / {launch offer}.
Topics: {3 relevant topics}

## Gallery
1. Hook image: "{value statement}" + main UI
2. Workflow step 1 ...
3. Workflow step 2 ...
4. Key differentiator ...
5. Social proof / integrations ...
Video (30-90 s): hook (0-5 s) -> problem -> demo -> result -> offer

## Maker first comment
Hey Product Hunt! I'm {name}, {role} of {product}.
{Why we built it - 2 sentences, a real story}.
{What it does - 3 bullets}.
{Launch offer for the PH community}.
{Specific question}: we'd love your feedback on {X}.

## Supporter messages
Personal DM: Hey {name}, we just launched {product} on Product Hunt today — since you {context}, I'd really value your honest feedback in the comments: {link}
Email subject: We're live on Product Hunt today
Social post: Today we're launching {product} on Product Hunt. {one-line value}. {what's special}. Would love your feedback: {link}

## Launch-day run sheet (PT)
| Time | Action | Owner |
|---|---|---|
| 00:01 | Publish + first comment | |
| 00:15 | DMs to closest supporters | |
| 06:00 | Email list + LinkedIn + X | |
| 09:00 | Community posts (where allowed) | |
| 12:00 | Second wave content | |
| 18:00 | Thank-you post | |
| All day | Reply to every comment within 15 min | |
`,
      },
    ],
  },
  {
    slug: "newsletter-growth-engine",
    title: "Newsletter Growth Engine",
    category: "marketing",
    tagline: "Write newsletters people open and forward — and build the system that grows the list.",
    description:
      "Designs and writes newsletters that build an audience: positioning and format, issue templates, subject lines and preview text, writing rhythm, plus growth loops (lead magnets, referrals, cross-promotions, social repurposing) and metrics. Use when the user asks to start or grow a newsletter, write a newsletter issue, improve open or click rates, or set up Beehiiv, Substack, Kit or Mailchimp content.",
    tools: ["Beehiiv", "Substack", "Kit", "Mailchimp", "SparkLoop"],
    tags: ["newsletter", "email marketing", "audience growth", "content", "subject lines"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Newsletter positioning: audience, promise, format and cadence",
      "Reusable issue template and 10 subject line + preview text pairs",
      "Growth plan with 3–5 acquisition loops",
      "Metrics dashboard definition and benchmarks to track",
    ],
    examplePrompts: [
      "Help me start a weekly newsletter for freelance designers",
      "Write this week's issue from these 5 links and notes",
      "Our open rate dropped to 25%, what should we change?",
    ],
    publishedAt: "2026-06-23",
    body: `# Newsletter Growth Engine

A newsletter grows when it makes a specific promise to a specific reader and keeps it every issue, and when every issue contains something worth forwarding. Writing and growth are one system: the format determines what can be shared, and the growth loops determine who arrives.

## When to use
- Starting a newsletter, writing issues, reviving a stalled list, or building growth loops.

## Inputs to gather
1. Audience (as narrow as possible), the author's credibility, and the business goal (sponsorships, product sales, leads, community).
2. Platform (Beehiiv, Substack, Kit, Mailchimp), current list size, open and click rates, cadence.
3. Content raw material: notes, links, experiences, data.

## Workflow
1. **Positioning.** One promise sentence: "Every {cadence}, {audience} get {specific value} in {time to read}." Pick a format archetype: curated links with commentary, one deep essay, tactical how-to, news analysis, behind-the-scenes. Consistency beats variety.
2. **Issue template** (adapt per archetype):
   - Subject line + preview text (they work as a pair; preview completes or extends the subject).
   - Opening hook: 1–3 sentences, a story, a surprising fact, or the main takeaway.
   - Main section: the core value (one idea, deeply useful).
   - Secondary sections: quick hits, tool of the week, reader question.
   - One clear CTA (reply, share, product) — reply prompts also help deliverability signals.
   - Footer: referral link, archive link, unsubscribe.
3. **Subject lines:** specific > clever; 30–50 characters render well on mobile; curiosity gaps must be paid off; avoid spam-trigger formatting (all caps, many exclamation marks). Write 5 options per issue; A/B test when the platform supports it.
4. **Writing rules:** conversational, short paragraphs (1–3 sentences), one idea per section, concrete examples, a personal voice. Cut throat-clearing intros.
5. **Growth loops** (pick 3–5):
   - Lead magnet tied to the newsletter's promise (template, checklist, mini-course).
   - Referral program with milestone rewards (Beehiiv and SparkLoop support this).
   - Social repurposing: each issue → 3–5 posts with a subscribe CTA.
   - Cross-promotions/recommendations with similar-size newsletters.
   - SEO: public web archive for evergreen issues.
   - Paid acquisition only once you know subscriber value.
6. **List health:** double opt-in where deliverability is a concern, welcome email setting expectations, remove or re-engage subscribers inactive for 90+ days, monitor spam complaints. Note: Apple Mail Privacy Protection inflates open rates; use clicks and replies as more reliable engagement signals.
7. **Measure weekly:** subscribers gained by source, click rate, reply count, unsubscribe rate per issue, referral share. Monthly: retention cohorts, revenue per subscriber.

## Output format
1. Positioning card (promise, audience, archetype, cadence, CTA).
2. Issue draft in the template with 5 subject/preview pairs.
3. Growth plan table: Loop | Setup steps | Expected effort | KPI.
4. Welcome email.

## Quality checklist
- Every issue delivers the promise within the first scroll.
- One primary CTA per issue.
- Subject lines honest; the body pays off the hook.
- Compliance: consent-based list, working unsubscribe, sender identification.

## Pitfalls to avoid
- Buying lists (illegal in many jurisdictions and destroys deliverability).
- Changing format every week.
- Writing about yourself instead of the reader's problem.
- Over-relying on open rates as the main KPI.

## Example
Promise: "Every Tuesday, freelance designers get one pricing or client tactic they can use this week — 4-minute read."
Subject/preview pair: "The 3-tier quote that wins" / "How I raised my average project from 2k to 3.5k without losing clients" (only if true for the author).
Growth loops chosen: a free "client proposal template" lead magnet promoted in every LinkedIn post; a referral program (3 referrals = pricing calculator spreadsheet, 10 = a 30-minute portfolio review); a monthly recommendation swap with two design newsletters of similar size; a public archive of the 20 most evergreen issues for search traffic.
Weekly review: subscribers by source, click rate on the main tactic link, number of replies, unsubscribes per issue — kill or change any section that gets no clicks for 4 issues in a row.
`,
  },
  {
    slug: "brand-voice-guide-builder",
    title: "Brand Voice Guide Builder",
    category: "marketing",
    tagline: "Turn scattered copy into a usable brand voice guide that keeps every writer (and AI) on-brand.",
    description:
      "Creates a practical brand voice and tone guide from existing content and brand strategy: voice attributes with do and don't examples, tone shifts by context, vocabulary and banned words, grammar and formatting rules, before/after rewrites, and a reusable AI writing prompt. Use when the user asks for a brand voice guide, tone of voice, style guide, copy guidelines, or wants AI-generated content to sound like their brand.",
    tools: ["Notion", "Google Docs", "Frontify", "Grammarly", "Writer"],
    tags: ["brand voice", "tone of voice", "style guide", "copywriting", "branding"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: [
      "3–4 voice attributes with 'this, not that' spectrum and examples",
      "Tone map for 8+ contexts (onboarding, errors, sales, support, social)",
      "Vocabulary list: preferred terms, banned words, product naming rules",
      "Reusable system prompt for AI writing tools",
    ],
    examplePrompts: [
      "Build a brand voice guide from our website and these 10 emails",
      "Our copy sounds different on every channel — create a tone of voice guide",
      "Write a system prompt so ChatGPT and Claude write in our brand voice",
    ],
    publishedAt: "2026-08-11",
    body: `# Brand Voice Guide Builder

A voice guide is useful only if a new writer can produce on-brand copy after reading it for 10 minutes. That requires concrete examples, contrasts and rules — not adjectives like "friendly and professional" which describe every brand.

## When to use
- Inconsistent copy across channels or writers; onboarding writers/agencies; scaling content with AI.
- Rebrands or new product lines.

## Inputs to gather
1. Brand strategy elements if they exist: mission, audience, positioning, personality.
2. 10–30 samples of existing copy the team considers good — and a few considered bad.
3. Audience descriptions and how customers talk (reviews, support tickets).
4. Competitors' voices (to differentiate).
5. Channels where the guide will be used.

## Workflow
1. **Analyze samples.** For the "good" samples, extract patterns: sentence length, person (we/you), formality, humor, jargon level, punctuation habits, how claims are made. For "bad" samples, name what is off.
2. **Define 3–4 voice attributes** that are true, distinctive and usable. Format each as "X, not Y" to show the boundary: "Confident, not arrogant", "Plain-spoken, not simplistic", "Playful, not silly". For each attribute provide: what it means, why it fits the audience, do/don't list, and two example sentence pairs (on-brand vs off-brand).
3. **Voice spectrum sliders** (1–5): formal ↔ casual, serious ↔ funny, respectful ↔ irreverent, enthusiastic ↔ matter-of-fact — with the brand's position and a sample at that level. (These four dimensions come from widely used tone-of-voice research by Nielsen Norman Group.)
4. **Tone map.** Voice stays constant; tone adapts to the reader's emotional state. Cover at least: marketing headline, onboarding, product UI microcopy, error messages, billing/payment issues, support replies to angry customers, social media, legal/security notices. For each: reader state, tone adjustment, example.
5. **Vocabulary.** Preferred terms (customers not users? workspace not account?), banned words (buzzwords, internal jargon, words with negative connotations), product and feature naming and capitalization, inclusive language rules.
6. **Mechanics.** Capitalization of headings (sentence case vs title case), numbers, dates, contractions, emoji policy, exclamation marks, Oxford comma, spelling variant (US/UK).
7. **Before/after rewrites.** 5–8 real pieces of their copy rewritten — the most persuasive part of any guide.
8. **AI prompt.** Compress the guide into a system prompt (voice attributes, rules, banned words, 3 examples) for AI writing tools, plus a checklist for human review of AI output.
9. **Rollout.** One-page cheat sheet, a review checklist for editors, owner for updates.

## Output format
Use \`templates/voice-guide.md\`. Deliver the full guide, the one-page cheat sheet and the AI system prompt.

## Quality checklist
- Every attribute has on-brand and off-brand examples.
- Attributes are distinct from top competitors' voices.
- Tone map covers sensitive moments (errors, billing, apologies).
- The guide can be applied without asking the author questions.

## Pitfalls to avoid
- Generic attributes ("innovative, customer-centric").
- 40-page guides nobody reads — keep the cheat sheet to one page.
- Humor in error messages or billing problems.
- Forgetting localization: voice rules may need adaptation per language.

## Example
Attribute: "Plain-spoken, not simplistic".
- Off-brand: "Leverage our cutting-edge synergy platform to empower your workflows."
- On-brand: "Send invoices in two clicks. Get paid faster. That's it."
Tone map, payment failed: reader feels anxious → tone calm and direct → "Your card was declined, so your plan is paused. Update your card and everything comes back exactly as you left it — nothing is deleted."
Banned words: leverage, synergy, seamless, revolutionary, "simply" (implies the reader is slow if they struggle).
AI prompt excerpt: "Write as Acme. Short sentences. Second person. Concrete numbers over adjectives. Never use the banned words list. No exclamation marks except in celebration moments (first invoice paid)."
`,
    files: [
      {
        path: "templates/voice-guide.md",
        content: `# {Brand} voice & tone guide

## Who we're talking to
{Audience in 2-3 sentences, how they feel when they meet us}

## Voice attributes
### 1. {Attribute}, not {opposite extreme}
What it means: ...
Do: ... | Don't: ...
On-brand: "..."
Off-brand: "..."

### 2. ...
### 3. ...

## Voice spectrum (1-5)
Formal 1 2 3 4 5 Casual -> {n}: "{example}"
Serious 1 2 3 4 5 Funny -> {n}
Respectful 1 2 3 4 5 Irreverent -> {n}
Matter-of-fact 1 2 3 4 5 Enthusiastic -> {n}

## Tone map
| Context | Reader feels | Tone | Example |
|---|---|---|---|
| Homepage | curious | confident, clear | |
| Onboarding | hopeful, impatient | encouraging, brief | |
| Error message | frustrated | calm, helpful, no jokes | |
| Payment failed | anxious | direct, reassuring | |
| Angry support ticket | upset | empathetic, accountable | |
| Social | relaxed | playful within limits | |

## Vocabulary
Use: ... | Instead of: ...
Never use: ...
Product names: ...

## Mechanics
Headings: sentence case · Numbers: numerals from 10 (or always) · Contractions: yes/no · Emoji: ... · Spelling: US/UK

## Before / after
Before: "..."
After: "..."

## AI system prompt
You write as {Brand}. Voice: {attributes with one-line definitions}. Rules: {top 8 rules}. Never use: {banned words}. Examples of on-brand copy: {3 examples}. Before answering, check the output against these rules.
`,
      },
    ],
  },
  {
    slug: "saas-onboarding-email-flows",
    title: "SaaS Onboarding & Lifecycle Email Flows",
    category: "marketing",
    tagline: "Behavior-triggered onboarding, trial conversion and win-back emails that move users to activation.",
    description:
      "Designs lifecycle email programs for SaaS and apps: welcome and onboarding sequences driven by activation milestones, trial-to-paid conversion, feature adoption, re-engagement and win-back flows, with triggers, timing, branching logic, copy for every email and measurement. Use when the user asks for onboarding emails, drip campaigns, trial conversion emails, lifecycle marketing, activation emails or setting up Customer.io, Loops, Intercom or HubSpot workflows.",
    tools: ["Customer.io", "Loops", "Intercom", "HubSpot", "Braze"],
    tags: ["email marketing", "onboarding", "lifecycle", "saas", "activation", "retention"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: [
      "Lifecycle map with triggers, exit conditions and branches",
      "Copy for every email (subject, preview, body, CTA)",
      "Event tracking plan needed to power the flows",
      "KPI framework per flow",
    ],
    examplePrompts: [
      "Write a 14-day trial onboarding sequence for our analytics SaaS",
      "Our trial-to-paid is 6% — design emails that help users activate",
      "Create a win-back flow for churned customers",
    ],
    publishedAt: "2026-09-29",
    body: `# SaaS Onboarding & Lifecycle Email Flows

Lifecycle emails work when they are triggered by what a user did or did not do, and when each email pushes toward one next action that delivers value. Time-based drips that ignore behavior send "Have you tried X?" to people who use X daily.

## When to use
- New signup onboarding, free trial conversion, freemium upgrade, feature adoption, re-engagement, win-back.

## Inputs to gather
1. Product, plans, trial length, pricing.
2. Activation definition: the action(s) correlated with retention (e.g., "created a project and invited a teammate within 7 days"). If unknown, propose candidates to validate with data.
3. Key events tracked (signup, onboarding steps, core actions, payment) and the email/automation tool.
4. Personas or signup segments (role, use case, company size).
5. Current metrics: activation rate, trial conversion, churn.

## Workflow
1. **Map the journey to milestones:** signup → setup complete → first value ("aha") → habit (repeated use) → upgrade → expansion. For each milestone define the event that proves it.
2. **Design flows:**
   - Welcome (immediate): one action — the first setup step. Plain, personal tone from a real person.
   - Onboarding (days 1–7): each email triggered by the missing next milestone; exit the user from a branch as soon as they complete the step.
   - Trial conversion: value recap based on usage ("You've created 12 reports"), objection handling (price, security, team buy-in), reminder 3 days and 1 day before trial end, clear end-of-trial message.
   - Feature adoption: triggered when users who would benefit have not used a key feature after N sessions.
   - Re-engagement: no login for 14+ days (adjust to natural usage frequency).
   - Win-back: 30/60/90 days after churn, with what is new and an easy way back.
3. **Rules:** one goal and one CTA per email; deep link to the exact place in the product; suppress marketing emails during critical onboarding; frequency cap (e.g., max one lifecycle email per day across flows); transactional emails (receipts, password) stay separate from marketing.
4. **Copy for each email:** subject (personal, specific), preview text, body under ~150 words for action emails, CTA button + text link, P.S. for a secondary point (often a reply invitation).
5. **Personalization:** by persona/use case selected at signup (different first-value paths), and by usage data.
6. **Tracking plan:** list required events and properties (name, trigger, properties), so engineering can implement before launch.
7. **Measure:** per email — click rate and, more importantly, milestone completion rate within 48 hours vs a holdout group; per flow — activation rate, trial conversion, retention at day 30.
8. **Compliance:** marketing emails need consent where required and an unsubscribe; onboarding emails tied to the service may be treated differently depending on jurisdiction — check with counsel (not legal advice).

## Output format
1. Lifecycle map (table): Flow | Trigger | Exit condition | Emails | Goal metric.
2. Each email: name, trigger/delay, condition, subject, preview, body, CTA, deep link.
3. Event tracking plan table.
4. Testing roadmap (e.g., test plain-text founder email vs designed template for welcome).

## Quality checklist
- Every onboarding email has an exit condition tied to behavior.
- No email asks for more than one action.
- Trial end communication is clear about what happens (downgrade, data retention, billing).
- Holdout group defined to measure real impact.

## Pitfalls to avoid
- Feature tours in email 1 (list of 10 features = no action).
- Emails that keep coming after the user completed the step.
- Guilt-trip or dark-pattern copy for cancellations.
- Measuring success by opens.

## Example
Trigger: signed up, no project created after 24 h → Subject: "Your first report in 3 minutes" · Body: one-sentence benefit, 3-step mini guide, button "Create my first report" deep-linking to the template gallery · Exit: project_created event.
`,
  },
  {
    slug: "marketing-ab-test-planner",
    title: "Marketing A/B Test Planner",
    category: "marketing",
    tagline: "Plan experiments that reach real conclusions: hypotheses, sample sizes, duration and readouts.",
    description:
      "Plans and analyzes marketing and CRO experiments: prioritizes test ideas (ICE/PIE), writes falsifiable hypotheses, calculates required sample size and duration with an included script, defines guardrail metrics and stopping rules, and interprets results without peeking errors. Use when the user asks to A/B test a landing page, email, ad or pricing page, calculate sample size, decide if a test is significant, or build a CRO roadmap.",
    tools: ["VWO", "Optimizely", "PostHog", "Google Analytics 4", "Python"],
    tags: ["ab testing", "cro", "experimentation", "statistics", "conversion"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Prioritized experiment backlog with ICE scores",
      "Test plan per experiment: hypothesis, metrics, sample size, duration",
      "Sample size and significance calculations (script included)",
      "Readout template with decision and learnings",
    ],
    examplePrompts: [
      "How many visitors do I need to detect a 10% lift on a 3% conversion rate?",
      "Plan a CRO test roadmap for our pricing page",
      "Variant B converted 4.1% vs 3.8% after 2,000 visitors each — is it significant?",
    ],
    publishedAt: "2026-10-27",
    body: `# Marketing A/B Test Planner

Most marketing A/B tests are underpowered and stopped early, producing "wins" that vanish. Plan the sample size before starting, commit to a duration, measure one primary metric, and treat inconclusive results as information.

## When to use
- Landing page, pricing page, checkout, email, ad or onboarding experiments.
- Evaluating whether a completed test is conclusive.

## Inputs to gather
1. Page/asset, traffic per week (unique visitors or recipients), current conversion rate of the primary metric.
2. Test idea(s) and the evidence behind them (analytics, heatmaps, user research).
3. Testing tool (VWO, Optimizely, PostHog, Convert, email platform split tests). Note that Google Optimize was discontinued in 2023.
4. Business constraints: maximum test duration, seasonality, campaigns running.

## Workflow
1. **Prioritize** ideas with ICE (Impact, Confidence, Ease, 1–10 each) or PIE (Potential, Importance, Ease). Confidence must reflect evidence (research, past tests), not enthusiasm.
2. **Hypothesis format:** "Because we observed {evidence}, we believe that {change} for {audience} will cause {effect on primary metric}. We'll know when {metric} changes by at least {MDE}."
3. **Choose metrics:** one primary metric (closest to business value that has enough volume), secondary metrics for learning, guardrails (e.g., refund rate, unsubscribe rate, page load time) that must not degrade.
4. **Calculate sample size** with \`scripts/ab_sample_size.py\` using baseline rate, minimum detectable effect (relative), significance level (alpha 0.05 two-sided by default) and power (0.8 default). Derive duration = sample per variant x variants / weekly eligible traffic, rounded up to full weeks (to cover weekday/weekend cycles), minimum 1–2 weeks.
5. **Feasibility decision:** if duration exceeds ~6–8 weeks, do not run it as an A/B test: test a bolder change (bigger MDE), move to a higher-traffic page or metric higher in the funnel, or use qualitative research instead.
6. **QA before launch:** variants render on all major browsers/devices, tracking fires in each variant, no flicker, sample ratio check plan (traffic split should match the configured allocation; a significant mismatch — sample ratio mismatch — invalidates results).
7. **Run without peeking-based decisions.** Do not stop when the dashboard turns green early; stop at the planned sample size (or use a tool that implements sequential testing correctly).
8. **Analyze** with the same script (\`--analyze\` mode): two-proportion z-test, p-value, confidence interval of the difference. Report the effect with its interval, not only "significant/not significant". Check segments only as exploration, not as new conclusions.
9. **Decide and document:** ship, iterate, or discard; record learnings in an experiment log so the team does not re-test the same idea.

## Output format
1. Backlog table: Idea | Evidence | I | C | E | Score.
2. Test plan per experiment: hypothesis, variants, primary/secondary/guardrail metrics, sample size per variant, duration, launch QA checklist, stop rule.
3. Readout: results table (visitors, conversions, rate per variant), absolute and relative difference, 95% CI, p-value, SRM check, decision, learnings.

## Quality checklist
- Sample size computed before launch; duration in full weeks.
- One primary metric declared in advance.
- SRM checked; tracking verified.
- Results reported with confidence intervals.

## Pitfalls to avoid
- Testing button colors on low-traffic pages.
- Running many variants without adjusting for multiple comparisons.
- Overlapping tests on the same audience that interact.
- Declaring wins from post-hoc segments.

## Example
Baseline 3% signup rate, target relative MDE 10% (3.0% → 3.3%), alpha 0.05, power 0.8: the script returns roughly 53,000 visitors per variant. With 20,000 eligible visitors per week, a 2-variant test needs about 6 weeks — borderline; prefer a bolder change targeting a 20% MDE (about 14,000 per variant, ~2 weeks).
`,
    files: [
      {
        path: "scripts/ab_sample_size.py",
        content: `#!/usr/bin/env python3
"""A/B test sample size and two-proportion z-test (standard library only).

Plan:
  python ab_sample_size.py --baseline 0.03 --mde 0.10 [--alpha 0.05 --power 0.8 --weekly 20000 --variants 2]
Analyze:
  python ab_sample_size.py --analyze --n-a 2000 --x-a 76 --n-b 2000 --x-b 82
"""
import argparse
import math
from statistics import NormalDist

Z = NormalDist()


def sample_size(p1, mde_rel, alpha=0.05, power=0.8):
    """Visitors per variant for a two-sided two-proportion test."""
    p2 = p1 * (1 + mde_rel)
    p_bar = (p1 + p2) / 2
    z_alpha = Z.inv_cdf(1 - alpha / 2)
    z_beta = Z.inv_cdf(power)
    num = (z_alpha * math.sqrt(2 * p_bar * (1 - p_bar)) + z_beta * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2
    return math.ceil(num / (p2 - p1) ** 2)


def analyze(n_a, x_a, n_b, x_b, alpha=0.05):
    p_a, p_b = x_a / n_a, x_b / n_b
    pooled = (x_a + x_b) / (n_a + n_b)
    se_pooled = math.sqrt(pooled * (1 - pooled) * (1 / n_a + 1 / n_b))
    z = (p_b - p_a) / se_pooled if se_pooled else 0.0
    p_value = 2 * (1 - Z.cdf(abs(z)))
    se_diff = math.sqrt(p_a * (1 - p_a) / n_a + p_b * (1 - p_b) / n_b)
    z_crit = Z.inv_cdf(1 - alpha / 2)
    diff = p_b - p_a
    lo, hi = diff - z_crit * se_diff, diff + z_crit * se_diff
    return p_a, p_b, diff, lo, hi, z, p_value


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--baseline", type=float, help="baseline conversion rate, e.g. 0.03")
    ap.add_argument("--mde", type=float, help="relative minimum detectable effect, e.g. 0.10 for +10%%")
    ap.add_argument("--alpha", type=float, default=0.05)
    ap.add_argument("--power", type=float, default=0.8)
    ap.add_argument("--weekly", type=int, help="eligible visitors per week (all variants)")
    ap.add_argument("--variants", type=int, default=2)
    ap.add_argument("--analyze", action="store_true")
    ap.add_argument("--n-a", type=int)
    ap.add_argument("--x-a", type=int)
    ap.add_argument("--n-b", type=int)
    ap.add_argument("--x-b", type=int)
    args = ap.parse_args()

    if args.analyze:
        p_a, p_b, diff, lo, hi, z, p = analyze(args.n_a, args.x_a, args.n_b, args.x_b, args.alpha)
        rel = diff / p_a * 100 if p_a else float("nan")
        print(f"A: {p_a:.4%}  B: {p_b:.4%}  diff: {diff:+.4%} ({rel:+.1f}% relative)")
        print(f"{(1 - args.alpha):.0%} CI of difference: [{lo:+.4%}, {hi:+.4%}]  z={z:.2f}  p={p:.4f}")
        expected = (args.n_a + args.n_b) / 2
        srm_z = (args.n_a - expected) / math.sqrt((args.n_a + args.n_b) * 0.25)
        srm_p = 2 * (1 - Z.cdf(abs(srm_z)))
        print(f"SRM check (50/50 split): p={srm_p:.4f}" + ("  <- possible sample ratio mismatch" if srm_p < 0.01 else ""))
        print("Significant at alpha" if p < args.alpha else "Not significant: treat as inconclusive, not as 'no effect'.")
        return

    if args.baseline is None or args.mde is None:
        ap.error("--baseline and --mde are required for planning")
    n = sample_size(args.baseline, args.mde, args.alpha, args.power)
    print(f"Baseline {args.baseline:.2%} -> {args.baseline * (1 + args.mde):.2%} (MDE {args.mde:+.0%} relative)")
    print(f"Sample size per variant: {n:,}  (total {n * args.variants:,})")
    if args.weekly:
        weeks = math.ceil(n * args.variants / args.weekly)
        print(f"Duration at {args.weekly:,}/week: {max(weeks, 1)} week(s)")
        if weeks > 8:
            print("Too long: test a bolder change, a higher-traffic page, or a higher-funnel metric.")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "voice-of-customer-messaging-miner",
    title: "Voice-of-Customer Messaging Miner",
    category: "marketing",
    tagline: "Mine reviews, interviews and tickets for the exact words that sell — then turn them into copy.",
    description:
      "Extracts voice-of-customer insights from reviews (G2, Capterra, Amazon, app stores), interviews, surveys, support tickets and sales calls: pains, desired outcomes, objections, triggers, and verbatim phrases, ranked by frequency, then converts them into headlines, messaging pillars and ad angles. Includes a phrase-frequency script. Use when the user asks for customer research, VOC analysis, review mining, jobs to be done, or copy based on what customers actually say.",
    tools: ["G2", "Capterra", "Typeform", "Gong", "Python", "pandas"],
    tags: ["customer research", "voice of customer", "review mining", "jobs to be done", "messaging"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Coded insight table: pains, outcomes, objections, triggers, alternatives",
      "Top verbatim phrases ranked by frequency (script included)",
      "Messaging pillars and 10 headline/ad angles in customer language",
      "Interview and survey question bank for the next research round",
    ],
    examplePrompts: [
      "Analyze these 300 G2 reviews of us and our competitors and find messaging angles",
      "Mine our support tickets for objections to address on the pricing page",
      "Turn these 8 customer interview transcripts into landing page copy",
    ],
    publishedAt: "2026-12-09",
    body: `# Voice-of-Customer Messaging Miner

The best copy is often assembled, not invented: customers already describe their pain, the moment they decided to switch, and the result they got — in words that resonate with people like them. Your job is to collect, code and quantify those words, then turn them into messaging.

## When to use
- Before writing landing pages, ads, emails or positioning.
- When messaging feels generic or conversion is low.
- Competitive research (mining competitors' reviews for unmet needs).

## Inputs to gather
1. Sources: own and competitor reviews (export or paste), interview transcripts, survey open-ended answers, support tickets, sales call notes, community threads.
2. Product and segment to focus on.
3. Permission context: use public reviews and internal data in line with platform terms and privacy rules; anonymize personal data in outputs.

## Workflow
1. **Collect and clean.** One row per piece of feedback: source, date, rating, segment (if known), text. Remove duplicates and spam. Separate own vs competitor feedback.
2. **Quantify phrases** with \`scripts/voc_phrases.py feedback.csv --text-col text\` to list the most frequent 2–4 word phrases (stopwords removed), split by rating (low vs high). Frequent phrases in 1–3 star reviews = pains/objections; in 4–5 star reviews = outcomes and loved attributes.
3. **Code qualitatively.** Read the text and tag each insight into:
   - Pain (before state, frustration) · Trigger (what made them look for a solution now) · Desired outcome · Alternatives tried · Objections/anxieties · Decision criteria · Delight (unexpected value) · Language (memorable verbatim lines).
   Jobs-to-be-done lens: "When {situation}, I want to {motivation}, so I can {outcome}."
4. **Rank** themes by frequency x intensity (emotional strength, rating extremes) x business relevance. Note segment differences.
5. **Pull verbatims.** For each top theme, collect 3–5 short quotes worded the way customers say it. These become headline raw material.
6. **Translate into messaging:**
   - Messaging pillars = top outcome themes, each supported by proof and a verbatim.
   - Headlines: use or adapt customer phrases ("Finally, payroll I don't dread every month").
   - Objection handling blocks from the objection themes.
   - Ad angles = top pains and triggers.
   - Competitor gaps = frequent complaints in competitor reviews that you solve.
7. **Validate:** test 2–3 VOC-derived headlines against the current one (A/B or 5-second tests).
8. **Next research round:** generate interview/survey questions for gaps (e.g., triggers are unclear → ask "What was happening in your business when you started looking?").

## Output format
1. Theme table: Theme | Type (pain/outcome/objection/trigger) | Frequency | Intensity | Segment | Top verbatims.
2. Top 30 phrases (own low/high ratings, competitors).
3. Messaging pillars with proof.
4. 10 headlines + 10 ad angles in customer language.
5. Question bank (interview + survey).

## Quality checklist
- Every theme backed by counts and verbatims.
- Personal data removed; quotes not attributed to identifiable people without permission.
- Distinguish what customers say from your interpretation.
- Competitor insights clearly labeled.

## Pitfalls to avoid
- Cherry-picking quotes that confirm existing beliefs.
- Using reviews from a different segment than the target.
- Copying competitor customers' reviews verbatim into your ads as if they were about you.
- Treating frequency as importance without considering intensity and business value.

## Example
Input: 420 reviews (180 own, 240 from two competitors).
- Own 4–5 star phrases: "saves me hours", "set it up in an afternoon", "support actually answers".
- Competitor 1–3 star phrases: "hidden fees", "export is a nightmare", "locked into annual contract".
- Pillars: speed to value (setup in an afternoon), human support, no lock-in (monthly plans, one-click export).
- Headline candidates: "Set it up this afternoon. Get your hours back tomorrow." / "Monthly plans. One-click export. No lock-in." — then test against the current headline.
`,
    files: [
      {
        path: "scripts/voc_phrases.py",
        content: `#!/usr/bin/env python3
"""Most frequent customer phrases (n-grams) from feedback, split by rating.

Usage:
  pip install pandas
  python voc_phrases.py feedback.csv --text-col text [--rating-col rating] [--top 30]
"""
import argparse
import re
from collections import Counter

import pandas as pd

WORD_RE = re.compile(r"[a-z][a-z']+")
STOP = set("""a an the and or but if then so to of in on for with at by from as is are was were be been
being it its this that these those i me my we our you your they them their he she his her not no
very really just also too can could would should will do does did have has had get got
there here what which who when where how than more most much many some any all one""".split())


def ngrams(text, n_min=2, n_max=4):
    words = [w for w in WORD_RE.findall(text.lower())]
    out = []
    for n in range(n_min, n_max + 1):
        for i in range(len(words) - n + 1):
            gram = words[i:i + n]
            if gram[0] in STOP or gram[-1] in STOP:
                continue
            out.append(" ".join(gram))
    return out


def top_phrases(texts, top):
    counter = Counter()
    for text in texts:
        counter.update(set(ngrams(text)))  # count once per review = document frequency
    return counter.most_common(top)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--text-col", default="text")
    ap.add_argument("--rating-col")
    ap.add_argument("--top", type=int, default=30)
    args = ap.parse_args()

    df = pd.read_csv(args.csv)
    df[args.text_col] = df[args.text_col].fillna("").astype(str)
    groups = {"all": df}
    if args.rating_col and args.rating_col in df.columns:
        ratings = pd.to_numeric(df[args.rating_col], errors="coerce")
        groups = {"low (1-3)": df[ratings <= 3], "high (4-5)": df[ratings >= 4]}

    for name, g in groups.items():
        print(f"== {name}: {len(g)} pieces of feedback ==")
        for phrase, count in top_phrases(g[args.text_col], args.top):
            share = 100 * count / max(len(g), 1)
            print(f"{count:5d}  {share:5.1f}%  {phrase}")
        print()


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
];

export default skills;
