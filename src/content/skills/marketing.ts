import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "landing-page-copy-pas-aida",
    title: "Landing Page Copywriter (PAS & AIDA)",
    category: "marketing",
    tagline: "High-converting landing page copy built on PAS and AIDA, from hero to final CTA.",
    description:
      "Writes complete, conversion-focused landing page copy using proven frameworks (PAS, AIDA, Before-After-Bridge): hero headline and subheadline variants, benefit sections, social proof, objection handling, FAQ, pricing framing and CTAs, matched to the visitor's awareness level and traffic source. Use when the user asks for landing page copy, a sales page, homepage copy, hero section, conversion copywriting or rewriting a page that does not convert.",
    tools: ["Webflow", "Framer", "Unbounce", "Hotjar", "Google Analytics 4", "Python"],
    tags: ["copywriting", "landing page", "conversion", "pas", "aida", "cro"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Full landing page copy section by section, ready for design",
      "5 hero headline variants with angles to A/B test",
      "Objection-handling and FAQ blocks from real customer language",
      "Message-match notes per traffic source",
      "Copy audit per section: reading grade, you/we ratio, hype and vague claims (script)",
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
7. **Edit pass:** cut every sentence that does not move toward the CTA; replace adjectives with numbers; reading level around grade 6–8; one idea per paragraph; scannable subheads that tell the story alone. If you can run code, check the draft with \`python scripts/copy_audit.py landing.md\`: it reports reading grade and sentence length per section, the you:we ratio, hype words, vague claims without a number ("fast", "easy") and the hero headline length — rewrite every flagged sentence.

## Expert techniques
- **Headline formulas that force specificity** (fill with real data, never invent):
  - Outcome + timeframe: "Close your books in 2 days, not 2 weeks"
  - Pain removed: "Never chase a late invoice again"
  - For-whom + outcome: "Payroll for agencies with contractors in 40 countries"
  - Contrarian: "Stop writing call notes. Your CRM will still be complete."
- **5-second test:** show only the hero to 5 people who match the audience (or reason as them): they must be able to say what it is, who it is for and what to do next. If not, the subheadline is doing the headline's job — swap them.
- **Specificity ladder:** "save time" → "save hours" → "save 5 hours a week" → "reps save 5 hours a week on call notes (median of 1,200 users, 2025)". Climb as high as the proof allows.
- **Proof placement:** put the strongest single proof point within one scroll of every CTA, and match proof to the objection right above it (security objection → security badge/certification, not a logo wall).
- **CTA friction ladder:** match the ask to awareness. Cold traffic: low-commitment CTA ("See a 2-minute demo", "Get the template"); warm traffic: "Start free trial"; most-aware: "Buy now" with price and guarantee next to it.
- **Message match test:** put the ad (or email subject) next to the hero; the core noun and promise must be visibly the same words.
- **Mobile first screen:** headline, subheadline and CTA must fit in the first screen of a 390 px wide phone without the hero image pushing the CTA down.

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
Awareness: problem-aware (they search the pain) → PAS.
Value proposition: "Acme helps B2B sales reps keep their CRM complete without typing notes, unlike manual note-taking or generic transcription tools."
Hero: "Never type call notes again" / "Acme records your Zoom and Meet calls, writes the notes and updates your CRM in under a minute — built for B2B sales teams." CTA: "Start free — 10 calls included" · "No credit card required". Proof line: "Used by 1,400 sales teams" (only if true).
Headline variants to test: Outcome "Your CRM, updated after every call — automatically" · Pain "Stop losing deal details after every call" · Speed "Call notes in your CRM 60 seconds after you hang up" · Identity "Built for reps who'd rather sell than type" · Contrarian "Your best reps shouldn't be your best typists".
Problem section (PAS): "You finish a call, open the CRM, and try to remember what the buyer said about budget. By Friday, half your notes are missing — and so is the context your manager needs for the forecast." Agitate with the consequence (lost deals, bad forecasts), then Solution.
Objection block: "Will it record without consent?" → "Acme announces recording at the start of every call and lets participants opt out; recording rules vary by country, so check your local requirements."
Copy audit: About-us section flagged (grade 9.6, 8 we/our vs 0 you/your, 4 hype words) → cut and replaced with a 3-step "How it works".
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
      {
        path: "scripts/copy_audit.py",
        content: `#!/usr/bin/env python3
"""Audit landing page copy (markdown or plain text) before it goes to design.

Per section (split on markdown headings) and overall:
  - reading grade (Flesch-Kincaid, English heuristic) and average sentence length
  - "you" vs "we/our" ratio (reader focus)
  - hype words without proof, vague claims ("fast", "easy") in sentences with no number
  - CTA lines found; hero headline (first line under a heading containing "Hero") over 10 words
Thresholds: grade 6-8 for broad audiences (up to ~10 for technical B2B), sentences
under ~20 words on average, you:we at least 2:1 in benefit sections.

Usage:
  python copy_audit.py landing.md [--grade-max 8]
Standard library only. Heuristics: use them to find sentences to rewrite, not as scores to game.
"""
import argparse
import re

HYPE = ("revolutionary", "game-changing", "cutting-edge", "best-in-class", "world-class", "seamless",
        "next-generation", "innovative", "unparalleled", "leverage", "synergy", "robust", "powerful",
        "ultimate", "state-of-the-art")
VAGUE = ("fast", "easy", "simple", "quick", "better", "affordable", "efficient", "flexible", "scalable")
CTA_RE = re.compile(r"^\\s*(?:\\[|cta:|button:|primary cta:|\\*\\*)?\\s*(start|get|try|book|join|create|download|see|claim|request|sign up|buy|schedule)\\b", re.I)


def syllables(word):
    w = word.lower().strip("'")
    if len(w) <= 3:
        return 1
    w = re.sub(r"(?:es|ed|e)$", "", w)
    groups = re.findall(r"[aeiouy]+", w)
    return max(1, len(groups))


def stats(text):
    sentences = [s for s in re.split(r"(?<=[.!?])\\s+|\\n+", text) if re.search(r"[A-Za-z]", s)]
    words = re.findall(r"[A-Za-z']+", text)
    if not words or not sentences:
        return None
    syl = sum(syllables(w) for w in words)
    grade = 0.39 * len(words) / len(sentences) + 11.8 * syl / len(words) - 15.59
    low = [w.lower() for w in words]
    you = sum(low.count(x) for x in ("you", "your", "you're", "yours"))
    we = sum(low.count(x) for x in ("we", "our", "us", "we're", "ours"))
    return {"words": len(words), "sentences": sentences, "grade": grade,
            "avg_sentence": len(words) / len(sentences), "you": you, "we": we}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("file")
    ap.add_argument("--grade-max", type=float, default=8)
    args = ap.parse_args()
    with open(args.file, encoding="utf-8") as fh:
        raw = fh.read()

    sections, current, body = [], "(top)", []
    for line in raw.splitlines():
        if line.startswith("#"):
            sections.append((current, "\\n".join(body)))
            current, body = line.lstrip("#").strip(), []
        else:
            body.append(line)
    sections.append((current, "\\n".join(body)))

    total = stats(raw)
    if not total:
        raise SystemExit("no text found")
    print(f"Overall: {total['words']} words, grade {total['grade']:.1f}, avg sentence {total['avg_sentence']:.1f} words, "
          f"you:we = {total['you']}:{total['we']}")
    for name, text in sections:
        st = stats(text)
        if not st:
            continue
        notes = []
        if st["grade"] > args.grade_max:
            notes.append(f"grade {st['grade']:.1f} > {args.grade_max:g}")
        if st["avg_sentence"] > 20:
            notes.append(f"avg sentence {st['avg_sentence']:.0f} words")
        if st["we"] > st["you"] and st["we"] >= 3:
            notes.append(f"talks about us ({st['we']} we/our vs {st['you']} you/your)")
        for s in st["sentences"]:
            low = s.lower()
            hype = [h for h in HYPE if h in low]
            if hype:
                notes.append(f"hype ({', '.join(hype)}): \\"{s.strip()[:80]}\\"")
            vague = [v for v in VAGUE if re.search(rf"\\b{v}\\b", low)]
            if vague and not re.search(r"\\d", s):
                notes.append(f"vague claim without a number ({', '.join(vague)}): \\"{s.strip()[:80]}\\"")
        if "hero" in name.lower():
            headline = next((l.strip() for l in text.splitlines() if l.strip()), "")
            if len(headline.split()) > 10:
                notes.append(f"hero headline is {len(headline.split())} words (aim for 10 or fewer)")
        print(f"\\n## {name}  [{st['words']} words, grade {st['grade']:.1f}]")
        for n in notes or ["ok"]:
            print(f"   - {n}")
    ctas = [l.strip() for l in raw.splitlines() if CTA_RE.match(l)]
    print(f"\\nCTA lines found: {len(ctas)}")
    for c in ctas[:10]:
        print(f"   {c[:90]}")


if __name__ == "__main__":
    main()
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
    tools: ["Apollo", "Lemlist", "Instantly", "Outreach", "Clay", "HubSpot", "Python"],
    tags: ["cold email", "outbound", "sales", "b2b", "copywriting", "deliverability"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: [
      "4–6 step sequence with timing and channel per step",
      "3 angle variants per persona for testing",
      "Personalization variables and research prompts for Clay or manual research",
      "Deliverability and compliance checklist",
      "Sequence lint report: word counts, subjects, links, spam phrases, broken variables (script)",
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
8. **Lint before loading:** \`python scripts/email_lint.py sequence.md --vars first_name,company,trigger,peer_company\` checks word counts (90 / 120 / 70 for first, follow-up and break-up), subject length, fake "Re:" on first touch, sender-centred openers, lazy follow-ups, links and HTML, spam-trigger phrases, more than one ask, and misspelled or unknown {variables} — the classic "Hi {first_nme}" disaster.
9. **Measure:** positive reply rate is the main KPI (opens are unreliable). Test one variable at a time with at least ~200 sends per variant before concluding.

## Expert techniques
- **Relevance over personalisation:** a first line about the recipient's situation that connects to the problem ("3 open SDR roles usually means ramp time is on your radar") beats a compliment about their podcast. Rule: if the first line could be deleted without changing the pitch, it is decoration.
- **Problem framing in their metric:** write the pain in the KPI the persona is judged on (Head of People: time-to-hire, regretted attrition; VP Sales: ramp time, quota attainment; CFO: DSO, close time).
- **Proof that matches size and industry:** "a 120-person logistics company" persuades a 150-person logistics company more than a famous logo from another world.
- **Interest CTA, then the calendar:** ask "worth a look?" or "should I send the 1-page breakdown?" first; send the calendar link only after a yes.
- **Follow-up value ladder:** email 2 new angle → email 3 proof (mini case) → email 4 resource with no ask → email 5 different stakeholder or problem → break-up.
- **Segment before you write:** one sequence per persona x trigger. A "VP Sales at a Series B company that just raised" sequence will outperform a generic "B2B leader" one written by the same person.
- **Diagnose by stage:** low positive replies with normal bounces → copy or targeting; high bounces → list quality; replies like "not me" → persona mapping; "not now" → timing/trigger.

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
- Fake personalisation ("Loved your recent post!" with no detail) — recipients recognise it instantly.

## Example
Input: HR software; persona Head of People at 50–200 employee tech companies; trigger = 5+ open roles on their careers page.
Email 1 (59 words by the linter) — Subject: "hiring at {company}"
"Hi {first_name} — {company} has {open_roles} roles open right now. At that pace, most People teams end up chasing hiring managers for feedback instead of running the process. {peer_company}, a {peer_size}-person {peer_industry} team, cut time-to-hire from 41 to 26 days after moving scorecards and reminders into Acme. Worth a quick look at how they set it up?"
Personalisation rules: {open_roles} from the careers page (fallback: omit the number, use "is hiring across several teams"); {peer_company} chosen by industry, then size.
Email 3 (day 7): the 3-step scorecard setup as a mini case, ending "Want the template they used?" Break-up (day 18): closes the loop politely and names who else might own hiring ops.
Lint: 0 errors; 1 warning fixed (subject had 7 words).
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
      {
        path: "scripts/email_lint.py",
        content: `#!/usr/bin/env python3
"""Lint a cold email sequence before loading it into Apollo, Lemlist, Instantly or Outreach.

Input: a markdown/text file where each email starts with a heading "## Email N" (or
"## Step N") followed by a "Subject:" line and the body (the format of templates/sequence.md).

Checks per email:
  - word count (email 1 <= 90 words, follow-ups <= 120, break-up <= 70)
  - subject length (2-6 words), fake "Re:"/"Fwd:" on a first touch, ALL CAPS, "!" in subject
  - opener talks about the sender ("I am", "My name is", "We are", "Our company")
  - lazy follow-ups ("just following up", "bumping this", "circling back") without new value
  - links (max 0-1 in email 1), images/HTML tags, attachments mentioned
  - spam-trigger phrases; unresolved or unknown {variables} (pass --vars to whitelist)
  - a single ask: more than one question mark in the closing lines is flagged
Usage:
  python email_lint.py sequence.md [--vars first_name,company,trigger,peer_company]
Standard library only. Exit code 1 if any ERROR.
"""
import argparse
import re
import sys

SPAM = ("free money", "guarantee", "risk-free", "act now", "100%", "click here", "limited time", "urgent",
        "winner", "cash", "no obligation", "dear friend", "$$$", "earn extra", "best price", "once in a lifetime")
SELF_OPENERS = ("i am ", "i'm ", "my name is", "we are ", "we're ", "our company", "i wanted to introduce", "allow me")
LAZY = ("just following up", "bumping this", "circling back", "just checking in", "touching base", "any update")
VAR_RE = re.compile(r"\\{\\{?\\s*([a-zA-Z_][\\w]*)\\s*\\}?\\}")


def split_emails(text):
    parts = re.split(r"^##\\s+([^\\n]*)$", text, flags=re.M)
    sections = [(parts[i].strip(), parts[i + 1]) for i in range(1, len(parts) - 1, 2)]
    return [(n, b) for n, b in sections if re.match(r"(email|step)\\s*\\d+", n, re.I)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("file")
    ap.add_argument("--vars", default="", help="comma-separated allowed variable names")
    args = ap.parse_args()
    allowed = {v.strip() for v in args.vars.split(",") if v.strip()}
    with open(args.file, encoding="utf-8") as fh:
        emails = split_emails(fh.read())
    if not emails:
        sys.exit("no '## Email N' sections found")
    errors = warnings = 0
    for idx, (name, block) in enumerate(emails):
        lines = [l for l in block.strip().splitlines()]
        subject = next((l.split(":", 1)[1].strip() for l in lines if l.lower().startswith("subject:")), "")
        body_lines = [l for l in lines if l.strip() and not l.lower().startswith("subject:")]
        body = "\\n".join(body_lines)
        words = len(re.findall(r"[\\w'{}]+", body))
        first = idx == 0
        breakup = "break" in name.lower() or idx == len(emails) - 1 and len(emails) >= 4
        limit = 90 if first else (70 if breakup else 120)
        out = []
        if words > limit:
            out.append(("ERROR", f"{words} words (max {limit})"))
        if first and not subject:
            out.append(("ERROR", "no Subject: line"))
        if subject:
            sw = len(subject.split())
            if sw > 6:
                out.append(("WARN", f"subject is {sw} words (aim 2-6)"))
            if first and re.match(r"^(re|fwd?):", subject, re.I):
                out.append(("ERROR", "fake reply/forward subject on a first touch"))
            if "!" in subject or (subject.isupper() and len(subject) > 3):
                out.append(("WARN", "exclamation mark or all caps in subject"))
        opener = re.sub(r"^(hi|hello|hey|dear)\\b[^,]*,\\s*", "", (body_lines[0] if body_lines else "").lower())
        if opener.startswith(SELF_OPENERS):
            out.append(("WARN", "opens with the sender; open with the recipient or their problem"))
        low = body.lower()
        for lz in LAZY:
            if lz in low:
                out.append(("WARN", f"lazy follow-up phrase '{lz}': add new value instead"))
        links = len(re.findall(r"https?://|www\\.", body))
        if links > (0 if first else 1):
            out.append(("WARN" if not first else "ERROR", f"{links} link(s); keep email 1 link-free and later emails to one"))
        if re.search(r"<(img|table|div|span|a)\\b", body, re.I):
            out.append(("ERROR", "HTML/image markup; send plain text"))
        if re.search(r"\\battach(ed|ment)\\b", low):
            out.append(("WARN", "mentions an attachment; avoid attachments in cold email"))
        spam = [s for s in SPAM if s in low or s in subject.lower()]
        if spam:
            out.append(("WARN", "spam-trigger phrases: " + ", ".join(spam)))
        found_vars = set(VAR_RE.findall(subject + "\\n" + body))
        unknown = sorted(v for v in found_vars if allowed and v not in allowed)
        if unknown:
            out.append(("ERROR", "unknown variables (typo or missing data): " + ", ".join(unknown)))
        closing = " ".join(body_lines[-3:])
        if closing.count("?") > 1:
            out.append(("WARN", "more than one question in the closing lines: keep one ask"))
        print(f"== {name}: {words} words · subject: {subject or '(none)'} · variables: {', '.join(sorted(found_vars)) or '-'}")
        for level, msg in out or [("OK", "no issues")]:
            print(f"   {level:5s} {msg}")
        errors += sum(1 for l, _ in out if l == "ERROR")
        warnings += sum(1 for l, _ in out if l == "WARN")
    print(f"\\n{len(emails)} emails: {errors} errors, {warnings} warnings")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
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
      "Linted CSV ready to upload or paste (limits, DKI length, RSA asset counts per ad group)",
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
5. **Lint** with \`python scripts/ad_lint.py ads.csv\` (columns: platform, field, text, optional ad_group). It checks hard limits (counting dynamic keyword insertion by its default text), Meta soft limits, exclamation marks in Google headlines, all-caps words, duplicate assets, and per ad group the RSA counts (3–15 headlines, 2–4 descriptions; warns under 10 distinct headlines). Exit code 1 on errors, so nothing over-limit reaches the upload sheet.
6. **Test plan:** in Google, let RSAs rotate and judge asset performance labels over weeks; in Meta, test angles as separate ads in one ad set (or use dynamic creative), one variable at a time, with enough spend per variant to reach meaningful conversion counts before deciding.

## Expert techniques
- **Headline roles, not headline variations:** assign each RSA headline one job (keyword relevance, benefit, proof, offer, CTA, brand, objection). If two headlines do the same job with different words, replace one with a missing job.
- **Pin by role when meaning breaks:** if a combination could read "Free Trial | Free Trial Today", diversify instead of pinning; pin only legal disclaimers or a must-show brand line in position 1 or 2, and then pin 2–3 alternatives to the same slot to keep rotation.
- **Meta hook formulas for the first 125 characters:** call out the audience ("Agency owners:"), state the pain in their words, or lead with a specific result ("3 hours of reporting → 10 minutes"). Write the hook as if the rest will never be read.
- **Creative is the targeting on Meta:** with broad audiences, the angle and visual decide who stops scrolling. Build 3–5 genuinely different concepts (different pain, persona or format), each with 2–3 hook variants, rather than 20 copies of one idea.
- **Video structure (muted-first):** 0–3 s hook with on-screen text; 3–10 s problem; 10–20 s product in use; last 3–5 s offer + CTA. Captions burned in.
- **Funnel-stage copy:** cold = problem/outcome, no jargon; warm (site visitors) = objection handling and proof; hot (cart/trial) = offer, deadline only if real, guarantee.
- **Read results by angle:** tag every ad with its angle in the name (e.g. "PAIN_reporting_v2") so performance rolls up by idea, not only by ad.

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
- Description: "Plan, track and ship work in one place. Templates for every team. Start free today." (83)
- Second description (proof angle): "Rated 4.8/5 by 3,000 teams on G2. Import from Trello or Asana in one click." (75, only if both facts are true)
- Lint run: one headline "{KeyWord:Project Management Software For Teams}" flagged at 37 characters → default text shortened to "Project Management Tool".

Meta, cold audience, angle = pain (agency owners):
- Primary text hook (first 125 chars): "Agency owners: if Friday is 'chase everyone for status updates' day, this is for you." Then 2 lines on the live board, then the offer.
- Headline: "Status updates without the meetings" (35) · CTA button: Learn More (cold) / Sign Up (warm).
- Video hooks: (1) on-screen text "Your Friday, before:" over a chaotic Slack screen; (2) "We cut 6 status meetings a week" — only with a real customer quote; (3) founder to camera: "Stop asking 'where are we on this?'".
`,
    files: [
      {
        path: "scripts/ad_lint.py",
        content: `#!/usr/bin/env python3
"""Lint ad copy for length limits and common policy issues.

Input CSV columns: platform (google|meta), field, text  (optional: ad_group)
  google fields: headline (30), description (90), path (15)
  meta fields:   primary_text (125 visible, soft), headline (40 soft), description (30 soft)
With ad_group, Google RSA asset counts are checked per group: 3-15 headlines,
2-4 descriptions (aim for 10+ distinct headlines). Dynamic keyword insertion such as
{KeyWord:Project Software} is measured on its default text, as Google does.
Usage:
  python ad_lint.py ads.csv
Standard library only. Soft limits = recommendations (warning), hard limits = errors.
"""
import re
import csv
import sys
from collections import Counter

HARD = {("google", "headline"): 30, ("google", "description"): 90, ("google", "path"): 15}
SOFT = {("meta", "primary_text"): 125, ("meta", "headline"): 40, ("meta", "description"): 30}


DKI_RE = re.compile(r"\\{(?:keyword|Keyword|KeyWord|KEYWord|KeyWORD|KEYWORD):([^}]*)\\}")


def visible(text):
    """Text as counted by Google: dynamic keyword insertion counts its default text."""
    return DKI_RE.sub(lambda m: m.group(1), text)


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
        n = len(visible(text))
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
        caps = caps_words(visible(text))
        if caps:
            warnings += 1
            print(f"WARN  line {i}: all-caps words may be disapproved: {', '.join(caps)}")
        if seen[(platform, field, text.lower())] > 1:
            warnings += 1
            print(f"WARN  line {i}: duplicate asset: {text}")
    groups = {}
    for row in rows:
        if row["platform"].lower() == "google" and row.get("ad_group"):
            g = groups.setdefault(row["ad_group"], {"headline": set(), "description": set()})
            if row["field"].lower() in g:
                g[row["field"].lower()].add(row["text"].strip().lower())
    for name, g in groups.items():
        h, d = len(g["headline"]), len(g["description"])
        if not 3 <= h <= 15:
            errors += 1
            print(f"ERROR ad group '{name}': {h} distinct headlines (RSA needs 3-15)")
        elif h < 10:
            warnings += 1
            print(f"WARN  ad group '{name}': only {h} distinct headlines (aim for 10+ for ad strength and testing)")
        if not 2 <= d <= 4:
            errors += 1
            print(f"ERROR ad group '{name}': {d} distinct descriptions (RSA needs 2-4)")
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
      "Filled positioning canvas with evidence base and validation log (template)",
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

## Facilitation techniques
- **Interview script for best-fit customers (20 minutes):** "What were you using before?" · "What happened that made you look for something else?" · "What else did you consider?" · "What almost stopped you from buying?" · "What would you lose if we disappeared tomorrow?" · "How would you describe us to a peer?" The last answer is often your one-liner raw material.
- **Count, do not guess:** tally alternatives across won deals; the alternative in more than ~40% of deals is the one your messaging must beat, even if it is "spreadsheets".
- **Attribute test:** an attribute is unique only if a prospect could verify it in a demo or trial. "Easy to use" fails; "imports a 50,000-row spreadsheet without mapping" passes.
- **Category test with strangers:** say "{product} is a {category}" to 5 people matching the best-fit profile and ask what they expect it to cost and who it competes with. If the answers differ from your intended frame, the category is wrong or needs a qualifier.
- **Lost-deal lens:** for each lost deal, ask whether the prospect was a best-fit customer. Losses outside the best-fit profile are targeting problems, not positioning problems.
- **Positioning vs messaging:** do not workshop taglines in the positioning session; produce the canvas first, then write copy from it.

## Output format
Fill \`templates/positioning-canvas.md\` (it includes the evidence base, the category options with the decision, and a validation log).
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
- Letting the loudest internal opinion choose the category without the stranger test.

## Example
Input: B2B analytics tool; prospects say "just another dashboard"; 9 happiest customers interviewed.
- Best-fit customers: e-commerce brands with 20–200 employees, Shopify + Klaviyo stack, a 1–3 person growth team, no data engineer. Trigger: a paid-acquisition budget increase.
- Alternatives (won deals): spreadsheets with manual exports (6 of 9), the agency's monthly report (2), a BI tool they could not maintain (1).
- Unique attributes: native Shopify + ad-platform joins without SQL; cohort LTV by acquisition channel out of the box; setup in under a day.
- Value theme: "Know which ad channel brings customers who come back" → proof: two customers moved budget after seeing 90-day LTV by channel.
- Category decision: not "BI/dashboard" (sets expectations of Looker-like flexibility and a data team) → "profit analytics for Shopify brands" (subsegment). Stranger test: 4 of 5 named the right alternatives and price range.
- One-liner: "See which ad channels bring customers who come back — built for Shopify brands."
- Objection "we already have GA4" → "GA4 shows sessions and conversions; it does not join refunds, repeat orders and ad cost per customer — that join is the product."
`,
    files: [
      {
        path: "templates/positioning-canvas.md",
        content: `# Positioning canvas — {product} — {date}
Evidence base: {n} best-fit customers interviewed · {n} won / {n} lost deals reviewed · {n} sales calls

## 1. Best-fit customers (observable)
| Characteristic | Value | How sales/marketing can detect it |
|---|---|---|
| Company size | | |
| Industry / model | | |
| Trigger event | | |
| Tech stack / current tool | | |
| Team / buyer role | | |

## 2. Competitive alternatives (customers' words)
| Alternative | % of deals | Why they used it | Where it breaks |
|---|---|---|---|
| Spreadsheets / manual | | | |
| {Adjacent tool} | | | |
| Do nothing | | | |

## 3. Unique attributes (facts only)
| Attribute | Alternative that lacks it | Proof it exists |
|---|---|---|

## 4. Value themes ("so what?" until you reach an outcome)
| Attribute(s) | So what? | So what? | Customer outcome | Proof (metric, story, third party) |
|---|---|---|---|---|

## 5. Market category
- Option A (head-on): "{category}" — prospects assume: {competitors, features, price}. Fit: {yes/no, why}
- Option B (subsegment): "{category} for {segment}" — assumptions: ... Fit: ...
- Option C (new category): "{name}" — cost to educate: ... Fit: ...
Decision: {choice} because {reason}.

## 6. Relevant trend (optional)
{trend} -> makes {value theme} urgent now because {mechanism}.

## 7. Messaging
Positioning statement (internal): For {best-fit customers} who {trigger/need}, {product} is a {category} that {key value}. Unlike {main alternative}, we {unique attributes}.
One-liners (external, 10-15 words): 1. ... 2. ... 3. ...
| Pillar (value theme) | Headline | Proof | Features underneath |
|---|---|---|---|

## 8. Objections
| Objection | Rooted in alternative | Response + proof |
|---|---|---|

## 9. Sales narrative (slides)
1. Insight / change in the world  2. How alternatives fail  3. Our approach (category + values)  4. Proof  5. Demo of the differentiated value  6. Next step

## 10. Validation log
| Date | Who (role, company type) | Framing tested | Did they repeat it? | Notes |
|---|---|---|---|---|
`,
      },
    ],
  },
  {
    slug: "product-hunt-launch-playbook",
    title: "Product Hunt Launch Playbook",
    category: "marketing",
    tagline: "A day-by-day launch plan, assets and copy for a top-of-the-day Product Hunt launch.",
    description:
      "Plans a complete Product Hunt launch: timing, hunter and maker setup, listing assets (tagline, description, gallery, first comment, video), community preparation, launch-day hour-by-hour schedule within Product Hunt's rules, multi-channel amplification and post-launch follow-up. Use when the user asks to launch on Product Hunt, prepare a PH listing, write a maker comment, or plan a startup launch day.",
    tools: ["Product Hunt", "X", "LinkedIn", "Slack", "Loops", "Python"],
    tags: ["product hunt", "launch", "startup", "go-to-market", "community"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "6-week launch timeline with owners",
      "Complete listing copy: name, tagline, description, first comment, gallery captions",
      "Launch-day hour-by-hour run sheet",
      "Supporter messages for email, Slack communities and social",
      "Run sheet in every team member's local time with comment-coverage gaps flagged (script)",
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
   - Build the run sheet in everyone's local time and check coverage with \`python scripts/launch_schedule.py 2027-02-09 --team "Sam=Europe/Paris:08-20" "Lee=America/New_York:07-23"\` — it converts each step from PT (daylight saving handled) and lists PT hours with nobody on comment duty.
6. **Product readiness:** onboarding works for a traffic spike, landing page has a PH-specific welcome/offer, analytics with UTM tags, support coverage.
7. **After launch:** follow up with every commenter, email new signups, publish a launch recap, add the PH badge if you placed well, and reuse feedback for the roadmap.

## Expert techniques
- **The listing is judged before the votes:** Product Hunt curates which launches are featured on the homepage, and unfeatured launches get far less visibility. A clear tagline, real product media (not only mockups), a working product people can try today, and an active maker profile all matter before any supporter arrives.
- **Tagline test:** "{what it is} for {who}" or "{outcome} without {pain}", 60 characters or fewer, no "AI-powered" unless AI is the point. Read it to someone outside the industry; if they cannot repeat what it does, rewrite.
- **First gallery image = your ad:** a single readable value statement plus the product UI, legible on a phone. Avoid collages of 6 screenshots.
- **First comment structure:** credibility hook (why you), the problem in one line, what is new, 3 bullets of what it does, the PH-only offer, one specific question. Specific questions ("How does your team report UI bugs today?") generate substantive threads; "What do you think?" does not.
- **Supporter quality over quantity:** brand-new accounts created on launch day add little and can trigger fraud checks. Prioritise people who already use Product Hunt and would genuinely try the product.
- **Comment replies are content:** answer with specifics (roadmap, pricing logic, how it works), not "Thanks!!". Visitors read threads before signing up.
- **Plan the follow-up before launch:** an onboarding email for PH signups, a launch recap post with real numbers, and a roadmap update built from the comment themes.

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
- Gallery: (1) "Annotate screenshots inside your pull requests" + PR screenshot with an annotation; (2) keystroke capture; (3) annotation tools; (4) GitHub/GitLab/Linear integrations; (5) 60-second demo.
- Coverage: \`launch_schedule.py\` showed no one on duty 20:00–23:00 PT → the Singapore contractor takes 09:00–18:00 local, which covers it.
- Success metrics set in advance: 600 signups, 35% activation (first annotation within 24 h), 60 substantive comments, top 3 feature requests logged.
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
      {
        path: "scripts/launch_schedule.py",
        content: `#!/usr/bin/env python3
"""Turn the Product Hunt launch-day run sheet (Pacific Time) into each team member's
local time, and check that comment-reply coverage has no gaps over the 24 hours.

Usage:
  python launch_schedule.py 2027-02-09 --team "Sam=Europe/Paris:08-20" "Lee=America/New_York:07-23" \\
      "Ana=Asia/Singapore:09-18" [--csv run_sheet.csv]

Team format: Name=IANA_timezone:HH-HH (the hours, in their local time, they will
answer comments; overnight shifts like 22-04 are fine). Product Hunt's day starts at 00:01 Pacific Time (America/Los_Angeles);
daylight saving is handled by zoneinfo. Standard library only (Python 3.9+).
"""
import argparse
import csv
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

PT = ZoneInfo("America/Los_Angeles")
STEPS = [
    ("00:01", "Publish launch + post maker first comment"),
    ("00:15", "Personal DMs to closest supporters (ask for feedback, never for upvotes)"),
    ("02:00", "Post in communities where launch posts are allowed"),
    ("05:00", "Email list goes out (Europe morning)"),
    ("06:00", "LinkedIn + X posts from founders and team"),
    ("09:00", "Second email/DM wave for US audience"),
    ("12:00", "Second-wave content: demo clip, behind the scenes"),
    ("15:00", "Reply sweep: every unanswered comment"),
    ("18:00", "Thank-you post + recap of feedback"),
    ("23:59", "Day ends: final replies, note top questions for the follow-up"),
]


def parse_team(items):
    team = []
    for item in items:
        name, rest = item.split("=", 1)
        tz, hours = rest.rsplit(":", 1)
        start, end = (int(h) for h in hours.split("-"))
        team.append((name, ZoneInfo(tz), start, end))
    return team


def on_shift(hour, start, end):
    """Shift hours in local time; supports overnight shifts such as 22-04."""
    return start <= hour < end if start < end else (hour >= start or hour < end)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("date", help="launch date in PT, YYYY-MM-DD")
    ap.add_argument("--team", nargs="+", required=True)
    ap.add_argument("--csv")
    args = ap.parse_args()

    day = datetime.strptime(args.date, "%Y-%m-%d").replace(tzinfo=PT)
    team = parse_team(args.team)
    rows = []
    header = ["PT", "action"] + [f"{n} ({tz.key})" for n, tz, _, _ in team]
    print(" | ".join(header))
    for hhmm, action in STEPS:
        h, m = map(int, hhmm.split(":"))
        t = day.replace(hour=h, minute=m)
        locals_ = [t.astimezone(tz).strftime("%a %H:%M") for _, tz, _, _ in team]
        rows.append([hhmm, action] + locals_)
        print(" | ".join([hhmm, action] + locals_))

    print("\\nComment coverage (PT hours with nobody on shift):")
    gaps = []
    for hour in range(24):
        t = day.replace(hour=hour, minute=30)
        on = [n for n, tz, s, e in team if on_shift(t.astimezone(tz).hour, s, e)]
        if not on:
            gaps.append(hour)
    if gaps:
        print("  gaps at PT hours: " + ", ".join(f"{g:02d}:00" for g in gaps) + "  -> extend a shift or add someone")
    else:
        print("  full 24-hour coverage")
    if args.csv:
        with open(args.csv, "w", newline="", encoding="utf-8") as fh:
            w = csv.writer(fh)
            w.writerow(header)
            w.writerows(rows)
        print(f"Wrote {args.csv}")


if __name__ == "__main__":
    main()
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
    tools: ["Beehiiv", "Substack", "Kit", "Mailchimp", "SparkLoop", "Python"],
    tags: ["newsletter", "email marketing", "audience growth", "content", "subject lines"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Newsletter positioning: audience, promise, format and cadence",
      "Reusable issue template and 10 subject line + preview text pairs",
      "Growth plan with 3–5 acquisition loops",
      "Per-issue health report: click rate, unsubscribes and spam per 1,000 vs trailing median (script)",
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
2. **Issue template** (\`templates/issue-template.md\`, which also contains the welcome email; adapt per archetype):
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
7. **Measure weekly:** subscribers gained by source, click rate, reply count, unsubscribe rate per issue, referral share. Monthly: retention cohorts, revenue per subscriber. Run \`python scripts/issue_metrics.py issues.csv\` on the platform export: it computes click rate, click-to-open, unsubscribes and spam complaints per 1,000 delivered, and flags issues that beat or miss the trailing median by 30%+ (topics and formats to repeat or drop) and spam complaint levels to act on before deliverability suffers.

## Expert techniques
- **Promise specificity test:** a stranger should be able to predict next week's issue from the promise. "Marketing tips" fails; "one pricing or client tactic for freelance designers, every Tuesday, 4-minute read" passes.
- **Forwardability:** include one element per issue that a reader would send to a colleague — a template, a teardown, a number with a source, a checklist. Social repurposing and referrals both feed on it.
- **Subject + preview as one unit:** subject states the value, preview adds the specific; e.g. "The 3-tier quote that wins" / "Why the middle option gets picked 2 times out of 3 in my proposals" (only with your real data).
- **Referral program tiers:** first reward at 1–3 referrals (digital, instant), second at 5–10, third at 25+; rewards should extend the newsletter's promise (templates, AMAs), not generic swag.
- **Recommendation swaps:** partner with newsletters of similar size and overlapping (not identical) audiences; compare subscriber quality after 30 days by click rate, not just count.
- **Sunset policy:** after 90 days without clicks, send a 2-email re-engagement ("still want this?"), then remove non-responders. Smaller, engaged lists deliver better.
- **Cadence change rule:** change cadence only after 4+ issues of evidence (falling click rate at a steady topic mix), and announce it.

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
    files: [
      {
        path: "scripts/issue_metrics.py",
        content: `#!/usr/bin/env python3
"""Per-issue newsletter health report from a platform export (Beehiiv, Kit, Mailchimp, Substack).

Input CSV, one row per issue (rename columns or pass --map): issue, date, delivered,
unique_clicks, unsubscribes (optional: unique_opens, spam_reports, replies, new_subscribers)

Computes click rate, click-to-open rate (if opens exist), unsubscribes and spam reports
per 1,000 delivered, and compares each issue with the trailing median of the previous
--window issues so outliers (good and bad) stand out. Opens are reported but never used
for verdicts: Apple Mail Privacy Protection inflates them.

Usage:
  pip install pandas
  python issue_metrics.py issues.csv [--window 6] [--map "Recipients=delivered,Clicks=unique_clicks"]
"""
import argparse

import pandas as pd


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--window", type=int, default=6)
    ap.add_argument("--map", default="", help="rename columns: 'Source=target,...'")
    args = ap.parse_args()

    df = pd.read_csv(args.csv)
    if args.map:
        df = df.rename(columns=dict(pair.split("=", 1) for pair in args.map.split(",")))
    need = {"issue", "delivered", "unique_clicks", "unsubscribes"}
    missing = need - set(df.columns)
    if missing:
        raise SystemExit(f"missing columns: {sorted(missing)} (use --map)")
    if "date" in df.columns:
        df = df.sort_values("date")
    num = [c for c in ("delivered", "unique_clicks", "unsubscribes", "unique_opens", "spam_reports", "replies", "new_subscribers") if c in df.columns]
    for c in num:
        df[c] = pd.to_numeric(df[c].astype(str).str.replace(",", ""), errors="coerce").fillna(0)

    df["click_rate%"] = (100 * df["unique_clicks"] / df["delivered"]).round(2)
    df["unsub_per_1k"] = (1000 * df["unsubscribes"] / df["delivered"]).round(2)
    if "unique_opens" in df.columns:
        df["ctor%"] = (100 * df["unique_clicks"] / df["unique_opens"].where(df["unique_opens"] > 0)).round(1)
    if "spam_reports" in df.columns:
        df["spam_per_1k"] = (1000 * df["spam_reports"] / df["delivered"]).round(3)

    w = args.window
    base_click = df["click_rate%"].shift(1).rolling(w, min_periods=3).median()
    base_unsub = df["unsub_per_1k"].shift(1).rolling(w, min_periods=3).median()
    flags = []
    for i, r in df.iterrows():
        f = []
        if pd.notna(base_click[i]) and base_click[i] > 0:
            ratio = r["click_rate%"] / base_click[i]
            if ratio >= 1.3:
                f.append(f"clicks +{(ratio - 1) * 100:.0f}% vs median: reuse this topic/format")
            elif ratio <= 0.7:
                f.append(f"clicks {(ratio - 1) * 100:.0f}% vs median: check subject promise and main link")
        if pd.notna(base_unsub[i]) and base_unsub[i] > 0 and r["unsub_per_1k"] >= 1.5 * base_unsub[i]:
            f.append("unsubscribes 1.5x+ median: off-promise topic or too promotional?")
        if "spam_per_1k" in df.columns and r["spam_per_1k"] >= 1.0:
            f.append("spam complaints 1+ per 1,000: review list source and consent (keep far below 3 per 1,000)")
        flags.append("; ".join(f))
    df["flags"] = flags

    cols = ["issue"] + (["date"] if "date" in df.columns else []) + ["delivered", "click_rate%"] + \\
           (["ctor%"] if "ctor%" in df.columns else []) + ["unsub_per_1k"] + \\
           (["spam_per_1k"] if "spam_per_1k" in df.columns else []) + ["flags"]
    pd.set_option("display.width", 220)
    pd.set_option("display.max_colwidth", 80)
    print(df[cols].to_string(index=False))
    last = df.tail(w)
    print(f"\\nLast {len(last)} issues: median click rate {last['click_rate%'].median():.2f}%, "
          f"median unsubscribes {last['unsub_per_1k'].median():.2f} per 1,000")
    if "new_subscribers" in df.columns:
        churn = df["unsubscribes"].tail(w).sum()
        gained = df["new_subscribers"].tail(w).sum()
        print(f"Net growth over last {len(last)} issues: +{gained:.0f} new, -{churn:.0f} unsubscribed")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/issue-template.md",
        content: `# Issue #{n} — {date}
Promise check: does this issue deliver "{newsletter promise}" in the first scroll? {yes/no}

## Subject + preview (5 pairs; pick 1, A/B test 2 if the platform allows)
| # | Subject (30-50 chars) | Preview text (extends, never repeats) | Angle |
|---|---|---|---|
| 1 | | | specific result |
| 2 | | | number / list |
| 3 | | | question |
| 4 | | | contrarian |
| 5 | | | curiosity (paid off in the first paragraph) |

## Opening (1-3 sentences)
{Story, surprising fact, or the main takeaway stated plainly}

## Main section — {one idea}
{Context in 2 sentences}
{The tactic / insight, with a concrete example or numbers}
{How to apply it this week: 3 steps}

## Quick hits (optional, max 3)
- {Link} — {why it matters to this reader in one line}

## Reader question / community (optional)
{Question from a reader + short answer}

## One CTA
{Reply prompt | share/referral | product} — only one primary

## Footer
Referral link: {link} · Archive: {link} · Unsubscribe: {link} · Sender: {name, postal address where required}

---
# Welcome email (sent immediately after signup)
Subject: You're in — here's what to expect
Preview: {one line about the first issue}
Hi {first_name},
Thanks for joining {newsletter}. Every {cadence}, you'll get {specific value} in {time to read}.
Start here: {best 3 past issues or the lead magnet link}.
One question: what's your biggest challenge with {topic} right now? Hit reply — I read every answer.
{Name}
P.S. Move this email to your primary inbox so you don't miss the next issue.
`,
      },
    ],
  },
  {
    slug: "brand-voice-guide-builder",
    title: "Brand Voice Guide Builder",
    category: "marketing",
    tagline: "Turn scattered copy into a usable brand voice guide that keeps every writer (and AI) on-brand.",
    description:
      "Creates a practical brand voice and tone guide from existing content and brand strategy: voice attributes with do and don't examples, tone shifts by context, vocabulary and banned words, grammar and formatting rules, before/after rewrites, and a reusable AI writing prompt. Use when the user asks for a brand voice guide, tone of voice, style guide, copy guidelines, or wants AI-generated content to sound like their brand.",
    tools: ["Notion", "Google Docs", "Frontify", "Grammarly", "Writer", "Python"],
    tags: ["brand voice", "tone of voice", "style guide", "copywriting", "branding"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: [
      "3–4 voice attributes with 'this, not that' spectrum and examples",
      "Tone map for 8+ contexts (onboarding, errors, sales, support, social)",
      "Vocabulary list: preferred terms, banned words, product naming rules",
      "Reusable system prompt for AI writing tools",
      "Machine-checkable voice rules and a checker for human or AI drafts (script)",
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
8. **AI prompt.** Compress the guide into a system prompt (voice attributes, rules, banned words, 3 examples) for AI writing tools, plus a checklist for human review of AI output. Techniques that make AI output stick to a voice:
   - Give 3–5 on-brand examples AND 2 off-brand examples labelled as such; contrast teaches boundaries better than adjectives.
   - State rules as checkable constraints ("sentences under 20 words", "never use: ...") rather than moods ("be friendly").
   - Put the tone map in the prompt as "if the reader is {state}, then {tone}" lines.
   - Ask the model to self-check against the banned list and sentence limits before answering.
9. **Machine-checkable rules.** Encode the mechanical parts in \`templates/voice-rules.json\` (banned words, preferred terms, product names, sentence limits, exclamation and emoji policy, contractions, heading case, person) and check any draft with \`python scripts/voice_check.py draft.md --rules voice-rules.json\` — use \`--strict\` as a gate for AI-generated content. Judgement-based attributes (confident, warm) still need a human review.
10. **Rollout.** One-page cheat sheet, a review checklist for editors, owner for updates.

## Expert techniques
- **Derive attributes from evidence, not aspiration:** cluster the "good" samples by what they do (short sentences, numbers, dry humour) and name the attribute after the behaviour. An attribute nobody on the team already writes is a goal, not a voice.
- **Differentiate on purpose:** put the top 3 competitors' homepage headlines next to yours; if the attributes would describe all four, pick sharper ones.
- **Spectrum anchors:** for each 1–5 slider, write one sentence at the brand's level and one at each extreme for the same message — writers calibrate on examples, not numbers.
- **Tone escalation ladder for bad news:** acknowledge → explain in one sentence → what happens next → what the reader can do. No humour, no exclamation marks, no "unfortunately" in the first words.
- **Localization note per attribute:** what translates (clarity, directness) and what must be adapted (humour, formality conventions such as tu/vous or du/Sie).

## Output format
Use \`templates/voice-guide.md\`. Deliver the full guide, the one-page cheat sheet, the AI system prompt and a filled \`voice-rules.json\`.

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
      {
        path: "scripts/voice_check.py",
        content: `#!/usr/bin/env python3
"""Check copy (human or AI-written) against the brand's voice rules.

Rules live in a JSON file (see templates/voice-rules.json): banned words, preferred
terms, product name spelling, sentence-length limits, exclamation and emoji policy,
contractions, heading case and grammatical person.

Usage:
  python voice_check.py draft.md --rules voice-rules.json [--strict]
Prints line-level findings and a summary. --strict exits 1 on any finding (for CI or
an AI-output review step). Standard library only. English heuristics.
"""
import argparse
import json
import re
import sys

EMOJI_RE = re.compile("[\\U0001F300-\\U0001FAFF\\u2600-\\u27BF]")
EXPANDED = re.compile(r"\\b(do not|does not|did not|cannot|can not|will not|is not|are not|we are|you are|it is|that is|we will|you will|let us|I am)\\b", re.I)
SMALL = {"a", "an", "the", "and", "or", "but", "for", "nor", "on", "at", "to", "by", "of", "in", "with", "vs"}


def sentences(text):
    return [s for s in re.split(r"(?<=[.!?])\\s+", text) if re.search(r"[A-Za-z]", s)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("file")
    ap.add_argument("--rules", required=True)
    ap.add_argument("--strict", action="store_true")
    args = ap.parse_args()
    with open(args.rules, encoding="utf-8") as fh:
        rules = json.load(fh)
    with open(args.file, encoding="utf-8") as fh:
        lines = fh.read().splitlines()

    findings = []

    def add(n, kind, msg):
        findings.append((n, kind, msg))

    product_names = rules.get("product_names", [])
    body_text = []
    for n, line in enumerate(lines, start=1):
        low = line.lower()
        if line.startswith("#"):
            words = line.lstrip("#").strip().split()
            if rules.get("heading_case") == "sentence":
                caps = [w for w in words[1:] if w[:1].isupper() and w.lower() not in SMALL
                        and not any(w.startswith(p.split()[0]) for p in product_names) and not w.isupper()]
                if len(caps) >= 2:
                    add(n, "heading", f"use sentence case: '{line.lstrip('#').strip()}'")
            continue
        body_text.append(line)
        for w in rules.get("banned_words", []):
            if re.search(rf"\\b{re.escape(w)}\\b", low):
                add(n, "banned", f"'{w}'")
        for bad, good in rules.get("preferred_terms", {}).items():
            if re.search(rf"\\b{re.escape(bad)}\\b", low):
                add(n, "term", f"'{bad}' -> {good}")
        for name in product_names:
            for m in re.finditer(re.escape(name), line, re.I):
                if m.group(0) != name:
                    add(n, "naming", f"'{m.group(0)}' should be '{name}'")
        if rules.get("emoji") is False and EMOJI_RE.search(line):
            add(n, "emoji", "emoji not allowed")
        if rules.get("contractions") == "required":
            for m in EXPANDED.finditer(line):
                add(n, "contraction", f"'{m.group(0)}' -> use the contraction")
        if rules.get("person") == "second" and re.search(r"\\b(users|the user|customers should)\\b", low):
            add(n, "person", "address the reader as 'you'")
        for s in sentences(line):
            wc = len(s.split())
            if wc > rules.get("max_sentence_words", 99):
                add(n, "length", f"{wc}-word sentence: '{s[:60]}...'")

    text = " ".join(body_text)
    sents = sentences(text)
    avg = sum(len(s.split()) for s in sents) / len(sents) if sents else 0
    if avg > rules.get("max_avg_sentence_words", 99):
        add(0, "length", f"average sentence {avg:.1f} words (max {rules['max_avg_sentence_words']})")
    excl = text.count("!")
    policy = rules.get("exclamation_marks")
    if (policy == "none" and excl) or (policy == "max_one_per_piece" and excl > 1):
        add(0, "exclamation", f"{excl} exclamation marks (policy: {policy})")

    for n, kind, msg in findings:
        print(f"{'line ' + str(n) if n else 'overall':9s} [{kind}] {msg}")
    by_kind = {}
    for _, kind, _ in findings:
        by_kind[kind] = by_kind.get(kind, 0) + 1
    print(f"\\n{len(findings)} findings" + (": " + ", ".join(f"{k} {v}" for k, v in sorted(by_kind.items())) if by_kind else " - on voice"))
    sys.exit(1 if args.strict and findings else 0)


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/voice-rules.json",
        content: `{
  "brand": "Acme",
  "banned_words": ["leverage", "synergy", "seamless", "revolutionary", "cutting-edge", "simply", "just", "utilize"],
  "preferred_terms": {"users": "customers", "account": "workspace", "click here": "descriptive link text", "e-mail": "email"},
  "product_names": ["Acme Invoices", "Acme Pay"],
  "max_avg_sentence_words": 18,
  "max_sentence_words": 30,
  "exclamation_marks": "max_one_per_piece",
  "emoji": false,
  "contractions": "required",
  "heading_case": "sentence",
  "person": "second"
}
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
    tools: ["Customer.io", "Loops", "Intercom", "HubSpot", "Braze", "Python"],
    tags: ["email marketing", "onboarding", "lifecycle", "saas", "activation", "retention"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: [
      "Lifecycle map with triggers, exit conditions and branches",
      "Copy for every email (subject, preview, body, CTA)",
      "Event tracking plan needed to power the flows",
      "Activation milestone candidates ranked by retention gap from your user data (script)",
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
2. Activation definition: the action(s) correlated with retention (e.g., "created a project and invited a teammate within 7 days"). If unknown, find candidates with \`python scripts/activation_candidates.py users.csv\` on a cohort old enough to measure retention (one row per user: retained 1/0 plus counts of candidate events in the first 7 days). It ranks "event >= threshold" milestones by the retention gap between users who reached them and those who did not, at usable coverage. Treat the winner as a hypothesis to confirm with a holdout.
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

## Expert techniques
- **One milestone per email, ordered by the shortest path to value:** list the 3–5 setup steps that precede the activation milestone; each onboarding email targets the first step the user has not done.
- **Behavioural branching beats more emails:** a 3-email flow with exits on each step outperforms a 7-email time-based drip, and annoys fewer active users.
- **Plain text from a person for the welcome email:** a short note from a named founder or CSM with one question invites replies — replies are both research and a positive engagement signal for mailbox providers.
- **Usage-based trial emails:** "You've created 12 reports — here's what happens to them when the trial ends" converts better than generic countdowns because it frames the loss of the user's own work. State plainly what happens (downgrade, data kept for N days).
- **Persona forks at signup:** one signup question ("What do you want to do first?") can route users into different first-value paths; keep it to 3–4 options.
- **Holdouts are non-negotiable:** 5–10% of eligible users receive no lifecycle emails for that flow; without them, you cannot separate the emails' effect from users who would have activated anyway.
- **Timing by natural usage frequency:** re-engagement thresholds should be a multiple (e.g. 2–3x) of the median gap between sessions for active users, not a fixed 14 days for every product.

## Output format
1. Lifecycle map from \`templates/lifecycle-map.md\` (table): Flow | Trigger | Exit condition | Emails | Goal metric | Holdout.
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
Input: analytics SaaS, 14-day trial, trial-to-paid 6%.
- \`activation_candidates.py\` on 2,000 users from last quarter: "teammates_invited_7d >= 1" → 51.5% retained vs 15.4% (coverage 55%); "projects_created_7d >= 1" shows no gap (almost everyone does it). Activation milestone = first report shared with a teammate within 7 days.
- O1 (signed up, no report after 24 h) → Subject: "Your first report in 3 minutes" · Body: one-sentence benefit, 3-step mini guide, button "Create my first report" deep-linking to the template gallery · Exit: report_created.
- O2 (report created, not shared after 48 h) → Subject: "Who else needs to see this?" · CTA "Share with a teammate" deep-linking to the share dialog · Exit: report_shared.
- T2 (3 days before trial end, usage-based) → "Your 12 reports and 3 shared dashboards stay available if you upgrade; on the free plan you keep 2 reports and the rest become read-only for 30 days."
- Holdout 10% per flow; success = report_shared within 7 days up vs holdout, then trial-to-paid.
`,
    files: [
      {
        path: "scripts/activation_candidates.py",
        content: `#!/usr/bin/env python3
"""Find candidate activation milestones: early actions associated with retention.

Input CSV, one row per user (a cohort old enough to measure retention):
  user_id, retained (1/0, e.g. still active on day 30 or converted to paid),
  then one column per candidate event with the count in the first N days after signup
  (e.g. projects_created_7d, teammates_invited_7d, integrations_connected_7d).

For each event and threshold (>=1, 2, 3, 5, 10) it reports: share of users reaching it
(coverage), retention if reached vs not, and the lift. A good activation milestone has
a large retention gap, coverage that onboarding can realistically raise (often 20-60%),
and is something emails can push users toward. Correlation, not causation: confirm with
an experiment (e.g. an onboarding email holdout) before making it a company metric.

Usage:
  pip install pandas
  python activation_candidates.py users.csv [--min-users 50] [--top 10]
"""
import argparse

import pandas as pd

THRESHOLDS = [1, 2, 3, 5, 10]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--min-users", type=int, default=50, help="min users on each side of a split")
    ap.add_argument("--top", type=int, default=10)
    args = ap.parse_args()

    df = pd.read_csv(args.csv)
    if "retained" not in df.columns:
        raise SystemExit("need a 'retained' column (1/0)")
    df["retained"] = pd.to_numeric(df["retained"], errors="coerce").fillna(0).clip(0, 1)
    events = [c for c in df.columns if c not in ("user_id", "retained") and pd.api.types.is_numeric_dtype(df[c])]
    base = df["retained"].mean()
    print(f"{len(df)} users, baseline retention {base:.1%}, {len(events)} candidate events\\n")

    rows = []
    for ev in events:
        for t in THRESHOLDS:
            reached = df[ev] >= t
            n_yes, n_no = int(reached.sum()), int((~reached).sum())
            if n_yes < args.min_users or n_no < args.min_users:
                continue
            r_yes = df.loc[reached, "retained"].mean()
            r_no = df.loc[~reached, "retained"].mean()
            rows.append({"milestone": f"{ev} >= {t}", "coverage%": round(100 * n_yes / len(df), 1),
                         "retained_if_reached%": round(100 * r_yes, 1), "retained_if_not%": round(100 * r_no, 1),
                         "gap_pts": round(100 * (r_yes - r_no), 1), "lift": round(r_yes / r_no, 2) if r_no else None})
    if not rows:
        raise SystemExit("no milestone has enough users on both sides; lower --min-users or use a bigger cohort")
    out = pd.DataFrame(rows)
    # score favours big gaps at meaningful coverage (coverage near 50% splits the base best)
    out["score"] = (out["gap_pts"] * (1 - (out["coverage%"] / 100 - 0.5).abs())).round(1)
    out = out.sort_values("score", ascending=False)
    pd.set_option("display.width", 200)
    print(out.head(args.top).to_string(index=False))
    best = out.iloc[0]
    print(f"\\nStrongest candidate: '{best['milestone']}' — {best['retained_if_reached%']}% retained when reached vs "
          f"{best['retained_if_not%']}% when not, reached by {best['coverage%']}% of users.")
    print("Next: make this the onboarding flow's goal event, then test causality with an email holdout.")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/lifecycle-map.md",
        content: `# Lifecycle email program — {product}
Activation milestone: {event >= threshold within N days} (evidence: {retention if reached vs not})
Frequency cap: max {1} lifecycle email per user per day across all flows · Quiet hours: {local 21:00-08:00}

## Flows
| Flow | Entry trigger | Exit condition | Emails (delay) | Goal metric | Holdout |
|---|---|---|---|---|---|
| Welcome | signed_up | — | W1 (0 min) | setup_completed within 24 h | 10% |
| Onboarding | signed_up AND NOT {milestone} | {milestone} event | O1 (+1 d), O2 (+3 d), O3 (+5 d) | {milestone} within 7 d | 10% |
| Trial conversion | trial_started | subscription_started | T1 (day {x}), T2 (-3 d), T3 (-1 d), T4 (expiry) | trial-to-paid | — |
| Feature adoption | {N} sessions AND NOT used {feature} | used {feature} | F1, F2 (+4 d) | {feature} adoption | 10% |
| Re-engagement | no login for {14} d | login | R1, R2 (+5 d) | return within 14 d | 10% |
| Win-back | subscription_cancelled | subscription_started | WB1 (+30 d), WB2 (+60 d), WB3 (+90 d) | reactivation | — |

## Email spec (copy one block per email)
### {Flow} — {code} — {name}
- Trigger / delay: ...
- Send only if: ... · Suppress if: ...
- Subject: ... · Preview: ...
- Body (under 150 words for action emails): ...
- Primary CTA (button + text link): ... -> deep link: {app URL with exact screen}
- P.S.: ...
- Success = {event} within 48 h

## Event tracking plan
| Event | When it fires | Properties | Used by |
|---|---|---|---|
| signed_up | account created | plan, signup_source, persona, company_size | all flows |
| setup_completed | onboarding checklist done | steps_completed | welcome |
| {milestone_event} | ... | ... | onboarding exit |
| trial_started / subscription_started / subscription_cancelled | billing events | plan, mrr, reason | trial, win-back |
| {feature}_used | ... | ... | adoption |

## Measurement
- Per email: milestone completion within 48 h, treated vs holdout
- Per flow: activation rate, trial-to-paid, day-30 retention, unsubscribes per 1,000
`,
      },
    ],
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
      "Sample size, detectable-lift feasibility and significance + SRM checks (script included)",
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
5. **Feasibility decision:** run the inverse question first — \`python scripts/ab_sample_size.py --baseline 0.03 --weekly 20000 --weeks 4\` prints the smallest relative lift detectable in that time (with 3+ variants add \`--variants 3\`; alpha is Bonferroni-adjusted). If duration exceeds ~6–8 weeks, or the detectable lift is larger than any realistic effect of the change, do not run it as an A/B test: test a bolder change (bigger MDE), move to a higher-traffic page or metric higher in the funnel, or use qualitative research instead.
6. **QA before launch:** variants render on all major browsers/devices, tracking fires in each variant, no flicker, sample ratio check plan (traffic split should match the configured allocation; a significant mismatch — sample ratio mismatch — invalidates results).
7. **Run without peeking-based decisions.** Do not stop when the dashboard turns green early; stop at the planned sample size (or use a tool that implements sequential testing correctly).
8. **Analyze** with the same script (\`--analyze\` mode, \`--split\` for non-50/50 allocations): two-proportion z-test, p-value, confidence interval of the difference, and a sample ratio mismatch check (p under 0.001 = stop and find the cause before reading results). Report the effect with its interval, not only "significant/not significant". Check segments only as exploration, not as new conclusions.
9. **Decide and document:** ship, iterate, or discard; record learnings in an experiment log so the team does not re-test the same idea.

## Expert rules
- **MDE from economics, not hope:** pick the smallest lift worth shipping (e.g. the lift that pays for the engineering time within a quarter). If the feasibility check says you can only detect lifts 3x larger, the test cannot answer the question.
- **Primary metric closest to value that still has volume:** signups beat "button clicks" (too far from value) and revenue per visitor (too noisy at low traffic) for most landing page tests; for pricing tests use revenue per visitor with a longer duration.
- **Ratio metrics need the right unit:** if randomising by user, analyse per user (conversion per user), not per session or per pageview — mixing units understates variance and creates false wins.
- **Novelty and day-of-week effects:** run full weeks; for changes to a familiar UI, look at the effect in week 1 vs week 2 before shipping.
- **Email tests:** randomise recipients, use click-to-conversion or conversion per recipient, not opens (inflated by privacy features).
- **Bayesian dashboards and sequential tests** are fine when the tool implements them correctly; the failure mode is peeking at a fixed-horizon frequentist test and stopping on the first green day.
- **A winner still needs a holdback when stakes are high:** keep 5–10% on control for a few weeks after rollout to confirm the effect persists.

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
Baseline 3% signup rate, target relative MDE 10% (3.0% → 3.3%), alpha 0.05, power 0.8: the script returns 53,211 visitors per variant. With 20,000 eligible visitors per week, a 2-variant test needs 6 weeks — borderline. Feasibility mode for 4 weeks: smallest detectable lift +11.6%. Decision: test a bolder change (new hero + social proof block) targeting a 20% MDE (13,914 per variant, 2 weeks).
Readout two weeks later: A 309/10,300 (3.00%), B 330/9,700 (3.40%), p = 0.11 — but SRM p under 0.001 (planned 50/50, observed 51.5/48.5): a redirect in variant B dropped some visitors before tracking fired. Result invalid; fix the redirect and re-run rather than report a "+13% trend".
`,
    files: [
      {
        path: "scripts/ab_sample_size.py",
        content: `#!/usr/bin/env python3
"""A/B test sample size and two-proportion z-test (standard library only).

Plan:
  python ab_sample_size.py --baseline 0.03 --mde 0.10 [--alpha 0.05 --power 0.8 --weekly 20000 --variants 2]
Feasibility (what lift can we detect in N weeks?):
  python ab_sample_size.py --baseline 0.03 --weekly 20000 --weeks 4 [--variants 3]
Analyze:
  python ab_sample_size.py --analyze --n-a 2000 --x-a 76 --n-b 2000 --x-b 82 [--split 0.5]

With more than 2 variants, alpha is Bonferroni-adjusted (alpha / number of comparisons
with control) so the family-wise false-positive rate stays at the chosen alpha.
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
    ap.add_argument("--weeks", type=int, help="feasibility mode: detectable MDE within this many weeks")
    ap.add_argument("--split", type=float, default=0.5, help="planned share of traffic in A for the SRM check")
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
        total = args.n_a + args.n_b
        expected = total * args.split
        srm_z = (args.n_a - expected) / math.sqrt(total * args.split * (1 - args.split))
        srm_p = 2 * (1 - Z.cdf(abs(srm_z)))
        print(f"SRM check ({args.split:.0%}/{1 - args.split:.0%} planned): p={srm_p:.4f}"
              + ("  <- sample ratio mismatch: do not trust the result, find the cause" if srm_p < 0.001 else ""))
        print("Significant at alpha" if p < args.alpha else "Not significant: treat as inconclusive, not as 'no effect'.")
        return

    comparisons = max(args.variants - 1, 1)
    alpha = args.alpha / comparisons
    if comparisons > 1:
        print(f"{args.variants} variants: Bonferroni-adjusted alpha = {alpha:.4f} per comparison")
    if args.weeks:
        if args.baseline is None or not args.weekly:
            ap.error("--weeks needs --baseline and --weekly")
        per_variant = args.weekly * args.weeks // args.variants
        lo, hi = 0.001, 10.0
        if sample_size(args.baseline, hi, alpha, args.power) > per_variant:
            print("Not feasible: even a 10x lift would not be detectable; use a higher-traffic page or metric.")
            return
        for _ in range(60):
            mid = (lo + hi) / 2
            if sample_size(args.baseline, mid, alpha, args.power) > per_variant:
                lo = mid
            else:
                hi = mid
        print(f"{args.weeks} week(s) x {args.weekly:,}/week -> {per_variant:,} per variant")
        print(f"Smallest detectable relative lift: {hi:+.1%} ({args.baseline:.2%} -> {args.baseline * (1 + hi):.2%})")
        if hi > 0.3:
            print("Only very large effects are detectable: test bold changes, not tweaks.")
        return
    if args.baseline is None or args.mde is None:
        ap.error("--baseline and --mde are required for planning")
    n = sample_size(args.baseline, args.mde, alpha, args.power)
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
      "Top verbatim phrases by group and rating band, redundant sub-phrases removed (script included)",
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
2. **Quantify phrases** with \`python scripts/voc_phrases.py feedback.csv --text-col text --rating-col rating --group-col source --out phrases.csv\` to list the most frequent 2–4 word phrases per group (own vs competitor) and rating band, counted once per piece of feedback, with redundant sub-phrases removed. Frequent phrases in 1–3 star reviews = pains/objections; in 4–5 star reviews = outcomes and loved attributes; in competitors' 1–3 star reviews = switching triggers you can target.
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

## Expert techniques
- **Read the 3-star reviews first:** they are the most balanced and contain both the value and the friction ("does X well, but Y") — the best raw material for objection handling.
- **Switch interviews (JTBD timeline):** first thought → passive looking → active looking → deciding → first use. Ask for the moment ("what happened that week?"), the alternatives considered, and the anxiety right before buying; triggers and anxieties are what copy most often misses.
- **Intensity markers:** words like "finally", "nightmare", "hate", "saved", "can't believe", all-caps and exclamation marks signal emotional weight; rank themes by frequency x intensity, not frequency alone.
- **Before/after pairs:** for each loved attribute, capture the before state in the customer's words ("I used to spend Sunday night on invoices") — before/after pairs become PAS and BAB copy almost verbatim.
- **Survey question design:** open questions with one concept each ("What nearly stopped you from signing up?"), placed right after the moment (post-signup, post-purchase); avoid leading wording.
- **Sample discipline:** 50+ pieces of feedback per segment before trusting frequencies; for interviews, themes usually start repeating after a handful of conversations per segment — stop when new interviews add no new themes.
- **Verbatim permission:** public reviews can inform copy, but quoting a named person in ads or on the site needs their permission (and platform terms may restrict reuse).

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

Counts document frequency (a phrase counts once per piece of feedback), keeps the
longest phrase when shorter ones only occur inside it ("support actually answers"
instead of also "support actually" and "actually answers"), and can split by any
column, e.g. own vs competitor reviews (--group-col source).

Usage:
  pip install pandas
  python voc_phrases.py feedback.csv --text-col text [--rating-col rating] [--group-col source] \\
      [--top 30] [--min-count 2] [--out phrases.csv]
"""
import argparse
import re
from collections import Counter

import pandas as pd

WORD_RE = re.compile(r"[a-z0-9][a-z0-9']*")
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


def top_phrases(texts, top, min_count=1):
    counter = Counter()
    for text in texts:
        counter.update(set(ngrams(text)))  # count once per review = document frequency
    items = [(p, c) for p, c in counter.items() if c >= min_count]
    # drop a phrase when a longer phrase containing it has the same count (it adds no information)
    longer = sorted(items, key=lambda pc: -len(pc[0].split()))
    kept = []
    for phrase, count in sorted(items, key=lambda pc: (-pc[1], -len(pc[0].split()))):
        padded = f" {phrase} "
        if any(c == count and len(q.split()) > len(phrase.split()) and padded in f" {q} " for q, c in longer):
            continue
        kept.append((phrase, count))
    return kept[:top]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--text-col", default="text")
    ap.add_argument("--rating-col")
    ap.add_argument("--group-col", help="split by this column too, e.g. source (own/competitor)")
    ap.add_argument("--top", type=int, default=30)
    ap.add_argument("--min-count", type=int, default=2)
    ap.add_argument("--out", help="write all groups' phrases to CSV")
    args = ap.parse_args()

    df = pd.read_csv(args.csv)
    df[args.text_col] = df[args.text_col].fillna("").astype(str)
    outer = {"all": df}
    if args.group_col:
        outer = {str(k): g for k, g in df.groupby(args.group_col)}
    groups = {}
    for oname, odf in outer.items():
        if args.rating_col and args.rating_col in df.columns:
            ratings = pd.to_numeric(odf[args.rating_col], errors="coerce")
            groups[f"{oname} / low (1-3)"] = odf[ratings <= 3]
            groups[f"{oname} / high (4-5)"] = odf[ratings >= 4]
        else:
            groups[oname] = odf

    rows = []
    for name, g in groups.items():
        if g.empty:
            continue
        print(f"== {name}: {len(g)} pieces of feedback ==")
        for phrase, count in top_phrases(g[args.text_col], args.top, args.min_count):
            share = 100 * count / max(len(g), 1)
            rows.append({"group": name, "phrase": phrase, "count": count, "share%": round(share, 1)})
            print(f"{count:5d}  {share:5.1f}%  {phrase}")
        print()
    if args.out:
        pd.DataFrame(rows).to_csv(args.out, index=False)
        print(f"Wrote {args.out}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "ai-ugc-ad-script-writer",
    title: "AI UGC Ad Script Writer",
    category: "marketing",
    tagline: "UGC-style TikTok, Reels and Meta ad scripts with hooks, shot lists and on-screen text, timing-checked before you film.",
    description: "Writes UGC-style short video ad scripts for TikTok, Instagram Reels, Meta feed and YouTube Shorts: angle and hook variants, problem-solution-demo-proof-CTA beats with exact timings, voice-over, on-screen text and shot lists for creators or AI avatars, then runs a bundled checker for words per second, a hook that lands in 2 seconds, sound-off overlays, static shots, CTA presence and risky claims. Use when the user asks for UGC ad scripts, TikTok or Reels ad scripts, creator briefs, or hooks for paid social.",
    tools: ["TikTok Ads Manager","Meta Ads Manager","CapCut","Python"],
    tags: ["ugc","tiktok ads","reels","ad scripts","hooks","paid social","creative testing"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: ["3–5 script variants with distinct angles and timed beats","Shot list and on-screen text per beat, ready for a creator or AI avatar tool","5 alternative hooks per winning angle for testing","Checker report and HTML timeline: pacing, hook timing, CTA, claim flags"],
    examplePrompts: ["Write 3 UGC TikTok ad scripts for our cold-brew bottle, 20–30 seconds, with shot lists.","Give me 10 hooks for a Reels ad for a habit-tracking app.","Here's our current UGC script. Why does it lose people in the first 3 seconds? Fix it."],
    publishedAt: "2026-12-15",
    trending: true,
    body: `# AI UGC Ad Script Writer

Write short video ads that look like a person talking to a friend, not a commercial: a hook that lands before the thumb moves, one problem the viewer recognises, the product shown working, proof, and one clear action. Each script is timed beat by beat, filmable from its shot list (by a creator or an AI avatar tool) and checked by \`scripts/check_ugc_script.py\` before anyone presses record.

## When to use
- Paid social creatives for TikTok, Reels, Meta feed/Stories or YouTube Shorts.
- Briefing UGC creators or generating avatar/voice ads with AI video tools.
- Diagnosing a script that loses viewers early or never converts.

## Inputs to gather
Use \`templates/ugc-brief.md\`. Minimum: product + offer, audience, top pains in customer words, the proof you can substantiate, claims you must not make, platform and length. If reviews or comments are available, mine them for exact phrases; that language becomes hooks and on-screen text. Never invent testimonials, ratings or numbers.

## Workflow
1. **Pick 3–5 angles** (one variant each), each a different reason to buy:
   - *Problem-first* ("I was tired of…"), *Before/after routine*, *Us vs. the usual way*, *Objection-buster* ("I thought it was a gimmick until…"), *Unboxing/first try*, *Listicle* ("3 reasons I switched").
   Different angles beat different wordings of the same angle when testing.
2. **Write the hook (0–2 s)**. It must work with sound off and on:
   - spoken line ≤ 6 words (≈ 2 s at 3 words/s); on-screen text from frame 1 (≤ 7 words);
   - visual action in the first frame (something moving, dropped, opened, pointed at);
   - patterns: call out the viewer ("If your iced coffee is watery by 10am…"), confession ("I stopped buying…"), contrarian ("Stop washing your … like this"), result-first (show the end state), question that the next beat answers.
   - Write 5 hook alternatives for the strongest angle; hooks are the cheapest thing to test.
3. **Beats** (default 20–30 s; Reels/Meta 15–30 s, TikTok/Shorts 15–45 s):
   | Beat | Time (30 s ad) | Job |
   |---|---|---|
   | hook | 0–2 s | stop the scroll |
   | problem / agitate | 2–7 s | one pain, in customer words |
   | solution | 7–11 s | product enters as the obvious fix |
   | demo | 11–19 s | it working, in hand, real conditions |
   | proof | 19–25 s | a number you can substantiate, a review quote, a visible result |
   | offer + cta | 25–30 s | one action + reason to act now |
4. **Pacing rules** (checker defaults):
   - voice-over ≤ 3.0 words per second per beat (≈ 180 wpm, natural fast UGC); above 3.3 is an error;
   - on-screen text ≤ 7 words per overlay and readable in the beat's time;
   - new shot or angle at least every 2–4 s; no single shot over 5 s;
   - CTA in the last beat with an action verb, and the same words on screen.
5. **Shot list**: for each beat, write the framing (selfie, top-down, over-shoulder, screen recording), the action and the props. Native look: handheld phone, natural light, real kitchen/bathroom/desk, creator's own voice. For AI avatars, keep the avatar on screen ≤ 50% of the runtime and fill the rest with product b-roll (avatars look least convincing in long talking shots).
6. **Write the JSON** in the format of \`templates/script.example.json\` and run:
   \`\`\`bash
   python scripts/check_ugc_script.py scripts.json --html timeline.html
   \`\`\`
   Fix every ERROR (gaps/overlaps, hook not at 0 or without overlay, > 3.3 w/s, missing CTA). Fix or justify every WARN (pace above 3.0, long hook, static shots, missing problem/demo beat, risky claims, missing paid-partnership disclosure). Re-run until PASS.
7. **Test plan**: launch the variants against the same audience and budget; judge hooks on 3-second view rate and thumb-stop, bodies on hold rate and click-through, offers on conversion. Change one element per round.

## Output format
For each variant:
\`\`\`
### Variant A: <angle> · <platform> · <length> s
| Time | Beat | Voice-over | On-screen text | Shot |
|0–2s | hook | ... | ... | ... |
...
Alt hooks: 1) ... 2) ... 3) ... 4) ... 5) ...
Creator notes: tone, wardrobe, setting, props, what NOT to say
\`\`\`
Then the checker summary line per variant and a one-paragraph test plan.

## Quality checklist
- Checker: 0 errors; warnings fixed or justified in writing.
- Each variant is a different angle, not a reworded copy.
- The hook works muted (overlay from 0 s) and is spoken in ≤ 2 s.
- The product is shown working, not just held.
- Every number or claim is one the brand can substantiate; regulated claims removed.
- Paid creator content carries the platform's paid-partnership label or #ad; AI avatars and AI voices follow the platform's AI-content disclosure rules.

## Pitfalls to avoid
- Opening with the brand name, a logo, or "Hey guys". The first 2 s belong to the viewer's problem or a visual surprise.
- Packing 90 words into 20 s: creators rush, captions fly past, nobody absorbs the offer.
- Fake reviews, invented stats ("9 out of 10 users…"), "guaranteed" results, before/after health or weight claims. They get ads rejected and create legal risk.
- A different promise in the ad and on the landing page; the click bounces.
- One CTA on screen and another spoken ("link in bio" vs "tap shop now").
- Testing five hooks on five different bodies: you learn nothing about either.

## Example
Input: "Write a UGC TikTok ad for our cold-brew bottle, ~25 s."

Variant A (beginning):
\`\`\`
| 0–2s | hook    | "I stopped buying $6 iced coffee." | I quit the $6 iced coffee | Selfie, drops café cup in bin |
| 2–6s | problem | "Every morning, same line, same price, and it was watery by ten." | $6 x 5 days = $30/week | Bank app (blurred) → queue |
\`\`\`
Checker:
\`\`\`
== Variant A (Problem-first: the $6 coffee habit) · 23 s · 6 beats · 62 VO words · 2.70 w/s avg · 0 error(s), 0 warning(s)
\`\`\`
`,
    files: [
      {
        path: "scripts/check_ugc_script.py",
        content: `#!/usr/bin/env python3
"""Check UGC-style short video ad scripts for timing, hook, pacing, CTA and claim risk.

usage: python scripts/check_ugc_script.py scripts.json [--html timeline.html] [--wps-max 3.0] [--strict]

scripts.json: {"product": ..., "platform": "tiktok|reels|meta_feed|youtube_shorts", "paid_partnership": bool,
  "variants": [{"id": "A", "angle": "...", "beats": [
     {"start": 0, "end": 2, "type": "hook|problem|agitate|solution|demo|proof|offer|cta",
      "vo": "spoken words", "on_screen": "text overlay", "shot": "what the camera sees"}]}]}

Rules (house rules for paid social, tune with flags): timeline starts at 0 with no gaps/overlaps;
hook beat starts at 0 with on-screen text and spoken words that fit in 2 s; voice-over at most
--wps-max words per second per beat (default 3.0, about 180 wpm); on-screen text short enough to read;
no static shot longer than 5 s; a CTA with an action verb in the last beat; risky claims flagged.
Exit 1 on errors (or warnings with --strict). Standard library only.
"""
import argparse
import html
import json
import re
import sys

RANGES = {"tiktok": (15, 45), "reels": (15, 30), "meta_feed": (15, 30), "youtube_shorts": (15, 45)}
CTA_VERBS = r"\\b(shop|buy|get|try|tap|click|order|download|grab|sign up|join|book|use code|claim|start|link in bio|see)\\b"
CLAIMS = [r"\\bguarantee[ds]?\\b", r"\\bcures?\\b", r"\\b100\\s?%", r"#1\\b", r"\\bnumber one\\b", r"\\bclinically proven\\b",
          r"\\bdoctor[- ]recommended\\b", r"\\bdermatologist[- ]approved\\b", r"\\blose \\d+\\s?(lbs?|kg|pounds)\\b",
          r"\\bin (\\d+|one|two|three|seven) days?\\b", r"\\bbest\\b.*\\bin the world\\b", r"\\bno side effects\\b",
          r"\\brisk[- ]free\\b", r"\\bget rich\\b", r"\\bpassive income\\b"]
COLORS = {"hook": "#d9480f", "problem": "#868e96", "agitate": "#495057", "solution": "#2f5bea", "demo": "#1c7ed6",
          "proof": "#2b8a3e", "offer": "#ae3ec9", "cta": "#e67700"}


def nwords(s):
    return len(re.findall(r"[\\w'’$%.-]+", s or ""))


def check(v, platform, wps_max, paid):
    msgs = []
    add = lambda lvl, where, m: msgs.append((lvl, where, m))
    beats = sorted(v.get("beats", []), key=lambda b: b["start"])
    if not beats:
        add("ERROR", "timeline", "no beats")
        return msgs, 0
    if beats[0]["start"] != 0:
        add("ERROR", "timeline", f"first beat starts at {beats[0]['start']} s, not 0")
    for a, b in zip(beats, beats[1:]):
        if b["start"] > a["end"] + 1e-9:
            add("ERROR", "timeline", f"gap {a['end']}–{b['start']} s (dead air)")
        elif b["start"] < a["end"] - 1e-9:
            add("ERROR", "timeline", f"overlap {b['start']}–{a['end']} s")
    total = beats[-1]["end"]
    lo, hi = RANGES.get(platform, (15, 60))
    if not lo <= total <= hi:
        add("WARN", "duration", f"{total:g} s; {platform} ads in this playbook run {lo}–{hi} s")
    h = beats[0]
    if h.get("type") != "hook":
        add("ERROR", "hook", "first beat is not a hook")
    if not (h.get("on_screen") or "").strip():
        add("ERROR", "hook", "no on-screen text in the hook: most feed viewers start with sound off")
    hook_words = nwords(h.get("vo"))
    if hook_words and hook_words / wps_max > 2.0 + 1e-9:
        add("WARN", "hook", f"hook line is {hook_words} words (~{hook_words / wps_max:.1f} s at {wps_max:g} w/s); the promise must land in 2 s")
    if h["end"] - h["start"] > 3.0:
        add("WARN", "hook", f"hook beat lasts {h['end'] - h['start']:g} s; cut to the problem by ~3 s")
    for i, b in enumerate(beats):
        dur = b["end"] - b["start"]
        where = f"{b['start']:g}–{b['end']:g}s {b.get('type', '?')}"
        if dur <= 0:
            add("ERROR", where, "zero or negative duration")
            continue
        w = nwords(b.get("vo"))
        rate = w / dur
        b["_wps"] = rate
        if rate > wps_max + 0.3:
            add("ERROR", where, f"{w} words in {dur:g} s = {rate:.1f} w/s: unreadable as captions, rushed as speech")
        elif rate > wps_max:
            add("WARN", where, f"{rate:.1f} w/s (target ≤ {wps_max:g})")
        ow = nwords(b.get("on_screen"))
        if ow > 7:
            add("WARN", where, f"on-screen text is {ow} words; keep overlays ≤ 7 words")
        if ow and ow / dur > 3.5:
            add("WARN", where, f"on-screen text {ow} words for {dur:g} s: too fast to read")
        if not (b.get("shot") or "").strip():
            add("WARN", where, "no shot described")
        elif dur > 5:
            add("WARN", where, f"one shot for {dur:g} s; change angle or add a cutaway every 2–4 s")
    types = [b.get("type") for b in beats]
    if "problem" not in types and "agitate" not in types:
        add("WARN", "structure", "no problem beat: the viewer is never told why they need it")
    if not {"demo", "proof"} & set(types):
        add("WARN", "structure", "no demo or proof beat: show the product working, not just talked about")
    last = beats[-1]
    last_text = f"{last.get('vo', '')} {last.get('on_screen', '')}".lower()
    if last.get("type") != "cta" or not re.search(CTA_VERBS, last_text):
        add("ERROR", "cta", "last beat must be a CTA with an action verb (shop, try, tap, get, use code…)")
    alltext = " ".join(f"{b.get('vo', '')} {b.get('on_screen', '')}" for b in beats).lower()
    for rx in CLAIMS:
        m = re.search(rx, alltext)
        if m:
            add("WARN", "claims", f"'{m.group(0)}' needs substantiation or removal (ad review and consumer law)")
    if paid and not re.search(r"#ad\\b|paid partnership|sponsored", alltext + " " + (v.get("disclosure") or "").lower()):
        add("WARN", "disclosure", "creator ad: use the platform's paid-partnership label or say #ad")
    return msgs, total


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("scripts")
    ap.add_argument("--html")
    ap.add_argument("--wps-max", type=float, default=3.0)
    ap.add_argument("--strict", action="store_true")
    a = ap.parse_args()
    data = json.load(open(a.scripts, encoding="utf-8"))
    platform = data.get("platform", "tiktok")
    paid = bool(data.get("paid_partnership"))
    te = tw = 0
    results = []
    for v in data["variants"]:
        msgs, total = check(v, platform, a.wps_max, paid)
        ne = sum(m[0] == "ERROR" for m in msgs)
        nw = len(msgs) - ne
        te += ne
        tw += nw
        beats = sorted(v["beats"], key=lambda b: b["start"])
        words = sum(nwords(b.get("vo")) for b in beats)
        print(f"== Variant {v['id']} ({v.get('angle', '')}) · {total:g} s · {len(beats)} beats · {words} VO words · {words / total if total else 0:.2f} w/s avg · {ne} error(s), {nw} warning(s)")
        for b in beats:
            print(f"   {b['start']:>4g}–{b['end']:<4g} {b.get('type', '?'):<8} {b.get('_wps', 0):>4.1f} w/s  VO: {(b.get('vo') or '')[:60]}")
        for lvl, where, m in sorted(msgs, key=lambda x: x[0] != "ERROR"):
            print(f"   {lvl:5} {where}: {m}")
        print()
        results.append((v, beats, msgs, total))
    status = "PASS" if te == 0 and (tw == 0 or not a.strict) else "FAIL"
    print(f"{len(data['variants'])} variant(s) for {platform}: {te} error(s), {tw} warning(s) · {status}")
    if a.html:
        write_html(a.html, data, results, a.wps_max)
    sys.exit(0 if status == "PASS" else 1)


def write_html(path, data, results, wps_max):
    longest = max(t for *_, t in results) or 1
    css = ("body{font:13px/1.4 system-ui,sans-serif;margin:0;padding:26px;background:#f7f6f3;color:#1b1b1b}h1{font-size:19px;margin:0 0 4px}"
           ".sub{color:#666;margin:0 0 18px}.v{background:#fff;border:1px solid #e3e1dc;border-radius:12px;padding:14px 16px;margin-bottom:14px}"
           ".v h2{font-size:14px;margin:0 0 10px}.track{position:relative;height:58px;border-radius:8px;background:#f1f0ec;overflow:hidden}"
           ".b{position:absolute;top:0;bottom:0;color:#fff;padding:5px 6px;font-size:11px;line-height:1.2;border-right:2px solid #fff;overflow:hidden}"
           ".b small{display:block;opacity:.85}.scale{position:relative;height:16px;font-size:10px;color:#888}.scale span{position:absolute;transform:translateX(-50%)}"
           ".mark{position:absolute;top:-4px;bottom:-4px;border-left:2px dashed #1b1b1b}.wps{position:relative;height:34px;margin-top:6px}"
           ".bar{position:absolute;bottom:0;background:#adb5bd;border-right:2px solid #fff}.bar.hot{background:#e03131}.lim{position:absolute;left:0;right:0;border-top:1px dashed #e03131}"
           "ul{margin:8px 0 0;padding-left:16px}li{margin:2px 0}.E{color:#b42318;font-weight:700}.W{color:#b54708;font-weight:700}")
    out = [f"<!doctype html><meta charset=utf-8><title>UGC script check</title><style>{css}</style>",
           f"<h1>{html.escape(data.get('product', 'Ad'))}: UGC script timing</h1>",
           f"<p class=sub>{html.escape(data.get('platform', ''))} · {len(results)} variants · bars = words per second (red above {wps_max:g}) · dashed line = 2 s hook deadline</p>"]
    for v, beats, msgs, total in results:
        pct = lambda t: 100 * t / longest
        out.append(f"<div class=v><h2>Variant {html.escape(str(v['id']))}: {html.escape(v.get('angle', ''))} · {total:g} s</h2><div class=track>")
        for b in beats:
            c = COLORS.get(b.get("type"), "#555")
            out.append(f"<div class=b style='left:{pct(b['start'])}%;width:{pct(b['end'] - b['start'])}%;background:{c}'>"
                       f"<b>{html.escape(b.get('type', ''))}</b><small>{html.escape((b.get('on_screen') or '')[:40])}</small></div>")
        out.append(f"<div class=mark style='left:{pct(2)}%'></div></div><div class=wps>")
        top = max(wps_max * 1.4, max(b.get('_wps', 0) for b in beats))
        out.append(f"<div class=lim style='bottom:{100 * wps_max / top}%'></div>")
        for b in beats:
            hgt = 100 * b.get("_wps", 0) / top
            out.append(f"<div class='bar {'hot' if b.get('_wps', 0) > wps_max else ''}' style='left:{pct(b['start'])}%;width:{pct(b['end'] - b['start'])}%;height:{hgt}%' title='{b.get('_wps', 0):.1f} w/s'></div>")
        out.append("</div><div class=scale>" + "".join(f"<span style='left:{pct(t)}%'>{t}s</span>" for t in range(0, int(longest) + 1, 5)) + "</div><ul>")
        for lvl, where, m in sorted(msgs, key=lambda x: x[0] != "ERROR"):
            out.append(f"<li><span class={lvl[0]}>{lvl}</span> {html.escape(where)}: {html.escape(m)}</li>")
        if not msgs:
            out.append("<li>No issues.</li>")
        out.append("</ul></div>")
    open(path, "w", encoding="utf-8").write("".join(out))


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/script.example.json",
        content: `{
  "product": "Brewlet cold-brew bottle (demo product)",
  "platform": "tiktok",
  "paid_partnership": true,
  "variants": [
    {
      "id": "A",
      "angle": "Problem-first: the $6 coffee habit",
      "disclosure": "Paid partnership label on",
      "beats": [
        { "start": 0, "end": 2, "type": "hook", "vo": "I stopped buying $6 iced coffee.", "on_screen": "I quit the $6 iced coffee", "shot": "Selfie, creator holding a café cup, drops it in the bin" },
        { "start": 2, "end": 6, "type": "problem", "vo": "Every morning, same line, same price, and it was watery by ten.", "on_screen": "$6 x 5 days = $30/week", "shot": "Phone screen: bank app with coffee charges (blurred), cut to queue" },
        { "start": 6, "end": 10, "type": "solution", "vo": "Now I make it at home in this. Grounds in, water in.", "on_screen": "Brewlet bottle", "shot": "Kitchen counter, top-down: scoop grounds into filter" },
        { "start": 10, "end": 15, "type": "demo", "vo": "Overnight in the fridge, filter out, done. Smooth, not bitter.", "on_screen": "12 h in the fridge → done", "shot": "Fridge door close, jump cut to morning, filter lifted out, pour over ice" },
        { "start": 15, "end": 19, "type": "proof", "vo": "It makes four glasses, so one batch covers my week.", "on_screen": "1 batch = 4 glasses", "shot": "Four glasses lined up, creator sips, genuine reaction" },
        { "start": 19, "end": 23, "type": "cta", "vo": "Tap the link to get yours. Code BREW10 takes ten percent off.", "on_screen": "Code BREW10 · tap to shop", "shot": "Bottle to camera, creator points at the on-screen button" }
      ]
    }
  ]
}
`,
      },
      {
        path: "templates/ugc-brief.md",
        content: `# UGC ad brief (fill before writing scripts)

Product: <name, price, offer/code>
Landing page: <URL the ad sends to; the first screen must match the ad's promise>
Audience: <who, situation, what they use today>
Top 3 pains (in customer words, from reviews/comments/support tickets):
1.
2.
3.
Proof available: <reviews count/rating, numbers you can substantiate, demo-able result>
Objections: <price, "will it work for me", time, trust>
Claims we may NOT make: <regulated claims, unsubstantiated numbers, competitor names>
Platform + placement: <TikTok in-feed / Reels / Meta feed / Shorts>, aspect 9:16, length target <15/30 s>
Creator: <persona, voice, setting>; AI avatar or AI voice? <yes/no → disclosure plan>
Disclosure: <paid-partnership label / #ad>
Variants wanted: <n> × hooks per variant: <n>
`,
      },
    ],
  },
];

export default skills;
