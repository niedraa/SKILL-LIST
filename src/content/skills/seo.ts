import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "technical-seo-audit-pro",
    trending: true,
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
      "Traffic-drop decomposition per template (impressions vs CTR effect) from two GSC exports",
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
2. Crawl export (CSV) if available. Otherwise run \`python scripts/crawl_audit.py https://example.com --max 500 --out crawl.csv\` on a sample; its \`issues\` column flags status, redirect, noindex, canonical, H1, thin-content and depth problems per URL so you can pivot by template.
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
   - Read the GSC exclusion reasons as diagnoses, not labels: "Discovered – currently not indexed" = Google knows the URL but has not crawled it (crawl demand, internal link weakness, server capacity, URL explosion); "Crawled – currently not indexed" = crawled and judged not worth indexing (thin, duplicate, low value vs other pages). The fixes are opposite: links and crawl efficiency for the first, content consolidation and quality for the second. Inspect 10 sample URLs per reason with URL Inspection before concluding.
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
11. **Traffic-drop mode.** If diagnosing a drop: overlay the drop date with deploys and confirmed Google updates (Google Search Status Dashboard), then run \`python scripts/gsc_compare.py before.csv after.csv --rules templates.txt\` on two equal-length GSC Pages exports. It splits each template's click change into an impressions effect and a CTR effect:
   - Impressions effect dominates + positions fell on one template → ranking/indexing problem on that template (check deploy diff, canonicals, noindex, rendering, internal links of that template).
   - Impressions effect dominates sitewide on an update date with no deploy → likely algorithmic; compare winners' pages, do not "fix" technical noise.
   - CTR effect dominates with stable positions → SERP change (AI Overviews, new features, rewritten titles) — not a technical bug.
   - URLs "gone from report" → deindexed, redirected or 404: crawl them immediately.
12. **Logs (when available).** Verify Googlebot by reverse DNS (the user agent alone is spoofable). Compare Googlebot hits per template with the template's URL count: a priority template crawled less than once per month per URL while parameter URLs absorb most hits is a crawl-efficiency finding with hard evidence.

## Severity defaults
Use these unless the business context says otherwise:
| Finding | Default severity |
|---|---|
| Revenue template blocked, noindexed, canonicalised away or not rendered | Critical |
| 5xx over 1% of crawled URLs; sitewide redirect loops | Critical |
| Priority template with over 20% indexation gap | High |
| Redirect chains or internal links to redirects at scale (over 5% of internal links) | Medium |
| Duplicate or missing titles on priority templates | Medium |
| Missing meta descriptions, multiple H1s, alt text | Low |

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
- Using \`site:\` result counts as an indexation metric — they are estimates; use the GSC Pages report.
- Auditing desktop only: Google indexes the mobile version, so check that mobile templates carry the same content, links and structured data.

## Example
Input: e-commerce site, 38k URLs, organic clicks down 31% since a theme update on 3 March.
- \`gsc_compare.py\` (28 days before vs after): /product/ −9,400 clicks, impressions effect −9,100, positions 4.2 → 11.8; /blog/ −600 clicks, CTR effect dominant.
- Crawl of /product/: 100% of product pages now emit \`<link rel="canonical">\` pointing to the parent category (theme default) — flag \`canonicalised_elsewhere\` on 11,240 URLs.
- Executive summary line 1: "Product pages canonicalise to categories since the 3 March theme update, so Google dropped them from results (−9,400 clicks/28 days, ~85% of the loss). Fix: self-referencing canonical in product.liquid; validate in GSC and resubmit the product sitemap. Owner: dev. Priority 25."
- Blog CTR dip logged as a SERP change (AI Overview on 14 of top 20 queries), not a technical issue.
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
canonical, H1 count, word count, internal outlinks, inlinks and depth for each URL,
plus an "issues" column (semicolon-separated flags) so the CSV can be filtered and
pivoted per template directly. Respect robots.txt and crawl politely (one request
at a time, delay configurable). Lab crawl only: it does not execute JavaScript.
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


def flag_issues(row):
    """Return issue flags for one crawled row (thresholds documented in SKILL.md)."""
    flags = []
    status = row.get("status")
    if status == "blocked_by_robots" or str(status).startswith("error"):
        return [str(status)]
    if status != 200:
        flags.append(f"status_{status}")
    if row.get("redirect_hops", 0) >= 1:
        flags.append("internal_link_to_redirect" if row["redirect_hops"] == 1 else "redirect_chain")
    if status != 200 or "title" not in row:
        return flags
    robots = (row.get("meta_robots", "") + " " + row.get("x_robots", "")).lower()
    if "noindex" in robots:
        flags.append("noindex_but_linked")
    if not row.get("title"):
        flags.append("missing_title")
    elif row.get("title_len", 0) > 60:
        flags.append("title_over_60_chars")
    if not row.get("canonical"):
        flags.append("missing_canonical")
    elif row.get("canonical_self") is False:
        flags.append("canonicalised_elsewhere")
    if row.get("h1_count") == 0:
        flags.append("missing_h1")
    elif row.get("h1_count", 0) > 1:
        flags.append("multiple_h1")
    if row.get("word_count", 0) < 250:
        flags.append("thin_under_250_words")
    if row.get("depth", 0) > 3:
        flags.append("depth_over_3")
    return flags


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
        row["canonical_self"] = (normalize(urljoin(row["url"], canon)) == row["url"]) if canon else ""
        row["issues"] = ";".join(flag_issues(row))

    fields = ["url", "status", "final_url", "redirect_hops", "depth", "title", "title_len",
              "meta_robots", "x_robots", "canonical", "canonical_self", "h1_count",
              "word_count", "internal_outlinks", "internal_inlinks", "issues"]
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
    counts = {}
    for row in rows:
        for flag in filter(None, row.get("issues", "").split(";")):
            counts[flag] = counts.get(flag, 0) + 1
    for flag, n in sorted(counts.items(), key=lambda kv: -kv[1]):
        print(f"  {n:5d}  {flag}")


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
      {
        path: "scripts/gsc_compare.py",
        content: `#!/usr/bin/env python3
"""Traffic-drop triage: compare two Search Console Performance exports per template.

Export "Pages" (or "Queries") from GSC Performance twice, one file per period, with the
same length and weekdays (e.g. 28 days before vs 28 days after the drop). Expected
columns (GSC English export): "Top pages" or "Top queries", Clicks, Impressions, CTR, Position.

Usage:
  pip install pandas
  python gsc_compare.py before.csv after.csv [--rules templates.txt] [--top 15]

templates.txt (optional): one "name<TAB>regex" per line, first match wins, e.g.
  product	/p/|/product/
  blog	/blog/
Without rules, the first path segment is used as the template.

For each template the click change is split into an impressions effect (visibility:
indexing/ranking) and a CTR effect (SERP features, titles, AI Overviews):
  delta_clicks = (impr_after - impr_before) * ctr_before + impr_after * (ctr_after - ctr_before)
"""
import argparse
import re
from urllib.parse import urlparse

import pandas as pd


def load(path):
    df = pd.read_csv(path)
    df.columns = [c.strip() for c in df.columns]
    key = next((c for c in df.columns if c.lower() in ("top pages", "page", "top queries", "query", "url")), df.columns[0])
    df = df.rename(columns={key: "key"})
    for col in ("Clicks", "Impressions", "Position"):
        if col not in df.columns:
            raise SystemExit(f"{path}: missing column {col}")
        df[col] = pd.to_numeric(df[col].astype(str).str.replace(",", ""), errors="coerce").fillna(0)
    return df[["key", "Clicks", "Impressions", "Position"]]


def load_rules(path):
    rules = []
    if path:
        with open(path, encoding="utf-8") as fh:
            for line in fh:
                if line.strip() and "\\t" in line:
                    name, rx = line.rstrip("\\n").split("\\t", 1)
                    rules.append((name, re.compile(rx)))
    return rules


def template_of(key, rules):
    for name, rx in rules:
        if rx.search(key):
            return name
    if key.startswith("http"):
        parts = [p for p in urlparse(key).path.split("/") if p]
        return "/" + parts[0] + "/" if parts else "home"
    return "(queries)"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("before")
    ap.add_argument("after")
    ap.add_argument("--rules")
    ap.add_argument("--top", type=int, default=15)
    args = ap.parse_args()

    rules = load_rules(args.rules)
    b, a = load(args.before), load(args.after)
    m = b.merge(a, on="key", how="outer", suffixes=("_b", "_a")).fillna(0)
    m["template"] = m["key"].map(lambda k: template_of(str(k), rules))
    m["delta_clicks"] = m["Clicks_a"] - m["Clicks_b"]

    g = m.groupby("template").agg(
        clicks_b=("Clicks_b", "sum"), clicks_a=("Clicks_a", "sum"),
        impr_b=("Impressions_b", "sum"), impr_a=("Impressions_a", "sum"), keys=("key", "count"))
    g["ctr_b"] = (g["clicks_b"] / g["impr_b"]).where(g["impr_b"] > 0, 0)
    g["ctr_a"] = (g["clicks_a"] / g["impr_a"]).where(g["impr_a"] > 0, 0)
    g["delta_clicks"] = g["clicks_a"] - g["clicks_b"]
    g["delta_pct"] = (100 * g["delta_clicks"] / g["clicks_b"]).where(g["clicks_b"] > 0).round(1)
    g["impr_effect"] = ((g["impr_a"] - g["impr_b"]) * g["ctr_b"]).round(0)
    g["ctr_effect"] = (g["impr_a"] * (g["ctr_a"] - g["ctr_b"])).round(0)
    g["main_driver"] = g.apply(
        lambda r: "impressions (indexing/ranking)" if abs(r["impr_effect"]) >= abs(r["ctr_effect"]) else "CTR (SERP/snippet)", axis=1)
    g = g.sort_values("delta_clicks")

    pd.set_option("display.width", 200)
    cols = ["keys", "clicks_b", "clicks_a", "delta_clicks", "delta_pct", "impr_effect", "ctr_effect", "main_driver"]
    print("== Click change by template (most lost first) ==")
    print(g[cols].to_string())
    total_b, total_a = g["clicks_b"].sum(), g["clicks_a"].sum()
    print(f"\\nTotal clicks {total_b:,.0f} -> {total_a:,.0f} ({total_a - total_b:+,.0f})")
    print(f"\\n== Top {args.top} losing pages/queries ==")
    losers = m.sort_values("delta_clicks").head(args.top)
    for r in losers.itertuples():
        pos = f"pos {r.Position_b:.1f}->{r.Position_a:.1f}" if r.Position_a else "gone from report"
        print(f"{r.delta_clicks:+8.0f}  {r.template:14s} {pos:22s} {r.key}")


