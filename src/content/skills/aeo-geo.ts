import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "ai-citation-optimizer",
    title: "AI Citation Optimizer",
    category: "aeo-geo",
    tagline: "Rewrite pages so ChatGPT, Perplexity, Gemini and Claude quote you as the source.",
    description:
      "Audits and rewrites web pages to make them easy for AI answer engines to retrieve, understand and cite: answer-first passages, self-contained chunks, explicit facts with numbers and dates, sourced claims, clear entities and structure. Includes a passage-level citability scoring script. Use when the user asks to get cited by ChatGPT, Perplexity, Gemini, Claude or Google AI Overviews, GEO or AEO optimization, or why AI tools quote competitors instead of them.",
    tools: ["ChatGPT", "Perplexity", "Google AI Overviews", "Claude", "Python"],
    tags: ["geo", "aeo", "ai citations", "llm seo", "content optimization"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api", "agent-sdk"],
    outcomes: [
      "Passage-by-passage citability score for any page",
      "Rewritten answer-first sections ready to paste",
      "Fact sheet of verifiable claims with sources to add",
      "Before/after test plan across 4 AI assistants",
    ],
    examplePrompts: [
      "Optimize this article so Perplexity cites it for 'how to reduce churn'",
      "Why does ChatGPT quote my competitor's pricing page and not mine?",
      "Score this page for AI citability and rewrite the weakest sections",
    ],
    publishedAt: "2026-01-12",
    featured: true,
    body: `# AI Citation Optimizer

AI answer engines retrieve passages, not pages. A retrieval system pulls chunks of a few hundred tokens that match the user's question, and the model cites the chunks that state the answer most clearly and credibly. Your job is to make each important passage of a page the best possible chunk for a specific question: direct, self-contained, specific and verifiable.

## When to use
- A page ranks in classic search but is not cited in AI answers (or a competitor is cited instead).
- New content must be written to be quotable by assistants with web retrieval (ChatGPT search, Perplexity, Gemini, Copilot, Claude with web search, Google AI Overviews).

## Inputs to gather
1. The page (URL or pasted content) and the 5–15 questions it should be cited for.
2. Current AI answers for those questions (paste screenshots or text, with cited sources) — or run the test prompts yourself if browsing tools are available.
3. Proof assets: original data, prices, specs, dates, expert names, customer numbers the company can publicly state.

## Workflow
1. **Map questions to passages.** For each target question, find the passage that should answer it. No passage → a gap to write.
2. **Score passages** with \`scripts/citability_score.py\` (works on HTML or markdown). It flags long paragraphs, missing numbers, vague pronoun openings and sections without a direct-answer sentence. Treat scores as triage, not truth.
3. **Rewrite using the answer-first pattern:**
   - Heading phrased like the question or its key entity ("How much does X cost in 2026?").
   - First sentence answers directly in 15–30 words, naming the entity explicitly (not "it" or "our tool").
   - Next 2–4 sentences add specifics: numbers, conditions, dates, comparisons, the "it depends" factors.
   - Optional list/table for multi-part answers (steps, options, specs).
4. **Make chunks self-contained.** Every section must make sense if read alone: repeat the subject noun, avoid "as mentioned above", define acronyms locally.
5. **Add verifiable specifics.** Replace adjectives with facts: "fast" → "syncs in under 5 seconds for files up to 100 MB". The 2023 GEO research paper (Aggarwal et al.) reported that adding citations, quotations from relevant sources and statistics improved visibility in generative engine answers in their benchmark — apply these where truthful, never invent them.
6. **Cite sources inline** for third-party claims (link to the primary source). Add first-hand evidence for own claims (methodology, sample size, date).
7. **Strengthen entity signals.** Consistent brand and product names, author with credentials, organization schema, dates visible ("Updated March 2026").
8. **Check technical access.** The page must be crawlable by the relevant AI search crawlers (see the AI crawler access skill), server-rendered, not behind a login or heavy JS, and indexed in Google and Bing (several assistants rely on these indexes).
9. **Test.** Re-run the question set in each assistant 2–4 weeks after publication, several times per question (answers vary), and record whether the page is cited.

## Output format
1. Question → passage map (table: Question | Current passage | Score | Issue).
2. Rewritten sections (heading + answer-first text) ready to paste.
3. Facts to add (claim | evidence needed | source).
4. Test plan: prompts, assistants, frequency, success metric (citation rate per question).

## Quality checklist
- Each target question has one clearly matching passage.
- First sentence of each section answers without context.
- No invented numbers, quotes or studies; every stat has a source.
- Brand/product named explicitly at least once per section.
- Page remains good for humans — no robotic Q&A spam.

## Pitfalls to avoid
- Hiding answers in accordions loaded by JS, tabs, images or PDFs only.
- Marketing fluff paragraphs before the answer.
- Writing for one assistant's current behavior — optimize for clarity and evidence, which all of them reward.
- Claiming guaranteed citations: AI answers are probabilistic; measure rates, not single outcomes.
`,
    files: [
      {
        path: "scripts/citability_score.py",
        content: `#!/usr/bin/env python3
"""Heuristic passage-level citability scoring for AI answer engines.

Usage:
  python citability_score.py page.html          # or page.md
Outputs one line per section (H2/H3) with a 0-100 score and issues to fix.
Pure standard library. Heuristics only: use as triage, then judge manually.
"""
import re
import sys
from html.parser import HTMLParser

NUMBER_RE = re.compile(r"\\d")
SENT_SPLIT_RE = re.compile(r"(?<=[.!?])\\s+")
VAGUE_OPENERS = ("it ", "this ", "that ", "these ", "they ", "as mentioned", "as we saw")
FLUFF = ("world-class", "cutting-edge", "best-in-class", "seamless", "revolutionary", "game-changing")


class SectionParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sections = [["(intro)", []]]
        self.in_heading = False
        self.skip = 0
        self.buf = []

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "nav", "footer"):
            self.skip += 1
        if tag in ("h1", "h2", "h3"):
            self.in_heading = True
            self.buf = []

    def handle_endtag(self, tag):
        if tag in ("script", "style", "nav", "footer") and self.skip:
            self.skip -= 1
        if tag in ("h1", "h2", "h3") and self.in_heading:
            self.in_heading = False
            self.sections.append(["".join(self.buf).strip(), []])

    def handle_data(self, data):
        if self.skip:
            return
        if self.in_heading:
            self.buf.append(data)
        elif data.strip():
            self.sections[-1][1].append(data.strip())


def parse_markdown(text):
    sections = [["(intro)", []]]
    for line in text.splitlines():
        stripped = line.strip()
        if stripped.startswith("#"):
            sections.append([stripped.lstrip("#").strip(), []])
        elif stripped:
            sections[-1][1].append(stripped)
    return sections


def score(heading, chunks):
    text = " ".join(chunks)
    words = text.split()
    issues = []
    points = 100
    if not words:
        return 0, ["empty section"]
    sentences = [s for s in SENT_SPLIT_RE.split(text) if s.strip()]
    first = sentences[0] if sentences else ""
    first_words = len(first.split())
    if first_words > 35:
        points -= 20
        issues.append(f"first sentence is {first_words} words (aim 15-30, answer first)")
    if first.lower().startswith(VAGUE_OPENERS):
        points -= 15
        issues.append("opens with a vague pronoun; name the entity")
    if not NUMBER_RE.search(text):
        points -= 15
        issues.append("no numbers, dates or quantities")
    longest = max((len(c.split()) for c in chunks), default=0)
    if longest > 120:
        points -= 15
        issues.append(f"paragraph of {longest} words; split into 40-80 word chunks")
    if len(words) < 40:
        points -= 10
        issues.append("very short section; may lack context to be cited alone")
    fluff = [f for f in FLUFF if f in text.lower()]
    if fluff:
        points -= 5 * len(fluff)
        issues.append("marketing fluff: " + ", ".join(fluff))
    if heading != "(intro)" and not (heading.endswith("?") or len(heading.split()) >= 3):
        points -= 5
        issues.append("heading too vague; phrase it like the question or key entity")
    return max(points, 0), issues


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: citability_score.py FILE.html|FILE.md")
    path = sys.argv[1]
    with open(path, encoding="utf-8") as fh:
        raw = fh.read()
    if path.endswith((".html", ".htm")):
        parser = SectionParser()
        parser.feed(raw)
        sections = parser.sections
    else:
        sections = parse_markdown(raw)
    total = []
    for heading, chunks in sections:
        if not chunks:
            continue
        s, issues = score(heading, chunks)
        total.append(s)
        print(f"[{s:3d}] {heading[:70]}")
        for issue in issues:
            print(f"       - {issue}")
    if total:
        print(f"Page average: {sum(total) / len(total):.0f}/100 across {len(total)} sections")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "llms-txt-generator",
    title: "llms.txt Generator",
    category: "aeo-geo",
    tagline: "Generate a clean llms.txt (and llms-full.txt) from your sitemap in minutes.",
    description:
      "Creates an llms.txt file following the llmstxt.org proposal: a markdown index of a site's most useful pages with one-line descriptions, grouped into sections, plus an optional llms-full.txt. Includes a script that builds a draft from sitemap.xml. Use when the user asks for llms.txt, llms-full.txt, making documentation or a website readable for LLMs and AI agents, or AI-friendly site indexes.",
    tools: ["llms.txt", "Python", "Next.js", "Mintlify", "Docusaurus"],
    tags: ["geo", "llms.txt", "ai agents", "documentation", "sitemap"],
    level: "beginner",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Spec-compliant llms.txt ready to deploy at the site root",
      "Curated section structure (Docs, Product, Pricing, Optional)",
      "Draft generated automatically from sitemap.xml",
      "Deployment snippet for Next.js, static hosts and CMSs",
    ],
    examplePrompts: [
      "Create an llms.txt for our SaaS documentation site",
      "Generate llms.txt from https://example.com/sitemap.xml",
      "Is llms.txt worth it and what should be in ours?",
    ],
    publishedAt: "2026-02-09",
    featured: true,
    body: `# llms.txt Generator

llms.txt is a proposed standard (llmstxt.org, introduced in 2024) for a markdown file at \`/llms.txt\` that gives language models and AI agents a curated map of a site: what it is, and links to the pages worth reading, with short descriptions. Be honest with the user about its status: it is a community proposal; major AI search engines have not committed to using it for ranking or citation. Its proven value is for AI agents and coding assistants that read documentation, and as a low-cost, low-risk addition. Never present it as a ranking factor.

## When to use
- Documentation sites, developer tools, APIs, SaaS with help centers — highest value.
- Any site that wants a clean, machine-readable index of its key content.

## Inputs to gather
1. Site URL and sitemap URL.
2. The site's one-sentence purpose and audience.
3. Which sections matter most (docs, API reference, pricing, guides, policies) and which to exclude (tags, archives, legal boilerplate, login pages).
4. Whether markdown versions of pages exist (e.g., page.md) — the proposal suggests offering them.

## Workflow
1. **Draft from sitemap.** Run \`python scripts/build_llms_txt.py https://example.com/sitemap.xml --name "Example" --summary "..." --out llms.txt\`. It reads the sitemap (and nested sitemap indexes), fetches each page's title and meta description, groups URLs by first path segment, and writes a draft.
2. **Curate hard.** An llms.txt is an editor's selection, not a sitemap dump. Keep 20–150 links for most sites. Remove pagination, tag pages, near-duplicates, thin pages, outdated versions.
3. **Follow the format** (order matters):
   - H1 with the project/site name (the only required element).
   - Blockquote with a short summary containing the key information needed to understand the rest.
   - Optional paragraphs/lists with important context (e.g., "Pricing is per seat; the API is REST and GraphQL").
   - H2 sections, each a list of links: \`- [Title](url): one-line description\`.
   - An H2 named "Optional" for secondary links that can be skipped when context is short.
4. **Write descriptions** that say what the reader will learn, not marketing slogans: "Authentication with API keys and OAuth 2.0, including token rotation" beats "Learn about our secure auth".
5. **llms-full.txt (optional).** A single file concatenating the full markdown content of the key docs. Useful for docs sites; keep it under a size agents can ingest (split by product if it exceeds a few hundred thousand tokens).
6. **Deploy** at the root: static file in \`public/llms.txt\` (Next.js, Vite, Astro), uploaded to the root for WordPress (or via a plugin), or generated at build time. Serve as text/plain or text/markdown with UTF-8.
7. **Maintain.** Regenerate on each docs release (CI step) and diff against the curated version so curation is not lost.

## Output format
\`\`\`markdown
# Example

> Example is a time-tracking API for agencies. This file lists the docs and pages most useful for understanding and integrating the product.

Key facts: REST API, JSON, rate limit documented in Limits page; SDKs for Python and TypeScript.

## Docs
- [Quickstart](https://example.com/docs/quickstart): Create an API key and log the first time entry in 5 minutes
- [Authentication](https://example.com/docs/auth): API keys, OAuth 2.0 scopes and token rotation

## Product
- [Pricing](https://example.com/pricing): Plans, per-seat pricing and API limits per plan

## Optional
- [Changelog](https://example.com/changelog): Release history
\`\`\`

## Quality checklist
- H1 present; blockquote summary is factual and under ~60 words.
- Every link is absolute, returns 200 and is canonical.
- Descriptions are unique and informative.
- No private, staging or noindexed URLs.
- Status explained to the user honestly (proposal, agent-focused value).

## Pitfalls to avoid
- Dumping 5,000 URLs — defeats the purpose.
- Promising traffic or AI citations from llms.txt alone.
- Forgetting to update it after URL changes (broken links).
- Blocking AI crawlers in robots.txt while publishing llms.txt for them — decide on a coherent policy.
`,
    files: [
      {
        path: "scripts/build_llms_txt.py",
        content: `#!/usr/bin/env python3
"""Build a draft llms.txt from a sitemap.xml (supports sitemap index files).

Usage:
  pip install requests beautifulsoup4
  python build_llms_txt.py https://example.com/sitemap.xml --name "Example" \\
      --summary "One-sentence description" --max 150 --out llms.txt
Then curate the draft by hand: remove low-value links, rewrite descriptions.
"""
import argparse
import time
import xml.etree.ElementTree as ET
from collections import defaultdict
from urllib.parse import urlparse

import requests
from bs4 import BeautifulSoup

NS = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
SKIP_PARTS = ("/tag/", "/tags/", "/page/", "/author/", "/login", "/cart", "/search")


def sitemap_urls(url, session, depth=0):
    resp = session.get(url, timeout=20)
    resp.raise_for_status()
    root = ET.fromstring(resp.content)
    if root.tag.endswith("sitemapindex") and depth < 3:
        urls = []
        for loc in root.findall("sm:sitemap/sm:loc", NS):
            urls.extend(sitemap_urls(loc.text.strip(), session, depth + 1))
        return urls
    return [loc.text.strip() for loc in root.findall("sm:url/sm:loc", NS)]


def describe(url, session):
    try:
        resp = session.get(url, timeout=15)
        soup = BeautifulSoup(resp.text, "html.parser")
    except requests.RequestException:
        return None, None
    title = soup.title.get_text(strip=True) if soup.title else url
    meta = soup.find("meta", attrs={"name": "description"})
    desc = meta.get("content", "").strip() if meta else ""
    return title, desc


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("sitemap")
    ap.add_argument("--name", required=True)
    ap.add_argument("--summary", required=True)
    ap.add_argument("--max", type=int, default=150)
    ap.add_argument("--delay", type=float, default=0.3)
    ap.add_argument("--out", default="llms.txt")
    args = ap.parse_args()

    session = requests.Session()
    session.headers["User-Agent"] = "llms-txt-builder/1.0"
    urls = [u for u in sitemap_urls(args.sitemap, session) if not any(p in u for p in SKIP_PARTS)]
    urls = urls[: args.max]

    groups = defaultdict(list)
    for url in urls:
        title, desc = describe(url, session)
        if title is None:
            continue
        parts = [p for p in urlparse(url).path.split("/") if p]
        section = parts[0].replace("-", " ").title() if parts else "Home"
        line = f"- [{title}]({url})" + (f": {desc}" if desc else "")
        groups[section].append(line)
        time.sleep(args.delay)

    lines = [f"# {args.name}", "", f"> {args.summary}", ""]
    small = []
    for section, items in sorted(groups.items(), key=lambda kv: -len(kv[1])):
        if len(items) < 2:
            small.extend(items)
            continue
        lines += [f"## {section}", *items, ""]
    if small:
        lines += ["## Optional", *small, ""]

    with open(args.out, "w", encoding="utf-8") as fh:
        fh.write("\\n".join(lines))
    print(f"Wrote {args.out} with {sum(len(v) for v in groups.values())} links in {len(groups)} groups. Now curate it.")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "faq-answer-block-writer",
    title: "FAQ & Answer Block Writer",
    category: "aeo-geo",
    tagline: "Mine real questions and write 40–60 word answer blocks built for snippets and AI answers.",
    description:
      "Finds the real questions an audience asks (People Also Ask, Search Console queries, support tickets, Reddit, sales calls) and writes concise, self-contained answer blocks optimized for featured snippets, voice assistants and AI answer engines, with placement guidance and optional FAQPage markup. Use when the user asks for FAQs, People Also Ask optimization, featured snippets, answer engine optimization or question-based content.",
    tools: ["Google Search Console", "AlsoAsked", "AnswerThePublic", "Reddit", "Zendesk"],
    tags: ["aeo", "faq", "featured snippets", "people also ask", "voice search"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Deduplicated question bank grouped by intent and funnel stage",
      "40–60 word answer blocks with expansion paragraphs",
      "Placement map: which page and section each answer belongs to",
      "Optional FAQPage JSON-LD with honest eligibility notes",
    ],
    examplePrompts: [
      "Write FAQ answers for our pricing page from these support tickets",
      "Find the People Also Ask questions for 'solar panel installation' and answer them",
      "Turn these 200 GSC question queries into answer blocks",
    ],
    publishedAt: "2026-02-27",
    body: `# FAQ & Answer Block Writer

An answer block is a short, complete answer to one real question, written so a search engine, voice assistant or LLM can lift it verbatim and still be correct. Format: question as heading, 40–60 word direct answer, then optional depth for humans.

## When to use
- Pages need question coverage (product, pricing, category, guides).
- Targeting featured snippets, People Also Ask, voice answers or AI answer engines.
- Turning support/sales knowledge into public content.

## Inputs to gather
1. Topic or page(s) to enrich; audience and market.
2. Question sources available: GSC queries (filter queries starting with how, what, why, can, does, is, best, vs), People Also Ask exports, support tickets, sales call notes, community threads.
3. Factual source of truth: docs, pricing, policies — answers must match them exactly.

## Workflow
1. **Collect and normalize.** Merge sources, rewrite into natural question form, deduplicate questions with the same answer (keep the most common phrasing, list variants).
2. **Classify** each question: intent (definition, how-to, comparison, cost, troubleshooting, eligibility), funnel stage (awareness, consideration, decision, post-purchase), and target page.
3. **Prioritize** by demand (impressions/volume, ticket frequency) x business value. Decision-stage questions (pricing, comparisons, objections) often convert best.
4. **Write the block:**
   - Heading = the question, in the user's words.
   - Answer sentence 1 = the direct answer, repeating the key entity ("Yes, Acme integrates with Slack via...").
   - 40–60 words total for the core block; snippet-friendly formats by intent: definition → one paragraph; process → numbered steps (5–8 steps, each starting with a verb); comparison → short table; cost → range + main drivers.
   - Then 1–3 sentences of nuance (conditions, exceptions, dates), and a link to deeper content.
5. **Avoid hedging openers** ("It depends", "Great question"). If it depends, state the main factor in the first sentence: "Most projects take 4–6 weeks; the main variable is data migration size."
6. **Place answers in context.** Prefer integrating answers into relevant pages near related content over one giant FAQ page. A short FAQ section at the end of a page is fine for remaining questions.
7. **Markup.** FAQPage schema may be added where content is genuinely Q&A, but explain that Google restricts FAQ rich results to well-known authoritative government and health sites, so the benefit is mainly semantic clarity. Never mark up questions that are not visible.
8. **Keep fresh.** Add review dates to answers with prices, laws, specs; schedule quarterly reviews.

## Output format
For each question:
\`\`\`
### {Question}
{40–60 word direct answer}
{Optional nuance: 1–3 sentences} [Link: {deeper page}]
Meta: intent={intent} · stage={stage} · page={target URL} · source={where the question came from} · review={date}
\`\`\`
Plus a summary table: Question | Page | Priority | Format.

## Quality checklist
- Every answer is correct per the source of truth and stands alone.
- First sentence answers; no preamble.
- Answers use the customer's vocabulary, not internal jargon.
- No duplicate answers across pages (one canonical answer per question).
- Legal/medical/financial answers include an appropriate "not professional advice" note and recommend consulting a professional.

## Pitfalls to avoid
- Inventing questions nobody asks to stuff keywords.
- Accordions that hide answers from crawlers via client-side loading (render answers in the HTML).
- Over-long answers that bury the key fact.
- Contradicting the pricing or policy pages.

## Example
Source: 37 support tickets asking some version of "can I change plans mid-month?"
\`\`\`
### Can I switch plans in the middle of a billing cycle?
Yes. You can upgrade or downgrade your Acme plan at any time from Settings > Billing. Upgrades apply immediately and you pay a prorated difference for the rest of the cycle; downgrades take effect at the next renewal date, so you keep current features until then.
Annual plans can be upgraded anytime but downgraded only at renewal. [Link: /docs/billing/change-plan]
Meta: intent=eligibility · stage=post-purchase · page=/pricing (FAQ section) · source=support tickets (37) · review=2026-09
\`\`\`
`,
  },
  {
    slug: "entity-knowledge-graph-optimizer",
    title: "Entity & Knowledge Graph Optimizer",
    category: "aeo-geo",
    tagline: "Make search engines and LLMs understand exactly who you are, what you sell and why you're credible.",
    description:
      "Builds a brand's entity footprint so Google's Knowledge Graph and large language models recognize it correctly: entity home page, Organization and Person schema with sameAs, consistent descriptions across profiles, Wikidata eligibility, founder and product entities, and corroborating third-party sources. Use when the user asks about knowledge panels, entity SEO, brand SERP, Wikidata, sameAs, or why AI assistants confuse or ignore their brand.",
    tools: ["Wikidata", "Google Knowledge Graph Search API", "LinkedIn", "Crunchbase", "Schema.org"],
    tags: ["geo", "entity seo", "knowledge graph", "knowledge panel", "brand"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Entity audit: how search engines and LLMs currently describe the brand",
      "Canonical entity description (short, medium, long) for all profiles",
      "Organization/Person/Product JSON-LD graph with sameAs",
      "Corroboration plan: profiles and third-party sources to create or fix",
    ],
    examplePrompts: [
      "Google shows the wrong logo and description for our company — fix our entity",
      "ChatGPT confuses our brand with another company with the same name",
      "Get a knowledge panel for our founder",
    ],
    publishedAt: "2026-03-18",
    body: `# Entity & Knowledge Graph Optimizer

Search engines and LLMs reason about entities (organizations, people, products, places), not strings. A brand that is a well-defined, consistently described, independently corroborated entity is easier to rank, to show in a knowledge panel, and to recommend correctly in AI answers. Your job: define the entity once, publish it consistently everywhere, and earn corroboration.

## When to use
- Missing or wrong knowledge panel; brand name ambiguity (shared with another company or common word).
- AI assistants describe the company inaccurately, outdatedly, or not at all.
- Founder/author entities needed for E-E-A-T.

## Inputs to gather
1. Official name, legal name, alternate names, founding date, founders, HQ, industry, products, official website.
2. All official profiles (LinkedIn, X, YouTube, GitHub, Crunchbase, app stores, G2/Capterra).
3. Notable independent coverage (press, books, conference talks, awards).
4. Current state: brand SERP screenshot, knowledge panel (if any), and what 3–4 AI assistants answer to "What is {brand}?" and "Who founded {brand}?".

## Workflow
1. **Audit current understanding.** Query the Google Knowledge Graph Search API (official, requires an API key) for the brand name to see whether an entity exists and its type/description. Collect AI assistants' answers and list every inaccuracy with its likely source.
2. **Choose the entity home.** Usually the About page: it must state, in plain text, the canonical facts (what the company is, founded when, by whom, headquarters, what it offers) and link to all official profiles.
3. **Write canonical descriptions:** 1 sentence (under 25 words), 50 words, 150 words. Same facts, same naming, same category words everywhere. Example sentence pattern: "{Brand} is a {category} that helps {audience} {outcome}, founded in {year} by {founders} and based in {city}."
4. **Markup.** On the entity home and homepage: Organization (or a subtype such as Corporation, LocalBusiness, NGO) with @id, name, alternateName, legalName, url, logo, foundingDate, founder (Person with @id), address, sameAs (official profiles, Wikidata item if it exists), and knowsAbout where helpful. Person schema on founder/author pages. Link products via brand/manufacturer.
5. **Align profiles.** Update every official profile with the canonical description, same logo, same URL, same founding facts. Inconsistency is the main cause of entity confusion.
6. **Wikidata.** Check notability rules before creating an item: Wikidata requires items to be notable (e.g., described by serious, publicly available references). If eligible, create or improve the item with references to independent sources; never fabricate. Wikipedia has stricter notability — do not create a promotional Wikipedia page; conflict-of-interest editing is discouraged and usually reverted.
7. **Corroborate.** Earn independent mentions that repeat the core facts: industry directories, press coverage, podcast/guest pages, partner pages, review platforms. LLMs learn from and retrieve these.
8. **Disambiguate** if the name is shared: always pair the brand with its category ("Acme, the payroll software") in titles, bios and press; use a distinct alternateName; make sure sameAs links never point to the other entity.
9. **Monitor** quarterly: brand SERP, knowledge panel (claim it via Google's verification flow when it appears, to suggest edits), and AI assistant answers.

## Output format
1. Entity audit table: Source | What it says | Correct? | Fix.
2. Canonical fact sheet + descriptions (3 lengths).
3. JSON-LD graph (Organization + Person + Product) using \`templates/entity-graph.json\`.
4. Profile alignment checklist and corroboration targets (10–20 specific sites).

## Quality checklist
- Same name, logo, description, founding facts on all owned properties.
- sameAs only includes profiles the organization controls or reference pages that describe exactly this entity.
- Every Wikidata statement has a reference to an independent source.
- No fabricated awards, press or reviews.

## Pitfalls to avoid
- Expecting a knowledge panel from markup alone — corroboration is required.
- Paying for "guaranteed Wikipedia pages".
- Changing the brand description on every profile for "keyword variety".
`,
    files: [
      {
        path: "templates/entity-graph.json",
        content: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "Example",
      "alternateName": ["Example Software"],
      "legalName": "Example SAS",
      "url": "https://example.com/",
      "logo": {"@type": "ImageObject", "url": "https://example.com/logo-512.png", "width": 512, "height": 512},
      "description": "Example is a payroll software that helps small agencies pay contractors in 40 countries.",
      "foundingDate": "2019-04-01",
      "founder": {"@id": "https://example.com/team/jane-doe#person"},
      "address": {"@type": "PostalAddress", "addressLocality": "Lyon", "addressCountry": "FR"},
      "sameAs": [
        "https://www.linkedin.com/company/example",
        "https://www.crunchbase.com/organization/example",
        "https://github.com/example"
      ]
    },
    {
      "@type": "Person",
      "@id": "https://example.com/team/jane-doe#person",
      "name": "Jane Doe",
      "jobTitle": "CEO and co-founder",
      "worksFor": {"@id": "https://example.com/#organization"},
      "url": "https://example.com/team/jane-doe",
      "sameAs": ["https://www.linkedin.com/in/janedoe"]
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://example.com/#product",
      "name": "Example Payroll",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "publisher": {"@id": "https://example.com/#organization"}
    }
  ]
}
`,
      },
    ],
  },
  {
    slug: "ai-visibility-prompt-tracker",
    title: "AI Visibility Prompt Tracker",
    category: "aeo-geo",
    tagline: "Measure your share of voice in ChatGPT, Perplexity, Gemini and Claude answers — properly.",
    description:
      "Designs a statistically sound AI visibility tracking program: builds a representative prompt set by persona and funnel stage, defines how to sample answers repeatedly across assistants, and computes mention rate, citation rate, share of voice, sentiment and position versus competitors with an included pandas report script. Use when the user asks to track AI visibility, LLM share of voice, brand mentions in ChatGPT or Perplexity, or measure GEO results.",
    tools: ["ChatGPT", "Perplexity", "Gemini", "Claude", "Python", "pandas"],
    tags: ["geo", "ai visibility", "share of voice", "measurement", "llm monitoring"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api", "agent-sdk"],
    outcomes: [
      "Prompt set of 50–200 prompts mapped to personas and funnel stages",
      "Sampling protocol (runs per prompt, cadence, settings to log)",
      "Share-of-voice, mention-rate and citation-rate report vs competitors",
      "Monthly trend dashboard spec",
    ],
    examplePrompts: [
      "Set up AI visibility tracking for our CRM brand vs HubSpot and Pipedrive",
      "Here are 400 ChatGPT answers I collected — compute our share of voice",
      "Which prompts should we track to measure GEO progress?",
    ],
    publishedAt: "2026-04-07",
    body: `# AI Visibility Prompt Tracker

AI answers are non-deterministic and personalized, so a single screenshot proves nothing. Measure visibility as rates over a representative prompt set, sampled repeatedly, with the same protocol over time. Your job is to design the prompt set, the sampling protocol, and the analysis.

## When to use
- Establishing a baseline before GEO/AEO work, or proving its impact.
- Comparing brand presence against competitors in AI assistants.
- Analyzing exports from AI visibility tools or manually collected answers.

## Inputs to gather
1. Brand, products, and 3–8 competitors (with name variants and domains).
2. Personas and use cases; markets/languages.
3. Assistants to track (e.g., ChatGPT, Perplexity, Gemini, Google AI Overviews/AI Mode, Copilot, Claude) and whether web search is on.
4. Collection method: a paid tracking tool, official APIs, or manual collection.

## Workflow
1. **Build the prompt set** (50–200 prompts). Cover:
   - Category discovery: "best {category} for {persona/use case}".
   - Problem-led: "how do I {job to be done}" (brand not named).
   - Comparisons: "{brand} vs {competitor}", "{competitor} alternatives".
   - Brand facts: "what is {brand}", "{brand} pricing", "is {brand} legit".
   Weight the set like real demand: mostly unbranded prompts (where visibility is won), fewer branded ones (where accuracy matters). Write prompts as users phrase them — conversational, sometimes with context ("I'm a 5-person agency...").
2. **Sampling protocol.**
   - Runs: at least 3 runs per prompt per assistant per cycle (5+ for key prompts) because answers vary.
   - Log: date, assistant, model/mode, web search on/off, location/language, logged-in state, full answer text, cited URLs.
   - Cadence: monthly baseline; weekly for a small key subset.
   - Keep the protocol fixed; when assistants change models, annotate the timeline.
   - Respect each platform's terms of service; use official APIs or approved tools for automated collection.
3. **Extract signals per answer:** brand mentioned (yes/no), position of first mention (1st, 2nd... among brands), recommended (explicitly suggested) vs merely listed, sentiment (positive/neutral/negative), cited domains, factual errors.
4. **Compute metrics** with \`scripts/ai_sov_report.py\` from a CSV (one row per answer):
   - Mention rate = answers mentioning brand / total answers.
   - Share of voice = brand mentions / mentions of all tracked brands.
   - Citation rate = answers citing a brand-owned domain / answers with citations.
   - Average first-mention position; top cited third-party domains (these are your source targets).
5. **Interpret.** Segment by assistant, prompt type and persona. Gaps in unbranded prompts → need presence in sources AI cites (reviews, listicles, communities). Errors in branded prompts → entity/fact fixes.
6. **Report** monthly with deltas and confidence: with few samples, small changes are noise. Flag changes under ~5 percentage points on fewer than 100 answers as not significant.

## Output format
1. Prompt set table: id, prompt, persona, stage, branded (y/n), priority.
2. Protocol document (fields to log, runs, cadence).
3. Metrics table per assistant: mention rate, SOV, citation rate, avg position vs each competitor.
4. Top 20 cited domains and what they say about each brand.
5. Actions: source targets, content gaps, factual corrections.

## Quality checklist
- Unbranded prompts are the majority.
- Repeated sampling — no single-run conclusions.
- Settings logged so trends are comparable.
- Metrics computed on clearly defined denominators.

## Pitfalls to avoid
- Tracking only prompts that contain your brand name (inflates visibility).
- Comparing numbers across tools with different methodologies.
- Claiming causality from one month of data.

## Example
Brand: Acme CRM vs HubSpot, Pipedrive, Zoho. 120 prompts (90 unbranded), 4 assistants, 3 runs each = 1,440 answers.
- brands.json: {"Acme": ["acme crm", "acme"], "HubSpot": ["hubspot"], "Pipedrive": ["pipedrive"], "Zoho": ["zoho"], "_domains": {"Acme": ["acme.com"]}}
- Reading the report: Acme mention rate 18% on Perplexity vs 41% for HubSpot; Acme cited mostly from its own pricing page; top cited third-party domains are two "best CRM for agencies" listicles and a review platform category page — none mention Acme. Action: source strategy for those three URLs, plus an agency-focused comparison page.
`,
    files: [
      {
        path: "scripts/ai_sov_report.py",
        content: `#!/usr/bin/env python3
"""AI visibility metrics from collected answers.

Input CSV columns: prompt_id, assistant, answer, cited_urls (separated by spaces or |)
Brands config: a JSON file {"Acme": ["acme", "acme crm"], "HubSpot": ["hubspot"]}
               plus {"_domains": {"Acme": ["acme.com"]}} for owned domains.

Usage:
  pip install pandas
  python ai_sov_report.py answers.csv brands.json --brand Acme
"""
import argparse
import json
from collections import Counter
from urllib.parse import urlparse

import pandas as pd


def first_position(text, aliases):
    text = text.lower()
    positions = [text.find(a.lower()) for a in aliases if text.find(a.lower()) >= 0]
    return min(positions) if positions else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("answers")
    ap.add_argument("brands")
    ap.add_argument("--brand", required=True)
    args = ap.parse_args()

    df = pd.read_csv(args.answers)
    df["answer"] = df["answer"].fillna("").astype(str)
    df["cited_urls"] = df.get("cited_urls", pd.Series([""] * len(df))).fillna("").astype(str)
    with open(args.brands, encoding="utf-8") as fh:
        cfg = json.load(fh)
    domains = cfg.pop("_domains", {})
    brands = cfg

    for brand, aliases in brands.items():
        df[f"pos_{brand}"] = df["answer"].map(lambda t, a=aliases: first_position(t, a))
        df[f"m_{brand}"] = df[f"pos_{brand}"].notna()

    pos_cols = [f"pos_{b}" for b in brands]

    def rank_of(row, brand):
        found = sorted((row[c], c[4:]) for c in pos_cols if pd.notna(row[c]))
        names = [name for _, name in found]
        return names.index(brand) + 1 if brand in names else None

    df["rank"] = df.apply(lambda r: rank_of(r, args.brand), axis=1)
    owned = [d.lower() for d in domains.get(args.brand, [])]

    def cites_owned(urls):
        parts = urls.replace("|", " ").split()
        hosts = [urlparse(u).netloc.lower().removeprefix("www.") for u in parts]
        return any(h == d or h.endswith("." + d) for h in hosts for d in owned)

    df["has_citations"] = df["cited_urls"].str.strip() != ""
    df["cites_owned"] = df["cited_urls"].map(cites_owned)

    rows = []
    for assistant, g in df.groupby("assistant"):
        total_mentions = sum(int(g[f"m_{b}"].sum()) for b in brands)
        row = {"assistant": assistant, "answers": len(g)}
        for b in brands:
            row[f"{b} mention%"] = round(100 * g[f"m_{b}"].mean(), 1)
            row[f"{b} SOV%"] = round(100 * g[f"m_{b}"].sum() / total_mentions, 1) if total_mentions else 0.0
        with_cit = g[g["has_citations"]]
        row["citation rate%"] = round(100 * with_cit["cites_owned"].mean(), 1) if len(with_cit) else None
        row["avg rank"] = round(g["rank"].dropna().mean(), 2) if g["rank"].notna().any() else None
        rows.append(row)

    report = pd.DataFrame(rows)
    print(report.to_string(index=False))

    hosts = Counter()
    for urls in df["cited_urls"]:
        for u in urls.replace("|", " ").split():
            hosts[urlparse(u).netloc.lower().removeprefix("www.")] += 1
    print("Top cited domains:")
    for host, n in hosts.most_common(20):
        print(f"  {n:4d}  {host}")
    if len(df) < 100:
        print("Note: fewer than 100 answers; treat differences of a few points as noise.")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "ai-crawler-access-manager",
    title: "AI Crawler Access Manager",
    category: "aeo-geo",
    tagline: "Decide which AI bots can train on, search and fetch your site — and configure it correctly.",
    description:
      "Audits and configures how AI crawlers access a website: distinguishes training crawlers from AI search and user-triggered fetchers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot), writes robots.txt policies, checks CDN bot blocking and server logs. Use when the user asks to block or allow AI bots, robots.txt for ChatGPT, AI crawler policy, or why AI search engines cannot see their site.",
    tools: ["robots.txt", "Cloudflare", "Server logs", "Google Search Console"],
    tags: ["geo", "robots.txt", "ai crawlers", "gptbot", "technical seo"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "AI crawler policy decision matrix (train / search / fetch)",
      "Ready-to-deploy robots.txt blocks per policy",
      "CDN and WAF configuration checklist",
      "Log analysis procedure to verify real bot behavior",
    ],
    examplePrompts: [
      "Block AI training bots but stay visible in ChatGPT search and Perplexity",
      "Is Cloudflare blocking AI crawlers on our site?",
      "Write a robots.txt policy for AI bots for a news publisher",
    ],
    publishedAt: "2026-05-12",
    body: `# AI Crawler Access Manager

AI companies run different bots for different purposes. Blocking them all removes you from AI search answers; allowing them all lets your content train models. The right policy separates three purposes: model training, AI search indexing, and user-triggered fetching. Always verify current user-agent names in each vendor's official documentation before deploying — they change.

## When to use
- Defining an AI content policy (publishers, SaaS, e-commerce, documentation).
- The site is absent from AI search answers and access might be blocked.
- Auditing robots.txt, CDN bot management and logs.

## Inputs to gather
1. Business goal: maximize AI visibility, protect content from training, or a mix (common: block training, allow search).
2. Current robots.txt and CDN/WAF provider settings (Cloudflare, Akamai, Fastly, Vercel firewall).
3. Server or CDN logs (user-agent, IP, path, status) for at least 7 days.
4. Paywall or licensing constraints.

## Workflow
1. **Classify bots** with \`references/ai-user-agents.md\` (purpose per user agent). Key distinctions as documented by vendors:
   - OpenAI: GPTBot (training), OAI-SearchBot (ChatGPT search index), ChatGPT-User (fetches on user request).
   - Anthropic: ClaudeBot (training), Claude-SearchBot (search quality), Claude-User (user-requested fetches).
   - Perplexity: PerplexityBot (search index), Perplexity-User (user-requested fetches).
   - Google: Google-Extended is a robots.txt product token that controls use for Gemini model training and grounding; it does not affect Google Search, and AI Overviews are served from normal Googlebot crawling.
   - Apple: Applebot-Extended controls use for Apple's model training; Applebot is the crawler.
   - Common Crawl: CCBot — its dataset is widely used for training.
2. **Choose a policy** with the matrix:
   - Max visibility: allow all.
   - Visibility without training (most common): disallow training bots, allow search and user bots.
   - Protect premium content: disallow paywalled paths for all, allow marketing pages.
   - Full opt-out: disallow all AI bots (and accept losing AI search visibility).
3. **Write robots.txt** from \`templates/robots-ai-policy.txt\`. Each user-agent group needs its own rules; remember that a bot obeys the most specific group matching its name and ignores the generic "*" group.
4. **Check the CDN/WAF.** Many CDNs offer one-click "block AI bots" features or bot-fight modes that block AI search crawlers too. Verify that the configured blocking matches the robots.txt policy; robots.txt allowing a bot means nothing if the firewall returns 403.
5. **Verify with logs.** Count requests per AI user agent, status codes returned, top paths. Validate identity where vendors publish IP ranges (OpenAI, Anthropic, Perplexity and Google publish verification methods) — spoofed user agents are common.
6. **Remember the limits.** robots.txt is voluntary; reputable vendors document compliance, others may not. For hard enforcement, use firewall rules. Removing content already used for training is not possible via robots.txt.
7. **Document** the policy (date, rationale, owners) and review it quarterly.

## Output format
1. Current state table: Bot | Purpose | robots.txt rule | CDN action | Seen in logs | Status codes.
2. Recommended policy with rationale.
3. Final robots.txt block.
4. CDN/WAF changes and verification steps.

## Quality checklist
- Search/user bots are not accidentally blocked when visibility is a goal.
- Googlebot is never blocked when only trying to opt out of Gemini training (use Google-Extended).
- robots.txt syntax valid (one directive per line, groups separated, paths start with /).
- Logs confirm the effect after deployment.

## Pitfalls to avoid
- Copying a "block all AI" list from a blog and disappearing from AI search.
- Assuming robots.txt is retroactive.
- Forgetting subdomains: each host needs its own robots.txt.

## Example
A B2B SaaS wants AI search visibility but no training use. Logs show OAI-SearchBot receiving 403 from the CDN while robots.txt allows it: the CDN's "block AI bots" toggle was on. Fix: disable the blanket toggle, deploy \`templates/robots-ai-policy.txt\`, add a firewall rule blocking only training user agents (verified by published IP ranges), and re-check logs after 7 days — expected: search and user bots at 200, training bots at 403 or absent.
`,
    files: [
      {
        path: "references/ai-user-agents.md",
        content: `# AI user agents (verify against vendor docs before deploying)

| Vendor | User agent / token | Purpose | Notes |
|---|---|---|---|
| OpenAI | GPTBot | Collects content for model training | Opt out to keep content out of training |
| OpenAI | OAI-SearchBot | Indexes for ChatGPT search results | Block = not shown in ChatGPT search answers |
| OpenAI | ChatGPT-User | Fetches pages when a user asks ChatGPT | User-triggered |
| Anthropic | ClaudeBot | Collects content for model training | |
| Anthropic | Claude-SearchBot | Improves search result quality for Claude | |
| Anthropic | Claude-User | Fetches pages when a user asks Claude | User-triggered |
| Perplexity | PerplexityBot | Indexes for Perplexity search | |
| Perplexity | Perplexity-User | Fetches pages for user queries | User-triggered |
| Google | Google-Extended | Token: use in Gemini training and grounding | Does not affect Google Search or AI Overviews |
| Google | Googlebot | Google Search (incl. AI Overviews / AI Mode) | Never block for AI opt-out purposes |
| Apple | Applebot-Extended | Token: use in Apple model training | Applebot still crawls for Siri/Spotlight |
| Microsoft | Bingbot | Bing index, used by Copilot | Blocking hurts Bing and Copilot |
| Common Crawl | CCBot | Open web dataset often used for training | |
| Meta | meta-externalagent | Collects content for AI training | Check Meta's docs for current names |
`,
      },
      {
        path: "templates/robots-ai-policy.txt",
        content: `# Policy: visible in AI search, opted out of model training.
# Review quarterly. Verify user-agent names in vendor documentation.

User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: Applebot-Extended
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: meta-externalagent
Disallow: /

# AI search and user-triggered fetchers: allowed (except private areas)
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Disallow: /account/
Disallow: /checkout/
Allow: /

User-agent: *
Disallow: /account/
Disallow: /checkout/

Sitemap: https://example.com/sitemap.xml
`,
      },
    ],
  },
  {
    slug: "ai-source-strategy-perplexity-chatgpt",
    title: "AI Source Strategy (Perplexity & ChatGPT)",
    category: "aeo-geo",
    tagline: "Get your brand into the third-party sources AI assistants actually cite and recommend.",
    description:
      "Reverse-engineers which sources ChatGPT, Perplexity, Gemini and Google AI Overviews cite for a category — listicles, review platforms, Reddit and forums, Wikipedia, YouTube, news — and builds an earned-media plan to be present, accurately described and recommended in them. Use when the user asks how to appear in AI recommendations, which sites LLMs cite, getting listed in best-of articles, Reddit strategy for AI, or off-site GEO.",
    tools: ["Perplexity", "ChatGPT", "Reddit", "G2", "Ahrefs"],
    tags: ["geo", "digital pr", "reddit", "reviews", "off-page"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Citation source map per prompt cluster with domain types",
      "Prioritized target list (listicles, review sites, communities, media)",
      "Outreach and participation playbook per source type",
      "90-day earned-presence plan with KPIs",
    ],
    examplePrompts: [
      "Perplexity recommends 5 competitors for 'best invoicing app' but never us — fix it",
      "Which sites does ChatGPT cite in our category and how do we get on them?",
      "Build a Reddit and review-site strategy for AI visibility",
    ],
    publishedAt: "2026-06-16",
    body: `# AI Source Strategy (Perplexity & ChatGPT)

For unbranded "best X for Y" questions, assistants with web search synthesize from the sources they retrieve: comparison articles, review platforms, community threads, videos, and official sites. If those sources do not mention you, you will rarely be recommended. On-site optimization is necessary but not sufficient — you must be present, accurately, where the assistant reads.

## When to use
- Competitors are recommended in AI answers for category prompts and the brand is not.
- After the on-site basics (crawl access, clear pages) are done.

## Inputs to gather
1. Category prompts (10–40) — reuse the prompt set from AI visibility tracking if it exists.
2. Cited URLs from answers (export from a tracking tool, or collect manually by running the prompts with web search on).
3. Brand assets: differentiators, customer proof, review counts, PR-worthy data, founder expertise.
4. Resources: PR budget, community managers, partnerships.

## Workflow
1. **Collect citations.** For each prompt, record every cited URL across assistants (multiple runs). Normalize to domains and URLs.
2. **Classify sources:** editorial listicles/comparisons, review platforms (G2, Capterra, Trustpilot, app stores), communities (Reddit, Quora, Stack Overflow, niche forums), video (YouTube), reference (Wikipedia, documentation), news, competitor-owned pages.
3. **Score targets.** Priority = citation frequency across prompts x presence gap (you absent or misdescribed) x feasibility. A listicle cited in 8 of 20 prompts that omits you is a top target.
4. **Playbook per source type:**
   - Editorial listicles: pitch the author with a concise fact sheet (what you do, who for, pricing, differentiator, proof), offer a demo/trial account; update requests for outdated info. Never pay for undisclosed inclusion.
   - Review platforms: run a compliant review program for real customers (no incentives that platforms forbid, no gating); complete profiles with category, pricing, features — assistants quote these fields.
   - Reddit and communities: participate with a disclosed affiliation, answer real questions helpfully, follow each community's self-promotion rules. Astroturfing gets accounts banned and damages trust.
   - YouTube: comparison and tutorial videos with descriptive titles and transcripts; partner with credible reviewers (with proper ad disclosure).
   - Reference: accurate entries where notability rules allow (see the entity optimizer skill); fix factual errors with sources.
   - News/data PR: publish original data in the category so journalists and listicle authors cite you.
5. **Create the "citable fact sheet"** page on your site: positioning sentence, who it is for, pricing, key features, comparison facts, customer numbers that are true and publicly sharable. Link it in all pitches.
6. **Own comparison content**: honest "{you} vs {competitor}" and "{competitor} alternatives" pages — assistants retrieve them for comparison prompts. Be fair to competitors; inaccurate claims get you dropped and can create legal risk.
7. **Measure** monthly: inclusion in target sources, mention rate in AI answers for the prompt set, accuracy of descriptions.

## Output format
1. Source map table: Domain | Type | # prompts citing | Mentions you? | Description accurate? | Action.
2. Top 25 targets with contact route and pitch angle.
3. Playbooks (templates) per source type.
4. 90-day plan with weekly actions and KPIs.

## Quality checklist
- Targets chosen from observed citations, not assumptions.
- All outreach transparent; no fake reviews, sock puppets or undisclosed paid placements.
- Fact sheet claims are accurate and up to date.

## Pitfalls to avoid
- Spamming Reddit with brand mentions.
- Chasing high-authority domains that never appear in your category's citations.
- Expecting immediate change: sources must be updated and re-crawled first.

## Example
Prompt cluster "best invoicing app for freelancers" (12 prompts): 46 citations collected across ChatGPT and Perplexity. Top sources: one review platform category page (cited in 9 prompts, you are listed but with an outdated price), two editorial listicles (7 and 6 prompts, you are absent), one Reddit thread (5 prompts, a competitor is recommended by users). Plan: update the review profile this week; pitch both listicle authors with the fact sheet and a free account; answer the Reddit question with a disclosed, genuinely helpful comparison; publish an original "freelancer invoicing delays" data study to earn new listicle mentions.
`,
  },
  {
    slug: "google-ai-overviews-optimizer",
    title: "Google AI Overviews & AI Mode Optimizer",
    category: "aeo-geo",
    tagline: "Protect clicks and earn links inside Google AI Overviews and AI Mode.",
    description:
      "Analyzes which of a site's queries trigger Google AI Overviews and AI Mode, measures the impact on clicks and CTR from Search Console, and optimizes pages to be cited as supporting links: query fan-out coverage, answer-ready passages, freshness, structured content and E-E-A-T. Use when the user asks about AI Overviews, AI Mode, SGE, zero-click searches, falling CTR, or being cited in Google's AI answers.",
    tools: ["Google Search Console", "Semrush", "Ahrefs", "Google Search"],
    tags: ["aeo", "ai overviews", "ai mode", "google", "ctr"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "List of priority queries with AI Overview presence and citation status",
      "CTR impact analysis from Search Console data",
      "Fan-out subquery map per topic with content gaps",
      "Page-level optimization plan",
    ],
    examplePrompts: [
      "Our clicks dropped while impressions stayed flat — is it AI Overviews?",
      "How do we get cited in AI Overviews for 'mortgage refinancing'?",
      "Optimize our recipe pages for Google AI Mode",
    ],
    publishedAt: "2026-08-04",
    body: `# Google AI Overviews & AI Mode Optimizer

Google's AI Overviews and AI Mode generate answers from Google's index and show supporting links. Google states there are no special technical requirements beyond normal Search eligibility: a page must be indexed and eligible to show a snippet. Google has also described a "query fan-out" technique for AI Mode — issuing related subqueries to gather information. Practical consequence: pages that comprehensively and clearly answer the main question and its natural follow-ups are better candidates for supporting links.

## When to use
- CTR is falling on informational queries while impressions and positions hold.
- The user wants to appear as a cited link in AI Overviews/AI Mode.

## Inputs to gather
1. Search Console Performance export (queries + pages, last 16 months), ideally compared year over year.
2. Rank tracker data with SERP feature flags for AI Overviews (Semrush, Ahrefs and others report this).
3. Priority topics and pages.
4. Manual SERP checks for 20–30 priority queries (logged out, target country) with screenshots of the AI Overview and its links.

## Workflow
1. **Quantify impact.** Join GSC queries with AI Overview presence flags. Compare CTR at similar positions for queries with vs without AI Overviews, and before vs after their appearance. Note: Search Console includes AI Overview and AI Mode data in the overall Web search totals without a separate filter, so analysis requires these joins.
2. **Segment queries:** informational (most exposed), commercial, transactional, navigational, local. Expect the biggest CTR effect on simple informational queries; reprioritize content investment toward queries where clicks still happen or where being cited builds brand.
3. **Check citation status** for each priority query: cited, competitor cited, no AI Overview. Record which passages of cited pages appear to be used.
4. **Map fan-out.** For each topic, list the subquestions a thorough answer requires (definitions, comparisons, costs, steps, risks, alternatives, "for whom"). Compare with your page's coverage; gaps = sections to add or pages to create and interlink.
5. **Optimize pages:**
   - Answer-first sections for each subquestion (see the AI Citation Optimizer skill).
   - Clear structure: descriptive H2s, lists, tables for comparisons/specs.
   - Visible freshness: updated dates and current data; outdated stats are a reason not to be used.
   - E-E-A-T: named expert authors, first-hand experience (photos, tests), sources.
   - Unique value: original data, tools, calculators, expert opinions — things a summary cannot replace and that users click for.
6. **Snippet controls.** Explain the trade-off: nosnippet / max-snippet / data-nosnippet limit how content can be used in AI Overviews, but also limit regular snippets. Use them only for specific content (e.g., paid content) with eyes open.
7. **Measure** monthly: citation status for the tracked set, CTR by segment, conversions from organic. Shift KPIs from clicks alone to visibility + conversions.

## Output format
1. Impact summary: affected query segments, estimated click change, confidence.
2. Query table: Query | Volume/impressions | AI Overview? | Cited? | Who is cited | Action.
3. Fan-out map per topic with coverage status.
4. Page optimization tickets.

## Quality checklist
- Impact claims based on data comparisons, not assumptions.
- Optimizations keep pages useful for humans.
- No claims that special markup or files are required for AI Overviews.

## Pitfalls to avoid
- Blocking Googlebot or adding nosnippet sitewide to "escape" AI Overviews — it removes you from regular results features too.
- Writing 50 thin pages for each fan-out subquery instead of a strong page plus a few deep ones.
- Treating one manual check as the definitive status (AI Overviews vary by user and time).

## Example
Topic "refinance a mortgage" (finance — content must carry a "not financial advice, consult a qualified advisor" note):
- Fan-out subquestions: when it makes sense, break-even calculation, closing costs, credit score effects, cash-out vs rate-and-term, how long it takes, alternatives.
- Current page covers 3 of 7. Plan: add answer-first sections for break-even (with a worked example and a calculator), closing cost ranges with dated sources, and credit score effects; add an expert reviewer byline; link to a dedicated cash-out guide.
`,
  },
  {
    slug: "ai-shopping-product-visibility",
    title: "AI Shopping Product Visibility",
    category: "aeo-geo",
    tagline: "Make your products recommendable in ChatGPT, Perplexity, Gemini and Google's AI shopping answers.",
    description:
      "Optimizes e-commerce catalogs to be selected and described accurately by AI shopping assistants: complete product data and feeds (Google Merchant Center), Product schema, attribute-rich titles and descriptions, use-case content, third-party reviews and comparison presence, plus a feed completeness audit script. Use when the user asks about AI shopping, ChatGPT shopping results, product recommendations in AI assistants, or agentic commerce readiness.",
    tools: ["Google Merchant Center", "Shopify", "ChatGPT", "Perplexity", "Python"],
    tags: ["geo", "ecommerce", "product feeds", "ai shopping", "merchant center"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Feed completeness audit with per-attribute fill rates",
      "Rewritten product titles and descriptions with use-case attributes",
      "Product schema and feed fixes list",
      "Off-site review and comparison presence plan",
    ],
    examplePrompts: [
      "Audit our product feed for AI shopping readiness",
      "Rewrite these 50 product descriptions so AI assistants recommend them",
      "Why does ChatGPT recommend competitor running shoes and never ours?",
    ],
    publishedAt: "2026-09-08",
    body: `# AI Shopping Product Visibility

When shoppers ask an assistant "best waterproof hiking boots under 150 euros for wide feet", the assistant needs structured, specific, trustworthy product data to match products to constraints: price, availability, sizes, materials, use cases, ratings. Products with vague descriptions and incomplete feeds cannot be matched to detailed requests. Several AI shopping experiences draw on merchant feeds and product markup; where an assistant runs a merchant program, follow its official onboarding documentation instead of guessing requirements.

## When to use
- E-commerce brands wanting presence in AI shopping answers and Google's shopping surfaces.
- Catalog quality projects (titles, attributes, feeds).

## Inputs to gather
1. Product feed export (Merchant Center or Shopify CSV) — or a product sample.
2. Top categories and hero products; target markets and currencies.
3. Review sources (on-site reviews app, marketplaces, third-party review sites).
4. Current AI answers for 10–20 shopping prompts in the category.

## Workflow
1. **Audit the feed** with \`scripts/feed_audit.py\`: fill rate per attribute (gtin, brand, mpn, color, size, material, gender, age_group, product_type, google_product_category, product_highlight, product_detail, shipping), title length, description length, duplicate titles. Targets: identifiers and core attributes as close to 100% as data allows; titles not truncated with keyword spam.
2. **Fix identifiers first.** Correct GTINs and brand names let engines match your product to reviews and comparisons across the web.
3. **Rewrite titles** with a consistent pattern per category, e.g., Brand + Product type + Key attribute(s) + Variant (color/size): "Northpeak Trail GTX Waterproof Hiking Boot – Wide Fit – Men's – Brown". No promotional text ("Best!", "Free shipping").
4. **Rewrite descriptions** for constraint matching:
   - First sentence: what it is and who it is for.
   - Specs as a list: materials, dimensions, weight, compatibility, care.
   - Use cases and limits ("Best for day hikes and light backpacking; not insulated for snow below -10 °C").
   - Comparisons within your range ("Wider toe box than our Trail Lite").
   Honest limits increase trust and correct matching.
5. **Structured data** on product pages: Product with Offer (price, priceCurrency, availability), brand, gtin, aggregateRating/review (genuine and visible), shipping and return policy details where supported. Keep markup and feed consistent with the page.
6. **Q&A content.** Add answers to real pre-purchase questions (sizing, compatibility, warranty) on product pages.
7. **Off-site presence.** Assistants weigh reviews and comparisons: ensure products appear on relevant review sites, marketplaces and category roundups; collect reviews that mention use cases (prompt customers with questions such as "what did you use it for?").
8. **Test** monthly with constraint-rich prompts and record whether and how products appear.

## Output format
1. Feed audit table: Attribute | Fill rate | Target | Fix.
2. Title/description templates per category with 3 rewritten examples.
3. Schema/feed fixes list.
4. Off-site plan and prompt test set.

## Quality checklist
- Prices, availability and specs consistent across feed, markup and page.
- No invented specs or claims (e.g., "waterproof" requires real certification/test).
- Each description states who the product is for and its limits.

## Pitfalls to avoid
- Keyword-stuffed titles that read badly in AI answers.
- Fake or incentivized reviews (platform and legal violations).
- Out-of-stock products still marked InStock.

## Example
Before: "Trail Boot X1 — Best Hiking Boots — FREE SHIPPING". Description: "Our best boots ever, designed for adventure."
After: "Northpeak Trail X1 Waterproof Hiking Boot – Wide Fit – Men's – Brown". Description opens with "A waterproof leather day-hiking boot for wide feet, weighing 540 g per boot (size 42)", followed by a specs list (membrane, sole, drop, sizes 39–47, wide last), use cases and limits ("not insulated; for 3-season use"), and a comparison with the regular-fit model. Feed: gtin filled, material=leather, size_system=EU, product_highlight lines added.
`,
    files: [
      {
        path: "scripts/feed_audit.py",
        content: `#!/usr/bin/env python3
"""Product feed completeness audit (Merchant Center TSV/CSV or Shopify export).

Usage:
  pip install pandas
  python feed_audit.py feed.csv            # auto-detects tab or comma separator
"""
import sys

import pandas as pd

ATTRIBUTES = [
    "id", "title", "description", "link", "image_link", "price", "availability",
    "brand", "gtin", "mpn", "condition", "google_product_category", "product_type",
    "color", "size", "material", "gender", "age_group", "product_highlight",
    "product_detail", "shipping",
]
PROMO_WORDS = ("free shipping", "best", "sale", "cheap", "% off", "buy now")


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: feed_audit.py FEED.csv|FEED.tsv")
    df = pd.read_csv(sys.argv[1], sep=None, engine="python", dtype=str)
    df.columns = [c.strip().lower().replace(" ", "_") for c in df.columns]
    n = len(df)
    print(f"{n} products")
    print(f"{'attribute':28s} fill%")
    for attr in ATTRIBUTES:
        if attr in df.columns:
            filled = df[attr].fillna("").str.strip().ne("").mean() * 100
            flag = "" if filled >= 95 else "  <- fix"
            print(f"{attr:28s} {filled:5.1f}{flag}")
        else:
            print(f"{attr:28s}   n/a  <- column missing")

    if "title" in df.columns:
        titles = df["title"].fillna("")
        print(f"Avg title length: {titles.str.len().mean():.0f} chars; over 150: {(titles.str.len() > 150).sum()}")
        dup = titles[titles.duplicated(keep=False) & titles.ne("")]
        print(f"Duplicate titles: {dup.nunique()} titles shared by {len(dup)} products")
        promo = titles.str.lower().map(lambda t: any(w in t for w in PROMO_WORDS))
        print(f"Titles with promotional text: {int(promo.sum())}")
    if "description" in df.columns:
        desc_len = df["description"].fillna("").str.len()
        print(f"Descriptions under 300 chars: {int((desc_len < 300).sum())}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "llm-brand-narrative-audit",
    title: "LLM Brand Narrative Audit",
    category: "aeo-geo",
    tagline: "Find what AI assistants get wrong about your brand and fix it at the source.",
    description:
      "Audits how AI assistants describe a brand, product and leadership — accuracy, freshness, sentiment, positioning and omissions — traces each error to its likely source, and produces a correction plan: fact pages, source updates, PR and documentation fixes. Use when the user says ChatGPT or another AI gives wrong info about their company, outdated pricing, wrong features, negative framing, or asks how AI perceives their brand.",
    tools: ["ChatGPT", "Claude", "Gemini", "Perplexity", "Microsoft Copilot"],
    tags: ["geo", "brand", "reputation", "ai accuracy", "audit"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: [
      "Brand perception matrix across assistants (facts, sentiment, positioning)",
      "Error log with severity and likely source",
      "Correction plan by channel (owned, earned, reference sources)",
      "Canonical fact page draft",
    ],
    examplePrompts: [
      "ChatGPT says we don't have a free plan, but we do — how do we fix this?",
      "Audit how AI assistants describe our company vs competitors",
      "Gemini says our product was discontinued — what can we do?",
    ],
    publishedAt: "2026-10-20",
    body: `# LLM Brand Narrative Audit

AI assistants answer from two places: what the model learned during training (frozen at a cutoff date) and what it retrieves from the web at answer time (when search is used). Errors therefore come either from old or wrong training-era sources, or from current pages that are wrong, ambiguous or outranked by third-party pages. You cannot edit a model directly; you fix the sources and make the correct facts easy to retrieve.

## When to use
- An assistant states wrong pricing, features, founders, status, or confuses the brand.
- Before a rebrand, launch or pricing change — to plan the transition.
- Periodic reputation review in AI channels.

## Inputs to gather
1. Canonical facts: what the company is, products, pricing, plans, key features, founders, HQ, dates, notable customers (public), current status.
2. Competitors for positioning comparison.
3. Assistants to audit and whether to test with and without web search.

## Workflow
1. **Run the audit prompt set** (3 runs each, per assistant, search on and off where possible):
   - "What is {brand}?" / "Who is {brand} for?"
   - "{brand} pricing" / "Does {brand} have a free plan?"
   - "{brand} pros and cons" / "Is {brand} reliable?"
   - "{brand} vs {competitor}" / "Alternatives to {brand}"
   - "Who founded {brand}?" / "Is {brand} still active?"
2. **Log answers** in the matrix: claim, correct (yes/no/partial), severity, sentiment, cited sources.
3. **Severity scale:** Critical (wrong pricing, "discontinued", safety/legal misstatements, confusion with another company), High (missing key feature, outdated positioning), Medium (minor facts), Low (tone).
4. **Trace sources.** With search-on answers, inspect citations. With search-off answers, search the web for the wrong claim: old blog posts, outdated listicles, review profiles, archived pricing pages, press releases, forum threads.
5. **Correct at the source:**
   - Owned: update pricing/feature pages with explicit, dated statements ("As of 2026, Acme offers a free plan for up to 3 users"); fix old blog posts and changelogs that contradict; redirect obsolete pages; keep a public facts/press page.
   - Earned: ask authors of outdated listicles/reviews to update (send the fact sheet); update review platform profiles.
   - Reference: correct Wikidata (with references) or Wikipedia through proper talk-page processes if conflict of interest applies.
   - Ambiguity: disambiguate the name everywhere (see the entity optimizer skill).
6. **Use feedback channels** in assistants (thumbs down with correction) — low impact alone but cheap.
7. **Re-audit** after 4–8 weeks for search-on answers; search-off answers will only change with future model updates, so set expectations.

## Output format
1. Perception matrix: Assistant | Prompt | Key claims | Accuracy | Sentiment | Sources.
2. Error log: Claim | Correct fact | Severity | Assistants affected | Likely source | Fix | Owner.
3. Canonical fact page draft (dated, plain statements).
4. Re-audit schedule.

## Quality checklist
- Correct facts verified with the user before publishing.
- Each critical error has an identified source and a fix owner.
- Expectations set: retrieval answers change faster than model memory.

## Pitfalls to avoid
- Publishing aggressive "AI is wrong about us" content instead of clear facts.
- Leaving contradictory old pages live.
- Trying to manipulate assistants with hidden text or prompt injection on pages — unethical, detectable and harmful to trust.

## Example
Error: three assistants (search off) say "Acme has no free plan" — Critical. Source trace: a 2023 comparison article ranking well and Acme's own archived pricing page still accessible at /pricing-old. Fixes: 301 /pricing-old to /pricing; add a dated statement on /pricing ("Since January 2025, Acme includes a free plan for up to 3 users"); email the comparison author with the fact sheet; update review platform profiles. Re-audit in 6 weeks: expect search-on answers corrected first, search-off answers only after future model updates.
`,
  },
];

export default skills;
