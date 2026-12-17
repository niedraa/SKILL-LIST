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
2. **Score passages** with \`python scripts/citability_score.py page.html\` (or a .md file). It scores each H2/H3 section 0–100 and flags long first sentences, vague pronoun openings, sections without numbers, paragraphs over 120 words, back-references ("as mentioned above"), marketing fluff and vague headings. Treat scores as triage, not truth: rewrite sections under 70 that map to target questions first.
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

## Passage engineering rules
- **One question, one passage.** A section that answers three questions is retrieved for none of them well. Split it, or add an H3 per question.
- **Chunk size:** keep answer paragraphs around 40–80 words and sections around 100–300 words; retrieval systems split pages into chunks, and a fact separated from its subject by 500 words of context is often lost.
- **Definition pattern** for "what is" queries: "{Term} is a {category} that {distinguishing function}, used by {who} to {outcome}." Then one sentence on how it differs from the nearest alternative.
- **Comparison pattern:** a table with consistent columns, plus one sentence stating the verdict per use case ("For teams under 10, A; for regulated industries, B, because ...").
- **Numbers with context:** every figure gets a unit, a date or period, and a source ("median onboarding time was 3 days across 1,240 accounts in 2025, from our product data").
- **Name the entity in every chunk** (brand, product, standard) — chunks are read without the page title.
- **Keep it in the HTML:** answers inside tabs or accordions are fine only if the text is in the server-rendered HTML; content loaded on click, in images or in PDFs only is often invisible to AI crawlers.
- **Freshness signal:** a visible "Updated {month year}" plus dated facts; update the facts, not just the date.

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
- Converting the whole page into a wall of FAQ blocks — keep narrative, examples and visuals for humans.

## Example
Target question: "how much does Acme cost" — Perplexity cites a 2024 review site, not acme.com/pricing.
- Score: pricing page intro section = 45 ("It is a seamless, cutting-edge tool..." — vague opener, no numbers, fluff); the actual prices sit in a JavaScript pricing toggle.
- Rewrite (heading "How much does Acme cost in 2026?"): "Acme costs 12 euros per user per month on the Team plan billed annually, or 15 euros billed monthly; the Free plan covers up to 3 users and 2 projects. Enterprise pricing starts at 50 seats and includes SSO and audit logs. Prices exclude VAT and were last updated in January 2026."
- Technical: render the annual and monthly prices in the HTML (toggle only changes visibility), add a dated changelog line, and ask the review site to update its 2024 price (fact sheet attached).
- Test: 10 pricing prompts x 4 assistants x 3 runs before and 3–4 weeks after; success = citation rate on pricing prompts up and zero outdated prices quoted.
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
BACKREFS = ("as mentioned above", "as mentioned earlier", "see above", "as discussed", "the above", "mentioned before")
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
    in_code = False
    for line in text.splitlines():
        stripped = line.strip()
        if stripped.startswith("~~~") or stripped.startswith("\\x60\\x60\\x60"):
            in_code = not in_code
            continue
        if in_code:
            continue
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
    backrefs = [b for b in BACKREFS if b in text.lower()]
    if backrefs:
        points -= 10
        issues.append("not self-contained: refers to other sections (" + ", ".join(backrefs) + ")")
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
      "Validation report: structure, item format, broken and redirecting links (CI-ready script)",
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
7. **Validate.** Run \`python scripts/validate_llms_txt.py llms.txt --check-links\` (or against the deployed URL). It checks the H1/blockquote/H2 structure, the "- [Title](URL): description" item format, absolute and duplicate URLs, missing descriptions, then requests every link and reports 404s and redirects (list final URLs only). Exit code 1 on errors, so it can gate a CI job.
8. **Maintain.** Regenerate on each docs release (CI step) and diff against the curated version so curation is not lost; run the validator in the same job.

## Curation rules that make the file useful
- **Order sections by what an agent needs first:** product overview → getting started → core concepts → API/reference → pricing/limits → policies → Optional.
- **Descriptions carry facts, not adjectives:** include the nouns an agent would search for (endpoint names, plan names, limits, supported platforms).
- **Prefer markdown sources:** if the docs platform serves a .md version of each page (many docs tools do, often by appending .md to the URL), link those — agents get clean text without navigation chrome. Check that the .md URLs return 200 before listing them.
- **Context paragraph for disambiguation:** one or two lines stating what the product is not ("Acme is not related to Acme Corp hardware") when the name is shared.
- **llms-full.txt hygiene:** strip navigation, cookie banners and repeated headers; keep code blocks; add the source URL above each page section so agents can cite it.
- **Coherence with robots.txt:** if AI crawlers are blocked from /docs/, listing /docs/ pages in llms.txt sends mixed signals; align both files with the AI crawler policy.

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
- Listing redirecting or parameterised URLs; agents waste context following them.

## Example
Input: developer docs at docs.acme.dev (Mintlify), 640 URLs in the sitemap.
- Draft: \`build_llms_txt.py https://docs.acme.dev/sitemap.xml --name "Acme API" --summary "..." --max 700\` → 612 links in 14 groups.
- Curation: drop 380 versioned v1 pages (deprecated), 96 changelog entries (keep one Changelog link in Optional), 40 near-duplicate SDK pages (keep one per language) → 96 links in 7 sections: Getting started, Authentication, Core concepts, API reference, SDKs, Limits and pricing, Optional.
- Validation: \`validate_llms_txt.py llms.txt --check-links\` → 3 redirects (trailing slash) fixed to final URLs, 2 missing descriptions written.
- Deploy: \`public/llms.txt\` with Content-Type text/plain; charset=utf-8; CI regenerates the draft on each release and fails if the validator reports errors.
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
      {
        path: "scripts/validate_llms_txt.py",
        content: `#!/usr/bin/env python3
"""Validate an llms.txt against the llmstxt.org structure and check its links.

Checks: first content line is an H1; optional blockquote summary right after it;
no headings other than H1 (once) and H2; list items in H2 sections follow
"- [Title](URL)" with an optional ": description"; URLs absolute; no duplicate URLs;
missing descriptions; link count sanity. With --check-links, requests each URL and
reports non-200 responses and redirects (llms.txt should list final, canonical URLs).

Usage:
  python validate_llms_txt.py llms.txt [--check-links] [--timeout 10]
  python validate_llms_txt.py https://example.com/llms.txt --check-links
Standard library only. Exit code 1 on errors.
"""
import argparse
import re
import sys
import urllib.error
import urllib.request

LINK_RE = re.compile(r"^- \\[([^\\]]+)\\]\\((\\S+?)\\)(?::\\s*(.+))?$")
UA = "llms-txt-validator/1.0"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def fetch_text(src):
    if src.startswith("http"):
        req = urllib.request.Request(src, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=20) as resp:
            ctype = resp.headers.get("Content-Type", "")
            if ctype and not any(t in ctype for t in ("text/plain", "text/markdown", "text/x-markdown")):
                print(f"WARN  served as {ctype}; prefer text/plain or text/markdown with charset=utf-8")
            return resp.read().decode("utf-8")
    with open(src, encoding="utf-8") as fh:
        return fh.read()