if __name__ == "__main__":
    main()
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
3. **Run clustering.** Use \`python scripts/cluster_serp.py keywords.csv serps.csv --threshold 3 --site example.com --summary clusters_summary.csv\`:
   - Overlap threshold default 3 shared URLs out of 10 (strict = 4, loose = 2). Use 4 for YMYL or high-competition niches where intent splits finely; use 2 for small long-tail lists.
   - The script seeds clusters from the highest-volume keyword (the "hub") and attaches keywords whose SERP shares at least the threshold with the hub. This avoids chaining (A~B, B~C, but A not ~ C).
   - With \`--site\`, it records where your domain already ranks and flags clusters where 2+ of your URLs rank (cannibalisation candidates); the summary file gives keywords, total volume, average KD, priority and a default action per cluster.
   - **Sanity-check the threshold on a sample** before trusting it: pick 20 random pairs the script merged and 20 it split, and eyeball their SERPs. If more than ~3 of 20 merges look like different pages, raise the threshold by 1; if obvious same-intent pairs are split, lower it.
   - **Hub edge case:** a broad head term ("crm") often has a mixed SERP that overlaps weakly with everything. If the biggest cluster's hub has an average overlap of only threshold-level with its members, re-run with that keyword excluded and treat it as a pillar/hub page instead of a cluster.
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

## Decision rules for edge cases
- **Same SERP, different modifiers** ("crm for agencies" and "crm for consultants" share 6/10 URLs): one page with sections for each audience, unless the business sells to each audience separately — then separate pages with genuinely different proof.
- **Low overlap, same words** ("python list" vs "python list comprehension"): separate pages, internally linked.
- **Local SERPs** (map pack, city-specific URLs): overlap is distorted by location; cluster by service first, then by location.
- **Freshness SERPs** (news, year in titles): overlap changes week to week; re-pull SERPs before acting and avoid strict thresholds.
- **SERP features without organic depth** (video carousel, shopping grid): record the dominant feature in the summary; the asset may need to be a video or a category page, not an article.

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
- Mixing SERP pulls from different dates or devices in one run — overlap drops artificially.

## Example
Input: 2,400 keywords (Semrush, France, French), top-10 SERPs pulled the same day, \`--threshold 3 --site acme.fr\`.
- Output: 412 clusters, 96 singletons, 31 keywords without SERP data (re-pull).
- Summary row: cluster 7 · primary "logiciel facturation" · 38 keywords · 14,900 volume · avg KD 61 · own URLs acme.fr/facturation | acme.fr/blog/meilleur-logiciel-facturation · cannibalisation = True.
- Recommendation: the SERP is 8/10 software category pages (commercial). Winner = /facturation (more clicks, 42 referring domains); rewrite the blog post's angle to "how to choose" and link it to /facturation with the anchor "logiciel de facturation", or 301 it if it has no unique traffic.
- Singleton "facture auto-entrepreneur mentions obligatoires": informational, weak SERP overlap with cluster 7 — separate guide page that links to /facturation.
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
  python cluster_serp.py keywords.csv serps.csv --threshold 3 --out clusters.csv \\\\
      --summary clusters_summary.csv [--site example.com]

--site marks keywords where your own domain already ranks in the SERP file and flags
clusters where 2+ of your URLs rank (cannibalisation candidates).
Priority = cluster volume x 1 / (1 + avg KD / 25); apply intent weights afterwards.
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
    ap.add_argument("--summary", default="clusters_summary.csv")
    ap.add_argument("--site", help="your domain, e.g. example.com")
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
    site = args.site.lower().removeprefix("www.") if args.site else None
    own = {}
    if site:
        mine = serp[serp["url"].str.startswith(site + "/")]
        own = mine.groupby("keyword")["url"].apply(lambda u: "|".join(sorted(set(u)))).to_dict()
    kw["own_ranking_urls"] = kw["keyword"].map(own).fillna("")
    kw.to_csv(args.out, index=False)

    clustered = kw.dropna(subset=["cluster_id"]).copy()
    has_kd = "kd" in clustered.columns
    summary = clustered.groupby("cluster_id").agg(
        primary_keyword=("primary_keyword", "first"),
        keywords=("keyword", "count"),
        total_volume=("volume", "sum"),
        avg_kd=("kd", "mean") if has_kd else ("volume", lambda v: float("nan")),
        own_urls=("own_ranking_urls", lambda s: "|".join(sorted({u for x in s for u in x.split("|") if u}))),
    ).reset_index()
    kd = summary["avg_kd"].fillna(25)
    summary["priority"] = (summary["total_volume"] / (1 + kd / 25)).round(0)
    summary["cannibalisation"] = summary["own_urls"].map(lambda u: len([x for x in u.split("|") if x]) >= 2)
    summary["action"] = summary["own_urls"].map(lambda u: "optimise existing" if u else "create page")
    summary = summary.sort_values("priority", ascending=False)
    summary.to_csv(args.summary, index=False)

    no_serp = kw["cluster_id"].isna().sum()
    sizes = kw.dropna(subset=["cluster_id"]).groupby("cluster_id").size()
    print(f"{len(hubs)} clusters | {int((sizes == 1).sum())} singletons | {no_serp} keywords without SERP data")
    if site:
        print(f"Cannibalisation candidates (2+ own URLs in one cluster): {int(summary['cannibalisation'].sum())}")
    print(f"Wrote {args.out} and {args.summary}")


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
    tools: ["Ahrefs", "Semrush", "Google Search Console", "Surfer SEO", "Python"],
    tags: ["seo", "content brief", "content writing", "outline", "search intent"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "One-page brief with intent, angle, title options and meta description",
      "Complete H2/H3 outline with notes per section",
      "Gap list: what top-ranking pages miss that we will cover",
      "Competitor outline comparison: consensus vs rare subtopics and median length (script)",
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
3. Top-ranking URLs (paste top 5–10, or their headings) — if you can run code, extract them with \`python scripts/competitor_outline.py URL1 URL2 ... \` (also accepts saved HTML files); if you cannot browse, ask the user to paste the headings.
4. The brand's unique assets: data, case studies, product screenshots, expert quotes, original experience. These are what make the page win.
5. Existing related pages on the site (for internal links and to avoid cannibalization).

## Workflow
1. **Decode intent.** From the SERP, state: dominant intent, dominant format (listicle, guide, tool, comparison, category page), dominant angle (beginner, "for X", year, price). Rule: match the dominant format; differentiate on angle and depth. If the SERP is a product grid, say the keyword needs a category/product page, not an article, and stop.
2. **Extract the consensus.** List the subtopics present in at least 3 of the top 5 results — these are table stakes and must be covered. \`scripts/competitor_outline.py\` groups similar headings across pages and labels them CONSENSUS (share at least 0.6 of pages) or rare, and prints the median word count with a ±20% range.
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

## Expert techniques
- **Answer the query in the first 100 words.** Write a "lead answer" spec in the brief: the exact question, the one-sentence answer, and the qualifier ("for teams under 10, X; above that, Y"). Writers bury it otherwise.
- **Information gain inventory.** Ask the client for one of: original data (even n=50 survey), a real test with screenshots, a named expert quote, a worked example with real numbers, or a decision framework. Put the chosen asset in a dedicated H2; it is the brief's reason to exist.
- **Outline by decision order, not keyword order.** For commercial pages: criteria → shortlist → detailed picks → comparison table → how to choose for your situation → FAQ. For informational: answer → why it matters → how to → mistakes → examples → next step.
- **Comparison tables for 3+ options** with consistent columns (price, best for, key limitation) — the most reused element by snippets and AI answers.
- **SERP-feature hooks:** if a featured snippet exists, specify its format (paragraph 40–60 words, list of 5–8 items, or table) under the matching H2; if People Also Ask exists, turn the top 4 questions into H3s or FAQ items.
- **Freshness spec** for queries with a year or fast-moving facts: list each fact that must be dated and sourced (prices, laws, product versions) and a review date.

## Output format
Fill \`templates/content-brief.md\` (strategy, on-page specs, outline table, coverage, links, E-E-A-T, "do not" list). Compact view:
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
- Counting words on pages that include comments, sidebars or product grids — measure main content only.

## Example
Input: "best crm for small business", US, SaaS client with 600 SMB customers and a free plan.
- \`competitor_outline.py\` on the top 6: median 3,150 words (range 2,500–3,800); consensus subtopics: "what to look for", "pricing", 8–12 tool reviews, comparison table, FAQ; rare: "migration from spreadsheets" (1/6), "real cost after year one" (0/6).
- Intent: commercial investigation · Format: listicle with comparison table · Angle: "For 2–20 person teams leaving spreadsheets, this page compares CRMs on real first-year cost, because we priced every plan for a 5-seat team."
- Title options: "Best Small Business CRM (2026): 9 Tools Priced for 5 Seats" (58) · "9 Best Small Business CRMs, Compared on Real Cost" (49)
- Information gain: first-year cost table for a 5-seat team (own pricing research, dated); migration-effort score from the client's 600 onboarding projects.
- H2 #1 (lead answer, 80–120 words): shortlist of 3 with "best for" labels, then the table.
`,
    files: [
      {
        path: "scripts/competitor_outline.py",
        content: `#!/usr/bin/env python3
"""Extract and compare the outlines of top-ranking pages for a content brief.

Accepts URLs and/or saved HTML files (use saved files when a site blocks bots).
For each page: title, H1, H2/H3 headings and main-content word count. Then groups
similar headings across pages to show which subtopics are consensus (covered by
most pages) and which are rare (potential gaps or differentiators).

Usage:
  pip install requests beautifulsoup4
  python competitor_outline.py https://a.com/guide https://b.com/post saved_page.html \\
      [--min-share 0.6] [--similarity 0.6] [--json outlines.json]
"""
import argparse
import json
import re
import statistics
import sys

import requests
from bs4 import BeautifulSoup

WORD_RE = re.compile(r"[a-z0-9]+")
STOP = set("a an the and or of to in on for with is are how what why when your you vs best guide step steps".split())
UA = "Mozilla/5.0 (compatible; BriefBuilder/1.0)"


def load(src):
    if src.startswith("http"):
        resp = requests.get(src, headers={"User-Agent": UA}, timeout=20)
        resp.raise_for_status()
        return resp.text
    with open(src, encoding="utf-8", errors="ignore") as fh:
        return fh.read()


def outline(html):
    soup = BeautifulSoup(html, "html.parser")
    title = soup.title.get_text(" ", strip=True) if soup.title else ""
    for tag in soup(["script", "style", "noscript", "nav", "footer", "header", "aside", "form"]):
        tag.decompose()
    main = soup.find("article") or soup.find("main") or soup.body or soup
    h1 = main.find("h1") or soup.find("h1")
    heads = [(h.name, h.get_text(" ", strip=True)) for h in main.find_all(["h2", "h3"])]
    words = len(WORD_RE.findall(main.get_text(" ", strip=True).lower()))
    return {"title": title, "h1": h1.get_text(" ", strip=True) if h1 else "", "headings": heads, "words": words}


def terms(text):
    return {w for w in WORD_RE.findall(text.lower()) if w not in STOP and len(w) > 2}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("sources", nargs="+")
    ap.add_argument("--min-share", type=float, default=0.6, help="share of pages for 'consensus'")
    ap.add_argument("--similarity", type=float, default=0.6, help="term overlap to group headings")
    ap.add_argument("--json")
    args = ap.parse_args()

    pages = []
    for src in args.sources:
        try:
            pages.append({"source": src, **outline(load(src))})
        except Exception as exc:  # keep going: one blocked page should not stop the brief
            print(f"skip {src}: {exc}", file=sys.stderr)
    if not pages:
        sys.exit("no pages loaded")

    print("== Pages ==")
    for p in pages:
        print(f"{p['words']:6d} words  {len(p['headings']):3d} headings  {p['title'][:70]}  ({p['source']})")
    counts = [p["words"] for p in pages]
    med = statistics.median(counts)
    print(f"Median length {med:.0f} words -> brief range {med * 0.8:.0f}-{med * 1.2:.0f}")

    groups = []  # each: {"terms": set, "labels": [...], "pages": set}
    for i, p in enumerate(pages):
        for level, text in p["headings"]:
            t = terms(text)
            if not t:
                continue
            best, best_sim = None, 0.0
            for g in groups:
                sim = len(t & g["terms"]) / min(len(t), len(g["terms"]))
                if sim > best_sim:
                    best, best_sim = g, sim
            if best and best_sim >= args.similarity:
                best["labels"].append(text)
                best["pages"].add(i)
            else:
                groups.append({"terms": t, "labels": [text], "pages": {i}})

    n = len(pages)
    groups.sort(key=lambda g: -len(g["pages"]))
    print(f"\\n== Subtopics (covered by k of {n} pages) ==")
    for g in groups:
        share = len(g["pages"]) / n
        tag = "CONSENSUS" if share >= args.min_share else ("rare" if len(g["pages"]) == 1 else "")
        print(f"{len(g['pages'])}/{n} {tag:9s} {g['labels'][0][:80]}")
    if args.json:
        with open(args.json, "w", encoding="utf-8") as fh:
            json.dump(pages, fh, indent=2, ensure_ascii=False)
        print(f"Wrote {args.json}")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/content-brief.md",
        content: `# Brief: {primary keyword}
Market: {country / language} · Writer: {name} · Due: {date} · Reviewer (SME): {name, credential}

## 1. Strategy
- Goal of the page: {lead | sale | signup | awareness} · Primary CTA: {CTA}
- Audience: {who, situation, knowledge level}
- Search intent: {informational | commercial | transactional | navigational} · Dominant format in SERP: {listicle | guide | comparison | tool | category}
- Angle (one sentence): For {audience} who {situation}, this page {unique promise} because {proof asset}.
- Primary keyword: {kw} · Secondary: {kw2}, {kw3}, {kw4}
- Cannibalisation check: {existing URL that could compete -> decision}

## 2. On-page specs
| Element | Spec |
|---|---|
| Title options (50-60 chars) | 1. ... 2. ... 3. ... |
| H1 | ... |
| Meta description (140-160 chars) | ... |
| Slug | /... |
| Length | {median of top 5 x 0.8} - {x 1.2} words |
| Schema | {Article / Product / ...} |
| Reading level | {grade} |

## 3. Outline
| # | Heading (H2/H3) | Purpose | Key points | Evidence required | Words |
|---|---|---|---|---|---|
| 1 | {answer-first intro, no heading} | Answer the query in the first 100 words | ... | ... | 80-120 |
| 2 | H2 ... | ... | ... | screenshot / data / quote | ... |

## 4. Coverage
- Must-cover (consensus, in 3+ of top 5): ...
- Information gain (ours only): 1. ... 2. ...
- Questions to answer in 40-60 words each: ...
- Entities / terms to mention naturally: ...

## 5. Links
| Internal target URL | Suggested anchor | Where |
|---|---|---|
| External source (primary) | Claim it supports | |

## 6. E-E-A-T & assets
- Author byline + credential: ...
- First-hand evidence to include: {photos, tests, screenshots, data}
- Expert review required: {yes/no — mandatory for YMYL}
- Visuals: {image, alt-text intent}

## 7. Do not
- ...
`,
      },
    ],
  },
  {
    slug: "schema-jsonld-generator",
    title: "Schema.org JSON-LD Generator",
    category: "seo",
    tagline: "Valid, Google-eligible JSON-LD for any page type, with entity linking and validation built in.",
    description:
      "Generates correct Schema.org structured data in JSON-LD for Organization, LocalBusiness, Product, Offer, Article, BreadcrumbList, Event, Recipe, SoftwareApplication, VideoObject, Person and more, connected with @id into a single entity graph. Use when the user asks for schema markup, structured data, rich results, JSON-LD, or to fix Search Console structured data errors.",
    tools: ["Google Rich Results Test", "Schema Markup Validator", "Google Search Console", "Python"],
    tags: ["seo", "schema", "json-ld", "structured data", "rich results"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Copy-paste JSON-LD block per page template",
      "Sitewide entity graph (Organization, WebSite, Person) linked with @id",
      "Required vs recommended property checklist for each type",
      "Fix list for existing Search Console structured data errors",
      "Pre-flight lint report: required fields, @id references, date and price formats (script)",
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
7. **Pre-flight, then validate.** Run \`python scripts/check_jsonld.py page.html\` (or a URL, or a .json file) to catch invalid JSON, missing required properties, unresolved @id references, duplicate @id definitions, non-ISO dates, currency symbols in prices, non-URL availability values and relative URLs. Then instruct the user to run the Rich Results Test (Google eligibility, uses the rendered page) and the Schema Markup Validator (full schema.org vocabulary). Then monitor the Search Console enhancement reports.
8. **Template it.** Output a version with placeholders mapped to CMS fields, so it scales to all pages of the template.

## Expert patterns
- **Product variants:** for sizes/colours sharing one page, use \`ProductGroup\` with \`hasVariant\` (each a Product with its own sku/gtin/offers) and \`variesBy\` (e.g. https://schema.org/size). One Product per variant URL when variants have their own URLs.
- **Merchant details:** add \`shippingDetails\` (OfferShippingDetails) and \`hasMerchantReturnPolicy\` (MerchantReturnPolicy) to Offers when the store has a stable policy; values must match the policy page. Check Google's merchant listing docs for the currently supported placement (offer-level vs organization-level).
- **Prices:** \`price\` is a number ("129.00"), never "€129,00"; for ranges use AggregateOffer (lowPrice, highPrice, offerCount). Sale prices: the Offer price is the current price; do not mark up a "was" price as the price.
- **Articles:** \`author\` is a Person (or Organization) with \`name\` and \`url\` to an author page; change \`dateModified\` only for meaningful updates — a sitewide bump on every deploy is a trust smell.
- **Breadcrumbs:** positions start at 1 and increase by 1; the last item may omit \`item\` (it is the current page).
- **One Organization, referenced everywhere:** define it fully on the homepage graph and reference it by @id from Article.publisher, Product.brand/manufacturer when it is your own brand, WebSite.publisher.
- **Injection method:** server-rendered JSON-LD is safest. Tag-manager or client-side injection is read by Google after rendering but can be delayed and is invisible to many other crawlers, including most AI crawlers that do not execute JavaScript.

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
- Copying sample markup with placeholder values (example.com, 4.5 rating) into production.
- Ratings markup fed by a third-party widget that renders reviews in an iframe: the reviews are not on the page, so they are not eligible.

## Example
Input: "Search Console says 'Missing field priceCurrency' and 'Invalid value in field availability' on 1,800 product pages (Shopify)."
1. \`check_jsonld.py\` on 3 sample product URLs → \`ERROR [Offer] Offer missing priceCurrency\`, \`WARN availability should be a schema.org URL (got InStock)\`, \`ERROR price must be a number: €49,90\`.
2. Root cause: a theme snippet outputs \`{{ product.price | money }}\` (formatted string) and the bare word InStock.
3. Fix in the snippet: \`"price": "{{ product.selected_or_first_available_variant.price | divided_by: 100.0 }}"\`, \`"priceCurrency": "{{ cart.currency.iso_code }}"\`, \`"availability": "https://schema.org/{% if product.available %}InStock{% else %}OutOfStock{% endif %}"\`.
4. Re-run the checker, then the Rich Results Test on 3 URLs, then "Validate fix" in Search Console. Expected rich result: product snippet / merchant listing eligibility (not guaranteed).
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
| Product with variants | ProductGroup + hasVariant (Product) | productGroupID, variesBy, hasVariant[].sku/gtin/offers | Product variant support in merchant listings |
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
      {
        path: "scripts/check_jsonld.py",
        content: `#!/usr/bin/env python3
"""Pre-flight checks for JSON-LD before the Rich Results Test.

Extracts every <script type="application/ld+json"> block from HTML files or URLs
(or reads .json files directly), flattens @graph, and reports:
  - JSON syntax errors (with line/column)
  - missing properties Google lists as required for common rich result types
  - @id references that do not resolve inside the page, duplicate @id definitions
  - format problems: non-ISO dates, currency symbols in price, availability not a
    schema.org URL, relative URLs
This is a pre-flight linter: always confirm eligibility with Google's Rich Results Test,
and syntax with the Schema Markup Validator. Google's requirements change — re-check docs.

Usage:
  python check_jsonld.py page.html [more.html | https://example.com/p | schema.json ...]
Standard library only. Exit code 1 if any ERROR is found.
"""
import json
import re
import sys
import urllib.request
from html.parser import HTMLParser

REQUIRED = {  # Google rich result requirements (simplified; nested checks below)
    "Product": ["name"],
    "Event": ["name", "startDate", "location"],
    "LocalBusiness": ["name", "address"],
    "Recipe": ["name", "image"],
    "VideoObject": ["name", "thumbnailUrl", "uploadDate"],
    "JobPosting": ["title", "description", "datePosted", "hiringOrganization"],
    "BreadcrumbList": ["itemListElement"],
    "SoftwareApplication": ["name", "offers"],
    "FAQPage": ["mainEntity"],
}
RECOMMENDED = {
    "Article": ["headline", "image", "datePublished", "dateModified", "author"],
    "BlogPosting": ["headline", "image", "datePublished", "dateModified", "author"],
    "NewsArticle": ["headline", "image", "datePublished", "dateModified", "author"],
    "Organization": ["name", "url", "logo"],
    "Product": ["image", "brand", "offers"],
    "Offer": ["availability", "priceValidUntil"],
}
LOCAL_SUBTYPES = {"Restaurant", "Dentist", "Store", "MedicalClinic", "Physician", "Plumber", "Electrician",
                  "HairSalon", "AutoRepair", "LegalService", "Attorney", "RealEstateAgent", "Hotel", "CafeOrCoffeeShop"}
ISO_DATE = re.compile(r"^\\d{4}-\\d{2}-\\d{2}([T ]\\d{2}:\\d{2}(:\\d{2}(\\.\\d+)?)?(Z|[+-]\\d{2}:?\\d{2})?)?$")
DATE_KEYS = {"datePublished", "dateModified", "startDate", "endDate", "uploadDate", "datePosted",
             "validThrough", "priceValidUntil", "foundingDate"}
URL_KEYS = {"url", "logo", "image", "item", "thumbnailUrl", "contentUrl", "embedUrl", "sameAs"}


class LdParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.blocks, self.cur = [], None

    def handle_starttag(self, tag, attrs):
        if tag == "script" and dict(attrs).get("type", "").lower() == "application/ld+json":
            self.cur = []

    def handle_endtag(self, tag):
        if tag == "script" and self.cur is not None:
            self.blocks.append("".join(self.cur))
            self.cur = None

    def handle_data(self, data):
        if self.cur is not None:
            self.cur.append(data)


def types_of(node):
    t = node.get("@type", [])
    return set(t if isinstance(t, list) else [t])


def walk(node, out):
    if isinstance(node, dict):
        if "@type" in node:
            out.append(node)
        for v in node.values():
            walk(v, out)
    elif isinstance(node, list):
        for v in node:
            walk(v, out)


def check_node(node, ids, report):
    types = types_of(node)
    label = "/".join(sorted(types)) + (f" {node['@id']}" if "@id" in node else "")
    effective = set(types)
    if types & LOCAL_SUBTYPES:
        effective.add("LocalBusiness")
    for t in effective:
        for prop in REQUIRED.get(t, []):
            if prop not in node:
                report("ERROR", label, f"missing required '{prop}' for {t}")
        for prop in RECOMMENDED.get(t, []):
            if prop not in node:
                report("WARN", label, f"missing recommended '{prop}' for {t}")
    if "Product" in types and not any(k in node for k in ("offers", "review", "aggregateRating")):
        report("ERROR", label, "Product needs one of offers, review or aggregateRating")
    for key, val in node.items():
        vals = val if isinstance(val, list) else [val]
        for v in vals:
            if isinstance(v, dict) and set(v.keys()) == {"@id"} and v["@id"] not in ids:
                report("WARN", label, f"'{key}' references @id {v['@id']} not defined on this page")
            if key in DATE_KEYS and isinstance(v, str) and not ISO_DATE.match(v):
                report("ERROR", label, f"'{key}' is not ISO 8601: {v}")
            if key in URL_KEYS and isinstance(v, str) and not v.startswith(("http://", "https://")):
                report("WARN", label, f"'{key}' should be an absolute URL: {v}")
    if "Offer" in types or "AggregateOffer" in types:
        price = node.get("price", node.get("lowPrice"))
        if price is None and "priceSpecification" not in node:
            report("ERROR", label, "Offer missing price")
        elif price is not None and re.search(r"[^\\d.]", str(price)):
            report("ERROR", label, f"price must be a number without symbols or commas: {price}")
        if "priceCurrency" not in node and "priceSpecification" not in node:
            report("ERROR", label, "Offer missing priceCurrency (ISO 4217, e.g. EUR)")
        avail = node.get("availability")
        if avail and not str(avail).startswith("https://schema.org/") and not str(avail).startswith("http://schema.org/"):
            report("WARN", label, f"availability should be a schema.org URL, e.g. https://schema.org/InStock (got {avail})")
    if "BreadcrumbList" in types:
        for i, item in enumerate(node.get("itemListElement", []), start=1):
            if item.get("position") != i:
                report("WARN", label, f"ListItem {i}: position should be {i}")
            if "name" not in item:
                report("ERROR", label, f"ListItem {i}: missing name")


def load_blocks(src):
    if src.startswith("http"):
        req = urllib.request.Request(src, headers={"User-Agent": "jsonld-check/1.0"})
        text = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    else:
        with open(src, encoding="utf-8") as fh:
            text = fh.read()
    if src.endswith(".json"):
        return [text]
    p = LdParser()
    p.feed(text)
    return p.blocks


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    errors = 0
    for src in sys.argv[1:]:
        print(f"== {src}")
        blocks = load_blocks(src)
        if not blocks:
            print("  no JSON-LD found (if injected by JavaScript, test the rendered HTML)")
            continue
        nodes = []
        for n, raw in enumerate(blocks, start=1):
            try:
                walk(json.loads(raw), nodes)
            except json.JSONDecodeError as exc:
                errors += 1
                print(f"  ERROR block {n}: invalid JSON at line {exc.lineno} col {exc.colno}: {exc.msg}")
        defined = [nd["@id"] for nd in nodes if "@id" in nd and len(nd) > 1]
        ids = set(defined)
        for dup in sorted({i for i in defined if defined.count(i) > 1}):
            print(f"  WARN  @id {dup} is defined more than once; define once and reference it")
        found = []

        def report(level, label, msg):
            found.append((level, label, msg))

        for nd in nodes:
            if len(nd) > 1 or "@type" in nd:
                check_node(nd, ids, report)
        for level, label, msg in found:
            print(f"  {level:5s} [{label}] {msg}")
        errors += sum(1 for f in found if f[0] == "ERROR")
        print(f"  {len(nodes)} typed nodes: " + ", ".join(sorted({'/'.join(sorted(types_of(n))) for n in nodes})))
    print(f"\\n{errors} error(s)")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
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
      "Link insertion plan (source, target, anchor, exact sentence) generated from your own content",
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
1. **Build the graph** with \`python scripts/link_graph.py all_inlinks.csv --home https://example.com/ --sitemap-urls sitemap_urls.txt --priority priority.txt\`. It keeps only followed hyperlinks to 200 URLs (Screaming Frog columns work as-is) and counts contextual inlinks separately when the export has a Link Position column — contextual body links carry the most topical signal.
2. **Compute metrics per URL:** inlinks (unique sources), contextual inlinks, click depth from the homepage, internal PageRank (damping 0.85).
3. **Diagnose:**
   - Orphans: in sitemap or GSC but 0 inlinks in crawl → link from the most relevant hub immediately.
   - Deep pages: priority page at depth 4+ → bring to depth 3 or less via hub pages, breadcrumbs or category modules.
   - Authority mismatch: priority pages whose PageRank rank is in the bottom half while utility pages (login, legal, tag archives) are in the top 10% → nofollow is NOT the fix; reduce sitewide links to utility pages or move them to a secondary menu.
   - Striking-distance pages (avg position 4–20 with 500+ impressions) → top candidates for new contextual links.
4. **Find source pages** for each target with \`python scripts/link_opportunities.py pages.csv targets.csv --edges all_inlinks.csv --metrics link_metrics.csv\`: it finds pages that already mention the target's keyword or aliases but do not link to it, returns the exact sentence to place the link in, and ranks sources by internal PageRank. Add GSC evidence: pages already ranking for the target's keyword are ideal sources. If a target gets fewer than 3 natural sources, the fix is new supporting content, not forced links.
5. **Write anchors.** Descriptive, varied, natural: mix exact match (max ~1 in 4 for a given target), partial match, and entity/brand anchors. Never "click here". Anchors must read naturally in the sentence.
6. **Placement rules:** link in the first half of main content when relevant; max one link to the same target per source page; keep body links per page reasonable for readability (rule of thumb: no more than one link per ~100 words).
7. **Architecture.** For each topic: one hub (pillar) linking to all spokes; each spoke links back to the hub and to 2–4 sibling spokes. Breadcrumbs on all templates.
8. **Measure.** Re-crawl after implementation; track priority-page positions in GSC 4–8 weeks later.

## Expert heuristics
- **Fix templates before individual links.** One module (breadcrumbs, "related products", category intro links, a hub in the main nav) changes thousands of links at once; individual contextual links are for the top 20–50 money pages.
- **Internal PageRank is a relative signal.** Compare percentiles, not raw values; a priority page below the 50th percentile while it targets a competitive query is a structural finding.
- **Striking-distance math:** prioritise targets by impressions x (position between 4 and 20). A page at position 8 with 20,000 impressions gains more from links than a page at position 25 with 30,000.
- **Pagination and facets:** link to the first page of each category from navigation; do not let filter combinations (colour x size x price) be crawlable followed links in bulk — they dilute crawl and link equity.
- **Anchor sources are also topical signals:** the words around the link matter, so place links in sentences that describe the target, not in "see also" lists only.
- **Removing links counts too:** sitewide links to low-value pages (tag archives, old campaigns) compete with money pages; move them to secondary navigation or remove them.

## Output format
1. Diagnostic summary: counts of orphans, deep pages, authority mismatches.
2. \`link_plan.csv\` (from \`link_opportunities.py\`, then edited): source_url, target_url, anchor_text, placement_sentence, reason, priority.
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

Input CSV columns (case-insensitive): Source, Destination (optional: Anchor, Follow,
Type, Status Code, Link Position). Screaming Frog "Bulk Export > Links > All Inlinks"
works as-is: only followed Hyperlink rows to 200 URLs are kept, and links whose
Link Position is "Content" are counted separately as contextual inlinks.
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
    if "type" in df.columns:
        df = df[df["type"].astype(str).str.lower().isin(["hyperlink", "ahref", "a"])]
    if "status code" in df.columns:
        df = df[pd.to_numeric(df["status code"], errors="coerce") == 200]
    df = df[df["source"] != df["destination"]]
    has_position = "link position" in df.columns
    if has_position:
        content = df[df["link position"].astype(str).str.lower() == "content"]
        contextual = content.drop_duplicates(["source", "destination"]).groupby("destination").size().to_dict()
    else:
        contextual = {}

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
            "contextual_inlinks": contextual.get(node, 0) if has_position else None,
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
      {
        path: "scripts/link_opportunities.py",
        content: `#!/usr/bin/env python3
"""Find contextual internal link opportunities: pages that mention a target's topic
but do not link to it yet, with the exact sentence where the link can go.

Inputs:
  pages.csv    url, text  (main content per page; e.g. Screaming Frog custom extraction
               of the article body, or your CMS export). Optional column: title
  targets.csv  target_url, keyword  (optional column: aliases, separated by |)
  edges.csv    optional existing links: Source, Destination (all_inlinks export)
  metrics.csv  optional output of link_graph.py, to rank sources by internal PageRank

Usage:
  pip install pandas
  python link_opportunities.py pages.csv targets.csv --edges all_inlinks.csv \\
      --metrics link_metrics.csv --per-target 10 --max-per-source 5 --out link_plan.csv
"""
import argparse
import re

import pandas as pd

SENT_RE = re.compile(r"(?<=[.!?])\\s+")


def phrases(row):
    items = [str(row["keyword"]).strip()]
    if "aliases" in row and isinstance(row["aliases"], str):
        items += [a.strip() for a in row["aliases"].split("|") if a.strip()]
    return [p for p in items if p]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pages")
    ap.add_argument("targets")
    ap.add_argument("--edges")
    ap.add_argument("--metrics")
    ap.add_argument("--per-target", type=int, default=10)
    ap.add_argument("--max-per-source", type=int, default=5)
    ap.add_argument("--out", default="link_plan.csv")
    args = ap.parse_args()

    pages = pd.read_csv(args.pages)
    pages.columns = [c.strip().lower() for c in pages.columns]
    pages["text"] = pages["text"].fillna("").astype(str)
    targets = pd.read_csv(args.targets)
    targets.columns = [c.strip().lower() for c in targets.columns]

    existing = set()
    if args.edges:
        e = pd.read_csv(args.edges)
        e.columns = [c.strip().lower() for c in e.columns]
        existing = set(zip(e["source"], e["destination"]))
    pr = {}
    if args.metrics:
        m = pd.read_csv(args.metrics)
        pr = dict(zip(m["url"], m["pagerank"]))

    rows = []
    for t in targets.to_dict("records"):
        pats = [(p, re.compile(r"\\b" + re.escape(p) + r"\\b", re.I)) for p in phrases(t)]
        cands = []
        for page in pages.itertuples():
            if page.url == t["target_url"] or (page.url, t["target_url"]) in existing:
                continue
            hits, snippet, matched = 0, "", ""
            for phrase, rx in pats:
                found = rx.findall(page.text)
                if found and not snippet:
                    for sent in SENT_RE.split(page.text):
                        if rx.search(sent):
                            snippet, matched = sent.strip()[:220], rx.search(sent).group(0)
                            break
                hits += len(found)
            if hits:
                cands.append({
                    "source_url": page.url, "target_url": t["target_url"], "anchor_text": matched,
                    "placement_sentence": snippet, "mentions": hits,
                    "source_pagerank": pr.get(page.url, 0.0),
                })
        cands.sort(key=lambda c: (c["source_pagerank"], c["mentions"]), reverse=True)
        rows.extend(cands[: args.per_target])

    plan = pd.DataFrame(rows)
    if plan.empty:
        print("No opportunities found: check keywords/aliases and that pages.csv holds main content.")
        return
    plan["rank_in_source"] = plan.groupby("source_url").cumcount() + 1
    capped = plan[plan["rank_in_source"] <= args.max_per_source].drop(columns="rank_in_source")
    capped.to_csv(args.out, index=False)
    print(f"{len(capped)} link suggestions for {capped['target_url'].nunique()} targets -> {args.out}")
    per_target = capped.groupby("target_url").size()
    for url, n in per_target.items():
        flag = "" if n >= 3 else "  <- fewer than 3 sources: write new supporting content or widen aliases"
        print(f"  {n:3d}  {url}{flag}")
    print("Review anchors: vary them (max ~1 in 4 exact match per target) and keep each sentence natural.")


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
6. **Quality gates** with \`python scripts/pseo_quality_gate.py pages.csv --min-words 300 --dup-threshold 0.8 --min-unique 0.4\` on the rendered main content of every page before publishing:
   - near-duplicate: Jaccard on 5-word shingles at or above 0.8 with another page;
   - unique_ratio: share of the page's shingles that are not template boilerplate (shingles present on half or more of all pages) — this is the unique value test made measurable; below 0.4 the page is mostly template;
   - leaked placeholders ("N/A", "undefined", "{{") — a template bug that ships at scale;
   - thin: under the word minimum for the intent.
   Failing rows are not generated (preferred) or get noindex and stay out of the sitemap. Re-run the gate on every data refresh, not only at launch.
7. **Rollout.** Publish 50–200 best rows first, submit a dedicated sitemap, wait 2–4 weeks, measure indexation rate and impressions. Scale in batches only if indexed rate stays above ~70% and pages earn impressions. If Google indexes under 30%, fix value before adding pages.
8. **Maintenance.** Refresh data on schedule, show "last updated", prune rows with zero impressions after 6 months (merge or noindex).

## Expert rules
- **Sample volumes randomly, not from the top.** The top 20 variants always look great; the median variant decides whether the pattern is worth building. If the median variant has no measurable demand, plan for fewer pages (only rows with demand or unique data).
- **Index budget is earned per batch.** New domains: start with 50–100 pages; established domains with strong links: 200–1,000. Never let the generated set exceed roughly 5–10x the number of existing quality pages in the first quarter.
- **Sibling linking by similarity, not alphabet:** link each page to the 3–6 rows closest in the dataset (same category, nearest price, same region) so link clusters mirror real comparisons.
- **Conditional content beats filler:** a section renders only if its data passes a minimum (e.g., at least 3 reviews, at least 2 alternatives); otherwise the section is omitted, never padded with generic text.
- **Titles from data:** "Trello alternatives: 7 tools from free to 10 euros/user (2026)" uses row data; "Best Trello Alternatives" on 2,000 pages is a duplicate-title pattern.
- **Watch the scaled content abuse signal:** pages created mainly to rank, with little value per page, risk a site-level problem. If the indexed rate falls or impressions per page are flat after 8 weeks, stop scaling and prune.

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
- Gate on the first 120 rendered pages: 104 pass; 9 near-duplicates (tools with identical alternative lists — merged into a shared "X and Y alternatives" page), 5 mostly template (unique_ratio under 0.4 — add migration notes or drop), 2 leaked "N/A" in the pricing table (template fixed to hide empty tiers).
- Batch 1: 80 tools with the most search demand; success criteria: over 70% indexed and impressions on at least half of the pages within 4 weeks.
`,
    files: [
      {
        path: "scripts/pseo_quality_gate.py",
        content: `#!/usr/bin/env python3
"""Quality gate for programmatic pages.

Input: a CSV with columns slug, text  (text = rendered main content of each page)
Checks per page:
  - too_thin: fewer than --min-words words
  - near_duplicate: Jaccard similarity of 5-word shingles with another page >= --dup-threshold
  - unique_ratio: share of the page's shingles that are NOT template boilerplate
    (boilerplate = shingles present on at least half of all pages, min 3 pages);
    below --min-unique (default 0.4) the page is mostly template text
  - leaked_placeholders: "N/A", "undefined", "null", "NaN", "{{", "lorem ipsum"

Usage:
  pip install pandas
  python pseo_quality_gate.py pages.csv --min-words 300 --dup-threshold 0.8 --min-unique 0.4 --out gate.csv
"""
import argparse
import re
from itertools import combinations

import pandas as pd

WORD_RE = re.compile(r"[a-z0-9']+")
PLACEHOLDER_RE = re.compile(r"\\bN/A\\b|\\bundefined\\b|\\bnull\\b|\\bNaN\\b|\\{\\{|lorem ipsum", re.I)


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
    ap.add_argument("--min-unique", type=float, default=0.4)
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

    doc_freq = {}
    for shingle_set in sh.values():
        for shingle in shingle_set:
            doc_freq[shingle] = doc_freq.get(shingle, 0) + 1
    boiler_min = max(3, len(sh) / 2)
    unique_ratio = {
        slug: (1 - sum(1 for x in s_ if doc_freq[x] >= boiler_min) / len(s_)) if s_ else 0.0
        for slug, s_ in sh.items()
    }
    df["unique_ratio"] = df["slug"].map(unique_ratio).round(3)
    df["leaked_placeholders"] = df["text"].map(lambda t: len(PLACEHOLDER_RE.findall(t)))
    df["max_similarity"] = df["slug"].map(max_sim).round(3)
    df["most_similar_to"] = df["slug"].map(most_similar)
    df["too_thin"] = df["words"] < args.min_words
    df["near_duplicate"] = df["max_similarity"] >= args.dup_threshold
    df["mostly_template"] = df["unique_ratio"] < args.min_unique
    df["pass"] = ~(df["too_thin"] | df["near_duplicate"] | df["mostly_template"] | (df["leaked_placeholders"] > 0))
    df.drop(columns=["text"]).to_csv(args.out, index=False)

    print(f"{int(df['pass'].sum())}/{len(df)} pages pass | thin: {int(df['too_thin'].sum())} | "
          f"near-duplicates: {int(df['near_duplicate'].sum())} | mostly template: {int(df['mostly_template'].sum())} | "
          f"placeholders leaked: {int((df['leaked_placeholders'] > 0).sum())}")
    print(f"Median unique ratio: {df['unique_ratio'].median():.2f} (target 0.4+)")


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
    tools: ["Google Business Profile", "BrightLocal", "Whitespark", "Google Search Console", "Python"],
    tags: ["seo", "local seo", "google business profile", "reviews", "citations", "maps"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "GBP optimization checklist with exact category and service recommendations",
      "Review generation system with request and reply templates",
      "Citation audit and fix list",
      "Location page template that avoids doorway pages",
      "NAP consistency report across citations, ranked by severity (script)",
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
6. **NAP and citations.** Identical name, address and phone on website, GBP, and major directories relevant to the country and industry (e.g., Apple Business Connect, Bing Places, Yelp, industry directories). Collect existing listings into a CSV and run \`python scripts/nap_check.py citations.csv --country-code 33\` (row \`source=canonical\` = the GBP data). It ignores formatting-only differences and flags real conflicts — wrong phone, old street number, keyword-stuffed names — by severity. Fix high-severity conflicts and duplicate listings first; volume of low-quality citations adds little.
7. **Website alignment.** GBP links to the matching location page (not the homepage for multi-location). Build each location page from \`templates/location-page.md\`: NAP identical to the profile, embedded map, unique local content (team, photos, local projects, testimonials from that area), LocalBusiness schema with the matching subtype. Add UTM parameters to the GBP website link (e.g. utm_source=google&utm_medium=organic&utm_campaign=gbp) so GBP traffic is separable in analytics.
8. **Service-area pages.** Create a page for a city only if you genuinely serve it and can add unique content (local projects, specifics). Otherwise it is a doorway page.
9. **Local links and prominence.** Local sponsorships, chambers of commerce, local press, supplier/partner pages.
10. **Track.** Use a geo-grid rank tracker (e.g., BrightLocal, Local Falcon) for main queries; track GBP calls, direction requests and website clicks monthly.

## Expert diagnostics
- **Read the geo-grid, not one rank.** A 7x7 grid around the business shows how far visibility reaches. Strong at the pin but weak 2 km away = prominence problem (reviews, links); weak even at the pin = relevance or category problem (wrong primary category, thin services) or a filtered listing.
- **Primary category test:** list the primary category of the top 3 map-pack results for the 5 money queries. If all three share a category you do not use as primary, that is usually the first change to test (change one thing, then wait 2–4 weeks before judging).
- **Review velocity and recency beat the total.** A competitor with 80 reviews in the last 6 months often outranks one with 300 reviews from 2021. Target a steady weekly flow; review text that mentions the service and neighbourhood ("fixed our boiler in Croix-Rousse") adds relevance naturally — never script it for customers.
- **Possum-style filtering:** two listings at the same address in the same category (e.g. two practitioners) can filter each other out of the pack; differentiate categories or consolidate where guidelines allow.
- **Service-area businesses** hide their address and set service areas; they still rank from their verified location, so "service area" cannot make a business rank in a city far from its address.
- **Suspension prevention:** before editing the name, address or category, document proof (signage photo, utility bill, business registration). Big edits trigger re-verification.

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
- Using a call-tracking number on the GBP without keeping the main number as an additional phone, which creates NAP conflicts.

## Example
Input: plumber in Lyon, 46 reviews (4.6), primary category "Plumbing supply store", not in the map pack for "plombier lyon".
- Competitor check: top 3 all use primary "Plumber"; they have 120–260 reviews with 8–15 new reviews per month.
- \`nap_check.py\`: Yelp shows an old street number (high); PagesJaunes name "Dupont Plomberie - Plombier Urgence Lyon 24h" (keyword-stuffed, high); Bing Places phone missing.
- This week: switch primary category to Plumber (keep "Plumbing supply store" secondary only if a counter shop really exists), fix the three citations, add 12 services with descriptions, upload 15 real job photos.
- This month: SMS review requests after every completed job using \`templates/review-replies.md\` (target 10+ reviews/month), location page from \`templates/location-page.md\` with 5 Lyon job case notes, UTM-tagged GBP link.
- Measure: geo-grid for 5 queries every 2 weeks; GBP calls and direction requests monthly.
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
      {
        path: "scripts/nap_check.py",
        content: `#!/usr/bin/env python3
"""NAP consistency checker for citation audits.

Input CSV columns: source, name, address, phone  (optional: url, website)
The first row whose source is "canonical" (or --canonical-row N) is the reference:
use exactly what is on the Google Business Profile and the website.

Normalisation makes formatting-only differences pass (case, punctuation,
"Street" vs "St", "+33 4 72..." vs "04 72...") so the report shows real conflicts:
different phone number, different street number, old address, wrong business name.

Usage:
  python nap_check.py citations.csv [--country-code 33] [--out nap_report.csv]
Standard library only.
"""
import argparse
import csv
import re
import sys
import unicodedata
from difflib import SequenceMatcher

ABBREV = {
    "street": "st", "avenue": "ave", "boulevard": "blvd", "road": "rd", "drive": "dr", "suite": "ste",
    "lane": "ln", "place": "pl", "square": "sq", "court": "ct", "highway": "hwy", "north": "n",
    "south": "s", "east": "e", "west": "w", "floor": "fl", "rue": "r", "bd": "blvd",
}
LEGAL = {"llc", "inc", "ltd", "sas", "sarl", "gmbh", "co", "corp", "limited"}


def norm_text(text, abbrev=False):
    plain = unicodedata.normalize("NFKD", text or "").encode("ascii", "ignore").decode()
    words = re.findall(r"[a-z0-9]+", plain.lower())
    if abbrev:
        words = [ABBREV.get(w, w) for w in words]
    return " ".join(words)


def norm_name(text):
    return " ".join(w for w in norm_text(text).split() if w not in LEGAL)


def norm_phone(text, cc):
    digits = re.sub(r"\\D", "", text or "")
    if cc and digits.startswith("00" + cc):
        digits = digits[2 + len(cc):]
    elif cc and digits.startswith(cc) and len(digits) > 10:
        digits = digits[len(cc):]
    return digits.lstrip("0")


def numbers(text):
    return re.findall(r"\\d+", text or "")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--country-code", default="", help="e.g. 1, 33, 44 (without +)")
    ap.add_argument("--out", default="nap_report.csv")
    args = ap.parse_args()

    with open(args.csv, newline="", encoding="utf-8") as fh:
        rows = list(csv.DictReader(fh))
    ref = next((r for r in rows if r["source"].strip().lower() == "canonical"), None)
    if not ref:
        sys.exit("add a row with source=canonical holding the exact GBP/website NAP")
    r_name, r_addr = norm_name(ref["name"]), norm_text(ref["address"], True)
    r_phone, r_nums = norm_phone(ref["phone"], args.country_code), numbers(ref["address"])

    out, problems = [], 0
    for r in rows:
        if r is ref:
            continue
        issues = []
        name_sim = SequenceMatcher(None, r_name, norm_name(r["name"])).ratio()
        if name_sim < 1.0:
            issues.append(f"name differs ({name_sim:.2f})" + (" - possible keyword stuffing" if len(norm_name(r["name"])) > len(r_name) + 10 else ""))
        addr = norm_text(r["address"], True)
        if numbers(r["address"]) != r_nums:
            issues.append("address numbers differ (street number / postcode / suite)")
        elif addr != r_addr:
            sim = SequenceMatcher(None, r_addr, addr).ratio()
            if sim < 0.9:
                issues.append(f"address wording differs ({sim:.2f})")
        if norm_phone(r["phone"], args.country_code) != r_phone:
            issues.append("phone differs" if r["phone"].strip() else "phone missing")
        severity = "high" if any(i.startswith(("phone", "address numbers")) for i in issues) else ("medium" if issues else "ok")
        problems += bool(issues)
        out.append({"source": r["source"], "severity": severity, "issues": "; ".join(issues),
                    "name": r["name"], "address": r["address"], "phone": r["phone"]})

    order = {"high": 0, "medium": 1, "ok": 2}
    out.sort(key=lambda x: order[x["severity"]])
    with open(args.out, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(out[0].keys()) if out else ["source"])
        w.writeheader()
        w.writerows(out)
    for row in out:
        if row["severity"] != "ok":
            print(f"{row['severity']:6s} {row['source']:25s} {row['issues']}")
    print(f"{problems}/{len(out)} citations need fixing -> {args.out}")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/location-page.md",
        content: `# Location page template — {Business} {City}
URL: /locations/{city-slug}/ · Linked from: GBP website field for this location, locations hub, footer "Our locations"
Title (50-60 chars): {Primary service} in {City} | {Business}
H1: {Primary service} in {City}

## Above the fold
- One-sentence answer: "{Business} {service} in {City}: {differentiator}, {hours summary}, {phone as tap-to-call}."
- Primary CTA: {Call / Book / Get directions} · Secondary: {Request a quote}
- Trust line: {rating} from {n} Google reviews (live widget or updated monthly) · {licence / certification number if relevant}

## NAP block (identical to Google Business Profile)
{Business name exactly as on signage}
{Street address}, {Postcode} {City}
{Phone in the same format everywhere}
Opening hours: {per day, incl. special hours}
Embedded Google Map of this exact location

## Unique local content (required — this is what separates a location page from a doorway page)
- Team at this location: {names, roles, photos}
- Recent jobs/projects in {City} and nearby neighbourhoods: {3-5 with photos and one-line outcome}
- Local specifics: {parking, access, neighbourhoods served, local regulations or climate factors that change the service}
- Testimonials from customers of this location (with first name + neighbourhood, with permission)

## Services offered at this location
- {Service 1} -> link to /services/{service-1}/ (and city-service page only if it has unique content)
- {Service 2} ...

## FAQ (local, 3-5 questions)
- Do you serve {nearby town}? · How fast can you get to {City centre}? · Is parking available?

## Schema
LocalBusiness subtype ({Plumber | Dentist | ...}) with @id {page URL}#localbusiness, name, address, geo, telephone,
openingHoursSpecification, url, image, priceRange, parentOrganization {"@id": "https://example.com/#organization"}

## Do not
- Copy another location page and swap the city name
- Create pages for cities without a real service presence
- Use stock photos or a different phone number than the GBP (unless a tracked number is also the GBP primary with the main number as additional)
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
    tools: ["PageSpeed Insights", "Chrome DevTools", "Lighthouse", "CrUX", "web-vitals", "Python"],
    tags: ["seo", "core web vitals", "performance", "lcp", "inp", "cls"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Per-template CWV diagnosis separating field vs lab data",
      "Root cause per metric (LCP sub-parts, long tasks, layout shift sources)",
      "Code-level fixes with before/after snippets",
      "RUM monitoring snippet using the web-vitals library",
      "CrUX p75 pass/fail table per template from the Chrome UX Report API (script)",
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
1. **Separate field from lab.** Start with field data per template: \`python scripts/crux_p75.py --urls one_url_per_template.txt --form-factor PHONE --csv crux.csv\` (needs a CRUX_API_KEY; URLs without enough traffic return no data — then query \`--origin\` and use Search Console URL groups). Use lab only to reproduce and debug.
2. **LCP — break into sub-parts** (visible in PageSpeed Insights / DevTools): Time to First Byte, resource load delay, resource load duration, element render delay.
   - TTFB high (over ~800 ms): caching (CDN, full-page cache, ISR/static generation), slow server queries, redirects before the document.
   - Load delay high: LCP image discovered late (CSS background, lazy-loaded, injected by JS). Fix: real img element in HTML, remove loading="lazy" on the LCP image, add fetchpriority="high", preload only if not discoverable.
   - Load duration high: image too heavy. Fix: modern formats (AVIF/WebP), responsive srcset/sizes, right dimensions, CDN image resizing.
   - Render delay high: render-blocking CSS/JS, web fonts hiding text, client-side rendering, A/B testing scripts that hide the page until they run. Fix: inline critical CSS, defer non-critical JS, font-display swap or optional, SSR/SSG, server-side experiments.
   - **Budget rule of thumb** (from web.dev's LCP guidance): in a well-optimised page, TTFB and resource load duration take most of the LCP time, while resource load delay and element render delay each stay under roughly 10%. The sub-part that is far over its share is the one to fix first.
   - **Navigation-level wins:** make pages eligible for the back/forward cache (no unload handlers, no Cache-Control: no-store on HTML unless required) and consider the Speculation Rules API to prerender likely next pages — both make many navigations near-instant in field data.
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
   - Next.js: on the LCP image use next/image with \`loading="eager"\` and \`fetchPriority="high"\` (Next.js 16+; the old \`priority\` prop is deprecated there — use \`preload\` only when the image must start before its tag is discovered). On Next.js 15 and earlier, \`priority\` does this. Check the installed version first. Also next/font for self-hosted fonts, next/script strategy "lazyOnload" or "afterInteractive" for third parties, and Server Components to cut client JS.
   - WordPress: page caching plugin + CDN, disable unused plugin assets, avoid page builders' bloated DOM on key templates.
   - Shopify: audit apps injecting scripts, theme image sizes, avoid sliders as LCP element.
6. **Monitor with RUM.** Add \`references/rum-snippet.js\` (web-vitals library) to send metrics with attribution to analytics. Field data in CrUX is a 28-day rolling window: expect improvements to show gradually.

## Triage by symptom
| Symptom in field data | Most likely cause | First check |
|---|---|---|
| LCP poor on mobile only | Heavy hero image or slow 4G network share | LCP element size and srcset on a throttled run |
| LCP poor everywhere, TTFB over 800 ms | No page cache / CDN miss / slow backend | Cache-hit ratio, server timing headers |
| LCP fine in lab, poor in field | Real users hit uncached pages, consent banners, geography | RUM attribution by country and cache status |
| INP poor on product/listing pages | Hydration + third-party tags on first interactions | Long tasks around the first click in a DevTools trace |
| INP poor after page has been open a while | Memory/DOM growth, heavy re-renders on filters | Interaction trace on the 5th filter click |
| CLS poor on article pages | Ads/embeds without reserved space, late fonts | Layout shift attribution: largest shift source |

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
- Expecting the Search Console report to update the day after a fix: CrUX is a 28-day rolling window.

## Example
Input: Search Console: 1,240 mobile URLs "LCP issue: longer than 4 s" (product template); stack Next.js on Vercel, Shopify Storefront API.
- \`crux_p75.py\` on 3 product URLs: LCP 4.6 s (poor), INP 170 ms (good), CLS 0.04 (good). PSI sub-parts on the slowest: TTFB 650 ms, load delay 2,100 ms, load duration 900 ms, render delay 950 ms.
- Diagnosis: load delay is 46% of LCP — the hero image is rendered by a client-side carousel, so the browser discovers it only after hydration.
- Fix: render the first slide server-side as \`<Image loading="eager" fetchPriority="high">\` (Next.js 16; \`priority\` on 15 and earlier), lazy-load the other slides, keep carousel JS but hydrate after first paint; move the review widget script to \`strategy="lazyOnload"\`.
- Expected effect: load delay to under 300 ms; re-test in lab now, then field p75 over the next 28 days; click "Validate fix" in Search Console after deploy. RUM via \`references/rum-snippet.js\` to confirm per-template before CrUX catches up.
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
      {
        path: "scripts/crux_p75.py",
        content: `#!/usr/bin/env python3
"""Field (CrUX) p75 Core Web Vitals per URL or origin, with pass/fail per metric.

Uses the official Chrome UX Report API (records:queryRecord). Create an API key in
Google Cloud (enable "Chrome UX Report API") and export it as CRUX_API_KEY.

Usage:
  export CRUX_API_KEY=...
  python crux_p75.py https://example.com/ https://example.com/product/x --form-factor PHONE
  python crux_p75.py --origin https://example.com --form-factor DESKTOP
  python crux_p75.py --urls urls.txt --csv crux.csv           # one URL per line, e.g. 1 per template
  python crux_p75.py --from-json saved_response.json          # offline: parse a saved API response

URL-level data exists only for pages with enough Chrome traffic; otherwise the API
returns 404 and you should query the origin (or rely on Search Console URL groups).
Standard library only.
"""
import argparse
import csv
import json
import os
import sys
import urllib.error
import urllib.request

API = "https://chromeuxreport.googleapis.com/v1/records:queryRecord"
THRESHOLDS = {  # metric: (good_max, poor_min)
    "largest_contentful_paint": (2500, 4000),
    "interaction_to_next_paint": (200, 500),
    "cumulative_layout_shift": (0.1, 0.25),
    "first_contentful_paint": (1800, 3000),
    "experimental_time_to_first_byte": (800, 1800),
}
SHORT = {"largest_contentful_paint": "LCP", "interaction_to_next_paint": "INP",
         "cumulative_layout_shift": "CLS", "first_contentful_paint": "FCP",
         "experimental_time_to_first_byte": "TTFB"}


def rate(metric, value):
    if metric not in THRESHOLDS or value is None:
        return ""
    good, poor = THRESHOLDS[metric]
    return "good" if value <= good else ("poor" if value > poor else "needs-improvement")


def query(key, target, form_factor, origin):
    body = {"origin" if origin else "url": target}
    if form_factor != "ALL":
        body["formFactor"] = form_factor
    req = urllib.request.Request(f"{API}?key={key}", data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json"}, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.load(resp)
    except urllib.error.HTTPError as exc:
        if exc.code == 404:
            return None
        raise SystemExit(f"CrUX API error {exc.code}: {exc.read().decode()[:300]}")


def parse(data):
    record = data.get("record", {})
    key = record.get("key", {})
    target = key.get("url") or key.get("origin") or "?"
    out = {"target": target, "form_factor": key.get("formFactor", "ALL")}
    for metric, payload in record.get("metrics", {}).items():
        p75 = payload.get("percentiles", {}).get("p75")
        if p75 is None:
            continue
        value = float(p75)
        out[metric] = value
        out[metric + "_rating"] = rate(metric, value)
    period = record.get("collectionPeriod", {}).get("lastDate")
    if period:
        out["last_date"] = f"{period['year']}-{period['month']:02d}-{period['day']:02d}"
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("targets", nargs="*")
    ap.add_argument("--urls", help="file with one URL per line")
    ap.add_argument("--origin", action="append", default=[], help="query an origin instead of a URL")
    ap.add_argument("--form-factor", default="PHONE", choices=["PHONE", "DESKTOP", "TABLET", "ALL"])
    ap.add_argument("--from-json", help="parse a saved API response instead of calling the API")
    ap.add_argument("--csv")
    args = ap.parse_args()

    rows = []
    if args.from_json:
        with open(args.from_json, encoding="utf-8") as fh:
            rows.append(parse(json.load(fh)))
    else:
        key = os.environ.get("CRUX_API_KEY")
        if not key:
            sys.exit("set CRUX_API_KEY (Google Cloud API key with the Chrome UX Report API enabled)")
        targets = [(t, False) for t in args.targets] + [(o, True) for o in args.origin]
        if args.urls:
            with open(args.urls, encoding="utf-8") as fh:
                targets += [(line.strip(), False) for line in fh if line.strip()]
        for target, is_origin in targets:
            data = query(key, target, args.form_factor, is_origin)
            if data is None:
                print(f"{target}: no CrUX data (not enough Chrome traffic) - query the origin instead")
                continue
            rows.append(parse(data))

    for r in rows:
        parts = []
        for metric, short in SHORT.items():
            if metric in r:
                val = r[metric]
                shown = f"{val:.2f}" if metric == "cumulative_layout_shift" else f"{val:.0f} ms"
                parts.append(f"{short} {shown} ({r[metric + '_rating']})")
        core = [r.get(m + "_rating") for m in ("largest_contentful_paint", "interaction_to_next_paint", "cumulative_layout_shift")]
        verdict = "PASS" if all(c == "good" for c in core) else ("FAIL" if any(c == "poor" or c == "needs-improvement" for c in core) else "PARTIAL DATA")
        print(f"[{verdict}] {r['target']} ({r['form_factor']}, until {r.get('last_date', '?')}): " + " | ".join(parts))
    if args.csv and rows:
        fields = sorted({k for r in rows for k in r}, key=lambda k: (k not in ("target", "form_factor", "last_date"), k))
        with open(args.csv, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=fields)
            w.writeheader()
            w.writerows(rows)
        print(f"Wrote {args.csv}")


if __name__ == "__main__":
    main()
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
    tools: ["Ahrefs", "Semrush", "Hunter.io", "Pitchbox", "BuzzStream", "Python"],
    tags: ["seo", "link building", "backlinks", "outreach", "digital pr"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Campaign plan with tactic, target pages and link targets",
      "Prospect qualification scorecard",
      "Personalized outreach email + 2 follow-ups per tactic",
      "Tracking sheet structure and KPIs",
      "Link-intersect prospect list from competitor backlink exports (script)",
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
1. **Reclaim before you build.** Export your own pages that return 404/410 but still have referring domains (Ahrefs "Best by links" filtered on 404, or Search Console links + a crawl). 301 each to the closest live equivalent. This recovers existing links with zero outreach and is usually the highest-ROI first step.
2. **Gap analysis.** Export referring domains for your site and the top 3 competitors (same target type: domain vs exact page) and run \`python scripts/link_intersect.py --you you.csv --competitors a.csv b.csv c.csv --exclude exclude.txt\`. Domains linking to 2+ competitors but not to you are warm prospects: they already link to this topic.
3. **Pick tactics** by asset:
   - Original data / survey → digital PR to journalists and newsletters.
   - Free tool or template → resource pages and "best tools" roundups.
   - Comprehensive guide → broken link building (find dead resources on the topic, offer yours as replacement).
   - Brand mentions without link → unlinked mention reclamation (highest reply rate).
   - Expertise → expert quotes for journalist requests and podcasts.
4. **Qualify prospects** with the scorecard: topical relevance (0–3), real organic traffic trend (0–2), editorial standards / no "write for us — sponsored" farm signals (0–2), page-level fit (0–3). Contact only prospects scoring 6+/10.
5. **Find the right person** (author of the page, editor, journalist on the beat) — never "info@" when a named author exists.
6. **Write the email** using \`templates/outreach-sequences.md\`:
   - Subject specific to their page (not "Collaboration opportunity").
   - First line proves you read their content.
   - Value for them in one sentence (fix a broken link, add fresh data, better resource for their readers).
   - One clear ask; no attachments; under 120 words.
7. **Follow-up** twice max: +4 days and +8 days, each adding new value (a stat, a screenshot), then stop.
8. **Track** in a sheet: prospect, URL, score, tactic, contact, sent date, follow-ups, status, link URL, anchor, link type (follow/nofollow/sponsored). KPIs: reply rate, link rate, links per asset, relevant referring domains gained.
9. **Compliance.** Use a real sender identity, honor opt-outs, respect email laws (e.g., GDPR/ePrivacy in the EU, CAN-SPAM in the US). Paid placements must be marked rel="sponsored".

## Expert tactics and rules
- **Asset-first test:** before outreach, ask "would a journalist or an editor link to this if a competitor had published it?" If not, improve the asset (add original data, a free tool, a definitive table) instead of sending more emails.
- **Data PR mechanics:** one headline finding per pitch, a chart that can be embedded, methodology (sample, dates, source) on the page, and regional or vertical cuts of the data — each cut is a new pitch to a different beat or local outlet.
- **Expert-quote platforms** (e.g. Qwoted, Featured, Source of Sources, and journalist requests on social platforms): answer only requests where you have real expertise, within hours, with a quotable 2–3 sentence answer plus credentials.
- **Unlinked mentions:** search for brand, product, founder and proprietary data names; contact within days of publication, when articles are still being edited.
- **Prospect hygiene:** reject sites whose organic traffic fell sharply over the last year, that list "write for us" prices, whose outbound links cover unrelated niches (casino, loans, CBD next to your SaaS), or whose articles are all guest posts.
- **Volume and cadence:** a realistic manual campaign is tens of personalised emails per week per person, not hundreds; send from a named person's mailbox, not a no-reply address.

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
- Tactic 0, reclamation: 23 of our old URLs return 404 with 61 referring domains → 301 to their closest live pages in week 1.
- Tactic 4, link intersect: \`link_intersect.py\` over 3 competitors' exports → 140 domains linking to 2+ competitors; after qualification (6+/10) 38 remain, mostly freelancing blogs and accounting software roundups.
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
      {
        path: "scripts/link_intersect.py",
        content: `#!/usr/bin/env python3
"""Link intersect: domains that link to 2+ competitors but not to you (warm prospects).

Inputs: "referring domains" exports (Ahrefs, Semrush, Moz, Majestic or any CSV with a
domain column) — one file for your site, one per competitor (same target type:
whole domain vs exact page). UTF-8 or UTF-16 (Ahrefs "for Excel"), comma or tab.

Usage:
  pip install pandas
  python link_intersect.py --you you.csv --competitors a.csv b.csv c.csv \\
      [--min-overlap 2] [--exclude exclude.txt] [--out prospects.csv]

exclude.txt: one domain per line to drop (link farms, directories you will not pitch,
social networks). Output is sorted by overlap, then authority (if the export has a
Domain Rating / Authority Score column). Qualify every row manually before outreach.
"""
import argparse
import os

import pandas as pd

DOMAIN_COLS = ["referring domain", "domain", "source domain", "root domain", "referring domains"]
AUTH_COLS = ["domain rating", "dr", "authority score", "domain authority", "trust flow", "ascore"]
NOISE = ("blogspot.", "wordpress.com", "facebook.com", "twitter.com", "x.com", "pinterest.", "linkedin.com")


def read_any(path):
    for enc in ("utf-8-sig", "utf-16"):
        try:
            with open(path, encoding=enc) as fh:
                header = fh.readline()
        except (UnicodeError, UnicodeDecodeError):
            continue
        if "\\x00" in header:
            continue
        sep = "\\t" if "\\t" in header else (";" if header.count(";") > header.count(",") else ",")
        return pd.read_csv(path, sep=sep, encoding=enc)
    raise SystemExit(f"cannot read {path} (expected UTF-8 or UTF-16 CSV/TSV)")


def load(path):
    df = read_any(path)
    cols = {c.strip().lower(): c for c in df.columns}
    dcol = next((cols[c] for c in DOMAIN_COLS if c in cols), None)
    if dcol is None:
        raise SystemExit(f"{path}: no domain column (expected one of {DOMAIN_COLS})")
    acol = next((cols[c] for c in AUTH_COLS if c in cols), None)
    out = pd.DataFrame({"domain": df[dcol].astype(str).str.strip().str.lower()
                        .str.replace(r"^https?://", "", regex=True).str.replace(r"^www\\.", "", regex=True)
                        .str.split("/").str[0]})
    out["authority"] = pd.to_numeric(df[acol], errors="coerce") if acol else float("nan")
    return out.drop_duplicates("domain")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--you", required=True)
    ap.add_argument("--competitors", nargs="+", required=True)
    ap.add_argument("--min-overlap", type=int, default=2)
    ap.add_argument("--exclude")
    ap.add_argument("--out", default="prospects.csv")
    args = ap.parse_args()

    yours = set(load(args.you)["domain"])
    excluded = set()
    if args.exclude:
        with open(args.exclude, encoding="utf-8") as fh:
            excluded = {line.strip().lower() for line in fh if line.strip()}

    frames = []
    for path in args.competitors:
        df = load(path)
        df["competitor"] = os.path.splitext(os.path.basename(path))[0]
        frames.append(df)
    allc = pd.concat(frames)
    agg = allc.groupby("domain").agg(
        overlap=("competitor", "nunique"),
        links_to=("competitor", lambda s: ", ".join(sorted(set(s)))),
        authority=("authority", "max"),
    ).reset_index()
    agg = agg[(agg["overlap"] >= args.min_overlap) & ~agg["domain"].isin(yours) & ~agg["domain"].isin(excluded)]
    agg = agg[~agg["domain"].str.contains("|".join(NOISE).replace(".", r"\\."), regex=True)]
    agg = agg.sort_values(["overlap", "authority"], ascending=[False, False])
    agg["qualification_score_0_10"] = ""  # relevance 0-3, traffic 0-2, editorial 0-2, page fit 0-3
    agg.to_csv(args.out, index=False)
    print(f"{len(agg)} prospects link to {args.min_overlap}+ competitors but not to you -> {args.out}")
    print(agg.head(15).to_string(index=False))


if __name__ == "__main__":
    main()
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
      "Server-ready redirect rules (nginx, Netlify/Cloudflare, Apache) and a redirect verification report",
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
   - Use \`python scripts/redirect_mapper.py old.csv new.csv --out redirect_map.csv\` to auto-match old to new URLs by slug and title similarity; review all matches below 0.85 confidence manually (P1 URLs: review every row). It also warns about many-to-one mappings and homepage redirects.
   - Generate server rules from the reviewed file: \`python scripts/redirect_mapper.py --from-map redirect_map_reviewed.csv --emit nginx\` (or \`netlify\` for _redirects / Cloudflare Pages, \`apache\` for exact-match RedirectMatch rules). Prefer path-to-path rules generated from the map over regex rules written by hand; use regex only for clean pattern moves (e.g. /blog/YYYY/MM/slug → /blog/slug) and test them against the full old URL list.
   - Rules: 1:1 to the most equivalent page; 301 (or 308) permanent; never redirect everything to the homepage (treated as soft 404); removed content with no equivalent → closest parent category or a 410 if truly gone and valueless.
   - Preserve query parameters only where they carry content.
   - No chains: update old redirects so they point directly to the final URL.
3. **Pre-launch QA on staging** (staging protected by authentication, not just robots.txt):
   - Content parity for P1 pages: titles, H1, main content, structured data, internal links.
   - Canonicals point to production URLs (not staging), hreflang updated, XML sitemaps list new URLs.
   - Rendering check if the new stack uses JS.
   - Redirect map tested: \`python scripts/verify_redirects.py redirect_map_reviewed.csv --base https://staging.example.com\` re-hosts every old path on staging and reports ok / wrong_target / chain / temporary (302/307) / not_redirected / target_not_200. Launch gate: 100% ok for P1, 99%+ overall.
4. **Launch day checklist:**
   - Remove staging noindex/robots blocks; verify robots.txt on production.
   - Deploy redirects; run \`verify_redirects.py\` on production within the first hour and again after 24 hours (CDN rules and caches can differ from staging).
   - For domain changes: verify the new property in GSC and use the Change of Address tool; keep the old domain registered and redirects live for at least a year (ideally indefinitely).
   - Submit new sitemaps; keep an old-URL sitemap temporarily to speed up discovery of redirects.
   - Update internal links to point directly at new URLs (not via redirects), plus canonical tags, paid campaigns, email templates and social profiles.
   - Ask top linking sites to update links for P1 pages.
5. **Post-launch monitoring** (daily for 2 weeks, weekly for 3 months): GSC indexing report, 404s in GSC and logs, crawl stats, rankings for P1 queries, organic sessions vs the same period benchmark. Expect fluctuations for several weeks; investigate any P1 page losing over 30% clicks.
6. **Diagnosis mode** (traffic already dropped): crawl old URLs → find 404s, chains, redirects to homepage; compare old vs new templates for lost content/internal links; check robots/noindex/canonical leftovers.

## Risk controls that separate a smooth migration from a 6-month recovery
- **Change one dimension at a time when you can.** Domain change and URL change and template change together multiply risk and make diagnosis impossible; phase them (e.g. replatform with identical URLs first, restructure URLs later).
- **Benchmark before launch:** save the last 16 months of GSC data per URL, a full crawl, rankings for the top 200 queries and analytics landing pages. Without a baseline, post-launch questions cannot be answered.
- **Content parity gate:** for P1 templates, diff old vs new for title, H1, word count (flag drops over 20%), internal links in main content, structured data types, and canonical/hreflang. Lost content is a frequent cause of "unexplained" ranking drops.
- **Expected dip, not panic:** a temporary fluctuation of a few weeks is common even in clean migrations; a P1 page down over 30% after 4 weeks, or any template-wide 404 or noindex, is a defect.
- **Rollback criteria written in advance:** e.g. robots/noindex leak, more than 5% of P1 redirects failing, checkout or forms broken. Name who can decide a rollback.
- **Keep redirects at least one year, ideally permanently**, and keep the old domain renewed.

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
- Redirecting by regex that also catches URLs you did not intend (test every rule against the full old URL list).

## Example
Input: WordPress → Webflow, same domain, 4,100 old URLs, launch planned for a Tuesday in 5 weeks.
- Inventory: 4,100 crawl + sitemap + GSC URLs → 3,380 unique; P1 = 412 (top 20% clicks or with referring domains).
- \`redirect_mapper.py\`: 2,960 exact slugs (/blog/slug → /post/slug), 270 fuzzy matches (all reviewed), 150 needs_manual (tag archives → parent category, 38 dated promo pages → 410 after confirming no links or traffic).
- Staging gate: \`verify_redirects.py --base https://staging.webflow.io\` → 3,310 ok, 41 chain (old redirects from 2021 updated to point to final URLs), 29 wrong_target (fixed). Re-run: 100% P1 ok.
- Launch day: robots.txt and noindex checked, 301s live, Webflow sitemap submitted, verify run at T+1 h and T+24 h, daily GSC "Not found (404)" checks for 2 weeks.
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
  python redirect_mapper.py old.csv new.csv --out redirect_map.csv [--emit nginx|netlify|apache]
Pure standard library (csv, difflib). Review every row with confidence < 0.85.
Rows marked needs_manual get no target: map them by hand (closest equivalent or parent
category; 410 only for content with no equivalent, no traffic and no links).
Also warns when many old URLs map to one new URL (check it is intended) and when
a target is the homepage (treated as a soft 404 by Google when used in bulk).
After manual review, generate server rules from the reviewed CSV (rows with a new_url only):
  python redirect_mapper.py --from-map redirect_map_reviewed.csv --emit nginx
  nginx   -> redirects.nginx.conf   (location = /old { return 301 https://new; })
  netlify -> _redirects             (/old  https://new  301; also used by Cloudflare Pages)
  apache  -> redirects.htaccess     (RedirectMatch 301 ^/old$ https://new, exact match)
Query-string URLs cannot be matched by these simple rules; handle them separately.
"""
import argparse
import csv
import re
from difflib import SequenceMatcher
from collections import Counter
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
    ap.add_argument("old", nargs="?")
    ap.add_argument("new", nargs="?")
    ap.add_argument("--from-map", help="reviewed redirect_map.csv to turn into server rules")
    ap.add_argument("--out", default="redirect_map.csv")
    ap.add_argument("--emit", choices=["nginx", "netlify", "apache"])
    args = ap.parse_args()

    if args.from_map:
        if not args.emit:
            ap.error("--from-map needs --emit")
        with open(args.from_map, newline="", encoding="utf-8") as fh:
            reviewed = [(r["old_url"], (r.get("new_url") or "").strip(), 0, "") for r in csv.DictReader(fh)]
        write_rules(reviewed, args.emit)
        return
    if not (args.old and args.new):
        ap.error("old.csv and new.csv are required (or use --from-map)")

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
            writer.writerow([old_url, new_url, score, method, 301 if new_url else ""])

    manual = sum(1 for row in out if row[2] < 0.85)
    print(f"Mapped {len(out)} URLs -> {args.out} ({manual} need manual review)")
    fan_in = Counter(row[1] for row in out if row[1])
    for target, n in fan_in.most_common():
        if n < 5:
            break
        print(f"  {n} old URLs -> {target} (many-to-one: confirm this is the closest equivalent)")
    homes = [row for row in out if row[1] and urlparse(row[1]).path in ("", "/")]
    if homes:
        print(f"  {len(homes)} URLs redirect to the homepage: replace with closer equivalents where possible")
    if args.emit:
        write_rules(out, args.emit)


def write_rules(rows, fmt):
    names = {"nginx": "redirects.nginx.conf", "netlify": "_redirects", "apache": "redirects.htaccess"}
    lines, skipped = [], 0
    for old_url, new_url, _, _ in rows:
        if not new_url:
            continue
        path = urlparse(old_url).path or "/"
        if urlparse(old_url).query:
            skipped += 1
            continue
        if fmt == "nginx":
            lines.append(f"location = {path} {{ return 301 {new_url}; }}")
        elif fmt == "netlify":
            lines.append(f"{path}  {new_url}  301")
        else:
            lines.append(f"RedirectMatch 301 ^{re.escape(path)}$ {new_url}")
    with open(names[fmt], "w", encoding="utf-8") as fh:
        fh.write("\\n".join(lines) + "\\n")
    print(f"Wrote {len(lines)} rules to {names[fmt]}" + (f" ({skipped} query-string URLs skipped)" if skipped else ""))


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
      {
        path: "scripts/verify_redirects.py",
        content: `#!/usr/bin/env python3
"""Launch-day redirect verification: request every old URL and check it reaches the
expected new URL in exactly one permanent hop, landing on a 200 page.

Input: redirect map CSV with columns old_url, new_url (output of redirect_mapper.py,
after review). Optional --base to test against staging: old URL paths are re-hosted on
the base (e.g. --base https://staging.example.com) and expected targets too.

Usage:
  pip install requests
  python verify_redirects.py redirect_map.csv [--base https://staging.example.com] \\
      [--workers 8] [--out verify_report.csv]
Exit code 1 if any URL fails. Results per row: ok, wrong_target, chain (2+ hops),
temporary (302/307), not_redirected, target_not_200, error.
"""
import argparse
import csv
import sys
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlparse, urlunparse

import requests

UA = "Mozilla/5.0 (compatible; MigrationCheck/1.0)"


def rehost(url, base):
    if not base or not url:
        return url
    b, u = urlparse(base), urlparse(url)
    return urlunparse((b.scheme, b.netloc, u.path, u.params, u.query, ""))


def norm(url):
    p = urlparse(url)
    return urlunparse((p.scheme, p.netloc.lower(), p.path.rstrip("/") or "/", "", p.query, ""))


def check(row, base, timeout):
    old, expected = rehost(row["old_url"], base), rehost(row.get("new_url", ""), base)
    res = {"old_url": old, "expected": expected, "hops": "", "codes": "", "final_url": "", "final_status": "", "result": ""}
    try:
        r = requests.get(old, headers={"User-Agent": UA}, timeout=timeout, allow_redirects=True)
    except requests.RequestException as exc:
        res["result"] = f"error:{type(exc).__name__}"
        return res
    codes = [h.status_code for h in r.history]
    res.update(hops=len(codes), codes=">".join(map(str, codes + [r.status_code])), final_url=r.url, final_status=r.status_code)
    if not expected:
        res["result"] = "gone_ok" if r.status_code in (404, 410) and not codes else "check_manually"
    elif not codes:
        res["result"] = "not_redirected"
    elif norm(r.url) != norm(expected):
        res["result"] = "wrong_target"
    elif len(codes) > 1:
        res["result"] = "chain"
    elif codes[0] not in (301, 308):
        res["result"] = "temporary"
    elif r.status_code != 200:
        res["result"] = "target_not_200"
    else:
        res["result"] = "ok"
    return res


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("map")
    ap.add_argument("--base")
    ap.add_argument("--workers", type=int, default=8)
    ap.add_argument("--timeout", type=float, default=15)
    ap.add_argument("--out", default="verify_report.csv")
    args = ap.parse_args()

    with open(args.map, newline="", encoding="utf-8") as fh:
        rows = list(csv.DictReader(fh))
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        results = list(pool.map(lambda r: check(r, args.base, args.timeout), rows))

    with open(args.out, "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(results[0].keys()))
        w.writeheader()
        w.writerows(results)
    counts = {}
    for r in results:
        counts[r["result"]] = counts.get(r["result"], 0) + 1
    for k, v in sorted(counts.items(), key=lambda kv: -kv[1]):
        print(f"{v:6d}  {k}")
    bad = [r for r in results if r["result"] not in ("ok", "gone_ok")]
    for r in bad[:20]:
        print(f"  {r['result']:15s} {r['old_url']} -> {r['final_url']} [{r['codes']}] expected {r['expected']}")
    print(f"{len(results) - len(bad)}/{len(results)} OK -> {args.out}")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
];

export default skills;
