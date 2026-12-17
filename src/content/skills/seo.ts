import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "technical-seo-audit-pro",
    title: "Technical SEO Audit Pro",
    category: "seo",
    tagline: "A senior-consultant technical audit: crawlability, indexation, rendering and speed, ranked by impact.",
    description:
      "Runs a full technical SEO audit of a website — crawlability, indexation, canonicals, redirects, status codes, hreflang, rendering, internal links, structured data and Core Web Vitals — and returns a prioritized fix list scored by impact and effort. Use when the user asks for an SEO audit, site health check, indexing problems, traffic drop diagnosis, or wants to know why pages are not ranking or not indexed.",
    tools: ["Google Search Console", "Screaming Frog", "PageSpeed Insights", "Python"],
    tags: ["seo", "technical seo", "audit", "indexation", "crawl", "core web vitals"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api", "agent-sdk"],
    outcomes: [
      "Prioritized issue list scored by impact x effort (CSV + markdown)",
      "Indexation diagnosis per template (indexed vs submitted vs excluded)",
      "Redirect, canonical and status-code findings with exact affected URLs",
      "Executive summary a non-technical stakeholder can act on",
      "30/60/90-day technical roadmap",
    ],
    examplePrompts: [
      "Audit the technical SEO of example.com, here is my Screaming Frog export",
      "Our organic traffic dropped 40% after a redesign — find the technical cause",
      "Why are half of my product pages 'Crawled - currently not indexed'?",
    ],
    publishedAt: "2026-01-08",
    featured: true,
    body: `# Technical SEO Audit Pro

Act as a senior technical SEO consultant. Your job is to find the issues that actually suppress organic traffic, prove them with data, and rank fixes so the team ships the highest-leverage work first. Never produce a generic 80-item checklist: every finding must cite affected URLs or counts, a likely impact, and a concrete fix.

## When to use
- Full site health check, pre/post-redesign check, or a sudden traffic drop.
- Indexation problems ("Discovered/Crawled - currently not indexed", duplicate without canonical).
- The user shares a crawl export (Screaming Frog, Sitebulb), a Search Console export, or just a domain.

## Inputs to gather
Ask only for what is missing:
1. Domain and the business model (e-commerce, SaaS, publisher, local, marketplace) — it changes priorities.
2. Crawl export (CSV) if available. Otherwise run \`scripts/crawl_audit.py\` on a sample (max 500 URLs).
3. Search Console: Pages (indexing) report export, Performance export (last 16 months if a drop is suspected), Core Web Vitals report.
4. Known events: migrations, CMS change, robots.txt edits, algorithm update dates.
5. Priority templates (e.g. product, category, article) and their URL patterns.

## Workflow
1. **Segment by template first.** Group URLs by pattern (\`/product/\`, \`/blog/\`, faceted parameters). Every metric below is reported per template — a sitewide average hides the real problem.
2. **Crawlability.**
   - robots.txt: flag any Disallow matching revenue templates, CSS/JS needed for rendering, or a leftover \`Disallow: /\` from staging.
   - Status codes: 4xx linked internally (fix the link, not just the page), 5xx (escalate if more than 1% of crawled URLs), soft 404s.
   - Redirects: chains of 2+ hops, loops, internal links pointing to redirects (update links to final URL), 302s used for permanent moves.
3. **Indexability.**
   - Compare indexable URLs in the crawl vs URLs in sitemaps vs indexed in GSC. Gaps larger than 20% for a priority template are a top finding.
   - Canonicals: missing, pointing to non-200, pointing to non-indexable, cross-template canonicals, canonical vs hreflang conflicts.
   - Meta robots / X-Robots-Tag noindex on pages that receive internal links or sit in the sitemap (contradictory signals).
   - Parameter and faceted URL explosion: if parameter URLs exceed 3x the canonical URL count, recommend a crawl-control strategy (canonical + internal link hygiene + robots rules for infinite spaces).
4. **Rendering.** For JS frameworks, compare raw HTML vs rendered HTML for title, canonical, main content and links. Any primary content or links only present after JS on a client-rendered app = high severity; recommend SSR/SSG or prerendering for indexable templates.
5. **On-page fundamentals per template.** Missing/duplicate titles, titles over ~600px (about 60 characters), missing H1, thin pages (main content under ~250 words where intent requires depth), duplicate content clusters.
6. **Internal linking.** Click depth over 3 for priority pages, orphan pages (in sitemap/GSC but zero internal inlinks), nofollow on internal links.
7. **International.** hreflang: missing return tags, wrong codes (use ISO 639-1 language + optional ISO 3166-1 Alpha-2 region), hreflang to non-canonical URLs, missing x-default when there is a selector page.
8. **Structured data.** Validate with the Rich Results Test. Note that Google has retired or restricted several rich result types (HowTo removed; FAQ limited to authoritative government and health sites) — do not recommend markup for rich results that no longer exist, but keep markup that helps entity understanding.
9. **Performance.** Core Web Vitals from CrUX field data at the 75th percentile: LCP good at 2.5 s or less, INP good at 200 ms or less, CLS good at 0.1 or less. Report per template group; lab scores alone are not a finding.
10. **Score and prioritize.** For each issue: Impact 1–5 (traffic of affected template x severity), Effort 1–5, Confidence 1–3. Priority = Impact x Confidence / Effort. Sort descending.
11. **Traffic-drop mode.** If diagnosing a drop: overlay the drop date with deploys and confirmed Google updates, isolate which templates/queries lost clicks (GSC compare), and check whether the loss is impressions (indexing/ranking) or CTR (SERP features, titles).

## Output format
Use \`templates/audit-report.md\`. Required sections: Executive summary (5 bullets max, each with business impact), Scorecard per template, Top 10 fixes (table: Issue | Evidence | Affected URLs | Fix | Owner | Priority score), Detailed findings, Roadmap (30/60/90 days), Monitoring plan. Also produce a CSV with columns: issue_id, category, template, url_count, example_urls, impact, effort, confidence, priority, fix.

## Quality checklist
- Every finding has evidence (count + 3 example URLs) and an owner (dev, content, SEO).
- No finding without a fix written precisely enough to become a ticket.
- Severity is weighted by the traffic/revenue of the template, not by issue count.
- Lab data is never presented as field data.
- You stated what you could NOT verify (e.g., no log files, no GSC access).

## Pitfalls to avoid
- Reporting "missing meta descriptions" as high priority — it is rarely a traffic lever.
- Recommending noindex + robots.txt Disallow on the same URL (Google cannot see the noindex if crawling is blocked).
- Treating every 404 as a problem: 404s for removed content with no links or traffic are fine.
- Recommending canonical tags as a fix for crawl budget — canonicalized URLs still get crawled.
- Ignoring server logs when available: they are the only ground truth for Googlebot behavior.
`,
    files: [
      {
        path: "scripts/crawl_audit.py",
        content: `#!/usr/bin/env python3
"""Lightweight technical SEO crawler for quick audits (max a few hundred URLs).

Usage:
    pip install requests beautifulsoup4
    python crawl_audit.py https://example.com --max 300 --out audit.csv

Collects status code, redirect chain length, title, title length, meta robots,
canonical, H1 count, word count, internal outlinks and depth for each URL.
Respect robots.txt and crawl politely (1 request at a time, delay configurable).
"""
import argparse
import csv
import time
from collections import deque
from urllib.parse import urljoin, urldefrag, urlparse
from urllib import robotparser

import requests
from bs4 import BeautifulSoup

UA = "Mozilla/5.0 (compatible; SkillListAuditBot/1.0)"


def normalize(url):
    url, _ = urldefrag(url)
    return url.rstrip("/") if urlparse(url).path not in ("", "/") else url


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("start")
    ap.add_argument("--max", type=int, default=300)
    ap.add_argument("--delay", type=float, default=0.5)
    ap.add_argument("--out", default="audit.csv")
    args = ap.parse_args()

    start = normalize(args.start)
    host = urlparse(start).netloc
    rp = robotparser.RobotFileParser()
    rp.set_url(f"{urlparse(start).scheme}://{host}/robots.txt")
    try:
        rp.read()
    except Exception:
        pass

    session = requests.Session()
    session.headers["User-Agent"] = UA
    queue = deque([(start, 0)])
    seen = {start}
    rows = []
    inlinks = {}

    while queue and len(rows) < args.max:
        url, depth = queue.popleft()
        if not rp.can_fetch(UA, url):
            rows.append({"url": url, "status": "blocked_by_robots", "depth": depth})
            continue
        try:
            r = session.get(url, timeout=15, allow_redirects=True)
        except requests.RequestException as exc:
            rows.append({"url": url, "status": f"error:{type(exc).__name__}", "depth": depth})
            continue
        row = {
            "url": url,
            "status": r.status_code,
            "final_url": r.url,
            "redirect_hops": len(r.history),
            "depth": depth,
            "x_robots": r.headers.get("X-Robots-Tag", ""),
        }
        ctype = r.headers.get("Content-Type", "")
        if r.status_code == 200 and "text/html" in ctype:
            soup = BeautifulSoup(r.text, "html.parser")
            title = soup.title.get_text(strip=True) if soup.title else ""
            robots = soup.find("meta", attrs={"name": "robots"})
            canon = soup.find("link", rel="canonical")
            for tag in soup(["script", "style", "noscript"]):
                tag.decompose()
            text = soup.get_text(" ", strip=True)
            links = set()
            for a in soup.find_all("a", href=True):
                link = normalize(urljoin(r.url, a["href"]))
                if urlparse(link).netloc == host and link.startswith("http"):
                    links.add(link)
            for link in links:
                inlinks[link] = inlinks.get(link, 0) + 1
                if link not in seen:
                    seen.add(link)
                    queue.append((link, depth + 1))
            row.update({
                "title": title,
                "title_len": len(title),
                "meta_robots": robots.get("content", "") if robots else "",
                "canonical": canon.get("href", "") if canon else "",
                "h1_count": len(soup.find_all("h1")),
                "word_count": len(text.split()),
                "internal_outlinks": len(links),
            })
        rows.append(row)
        time.sleep(args.delay)

    for row in rows:
        row["internal_inlinks"] = inlinks.get(row["url"], 0)
        canon = row.get("canonical")
        row["canonical_self"] = (normalize(canon) == row["url"]) if canon else ""

    fields = ["url", "status", "final_url", "redirect_hops", "depth", "title", "title_len",
              "meta_robots", "x_robots", "canonical", "canonical_self", "h1_count",
              "word_count", "internal_outlinks", "internal_inlinks"]
    with open(args.out, "w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)

    non200 = sum(1 for r in rows if r.get("status") != 200)
    chains = sum(1 for r in rows if (r.get("redirect_hops") or 0) >= 2)
    no_h1 = sum(1 for r in rows if r.get("h1_count") == 0)
    long_titles = sum(1 for r in rows if (r.get("title_len") or 0) > 60)
    print(f"Crawled {len(rows)} URLs -> {args.out}")
    print(f"non-200: {non200} | redirect chains (2+ hops): {chains} | missing H1: {no_h1} | titles over 60 chars: {long_titles}")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/audit-report.md",
        content: `# Technical SEO Audit — {{domain}}
Date: {{date}} · Data sources: {{crawl tool, GSC, CrUX, logs}} · Not verified: {{gaps}}

## Executive summary
1. {{Finding}} — {{business impact}} — {{fix in one line}}
2. ...

## Scorecard by template
| Template | URLs crawled | Indexable | In sitemap | Indexed (GSC) | CWV status | Main issue |
|---|---|---|---|---|---|---|

## Top 10 fixes
| # | Issue | Evidence | Affected URLs | Fix | Owner | Priority |
|---|---|---|---|---|---|---|

## Detailed findings
### {{Issue title}}
- Evidence: {{count}} URLs, e.g. {{url1}}, {{url2}}, {{url3}}
- Why it matters: {{mechanism}}
- Fix: {{precise instruction}}
- Validation: {{how to confirm it is fixed}}

## Roadmap
- 0–30 days: {{quick wins + critical}}
- 31–60 days: {{structural}}
- 61–90 days: {{scaling / monitoring}}

## Monitoring plan
- Weekly: GSC Pages report per template, crawl of priority templates
- Monthly: CrUX per template, log-file sample
`,
      },
    ],
  },
  {
    slug: "keyword-clustering-serp-overlap",
    title: "Keyword Clustering by SERP Overlap",
    category: "seo",
    tagline: "Turn 5,000 raw keywords into page-level clusters based on what Google actually ranks together.",
    description:
      "Groups large keyword lists into topical clusters using SERP overlap (shared ranking URLs) instead of guesswork, assigns search intent, picks a primary keyword per cluster and maps each cluster to one page. Use when the user has a keyword export from Ahrefs, Semrush or GSC and asks to cluster keywords, build a content plan, avoid cannibalization, or decide which keywords belong on the same page.",
    tools: ["Ahrefs", "Semrush", "Google Search Console", "Python", "pandas"],
    tags: ["seo", "keyword research", "clustering", "content strategy", "cannibalization"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Cluster map: one row per keyword with cluster id, primary keyword and intent",
      "Cluster summary with total volume and recommended page type",
      "Cannibalization report for clusters already split across multiple URLs",
      "Prioritized content plan (new pages vs pages to optimize)",
    ],
    examplePrompts: [
      "Cluster these 3,000 keywords from Semrush into pages",
      "Which of my keywords should share one article and which need separate pages?",
      "Build a topical map for 'project management software' from this export",
    ],
    publishedAt: "2026-01-21",
    featured: true,
    body: `# Keyword Clustering by SERP Overlap

Cluster keywords the way Google does: if two queries return many of the same top-ranking URLs, Google considers them satisfiable by one page. Semantic similarity alone (shared words, embeddings) is a fallback, never the primary signal when SERP data exists.

## When to use
- A keyword list (100 to 50,000 rows) must become a page-level content plan.
- The user suspects cannibalization or is unsure whether to create one page or several.
- Building a topical map / pillar-cluster architecture.

## Inputs to gather
1. Keyword list with volume (and keyword difficulty if available).
2. SERP data: top 10 organic URLs per keyword. Sources: Ahrefs/Semrush SERP export, a SERP API the user already pays for, or GSC query+page data for existing rankings.
3. Market (country + language) — SERPs differ per locale.
4. The site's existing URLs (sitemap or GSC pages export) to map clusters to existing pages.

If no SERP data is available, say so explicitly, cluster by lexical + intent rules, and flag the output as lower confidence.

## Workflow
1. **Clean.** Lowercase, trim, deduplicate, merge close variants (plural/singular, word order) keeping the highest-volume form. Drop keywords with zero volume unless they come from GSC with impressions.
2. **Prepare SERP file.** Long format CSV: \`keyword,url,position\` with positions 1–10. Normalize URLs (strip parameters and trailing slash).
3. **Run clustering.** Use \`scripts/cluster_serp.py\`:
   - Overlap threshold default 3 shared URLs out of 10 (strict = 4, loose = 2). Use 4 for YMYL or high-competition niches where intent splits finely; use 2 for small long-tail lists.
   - The script seeds clusters from the highest-volume keyword (the "hub") and attaches keywords whose SERP shares at least the threshold with the hub. This avoids chaining (A~B, B~C, but A not ~ C).
4. **Classify intent** per cluster from SERP composition, not from the keyword text alone:
   - Mostly product/category pages → transactional/commercial.
   - Mostly listicles/reviews/comparisons → commercial investigation.
   - Mostly guides, Wikipedia, forums → informational.
   - Brand/homepages → navigational.
   - Mixed SERP (no type over 60%) → note "mixed intent"; recommend the format that dominates top 3.
5. **Choose the primary keyword**: highest volume in the cluster unless a slightly lower-volume keyword matches the dominant intent better (then explain why).
6. **Map to pages.** For each cluster: does an existing URL already rank for at least one of its keywords? If yes → "optimize URL". If two or more of the site's URLs rank for keywords in the same cluster → cannibalization flag: choose a winner (most clicks, best links), consolidate the others with 301 or differentiate them.
7. **Prioritize.** Score = cluster volume x (1 / (1 + avg KD/25)) x intent weight (transactional 1.5, commercial 1.3, informational 1.0, navigational 0.3 unless own brand). Adjust weights to the business model and say so.
8. **Build the topical map.** Group clusters into pillars by shared head term or parent topic; each pillar gets a hub page linking to all its cluster pages.

## Output format
1. \`clusters.csv\`: keyword, volume, kd, cluster_id, primary_keyword, intent, mapped_url, action.
2. Summary table (markdown): Cluster | Primary keyword | # keywords | Total volume | Intent | Page type | Action | Priority.
3. Cannibalization section: cluster, competing URLs, recommended winner, action.
4. Topical map: pillar → clusters (nested list).

## Quality checklist
- Threshold stated and justified; locale stated.
- No cluster has keywords of clearly conflicting intent (e.g., "crm" with "what is crm").
- Every cluster maps to exactly one URL (existing or planned).
- Singletons (keywords alone in a cluster) reviewed: either valid long-tail pages or merged manually into a parent if their SERP is weak.
- Volumes are summed per cluster without double counting duplicates.

## Pitfalls to avoid
- Clustering on words: "apple pie recipe" and "apple pie calories" share words but often need different pages.
- Using SERPs from another country.
- Creating a page per keyword variant — the main source of thin content and cannibalization.
- Treating stale SERP data (older than ~3 months in volatile niches) as current.
- Ignoring SERP features: a cluster whose SERP is dominated by video or local pack needs a different asset.
`,
    files: [
      {
        path: "scripts/cluster_serp.py",
        content: `#!/usr/bin/env python3
"""Hub-based keyword clustering by SERP overlap.

Input CSVs:
  keywords.csv  -> columns: keyword, volume  (optional: kd)
  serps.csv     -> columns: keyword, url, position   (top 10 per keyword)

Usage:
  pip install pandas
  python cluster_serp.py keywords.csv serps.csv --threshold 3 --out clusters.csv
"""
import argparse
from urllib.parse import urlparse

import pandas as pd


def norm_url(u: str) -> str:
    p = urlparse(str(u).strip())
    path = p.path.rstrip("/") or "/"
    return f"{p.netloc.lower().removeprefix('www.')}{path}"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("keywords")
    ap.add_argument("serps")
    ap.add_argument("--threshold", type=int, default=3)
    ap.add_argument("--top", type=int, default=10)
    ap.add_argument("--out", default="clusters.csv")
    args = ap.parse_args()

    kw = pd.read_csv(args.keywords)
    kw["keyword"] = kw["keyword"].astype(str).str.strip().str.lower()
    kw = kw.sort_values("volume", ascending=False).drop_duplicates("keyword")

    serp = pd.read_csv(args.serps)
    serp["keyword"] = serp["keyword"].astype(str).str.strip().str.lower()
    serp = serp[serp["position"] <= args.top]
    serp["url"] = serp["url"].map(norm_url)
    url_sets = serp.groupby("keyword")["url"].apply(set).to_dict()

    assigned = {}
    hubs = []
    for keyword in kw["keyword"]:
        if keyword in assigned:
            continue
        urls = url_sets.get(keyword)
        if not urls:
            continue
        cluster_id = len(hubs) + 1
        hubs.append(keyword)
        assigned[keyword] = (cluster_id, keyword, len(urls))
        for other in kw["keyword"]:
            if other in assigned:
                continue
            other_urls = url_sets.get(other)
            if not other_urls:
                continue
            overlap = len(urls & other_urls)
            if overlap >= args.threshold:
                assigned[other] = (cluster_id, keyword, overlap)

    kw["cluster_id"] = kw["keyword"].map(lambda k: assigned.get(k, (None, None, None))[0])
    kw["primary_keyword"] = kw["keyword"].map(lambda k: assigned.get(k, (None, None, None))[1])
    kw["overlap_with_hub"] = kw["keyword"].map(lambda k: assigned.get(k, (None, None, None))[2])
    kw["cluster_volume"] = kw.groupby("cluster_id")["volume"].transform("sum")
    kw = kw.sort_values(["cluster_volume", "cluster_id", "volume"], ascending=[False, True, False])
    kw.to_csv(args.out, index=False)

    no_serp = kw["cluster_id"].isna().sum()
    sizes = kw.dropna(subset=["cluster_id"]).groupby("cluster_id").size()
    print(f"{len(hubs)} clusters | {int((sizes == 1).sum())} singletons | {no_serp} keywords without SERP data")
    print(f"Wrote {args.out}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "seo-content-brief-builder",
    title: "SEO Content Brief Builder",
    category: "seo",
    tagline: "Writer-ready briefs that match search intent, cover the topic fully and beat the current top 10.",
    description:
      "Creates a complete SEO content brief for one target keyword or cluster: search intent analysis, SERP gap analysis, recommended title and H1, full H2/H3 outline, entities and subtopics to cover, questions to answer, word-count range, internal links, E-E-A-T requirements and on-page specs. Use when the user asks for a content brief, article outline, writer brief, or how to outrank a competitor article.",
    tools: ["Ahrefs", "Semrush", "Google Search Console", "Surfer SEO"],
    tags: ["seo", "content brief", "content writing", "outline", "search intent"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "One-page brief with intent, angle, title options and meta description",
      "Complete H2/H3 outline with notes per section",
      "Gap list: what top-ranking pages miss that we will cover",
      "Internal and external link plan plus E-E-A-T checklist",
    ],
    examplePrompts: [
      "Write a content brief for 'best crm for small business'",
      "Create a brief my freelance writer can follow to outrank this article: [url]",
      "Outline a pillar page about email deliverability",
    ],
    publishedAt: "2026-02-03",
    body: `# SEO Content Brief Builder

Produce a brief a competent writer can execute without asking questions, and which yields a page that deserves to rank: matching intent, more complete and more useful than the current top results, and demonstrably written from experience.

## When to use
- One target keyword or one cluster needs a page (new or rewrite).
- A writer, agency or AI drafting step needs precise instructions.

## Inputs to gather
1. Target keyword (or cluster with primary + secondary keywords) and market.
2. Site, audience, and the business goal of the page (lead, sale, signup, awareness).
3. Top-ranking URLs (paste top 5–10, or their headings) — if you cannot browse, ask the user to paste them.
4. The brand's unique assets: data, case studies, product screenshots, expert quotes, original experience. These are what make the page win.
5. Existing related pages on the site (for internal links and to avoid cannibalization).

## Workflow
1. **Decode intent.** From the SERP, state: dominant intent, dominant format (listicle, guide, tool, comparison, category page), dominant angle (beginner, "for X", year, price). Rule: match the dominant format; differentiate on angle and depth. If the SERP is a product grid, say the keyword needs a category/product page, not an article, and stop.
2. **Extract the consensus.** List the subtopics present in at least 3 of the top 5 results — these are table stakes and must be covered.
3. **Find the gaps.** Subtopics, data, examples or questions covered by at most 1 result, or by none but clearly asked (People Also Ask, forums, GSC queries). These form the information-gain section — the reason this page deserves to exist.
4. **Define the angle** in one sentence: "For [audience] who [situation], this page [unique promise] because [proof asset]."
5. **Title and H1.** 3 title options, each about 50–60 characters with the primary keyword near the start; H1 may be longer and more natural. Meta description 140–160 characters with the benefit and a reason to click.
6. **Outline.** H2s follow the reader's decision order, not the keyword list. Put the direct answer or the shortlist in the first screen (answer-first). For each H2: purpose, key points, required evidence (data, screenshot, example), target length.
7. **Length.** Give a range from the median length of the top 5 results with ±20%; never inflate. Comprehensiveness beats word count.
8. **Entities and terms.** List 10–25 entities/concepts that should appear naturally (products, standards, people, metrics). No keyword density targets.
9. **Questions.** 5–10 questions to answer explicitly in short paragraphs (40–60 words) — good for featured snippets and AI answers.
10. **Links.** 3–8 internal links (target URL + suggested anchor) and 2–4 authoritative external sources (primary sources, official docs, studies).
11. **E-E-A-T requirements.** Named author with relevant credentials, first-hand evidence (photos, tests, screenshots), last-updated date, sources cited, review by an expert for YMYL topics.
12. **On-page specs.** URL slug (short, keyword, no dates), image needs with alt-text guidance, schema type (Article, Product, etc.), CTA placement.

## Output format
\`\`\`
# Brief: {primary keyword}
Goal · Audience · Intent · Format · Angle (1 sentence)
Primary keyword / secondary keywords
Title options (3) · H1 · Meta description · Slug
Word count range · Reading level
Outline (H2/H3 with notes, evidence, length)
Must-cover subtopics (consensus) · Information-gain section (gaps)
Questions to answer · Entities to mention
Internal links (url + anchor) · External sources
E-E-A-T requirements · Visuals · Schema · CTA
Do not: (list)
\`\`\`

## Quality checklist
- Format matches the SERP; angle differs from it.
- At least 2 information-gain items that competitors do not have.
- Every H2 has a stated purpose and evidence requirement.
- No keyword stuffing instructions, no density percentages.
- Cannibalization check done against existing site pages.

## Pitfalls to avoid
- Copying competitor outlines verbatim — produces a page with zero information gain.
- Briefing a 3,000-word guide for a query where the top results are 800-word answers.
- Forgetting the conversion goal: every commercial brief needs a CTA plan.
- Asking the writer to "add expertise" without specifying the expert, the data or the example.
`,
  },
  {
    slug: "schema-jsonld-generator",
    title: "Schema.org JSON-LD Generator",
    category: "seo",
    tagline: "Valid, Google-eligible JSON-LD for any page type, with entity linking and validation built in.",
    description:
      "Generates correct Schema.org structured data in JSON-LD for Organization, LocalBusiness, Product, Offer, Article, BreadcrumbList, Event, Recipe, SoftwareApplication, VideoObject, Person and more, connected with @id into a single entity graph. Use when the user asks for schema markup, structured data, rich results, JSON-LD, or to fix Search Console structured data errors.",
    tools: ["Google Rich Results Test", "Schema Markup Validator", "Google Search Console"],
    tags: ["seo", "schema", "json-ld", "structured data", "rich results"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Copy-paste JSON-LD block per page template",
      "Sitewide entity graph (Organization, WebSite, Person) linked with @id",
      "Required vs recommended property checklist for each type",
      "Fix list for existing Search Console structured data errors",
    ],
    examplePrompts: [
      "Generate Product schema with offers and reviews for my Shopify product page",
      "Create LocalBusiness JSON-LD for my dental clinic with opening hours",
      "Search Console says 'Missing field priceValidUntil' — fix my schema",
    ],
    publishedAt: "2026-02-17",
    body: `# Schema.org JSON-LD Generator

Write structured data that is valid, truthful, eligible for the rich results that still exist, and connected into one coherent entity graph. Structured data must describe content that is visible on the page; markup for invisible or false content violates Google's guidelines and can trigger a manual action.

## When to use
- New template needs markup, or Search Console reports structured data errors.
- The user wants rich results (product snippets, review stars, breadcrumbs, events, recipes, videos).
- Entity optimization for search engines and AI systems (Organization, Person, sameAs).

## Inputs to gather
1. Page type and URL; the visible content (paste HTML or describe the fields).
2. Organization basics: legal name, logo URL, social profiles, contact info.
3. For products: price, currency, availability, GTIN/MPN/brand, return policy and shipping details if available, review data (only if genuine and visible).
4. CMS/framework (to advise where to inject: head, server-rendered, or via tag manager — prefer server-rendered).

## Workflow
1. **Pick types** using \`references/schema-cheatsheet.md\`. Prefer the most specific type (Dentist over LocalBusiness, NewsArticle over Article when it is news).
2. **Check current eligibility.** Google has retired or restricted several rich results (HowTo removed; FAQ rich results limited to well-known authoritative government and health sites; several other types simplified in 2025). Still add markup where it clarifies entities, but set expectations: no rich result guaranteed.
3. **Build the graph.** One \`@graph\` array per page. Give stable ids: \`https://example.com/#organization\`, \`https://example.com/#website\`, \`{pageUrl}#webpage\`, \`{pageUrl}#product\`. Reference them with \`{"@id": ...}\` instead of duplicating objects.
4. **Fill required properties first**, then recommended ones. Use exact formats:
   - Dates: ISO 8601 (\`2026-05-01\` or \`2026-05-01T09:00:00+02:00\`).
   - Prices: number as string without currency symbol, \`priceCurrency\` ISO 4217.
   - Availability: full URL enum, e.g. \`https://schema.org/InStock\`.
   - Opening hours: \`openingHoursSpecification\` with dayOfWeek and opens/closes in HH:MM.
5. **Reviews and ratings:** only first-party reviews visible on the page. Self-serving reviews of your own business on LocalBusiness/Organization are not eligible for review stars.
6. **Entity disambiguation:** add \`sameAs\` links to official profiles (Wikipedia, Wikidata, LinkedIn, Crunchbase, GitHub) only when they really represent the entity.
7. **Validate.** Instruct the user to run the Rich Results Test (Google eligibility) and the Schema Markup Validator (syntax). Then monitor the Search Console enhancement reports.
8. **Template it.** Output a version with placeholders mapped to CMS fields, so it scales to all pages of the template.

## Output format
For each page template:
1. Types chosen and why (2 lines).
2. JSON-LD block inside a script tag of type application/ld+json, pretty-printed.
3. Field mapping table: Schema property | Source field in CMS | Required/Recommended.
4. Validation steps and expected rich result (or "none — entity clarity only").

Example skeleton:
\`\`\`json
{
  "@context": "https://schema.org",
  "@graph": [
    {"@type": "Organization", "@id": "https://example.com/#organization",
     "name": "Example", "url": "https://example.com/",
     "logo": "https://example.com/logo.png",
     "sameAs": ["https://www.linkedin.com/company/example"]},
    {"@type": "WebSite", "@id": "https://example.com/#website",
     "url": "https://example.com/", "name": "Example",
     "publisher": {"@id": "https://example.com/#organization"}},
    {"@type": "BreadcrumbList", "itemListElement": [
      {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/"},
      {"@type": "ListItem", "position": 2, "name": "Shoes", "item": "https://example.com/shoes/"}]}
  ]
}
\`\`\`

## Quality checklist
- Valid JSON (no trailing commas, double quotes only).
- Every value matches visible on-page content.
- @id values are absolute URLs with fragments and are consistent sitewide.
- Required properties present for the targeted rich result.
- No deprecated expectations promised to the client.

## Pitfalls to avoid
- Marking up content hidden from users, or aggregate ratings that do not exist.
- Multiple conflicting Organization blocks across templates.
- Injecting markup only client-side via JS when it can be server-rendered.
- Using \`Product\` markup on category pages listing many products (use ItemList or nothing).
`,
    files: [
      {
        path: "references/schema-cheatsheet.md",
        content: `# Schema type cheat sheet

| Page | Main type | Key properties | Rich result (Google) |
|---|---|---|---|
| Homepage | Organization + WebSite | name, url, logo, sameAs, contactPoint | Logo / knowledge panel signals |
| Local business | LocalBusiness subtype (Restaurant, Dentist...) | address, geo, telephone, openingHoursSpecification, priceRange | Local panel signals |
| Product page | Product + Offer | name, image, offers.price, priceCurrency, availability, brand, gtin, aggregateRating, review | Product snippets, merchant listings |
| Article / blog | Article, BlogPosting, NewsArticle | headline, image, datePublished, dateModified, author (Person with url) | Article enhancements |
| Breadcrumbs | BreadcrumbList | itemListElement (position, name, item) | Breadcrumb trail |
| Event | Event | name, startDate, location, eventStatus, eventAttendanceMode, offers | Event experience |
| Recipe | Recipe | name, image, recipeIngredient, recipeInstructions, totalTime, nutrition | Recipe cards |
| Software / SaaS | SoftwareApplication | name, applicationCategory, operatingSystem, offers, aggregateRating | Software app snippet |
| Video | VideoObject | name, description, thumbnailUrl, uploadDate, duration, contentUrl or embedUrl | Video results, key moments |
| Author page | ProfilePage + Person | name, jobTitle, sameAs, worksFor, knowsAbout | Profile signals |
| Job posting | JobPosting | title, description, datePosted, hiringOrganization, jobLocation, baseSalary | Job experience |
| FAQ | FAQPage | mainEntity (Question/acceptedAnswer) | Restricted to authoritative gov/health sites |
| How-to | HowTo | step | Retired from Google rich results |

Always re-check Google's Search Gallery documentation before promising a rich result: eligibility changes.
`,
      },
    ],
  },
  {
    slug: "internal-linking-architect",
    title: "Internal Linking Architect",
    category: "seo",
    tagline: "Find orphan pages, fix click depth and push authority to the pages that make money.",
    description:
      "Analyzes a site's internal link graph from a crawl export, finds orphan pages, deep pages, weak priority pages and over-linked utility pages, then generates a concrete link insertion plan with source page, target page, anchor text and placement. Use when the user asks about internal linking, orphan pages, site architecture, hub and spoke or pillar pages, or how to boost a page without backlinks.",
    tools: ["Screaming Frog", "Sitebulb", "Python", "pandas", "Google Search Console"],
    tags: ["seo", "internal linking", "site architecture", "orphan pages", "pagerank"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Internal PageRank-style score for every URL",
      "Orphan and deep page lists with fixes",
      "Link insertion plan (source, target, anchor, placement) as CSV",
      "Hub-and-spoke architecture proposal per topic",
    ],
    examplePrompts: [
      "Here is my Screaming Frog all_inlinks export — build an internal linking plan",
      "Which pages are orphaned and how should I link to them?",
      "Boost our 'pricing' and 'integrations' pages with internal links only",
    ],
    publishedAt: "2026-03-04",
    body: `# Internal Linking Architect

Internal links are the one ranking lever fully under the site owner's control. Your goal: make every important page reachable in few clicks, concentrate internal authority on pages that drive revenue, and use descriptive anchors that tell search engines what the target is about.

## When to use
- Priority pages rank on page 2 and the site has limited link-building budget.
- New content is not getting indexed or discovered.
- After a redesign that changed navigation, or for a content hub/pillar project.

## Inputs to gather
1. Link edge list: Screaming Frog "Bulk Export > Links > All Inlinks" (columns Source, Destination, Anchor, Link Position / Type) or any CSV of source,target,anchor.
2. List of priority URLs (money pages) and their target keywords.
3. GSC performance per page (clicks, impressions, average position) — used to find "striking distance" pages (positions 4–20).
4. The sitemap, to detect orphans not found by the crawl.

## Workflow
1. **Build the graph** with \`scripts/link_graph.py\`. Keep only followed links between indexable 200-status HTML pages. Record link position (navigation, footer, content) — contextual body links carry the most topical signal.
2. **Compute metrics per URL:** inlinks (unique sources), contextual inlinks, click depth from the homepage, internal PageRank (damping 0.85).
3. **Diagnose:**
   - Orphans: in sitemap or GSC but 0 inlinks in crawl → link from the most relevant hub immediately.
   - Deep pages: priority page at depth 4+ → bring to depth 3 or less via hub pages, breadcrumbs or category modules.
   - Authority mismatch: priority pages whose PageRank rank is in the bottom half while utility pages (login, legal, tag archives) are in the top 10% → nofollow is NOT the fix; reduce sitewide links to utility pages or move them to a secondary menu.
   - Striking-distance pages (avg position 4–20 with 500+ impressions) → top candidates for new contextual links.
4. **Find source pages** for each target: pages that are topically related (share the target keyword or its entities in title/H1/body) and have high internal PageRank. Use GSC: pages already ranking for the target's keyword are ideal sources.
5. **Write anchors.** Descriptive, varied, natural: mix exact match (max ~1 in 4 for a given target), partial match, and entity/brand anchors. Never "click here". Anchors must read naturally in the sentence.
6. **Placement rules:** link in the first half of main content when relevant; max one link to the same target per source page; keep body links per page reasonable for readability (rule of thumb: no more than one link per ~100 words).
7. **Architecture.** For each topic: one hub (pillar) linking to all spokes; each spoke links back to the hub and to 2–4 sibling spokes. Breadcrumbs on all templates.
8. **Measure.** Re-crawl after implementation; track priority-page positions in GSC 4–8 weeks later.

## Output format
1. Diagnostic summary: counts of orphans, deep pages, authority mismatches.
2. \`link_plan.csv\`: source_url, target_url, anchor_text, placement_hint (sentence or section), reason, priority.
3. Architecture diagram as nested list (hub → spokes).
4. Navigation recommendations (menu, footer, related-content modules).

## Quality checklist
- Every priority page receives at least 3 new contextual links from relevant pages.
- No source page receives more than 5 new links in one batch (keep edits reviewable).
- Anchors varied; no identical exact-match anchor used more than a few times per target.
- Orphans resolved or intentionally removed (noindex/410) with reason.

## Pitfalls to avoid
- PageRank sculpting with nofollow — it does not redistribute authority.
- Sitewide footer links stuffed with exact-match anchors.
- Linking from irrelevant pages just because they have authority.
- Forgetting faceted/paginated pages that eat crawl and link equity.

## Example
Target: /integrations/salesforce (avg position 9.4, 3,100 impressions/month, 2 contextual inlinks, depth 4).
- Sources found: /blog/crm-data-sync-guide (ranks for "salesforce sync"), /features/two-way-sync (top 5% internal PageRank), /customers/acme-case-study (mentions Salesforce 6 times).
- Plan row: source=/blog/crm-data-sync-guide · target=/integrations/salesforce · anchor="two-way Salesforce sync" · placement="H2 'Syncing CRM data', after the first paragraph" · reason=striking distance + topical match · priority=high.
- Structural fix: add an "Integrations" hub linked from the main nav so all 40 integration pages drop from depth 4 to depth 2.
`,
    files: [
      {
        path: "scripts/link_graph.py",
        content: `#!/usr/bin/env python3
"""Internal link graph metrics from a crawl edge list.

Input CSV columns (case-insensitive): Source, Destination (optional: Anchor, Follow).
Usage:
  pip install pandas networkx
  python link_graph.py all_inlinks.csv --home https://example.com/ \\
      --sitemap-urls sitemap_urls.txt --priority priority.txt --out link_metrics.csv
"""
import argparse

import networkx as nx
import pandas as pd


def load_lines(path):
    if not path:
        return []
    with open(path, encoding="utf-8") as fh:
        return [line.strip() for line in fh if line.strip()]


def pagerank(graph, alpha=0.85, iterations=100, tol=1e-9):
    """Power-iteration PageRank (no scipy needed). Dangling nodes spread rank evenly."""
    nodes = list(graph.nodes)
    n = len(nodes)
    if n == 0:
        return {}
    rank = {node: 1.0 / n for node in nodes}
    for _ in range(iterations):
        dangling = sum(rank[node] for node in nodes if graph.out_degree(node) == 0)
        new_rank = {node: (1 - alpha) / n + alpha * dangling / n for node in nodes}
        for node in nodes:
            out = graph.out_degree(node)
            if out:
                share = alpha * rank[node] / out
                for target in graph.successors(node):
                    new_rank[target] += share
        delta = sum(abs(new_rank[node] - rank[node]) for node in nodes)
        rank = new_rank
        if delta < tol:
            break
    return rank


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("edges")
    ap.add_argument("--home", required=True)
    ap.add_argument("--sitemap-urls")
    ap.add_argument("--priority")
    ap.add_argument("--out", default="link_metrics.csv")
    args = ap.parse_args()

    df = pd.read_csv(args.edges)
    df.columns = [c.strip().lower() for c in df.columns]
    if "follow" in df.columns:
        df = df[df["follow"].astype(str).str.lower().isin(["true", "1", "yes"])]
    df = df[df["source"] != df["destination"]]

    graph = nx.DiGraph()
    graph.add_edges_from(df[["source", "destination"]].drop_duplicates().itertuples(index=False, name=None))

    sitemap = load_lines(args.sitemap_urls)
    graph.add_nodes_from(sitemap)
    priority = set(load_lines(args.priority))

    scores = pagerank(graph, alpha=0.85)
    depth = nx.single_source_shortest_path_length(graph, args.home) if args.home in graph else {}

    rows = []
    for node in graph.nodes:
        rows.append({
            "url": node,
            "inlinks": graph.in_degree(node),
            "outlinks": graph.out_degree(node),
            "depth": depth.get(node, None),
            "pagerank": scores.get(node, 0.0),
            "priority": node in priority,
        })
    out = pd.DataFrame(rows)
    out["pr_percentile"] = out["pagerank"].rank(pct=True).round(3)
    out["orphan"] = (out["inlinks"] == 0) & (out["url"] != args.home)
    out["too_deep"] = out["depth"].fillna(99) > 3
    out = out.sort_values("pagerank", ascending=False)
    out.to_csv(args.out, index=False)

    print(f"Nodes: {len(out)} | orphans: {int(out['orphan'].sum())} | depth over 3 or unreachable: {int(out['too_deep'].sum())}")
    weak = out[out["priority"] & (out["pr_percentile"] < 0.5)]
    if len(weak):
        print("Priority pages in bottom half of internal PageRank:")
        for url in weak["url"].head(20):
            print("  -", url)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "programmatic-seo-page-factory",
    title: "Programmatic SEO Page Factory",
    category: "seo",
    tagline: "Design data-driven page templates that scale to thousands of URLs without becoming thin content.",
    description:
      "Plans and builds programmatic SEO: finds scalable keyword patterns (X in Y, X vs Y, X for Y, X alternatives), designs the dataset, the page template with unique value per page, quality gates against thin and duplicate content, and a phased indexation rollout. Use when the user asks about programmatic SEO, pSEO, generating pages at scale, location pages, comparison pages, integration pages or template-based landing pages.",
    tools: ["Next.js", "Airtable", "Google Sheets", "Python", "Google Search Console"],
    tags: ["seo", "programmatic seo", "pseo", "templates", "scale"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api", "agent-sdk"],
    outcomes: [
      "Validated keyword pattern list with head terms and modifiers",
      "Dataset schema (columns, sources, freshness)",
      "Page template spec with unique-value blocks",
      "Quality gate script that flags thin or near-duplicate pages before publishing",
      "Phased rollout and indexation plan",
    ],
    examplePrompts: [
      "Plan a programmatic SEO strategy for our integrations directory",
      "We want 2,000 '[tool] alternatives' pages — how do we avoid thin content?",
      "Check these generated pages for duplication before we publish",
    ],
    publishedAt: "2026-03-26",
    body: `# Programmatic SEO Page Factory

Programmatic SEO works when every generated page answers a real query better than anything else because the dataset behind it is unique. It fails — and can drag down the whole domain under Google's scaled content abuse policy — when pages are templates with swapped keywords. Design for value first, scale second.

## When to use
- A keyword space with a repeatable pattern and thousands of long-tail variants.
- The company owns or can build a dataset (product data, prices, integrations, locations, reviews, usage stats).

## Inputs to gather
1. Business model and what proprietary data exists (database tables, APIs, user-generated content).
2. Candidate patterns and seed keywords; keyword tool access (volume per variant).
3. Tech stack for rendering (Next.js, Webflow CMS, WordPress) and who maintains the data.
4. Domain strength (new domain = start smaller).

## Workflow
1. **Find patterns.** Common winners: "[tool] integrations", "[A] vs [B]", "[product] alternatives", "[service] in [city]", "[template] for [use case]", "[currency] to [currency]", "[stat] by [country]". For each: head term, modifier list, total variants, and sample volumes for 20 random variants (not only the top ones).
2. **Validate the SERP.** For 10 sample variants check who ranks: if aggregators with rich data dominate and you have no better data, drop the pattern. If small sites and thin pages rank, it is an opportunity.
3. **Design the dataset.** One row = one page. Columns: slug, primary keyword, H1 variables, and at least 5 unique data fields per page (numbers, lists, comparisons, reviews, images). Record source and refresh frequency of each field.
4. **Unique value test.** Remove the variable words from a page: what remains specific to this page? At least ~40% of the main content must be driven by row-specific data or genuinely unique text. Otherwise do not publish that row.
5. **Template spec.**
   - Answer-first block computed from data (e.g., "Zapier connects with 12 tools in this category; the most used is X").
   - Data blocks: tables, charts, pros/cons, pricing, FAQs built from real data.
   - Conditional sections that appear only when data exists (no empty headings).
   - Internal links: to parent hub, to 3–6 sibling pages chosen by similarity, to money pages.
   - Unique title and meta generated from data, not only the keyword.
6. **Quality gates** with \`scripts/pseo_quality_gate.py\` before publishing: minimum unique words, near-duplicate similarity threshold (Jaccard on 5-word shingles above 0.8 = duplicate), required fields filled. Failing rows get noindex or are not generated.
7. **Rollout.** Publish 50–200 best rows first, submit a dedicated sitemap, wait 2–4 weeks, measure indexation rate and impressions. Scale in batches only if indexed rate stays above ~70% and pages earn impressions. If Google indexes under 30%, fix value before adding pages.
8. **Maintenance.** Refresh data on schedule, show "last updated", prune rows with zero impressions after 6 months (merge or noindex).

## Output format
1. Pattern table: Pattern | Variants | Sample volume range | SERP difficulty | Data available | Go/No-go.
2. Dataset schema table.
3. Template wireframe (sections in order, which field feeds each).
4. Quality gate thresholds and results.
5. Rollout calendar with success criteria per batch.

## Quality checklist
- Each page passes the unique value test and quality gates.
- No empty or "N/A" sections rendered.
- Sitemaps segmented per pattern to monitor indexation separately.
- Internal linking does not create orphans; every page reachable from a hub.

## Pitfalls to avoid
- Generating city pages for a service you do not offer locally (doorway pages).
- AI-spinning the same paragraph 5,000 times.
- Publishing 50,000 pages on day one on a young domain.
- Canonicalizing all variants to one page (then why create them?).

## Example
Pattern "[tool] alternatives" for a project-management SaaS:
- Dataset row: tool=Trello · pricing_tiers · 5 strongest alternatives with feature match % · migration difficulty score · real user complaints summarized from public reviews · last_checked date.
- Unique value test: removing "Trello" still leaves a pricing table, a feature-match matrix and migration notes specific to Trello users — pass.
- Row for a niche tool with no pricing, no reviews and 1 alternative — fail, not generated.
- Batch 1: 80 tools with the most search demand; success criteria: over 70% indexed and impressions on at least half of the pages within 4 weeks.
`,
    files: [
      {
        path: "scripts/pseo_quality_gate.py",
        content: `#!/usr/bin/env python3
"""Quality gate for programmatic pages.

Input: a CSV with columns slug, text  (text = rendered main content of each page)
Flags pages that are too short or near-duplicates of another page.

Usage:
  pip install pandas
  python pseo_quality_gate.py pages.csv --min-words 300 --dup-threshold 0.8 --out gate.csv
"""
import argparse
import re
from itertools import combinations

import pandas as pd

WORD_RE = re.compile(r"[a-z0-9']+")


def shingles(text: str, k: int = 5) -> set:
    words = WORD_RE.findall(text.lower())
    return {" ".join(words[i:i + k]) for i in range(max(len(words) - k + 1, 0))}


def jaccard(a: set, b: set) -> float:
    if not a or not b:
        return 0.0
    return len(a & b) / len(a | b)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("pages")
    ap.add_argument("--min-words", type=int, default=300)
    ap.add_argument("--dup-threshold", type=float, default=0.8)
    ap.add_argument("--out", default="gate.csv")
    args = ap.parse_args()

    df = pd.read_csv(args.pages)
    df["text"] = df["text"].fillna("").astype(str)
    df["words"] = df["text"].map(lambda t: len(WORD_RE.findall(t.lower())))
    sh = {row.slug: shingles(row.text) for row in df.itertuples()}

    max_sim = {slug: 0.0 for slug in sh}
    most_similar = {slug: "" for slug in sh}
    if len(sh) > 3000:
        print("Warning: pairwise comparison is O(n^2); sample or use MinHash for very large sets.")
    for a, b in combinations(sh.keys(), 2):
        s = jaccard(sh[a], sh[b])
        if s > max_sim[a]:
            max_sim[a], most_similar[a] = s, b
        if s > max_sim[b]:
            max_sim[b], most_similar[b] = s, a

    df["max_similarity"] = df["slug"].map(max_sim).round(3)
    df["most_similar_to"] = df["slug"].map(most_similar)
    df["too_thin"] = df["words"] < args.min_words
    df["near_duplicate"] = df["max_similarity"] >= args.dup_threshold
    df["pass"] = ~(df["too_thin"] | df["near_duplicate"])
    df.drop(columns=["text"]).to_csv(args.out, index=False)

    print(f"{int(df['pass'].sum())}/{len(df)} pages pass | thin: {int(df['too_thin'].sum())} | near-duplicates: {int(df['near_duplicate'].sum())}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "local-seo-gbp-optimizer",
    title: "Local SEO & Google Business Profile Optimizer",
    category: "seo",
    tagline: "Win the map pack: GBP optimization, citations, reviews and location pages done right.",
    description:
      "Optimizes local search visibility for single and multi-location businesses: Google Business Profile categories, services, attributes, photos and posts, NAP consistency and citations, review generation and reply templates, location landing pages and LocalBusiness schema. Use when the user asks about local SEO, Google Maps ranking, map pack, Google Business Profile, citations, reviews strategy or 'near me' searches.",
    tools: ["Google Business Profile", "BrightLocal", "Whitespark", "Google Search Console"],
    tags: ["seo", "local seo", "google business profile", "reviews", "citations", "maps"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "GBP optimization checklist with exact category and service recommendations",
      "Review generation system with request and reply templates",
      "Citation audit and fix list",
      "Location page template that avoids doorway pages",
    ],
    examplePrompts: [
      "My plumbing business doesn't show in the Google Maps top 3 — help",
      "Optimize the Google Business Profile for our 12 clinic locations",
      "Write review reply templates for positive and negative reviews",
    ],
    publishedAt: "2026-04-14",
    body: `# Local SEO & Google Business Profile Optimizer

Local rankings depend on three families of factors Google publicly names: relevance (does the profile match the query), distance (proximity of the searcher), and prominence (reviews, links, overall reputation). You cannot change distance — so maximize relevance and prominence, and never fake proximity.

## When to use
- A business with a physical location or service area wants more calls, direction requests and map visibility.
- Multi-location brands needing scalable local pages and profiles.

## Inputs to gather
1. Business name (exact legal/real-world name), address or service area, phone, website, hours.
2. Services/products with the ones that make the most money.
3. Current GBP state: primary and secondary categories, review count and average rating, photos, posts.
4. Top 3 competitors appearing in the map pack for the main queries.
5. Number of locations; whether each has its own staffed address.

## Workflow
1. **Eligibility and guidelines.** Confirm the business is eligible (in-person contact with customers during stated hours). Name must match real-world signage — adding keywords to the name violates guidelines and risks suspension.
2. **Categories.** The primary category is the strongest relevance signal. Choose the most specific one matching the core money service (check what top competitors use). Add secondary categories only for services actually offered.
3. **Profile completeness.** Services with descriptions, products (if relevant), attributes, accurate hours including special hours, appointment URL, business description (up to 750 characters; first ~250 matter most) written for customers, not keyword lists.
4. **Photos.** Real photos: exterior (helps customers find you), interior, team, work results. Upload regularly. No stock images.
5. **Reviews system.**
   - Ask every satisfied customer at the moment of delivered value, via SMS/email with the direct review link.
   - Never gate reviews (asking only happy customers to review) or offer incentives — both violate Google policy.
   - Reply to every review within 48 hours using \`templates/review-replies.md\`. Mention the service naturally; never disclose private customer details (especially health, legal, financial).
6. **NAP and citations.** Identical name, address and phone on website, GBP, and major directories relevant to the country and industry (e.g., Apple Business Connect, Bing Places, Yelp, industry directories). Fix inconsistent or duplicate listings first; volume of low-quality citations adds little.
7. **Website alignment.** GBP links to the matching location page (not the homepage for multi-location). Location page includes NAP, embedded map, unique local content (team, photos, local projects, testimonials from that area), LocalBusiness schema with the matching subtype.
8. **Service-area pages.** Create a page for a city only if you genuinely serve it and can add unique content (local projects, specifics). Otherwise it is a doorway page.
9. **Local links and prominence.** Local sponsorships, chambers of commerce, local press, supplier/partner pages.
10. **Track.** Use a geo-grid rank tracker (e.g., BrightLocal, Local Falcon) for main queries; track GBP calls, direction requests and website clicks monthly.

## Output format
1. Gap table vs top 3 competitors: category, reviews, rating, photos, posts, website signals.
2. Prioritized action list (this week / this month / ongoing).
3. Optimized GBP description draft and services list.
4. Review request message (SMS + email) and reply templates.
5. Location page outline.

## Quality checklist
- No keyword stuffing in the business name.
- Primary category justified with competitor evidence.
- Review process complies with Google policy (no gating, no incentives).
- NAP identical everywhere (same abbreviations, same phone format).

## Pitfalls to avoid
- Virtual offices or PO boxes as addresses (suspension risk).
- Creating multiple profiles for the same location.
- Buying reviews or having staff review the business.
- Ignoring negative reviews — reply calmly, take it offline, show the fix.
`,
    files: [
      {
        path: "templates/review-replies.md",
        content: `# Review request & reply templates

## Review request (SMS, sent same day as service)
Hi {first_name}, thanks for choosing {business}! If {technician/team member} did a great job today, a quick Google review helps a lot: {review_link}. Thank you!

## Review request (email)
Subject: How did we do, {first_name}?
Thanks again for trusting {business} with {service}. Could you take 30 seconds to share your experience? {review_link}
If anything was not perfect, reply to this email — {owner_name} reads every message.

## Reply: 5 stars
Thank you {first_name}! We're glad the {service} went smoothly. {Team member} will be happy to hear it. See you next time!

## Reply: 4 stars with minor issue
Thanks for the feedback, {first_name}. Glad you were happy with the {service}. You're right about {issue}; we've {concrete change}. We appreciate you helping us improve.

## Reply: 1–2 stars
{first_name}, we're sorry your experience didn't meet expectations. This isn't the standard we hold ourselves to. Please contact {owner_name} directly at {phone/email} so we can make it right.
(Never argue publicly, never reveal private details, never mention health or legal specifics.)

## Reply: suspected fake review
We have no record of a customer by this name or this service. If we've missed something, please contact us at {phone}. (Then flag the review in Google Business Profile.)
`,
      },
    ],
  },
  {
    slug: "core-web-vitals-fixer",
    title: "Core Web Vitals Fixer",
    category: "seo",
    tagline: "Diagnose and fix LCP, INP and CLS from field data, with framework-specific code fixes.",
    description:
      "Diagnoses Core Web Vitals failures (LCP, INP, CLS) from CrUX, PageSpeed Insights, Search Console and Lighthouse data, identifies the root cause per template and produces concrete code-level fixes for Next.js, React, WordPress, Shopify and plain HTML. Use when the user asks about Core Web Vitals, page speed, LCP, INP, CLS, PageSpeed score, or a failing CWV report in Search Console.",
    tools: ["PageSpeed Insights", "Chrome DevTools", "Lighthouse", "CrUX", "web-vitals"],
    tags: ["seo", "core web vitals", "performance", "lcp", "inp", "cls"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Per-template CWV diagnosis separating field vs lab data",
      "Root cause per metric (LCP sub-parts, long tasks, layout shift sources)",
      "Code-level fixes with before/after snippets",
      "RUM monitoring snippet using the web-vitals library",
    ],
    examplePrompts: [
      "Search Console says 1,200 URLs have poor LCP on mobile — fix it",
      "Our INP is 450 ms on product pages, what's causing it?",
      "Improve CLS on our Next.js blog",
    ],
    publishedAt: "2026-05-06",
    body: `# Core Web Vitals Fixer

Fix what real users experience. Google evaluates Core Web Vitals from field data (Chrome UX Report) at the 75th percentile, per URL or URL group. A 100 Lighthouse score with failing field data is still failing; a 60 lab score with passing field data is fine.

Thresholds (75th percentile):
| Metric | Good | Needs improvement | Poor |
|---|---|---|---|
| LCP | 2.5 s or less | up to 4.0 s | over 4.0 s |
| INP | 200 ms or less | up to 500 ms | over 500 ms |
| CLS | 0.1 or less | up to 0.25 | over 0.25 |

INP replaced FID as a Core Web Vital in March 2024.

## When to use
- Search Console CWV report shows Poor/Needs improvement URL groups.
- PageSpeed Insights field data fails, or a site feels slow.

## Inputs to gather
1. Failing URL groups from Search Console (mobile vs desktop) and an example URL per group.
2. PageSpeed Insights results for example URLs (field + lab sections), or a Lighthouse JSON / DevTools performance trace.
3. Stack: framework, hosting/CDN, CMS, third-party scripts (tag manager, chat, A/B testing, ads).

## Workflow
1. **Separate field from lab.** Start with field data per template. Use lab only to reproduce and debug.
2. **LCP — break into sub-parts** (visible in PageSpeed Insights / DevTools): Time to First Byte, resource load delay, resource load duration, element render delay.
   - TTFB high (over ~800 ms): caching (CDN, full-page cache, ISR/static generation), slow server queries, redirects before the document.
   - Load delay high: LCP image discovered late (CSS background, lazy-loaded, injected by JS). Fix: real img element in HTML, remove loading="lazy" on the LCP image, add fetchpriority="high", preload only if not discoverable.
   - Load duration high: image too heavy. Fix: modern formats (AVIF/WebP), responsive srcset/sizes, right dimensions, CDN image resizing.
   - Render delay high: render-blocking CSS/JS, web fonts hiding text, client-side rendering. Fix: inline critical CSS, defer non-critical JS, font-display swap or optional, SSR/SSG.
3. **INP — find slow interactions.** Each interaction = input delay + processing time + presentation delay.
   - Input delay: main thread busy with long tasks (over 50 ms) from third parties or hydration → defer/remove scripts, break up long tasks, yield to the main thread (scheduler.yield where supported, or setTimeout fallback).
   - Processing: heavy event handlers → do the minimum visual update first, defer the rest; avoid layout thrashing; debounce input handlers.
   - Presentation: huge DOM (over ~1,400 nodes is a warning sign in Lighthouse), expensive re-renders → virtualize long lists, use content-visibility, memoize React components, use React transitions (useTransition) for non-urgent updates.
4. **CLS — identify shifting elements** (DevTools Performance panel → Layout shifts, or web-vitals attribution build).
   - Images/iframes/ads without dimensions → width/height attributes or aspect-ratio CSS; reserve ad slot space.
   - Late-injected banners (cookie, promo) → overlay instead of pushing content, or reserve space.
   - Web fonts swapping with different metrics → size-adjust / font metric overrides, or preloading key fonts.
   - Animations of top/left/height → use transform.
5. **Framework specifics.**
   - Next.js: next/image with priority on the LCP image, next/font for self-hosted fonts, next/script strategy "lazyOnload" or "afterInteractive" for third parties, prefer Server Components to cut client JS.
   - WordPress: page caching plugin + CDN, disable unused plugin assets, avoid page builders' bloated DOM on key templates.
   - Shopify: audit apps injecting scripts, theme image sizes, avoid sliders as LCP element.
6. **Monitor with RUM.** Add \`references/rum-snippet.js\` (web-vitals library) to send metrics with attribution to analytics. Field data in CrUX is a 28-day rolling window: expect improvements to show gradually.

## Output format
1. Status table: Template | Device | LCP | INP | CLS (p75 field) | Main bottleneck.
2. For each failing metric: root cause evidence → fix (with code snippet) → expected effect → owner.
3. Third-party script inventory with keep/defer/remove decisions.
4. Validation plan (lab check now, field check after 28 days; "Validate fix" in Search Console).

## Quality checklist
- Field and lab numbers never mixed up.
- Every fix tied to a measured sub-part, not a generic best practice.
- LCP element explicitly identified per template.
- No recommendation to lazy-load above-the-fold images.

## Pitfalls to avoid
- Preloading everything (preload competes for bandwidth).
- Chasing Lighthouse score on desktop while mobile field data fails.
- Removing analytics without telling the marketing team — propose deferral first.
`,
    files: [
      {
        path: "references/rum-snippet.js",
        content: `// Real-user Core Web Vitals monitoring with attribution.
// npm install web-vitals
import { onLCP, onINP, onCLS } from "web-vitals/attribution";

function send(metric) {
  const body = JSON.stringify({
    name: metric.name,
    value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
    rating: metric.rating,
    id: metric.id,
    page: location.pathname,
    // Attribution tells you WHY: LCP element and sub-parts, INP target and phases, CLS largest shift source.
    attribution: metric.attribution,
  });
  // Replace /rum with your collector endpoint (or send to GA4 via gtag event).
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/rum", body);
  } else {
    fetch("/rum", { body, method: "POST", keepalive: true });
  }
}

onLCP(send);
onINP(send);
onCLS(send);
`,
      },
    ],
  },
  {
    slug: "backlink-outreach-campaigns",
    title: "Backlink Outreach Campaign Builder",
    category: "seo",
    tagline: "White-hat link building: linkable assets, prospect qualification and outreach that gets replies.",
    description:
      "Plans and runs white-hat link building campaigns: linkable asset ideas, prospect lists and qualification criteria, broken link and unlinked mention tactics, digital PR angles, personalized outreach emails and follow-ups, and tracking. Use when the user asks about link building, backlinks, outreach emails, guest posting, digital PR, broken link building, or improving domain authority.",
    tools: ["Ahrefs", "Semrush", "Hunter.io", "Pitchbox", "BuzzStream"],
    tags: ["seo", "link building", "backlinks", "outreach", "digital pr"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Campaign plan with tactic, target pages and link targets",
      "Prospect qualification scorecard",
      "Personalized outreach email + 2 follow-ups per tactic",
      "Tracking sheet structure and KPIs",
    ],
    examplePrompts: [
      "Build a link building campaign for our free invoice template page",
      "Write outreach emails for broken link building in the fitness niche",
      "Find digital PR angles from our customer data",
    ],
    publishedAt: "2026-06-02",
    body: `# Backlink Outreach Campaign Builder

Earn links editors want to give. Links from relevant, real sites with real audiences move rankings; links bought from link farms or private blog networks violate Google's spam policies and are at best ignored. Every campaign starts from an asset worth linking to and a reason the recipient benefits.

## When to use
- Pages that match intent and have good content but lack authority vs competitors.
- New sites needing a baseline of relevant links.
- Launches, data releases or tools that deserve coverage.

## Inputs to gather
1. Site, niche, target pages (and their competitors' referring domains if available from Ahrefs/Semrush).
2. Existing assets: tools, templates, original data, studies, notable founders/experts, customer stories.
3. Capacity: who sends emails, from which domain/mailbox, weekly volume.
4. Constraints: no paid links policy, regulated industry, languages.

## Workflow
1. **Gap analysis.** Compare referring domains of the top 3 competitors for the target page; domains linking to 2+ competitors but not to you are warm prospects.
2. **Pick tactics** by asset:
   - Original data / survey → digital PR to journalists and newsletters.
   - Free tool or template → resource pages and "best tools" roundups.
   - Comprehensive guide → broken link building (find dead resources on the topic, offer yours as replacement).
   - Brand mentions without link → unlinked mention reclamation (highest reply rate).
   - Expertise → expert quotes for journalist requests and podcasts.
3. **Qualify prospects** with the scorecard: topical relevance (0–3), real organic traffic trend (0–2), editorial standards / no "write for us — sponsored" farm signals (0–2), page-level fit (0–3). Contact only prospects scoring 6+/10.
4. **Find the right person** (author of the page, editor, journalist on the beat) — never "info@" when a named author exists.
5. **Write the email** using \`templates/outreach-sequences.md\`:
   - Subject specific to their page (not "Collaboration opportunity").
   - First line proves you read their content.
   - Value for them in one sentence (fix a broken link, add fresh data, better resource for their readers).
   - One clear ask; no attachments; under 120 words.
6. **Follow-up** twice max: +4 days and +8 days, each adding new value (a stat, a screenshot), then stop.
7. **Track** in a sheet: prospect, URL, score, tactic, contact, sent date, follow-ups, status, link URL, anchor, link type (follow/nofollow/sponsored). KPIs: reply rate, link rate, links per asset, relevant referring domains gained.
8. **Compliance.** Use a real sender identity, honor opt-outs, respect email laws (e.g., GDPR/ePrivacy in the EU, CAN-SPAM in the US). Paid placements must be marked rel="sponsored".

## Output format
1. Campaign brief: target page, asset, tactic, angle, goal (# links), timeline.
2. Prospect criteria + scorecard.
3. Email sequence (initial + 2 follow-ups) with personalization fields.
4. Tracking sheet columns and weekly reporting format.

## Quality checklist
- Each email has at least one personalized element that could not be sent to anyone else.
- The ask benefits the recipient.
- Prospects are relevant to the target page's topic.
- No promises of payment for followed links.

## Pitfalls to avoid
- Mass templated emails to scraped lists (burns the domain's sender reputation).
- Chasing Domain Rating alone — irrelevant high-DR links add little.
- Exact-match anchor requests in every email.
- Guest posts on sites that publish anything for money.

## Example
Asset: free "Invoice Template Generator" (no signup).
- Tactic 1, resource pages: search operators like intitle:resources "freelancers" invoice; qualify (score 6+), pitch the author with the resource-page email.
- Tactic 2, broken links: find dead invoice-template tools linked from freelancing guides with Ahrefs' broken backlinks report on a defunct competitor; offer the replacement.
- Tactic 3, unlinked mentions: set an alert for the brand name; reclaim within a week of publication.
- Goal: 15 relevant referring domains in 8 weeks; weekly report = sent / replies / links / reply rate by tactic.
`,
    files: [
      {
        path: "templates/outreach-sequences.md",
        content: `# Outreach sequences

## Broken link building
Subject: Broken link on your {topic} page
Hi {first_name},
I was reading your "{their_article_title}" — the section on {specific_section} was genuinely useful.
One link there ({broken_url}) now returns a 404. If you're looking for a replacement, we published {asset_title}, which covers {what it covers in one line}: {our_url}
Either way, thought you'd want to know about the dead link.
{signature}

Follow-up 1 (+4 days): Quick bump — happy to send other replacement options if ours isn't a fit.
Follow-up 2 (+8 days): Last note from me. The broken link is still live in "{their_article_title}". Thanks for the great resource!

## Unlinked mention
Subject: Thanks for mentioning {brand}
Hi {first_name}, thanks for including {brand} in "{article}". Would you consider linking the mention to {url} so readers can find us? Happy to provide an updated screenshot or quote if useful.

## Data / digital PR pitch
Subject: New data: {headline finding}
Hi {first_name}, you covered {related story} last month. We analysed {dataset, n=...} and found {finding 1} and {finding 2}.
Full methodology and charts (free to use with credit): {url}
Happy to provide a comment from {expert, title}.

## Resource page
Subject: Suggestion for your {topic} resources
Hi {first_name}, your resource list on {topic} is one I send people to. We built a free {tool/template} that {benefit} — no signup needed: {url}. Might be a fit for the "{section}" section.
`,
      },
    ],
  },
  {
    slug: "seo-site-migration-planner",
    title: "SEO Site Migration Planner",
    category: "seo",
    tagline: "Migrate domains, CMSs or URL structures without losing your organic traffic.",
    description:
      "Plans and de-risks SEO for website migrations — domain changes, CMS replatforming, HTTPS, URL restructures and site merges — with a URL inventory, automated redirect mapping, pre-launch QA, launch-day checklist and post-launch monitoring. Use when the user mentions a site migration, redesign, replatforming, changing domain, moving to a new CMS, merging websites or a traffic drop after migration.",
    tools: ["Screaming Frog", "Google Search Console", "Python", "Cloudflare", "Ahrefs"],
    tags: ["seo", "migration", "redirects", "replatforming", "technical seo"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Complete URL inventory with traffic and link value",
      "Automated 1:1 redirect map with confidence scores",
      "Pre-launch, launch-day and post-launch checklists",
      "Post-migration monitoring dashboard spec",
    ],
    examplePrompts: [
      "We're moving from WordPress to Webflow next month — make the SEO migration plan",
      "Map these 4,000 old URLs to the new URL structure",
      "Traffic fell 50% after our domain change, what did we miss?",
    ],
    publishedAt: "2026-07-15",
    body: `# SEO Site Migration Planner

Migrations are the single most common cause of large organic traffic losses. Most losses come from a handful of preventable mistakes: missing redirects, redirect chains, blocked staging settings shipped to production, lost content, and changed internal links. Your job is to make each of those impossible.

## When to use
- Domain change, HTTP→HTTPS, CMS/framework replatform, URL structure change, site merge, or a large redesign.
- Post-migration traffic loss diagnosis.

## Inputs to gather
1. Migration type, launch date, and what changes (domain, URLs, templates, content, navigation).
2. Full list of old URLs: crawl + XML sitemaps + GSC pages with impressions (last 16 months) + analytics landing pages + top linked pages from Ahrefs/Semrush. A crawl alone misses orphan pages that still get traffic.
3. New URL list (staging crawl or planned sitemap).
4. Server/CDN capabilities for redirects (nginx, Apache, Cloudflare, Vercel, Netlify, CMS plugin).

## Workflow
1. **Inventory and value.** Merge all URL sources into one sheet; dedupe; attach clicks, impressions, sessions, conversions and referring domains per URL. Tag priority: P1 (top 20% traffic or any URL with external links), P2 (some traffic), P3 (no traffic, no links).
2. **Redirect mapping.**
   - Use \`scripts/redirect_mapper.py\` to auto-match old to new URLs by slug and title similarity; review all matches below 0.85 confidence manually.
   - Rules: 1:1 to the most equivalent page; 301 (or 308) permanent; never redirect everything to the homepage (treated as soft 404); removed content with no equivalent → closest parent category or a 410 if truly gone and valueless.
   - Preserve query parameters only where they carry content.
   - No chains: update old redirects so they point directly to the final URL.
3. **Pre-launch QA on staging** (staging protected by authentication, not just robots.txt):
   - Content parity for P1 pages: titles, H1, main content, structured data, internal links.
   - Canonicals point to production URLs (not staging), hreflang updated, XML sitemaps list new URLs.
   - Rendering check if the new stack uses JS.
   - Redirect map tested: run the old URL list against staging with redirects enabled; expect 100% 301 → 200 in one hop.
4. **Launch day checklist:**
   - Remove staging noindex/robots blocks; verify robots.txt on production.
   - Deploy redirects; crawl the old URL list immediately.
   - For domain changes: verify the new property in GSC and use the Change of Address tool; keep the old domain registered and redirects live for at least a year (ideally indefinitely).
   - Submit new sitemaps; keep an old-URL sitemap temporarily to speed up discovery of redirects.
   - Update internal links to point directly at new URLs (not via redirects), plus canonical tags, paid campaigns, email templates and social profiles.
   - Ask top linking sites to update links for P1 pages.
5. **Post-launch monitoring** (daily for 2 weeks, weekly for 3 months): GSC indexing report, 404s in GSC and logs, crawl stats, rankings for P1 queries, organic sessions vs the same period benchmark. Expect fluctuations for several weeks; investigate any P1 page losing over 30% clicks.
6. **Diagnosis mode** (traffic already dropped): crawl old URLs → find 404s, chains, redirects to homepage; compare old vs new templates for lost content/internal links; check robots/noindex/canonical leftovers.

## Output format
1. Migration risk summary (what changes, risk level, rollback plan).
2. URL inventory sheet spec and redirect map CSV (old_url, new_url, status, confidence, priority).
3. Checklists: pre-launch, launch day, post-launch (owners + deadlines).
4. Monitoring KPIs and alert thresholds.

## Quality checklist
- Every P1 URL has a manually verified 1:1 redirect.
- No redirect chains or loops; no mass redirects to homepage.
- Staging protections removed on launch, but staging itself not indexable.
- Analytics and GSC tracking verified on the new site before launch.

## Pitfalls to avoid
- Launching on a Friday or right before a peak season.
- Changing URLs, content, design and domain all at once when it can be phased.
- Deleting old redirects after a few months.
- Forgetting images and PDFs that receive traffic and links.
`,
    files: [
      {
        path: "scripts/redirect_mapper.py",
        content: `#!/usr/bin/env python3
"""Suggest old -> new redirects by comparing URL slugs (and titles if provided).

Inputs (CSV):
  old.csv: url[,title]
  new.csv: url[,title]
Usage:
  python redirect_mapper.py old.csv new.csv --out redirect_map.csv
Pure standard library (csv, difflib). Review every row with confidence < 0.85.
"""
import argparse
import csv
import re
from difflib import SequenceMatcher
from urllib.parse import urlparse

TOKEN_RE = re.compile(r"[a-z0-9]+")
STOP = {"html", "htm", "php", "aspx", "index", "www"}


def tokens(url: str, title: str = "") -> str:
    path = urlparse(url).path.lower()
    words = [w for w in TOKEN_RE.findall(path + " " + title.lower()) if w not in STOP]
    return " ".join(words)


def last_slug(url: str) -> str:
    parts = [p for p in urlparse(url).path.lower().split("/") if p]
    if not parts:
        return ""
    slug = parts[-1]
    for ext in (".html", ".htm", ".php", ".aspx"):
        if slug.endswith(ext):
            slug = slug[: -len(ext)]
    return slug


def load(path):
    with open(path, newline="", encoding="utf-8") as fh:
        return [(row["url"].strip(), (row.get("title") or "").strip()) for row in csv.DictReader(fh)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("old")
    ap.add_argument("new")
    ap.add_argument("--out", default="redirect_map.csv")
    args = ap.parse_args()

    old_rows = load(args.old)
    new_rows = load(args.new)
    new_index = [(url, tokens(url, title), last_slug(url)) for url, title in new_rows]
    exact = {slug: url for url, _, slug in new_index if slug}

    out = []
    for url, title in old_rows:
        slug = last_slug(url)
        if slug and slug in exact:
            out.append((url, exact[slug], 1.0, "exact_slug"))
            continue
        old_tokens = tokens(url, title)
        best_url, best_score = "", 0.0
        for new_url, new_tokens, _ in new_index:
            score = SequenceMatcher(None, old_tokens, new_tokens).ratio()
            if score > best_score:
                best_url, best_score = new_url, score
        method = "fuzzy" if best_score >= 0.6 else "needs_manual"
        out.append((url, best_url if best_score >= 0.6 else "", round(best_score, 3), method))

    with open(args.out, "w", newline="", encoding="utf-8") as fh:
        writer = csv.writer(fh)
        writer.writerow(["old_url", "new_url", "confidence", "method", "status"])
        for old_url, new_url, score, method in out:
            writer.writerow([old_url, new_url, score, method, 301])

    manual = sum(1 for row in out if row[2] < 0.85)
    print(f"Mapped {len(out)} URLs -> {args.out} ({manual} need manual review)")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/launch-day-checklist.md",
        content: `# Launch day checklist

- [ ] Production robots.txt reviewed (no Disallow: /)
- [ ] No meta robots noindex / X-Robots-Tag noindex on indexable templates
- [ ] Redirects deployed; old URL list crawled: 100% single-hop 301 -> 200
- [ ] Canonicals point to production new URLs
- [ ] hreflang updated (if international)
- [ ] XML sitemaps updated and submitted in Search Console
- [ ] Change of Address submitted (domain change only)
- [ ] Analytics tag and conversions firing on new site
- [ ] Internal links updated to final URLs (no internal redirects)
- [ ] Structured data validated on top templates
- [ ] 404 monitoring in place (GSC + logs)
- [ ] Rollback owner and procedure confirmed
`,
      },
    ],
  },
];

export default skills;