def status_of(url, timeout):
    opener = urllib.request.build_opener(NoRedirect)
    req = urllib.request.Request(url, headers={"User-Agent": UA}, method="GET")
    try:
        with opener.open(req, timeout=timeout) as resp:
            return resp.status, ""
    except urllib.error.HTTPError as exc:
        return exc.code, exc.headers.get("Location", "")
    except (urllib.error.URLError, TimeoutError) as exc:
        return None, str(exc)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("--check-links", action="store_true")
    ap.add_argument("--timeout", type=float, default=10)
    args = ap.parse_args()

    lines = fetch_text(args.src).splitlines()
    errors = warnings = 0

    def err(n, msg):
        nonlocal errors
        errors += 1
        print(f"ERROR line {n}: {msg}")

    def warn(n, msg):
        nonlocal warnings
        warnings += 1
        print(f"WARN  line {n}: {msg}")

    content = [(i + 1, l) for i, l in enumerate(lines) if l.strip()]
    if not content or not content[0][1].startswith("# "):
        err(content[0][0] if content else 1, "file must start with an H1 (# Name)")
    if len(content) > 1 and not content[1][1].startswith(">"):
        warn(content[1][0], "no blockquote summary after the H1 (recommended)")
    elif len(content) > 1 and len(content[1][1].split()) > 80:
        warn(content[1][0], "summary is long; keep it to the key facts (about 60 words)")

    urls, section, links_in_section, sections = {}, None, 0, []
    h1_count = 0
    for n, line in content:
        if line.startswith("# "):
            h1_count += 1
            if h1_count > 1:
                err(n, "only one H1 allowed")
        elif line.startswith("## "):
            if section and links_in_section == 0:
                warn(n, f"section '{section}' has no links")
            section, links_in_section = line[3:].strip(), 0
            sections.append(section)
        elif line.startswith("#"):
            err(n, "use only H1 and H2 headings")
        elif line.startswith(("* ", "+ ")) and section:
            warn(n, "use '- ' for list items in llms.txt sections")
        elif line.startswith("- ") and section:
            m = LINK_RE.match(line.strip())
            if not m:
                err(n, "list item must be '- [Title](https://url): description'")
                continue
            links_in_section += 1
            title, url, desc = m.groups()
            if not url.startswith(("http://", "https://")):
                err(n, f"URL must be absolute: {url}")
            if url in urls:
                warn(n, f"duplicate URL (also line {urls[url]}): {url}")
            urls.setdefault(url, n)
            if not desc:
                warn(n, f"no description for '{title}'")
            elif len(desc) > 200:
                warn(n, "description over 200 characters; keep it to one informative line")
    if section and links_in_section == 0:
        warn(len(lines), f"section '{section}' has no links")
    if sections and sections[-1].lower() != "optional" and "optional" in [s.lower() for s in sections]:
        warn(len(lines), "the 'Optional' section should come last")
    if len(urls) > 300:
        warn(len(lines), f"{len(urls)} links: curate harder (most sites need 20-150)")

    if args.check_links:
        for url, n in urls.items():
            if not url.startswith(("http://", "https://")):
                continue
            code, info = status_of(url, args.timeout)
            if code is None:
                err(n, f"unreachable {url}: {info}")
            elif 300 <= code < 400:
                warn(n, f"{code} redirect {url} -> {info}; list the final URL")
            elif code != 200:
                err(n, f"HTTP {code} for {url}")

    print(f"{len(urls)} links in {len(sections)} sections: {errors} errors, {warnings} warnings")
    sys.exit(1 if errors else 0)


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
    tools: ["Google Search Console", "AlsoAsked", "AnswerThePublic", "Reddit", "Zendesk", "Python"],
    tags: ["aeo", "faq", "featured snippets", "people also ask", "voice search"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Deduplicated question bank grouped by intent and funnel stage",
      "40–60 word answer blocks with expansion paragraphs",
      "Placement map: which page and section each answer belongs to",
      "Optional FAQPage JSON-LD with honest eligibility notes",
      "Question miner output: merged phrasings, demand and answer format per question (script)",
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
1. **Collect and normalize.** Run \`python scripts/question_miner.py gsc_queries.csv --text-col "Top queries" --demand-col Impressions\` (works on ticket exports too: point \`--text-col\` at the subject column and omit demand). It keeps explicit and implicit questions ("x vs y", "alternatives to x"), merges phrasings with the same content words, sums demand, and labels the answer format each question needs. Then rewrite each into natural question form and merge questions that share one answer (keep the most common phrasing as the heading, list variants).
2. **Classify** each question: intent (definition, how-to, comparison, cost, troubleshooting, eligibility), funnel stage (awareness, consideration, decision, post-purchase), and target page.
3. **Prioritize** by demand (impressions/volume, ticket frequency) x business value. Decision-stage questions (pricing, comparisons, objections) often convert best.
4. **Write the block:**
   - Heading = the question, in the user's words.
   - Answer sentence 1 = the direct answer, repeating the key entity ("Yes, Acme integrates with Slack via...").
   - 40–60 words total for the core block; snippet-friendly formats by intent: definition → one paragraph; process → numbered steps (5–8 steps, each starting with a verb); comparison → short table; cost → range + main drivers.
   - Then 1–3 sentences of nuance (conditions, exceptions, dates), and a link to deeper content.
5. **Match the answer shape to the format label:**
   | Format | First sentence | Body |
   |---|---|---|
   | definition | "{Term} is a {category} that {function}." | how it differs from the nearest concept |
   | how-to | "To {goal}, {first action}." or a one-line summary | 5–8 numbered steps, each starting with a verb |
   | cost | the range with currency and date | 2–3 cost drivers, link to pricing |
   | comparison | the verdict by use case | 3–5 row table on the criteria people ask about |
   | eligibility | "Yes" / "No" / "Yes, if ..." | the condition and the exception |
   | troubleshooting | the most likely cause | fix steps, then "if that fails" path |
   | time | the typical duration | the main variable that changes it |
6. **Avoid hedging openers** ("It depends", "Great question"). If it depends, state the main factor in the first sentence: "Most projects take 4–6 weeks; the main variable is data migration size."
7. **Place answers in context.** Prefer integrating answers into relevant pages near related content over one giant FAQ page. A short FAQ section at the end of a page is fine for remaining questions.
8. **Markup.** FAQPage schema may be added where content is genuinely Q&A, but explain that Google restricts FAQ rich results to well-known authoritative government and health sites, so the benefit is mainly semantic clarity. Never mark up questions that are not visible.
9. **Keep fresh.** Add review dates to answers with prices, laws, specs; schedule quarterly reviews.

## Expert rules
- **Answer the question that was asked, then the one behind it.** "Is Acme GDPR compliant?" → "Yes — Acme is GDPR compliant and hosts EU customer data in Frankfurt; a DPA is available on request" (the hidden question is "can my legal team approve this?").
- **Write numbers as the reader would quote them:** "4–6 weeks", "from 12 euros per user per month", "up to 3 users" — with the date when they can change.
- **Snippet-length discipline:** the 40–60 word block must be complete even if cut after the second sentence. Put conditions after the core answer, never before.
- **One canonical answer per question sitewide;** other pages summarise in one sentence and link to it, so engines see one authoritative passage instead of five variants.
- **Voice-readable:** no tables or parentheses in the first sentence; spell out symbols ("percent", "euros") where the answer may be read aloud.
- **Pre-sale objections belong on money pages** (pricing, product, checkout help), post-sale how-tos in the help centre — placement follows the stage label.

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
    files: [
      {
        path: "scripts/question_miner.py",
        content: `#!/usr/bin/env python3
"""Mine real questions from Search Console queries, support tickets or any text export.

Keeps question-shaped rows (who/what/why/how/can/does/is/should/... or a "?", plus
implicit questions such as "x vs y", "x price how much", "alternatives to x"),
merges near-duplicate phrasings (same content words in any order), sums demand,
and classifies the answer format each question needs:
  definition | how-to | cost | comparison | eligibility | troubleshooting | time | other

Input CSV: a text column (GSC: "Top queries"; tickets: subject or body) and optionally a
demand column (GSC: "Impressions"; tickets: none -> each row counts 1).

Usage:
  pip install pandas
  python question_miner.py queries.csv [--text-col "Top queries"] [--demand-col Impressions] \\
      [--min-demand 10] [--out questions.csv]
English patterns; add words to STARTERS for other languages (e.g. "comment", "pourquoi").
"""
import argparse
import re

import pandas as pd

STARTERS = ("how", "what", "why", "when", "where", "which", "who", "can", "could", "does", "do", "is",
            "are", "should", "will", "was", "did", "has", "have")
FILLER = set("a an the to of in on for with my your our i we you it is are do does can be how what why when where which who should will".split())
FORMATS = [
    ("cost", r"\\b(cost|price|pricing|how much|fee|fees|cheap|expensive)\\b"),
    ("comparison", r"\\b(vs|versus|difference between|better than|or)\\b"),
    ("troubleshooting", r"\\b(not working|error|fix|failed|fails|won't|can't|cannot|broken|why is my|why does my)\\b"),
    ("time", r"\\b(how long|when (will|does|do|can)|how fast|how soon)\\b"),
    ("how-to", r"^(how (to|do|can|should)|steps to|ways to)\\b"),
    ("definition", r"^(what (is|are|does)|meaning of|define)\\b"),
    ("eligibility", r"^(can|could|does|do|is|are|should|will|has|have)\\b"),
]
ANSWER_SHAPE = {
    "definition": "1 paragraph: term = category + distinguishing function",
    "how-to": "numbered steps (5-8), each starting with a verb",
    "cost": "range + main cost drivers + date",
    "comparison": "verdict sentence + short table",
    "eligibility": "Yes/No first, then the condition",
    "troubleshooting": "most likely cause first, then fix steps",
    "time": "typical duration + main variable",
    "other": "direct answer sentence + 2-3 specifics",
}


QUESTION_ANYWHERE = re.compile(r"\\b(vs|versus|how much|how to|how long|how many|difference between|is it worth|alternatives? to)\\b")


def is_question(text):
    t = text.strip().lower()
    return t.endswith("?") or t.split(" ", 1)[0] in STARTERS or bool(QUESTION_ANYWHERE.search(t))


def signature(text):
    words = re.findall(r"[a-z0-9']+", text.lower())
    return " ".join(sorted({w for w in words if w not in FILLER}))


def classify(text):
    t = text.lower()
    for name, rx in FORMATS:
        if re.search(rx, t):
            return name
    return "other"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--text-col", default="Top queries")
    ap.add_argument("--demand-col", default="Impressions")
    ap.add_argument("--min-demand", type=float, default=0)
    ap.add_argument("--out", default="questions.csv")
    args = ap.parse_args()

    df = pd.read_csv(args.csv)
    if args.text_col not in df.columns:
        raise SystemExit(f"column '{args.text_col}' not found; columns: {list(df.columns)}")
    df["text"] = df[args.text_col].fillna("").astype(str).str.strip()
    if args.demand_col in df.columns:
        df["demand"] = pd.to_numeric(df[args.demand_col].astype(str).str.replace(",", ""), errors="coerce").fillna(0)
    else:
        df["demand"] = 1
    q = df[df["text"].map(is_question)].copy()
    q["sig"] = q["text"].map(signature)
    grouped = (q.sort_values("demand", ascending=False)
                 .groupby("sig")
                 .agg(question=("text", "first"), variants=("text", lambda s: " | ".join(list(dict.fromkeys(s))[1:6])),
                      phrasings=("text", "nunique"), demand=("demand", "sum"))
                 .reset_index(drop=True))
    grouped["format"] = grouped["question"].map(classify)
    grouped["answer_shape"] = grouped["format"].map(ANSWER_SHAPE)
    grouped = grouped[grouped["demand"] >= args.min_demand].sort_values("demand", ascending=False)
    grouped.to_csv(args.out, index=False)

    print(f"{len(df)} rows -> {len(q)} question rows -> {len(grouped)} distinct questions -> {args.out}")
    print(grouped["format"].value_counts().to_string())
    print("\\nTop 15:")
    for r in grouped.head(15).itertuples():
        print(f"{r.demand:9.0f}  [{r.format:15s}] {r.question}" + (f"   (+{r.phrasings - 1} variants)" if r.phrasings > 1 else ""))


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "entity-knowledge-graph-optimizer",
    title: "Entity & Knowledge Graph Optimizer",
    category: "aeo-geo",
    tagline: "Make search engines and LLMs understand exactly who you are, what you sell and why you're credible.",
    description:
      "Builds a brand's entity footprint so Google's Knowledge Graph and large language models recognize it correctly: entity home page, Organization and Person schema with sameAs, consistent descriptions across profiles, Wikidata eligibility, founder and product entities, and corroborating third-party sources. Use when the user asks about knowledge panels, entity SEO, brand SERP, Wikidata, sameAs, or why AI assistants confuse or ignore their brand.",
    tools: ["Wikidata", "Google Knowledge Graph Search API", "LinkedIn", "Crunchbase", "Schema.org", "Python"],
    tags: ["geo", "entity seo", "knowledge graph", "knowledge panel", "brand"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Entity audit: how search engines and LLMs currently describe the brand",
      "Canonical entity description (short, medium, long) for all profiles",
      "Organization/Person/Product JSON-LD graph with sameAs",
      "Corroboration plan: profiles and third-party sources to create or fix",
      "Wikidata and Knowledge Graph lookup showing how your name resolves today (script)",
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
1. **Audit current understanding.** Run \`python scripts/entity_lookup.py "Brand Name" --site brand.com --canonical "Brand is a ..."\`. It queries Wikidata (no key) and the Google Knowledge Graph Search API (official; set KG_API_KEY) and lists candidate entities with IDs, types, descriptions and scores, flags the candidate whose URL is your site, and warns when several entities share the name. Interpretation:
   - Your entity present with your URL and a close description → maintain and enrich.
   - Present but wrong type/description (e.g. "Thing" or an old category) → fix the sources it is built from: entity home, Wikidata statements, major profiles.
   - A namesake ranks above you → disambiguation is the priority (step 8).
   - Absent everywhere → corroboration first (step 7); markup alone will not create it.
   Then collect AI assistants' answers and list every inaccuracy with its likely source.
2. **Choose the entity home.** Usually the About page: it must state, in plain text, the canonical facts (what the company is, founded when, by whom, headquarters, what it offers) and link to all official profiles.
3. **Write canonical descriptions:** 1 sentence (under 25 words), 50 words, 150 words. Same facts, same naming, same category words everywhere. Example sentence pattern: "{Brand} is a {category} that helps {audience} {outcome}, founded in {year} by {founders} and based in {city}."
4. **Markup.** On the entity home and homepage: Organization (or a subtype such as Corporation, LocalBusiness, NGO) with @id, name, alternateName, legalName, url, logo, foundingDate, founder (Person with @id), address, sameAs (official profiles, Wikidata item if it exists), and knowsAbout where helpful. Person schema on founder/author pages. Link products via brand/manufacturer.
5. **Align profiles.** Update every official profile with the canonical description, same logo, same URL, same founding facts. Inconsistency is the main cause of entity confusion.
6. **Wikidata.** Check notability rules before creating an item: Wikidata requires items to be notable (e.g., described by serious, publicly available references). If eligible, create or improve the item with references to independent sources; never fabricate. Wikipedia has stricter notability — do not create a promotional Wikipedia page; conflict-of-interest editing is discouraged and usually reverted.
7. **Corroborate.** Earn independent mentions that repeat the core facts: industry directories, press coverage, podcast/guest pages, partner pages, review platforms. LLMs learn from and retrieve these.
8. **Disambiguate** if the name is shared: always pair the brand with its category ("Acme, the payroll software") in titles, bios and press; use a distinct alternateName; make sure sameAs links never point to the other entity.
9. **Monitor** quarterly: brand SERP, knowledge panel (claim it via Google's verification flow when it appears, to suggest edits), and AI assistant answers.

## Expert techniques
- **The entity home is the hub of a triangle:** entity home links out to every profile (sameAs), and every profile links back to the entity home with the same description. One-directional links corroborate less.
- **Use identifiers, not just names:** in Organization markup add \`identifier\` values where they exist (company registration number, LEI, ISNI for people), and in Wikidata the matching properties (official website, social IDs, registry numbers) with references.
- **Description drift audit:** paste every live description (LinkedIn, Crunchbase, app stores, directories, press boilerplate) into a table and compare category words; one "HR platform" among five "payroll software" descriptions is enough to blur the category.
- **Founder/author entities:** a Person entity home (author page) with a photo, role, credentials and sameAs (LinkedIn, ORCID, conference speaker pages) lets content inherit expertise signals; link articles to it via author @id.
- **Knowledge panel claims:** once a panel appears, claim it through Google's verification flow and suggest edits with sources; edits without corroborating sources are usually rejected.
- **Rebrands and acquisitions:** keep the old name as alternateName for years, publish a dated "formerly X" statement on the entity home, and update Wikidata with start/end dates rather than deleting history.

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
- Adding sameAs links to pages about a different entity with the same name.

## Example
Input: "Acme", French payroll SaaS; ChatGPT says "Acme is a fictional company from Looney Tunes"; no knowledge panel.
- \`entity_lookup.py "Acme" --site acme.fr\`: Wikidata has 4 "Acme" items, none for the company; Google KG returns the cartoon company first (score 1,240) and no entity with acme.fr.
- Canonical sentence: "Acme is a payroll software for agencies, founded in 2019 by Jane Doe and based in Lyon, France." Same sentence on the About page, LinkedIn, Crunchbase, app store listings and press kit.
- Markup: Organization with alternateName "Acme Payroll", legalName "Acme SAS", identifier (SIREN), founder Person @id, sameAs to the 6 official profiles (from \`templates/entity-graph.json\`).
- Disambiguation: brand + category in every title and bio ("Acme Payroll"), press boilerplate updated.
- Wikidata: create an item only after two independent press articles exist (current: one) — corroboration plan targets trade press and a regional business newspaper.
- Re-check in 3 months with the same lookup and the same AI prompts.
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
      "identifier": {"@type": "PropertyValue", "propertyID": "SIREN", "value": "000000000"},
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
      {
        path: "scripts/entity_lookup.py",
        content: `#!/usr/bin/env python3
"""Check how public knowledge bases currently resolve a brand or person name.

Queries (official APIs only):
  - Wikidata wbsearchentities (no key needed)
  - Google Knowledge Graph Search API (needs an API key in KG_API_KEY; optional)
and prints candidate entities with IDs, types, descriptions and scores, so you can see
whether the entity exists, whether it is confused with a namesake, and which
description is being propagated. Optionally compares descriptions with your canonical
one-sentence description (--canonical) and flags candidates whose URL matches your site.

Usage:
  python entity_lookup.py "Acme Payroll" [--site acme.com] [--canonical "Acme is a payroll software..."]
  python entity_lookup.py "Jane Doe" --lang fr
  python entity_lookup.py --from-json wikidata.json kg.json      # offline: parse saved responses
Standard library only. Respect API quotas; this tool makes one request per source.
"""
import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from difflib import SequenceMatcher

UA = "entity-lookup/1.0 (SEO audit script)"
WIKIDATA = "https://www.wikidata.org/w/api.php"
KG = "https://kgsearch.googleapis.com/v1/entities:search"
FAILED = []


def get_json(url, label):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.load(resp)
    except urllib.error.HTTPError as exc:
        FAILED.append(label)
        print(f"({label} returned HTTP {exc.code}; retry later or save the response and use --from-json)", file=sys.stderr)
    except urllib.error.URLError as exc:
        FAILED.append(label)
        print(f"({label} unreachable: {exc.reason})", file=sys.stderr)
    return {}


def wikidata_rows(data):
    rows = []
    for item in data.get("search", []):
        rows.append({"source": "wikidata", "id": item.get("id"), "name": item.get("label", ""),
                     "type": "", "description": item.get("description", ""),
                     "url": item.get("concepturi", ""), "score": ""})
    return rows


def kg_rows(data):
    rows = []
    for el in data.get("itemListElement", []):
        r = el.get("result", {})
        types = r.get("@type", [])
        rows.append({"source": "google-kg", "id": r.get("@id", ""), "name": r.get("name", ""),
                     "type": ",".join(t for t in types if t != "Thing"),
                     "description": r.get("description", "") or r.get("detailedDescription", {}).get("articleBody", "")[:120],
                     "url": r.get("url", "") or r.get("detailedDescription", {}).get("url", ""),
                     "score": round(el.get("resultScore", 0), 1)})
    return rows


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("name", nargs="?")
    ap.add_argument("--lang", default="en")
    ap.add_argument("--limit", type=int, default=8)
    ap.add_argument("--site", help="your domain, to flag matching candidates")
    ap.add_argument("--canonical", help="your canonical one-sentence description")
    ap.add_argument("--from-json", nargs="+", help="saved API responses (Wikidata and/or KG)")
    args = ap.parse_args()

    rows = []
    if args.from_json:
        for path in args.from_json:
            with open(path, encoding="utf-8") as fh:
                data = json.load(fh)
            rows += wikidata_rows(data) if "search" in data else kg_rows(data)
    else:
        if not args.name:
            ap.error("name is required")
        q = urllib.parse.urlencode({"action": "wbsearchentities", "search": args.name, "language": args.lang,
                                    "uselang": args.lang, "format": "json", "limit": args.limit, "type": "item"})
        rows += wikidata_rows(get_json(f"{WIKIDATA}?{q}", "Wikidata"))
        key = os.environ.get("KG_API_KEY")
        if key:
            q = urllib.parse.urlencode({"query": args.name, "key": key, "limit": args.limit, "languages": args.lang})
            rows += kg_rows(get_json(f"{KG}?{q}", "Knowledge Graph API"))
        else:
            print("(Google Knowledge Graph skipped: set KG_API_KEY to include it)", file=sys.stderr)

    if not rows and FAILED:
        sys.exit("No data retrieved (" + ", ".join(FAILED) + " failed); nothing can be concluded yet.")
    if not rows:
        print("No candidates found: the entity is not (yet) in these knowledge bases.")
        return
    site = (args.site or "").lower().removeprefix("www.")
    for r in rows:
        flags = []
        if site and site in (r["url"] or "").lower():
            flags.append("MATCHES YOUR SITE")
        if args.canonical and r["description"]:
            sim = SequenceMatcher(None, args.canonical.lower(), r["description"].lower()).ratio()
            flags.append(f"desc-similarity {sim:.2f}")
        print(f"[{r['source']:9s}] {r['id']:<22s} {r['name'][:40]:40s} {r['type'][:30]:30s} score={r['score']}")
        print(f"            {r['description'][:110]}  {r['url']}  {' | '.join(flags)}")
    names = {r["name"].lower() for r in rows}
    if len(rows) > 1 and len(names) < len(rows):
        print("\\nSeveral entities share this name: disambiguate (category in every bio, distinct alternateName, correct sameAs).")


if __name__ == "__main__":
    main()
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
      "Share-of-voice, mention-rate and citation-rate report vs competitors, with 95% confidence intervals",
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
4. **Compute metrics** with \`python scripts/ai_sov_report.py answers.csv brands.json --brand Acme --by segment --out metrics.csv\` from a CSV (one row per answer; optional \`segment\` column such as persona, stage or branded y/n). Brand detection is whole-word on every alias you list (add misspellings and product names); each mention rate comes with a 95% Wilson interval:
   - Mention rate = answers mentioning brand / total answers.
   - Share of voice = brand mentions / mentions of all tracked brands.
   - Citation rate = answers citing a brand-owned domain / answers with citations.
   - Average first-mention position; top cited third-party domains (these are your source targets).
5. **Interpret.** Segment by assistant, prompt type and persona. Gaps in unbranded prompts → need presence in sources AI cites (reviews, listicles, communities). Errors in branded prompts → entity/fact fixes.
6. **Report** monthly with deltas and confidence: with few samples, small changes are noise. Use the Wilson intervals: if this month's interval overlaps last month's by more than half, call it "no clear change". Rough guide: with 100 answers, a 20% mention rate has an interval of about 13–29%, so only moves of roughly 10 points or more are clearly real.

## Sample size and protocol rules
- **Answers per reported cell:** aim for at least 100 answers per assistant x segment you intend to compare (e.g. 35 prompts x 3 runs). Below that, report the pooled number only.
- **Fixed panel, rotating extras:** keep a frozen core of prompts for trend lines; add new prompts in a separate "exploratory" segment so they do not break comparability.
- **Alias dictionary is part of the protocol:** product names, abbreviations, common misspellings; changing it mid-series changes the metric — version it.
- **Recommended vs listed:** a mention inside "avoid X" or "X is expensive" is not a win; code sentiment or recommendation on a sample of 50 answers per month by hand, then extrapolate cautiously.
- **Citations are a separate funnel:** mention without citation means the model knows you; citation without mention in the text means you are a source but not a recommendation — they call for different actions (entity/brand work vs source strategy).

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

Optional columns: segment (e.g. persona or prompt type) and branded (y/n) -> the report
is repeated per segment so unbranded visibility is not hidden by branded prompts.

Brand detection uses whole-word, case-insensitive matching of each alias (so "acme"
does not match "acmetech"). Mention rates come with a 95% Wilson interval: two rates
whose intervals overlap heavily are not a real difference.

Usage:
  pip install pandas
  python ai_sov_report.py answers.csv brands.json --brand Acme [--by segment] [--out metrics.csv]
"""
import argparse
import json
import math
import re
from collections import Counter
from urllib.parse import urlparse

import pandas as pd


def alias_regex(aliases):
    alts = sorted((re.escape(a.lower()) for a in aliases), key=len, reverse=True)
    return re.compile(r"(?<![a-z0-9])(" + "|".join(alts) + r")(?![a-z0-9])")


def first_position(text, rx):
    m = rx.search(text.lower())
    return m.start() if m else None


def wilson(k, n, z=1.96):
    if n == 0:
        return (0.0, 0.0)
    p = k / n
    den = 1 + z * z / n
    centre = (p + z * z / (2 * n)) / den
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / den
    return (max(0.0, centre - half), min(1.0, centre + half))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("answers")
    ap.add_argument("brands")
    ap.add_argument("--brand", required=True)
    ap.add_argument("--by", help="optional column to segment by (e.g. segment, branded, persona)")
    ap.add_argument("--out", help="write the metrics table to CSV")
    args = ap.parse_args()

    df = pd.read_csv(args.answers)
    df["answer"] = df["answer"].fillna("").astype(str)
    df["cited_urls"] = df.get("cited_urls", pd.Series([""] * len(df))).fillna("").astype(str)
    with open(args.brands, encoding="utf-8") as fh:
        cfg = json.load(fh)
    domains = cfg.pop("_domains", {})
    brands = cfg

    if args.brand not in brands:
        raise SystemExit(f"--brand {args.brand} is not a key in {args.brands}")
    for brand, aliases in brands.items():
        rx = alias_regex(aliases)
        df[f"pos_{brand}"] = df["answer"].map(lambda t, r=rx: first_position(t, r))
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

    keys = ["assistant"] + ([args.by] if args.by else [])
    if args.by and args.by not in df.columns:
        raise SystemExit(f"column {args.by} not found")
    rows = []
    for key, g in list(df.groupby(keys)) + [(("ALL",) + (("",) if args.by else ()), df)]:
        key = key if isinstance(key, tuple) else (key,)
        total_mentions = sum(int(g[f"m_{b}"].sum()) for b in brands)
        row = dict(zip(keys, key))
        row["answers"] = len(g)
        lo, hi = wilson(int(g[f"m_{args.brand}"].sum()), len(g))
        row[f"{args.brand} 95% CI"] = f"{100 * lo:.0f}-{100 * hi:.0f}%"
        for b in brands:
            row[f"{b} mention%"] = round(100 * g[f"m_{b}"].mean(), 1)
            row[f"{b} SOV%"] = round(100 * g[f"m_{b}"].sum() / total_mentions, 1) if total_mentions else 0.0
        with_cit = g[g["has_citations"]]
        row["citation rate%"] = round(100 * with_cit["cites_owned"].mean(), 1) if len(with_cit) else None
        row["avg rank when mentioned"] = round(g["rank"].dropna().mean(), 2) if g["rank"].notna().any() else None
        rows.append(row)

    report = pd.DataFrame(rows)
    pd.set_option("display.width", 250)
    print(report.to_string(index=False))
    if args.out:
        report.to_csv(args.out, index=False)
        print(f"Wrote {args.out}")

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
    tools: ["robots.txt", "Cloudflare", "Server logs", "Google Search Console", "Python"],
    tags: ["geo", "robots.txt", "ai crawlers", "gptbot", "technical seo"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "AI crawler policy decision matrix (train / search / fetch)",
      "Ready-to-deploy robots.txt blocks per policy",
      "CDN and WAF configuration checklist",
      "Robots.txt evaluator and access-log report per AI bot (script) to catch CDN blocks",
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
5. **Test the rules, then verify with logs.** Run \`python scripts/ai_bot_audit.py --robots https://example.com/robots.txt --paths / /blog/ /pricing /account/ --log access.log\`:
   - The robots section evaluates each bot with RFC 9309 semantics (the bot's own group if one names it, else "*"; longest match wins; Allow wins ties; * and $ wildcards) and prints allow/BLOCK per path — catch mistakes such as a search bot falling into a restrictive "*" group.
   - The log section counts hits, IPs, status codes and top paths per AI bot and flags bots receiving over 20% 401/403/429/503 — the signature of a CDN/WAF block that robots.txt does not explain.
   Validate identity where vendors publish IP ranges or verification methods (OpenAI, Anthropic, Perplexity, Google and others do) — spoofed user agents are common.
6. **Remember the limits.** robots.txt is voluntary; reputable vendors document compliance, others may not. For hard enforcement, use firewall rules. Removing content already used for training is not possible via robots.txt.
7. **Document** the policy (date, rationale, owners) and review it quarterly.

## Policy decision rules
| Site type | Default recommendation | Why |
|---|---|---|
| B2B SaaS, local business, e-commerce | Allow search + user bots; training is a business choice (often allowed) | Visibility in AI answers drives discovery; content is marketing |
| News / premium publisher | Block training bots, allow search + user bots on free pages, block paywalled paths for all; pursue licensing | Content is the product |
| Documentation / developer tools | Allow all, publish llms.txt | Agents and coding assistants reading docs is the goal |
| Community / UGC platform | Decide with legal; consider user expectations and terms | Users' content, not only yours |
Always state the trade-off in one sentence for the user: what they gain and lose with the chosen policy.

## Technical gotchas
- **Group precedence:** a bot named in its own group ignores the "*" group entirely — repeat shared Disallow lines (e.g. /account/) inside each named group.
- **Multiple user-agent lines** can share one group (as in the template). Keep each group contiguous with no blank lines inside it: some parsers treat a blank line as the end of a group.
- **robots.txt status codes matter:** Google treats a 4xx robots.txt (other than 429) as "no restrictions" and a 5xx as "disallow everything" until it can fetch the file again; other bots vary. A CDN challenge page served on /robots.txt to bots can therefore change everything.
- **Rate limiting is not blocking:** if a bot's load is the issue, prefer rate limits (429 with Retry-After) or crawl-delay where supported to a full block.
- **JavaScript rendering:** most AI crawlers do not execute JavaScript; access granted to a client-rendered page still yields an empty page.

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
| ByteDance | Bytespider | Crawler associated with model training | Frequently reported as not honouring robots.txt; enforce at the firewall if needed |
| Amazon | Amazonbot | Crawls for Amazon services including assistant answers | |
| DuckDuckGo | DuckAssistBot | Fetches pages for DuckAssist answers | |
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
      {
        path: "scripts/ai_bot_audit.py",
        content: `#!/usr/bin/env python3
"""Audit AI crawler access: what robots.txt allows, and what the logs show.

1) robots.txt evaluation (RFC 9309 semantics, as Google applies them): the group whose
   user-agent token matches the bot is used (else the "*" group); within it the longest
   matching rule wins, Allow wins ties; "*" and "$" wildcards supported.
2) Access-log summary (combined/common log format, e.g. nginx/Apache default): hits,
   status codes and top paths per AI bot, so you can see CDN/WAF blocks (403/429/503)
   that robots.txt does not explain. User agents can be spoofed: verify important
   bots against the vendor's published IP ranges before acting on volumes.

Usage:
  python ai_bot_audit.py --robots https://example.com/robots.txt --paths / /blog/post /account/
  python ai_bot_audit.py --robots robots.txt --log access.log [--log access.log.1]
Standard library only.
"""
import argparse
import re
import urllib.request
from collections import Counter, defaultdict

BOTS = {  # token -> purpose (verify current names in vendor documentation)
    "GPTBot": "training", "OAI-SearchBot": "search", "ChatGPT-User": "user-fetch",
    "ClaudeBot": "training", "Claude-SearchBot": "search", "Claude-User": "user-fetch",
    "PerplexityBot": "search", "Perplexity-User": "user-fetch",
    "Google-Extended": "training (token only, never crawls)", "Googlebot": "search",
    "Applebot-Extended": "training (token only)", "Applebot": "search",
    "Bingbot": "search", "CCBot": "training", "meta-externalagent": "training",
    "Bytespider": "training", "Amazonbot": "search/assistant", "DuckAssistBot": "user-fetch",
}
LOG_RE = re.compile(r'^(\\S+) \\S+ \\S+ \\[[^\\]]+\\] "(?:\\S+) (\\S+)[^"]*" (\\d{3}) \\S+(?: "[^"]*" "([^"]*)")?')


def parse_robots(text):
    groups, agents, rules, last_was_agent = [], [], [], False
    for raw in text.splitlines():
        line = raw.split("#", 1)[0].strip()
        if ":" not in line:
            continue
        field, value = [x.strip() for x in line.split(":", 1)]
        field = field.lower()
        if field == "user-agent":
            if not last_was_agent and agents:
                groups.append((agents, rules))
                agents, rules = [], []
            agents.append(value.lower())
            last_was_agent = True
        elif field in ("allow", "disallow"):
            rules.append((field, value))
            last_was_agent = False
        else:
            last_was_agent = False
    if agents:
        groups.append((agents, rules))
    return groups


def rules_for(groups, bot):
    token = bot.lower()
    matched = [r for agents, r in groups if token in agents]
    if not matched:
        matched = [r for agents, r in groups if "*" in agents]
    return [rule for rules in matched for rule in rules]


def pattern_match(pattern, path):
    if not pattern:
        return -1
    rx = re.escape(pattern).replace(r"\\*", ".*")
    if rx.endswith(r"\\$"):
        rx = rx[:-2] + "$"
    return len(pattern) if re.match(rx, path) else -1


def allowed(groups, bot, path):
    best_len, verdict = -1, True
    for field, pattern in rules_for(groups, bot):
        if field == "disallow" and pattern == "":
            continue
        n = pattern_match(pattern, path)
        if n > best_len or (n == best_len and n >= 0 and field == "allow"):
            best_len, verdict = n, field == "allow"
    return verdict


def load(src):
    if src.startswith("http"):
        req = urllib.request.Request(src, headers={"User-Agent": "ai-bot-audit/1.0"})
        with urllib.request.urlopen(req, timeout=20) as resp:
            return resp.read().decode("utf-8", "ignore")
    with open(src, encoding="utf-8") as fh:
        return fh.read()


def bot_of(ua):
    ua_l = ua.lower()
    hits = [b for b in BOTS if b.lower() in ua_l]
    return max(hits, key=len) if hits else None  # "Claude-SearchBot" over "ClaudeBot"-like overlaps


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--robots")
    ap.add_argument("--paths", nargs="*", default=["/"])
    ap.add_argument("--log", action="append", default=[])
    args = ap.parse_args()

    if args.robots:
        groups = parse_robots(load(args.robots))
        print(f"== robots.txt ({args.robots}) ==")
        print(f"{'bot':20s} {'purpose':36s} " + " ".join(f"{p[:14]:14s}" for p in args.paths))
        for bot, purpose in BOTS.items():
            cells = ["allow" if allowed(groups, bot, p) else "BLOCK" for p in args.paths]
            print(f"{bot:20s} {purpose:36s} " + " ".join(f"{c:14s}" for c in cells))

    if args.log:
        hits, statuses, paths, ips = Counter(), defaultdict(Counter), defaultdict(Counter), defaultdict(set)
        for path in args.log:
            with open(path, encoding="utf-8", errors="ignore") as fh:
                for line in fh:
                    m = LOG_RE.match(line)
                    if not m or not m.group(4):
                        continue
                    bot = bot_of(m.group(4))
                    if not bot:
                        continue
                    hits[bot] += 1
                    statuses[bot][m.group(3)] += 1
                    paths[bot][m.group(2).split("?")[0]] += 1
                    ips[bot].add(m.group(1))
        print("\\n== Logs: AI bot activity ==")
        if not hits:
            print("No known AI bot user agents found (check log format includes the user agent).")
        for bot, n in hits.most_common():
            st = ", ".join(f"{k}:{v}" for k, v in sorted(statuses[bot].items()))
            blocked = sum(v for k, v in statuses[bot].items() if k in ("401", "403", "429", "503"))
            warn = "  <- blocked by server/CDN" if blocked / n > 0.2 else ""
            top = ", ".join(p for p, _ in paths[bot].most_common(3))
            print(f"{bot:20s} {n:7d} hits  {len(ips[bot]):4d} IPs  status {st}{warn}")
            print(f"{'':20s} top paths: {top}")


if __name__ == "__main__":
    main()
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
    tools: ["Perplexity", "ChatGPT", "Reddit", "G2", "Ahrefs", "Python"],
    tags: ["geo", "digital pr", "reddit", "reviews", "off-page"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Citation source map per prompt cluster with domain types",
      "Prioritized target list (listicles, review sites, communities, media)",
      "Outreach and participation playbook per source type",
      "Automated source map: type, prompts citing, and whether each page mentions you (script)",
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
1. **Collect citations.** For each prompt, record every cited URL across assistants (multiple runs), in the tracker format: prompt_id, assistant, answer, cited_urls.
2. **Map and classify sources** with \`python scripts/citation_sources.py answers.csv brands.json --brand Acme --fetch\`. It normalises URLs, counts prompts and assistants citing each, classifies each URL (owned, competitor, review platform, community, video, reference, editorial listicle/comparison, other) and — with \`--fetch\` — downloads each third-party page once to record which tracked brands it mentions. Pages that fail to fetch (bot protection) must be checked by hand.
3. **Score targets.** The script's priority = prompts citing x assistants citing x gap (2 if you are absent). Then apply feasibility by hand: a listicle cited in 8 of 20 prompts that omits you and whose author updates it yearly is a top target; a frozen 2019 forum thread is not.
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

## What makes a pitch to a cited source work
- **Lead with their reader, not your brand:** "Your 'best invoicing apps' list is cited by AI assistants for freelancer questions; two tools on it changed pricing in 2025 — here is a dated summary" earns more updates than "please add us".
- **Make inclusion cheap:** a ready paragraph in their format (name, best for, price, one limitation), a screenshot, and a free account — editors add tools they can verify in 10 minutes.
- **Honest limitation included:** a fact sheet that states who you are not for reads as trustworthy and gets quoted as written.
- **Review platforms are structured data for AI:** complete every field (category, pricing, deployment, integrations, company size served); assistants often quote these fields verbatim. Prompt reviews with use-case questions so the text mentions the jobs you want to be recommended for.
- **Community rule of thumb:** contribute in threads where your answer would be useful even if your product were removed from it; mention the product once, disclosed, only where it fits.
- **Measure per source, not only overall:** after a listicle update, re-run the prompts that cited it; a change limited to those prompts is evidence the source matters.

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
    files: [
      {
        path: "scripts/citation_sources.py",
        content: `#!/usr/bin/env python3
"""Build the citation source map: which URLs AI assistants cite for your category,
what type of source each is, and (optionally) whether each page mentions you.

Input: answers CSV (prompt_id, assistant, answer, cited_urls separated by spaces or |),
the same format as the AI visibility tracker, and the brands JSON
({"Acme": ["acme"], "HubSpot": ["hubspot"], "_domains": {"Acme": ["acme.com"], "HubSpot": ["hubspot.com"]}}).

Usage:
  pip install pandas
  python citation_sources.py answers.csv brands.json --brand Acme [--fetch] [--out sources.csv]

--fetch downloads each cited URL once (politely, sequentially) and records which tracked
brands the page mentions, so "cited often + does not mention you" targets stand out.
Priority = prompts citing x assistants citing x gap (2 if you are absent, 1 if present).
"""
import argparse
import json
import re
import time
import urllib.request
from urllib.parse import urlparse

import pandas as pd

TYPES = [
    ("community", ("reddit.com", "quora.com", "stackoverflow.com", "stackexchange.com", "news.ycombinator.com", "discord", "forum")),
    ("video", ("youtube.com", "youtu.be", "vimeo.com", "tiktok.com")),
    ("reference", ("wikipedia.org", "wikidata.org", "britannica.com")),
    ("review platform", ("g2.com", "capterra", "trustpilot", "getapp", "softwareadvice", "trustradius",
                         "producthunt.com", "apps.apple.com", "play.google.com", "tripadvisor", "yelp.")),
]
LISTICLE_RE = re.compile(r"(best|top-\\d+|top\\d+|-vs-|versus|alternatives|review|compar)", re.I)


def classify(url, owned, competitors):
    host = urlparse(url).netloc.lower().removeprefix("www.")
    if any(host == d or host.endswith("." + d) for d in owned):
        return "owned"
    for brand, doms in competitors.items():
        if any(host == d or host.endswith("." + d) for d in doms):
            return f"competitor ({brand})"
    for name, needles in TYPES:
        if any(n in host for n in needles):
            return name
    return "editorial listicle/comparison" if LISTICLE_RE.search(urlparse(url).path) else "editorial/other"


def mentions(url, regexes, delay):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; SourceMap/1.0)"})
        with urllib.request.urlopen(req, timeout=15) as resp:
            text = resp.read(2_000_000).decode("utf-8", "ignore").lower()
    except Exception as exc:  # blocked, timeout, 404: record and continue
        return f"fetch failed: {type(exc).__name__}"
    finally:
        time.sleep(delay)
    text = re.sub(r"<script.*?</script>|<style.*?</style>", " ", text, flags=re.S)
    return ", ".join(b for b, rx in regexes.items() if rx.search(text)) or "(none)"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("answers")
    ap.add_argument("brands")
    ap.add_argument("--brand", required=True)
    ap.add_argument("--fetch", action="store_true")
    ap.add_argument("--delay", type=float, default=1.0)
    ap.add_argument("--out", default="sources.csv")
    args = ap.parse_args()

    with open(args.brands, encoding="utf-8") as fh:
        cfg = json.load(fh)
    domains = cfg.pop("_domains", {})
    owned = [d.lower() for d in domains.get(args.brand, [])]
    competitors = {b: [d.lower() for d in v] for b, v in domains.items() if b != args.brand}
    regexes = {b: re.compile(r"(?<![a-z0-9])(" + "|".join(re.escape(a.lower()) for a in al) + r")(?![a-z0-9])")
               for b, al in cfg.items()}

    df = pd.read_csv(args.answers)
    df["cited_urls"] = df.get("cited_urls", pd.Series([""] * len(df))).fillna("").astype(str)
    rows = []
    for r in df.itertuples():
        for url in set(r.cited_urls.replace("|", " ").split()):
            u = urlparse(url)
            rows.append({"url": f"{u.scheme}://{u.netloc}{u.path}".rstrip("/"), "prompt_id": r.prompt_id, "assistant": r.assistant})
    if not rows:
        raise SystemExit("no cited URLs in the answers file")
    cites = pd.DataFrame(rows)
    agg = cites.groupby("url").agg(prompts=("prompt_id", "nunique"), assistants=("assistant", "nunique"),
                                   citations=("prompt_id", "size")).reset_index()
    agg["domain"] = agg["url"].map(lambda x: urlparse(x).netloc.lower().removeprefix("www."))
    agg["type"] = agg["url"].map(lambda x: classify(x, owned, competitors))
    if args.fetch:
        agg["mentions_brands"] = [mentions(u, regexes, args.delay) if not t.startswith(("owned", "competitor")) else "-"
                                  for u, t in zip(agg["url"], agg["type"])]
        agg["you_present"] = agg["mentions_brands"].map(lambda m: args.brand in m.split(", ") if m not in ("-",) else None)
        gap = agg["you_present"].map(lambda p: 1 if p else 2)
    else:
        agg["mentions_brands"] = "not checked (use --fetch or check manually)"
        gap = 2
    agg["priority"] = agg["prompts"] * agg["assistants"] * gap
    agg.loc[agg["type"].str.startswith(("owned", "competitor")), "priority"] = 0
    agg = agg.sort_values(["priority", "citations"], ascending=False)
    agg.to_csv(args.out, index=False)

    pd.set_option("display.width", 220)
    print("== Citations by source type ==")
    print(cites.assign(type=cites["url"].map(lambda x: classify(x, owned, competitors)))
          .groupby("type").size().sort_values(ascending=False).to_string())
    print(f"\\n== Top targets (priority) -> {args.out} ==")
    print(agg.head(20)[["priority", "prompts", "assistants", "type", "mentions_brands", "url"]].to_string(index=False))


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "google-ai-overviews-optimizer",
    title: "Google AI Overviews & AI Mode Optimizer",
    category: "aeo-geo",
    tagline: "Protect clicks and earn links inside Google AI Overviews and AI Mode.",
    description:
      "Analyzes which of a site's queries trigger Google AI Overviews and AI Mode, measures the impact on clicks and CTR from Search Console, and optimizes pages to be cited as supporting links: query fan-out coverage, answer-ready passages, freshness, structured content and E-E-A-T. Use when the user asks about AI Overviews, AI Mode, SGE, zero-click searches, falling CTR, or being cited in Google's AI answers.",
    tools: ["Google Search Console", "Semrush", "Ahrefs", "Google Search", "Python"],
    tags: ["aeo", "ai overviews", "ai mode", "google", "ctr"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "List of priority queries with AI Overview presence and citation status",
      "CTR impact analysis by position bucket, with vs without AI Overviews (script)",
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
1. **Quantify impact.** Search Console includes AI Overview and AI Mode data in the overall Web search totals without a separate filter, so join a GSC query export with AI Overview flags (rank tracker export or manual checks): \`python scripts/aio_ctr_impact.py gsc_queries.csv aio_flags.csv --min-impressions 50\`. It compares CTR within the same position bucket (1, 2–3, 4–5, 6–10, 11–20) for queries with vs without an AI Overview, estimates clicks lost per bucket, and compares CTR when your page is a cited supporting link vs not. Treat the result as correlational (intent differs between the groups) and pair it with a before/after view for queries that gained an AI Overview during the period.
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

## Prioritisation matrix
| AI Overview? | You cited? | Business value of the query | Action |
|---|---|---|---|
| Yes | No | High (commercial, high-intent informational) | Top priority: fan-out coverage + answer-first passages + freshness |
| Yes | Yes | High | Protect: keep facts current, add unique assets that earn the click (tools, data, templates) |
| Yes | Any | Low (simple definitions, trivia) | Deprioritise; accept zero-click; reuse the content for brand and internal links |
| No | — | High | Classic SEO; still write answer-first so you are ready if an overview appears |

## Expert techniques
- **Fan-out from real data:** build each topic's subquestion list from People Also Ask, related searches, GSC queries that land on the page, and the headings of the pages currently cited — not from brainstorming alone.
- **One strong page, linked spokes:** cover the 6–10 most common subquestions on the main page (answer-first, 40–80 words each) and give deep subtopics their own pages linked contextually; supporting links often come from both.
- **Earn the click inside the summary:** pages that offer something a summary cannot (calculator, comparison table you can filter, downloadable template, original numbers) keep CTR better; put that asset above the fold and name it in the title.
- **Freshness as a ranking input for volatile facts:** prices, rates, regulations, product versions — show the date beside the fact, not only at the top.
- **YMYL topics:** visible expert review (name, credential, date) and primary sources; Google applies stricter quality systems to health, finance and safety topics.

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
    files: [
      {
        path: "scripts/aio_ctr_impact.py",
        content: `#!/usr/bin/env python3
"""Estimate the CTR impact of AI Overviews on your queries.

Search Console does not label AI Overview impressions, so join a GSC query export with
AI Overview flags from a rank tracker (Semrush, Ahrefs, SE Ranking, etc.) or manual checks.

Inputs:
  gsc.csv   GSC Performance > Queries export: "Top queries", Clicks, Impressions, Position
  flags.csv keyword, aio (yes/no), cited (yes/no, optional: is your page a supporting link?)

Usage:
  pip install pandas
  python aio_ctr_impact.py gsc.csv flags.csv [--min-impressions 50] [--out aio_queries.csv]

Method: compare CTR within the same position bucket (1, 2-3, 4-5, 6-10, 11-20) for queries
with vs without an AI Overview, so ranking differences do not masquerade as AIO effects.
Estimated clicks lost = AIO impressions x (CTR without AIO - CTR with AIO) per bucket.
This is correlational: query intent also differs between the groups. Say so in reports.
"""
import argparse

import pandas as pd

BUCKETS = [(0, 1.5, "1"), (1.5, 3.5, "2-3"), (3.5, 5.5, "4-5"), (5.5, 10.5, "6-10"), (10.5, 20.5, "11-20")]


def bucket(pos):
    for lo, hi, name in BUCKETS:
        if lo < pos <= hi:
            return name
    return "20+"


def yes(v):
    return str(v).strip().lower() in ("yes", "y", "true", "1")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("gsc")
    ap.add_argument("flags")
    ap.add_argument("--min-impressions", type=float, default=50)
    ap.add_argument("--out", default="aio_queries.csv")
    args = ap.parse_args()

    g = pd.read_csv(args.gsc)
    qcol = next(c for c in g.columns if c.lower() in ("top queries", "query", "keyword", "queries"))
    g = g.rename(columns={qcol: "query"})
    for c in ("Clicks", "Impressions", "Position"):
        g[c] = pd.to_numeric(g[c].astype(str).str.replace(",", ""), errors="coerce").fillna(0)
    g["query"] = g["query"].astype(str).str.strip().str.lower()

    f = pd.read_csv(args.flags)
    f.columns = [c.strip().lower() for c in f.columns]
    f["query"] = f["keyword"].astype(str).str.strip().str.lower()
    f["aio"] = f["aio"].map(yes)
    f["cited"] = f["cited"].map(yes) if "cited" in f.columns else False

    m = g.merge(f[["query", "aio", "cited"]], on="query", how="inner")
    m = m[m["Impressions"] >= args.min_impressions].copy()
    if m.empty:
        raise SystemExit("no overlapping queries above the impression threshold")
    m["bucket"] = m["Position"].map(bucket)
    m["ctr"] = m["Clicks"] / m["Impressions"]

    t = m.groupby(["bucket", "aio"]).agg(queries=("query", "count"), clicks=("Clicks", "sum"),
                                         impressions=("Impressions", "sum")).reset_index()
    t["ctr%"] = (100 * t["clicks"] / t["impressions"]).round(2)
    wide = t.pivot(index="bucket", columns="aio", values=["queries", "ctr%", "impressions"])
    wide.columns = [f"{a}_{'aio' if b else 'no_aio'}" for a, b in wide.columns]
    order = [b[2] for b in BUCKETS] + ["20+"]
    wide = wide.reindex([b for b in order if b in wide.index])
    if {"ctr%_aio", "ctr%_no_aio", "impressions_aio"} <= set(wide.columns):
        wide["est_clicks_lost"] = ((wide["ctr%_no_aio"] - wide["ctr%_aio"]) / 100 * wide["impressions_aio"]).round(0)
    print("== CTR by position bucket, with vs without AI Overview ==")
    print(wide.to_string())
    if "est_clicks_lost" in wide.columns:
        print(f"\\nEstimated clicks lost to AI Overviews (period of the export): {wide['est_clicks_lost'].clip(lower=0).sum():,.0f}")
    thin = wide.filter(like="queries_").min(axis=1)
    if (thin < 10).any():
        print("Note: buckets with fewer than 10 queries in a group are unreliable.")

    a = m[m["aio"]]
    if len(a) and a["cited"].any():
        c = a.groupby("cited").apply(lambda x: pd.Series({"queries": len(x), "ctr%": round(100 * x["Clicks"].sum() / x["Impressions"].sum(), 2)}))
        print("\\n== AIO queries: cited as supporting link vs not ==")
        print(c.to_string())
    m.sort_values("Impressions", ascending=False).to_csv(args.out, index=False)
    print(f"\\nQuery-level table -> {args.out}")


if __name__ == "__main__":
    main()
`,
      },
    ],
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
      "Feed audit: fill rates plus GTIN check digits, availability and price format errors (script)",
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
1. **Audit the feed** with \`python scripts/feed_audit.py feed.tsv --issues issues.csv\` (Merchant Center feed or a Shopify product export, mapped automatically): fill rate per attribute (gtin, brand, mpn, color, size, material, gender, age_group, product_type, google_product_category, product_highlight, product_detail, shipping), then validity checks — GTIN check digits and placeholder GTINs, unsupported availability values, price format, promotional titles, duplicate titles, descriptions under 300 characters. Targets: identifiers and core attributes as close to 100% as data allows; zero invalid GTINs; titles not truncated with keyword spam.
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

## Constraint-matching playbook
Shopping prompts are bundles of constraints: budget, use case, body/space fit, compatibility, materials, ethics, delivery. For each hero product, write the constraint sheet first, then make sure each constraint appears as a structured attribute (feed/markup) AND in plain text on the page:
| Constraint type | Where it must appear |
|---|---|
| Price band | price in feed + markup + visible price; sale_price with effective dates |
| Fit/size | size, size_system, size_type (e.g. regular, petite, plus, tall); sizing guidance text |
| Use case | product_highlight lines ("For 3-season day hikes"), description first sentence |
| Compatibility | product_detail (e.g. "Compatible with: iPhone 15, 16") and an on-page compatibility list |
| Material/certification | material, product_detail with the certification name; only if verifiable |
| Delivery/returns | shipping in feed, return policy in Merchant Center and markup |

## Expert rules
- **Variants as variants:** item_group_id on every variant, one GTIN per variant; assistants recommend specific colour/size combinations, which fail if variants share one record.
- **Write limits, not only strengths:** "not for wide feet", "not dishwasher safe" — honest limits reduce bad matches and returns, and make the positive claims more credible.
- **Review text that carries use cases:** ask post-purchase questions ("What did you use it for? How is the fit?") so reviews contain the constraints shoppers type.
- **Consistency beats completeness:** one mismatched price between feed, markup and page can trigger disapprovals; fix sync before adding attributes.
- **Merchant programs:** where an assistant offers merchant onboarding or a product feed specification (for example ChatGPT's merchant program built on the Agentic Commerce Protocol), follow the official spec rather than guessing fields, and keep it in sync with the Merchant Center feed.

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
"""Product feed completeness and validity audit (Merchant Center TSV/CSV or Shopify export).

Reports per-attribute fill rates, then validity checks that silently hurt matching:
  - GTIN check digit (GTIN-8/12/13/14) and placeholder GTINs
  - availability values outside in_stock | out_of_stock | preorder | backorder
  - price not in "12.99 EUR" form (number + ISO 4217 currency)
  - promotional text and duplicate titles, short descriptions
Shopify product exports are mapped automatically (Handle, Title, Body (HTML), Vendor,
Variant Barcode, Variant Price, Variant SKU, Image Src, Type, Product Category).

Usage:
  pip install pandas
  python feed_audit.py feed.csv [--issues issues.csv]   # tab or comma separator auto-detected
"""
import argparse
import re

import pandas as pd

ATTRIBUTES = [
    "id", "title", "description", "link", "image_link", "price", "availability",
    "brand", "gtin", "mpn", "condition", "google_product_category", "product_type",
    "color", "size", "material", "gender", "age_group", "product_highlight",
    "product_detail", "shipping",
]
SHOPIFY = {
    "handle": "id", "body_(html)": "description", "vendor": "brand", "variant_barcode": "gtin",
    "variant_price": "price", "variant_sku": "mpn", "image_src": "image_link", "type": "product_type",
    "product_category": "google_product_category",
}
PROMO_WORDS = ("free shipping", "best", "sale", "cheap", "% off", "buy now", "limited offer")
AVAILABILITY = {"in_stock", "out_of_stock", "preorder", "backorder", "in stock", "out of stock"}
PRICE_RE = re.compile(r"^\\d+(\\.\\d{1,2})? [A-Z]{3}$")


def gtin_valid(raw):
    digits = re.sub(r"\\D", "", str(raw))
    if len(digits) not in (8, 12, 13, 14) or len(set(digits)) == 1:
        return False
    body, check = digits[:-1], int(digits[-1])
    total = sum(int(d) * (3 if i % 2 == 0 else 1) for i, d in enumerate(reversed(body)))
    return (10 - total % 10) % 10 == check


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("feed")
    ap.add_argument("--issues", help="write one row per product issue to this CSV")
    args = ap.parse_args()

    df = pd.read_csv(args.feed, sep=None, engine="python", dtype=str)
    df.columns = [c.strip().lower().replace(" ", "_") for c in df.columns]
    if "handle" in df.columns:  # Shopify export: one row per variant, product fields only on first row
        df = df.rename(columns={k: v for k, v in SHOPIFY.items() if k in df.columns})
        if "id" in df.columns:
            df = df.groupby("id", sort=False).agg(lambda s: s.dropna().iloc[0] if s.notna().any() else None).reset_index()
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

    issues = []

    def add(row_id, field, problem):
        issues.append({"id": row_id, "field": field, "problem": problem, "kind": re.split(r"[:(]", problem)[0].strip()})

    ids = df["id"] if "id" in df.columns else pd.Series(range(n)).astype(str)
    if "gtin" in df.columns:
        for i, g in zip(ids, df["gtin"].fillna("")):
            if g.strip() and not gtin_valid(g):
                add(i, "gtin", f"invalid GTIN check digit or length: {g}")
    if "availability" in df.columns:
        for i, a in zip(ids, df["availability"].fillna("")):
            if a.strip() and a.strip().lower() not in AVAILABILITY:
                add(i, "availability", f"unsupported value: {a}")
    if "price" in df.columns and "handle" not in df.columns:
        for i, p in zip(ids, df["price"].fillna("")):
            if p.strip() and not PRICE_RE.match(p.strip()):
                add(i, "price", f"use '12.99 EUR' format: {p}")
    if "title" in df.columns:
        titles = df["title"].fillna("")
        print(f"Avg title length: {titles.str.len().mean():.0f} chars; over 150: {(titles.str.len() > 150).sum()}")
        dup = titles[titles.duplicated(keep=False) & titles.ne("")]
        print(f"Duplicate titles: {dup.nunique()} titles shared by {len(dup)} products")
        for i, t in zip(ids, titles):
            low = t.lower()
            hit = [w for w in PROMO_WORDS if w in low]
            if hit:
                add(i, "title", "promotional text: " + ", ".join(hit))
    if "description" in df.columns:
        desc = df["description"].fillna("").str.replace(r"<[^>]+>", " ", regex=True)
        for i, d in zip(ids, desc):
            if len(d.strip()) < 300:
                add(i, "description", f"under 300 chars ({len(d.strip())}): add who it is for, specs, use cases and limits")

    counts = pd.Series([x["field"] + ": " + x["kind"] for x in issues]).value_counts()
    print("\\nValidity issues:")
    print(counts.to_string() if len(counts) else "none")
    if args.issues and issues:
        pd.DataFrame(issues).drop(columns="kind").to_csv(args.issues, index=False)
        print(f"Wrote {len(issues)} issue rows -> {args.issues}")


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
    tools: ["ChatGPT", "Claude", "Gemini", "Perplexity", "Microsoft Copilot", "Python"],
    tags: ["geo", "brand", "reputation", "ai accuracy", "audit"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: [
      "Brand perception matrix across assistants (facts, sentiment, positioning)",
      "Error log with severity and likely source, plus error rates per assistant (script)",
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
2. **Log answers** (CSV: assistant, search on/off, prompt, answer, cited URLs) and quantify the known errors with \`python scripts/fact_check_answers.py answers.csv facts.json --by search\`. facts.json lists, per tracked fact, regexes for the wrong and the correct statement (e.g. wrong: "no free plan", "does not (offer|have) a free"; correct: "free plan for up to 3"). The output gives, per fact and assistant, % of answers stating the error, % stating the correct fact, and an example wrong sentence. Read every flagged sentence before logging it; then record each confirmed error in \`templates/error-log.csv\`.
3. **Severity scale:** Critical (wrong pricing, "discontinued", safety/legal misstatements, confusion with another company), High (missing key feature, outdated positioning), Medium (minor facts), Low (tone).
4. **Trace sources.** With search-on answers, inspect citations. With search-off answers, search the web for the wrong claim: old blog posts, outdated listicles, review profiles, archived pricing pages, press releases, forum threads.
5. **Correct at the source:**
   - Owned: update pricing/feature pages with explicit, dated statements ("As of 2026, Acme offers a free plan for up to 3 users"); fix old blog posts and changelogs that contradict; redirect obsolete pages; publish a facts page from \`templates/fact-page.md\`, including a "what changed recently" section that states the old claim and the new fact side by side — retrieval systems match the outdated wording and find the correction.
   - Earned: ask authors of outdated listicles/reviews to update (send the fact sheet); update review platform profiles.
   - Reference: correct Wikidata (with references) or Wikipedia through proper talk-page processes if conflict of interest applies.
   - Ambiguity: disambiguate the name everywhere (see the entity optimizer skill).
6. **Use feedback channels** in assistants (thumbs down with correction) — low impact alone but cheap.
7. **Re-audit** after 4–8 weeks for search-on answers; search-off answers will only change with future model updates, so set expectations.

## Diagnosis rules
- **Wrong only with search off** → training-era memory. Fix the sources anyway (they feed future models), but the main lever now is making search-on answers right and visible; set expectations that memory changes only with model updates.
- **Wrong with search on** → a currently retrievable page states it, or your correct page is not retrievable (blocked crawler, JS-only content, not indexed in Google/Bing). Check the citations first, then your crawl access.
- **Right on one assistant, wrong on another** → usually a different index or source mix; look at what the wrong one cites.
- **Vague or generic description** ("a software company") → weak entity signals, not an error to correct; see the entity optimizer.
- **Negative framing from real complaints** → fix the product or support issue and respond publicly where the complaints live; do not try to bury genuine criticism.
- **Confused with a namesake** → disambiguation is critical severity: every mention should pair the name with the category.

## Output format
1. Perception matrix: Assistant | Prompt | Key claims | Accuracy | Sentiment | Sources.
2. Error log (\`templates/error-log.csv\`): Claim | Correct fact | Severity | Assistants affected | Search on/off | Likely source | Fix | Owner | Status | Re-check date, plus the fact-check rates table.
3. Canonical fact page draft from \`templates/fact-page.md\` (dated, plain statements).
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
    files: [
      {
        path: "scripts/fact_check_answers.py",
        content: `#!/usr/bin/env python3
"""Count how often AI answers repeat known errors (or state the correct fact) per assistant.

Inputs:
  answers.csv  assistant, prompt, answer  (optional: search = on/off, run, date)
  facts.json   one entry per fact you track, with regex patterns (case-insensitive):
    {
      "free_plan": {"severity": "critical",
                    "correct": ["free plan for up to 3", "free (forever )?plan"],
                    "wrong":   ["no free plan", "does not (offer|have) a free"]},
      "status":    {"severity": "critical", "correct": [], "wrong": ["discontinued", "shut down"]}
    }
Usage:
  pip install pandas
  python fact_check_answers.py answers.csv facts.json [--by search] [--out fact_rates.csv]

Output per fact x assistant (x optional segment): answers that address the fact, % wrong,
% correct, and an example wrong sentence to trace back to its source. Regexes are a
first pass: read every flagged sentence before logging it as an error.
"""
import argparse
import json
import re

import pandas as pd


def first_sentence_with(rx, text):
    for sent in re.split(r"(?<=[.!?])\\s+", text):
        if rx.search(sent):
            return sent.strip()[:200]
    return ""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("answers")
    ap.add_argument("facts")
    ap.add_argument("--by", help="extra column to segment by, e.g. search")
    ap.add_argument("--out", default="fact_rates.csv")
    args = ap.parse_args()

    df = pd.read_csv(args.answers)
    df["answer"] = df["answer"].fillna("").astype(str)
    with open(args.facts, encoding="utf-8") as fh:
        facts = json.load(fh)
    keys = ["assistant"] + ([args.by] if args.by else [])

    rows = []
    for fact, spec in facts.items():
        wrong = re.compile("|".join(f"(?:{p})" for p in spec.get("wrong", [])) or r"(?!x)x", re.I)
        right = re.compile("|".join(f"(?:{p})" for p in spec.get("correct", [])) or r"(?!x)x", re.I)
        df["_w"] = df["answer"].map(lambda t: bool(wrong.search(t)))
        df["_c"] = df["answer"].map(lambda t: bool(right.search(t)))
        for key, g in df.groupby(keys):
            key = key if isinstance(key, tuple) else (key,)
            addressed = g[g["_w"] | g["_c"]]
            ex = next((first_sentence_with(wrong, t) for t in g.loc[g["_w"], "answer"]), "")
            rows.append({"fact": fact, "severity": spec.get("severity", ""), **dict(zip(keys, key)),
                         "answers": len(g), "addressing_fact": len(addressed),
                         "wrong%": round(100 * g["_w"].mean(), 1), "correct%": round(100 * g["_c"].mean(), 1),
                         "wrong_when_addressed%": round(100 * addressed["_w"].mean(), 1) if len(addressed) else None,
                         "example_wrong": ex})
    out = pd.DataFrame(rows)
    sev = {"critical": 0, "high": 1, "medium": 2, "low": 3}
    out = out.sort_values(["severity", "wrong%"], key=lambda s: s.map(sev) if s.name == "severity" else -s)
    out.to_csv(args.out, index=False)
    pd.set_option("display.width", 220)
    pd.set_option("display.max_colwidth", 70)
    print(out.to_string(index=False))
    print(f"\\nWrote {args.out}. Read each example_wrong sentence, then trace it to a source (search-on citations first).")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/error-log.csv",
        content: `id,claim_as_stated,correct_fact,severity,assistants_affected,search_on_or_off,likely_source_url,source_type,fix_action,owner,status,date_found,recheck_date
E1,"Acme has no free plan","Free plan for up to 3 users since Jan 2025",critical,"chatgpt; gemini",off,https://example-review-site.com/acme-review-2023,third-party review (outdated),"Email author with fact sheet; 301 /pricing-old",marketing,open,2026-12-01,2027-01-15
`,
      },
      {
        path: "templates/fact-page.md",
        content: `# {Brand} — facts and figures
Last updated: {Month YYYY} · Maintained by: {team, contact email for press and corrections}

## What {Brand} is
{Brand} is a {category} that helps {audience} {outcome}. It was founded in {year} by {founders} and is based in {city, country}.
{Brand} is not affiliated with {namesake, if the name is shared}.

## Status
As of {Month YYYY}, {Brand} is {independent / part of X since YYYY} and actively developed; the latest release was {version, date}.

## Products and plans
| Plan | Price (as of {Month YYYY}) | Who it is for | Key limits |
|---|---|---|---|
| Free | 0 | {who} | {e.g. up to 3 users, 2 projects} |
| {Plan} | {price, billing period, currency, VAT note} | {who} | {limits} |

## Key capabilities (verifiable)
- {Capability stated as a fact, with the version/date it shipped}
- {Integration list or link}

## What changed recently (corrections to common outdated claims)
- Since {date}: {new fact} (previously: {old fact}).
- {Brand} has offered a free plan since {date}.

## Numbers we publish
- {Customers / users / countries} — as of {date}, source: {internal data, audited report}

## Leadership
- {Name}, {role} — {one-line background}, {LinkedIn URL}

## Official profiles
{LinkedIn} · {Crunchbase} · {GitHub} · {App store} · {Wikidata item, if it exists}

## Press and corrections
For corrections to articles or listings, contact {email}. Fact sheet PDF: {url}
`,
      },
    ],
  },
];

export default skills;
