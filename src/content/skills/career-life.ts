import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "ats-resume-optimizer",
    title: "ATS Resume Optimizer",
    category: "career-life",
    tagline: "Tailor your CV to one job: keyword gaps, ATS-breaking layouts and quantified bullets — without inventing anything.",
    description: "Tailors a CV or resume to a specific job posting so it parses cleanly in applicant tracking systems and ranks on recruiter keyword searches. Scores keyword coverage (must-have vs nice-to-have), flags ATS-hostile formatting such as tables, columns, text boxes, images and header-only contact details, and rewrites bullets with quantified impact using only facts the user confirms. Use when the user asks to tailor a CV, beat the ATS, find missing keywords, or rewrite resume bullets for a job.",
    tools: ["Microsoft Word", "Google Docs", "Python"],
    tags: ["resume", "cv", "ats", "job search", "keywords", "career"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-code", "claude-api"],
    outcomes: ["Keyword gap report: must-have and nice-to-have terms matched or missing", "List of ATS-breaking formatting issues with fixes", "Tailored single-column CV with quantified bullets", "Before/after keyword coverage", "Honest gap note for skills you don't have yet"],
    examplePrompts: ["Tailor my CV to this Marketing Data Analyst posting and tell me what keywords I'm missing.", "Will my resume pass the ATS? It's a two-column Canva template.", "Rewrite my experience bullets with numbers, but don't make anything up."],
    publishedAt: "2026-12-15",
    trending: true,
    body: `# ATS Resume Optimizer

Tailor one CV to one job posting so it survives the applicant tracking system (ATS) parse, ranks on the recruiter's keyword search, and still reads well to a human in a 30-second skim. Never invent experience: every keyword you add must be backed by something the user actually did.

## When to use
- "Tailor my CV/resume to this job", "will my resume pass the ATS?", "what keywords am I missing?", "rewrite my bullets with numbers".
- The user has a CV (.docx, .md, .txt, or pasted text) and a specific posting. For a generic "improve my CV" with no target role, ask for one or two target postings first: tailoring without a target is guesswork.

## Inputs to gather
1. The CV file or text. If it is a PDF, ask for the .docx or paste the text (PDF layout cannot be checked reliably).
2. The full job posting text, including the requirements and nice-to-have lists.
3. Target country/market (US "resume" 1–2 pages, no photo; UK/IE "CV" 2 pages; parts of Europe accept a photo but ATS ignores it).
4. Facts behind the gaps: for each missing must-have keyword, ask "Have you done this? Where, how big, what result?" Collect numbers: team size, volumes, %, money, time saved, frequency.
5. Anything the user must not disclose (current employer confidential, gaps they prefer to explain in person).

## Workflow
1. **Run the checker** (when you can run code):
   \`\`\`bash
   python scripts/ats_check.py --cv cv.docx --job posting.txt --ignore "Company Name" --out gap-report.md --json gap.json
   \`\`\`
   It extracts the posting's weighted terms (requirements count double), matches them in the CV with simple stemming and known synonyms (JS/JavaScript, GA4/Google Analytics, K8s/Kubernetes…), and flags ATS-hostile formatting: tables, text boxes, multi-column sections, images, contact details in headers/footers, missing standard headings, few quantified bullets. Without code, do the same by hand: list 15–25 terms from the posting, tag must-have vs nice-to-have, and search the CV for each.
2. **Read the coverage honestly.** The percentage is a proxy, not any vendor's score. Decision rules:
   - Must-have coverage below 60% → the CV needs real restructuring, not sprinkling.
   - A must-have the user genuinely lacks (e.g. Tableau when they only used Power BI) → do NOT add it as a skill. Use the closest truthful bridge ("Power BI dashboards (transferable to Tableau)") and tell the user to address it in the cover letter.
   - Ignore generic terms the checker marks low-signal (data, campaign) unless the posting's exact phrase matters ("data storytelling").
3. **Fix formatting first** (a perfect keyword match is worthless if the parser drops the section):
   - Single column; no tables, text boxes, skill bars, icons or photos carrying information.
   - Name, email, phone, city and LinkedIn URL as plain body text at the top, never only in the Word header.
   - Standard headings: Summary, Experience (or Work Experience), Skills, Education, Certifications.
   - Dates in one consistent format ("Mar 2023 – Present"); job title and employer on their own line.
   - Export as .docx unless the posting asks for PDF; text-based PDF is acceptable for most modern systems, scanned/image PDF is not.
4. **Mirror the posting's exact wording** where truthful: if the posting says "A/B testing", write "A/B testing", not only "experiments". Put the 5–8 most important must-haves in three places: Summary, Skills, and at least one Experience bullet that shows them in use. A keyword only in the Skills list is weak evidence for a human reader.
5. **Rewrite bullets** with the formula in \`templates/bullet-rewrite.md\`: strong verb + what + scale/tool + measurable result. Rules:
   - One line, max two; 3–6 bullets for recent roles, 1–3 for roles older than ~8 years.
   - Lead with outcomes the posting cares about; drop duties ("Responsible for…", "Helped with…").
   - Every number must come from the user. If they do not know, use honest scale words ("weekly", "for 6 markets", "≈") or leave it out; never fabricate.
   - Aim for at least 50% of bullets with a number.
6. **Write the Summary** (2–3 lines): target title from the posting + years + top 3 must-haves the user really has + one proof point.
7. **Skills section**: group as "Analytics: SQL (window functions, CTEs), Python (pandas)…"; list tools by their official names; drop outdated or irrelevant ones (MS Paint, "Internet").
8. **Re-run the checker** on the rewritten CV and report before/after coverage and remaining gaps.
9. **Hand over** the tailored CV plus a short gap note: which must-haves remain uncovered and how to handle each (cover letter, quick course, interview story).

## Output format
\`\`\`
## Tailored CV — [Target role], [Company]
[full CV text, single column, plain headings]

## What changed
| Area | Before | After | Why |
|---|---|---|---|

## Keyword coverage
Before: [x]% (must-have a/b) → After: [y]% (must-have c/d)
Still missing (not claimed, because you haven't done it): [list] → how to address

## Formatting fixes
- [each flag and what was done]

## Questions I still need answered
- [numbers or facts that would strengthen specific bullets]
\`\`\`

## Quality checklist
- [ ] Every added keyword traces to a fact the user confirmed; nothing invented.
- [ ] No tables, columns, text boxes, images or header-only contact details remain.
- [ ] Standard section headings; consistent date format; titles and employers on separate lines.
- [ ] Top must-haves appear in Summary, Skills and at least one bullet each.
- [ ] At least half the bullets carry a real number; none start with "Responsible for".
- [ ] Spelling of tools matches the posting (PostgreSQL, Power BI, Google Analytics 4).
- [ ] Length fits the market (1–2 pages); oldest roles condensed.
- [ ] Before/after coverage reported, with honest caveat that it is a heuristic.

## Pitfalls to avoid
- Keyword stuffing or white-text keywords: recruiters read the parsed text and it looks like cheating.
- Claiming a tool because it is "similar": it collapses in the first technical interview.
- Promising a "95% ATS score": no universal score exists; each ATS and each recruiter search differs.
- Creative layouts from templates (two columns, sidebars, skill bars) — they look good and parse badly.
- Acronym only or full form only: include both once ("Google Analytics 4 (GA4)") so either search matches.
- Rewriting the whole career around one posting so it no longer reads as the same person on LinkedIn.

## Example
**Input:** a Marketing Analyst CV (.docx, contact details in the Word header, skills in a 2-column table, heading "My Journey") and a Marketing Data Analyst posting asking for SQL, BigQuery, Tableau, GA4, A/B testing, stakeholder management.

**Checker:** coverage 26%, must-have 6/22, 9 formatting flags (table, header contact, image, non-standard heading, 1/8 quantified bullets).

**Rewrite (excerpt):**
- Before: "Worked on email campaigns and landing page tests with the CRM team"
- After: "Designed and analysed 12 A/B tests on email subject lines and landing pages with the CRM team, lifting email click-through from 2.1% to 2.6%" — numbers supplied by the user in answer to step 4.

Tableau stays uncovered: the user has only used Power BI, so the CV says "Power BI dashboards" and the gap note suggests a line in the cover letter.
`,
    files: [
      { path: "scripts/ats_check.py", content: `#!/usr/bin/env python3
"""ATS keyword-coverage and formatting check for a CV against one job posting.

Standard library only. Reads the CV as .txt, .md or .docx and the posting as .txt or .md.

    python scripts/ats_check.py --cv cv.docx --job posting.txt
    python scripts/ats_check.py --cv cv.md --job posting.txt --top 30 --out gap-report.md --json gap.json

What it measures (a heuristic proxy, NOT the score of any specific ATS vendor):
  * keyword coverage: which important terms of the posting appear in the CV, weighted
    (terms found in the requirements part of the posting count double = "must-have");
  * ATS-hostile formatting: tables, text boxes, multiple columns, images, content in
    headers/footers (docx), pipe tables / images / icon bullets (md/txt);
  * basics: contact details, standard section headings, length, quantified bullets.
"""
import argparse
import json
import re
import sys
import zipfile
from collections import Counter
from pathlib import Path

STOP = set("""a about above after again all also an and any are as at be been being below between both but by can
could did do does doing during each either etc every few for from further had has have having here how i if in into
is it its itself just least less like may me might more most must my no nor not of off on once only or other our out
over own per plus same shall should so some such than that the their them then there these they this those through
to too under until up upon us use used using very via was we well were what when where which while who whom why will
with within would you your yours ideally strong excellent good great proven ability able experience experienced years advanced basic clear similar hands-on proficiency proficient
fluent fluency comfortable confident strong-willed relevant practical previous prior
year role team teams work working including include includes etc. join looking help new key across based level
within day days week weeks month months others own make making ensure plus nice bonus preferred required requirements
responsibilities responsible candidate candidates company opportunity position apply job skills skill knowledge
understanding familiarity solid deep demonstrated track record minimum least degree equivalent related field""".split())

# Variants that should count as the same keyword (normalised form -> alternatives).
SYNONYMS = {
    "javascript": ["js"], "typescript": ["ts"], "postgresql": ["postgres"], "kubernetes": ["k8s"],
    "machine learning": ["ml"], "artificial intelligence": ["ai"], "user experience": ["ux"],
    "search engine optimization": ["seo"], "customer relationship management": ["crm"],
    "key performance indicators": ["kpis", "kpi"], "microsoft excel": ["excel", "ms excel"],
    "power bi": ["powerbi"], "google analytics": ["ga4"], "continuous integration": ["ci/cd", "ci"],
    "amazon web services": ["aws"], "project management": ["project manager", "managed projects"],
    "stakeholder management": ["stakeholders"], "a/b testing": ["ab testing", "split testing", "a/b tests"],
}

REQ_HEAD = re.compile(r"(requirement|qualification|must have|must-have|you have|you bring|what you.ll need|"
                      r"who you are|essential|skills|profile|about you)", re.I)
NICE_HEAD = re.compile(r"(nice to have|nice-to-have|bonus|preferred|desirable|plus)", re.I)
OTHER_HEAD = re.compile(r"(about us|benefits|perks|what we offer|why join|salary|our values|equal opportunit)", re.I)

STD_SECTIONS = {
    "experience": r"(work |professional )?experience|employment( history)?|work history",
    "education": r"education|academic",
    "skills": r"(technical |core |key )?skills|competencies|tools",
    "summary": r"summary|profile|about( me)?",
}


def read_docx(path):
    """Return (text, formatting_flags) for a .docx without third-party libraries."""
    flags = []
    with zipfile.ZipFile(path) as z:
        names = z.namelist()
        doc = z.read("word/document.xml").decode("utf8", "ignore")
        paras = re.findall(r"<w:p[ >].*?</w:p>", doc, re.S)
        lines = []
        for p in paras:
            t = "".join(re.findall(r"<w:t[^>]*>([^<]*)</w:t>", p))
            if re.search(r"<w:numPr>|<w:pStyle w:val=\\"List", p):
                t = "- " + t  # Word list paragraph: count it as a bullet
            lines.append(t)
        text = "\\n".join(lines)
        n_tbl = len(re.findall(r"<w:tbl>", doc))
        if n_tbl:
            flags.append(("high", f"{n_tbl} table(s): many ATS parsers read tables cell by cell or skip them; use plain lines."))
        if "<w:txbxContent" in doc:
            flags.append(("high", "Text box(es) found: content inside text boxes is often not extracted at all."))
        cols = [int(n) for n in re.findall(r'<w:cols [^>]*w:num="(\\d+)"', doc)]
        if cols and max(cols) > 1:
            flags.append(("high", f"{max(cols)}-column layout: parsers can interleave the columns line by line."))
        n_img = len(re.findall(r"<w:drawing>|<w:pict>", doc))
        if n_img:
            flags.append(("medium", f"{n_img} image/graphic(s) (photo, icons, skill bars): invisible to the parser; keep text equivalents."))
        for part in [n for n in names if re.match(r"word/(header|footer)\\d*\\.xml", n)]:
            t = "".join(re.findall(r"<w:t[^>]*>([^<]*)</w:t>", z.read(part).decode("utf8", "ignore"))).strip()
            if t:
                flags.append(("high", f"Text in {part.split('/')[-1].split('.')[0]} ('{t[:50]}'): many parsers ignore headers/footers; move contact details into the body."))
    return text, flags


def read_text(path):
    raw = Path(path).read_text(encoding="utf8", errors="ignore")
    flags = []
    if re.search(r"^\\s*\\|.*\\|\\s*$", raw, re.M):
        flags.append(("high", "Markdown/pipe table detected: export as plain lines, not a table."))
    if re.search(r"!\\[[^\\]]*\\]\\([^)]*\\)|<img\\b", raw):
        flags.append(("medium", "Image reference detected: images are not read by ATS parsers."))
    icons = re.findall(r"[\\u2600-\\u27BF\\U0001F300-\\U0001FAFF\\u25A0-\\u25FF]", raw)
    if len(icons) >= 3:
        flags.append(("low", f"{len(icons)} icon/symbol characters (e.g. '{icons[0]}'): use '-' or standard bullets."))
    if re.search(r"\\S\\t+\\S.*\\t+\\S", raw) or re.search(r"\\S {6,}\\S", raw):
        flags.append(("medium", "Wide tab/space gaps inside lines suggest side-by-side columns."))
    return raw, flags


def norm(s):
    s = s.lower().replace("\\u2019", "'")
    s = re.sub(r"[^a-z0-9+#./\\-' ]+", " ", s)
    return re.sub(r"\\s+", " ", s).strip()


def stem(w):
    for suf in ("ing", "ed", "es", "s"):
        if len(w) > 4 and w.endswith(suf):
            return w[: -len(suf)]
    return w


def tokens(s):
    return [t.strip(".-/'") for t in norm(s).split() if t.strip(".-/'")]


def stem_phrase(p):
    return " ".join(stem(w) for w in p.split())


def posting_sections(text):
    """Tag each line of the posting as req / nice / other / body."""
    out, cur = [], "body"
    for line in text.splitlines():
        s = line.strip()
        short = len(s) < 60 and (s.endswith(":") or s.startswith("#") or s.isupper() or not s.endswith("."))
        if s and short and not s.startswith(("-", "*", "\\u2022")):
            if NICE_HEAD.search(s):
                cur = "nice"
            elif OTHER_HEAD.search(s):
                cur = "other"
            elif REQ_HEAD.search(s):
                cur = "req"
        out.append((cur, s))
    return out


# Real but low-signal single words: they still count, with less weight.
GENERIC = {"data", "ads", "email", "campaign", "campaigns", "management", "analysis", "tools", "business",
           "digital", "reporting", "performance", "insights", "customer", "customers", "product", "products"}

SPLIT_WORDS = {"and", "or", "with", "for", "in", "of", "to", "across", "into", "on", "against", "from",
               "at", "as", "by", "using", "via", "e.g", "eg", "i.e", "ie", "such", "like", "including"}


def chunks(line):
    """Split a line into phrase chunks at punctuation and connector words (no n-gram crosses them)."""
    out = []
    for part in re.split(r"[,;:()\\[\\]|]|\\s[-\\u2013\\u2014]\\s", line):
        cur = []
        for t in tokens(part):
            if t in SPLIT_WORDS:
                if cur:
                    out.append(cur)
                cur = []
            else:
                cur.append(t)
        if cur:
            out.append(cur)
    return out


def candidate_terms(job_text, top, ignore=()):
    weights, counts, where = Counter(), Counter(), {}
    for sec, line in posting_sections(job_text):
        if sec == "other" or not line:
            continue
        mult = 2.0 if sec == "req" else 1.0
        for ch in chunks(line.lstrip("-*\\u2022 ")):
            while ch and ch[0] in STOP:
                ch = ch[1:]
            while ch and ch[-1] in STOP:
                ch = ch[:-1]
            for n in (1, 2, 3):
                for i in range(len(ch) - n + 1):
                    gram = ch[i : i + n]
                    if any(g in STOP or g.isdigit() or re.search(r"\\d", g) and not re.search(r"[a-z]", g) for g in gram):
                        continue
                    if n == 1 and len(gram[0]) < 3 and not re.search(r"[+#]", gram[0]):
                        continue
                    term = " ".join(gram)
                    if any(ig and (ig in term or term in ig) for ig in ignore):
                        continue
                    low = 0.4 if n == 1 and term in GENERIC else 1.0
                    weights[term] += mult * low * (1.0 + 0.5 * (n - 1))
                    counts[term] += 1
                    if sec in ("req", "nice"):
                        where.setdefault(term, set()).add(sec)
    for canon, alts in SYNONYMS.items():  # fold known variants into the canonical term
        for a in alts:
            if a in weights:
                weights[canon] += weights.pop(a)
                counts[canon] += counts.pop(a)
                where.setdefault(canon, set()).update(where.pop(a, set()))
    # a shorter term that never occurs outside a longer kept phrase is represented by that phrase
    for term in list(weights):
        longer = [c for c in weights if c != term and (" " + term + " ") in (" " + c + " ")]
        if any(counts[c] >= counts[term] for c in longer):
            weights.pop(term)
    # single-occurrence phrases outside the requirements are noise
    for term in list(weights):
        if " " in term and counts[term] < 2 and "req" not in where.get(term, set()) and "nice" not in where.get(term, set()):
            weights.pop(term)
    ranked = sorted(weights.items(), key=lambda kv: (-kv[1], kv[0]))[:top]
    result = []
    for term, w in ranked:
        secs = where.get(term, set())
        tier = "must-have" if "req" in secs else ("nice-to-have" if "nice" in secs else "context")
        result.append({"term": term, "weight": round(w, 1), "tier": tier})
    return result


def count_in(cv_norm_stemmed, term):
    """Count distinct mentions of a term or its known variants (overlapping matches count once)."""
    spans = []
    for v in [term] + SYNONYMS.get(term, []):
        pat = r"(?<![a-z0-9])" + re.escape(stem_phrase(v)) + r"[a-z]*(?![a-z0-9])"
        spans += [m.span() for m in re.finditer(pat, cv_norm_stemmed)]
    spans.sort()
    total, end = 0, -1
    for s, e in spans:
        if s >= end:
            total += 1
        end = max(end, e)
    return total


def basics(cv_text):
    issues, info = [], {}
    lines = [l.strip() for l in cv_text.splitlines() if l.strip()]
    words = len(cv_text.split())
    info["words"] = words
    if words < 300:
        issues.append(("medium", f"Only {words} words: likely too thin to cover the posting's keywords."))
    elif words > 1100:
        issues.append(("low", f"{words} words: over ~2 pages; trim older or irrelevant roles."))
    if not re.search(r"[\\w.+-]+@[\\w-]+\\.[\\w.]+", cv_text):
        issues.append(("high", "No email address found in the body text."))
    if not re.search(r"\\+?\\d[\\d ().-]{7,}\\d", cv_text):
        issues.append(("medium", "No phone number found in the body text."))
    heads = [l for l in lines if len(l) < 40]
    for key, pat in STD_SECTIONS.items():
        if not any(re.fullmatch(r"[#\\s]*(" + pat + r")[:\\s]*", h, re.I) for h in heads):
            sev = "low" if key == "summary" else "medium"
            issues.append((sev, f"No standard '{key.title()}' heading: parsers map sections by conventional names."))
    bullets = [l for l in lines if re.match(r"^([-*\\u2022\\u25aa\\u25cf]|\\d+\\.)\\s+", l)]
    quant = [b for b in bullets if re.search(r"\\d", b)]
    info["bullets"] = len(bullets)
    info["quantified_bullets"] = len(quant)
    if bullets and len(quant) / len(bullets) < 0.4:
        issues.append(("medium", f"Only {len(quant)}/{len(bullets)} bullets contain a number: add scale, % or time where true."))
    return issues, info


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--cv", required=True, help="CV file: .docx, .md or .txt")
    ap.add_argument("--job", required=True, help="job posting: .txt or .md")
    ap.add_argument("--top", type=int, default=25, help="number of posting terms to check (default 25)")
    ap.add_argument("--out", help="write a markdown gap report here")
    ap.add_argument("--json", help="write machine-readable results here")
    ap.add_argument("--ignore", default="", help="comma-separated terms to skip, e.g. the company name")
    a = ap.parse_args()

    cv_path = Path(a.cv)
    if cv_path.suffix.lower() == ".docx":
        cv_text, fmt = read_docx(cv_path)
    elif cv_path.suffix.lower() in (".txt", ".md", ".markdown"):
        cv_text, fmt = read_text(cv_path)
    else:
        sys.exit("CV must be .docx, .md or .txt (export a PDF to .docx or copy its text to .txt first)")
    job_text = Path(a.job).read_text(encoding="utf8", errors="ignore")

    terms = candidate_terms(job_text, a.top, [norm(x) for x in a.ignore.split(",") if x.strip()])
    cv_ns = " " + " ".join(stem(t) for t in tokens(cv_text)) + " "
    for t in terms:
        t["cv_count"] = count_in(cv_ns, t["term"])
    tier_w = {"must-have": 2.0, "nice-to-have": 1.0, "context": 0.5}
    tot = sum(tier_w[t["tier"]] for t in terms) or 1
    got = sum(tier_w[t["tier"]] for t in terms if t["cv_count"])
    coverage = round(100 * got / tot)
    must = [t for t in terms if t["tier"] == "must-have"]
    must_hit = [t for t in must if t["cv_count"]]
    b_issues, info = basics(cv_text)
    flags = fmt + b_issues
    order = {"high": 0, "medium": 1, "low": 2}
    flags.sort(key=lambda f: order[f[0]])

    print(f"CV: {cv_path.name} ({info['words']} words)   Posting: {Path(a.job).name}")
    print(f"Weighted keyword coverage: {coverage}%   must-have: {len(must_hit)}/{len(must)}   "
          f"quantified bullets: {info['quantified_bullets']}/{info['bullets']}")
    print("\\nterm                              tier          in CV")
    for t in terms:
        mark = "ok" if t["cv_count"] else "MISSING"
        print(f"  {t['term'][:32]:<32}  {t['tier']:<12}  {t['cv_count']:>2}  {mark}")
    print(f"\\nFormatting / structure flags: {len(flags)}")
    for sev, msg in flags:
        print(f"  [{sev.upper():<6}] {msg}")

    missing = [t for t in terms if not t["cv_count"]]
    if a.out:
        r = [f"# ATS gap report: {cv_path.name} vs {Path(a.job).name}", "",
             f"**Weighted keyword coverage: {coverage}%** (must-have {len(must_hit)}/{len(must)}; "
             f"quantified bullets {info['quantified_bullets']}/{info['bullets']}). Heuristic proxy, not a vendor score.", "",
             "## Missing keywords (add only where truthful)", "", "| Term | Tier | Weight |", "|---|---|---|"]
        r += [f"| {t['term']} | {t['tier']} | {t['weight']} |" for t in missing] or ["| none | | |"]
        r += ["", "## Matched keywords", "", ", ".join(f"{t['term']} ({t['cv_count']})" for t in terms if t["cv_count"]) or "none",
              "", "## Formatting and structure flags", ""]
        r += [f"- **{s.upper()}** {m}" for s, m in flags] or ["- none"]
        Path(a.out).write_text("\\n".join(r) + "\\n", encoding="utf8")
        print(f"\\nwrote {a.out}")
    if a.json:
        Path(a.json).write_text(json.dumps({"coverage": coverage, "must_have": [len(must_hit), len(must)],
                                            "terms": terms, "flags": [{"severity": s, "message": m} for s, m in flags],
                                            **info}, indent=2), encoding="utf8")
        print(f"wrote {a.json}")


if __name__ == "__main__":
    main()
` },
      { path: "templates/bullet-rewrite.md", content: `# Bullet rewrite worksheet

Formula: **Verb + what you did + scale / tool + measurable result (+ for whom)**

| Original bullet | Which posting keyword it proves | Facts to ask the user | Rewritten bullet |
|---|---|---|---|
| Responsible for weekly reporting | reporting automation, Python | How long did it take before/after? Which tool? | Automated the weekly campaign report in Python, cutting prep from 6 h to 1 h |
| | | | |

## Strong verbs by intent
- Built / created: built, designed, launched, implemented, set up, developed
- Improved: increased, reduced, cut, accelerated, streamlined, consolidated
- Led: led, coordinated, owned, managed, mentored, trained
- Analysed: analysed, modelled, forecast, segmented, tested, audited
- Persuaded: presented, negotiated, secured, convinced, won

## Numbers you can usually find (ask, never invent)
- Volume: records, customers, tickets, campaigns, markets, SKUs per week/month
- Money: budget managed, revenue influenced, cost saved (ranges are fine: "≈ £40k")
- Time: hours saved, turnaround before → after, deadline met
- Quality: error rate, satisfaction score, conversion or click-through change
- Scope: team size, number of stakeholders, countries, products

## Red-flag openers to replace
"Responsible for", "Helped with", "Worked on", "Involved in", "Duties included", "Tasked with"

## Length rules
- One line ideal, two maximum
- 3–6 bullets for recent roles, 1–3 for roles older than about 8 years
- At least half of all bullets contain a real number
` },
    ],
  },
  {
    slug: "cover-letter-writer",
    title: "Cover Letter Writer",
    category: "career-life",
    tagline: "Cover letters that could only be sent to one company: specific hook, two proofs, honest gap, zero clichés.",
    description: "Writes specific, non-generic cover letters and application emails from a CV and a job posting: a company-specific hook, two quantified proofs mapped to the posting's must-haves, an honest bridge for the main gap and a concrete close. Lints the draft for length, 18 cliché patterns, leftover placeholders, company mentions, numbers and self-focus. Use when the user asks to write, rewrite or review a cover letter, motivation letter or short application email.",
    tools: ["Microsoft Word", "Google Docs", "Python"],
    tags: ["cover letter", "job application", "writing", "career", "job search"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-code", "claude-api"],
    outcomes: ["Paste-ready cover letter (250-400 words) or application email", "Must-have to proof mapping", "Lint report: clichés, placeholders, specificity", "Notes on what to verify before sending"],
    examplePrompts: ["Write a cover letter for this job using my CV.", "My cover letter sounds generic, can you fix it?", "Short application email for this posting, max 150 words."],
    publishedAt: "2026-12-15",
    trending: true,
    body: `# Cover Letter Writer

Write a cover letter that could only have been sent to this one company for this one role: a specific hook, two pieces of quantified proof mapped to the posting's must-haves, an honest bridge for the biggest gap, and a concrete close. Then lint it for clichés, placeholders and missing specifics before handing it over.

## When to use
- "Write a cover letter for this job", "make my cover letter less generic", "review my motivation letter", "short application email for this posting".
- Inputs are a CV (or a list of achievements) plus a job posting. Works for a classic one-page letter, a 120–180-word application email, or a LinkedIn/Easy Apply note (same structure, compressed).

## Inputs to gather
1. The CV text and the full posting (with requirements). Without the posting, ask for it: a letter without it is generic by construction.
2. Company facts the user knows or can verify: product they use, recent launch, market, values they actually relate to. Do not invent news about the company; if browsing is available, verify; otherwise use only what is in the posting or what the user says.
3. Hiring manager name if known; language and country (letter conventions differ: US is shorter and direct; French/German letters are more formal with full addresses).
4. The one or two achievements the user is proudest of, with numbers.
5. Constraints: word limit from the application form, tone (formal/neutral/warm), anything to avoid mentioning.

## Workflow
1. **Map the posting.** Extract its top 3 must-haves and one "how we work" trait (pace, autonomy, collaboration). Write them down in the posting's exact words.
2. **Pick evidence.** For each must-have, choose the strongest CV fact: verb + scale + number. Prefer two different contexts (two employers or a job plus a project) so the reader sees a pattern, not a one-off. If no fact exists for a must-have, mark it as a gap — never invent.
3. **Find the hook.** One concrete, verifiable detail about the company connected to the role ("You sell in 6 European markets, so attribution across Meta and Google spend gets messy fast"). Rule: if the first sentence would still be true after swapping the company name, rewrite it.
4. **Draft with \`templates/cover-letter.md\`**: hook → proof 1 → proof 2 → gap bridge (optional) → specific close. Targets: 250–400 words (letter) or 120–180 (email); 3–5 paragraphs; company named 1–3 times; at least 2 numbers.
5. **Voice rules.**
   - Show, don't label: replace "detail-oriented" with the example that proves it.
   - Fewer than ~45% of sentences start with "I" or "My": open sentences with the company's need or the result.
   - Mirror 3–6 posting terms naturally (the letter may be keyword-screened too), never as a list.
   - Sentences under 35 words; no exclamation marks; no flattery ("your amazing company").
6. **Handle the gap honestly** in one or two sentences: closest experience + concrete step ("I've built 14 Power BI dashboards and finished Tableau's free training tracks this month"). Only if the step is true.
7. **Lint** (when you can run code):
   \`\`\`bash
   python scripts/lint_letter.py --letter letter.md --company "Northwind Outdoor" --posting posting.txt
   \`\`\`
   It reports FAIL/WARN/PASS for length, paragraphs, 18 cliché patterns with line numbers, unfilled placeholders like [Company], company mentions, quantified facts, "I"-sentence ratio, long sentences and how many recurring posting terms the letter uses. Rewrite until there is no FAIL; justify any remaining WARN. Without code, check the same list by hand.
8. **Deliver** the letter plus a 3-line note: which must-haves it proves, which gap it bridges, and what the user should verify (names, facts about the company).

## Output format
\`\`\`
[Letter, ready to paste — salutation to sign-off with contact line]

---
Proves: [must-have 1] (example), [must-have 2] (example)
Bridges: [gap] → [how]
Check before sending: [facts/names to verify]
Lint: [x] FAIL, [y] WARN — [remaining WARN explained]
\`\`\`

## Quality checklist
- [ ] First sentence fails the swap test (would not work for another company).
- [ ] Two must-haves proved with numbers taken from the CV or the user, nothing invented.
- [ ] No cliché, no placeholder, no "I am writing to apply", no "To whom it may concern".
- [ ] Company named 1–3 times; hiring manager or team named when known.
- [ ] Gap addressed only with true facts, in at most two sentences.
- [ ] Length within the target; fits one page; plain formatting.
- [ ] Close proposes a specific next step.
- [ ] Lint shows 0 FAIL.

## Pitfalls to avoid
- Retelling the CV chronologically: pick two proofs, the CV holds the rest.
- Fake specificity: inventing a company initiative or quoting the CEO. Use the posting or facts the user confirms.
- Over-apologising for gaps or mentioning salary, visas or reasons for leaving unless asked.
- Copying the posting's sentences: mirror key terms, not whole lines.
- One letter template mass-sent with the name swapped: the hook paragraph must be rewritten each time.
- AI-sounding filler ("In today's fast-paced world", "I am thrilled") — the lint catches the common ones; read aloud for the rest.

## Example
**Input:** CV of a marketing analyst (SQL, Power BI, 12 email A/B tests, reporting automation 6 h → 1 h) and a Marketing Data Analyst posting from a demo outdoor retailer selling in 6 markets (SQL, BigQuery, Tableau, GA4, A/B testing, stakeholders).

**Draft lint before:** 123 words, 19 FAIL (Dear Sir or Madam, passionate, team player, [Company] placeholder, company never named), 3 WARN.

**Rewritten opening:** "Selling the same tent in six European markets means every campaign question has six answers, and the Marketing Data Analyst role is about making those answers agree. That is the work I have been doing at Fellbrook Travel since 2023." Proof 1 = report automation (6 h → 1 h, SQL + pandas); proof 2 = 15 A/B tests (click-through 2.1% → 2.6%).

**Lint after:** 243 words, 0 FAIL, 0 WARN; Tableau addressed as a gap bridge in paragraph 4 (14 Power BI dashboards on the same channels).
`,
    files: [
      { path: "scripts/lint_letter.py", content: `#!/usr/bin/env python3
"""Lint a cover letter: length, cliches, placeholders, self-focus, and company-specific detail.

Standard library only.

    python scripts/lint_letter.py --letter letter.md --company "Northwind Outdoor"
    python scripts/lint_letter.py --letter letter.md --company "Northwind Outdoor" --posting posting.txt --json lint.json

Exit code 0 = no FAIL, 1 = at least one FAIL (handy in a loop: rewrite until it passes).
"""
import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

# (pattern, why it hurts). Case-insensitive, matched on the letter text.
CLICHES = [
    (r"i am writing to (apply|express)", "Opening that wastes the first line; start with why this company/role."),
    (r"to whom it may concern", "Impersonal salutation; use the hiring manager's name or 'Dear [Team] hiring team'."),
    (r"i am (very |extremely )?(excited|thrilled|passionate) (to|about)", "Unproven enthusiasm; show it with a specific detail instead."),
    (r"\\bpassion(ate)? (for|about)\\b", "Everyone claims passion; replace with evidence."),
    (r"\\b(team player|hard[- ]working|detail[- ]oriented|self[- ]starter|go[- ]getter|results[- ]driven|dynamic)\\b", "Self-applied adjective; prove it with an example."),
    (r"think outside the box", "Cliche."),
    (r"\\bperfect (fit|candidate|match)\\b", "Claiming fit instead of demonstrating it."),
    (r"\\b(i believe|i feel|i think) (that )?i (would be|am|could be)", "Hedged self-assessment; state the evidence."),
    (r"(please )?(find|see) (attached|enclosed) my (resume|cv)", "Filler; the CV is attached anyway."),
    (r"thank you for (your )?(time and )?consideration", "Stock close; end with a concrete next step instead (optional to keep one short thanks)."),
    (r"\\bi look forward to hearing from you\\b", "Stock close; propose a next step."),
    (r"\\bwear many hats\\b", "Cliche."),
    (r"\\bfast[- ]paced environment\\b", "Echoing posting boilerplate."),
    (r"\\b(proven track record|strong work ethic|excellent communication skills)\\b", "Resume-speak with no proof."),
    (r"\\bleverag(e|ing) my\\b", "Jargon; say what you will do."),
    (r"\\bsynerg", "Jargon."),
    (r"\\bwould be a great addition\\b", "Claim instead of evidence."),
    (r"\\bdear sir or madam\\b", "Outdated, impersonal salutation."),
]
PLACEHOLDER = re.compile(r"\\[[^\\]]{2,40}\\]|\\{[^}]{2,40}\\}|<[^>]{2,40}>|\\bXXX+\\b|\\bcompany name\\b|\\bhiring manager name\\b", re.I)
STOP = set("""a an and the of to in for on with at by from as or is are be been this that these those it its our your you we
they their i me my will would can could should may might must have has had do does did not no so than then there here
about into over under after before more most very also just only such other each all any both role job team work
company candidate experience years position opportunity apply skills ability strong including
what who you'll we're offer join looking help across""".split())


def words(t):
    return re.findall(r"[A-Za-z][A-Za-z'+#-]*", t)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--letter", required=True)
    ap.add_argument("--company", required=True, help="company name as it should appear")
    ap.add_argument("--posting", help="job posting text: checks the letter uses its specific terms")
    ap.add_argument("--min-words", type=int, default=220)
    ap.add_argument("--max-words", type=int, default=400)
    ap.add_argument("--json")
    a = ap.parse_args()

    raw = Path(a.letter).read_text(encoding="utf8")
    text = re.sub(r"^#+\\s.*$", "", raw, flags=re.M)  # ignore markdown headings
    lines = raw.splitlines()
    wc = len(words(text))
    signoff = re.compile(r"^\\s*(dear|hi|hello|kind regards|best regards|regards|sincerely|yours|best wishes|many thanks|thanks)\\b", re.I)
    paras = [p for p in re.split(r"\\n\\s*\\n", text.strip()) if len(words(p)) > 6 and not signoff.match(p)]
    sents = [s for s in re.split(r"(?<=[.!?])\\s+", re.sub(r"\\s+", " ", text)) if len(words(s)) > 2]
    results = []  # (level, check, detail)

    def add(level, check, detail):
        results.append((level, check, detail))

    # length
    if wc < a.min_words:
        add("WARN", "length", f"{wc} words (< {a.min_words}): probably too thin to prove fit.")
    elif wc > a.max_words:
        add("FAIL", "length", f"{wc} words (> {a.max_words}): recruiters skim; cut to one page.")
    else:
        add("PASS", "length", f"{wc} words.")
    if not 3 <= len(paras) <= 5:
        add("WARN", "paragraphs", f"{len(paras)} body paragraphs; aim for 3-5 short ones.")
    else:
        add("PASS", "paragraphs", f"{len(paras)} paragraphs.")

    # cliches with line numbers
    hits, spans = [], []
    for pat, why in CLICHES:
        for i, line in enumerate(lines, 1):
            for m in re.finditer(pat, line, re.I):
                if any(j == i and m.start() < e and s < m.end() for j, s, e in spans):
                    continue  # overlaps a phrase already reported
                spans.append((i, m.start(), m.end()))
                hits.append((i, m.group(0), why))
    hits.sort()
    if hits:
        for i, frag, why in hits:
            add("FAIL" if len(hits) > 2 else "WARN", "cliche", f"line {i}: \\"{frag}\\" - {why}")
    else:
        add("PASS", "cliche", "no stock phrases found.")

    # placeholders
    ph = [(i, m.group(0)) for i, l in enumerate(lines, 1) for m in PLACEHOLDER.finditer(l)]
    for i, frag in ph:
        add("FAIL", "placeholder", f"line {i}: unfilled placeholder {frag}")
    if not ph:
        add("PASS", "placeholder", "no template placeholders left.")

    # company specificity
    n_company = len(re.findall(re.escape(a.company), text, re.I))
    if n_company == 0:
        add("FAIL", "company", f"'{a.company}' never named: the letter could go to any employer.")
    elif n_company > 4:
        add("WARN", "company", f"'{a.company}' named {n_company} times; 1-3 reads naturally.")
    else:
        add("PASS", "company", f"'{a.company}' named {n_company} time(s).")

    # evidence: numbers
    nums = re.findall(r"\\b\\d[\\d,.]*\\s?(%|k|m|hours?|h|days?|weeks?|people|markets?|tests?|x)?", text, re.I)
    if len(nums) < 2:
        add("WARN", "evidence", f"{len(nums)} number(s): add 2+ quantified results from the CV.")
    else:
        add("PASS", "evidence", f"{len(nums)} numbers / quantified facts.")

    # self-focus: sentences starting with I
    i_start = sum(1 for s in sents if re.match(r"^(I|I'm|I've|I'd|My)\\b", s.strip()))
    ratio = i_start / max(1, len(sents))
    if ratio > 0.45:
        add("WARN", "self-focus", f"{i_start}/{len(sents)} sentences start with I/My: shift some to the company's problem.")
    else:
        add("PASS", "self-focus", f"{i_start}/{len(sents)} sentences start with I/My.")

    # long sentences
    long = [s for s in sents if len(words(s)) > 35]
    if long:
        add("WARN", "readability", f"{len(long)} sentence(s) over 35 words, e.g. \\"{long[0][:70]}...\\"")

    # posting terms used
    used = missing = []
    if a.posting:
        ptxt = Path(a.posting).read_text(encoding="utf8").lower()
        pw = [w.lower() for w in words(ptxt) if w.lower() not in STOP and len(w) > 3]
        bigr = Counter(" ".join(p) for p in zip(pw, pw[1:]))
        uni = Counter(pw)
        cands = [t for t, c in uni.most_common(60) if c >= 2][:20] + [t for t, c in bigr.most_common(30) if c >= 2][:8]
        low = text.lower()
        used = [t for t in cands if t in low]
        missing = [t for t in cands if t not in low]
        share = len(used) / max(1, len(cands))
        lvl = "PASS" if share >= 0.3 else "WARN"
        add(lvl, "posting-terms", f"{len(used)}/{len(cands)} recurring posting terms used: {', '.join(used[:10])}")

    order = {"FAIL": 0, "WARN": 1, "PASS": 2}
    results.sort(key=lambda r: order[r[0]])
    n_fail = sum(r[0] == "FAIL" for r in results)
    n_warn = sum(r[0] == "WARN" for r in results)
    print(f"{Path(a.letter).name}: {wc} words, {len(paras)} paragraphs, {len(sents)} sentences")
    for lvl, check, detail in results:
        print(f"  {lvl:<4}  {check:<13} {detail}")
    print(f"\\n{n_fail} FAIL, {n_warn} WARN, {len(results) - n_fail - n_warn} PASS")
    if a.json:
        Path(a.json).write_text(json.dumps({"words": wc, "fail": n_fail, "warn": n_warn, "cliches": len(hits),
                                            "company_mentions": n_company, "numbers": len(nums),
                                            "posting_terms_used": used, "posting_terms_missing": missing,
                                            "results": [dict(level=l, check=c, detail=d) for l, c, d in results]}, indent=2))
    sys.exit(1 if n_fail else 0)


if __name__ == "__main__":
    main()
` },
      { path: "templates/cover-letter.md", content: `# Cover letter skeleton (fill every slot from real facts; delete the guidance lines)

Dear [Name of hiring manager, or "[Team] hiring team"],

<!-- 1. HOOK (2-3 sentences). Why THIS company + THIS role, tied to one concrete fact
     about them (a product, a market move, a line from the posting) and the one
     result of yours most relevant to it. No "I am writing to apply". -->
[Company detail you genuinely noticed] + [what it implies for the role] + [your most relevant proof in one line].

<!-- 2. PROOF 1 (3-4 sentences). The posting's #1 must-have. Situation, what you did,
     number. Use the posting's exact wording for the skill. -->
[Must-have #1 in the posting's words]: [specific example with scale and result].

<!-- 3. PROOF 2 (2-4 sentences). Must-have #2 or #3, or the "how you work" requirement
     (stakeholders, autonomy, speed). Different employer or project than proof 1. -->
[Must-have #2]: [example + number]. [What that means for them, one sentence].

<!-- 4. GAP + FIT (optional, 1-3 sentences). Address the one must-have you lack honestly,
     with the bridge: closest experience + how fast you close it. -->
[Gap]: [transferable experience] + [concrete step already taken or planned].

<!-- 5. CLOSE (1-2 sentences). A specific next step, not a stock phrase. -->
[Offer: e.g. "I'd be glad to walk you through the attribution model I built" ].

[Sign-off],
[Full name] · [phone] · [email] · [LinkedIn URL]

---
Targets: 250-400 words · 3-5 paragraphs · company named 1-3 times · 2+ numbers ·
under 45% of sentences starting with "I"/"My" · zero clichés (run scripts/lint_letter.py).
` },
    ],
  },
  {
    slug: "job-interview-coach",
    title: "Job Interview Coach",
    category: "career-life",
    tagline: "Build a STAR story bank, predict the questions, and rehearse with a scored mock interview.",
    description: "Prepares the user for behavioural and motivational job interviews: builds a STAR story bank from their real experience, maps stories to the competencies the role tests, finds gaps, predicts likely and role-specific questions, then runs a mock interview one question at a time with a 7-dimension scoring rubric and one precise fix per answer. Use when the user says they have an interview, asks for a mock interview, or wants help answering tell-me-about-a-time questions.",
    tools: ["Python", "Google Sheets", "Microsoft Excel"],
    tags: ["interview", "star method", "mock interview", "career", "job search", "behavioral questions"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-code", "claude-api"],
    outcomes: ["STAR story bank (CSV) mapped to the role's competencies", "Coverage check with gaps and thin areas", "Likely question list with story and opening line", "Scored mock interview log with fixes", "One-page interview cheat sheet"],
    examplePrompts: ["I have an interview for a Marketing Data Analyst role on Friday, help me prepare.", "Mock interview me with behavioural questions and score my answers.", "Help me turn my experience into STAR stories."],
    publishedAt: "2026-12-15",
    trending: true,
    body: `# Job Interview Coach

Turn the user's real experience into a bank of STAR stories mapped to what the role tests, predict the questions most likely to come up, then run a realistic mock interview with scoring and one precise fix per answer. The goal is calm, specific, quantified answers of 60–120 seconds — not memorised scripts.

## When to use
- "Help me prepare for my interview", "mock interview me for [role]", "how do I answer 'tell me about a time…'", "build my STAR stories", "I have a final round on Friday".
- Behavioural and motivational interviews for any role. For technical rounds (coding, case studies), use this for the behavioural part and point out that technical practice needs its own material.

## Inputs to gather
1. The job posting (or role title + company + seniority) and the interview format if known (phone screen, panel, competency-based, final with the hiring manager).
2. The user's CV or a list of 5–10 achievements, projects, conflicts and mistakes — raw notes are fine.
3. Date of the interview and practice time available (drives how many stories to build: 6–8 for a screen, 8–12 for a final).
4. Their worries ("I ramble", "I go blank on weakness questions", "career gap").
5. Mock interview mode: written answers in chat, or spoken answers transcribed (voice notes / speech-to-text).

## Workflow
1. **Decode the role.** From the posting, list 5–8 competencies the interviewers will probe (e.g. stakeholder management, conflict, failure, data-driven decisions, influence, ownership, prioritisation). Rank them: must-haves in the requirements first; "how we work" values second.
2. **Mine stories.** Ask targeted prompts rather than "tell me your achievements": "When did a number you produced change a decision?", "Who disagreed with you and how did it end?", "What went wrong that you'd do differently?". Aim for 6–10 stories from at least two different jobs/projects.
3. **Write each story in \`templates/story-bank.csv\`** (one row per story). Rules:
   - Situation + Task ≤ 30% of the words; Action 40–60% with "I" verbs; Result with a number or a before/after; failure stories end with what changed afterwards.
   - One story can serve 2–3 competencies, but every must-have competency needs two stories (interviewers ask follow-ups like "another example?").
4. **Check the bank** (when you can run code):
   \`\`\`bash
   python scripts/story_bank_check.py --bank story-bank.csv --competencies "stakeholder management;conflict;failure;data-driven decision;influence;ownership;prioritisation"
   \`\`\`
   It prints a coverage table (GAP = no story, thin = one) and per-story issues: estimated speaking time at 140 wpm, STAR balance, unquantified results, "we" outweighing "I", failure without a lesson. Fix every GAP before practising; turn thin into two stories where possible. Without code, apply the same rules by hand.
5. **Predict questions.** For each competency pick 2 likely questions from \`references/question-bank.md\`, add 3–5 role-specific ones from the posting ("How would you set up attribution across 6 markets?"), and the standard set (tell me about yourself, why us, weakness, salary, your questions). Mark the 5 most likely.
6. **Run the mock interview.** One question at a time; wait for the answer; never answer for the user. After each answer score it with \`references/scoring-rubric.md\` (7 dimensions, /35) and give: score line, the single highest-leverage fix, a rewritten sentence showing the fix, and the follow-up an interviewer would ask. Ask that follow-up about one time in three — real interviewers dig.
7. **Adapt difficulty.** Two answers at 28+ → harder follow-ups (numbers, trade-offs, what others would say). Below 21 → rebuild the story together before moving on.
8. **Close the session** with a one-page cheat sheet: the 5 most likely questions → story ID + opening sentence; 3 questions to ask them; the 2 habits to fix (e.g. "setup too long", "says we").

## Output format
\`\`\`
## Role decode — [Role], [Company]
Competencies probed (ranked): 1. … 2. …

## Story bank
| ID | Title | Competencies | Result (number) | Status |
|---|---|---|---|---|

Coverage: [gaps] · [thin]

## Likely questions
1. [question] → Story [ID] — opening line: "…"

## Mock interview log
Q1: … · Score: Structure 4 · Ownership 3 · Evidence 2 · … = 23/35
Fix: … · Rewrite: "…" · Follow-up: "…"

## Cheat sheet (print this)
\`\`\`

## Quality checklist
- [ ] Every must-have competency has at least two stories; no GAP left.
- [ ] Each story: setup ≤ 30%, action in first person, quantified or concrete result.
- [ ] Nothing invented: numbers and events come from the user; unknown numbers stay approximate and labelled.
- [ ] Questions include role-specific ones, not only generic behavioural ones.
- [ ] Feedback gives one fix per answer, with a rewritten example sentence.
- [ ] Answers target 60–120 seconds spoken.
- [ ] Cheat sheet fits on one page.

## Pitfalls to avoid
- Scripting word-for-word answers: users freeze when they lose the script. Store bullet cues, practise aloud.
- Ten-minute feedback walls after each answer: one fix at a time builds the habit.
- Using the same story for everything: panels compare notes and notice.
- "Weakness" answers that are disguised strengths ("I work too hard"): use a real, non-core weakness plus the routine that manages it.
- Bad-mouthing past employers when explaining why the user is leaving.
- Coaching the user to claim results of the team as their own: credit the team, make the personal role explicit.

## Example
**Input:** posting for a Marketing Data Analyst; four rough stories from the user (report automation, email A/B tests, attribution disagreement, a dashboard nobody used).

**Check:** 7 competencies → 1 GAP (prioritisation), 3 thin (conflict, failure, influence); S3 "Disagreement on attribution" flagged: result has no number, "we" 4× vs "I" 0×, setup 43%; S4 setup 71% with action only 7%.

**Coaching move:** for S3, ask "What exactly did you do before the meeting?" → user: "I rebuilt both claims in one sheet and showed 38% of conversions were double-counted." New action and result lines are drafted in first person with that number; prioritisation gets a new story mined with "Tell me about a week where you had to drop something."
`,
    files: [
      { path: "references/question-bank.md", content: `# Behavioural question bank by competency (pick 2-3 per competency the role needs)

- **Ownership / initiative:** Tell me about something you improved without being asked. When did you go beyond your role?
- **Conflict:** Describe a disagreement with a colleague or manager. How did you resolve it? Tell me about a time you had to work with someone difficult.
- **Failure / mistakes:** Tell me about a time you failed. What is a decision you would make differently today?
- **Stakeholder management / influence:** How did you convince someone senior without authority? Tell me about a time you had to say no to a stakeholder.
- **Prioritisation:** Tell me about a time you had too much to do. How do you decide what to drop?
- **Data-driven decisions:** Describe a decision you changed because of data. When did data and intuition disagree?
- **Leadership:** Tell me about leading a project or a team through a change. How did you develop a junior colleague?
- **Ambiguity:** Describe a project with unclear goals. What did you do first?
- **Customer focus:** Tell me about a time you turned around an unhappy customer.
- **Learning:** What is something you taught yourself recently, and how?

## Standard questions to prepare in every interview
- "Tell me about yourself" (60-90 s: present → past → why this role)
- "Why this company?" (2 specific reasons tied to facts) and "Why are you leaving?" (forward-looking, never negative)
- "What is your biggest weakness?" (real, non-core weakness + what you do about it)
- "Where do you see yourself in a few years?" (growth that fits the role)
- Salary expectations (researched range; country rules on salary-history questions vary)
- Your 3-5 questions for them (team, success in 90 days, biggest challenge, how decisions are made)
` },
      { path: "references/scoring-rubric.md", content: `# Mock interview scoring rubric (score each answer 1-5 on each row)

| Dimension | 1 - weak | 3 - acceptable | 5 - strong |
|---|---|---|---|
| Answers the question | Talks around it or answers a different question | Answers it, but the link is implicit | First sentence answers it directly; story clearly fits |
| Structure (STAR) | No clear sequence; listener gets lost | S-T-A-R present but setup too long | Setup under 30%, action is the core, result explicit |
| Ownership | "We" throughout; own role unclear | Mix of I/we; role mostly clear | Own decisions and actions explicit, team credited fairly |
| Evidence | No numbers, no specifics | One specific or rough number | Concrete metric or before/after plus scale |
| Relevance to role | Generic story | Related to the role | Mirrors a must-have from the posting in its words |
| Reflection | None | Generic lesson ("communication matters") | Specific change in behaviour since, ideally with proof |
| Delivery (if spoken) | Over 3 min or under 30 s; filler heavy | 1-3 min, some filler | 60-120 s, calm pace, clean ending |

**Total /35.** 28+ = ready · 21-27 = rework one dimension · under 21 = rebuild the story.

## Feedback format per answer
1. Score line: \`Structure 4 · Ownership 2 · Evidence 3 ... = 24/35\`
2. The single highest-leverage fix (one sentence).
3. A rewritten first sentence or result sentence showing the fix.
4. The likely follow-up question an interviewer would ask next.
` },
      { path: "scripts/story_bank_check.py", content: `#!/usr/bin/env python3
"""Check a STAR story bank against the competencies a role needs.

Standard library only. The bank is a CSV with columns:
    id, title, situation, task, action, result, competencies   (competencies separated by ';')

    python scripts/story_bank_check.py --bank story-bank.csv \\
        --competencies "stakeholder management;conflict;failure;data-driven decision;influence;ownership"
    python scripts/story_bank_check.py --bank story-bank.csv --competencies-file role.txt --json check.json

Reports: competency coverage (gap = no story, thin = one story), and per story the estimated
speaking time, STAR balance, whether the result is quantified, and I-vs-we ownership.
"""
import argparse
import csv
import json
import re
import sys
from pathlib import Path

WPM = 140  # comfortable interview speaking pace, words per minute


def wc(t):
    return len(re.findall(r"\\b[\\w'%-]+\\b", t or ""))


def norm(c):
    return re.sub(r"\\s+", " ", c.strip().lower())


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--bank", required=True)
    ap.add_argument("--competencies", help="';'-separated competencies the role needs")
    ap.add_argument("--competencies-file", help="one competency per line")
    ap.add_argument("--min-sec", type=int, default=30, help="flag stories with less material than this")
    ap.add_argument("--max-sec", type=int, default=150)
    ap.add_argument("--json")
    a = ap.parse_args()

    if a.competencies_file:
        needed = [norm(l) for l in Path(a.competencies_file).read_text().splitlines() if l.strip()]
    elif a.competencies:
        needed = [norm(c) for c in a.competencies.split(";") if c.strip()]
    else:
        sys.exit("give --competencies or --competencies-file")

    with open(a.bank, newline="", encoding="utf8") as f:
        rows = list(csv.DictReader(f))
    req = {"id", "title", "situation", "task", "action", "result", "competencies"}
    if not rows or not req.issubset(rows[0].keys()):
        sys.exit(f"bank must have columns: {', '.join(sorted(req))}")

    stories, cover = [], {c: [] for c in needed}
    for r in rows:
        parts = {k: wc(r[k]) for k in ("situation", "task", "action", "result")}
        total = sum(parts.values()) or 1
        sec = round(total / WPM * 60)
        comps = [norm(c) for c in r["competencies"].split(";") if c.strip()]
        for c in comps:
            if c in cover:
                cover[c].append(r["id"])
        i_n = len(re.findall(r"\\b(I|I've|I'd|I'm|my|me)\\b", r["action"]))
        we_n = len(re.findall(r"\\b(we|we've|we'd|our|us|the team)\\b", r["action"], re.I))
        issues = []
        if sec > a.max_sec:
            issues.append(f"~{sec}s spoken: trim to under {a.max_sec}s (cut situation first)")
        if sec < a.min_sec:
            issues.append(f"~{sec}s spoken: too little material to rebuild a full answer: add the concrete steps you took")
        if (parts["situation"] + parts["task"]) / total > 0.35:
            issues.append(f"setup is {round(100 * (parts['situation'] + parts['task']) / total)}% of the story (aim <= 30%)")
        if parts["action"] / total < 0.4:
            issues.append(f"action is only {round(100 * parts['action'] / total)}% (aim >= 40-60%)")
        if not re.search(r"\\d", r["result"]):
            issues.append("result has no number: add a metric, scale or before/after")
        if we_n > i_n:
            issues.append(f"action says we/our {we_n}x vs I/my {i_n}x: make your own role explicit")
        if not re.search(r"(learn|would|next time|since then|now i|changed)", r["result"], re.I) and "failure" in " ".join(comps):
            issues.append("failure story without a lesson: add what you changed afterwards")
        unknown = [c for c in comps if c not in cover]
        stories.append({"id": r["id"], "title": r["title"], "seconds": sec, "words": total,
                        "split": {k: round(100 * v / total) for k, v in parts.items()},
                        "competencies": comps, "unmapped": unknown, "issues": issues})

    gaps = [c for c, ids in cover.items() if not ids]
    thin = [c for c, ids in cover.items() if len(ids) == 1]

    print(f"Story bank: {len(stories)} stories · role needs {len(needed)} competencies")
    print(f"\\nCOVERAGE (gap = no story, thin = only one)")
    for c in needed:
        ids = cover[c]
        state = "GAP " if not ids else ("thin" if len(ids) == 1 else "ok  ")
        print(f"  {state}  {c:<28} {', '.join(ids) if ids else '-'}")
    print(f"\\nSTORIES")
    for s in stories:
        sp = s["split"]
        print(f"  {s['id']:<4} {s['title'][:38]:<38} ~{s['seconds']:>3}s  S{sp['situation']}/T{sp['task']}/A{sp['action']}/R{sp['result']}%")
        for i in s["issues"]:
            print(f"         - {i}")
    ready = sum(1 for s in stories if not s["issues"])
    print(f"\\n{ready}/{len(stories)} stories interview-ready · {len(gaps)} gap(s): {', '.join(gaps) or 'none'}"
          f" · {len(thin)} thin: {', '.join(thin) or 'none'}")
    if a.json:
        Path(a.json).write_text(json.dumps({"needed": needed, "coverage": cover, "gaps": gaps, "thin": thin,
                                            "stories": stories}, indent=2), encoding="utf8")
        print(f"wrote {a.json}")


if __name__ == "__main__":
    main()
` },
      { path: "templates/story-bank.csv", content: `id,title,situation,task,action,result,competencies
S1,"Short memorable title","Where, when, what was at stake (1-2 sentences)","What you specifically had to achieve","3-5 concrete steps YOU took, with I not we; tools, decisions, trade-offs","Number or before/after; what changed afterwards; lesson if it went wrong","competency one;competency two"
` },
    ],
  },
  {
    slug: "linkedin-profile-optimizer",
    title: "LinkedIn Profile Optimizer",
    category: "career-life",
    tagline: "Get found by recruiters: keyword-targeted headline, About and experience, checked against LinkedIn's limits.",
    description: "Rewrites a LinkedIn profile for recruiter search and conversion: builds a keyword set from target job postings, rewrites the headline, About section, experience entries, skills and custom URL, and checks every field against LinkedIn character limits plus keyword placement in the headline front and the About preview. Use when the user asks to optimize their LinkedIn, rewrite a headline or About section, get found by recruiters, or reposition a profile for a career change.",
    tools: ["LinkedIn", "Python"],
    tags: ["linkedin", "personal branding", "recruiters", "career", "keywords", "job search"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-code", "claude-api"],
    outcomes: ["Keyword set from target postings", "Paste-ready headline, About and experience text with character counts", "Skills list ordered for search", "Before/after keyword placement check", "Profile settings checklist"],
    examplePrompts: ["Optimize my LinkedIn profile for marketing data analyst roles.", "Rewrite my LinkedIn headline and About, recruiters never find me.", "I'm switching from teaching to UX research, rework my LinkedIn."],
    publishedAt: "2026-12-15",
    trending: true,
    body: `# LinkedIn Profile Optimizer

Rewrite a LinkedIn profile so recruiters find it (keyword placement in the fields LinkedIn search weighs) and want to message after reading it (proof, not adjectives). Covers headline, About, experience entries, skills and custom URL, all checked against LinkedIn's character limits.

## When to use
- "Optimize my LinkedIn", "rewrite my headline/About", "recruiters don't find me", "make my profile match the jobs I want", "I'm changing careers into X".
- Works from pasted profile text, a profile PDF export, or answers to questions. Pair with a target role: optimising "in general" spreads keywords too thin.

## Inputs to gather
1. Current headline, About, experience entries (title, company, description), skills list — pasted text or the "Save to PDF" export.
2. Target role(s): 1 primary title and up to 2 variants (e.g. Marketing Data Analyst / Marketing Analyst / Growth Analyst), seniority, location or remote.
3. 3–5 job postings for that role (or, without them, the user's description of what such jobs ask for) to derive the keywords recruiters type.
4. 3–6 achievements with numbers, the tools really used, certifications.
5. Constraints: confidential employer details, open-to-work visibility, language(s) of the profile.

## Workflow
1. **Build the keyword set (8–15 terms).** From the postings, take: the target title and its variants, hard skills and tools named in 2+ postings, and 1–2 domain terms. Use the exact spelling recruiters type ("Power BI", "Google Analytics 4", "A/B testing"). Only keep terms that are true for the user.
2. **Check the current profile** (when you can run code). Put the profile into \`templates/profile.json\` format and run:
   \`\`\`bash
   python scripts/linkedin_check.py --profile before.json --keywords "marketing analyst;sql;power bi;google analytics 4;a/b testing"
   \`\`\`
   It prints each field's length against LinkedIn's limits (headline 220, About 2,600, position title 100, position description 2,000, up to 100 skills), where each keyword appears (headline, About, experience, skills), whether a keyword sits in the first ~70 headline characters and the first ~200 About characters (the part visible before "see more"; both values are approximate and adjustable), buzzwords, emoji overload and third-person About. Without code, check the same items by hand.
3. **Headline (≤ 220 chars; front-load the first ~70).** Formula: \`Target title | 2–3 skills/tools | proof or specialism\`. Example: "Marketing Data Analyst | SQL, Python, Power BI | A/B testing & attribution for e-commerce". No "Passionate", no emoji strings; "Open to work" belongs in the open-to-work setting, not the headline, unless the user wants it there.
4. **About (aim 1,200–2,000 of 2,600 chars), first person.**
   - Line 1–2 (before "see more"): target title + the problem solved + one number.
   - Then: what you do (keywords in sentences), 3–5 "Selected results" bullets with numbers, a "Tools:" line, and a call to action (what you're looking for, how to contact).
   - Career changers: one sentence bridging old → new with transferable proof.
5. **Experience entries.** Title as on the contract; you may add a clarifier where truthful ("Marketing Analyst (Analytics & Reporting)") within 100 characters. Description: one scope line + 3–5 result bullets reusing the keywords naturally. Current and previous role first; older roles can be one line.
6. **Skills.** Put the 8–15 target keywords that are true into skills, exact spelling; pin the most important ones at the top (the top-ranked skills are the most visible). Remove filler (Teamwork, Microsoft Word).
7. **Custom URL.** \`firstname-lastname\` or with a middle initial/field (\`jordan-avery-analytics\`) — 3–100 letters, digits or hyphens.
8. **Re-run the checker** on the rewrite; target: every keyword in at least two sections, at least one in the headline front and About fold, no FAIL, buzzwords 0.
9. **Deliver** paste-ready text per field with its character count, plus a 5-item settings checklist (open-to-work recruiters-only if discreet, custom URL, profile photo and banner, featured section with 1–3 proof items, 2–3 recommendations requested from named people).

## Output format
\`\`\`
## Keyword set
Primary: … · Variants: … · Skills/tools: …

## Headline ([n]/220)
…

## About ([n]/2,600)
…

## Experience
### [Title] — [Company] ([n]/2,000)
…

## Skills (top 3 pinned first)
…

## Custom URL
linkedin.com/in/…

## Before → after check
[keyword table from the checker] · issues before → after

## Settings to change
- [ ] …
\`\`\`

## Quality checklist
- [ ] Every field within LinkedIn's limit, with counts shown.
- [ ] Target title in the first ~70 headline characters and in the first ~200 About characters.
- [ ] Each keyword present in at least two sections, spelled as recruiters search it.
- [ ] About in first person, with 3+ numbers and a clear call to action.
- [ ] No invented roles, titles, tools or numbers; job titles match reality.
- [ ] Zero buzzwords from the checker's list; 0–3 emoji.
- [ ] Profile reads consistently with the user's CV (dates, titles).

## Pitfalls to avoid
- Keyword lists in the headline ("SQL | Python | Excel | Tableau | R | …") with no title: recruiters search titles first.
- Changing official job titles to the target title: background checks compare them. Add a clarifier instead.
- Copy-pasting the CV: LinkedIn is first person and shorter per role.
- Over-claiming skills to match postings: endorsements and interviews expose it.
- Assuming exact algorithm weights: LinkedIn does not publish them. Rely on observable rules — keywords in title, headline, skills and experience, profile completeness.
- Ignoring limits: LinkedIn changes them occasionally; if a field is near the limit, tell the user to verify in the editor.

## Example
**Input:** profile with headline "Passionate marketing professional | Data lover | Team player 🚀📊✨💡", a 195-char third-person About, two one-line experience entries, 3 skills; target "Marketing Data Analyst" with 8 keywords.

**Check before:** 2/8 keywords present anywhere, 0/8 in headline or About, 15 issues (buzzwords, 5 emoji, third person, thin entries).

**Headline after (117/220):** "Marketing Analyst | SQL, Python & Power BI dashboards | Marketing analytics, A/B testing & attribution for e-commerce" — the real job title first (not inflated to "Data Analyst"), then the skills recruiters search. About grows to 1,251 characters with 4 quantified results. Re-check: 8/8 keywords present, 8/8 in headline or About, 0 issues.
`,
    files: [
      { path: "scripts/linkedin_check.py", content: `#!/usr/bin/env python3
"""Check a LinkedIn profile draft against character limits and target recruiter keywords.

Standard library only. Input is a JSON file (see templates/profile.json):
  {"headline": str, "about": str, "custom_url": str,
   "experience": [{"title": str, "company": str, "description": str}], "skills": [str]}

    python scripts/linkedin_check.py --profile profile.json --keywords "marketing analyst;sql;power bi;a/b testing"
    python scripts/linkedin_check.py --profile after.json --keywords-file keywords.txt --json check.json

Character limits below were LinkedIn's published limits when this was written; LinkedIn changes
them occasionally, so treat a value close to the limit as "verify in the editor".
"""
import argparse
import json
import re
import sys
from pathlib import Path

LIMITS = {"headline": 220, "about": 2600, "experience_title": 100, "experience_description": 2000,
          "skills_count": 100, "custom_url": 100}
BUZZ = ["passionate", "guru", "ninja", "rockstar", "wizard", "results-driven", "results driven", "motivated",
        "hard-working", "hardworking", "team player", "detail-oriented", "dynamic", "synergy", "thought leader",
        "visionary", "seasoned", "go-getter", "self-starter", "out of the box", "best-in-class", "game changer"]


def count(text, kw):
    return len(re.findall(r"(?<![a-z0-9])" + re.escape(kw.lower()) + r"(?![a-z0-9])", text.lower()))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--profile", required=True)
    ap.add_argument("--keywords", help="';'-separated target keywords (job titles, skills, tools)")
    ap.add_argument("--keywords-file", help="one keyword per line")
    ap.add_argument("--fold", type=int, default=200,
                    help="characters of About shown before 'see more' (approximate, varies by device; default 200)")
    ap.add_argument("--headline-front", type=int, default=70,
                    help="characters of headline that stay visible when truncated in lists (approximate)")
    ap.add_argument("--json")
    a = ap.parse_args()

    p = json.loads(Path(a.profile).read_text(encoding="utf8"))
    if a.keywords_file:
        kws = [l.strip() for l in Path(a.keywords_file).read_text().splitlines() if l.strip()]
    else:
        kws = [k.strip() for k in (a.keywords or "").split(";") if k.strip()]
    head, about = p.get("headline", ""), p.get("about", "")
    exps, skills = p.get("experience", []), p.get("skills", [])
    exp_text = " ".join(e.get("title", "") + " " + e.get("description", "") for e in exps)

    rows, issues = [], []

    def lim(name, text, limit):
        n = len(text)
        state = "OVER" if n > limit else ("near" if n > 0.95 * limit else "ok")
        rows.append((name, n, limit, state))
        if n > limit:
            issues.append(("FAIL", f"{name}: {n} chars > {limit} limit, LinkedIn will refuse it"))

    lim("headline", head, LIMITS["headline"])
    lim("about", about, LIMITS["about"])
    if p.get("custom_url"):
        lim("custom_url", p["custom_url"], LIMITS["custom_url"])
        if not re.fullmatch(r"[A-Za-z0-9-]{3,100}", p["custom_url"]):
            issues.append(("WARN", "custom_url: use 3-100 letters, digits or hyphens"))
    for i, e in enumerate(exps, 1):
        lim(f"exp{i}.title", e.get("title", ""), LIMITS["experience_title"])
        lim(f"exp{i}.description", e.get("description", ""), LIMITS["experience_description"])
        if len(e.get("description", "").strip()) < 150:
            issues.append(("WARN", f"exp{i} ({e.get('title', '')[:30]}): description under 150 chars, add 3-5 results with keywords"))
    rows.append(("skills (count)", len(skills), LIMITS["skills_count"], "ok" if len(skills) <= 100 else "OVER"))
    if len(skills) < 5:
        issues.append(("WARN", f"only {len(skills)} skills listed: add the target keywords that are true for you"))

    if len(about) < 600:
        issues.append(("WARN", f"About is {len(about)} chars: room for ~{LIMITS['about'] - len(about)} more; 1,200-2,000 gives search and readers enough"))
    front = head[: a.headline_front]
    fold = about[: a.fold]

    kw_rows = []
    for k in kws:
        c = {"headline": count(head, k), "about": count(about, k), "experience": count(exp_text, k),
             "skills": sum(1 for s in skills if s.lower() == k.lower() or count(s, k))}
        kw_rows.append((k, c, count(front, k) > 0, count(fold, k) > 0))
    missing_all = [k for k, c, _, _ in kw_rows if not any(c.values())]
    for k in missing_all:
        issues.append(("WARN", f"keyword '{k}' appears nowhere: add it if it is true for you"))
    if kws and not any(f for _, _, f, _ in kw_rows):
        issues.append(("WARN", f"no target keyword in the first {a.headline_front} headline characters"))
    if kws and not any(fo for _, _, _, fo in kw_rows):
        issues.append(("WARN", f"no target keyword in the first {a.fold} About characters (the part shown before 'see more')"))

    full = " ".join([head, about, exp_text]).lower()
    buzz = sorted({b for b in BUZZ if b in full})
    if buzz:
        issues.append(("WARN", f"buzzwords recruiters skip: {', '.join(buzz)}"))
    emojis = re.findall(r"[\\U0001F300-\\U0001FAFF\\u2600-\\u27BF]", head + about)
    if len(emojis) > 3:
        issues.append(("WARN", f"{len(emojis)} emoji in headline/About: keep 0-3"))
    if re.search(r"\\b(he|she|they) (is|has|was)\\b", about[:400], re.I) and not re.search(r"\\bI\\b", about[:400]):
        issues.append(("WARN", "About reads in third person: write in first person"))

    print("FIELD LENGTHS")
    for name, n, limit, state in rows:
        bar = "#" * min(30, round(30 * n / limit))
        print(f"  {name:<22} {n:>5} / {limit:<5} {state:<4} {bar}")
    if kws:
        print("\\nKEYWORDS              headline about  exp  skills  headline-front  about-fold")
        for k, c, f, fo in kw_rows:
            print(f"  {k[:20]:<20} {c['headline']:>6} {c['about']:>6} {c['experience']:>4} {c['skills']:>6}"
                  f"  {'yes' if f else '-':>14}  {'yes' if fo else '-':>10}")
    print(f"\\nISSUES: {len(issues)}")
    for lvl, msg in sorted(issues, key=lambda x: x[0] != "FAIL"):
        print(f"  {lvl:<4} {msg}")
    placed = sum(1 for _, c, _, _ in kw_rows if c["headline"] or c["about"]) if kws else 0
    print(f"\\n{len(kws) - len(missing_all)}/{len(kws)} keywords present anywhere · {placed}/{len(kws)} in headline or About")
    if a.json:
        Path(a.json).write_text(json.dumps({
            "lengths": [dict(field=n, chars=c, limit=l, state=s) for n, c, l, s in rows],
            "keywords": [dict(keyword=k, **c, headline_front=f, about_fold=fo) for k, c, f, fo in kw_rows],
            "issues": [dict(level=l, message=m) for l, m in issues]}, indent=2), encoding="utf8")
        print(f"wrote {a.json}")
    sys.exit(1 if any(l == "FAIL" for l, _ in issues) else 0)


if __name__ == "__main__":
    main()
` },
      { path: "templates/profile.json", content: `{
  "headline": "Target title | 2-3 core skills or tools | proof point or specialism",
  "about": "Hook line with target title + the problem you solve (shown before 'see more').\\n\\nWhat I do: 2-3 sentences with the main keywords in natural language.\\n\\nSelected results:\\n- Result with a number\\n- Result with a number\\n- Result with a number\\n\\nTools: Tool A, Tool B, Tool C\\n\\nWhat I'm looking for / how to reach me.",
  "custom_url": "firstname-lastname",
  "experience": [
    {"title": "Exact job title (+ keyword if true)", "company": "Company", "description": "One line on scope.\\n- Result with a number and a keyword\\n- Result with a number and a keyword\\n- Result with a number"}
  ],
  "skills": ["Skill exactly as recruiters search it", "Tool name", "Method"]
}
` },
    ],
  },
  {
    slug: "personal-budget-planner",
    title: "Personal Budget Planner",
    category: "career-life",
    tagline: "Drop in a bank CSV: see where the money goes, every subscription, and a 50/30/20 plan you'll actually follow.",
    description: "Categorises a bank or card CSV export with a bundled script (auto-detected columns and date formats, about 190 merchant keywords, custom rules), totals spending by month, detects recurring payments and price rises, compares needs, wants and savings with the 50/30/20 rule, then builds a realistic monthly plan with savings actions ranked by effort. Not financial advice. Use when the user asks to make a budget, analyse a bank statement, find subscriptions, or work out how much they can save.",
    tools: ["Python", "Microsoft Excel", "Google Sheets"],
    tags: ["budget", "personal finance", "subscriptions", "50/30/20", "money", "savings"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-code", "claude-api"],
    outcomes: ["Categorised transactions and monthly totals (CSV)", "Recurring payments with annual cost and price changes", "50/30/20 comparison on take-home pay", "Monthly plan per category with savings actions", "Automation steps and review date"],
    examplePrompts: ["Here's my bank export for the last 3 months, where does my money go?", "Find all my subscriptions and how much they cost per year.", "Make me a 50/30/20 budget, I take home 2,850 a month."],
    publishedAt: "2026-12-15",
    trending: true,
    body: `# Personal Budget Planner

Turn a raw bank export into a clear picture of where the money goes, every recurring payment, and a realistic monthly plan with concrete savings actions. The script does the bookkeeping exactly; you do the judgement: correct categories, pick the 50/30/20 variant that fits the user's life, and rank actions by money saved per hour of effort.

**Always say plainly: this is budgeting help, not financial advice.** For debt problems, tax, investments or pensions, point to a qualified adviser or a free debt-advice service in the user's country.

## When to use
- "Help me make a budget", "where does my money go?", "analyse my bank statement", "find my subscriptions", "how much can I save each month?", "50/30/20 plan".
- Input is a CSV export from a bank or card (most banks offer CSV in online banking), or pasted transactions. PDFs: ask for CSV, or extract the table first.

## Inputs to gather
1. One or more CSV exports covering at least 2–3 full months (one month hides irregular bills). Ask the user to remove account numbers if they prefer; the script does not need them.
2. Monthly take-home pay if income does not appear in the export (e.g. paid into another account) or varies.
3. Household context: single or shared costs, dependants, irregular income (freelance), debts with interest rates.
4. The goal: emergency fund, pay off a card, save for a trip/deposit, or "just stop overspending" — with amount and deadline if any.
5. Anything already known to be special in the period (holiday, moving, one-off repairs) so it is not treated as normal.

## Workflow
1. **Run the categoriser** (when you can run code):
   \`\`\`bash
   python scripts/budget.py --csv transactions.csv --out out --currency GBP
   \`\`\`
   It auto-detects the delimiter, the date/description/amount columns (or separate debit/credit columns), the date format and decimal commas; maps each transaction to a category and a bucket (needs / wants / savings / income / transfer) with ~190 merchant keywords; writes \`categorised.csv\`, \`monthly.csv\`, \`recurring.csv\` and \`summary.json\`; and prints monthly averages over full months only, the 50/30/20 comparison and recurring payments (weekly to yearly, with annual cost, next expected date and price changes). Use \`--expenses-positive\` if spending is exported as positive numbers and \`--date-format\` if detection is wrong (e.g. US month/day files where every day is ≤ 12).
2. **Fix categories before interpreting.** Read the UNCATEGORISED list and any surprising category; add user-specific rules in a rules file (\`templates/rules.csv\` format: regex pattern, category, bucket) and re-run with \`--rules\`. Target: less than 5% of spending uncategorised. Ask the user about ambiguous merchants (PayPal, Amazon, cash) rather than guessing.
3. **Exclude noise.** Internal transfers between the user's own accounts are not spending; card repayments from a current account double-count card purchases if both exports are loaded — keep one side.
4. **Read the 50/30/20 check** (needs ≤ 50%, wants ≤ 30%, savings and extra debt repayment ≥ 20% of take-home). Adapt when the rule does not fit:
   - Needs above 60% (high-rent city, low income): use a stepping-stone split such as 65/15/20 or 70/20/10 and say why; protect the savings share before the wants share.
   - Debt with interest above roughly the savings rate: route most of the "20" to the debt after a small buffer (often one month of essentials).
   - Irregular income: budget on the lowest typical month; surplus months fill the buffer.
5. **Review recurring payments** one by one: keep, cancel, downgrade, or renegotiate (energy, broadband, phone and insurance at contract end). Price changes flagged by the script are the first calls to make. Annual cost is the persuasive number — show it.
6. **Build the plan**: per category, now → target, with the "how". Only cut what the user agrees to; a plan they will not follow is worth nothing. Prefer 2–4 big moves over 20 tiny ones.
7. **Rank savings actions by money per hour of effort** (e.g. cancel an unused subscription: 5 min; switch broadband at contract end: 1 h; meal-prep to halve takeaway: ongoing). Give monthly and yearly figures from the user's own numbers.
8. **Automate**: savings standing order the day after payday, a separate pot for irregular annual bills (annual cost / 12), a 30-day review date.
9. **Deliver** with \`templates/budget-plan.md\`, including the not-financial-advice note and the assumptions you made.

## Output format
Follow \`templates/budget-plan.md\`: (1) buckets vs 50/30/20 table with gaps, (2) recurring payments with keep/cancel decisions and yearly savings, (3) monthly plan per category, (4) ranked savings actions, (5) automation steps, (6) assumptions and open questions. Numbers come from the script output, rounded to whole currency units in the narrative.

## Quality checklist
- [ ] Averages use full months only; partial first/last months excluded (the script prints which).
- [ ] Uncategorised spending under 5%, or the remaining items listed as questions.
- [ ] Transfers between own accounts and card repayments not counted as spending.
- [ ] Every recurring payment has a keep/cancel/renegotiate decision and a yearly figure.
- [ ] Targets add up to take-home pay; savings automated on payday.
- [ ] Not-financial-advice note present; debt or tax issues referred to a professional.
- [ ] No moralising about spending choices; the user's priorities set the cuts.

## Pitfalls to avoid
- Treating one month as typical: annual bills, holidays and gifts distort it. Use 3+ months or add irregular bills as monthly provisions.
- Guessing categories for PayPal/Amazon/marketplace merchants — ask.
- Mixing gross and net income: 50/30/20 here uses take-home pay.
- Recommending specific investment products, credit cards or loans — out of scope.
- Shaming language ("you waste £200 on coffee"); state numbers and options neutrally.
- Pasting full statements with account numbers into outputs; keep only what the plan needs.

## Example
**Input:** synthetic 3-month current-account export (141 transactions, dd/mm/yyyy), take-home 2,850/month.

**Script:** needs 63.8%, wants 18.4%, savings 5.3%, 12.6% (358/month) left unallocated; 11 recurring payments (1,603.64/month) with two price changes flagged (energy 96.40 → 118.20, music streaming 11.99 → 12.99); 2 uncategorised merchants (marketplace, bakery) fixed with a 2-line rules file.

**Plan excerpt:** wants are already under 30%; the real issue is money with no job and rent at 40% of pay, so use 65/15/20. A 490 standing order the day after payday captures the unallocated 340, a 150 takeaway cap frees 70 more, and savings go from 5.3% to 19.9% of take-home without touching needs.
`,
    files: [
      { path: "scripts/budget.py", content: `#!/usr/bin/env python3
"""Categorise a bank CSV export, total it by month, detect recurring payments, compare with 50/30/20.

Standard library only. Works with most bank exports: it auto-detects the delimiter, the date /
description / amount columns (or separate debit + credit columns), the date format and decimal commas.

    python scripts/budget.py --csv transactions.csv
    python scripts/budget.py --csv export.csv --rules my-rules.csv --out out/ --income 3200
    python scripts/budget.py --csv export.csv --expenses-positive      # if spending is shown as positive numbers

Outputs (in --out, default ./budget-out): categorised.csv, monthly.csv, recurring.csv, summary.json.
Rules file (optional, checked before the built-in rules): CSV with columns pattern,category[,bucket]
where pattern is a case-insensitive regular expression matched against the description.
This is a bookkeeping aid, not financial advice.
"""
import argparse
import csv
import json
import re
import statistics
import sys
from collections import defaultdict
from datetime import datetime, timedelta
from pathlib import Path

# (category, bucket, keywords). A keyword matches at the start of a word, case-insensitive ("fee" does not match "coffee").
BUILTIN = [
    ("Income", "income", ["salary", "payroll", "wages", "pay from", "bgc", "dividend", "refund", "hmrc", "tax rebate"]),
    ("Savings & investments", "savings", ["to savings", "savings account", "isa", "vanguard", "trading 212", "pension contribution", "investment", "round up", "save the change"]),
    ("Housing", "needs", ["rent", "mortgage", "letting", "landlord", "council tax", "property"]),
    ("Utilities", "needs", ["electric", "energy", "gas ", "water", "broadband", "internet", "fibre", "edf", "octopus energy", "british gas", "thames water", "tv licen"]),
    ("Phone", "needs", ["vodafone", "o2 ", "ee limited", "three.co", "giffgaff", "verizon", "t-mobile", "orange", "mobile"]),
    ("Insurance", "needs", ["insurance", "aviva", "direct line", "admiral", "geico"]),
    ("Groceries", "needs", ["tesco", "sainsbury", "asda", "aldi", "lidl", "morrisons", "waitrose", "co-op", "ocado", "carrefour", "leclerc", "auchan", "rewe", "edeka", "walmart", "kroger", "costco", "whole foods", "trader joe", "supermarket", "grocery"]),
    ("Transport", "needs", ["tfl", "trainline", "rail", "metro", "bus ", "uber trip", "bolt", "lyft", "shell", "bp ", "esso", "texaco", "fuel", "petrol", "parking", "toll", "ratp", "sncf"]),
    ("Health", "needs", ["pharmacy", "boots", "dentist", "doctor", "optician", "clinic", "cvs", "walgreens"]),
    ("Childcare & education", "needs", ["nursery", "childcare", "school", "tuition", "university"]),
    ("Debt repayment", "needs", ["loan", "credit card payment", "klarna", "clearpay", "finance payment"]),
    ("Fees & charges", "needs", ["fee", "interest charge", "overdraft", "late payment"]),
    ("Subscriptions", "wants", ["netflix", "spotify", "disney", "prime video", "amazon prime", "apple.com/bill", "icloud", "youtube premium", "audible", "patreon", "chatgpt", "openai", "adobe", "xbox", "playstation", "now tv", "dazn", "gym", "puregym", "the gym group", "membership"]),
    ("Eating out & takeaway", "wants", ["deliveroo", "uber eats", "just eat", "doordash", "grubhub", "restaurant", "cafe", "coffee", "starbucks", "costa", "pret", "mcdonald", "kfc", "burger", "pizza", "nando", "greggs", "pub", "bar "]),
    ("Shopping", "wants", ["amazon", "ebay", "etsy", "zara", "h&m", "asos", "primark", "uniqlo", "ikea", "argos", "john lewis", "currys", "apple store", "shein", "temu"]),
    ("Entertainment", "wants", ["cinema", "odeon", "ticketmaster", "theatre", "steam", "concert", "museum"]),
    ("Travel", "wants", ["airbnb", "booking.com", "hotel", "ryanair", "easyjet", "british airways", "expedia", "hostel"]),
    ("Gifts & donations", "wants", ["donation", "charity", "gift", "justgiving"]),
    ("Cash", "wants", ["atm", "cash withdrawal", "cashpoint"]),
    ("Transfers", "transfer", ["transfer to", "transfer from", "faster payment", "standing order to"]),
]

NOISE = re.compile(r"\\b(card payment to|card payment|payment to|purchase|pos|visa|debit card|contactless|cnp|dd|direct debit|"
                   r"so|standing order|bill payment|ref|reference|on \\d{1,2}[ /.-]\\w+|gbp|eur|usd)\\b", re.I)
DATE_FORMATS = ["%Y-%m-%d", "%d/%m/%Y", "%m/%d/%Y", "%d.%m.%Y", "%d-%m-%Y", "%Y/%m/%d", "%d/%m/%y", "%m/%d/%y",
                "%d %b %Y", "%d %B %Y", "%b %d, %Y"]
COLS = {
    "date": ["date", "transaction date", "booking date", "posted date", "posting date", "value date", "datum", "fecha"],
    "desc": ["description", "details", "narrative", "payee", "merchant", "name", "memo", "transaction description", "reference", "libelle", "libellé"],
    "amount": ["amount", "value", "amount (gbp)", "amount (eur)", "amount (usd)", "montant", "betrag"],
    "debit": ["debit", "debit amount", "paid out", "withdrawal", "withdrawals", "money out", "out"],
    "credit": ["credit", "credit amount", "paid in", "deposit", "deposits", "money in", "in"],
}
PERIODS = [("weekly", 7, 2), ("fortnightly", 14, 3), ("monthly", 30.4, 4), ("quarterly", 91, 7), ("yearly", 365, 12)]


def pick(header, names):
    low = [h.strip().lower() for h in header]
    for n in names:
        if n in low:
            return header[low.index(n)]
    for n in names:
        for i, h in enumerate(low):
            if h.startswith(n):
                return header[i]
    return None


def money(s):
    s = (s or "").strip()
    if not s:
        return None
    neg = s.startswith("-") or (s.startswith("(") and s.endswith(")")) or s.upper().endswith("DR")
    s = re.sub(r"[^\\d,.\\-]", "", s).lstrip("-")
    if "," in s and "." in s:
        s = s.replace(",", "") if s.rfind(".") > s.rfind(",") else s.replace(".", "").replace(",", ".")
    elif "," in s:
        s = s.replace(",", ".") if re.search(r",\\d{1,2}$", s) else s.replace(",", "")
    if not s:
        return None
    v = float(s)
    return -v if neg else v


def detect_date_format(values, forced=None):
    if forced:
        return forced
    for f in DATE_FORMATS:
        try:
            for v in values:
                datetime.strptime(v.strip(), f)
            return f
        except ValueError:
            continue
    sys.exit(f"could not detect the date format from e.g. '{values[0]}'; pass --date-format")


def merchant(desc):
    d = NOISE.sub(" ", desc.lower())
    d = re.sub(r"\\b\\w*\\d\\w*\\b|[^a-z&.' ]", " ", d)  # drop reference numbers; '*' splits processor prefixes
    toks = [t for t in d.split() if len(t) > 1][:3]
    return " ".join(toks) or desc.lower()[:20]


def load_rules(path):
    rules = []
    if path:
        with open(path, newline="", encoding="utf8") as f:
            for r in csv.DictReader(f):
                rules.append((re.compile(r["pattern"], re.I), r["category"].strip(), (r.get("bucket") or "").strip()))
    return rules


def categorise(desc, amount, rules, bucket_of):
    for pat, cat, bucket in rules:
        if pat.search(desc):
            return cat, bucket or bucket_of.get(cat, "wants")
    low = " " + desc.lower() + " "
    for cat, bucket, kws in BUILTIN:
        if cat == "Income" and amount < 0:
            continue
        if any(re.search(r"(?<![a-z0-9])" + re.escape(k), low) for k in kws):
            return cat, bucket
    return ("Other income", "income") if amount > 0 else ("Uncategorised", "wants")


def recurring(rows):
    by = defaultdict(list)
    for r in rows:
        if r["amount"] < 0 and r["bucket"] not in ("transfer", "savings"):
            by[r["merchant"]].append(r)
    found = []
    for m, rs in by.items():
        if len(rs) < 3:
            continue
        rs.sort(key=lambda r: r["date"])
        gaps = [(b["date"] - a["date"]).days for a, b in zip(rs, rs[1:])]
        med = statistics.median(gaps)
        amts = [-r["amount"] for r in rs]
        mean = statistics.mean(amts)
        for name, days, tol in PERIODS:
            if abs(med - days) <= tol and all(abs(g - days) <= tol * 1.5 for g in gaps):
                spread = (max(amts) - min(amts)) / mean if mean else 1
                if spread > 0.25:  # same merchant but very different amounts = shopping, not a subscription
                    break
                last, prev = amts[-1], amts[-2]
                monthly = mean * 30.4 / days
                found.append({
                    "merchant": m, "category": rs[-1]["category"], "frequency": name, "count": len(rs),
                    "typical_amount": round(statistics.median(amts), 2), "monthly_cost": round(monthly, 2),
                    "annual_cost": round(monthly * 12, 2), "last_date": rs[-1]["date"].isoformat(),
                    "next_expected": (rs[-1]["date"] + timedelta(days=round(days))).isoformat(),
                    "price_change": f"{prev:.2f} -> {last:.2f}" if abs(last - prev) / prev > 0.05 else "",
                })
                break
    return sorted(found, key=lambda x: -x["annual_cost"])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--csv", required=True)
    ap.add_argument("--rules", help="CSV pattern,category[,bucket] checked before built-in rules")
    ap.add_argument("--out", default="budget-out")
    ap.add_argument("--income", type=float, help="monthly take-home pay (default: detected income average)")
    ap.add_argument("--date-format", help="e.g. %%d/%%m/%%Y if detection picks the wrong one")
    ap.add_argument("--expenses-positive", action="store_true", help="the export shows spending as positive numbers")
    ap.add_argument("--currency", default="")
    a = ap.parse_args()

    raw = Path(a.csv).read_text(encoding="utf-8-sig", errors="replace")
    try:
        dialect = csv.Sniffer().sniff(raw[:4096], delimiters=",;\\t|")
    except csv.Error:
        dialect = csv.excel
    reader = list(csv.reader(raw.splitlines(), dialect))
    header, body = reader[0], [r for r in reader[1:] if any(c.strip() for c in r)]
    col = {k: pick(header, v) for k, v in COLS.items()}
    if not col["date"] or not col["desc"] or not (col["amount"] or col["debit"] or col["credit"]):
        sys.exit(f"could not find date/description/amount columns in header: {header}")
    idx = {k: header.index(v) for k, v in col.items() if v}
    fmt = detect_date_format([r[idx["date"]] for r in body], a.date_format)

    rules = load_rules(a.rules)
    bucket_of = {c: b for c, b, _ in BUILTIN}
    rows = []
    for r in body:
        if "amount" in idx:
            amt = money(r[idx["amount"]])
            if amt is None:
                continue
            if a.expenses_positive:
                amt = -amt
        else:
            d = money(r[idx["debit"]]) if "debit" in idx else None
            c = money(r[idx["credit"]]) if "credit" in idx else None
            amt = (abs(c) if c else 0) - (abs(d) if d else 0)
        desc = r[idx["desc"]].strip()
        cat, bucket = categorise(desc, amt, rules, bucket_of)
        rows.append({"date": datetime.strptime(r[idx["date"]].strip(), fmt).date(), "description": desc,
                     "amount": round(amt, 2), "merchant": merchant(desc), "category": cat, "bucket": bucket})
    rows.sort(key=lambda r: r["date"])
    if not rows:
        sys.exit("no transactions parsed")

    months = sorted({r["date"].strftime("%Y-%m") for r in rows})
    first, last = rows[0]["date"], rows[-1]["date"]
    full = [m for m in months if not (m == first.strftime("%Y-%m") and first.day > 5)
            and not (m == last.strftime("%Y-%m") and last.day < 25)] or months
    table = defaultdict(lambda: defaultdict(float))
    for r in rows:
        table[r["category"]][r["date"].strftime("%Y-%m")] += r["amount"]
    cats = sorted(table, key=lambda c: sum(table[c][m] for m in full))
    avg = {c: sum(table[c][m] for m in full) / len(full) for c in table}

    bucket_avg = defaultdict(float)
    for c, v in avg.items():
        b = next((r["bucket"] for r in rows if r["category"] == c), "wants")
        bucket_avg[b] += v
    income = a.income or bucket_avg["income"]
    spend = {b: -bucket_avg[b] for b in ("needs", "wants")}
    saved = -bucket_avg["savings"]
    leftover = income - spend["needs"] - spend["wants"] - saved
    plan = {"needs": 0.5 * income, "wants": 0.3 * income, "savings": 0.2 * income}
    rec = recurring(rows)
    unc = defaultdict(lambda: [0, 0.0])
    for r in rows:
        if r["category"] == "Uncategorised":
            unc[r["merchant"]][0] += 1
            unc[r["merchant"]][1] += -r["amount"]

    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    with open(out / "categorised.csv", "w", newline="", encoding="utf8") as f:
        w = csv.writer(f)
        w.writerow(["date", "description", "amount", "merchant", "category", "bucket"])
        for r in rows:
            w.writerow([r["date"].isoformat(), r["description"], f"{r['amount']:.2f}", r["merchant"], r["category"], r["bucket"]])
    with open(out / "monthly.csv", "w", newline="", encoding="utf8") as f:
        w = csv.writer(f)
        w.writerow(["category"] + months + ["avg_full_months"])
        for c in cats:
            w.writerow([c] + [f"{table[c][m]:.2f}" for m in months] + [f"{avg[c]:.2f}"])
    with open(out / "recurring.csv", "w", newline="", encoding="utf8") as f:
        w = csv.DictWriter(f, fieldnames=list(rec[0].keys()) if rec else ["merchant"])
        w.writeheader()
        w.writerows(rec)
    cur = a.currency
    summary = {"transactions": len(rows), "from": first.isoformat(), "to": last.isoformat(), "date_format": fmt,
               "months": months, "full_months": full, "monthly_income": round(income, 2),
               "monthly_by_category": {c: round(v, 2) for c, v in avg.items()},
               "actual": {"needs": round(spend["needs"], 2), "wants": round(spend["wants"], 2), "savings": round(saved, 2),
                          "unallocated": round(leftover, 2)},
               "plan_50_30_20": {k: round(v, 2) for k, v in plan.items()},
               "recurring": rec, "recurring_monthly_total": round(sum(x["monthly_cost"] for x in rec), 2),
               "uncategorised_top": sorted(([m, n, round(t, 2)] for m, (n, t) in unc.items()), key=lambda x: -x[2])[:10]}
    (out / "summary.json").write_text(json.dumps(summary, indent=2), encoding="utf8")

    pct = lambda v: f"{100 * v / income:5.1f}%" if income else "  n/a"
    print(f"Parsed {len(rows)} transactions {first} -> {last} (date format {fmt}); averages use {len(full)} full month(s): {', '.join(full)}")
    print(f"Columns: date='{col['date']}' description='{col['desc']}' amount='{col['amount'] or (col['debit'], col['credit'])}'")
    print(f"\\nMONTHLY AVERAGE BY CATEGORY ({cur or 'currency of the file'})")
    for c in cats:
        print(f"  {c:<24} {avg[c]:>10.2f}")
    print(f"\\n50/30/20 CHECK on take-home {income:,.2f}{(' ' + cur) if cur else ''}/month")
    print(f"  {'':<10} {'actual':>10} {'share':>7} {'target':>10}")
    for k, v in (("needs", spend["needs"]), ("wants", spend["wants"]), ("savings", saved)):
        print(f"  {k:<10} {v:>10.2f} {pct(v):>7} {plan[k]:>10.2f}")
    print(f"  {'left over':<10} {leftover:>10.2f} {pct(leftover):>7}")
    print(f"\\nRECURRING PAYMENTS: {len(rec)} found, {summary['recurring_monthly_total']:.2f}/month")
    for x in rec:
        flag = f"  price change {x['price_change']}" if x["price_change"] else ""
        print(f"  {x['merchant'][:22]:<22} {x['frequency']:<11} {x['typical_amount']:>8.2f}  ~{x['annual_cost']:>8.2f}/yr  next {x['next_expected']}{flag}")
    if unc:
        print(f"\\nUNCATEGORISED: {sum(n for n, _ in unc.values())} transactions; add rules for the biggest:")
        for m, n, t in summary["uncategorised_top"][:5]:
            print(f"  {m[:28]:<28} x{n:<3} {t:>9.2f}")
    print(f"\\nwrote {out}/categorised.csv, monthly.csv, recurring.csv, summary.json")


if __name__ == "__main__":
    main()
` },
      { path: "templates/budget-plan.md", content: `# Budget plan — [Name], based on [first date] to [last date] ([n] full months)

> Not financial advice: a bookkeeping summary and general budgeting rules of thumb. For debt, tax, investments or pensions, talk to a qualified adviser or a free debt charity / consumer credit counselling service in your country.

## 1. Where the money goes (monthly average, [currency])
| Bucket | Actual | % of take-home | 50/30/20 target | Gap |
|---|---|---|---|---|
| Needs | | | 50% | |
| Wants | | | 30% | |
| Savings & debt overpayment | | | 20% | |
| Unallocated (left in account) | | | — | |

Top categories: 1. … 2. … 3. …

## 2. Recurring payments ([n], [total]/month)
| Merchant | Frequency | Amount | Per year | Keep / cancel / renegotiate | Saving per year |
|---|---|---|---|---|---|

## 3. The plan (monthly)
| Category | Now | Target | Change | How |
|---|---|---|---|---|

## 4. Savings actions, ranked by € per hour of effort
1. [Action] — saves ~[x]/month — effort: [5 min / 1 h / ongoing]
2. …

## 5. Automate it
- Payday +1: standing order of [x] to savings (pay yourself first)
- Separate account / pot for [irregular bills] at [x]/month
- Review date: [date, 30 days from now]

## 6. Assumptions and questions
- [What was assumed, e.g. "cash withdrawals treated as wants"]
- [Transactions that need the user's label]
` },
      { path: "templates/rules.csv", content: `pattern,category,bucket
vinted,Shopping,wants
corner bakery,Eating out & takeaway,wants
^tfr .*joint account,Transfers,transfer
nursery|childminder,Childcare & education,needs
` },
    ],
  },
  {
    slug: "travel-itinerary-planner",
    title: "Travel Itinerary Planner",
    category: "career-life",
    tagline: "Day-by-day trips that work on the ground: realistic travel times, opening hours to verify, budget and packing.",
    description: "Plans day-by-day travel itineraries grouped by area with realistic door-to-door travel times and buffers, opening hours and bookings flagged to verify, meals placed where the traveller will be, a per-person budget table and a season-specific packing list. A bundled script validates the timing (overlaps, impossible transfers, closing times, overloaded days) and renders an HTML timeline. Use when the user asks to plan a trip, build an itinerary, or check whether their travel plan is realistic.",
    tools: ["Google Maps", "Python"],
    tags: ["travel", "itinerary", "trip planning", "budget", "packing list", "vacation"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-code", "claude-api"],
    outcomes: ["Day-by-day itinerary with times, transport and notes", "Timing validation report and HTML timeline", "Per-person budget table with buffer", "Bookings checklist by urgency", "Season and activity-specific packing list"],
    examplePrompts: ["Plan a 4-day trip to Lisbon in May, balanced pace, we love food and viewpoints.", "Is this itinerary realistic? Here's my plan for Saturday and Sunday.", "3 days in Rome with two kids, what's doable each day?"],
    publishedAt: "2026-12-15",
    trending: true,
    body: `# Travel Itinerary Planner

Build a day-by-day itinerary that actually works on the ground: sights grouped by area, realistic door-to-door travel times with buffers, opening hours and booking needs flagged for verification, meals placed where the traveller will be, a budget table and a packing list. Then validate the timing with a script so overlaps and impossible transfers are caught before the trip, not on the pavement.

## When to use
- "Plan my trip to…", "3 days in Rome itinerary", "is this itinerary realistic?", "fit Sintra into my Lisbon weekend", "family trip with kids, what's doable per day?", "budget for a week in Japan".
- New plans from scratch, or checking and repairing an itinerary the user already has.

## Inputs to gather
1. Destination(s), exact dates and arrival/departure times (first and last day are half days).
2. Travellers: number, ages (kids, older relatives), mobility limits, pace preference (relaxed ≈ 2 major sights/day, balanced ≈ 3, packed ≈ 4).
3. Interests ranked and must-sees; what they have already seen.
4. Base location (hotel neighbourhood) — or ask to suggest one.
5. Budget level and currency; transport mode (public transport, walking, car).
6. Constraints: dietary needs, bedtimes, events already booked, accessibility.

## Workflow
1. **Cluster by geography first, not by fame.** Group sights into areas reachable within ~20 minutes of each other; one area (or one day trip) per day. Put day trips on days with fewer closures and avoid them on arrival/departure days.
2. **Check closing days and seasonal hours.** Many museums close one weekday; churches close to visitors during services; some sites have seasonal hours. Mark every opening time as "verify" unless the user or an official source you actually checked provided it. Never present remembered hours or prices as confirmed facts.
3. **Order each day** around fixed points (timed tickets, guided tours, shows), then the morning headliner (crowds grow through the day at popular sites), lunch in the area you are in, lighter afternoon, evening near the base.
4. **Estimate realistic times.**
   - Travel: door-to-door from a map app's public transport or walking estimate, plus 15 minutes buffer per move (more with kids or luggage); 20–30 minutes extra for airport/train station security or platform finding.
   - Visit lengths: large museum 2–3 h, palace/castle 1.5–2 h, church 30–45 min, viewpoint 20–30 min, neighbourhood walk 1.5–2 h. Last entry is often 30–60 minutes before closing.
   - Day length ≤ 12 h door to door; one unscheduled hour per day.
5. **Write the plan into \`templates/plan.csv\`** (day, start, end, title, place, kind, travel_min to the next item, opens, closes, cost, booked) and **validate** (when you can run code):
   \`\`\`bash
   python scripts/check_itinerary.py --plan plan.csv --buffer 15 --max-sights 3 --html itinerary.html
   \`\`\`
   It reports ERROR for overlapping slots, gaps shorter than travel time + buffer, visits before opening or after closing; WARN for unbooked timed events, ending within 30 minutes of closing, days over 12 h, too many major sights, missing lunch or dinner windows; CHECK for sights with no opening hours. It also writes a colour-coded HTML timeline (problem items in red). Fix every ERROR; resolve or justify each WARN; leave each CHECK as a "verify" note for the traveller.
6. **Add a Plan B per day** (rain, closure, fatigue): an indoor alternative in the same area.
7. **Budget table** per person: accommodation, local transport (compare passes vs single tickets for the planned journeys), food at the user's level, tickets, 10% buffer. Label every price as an estimate to verify.
8. **Bookings checklist** ordered by urgency: timed-entry sites, popular restaurants, trains with dynamic pricing, tours.
9. **Packing list** tailored to the season, activities (hiking shoes for hilly old towns, modest clothing for religious sites), and documents (ID validity, insurance, offline copies), plus the plug type for the destination.
10. **Deliver** with \`templates/itinerary.md\`; attach the HTML timeline if generated.

## Output format
Follow \`templates/itinerary.md\`: at-a-glance table → one table per day (time, what, where, getting there, cost, notes with **book**/**verify** flags) with Plan B → budget table → bookings checklist → packing list → practical notes. End with the validator summary line ("0 errors, n warnings, n to verify").

## Quality checklist
- [ ] Each day stays in one area or one day trip; no zig-zagging across the city.
- [ ] Every move has a travel time plus buffer; validator shows 0 errors.
- [ ] No more major sights per day than the chosen pace; lunch and dinner placed.
- [ ] Closing days and opening hours marked verify unless confirmed from an official source.
- [ ] Timed tickets listed in the bookings checklist with a book-by date.
- [ ] First and last day respect arrival/departure times and luggage.
- [ ] Budget has a 10% buffer and all prices labelled estimates.
- [ ] Plan B for each day.

## Pitfalls to avoid
- Stating opening hours, prices or timetables from memory as facts: they change and are seasonal.
- Planning 6 sights a day because they are "close on the map": hills, queues and lunch eat the time.
- Forgetting that day trips need the return transport time and the last train.
- Scheduling a timed ticket right after a long transfer with no buffer.
- Ignoring jet lag on day 1 or the checkout + airport time on the last day.
- Generic packing lists that ignore the season and activities.

## Example
**Input:** "Lisbon weekend, Saturday city + Sunday Sintra, balanced pace" with the user's draft schedule (13 items).

**Validator on the draft:** 7 errors, 5 warnings, 1 to verify — Jerónimos (10:00–12:00) overlaps Belém Tower (11:45); 15 minutes between breakfast in Baixa and Belém with 35 minutes of travel; Cabo da Roca leaves 60 minutes for a 60-minute trip back to the 18:00 train; fado show not booked; 4 sights on each day; no lunch on Sunday.

**Repair:** breakfast moves to 09:30 and Jerónimos to 10:50 (35 min travel + 15 buffer); Belém Tower at 12:35 after the 10-minute walk; lunch stays in Belém instead of crossing to Cais do Sodré; Castelo de São Jorge becomes Plan B, replaced by a ticket-free Chiado stroll and a rest at the hotel; dinner then a booked fado show at 20:00. Sunday drops Cabo da Roca, adds lunch in Sintra village and takes the 17:30 train back. Re-run → 0 errors, 0 warnings.
`,
    files: [
      { path: "scripts/check_itinerary.py", content: `#!/usr/bin/env python3
"""Validate the timing of a day-by-day travel itinerary and optionally render it as an HTML timeline.

Standard library only. Input: CSV or JSON rows with
    day, start, end, title, place, kind[, travel_min][, opens][, closes][, cost][, booked]
  - start/end/opens/closes as HH:MM (24 h); end may pass midnight (e.g. 00:30)
  - kind: sight | meal | travel | rest | event | hotel | other
  - travel_min: realistic door-to-door minutes needed to reach the NEXT item (map app estimate)
  - opens/closes: the venue's hours for that day, if known; booked: yes/no for timed tickets

    python scripts/check_itinerary.py --plan plan.csv
    python scripts/check_itinerary.py --plan plan.json --buffer 15 --max-sights 3 --html itinerary.html

Checks: overlapping slots, gaps too short for the stated travel time + buffer, visits outside opening
hours or within 30 min of closing (last entry is often earlier), days longer than --max-hours, too
many major sights per day, missing lunch/dinner windows, and unbooked timed events.
Exit code 1 if any ERROR.
"""
import argparse
import csv
import html
import json
import sys
from collections import defaultdict
from pathlib import Path

KIND_COLOR = {"sight": "#2563eb", "meal": "#d97706", "travel": "#6b7280", "rest": "#059669",
              "event": "#7c3aed", "hotel": "#0f766e", "other": "#475569"}


def mins(t):
    if t is None or str(t).strip() == "":
        return None
    h, m = str(t).strip().split(":")
    return int(h) * 60 + int(m)


def fmt(m):
    m %= 24 * 60
    return f"{m // 60:02d}:{m % 60:02d}"


def load(path):
    p = Path(path)
    if p.suffix.lower() == ".json":
        data = json.loads(p.read_text(encoding="utf8"))
        rows = data["items"] if isinstance(data, dict) else data
    else:
        with open(p, newline="", encoding="utf8") as f:
            rows = list(csv.DictReader(f))
    out = []
    for i, r in enumerate(rows, 1):
        s, e = mins(r["start"]), mins(r["end"])
        if e is not None and s is not None and e < s:
            e += 24 * 60  # passes midnight
        out.append({"row": i, "day": str(r["day"]).strip(), "start": s, "end": e, "title": r["title"].strip(),
                    "place": str(r.get("place", "") or "").strip(), "kind": (r.get("kind") or "other").strip().lower(),
                    "travel": int(r["travel_min"]) if str(r.get("travel_min", "") or "").strip() else None,
                    "opens": mins(r.get("opens")), "closes": mins(r.get("closes")),
                    "cost": float(r["cost"]) if str(r.get("cost", "") or "").strip() else 0.0,
                    "booked": str(r.get("booked", "") or "").strip().lower()})
    return out


def check(items, buffer, max_sights, max_hours):
    issues = []
    days = defaultdict(list)
    for it in items:
        days[it["day"]].append(it)

    def add(level, day, msg):
        issues.append((level, day, msg))

    for day, its in days.items():
        its.sort(key=lambda x: x["start"])
        for a, b in zip(its, its[1:]):
            gap = b["start"] - a["end"]
            if gap < 0:
                add("ERROR", day, f"'{a['title']}' ({fmt(a['start'])}-{fmt(a['end'])}) overlaps '{b['title']}' starting {fmt(b['start'])} by {-gap} min")
                continue
            moving = a["place"] and b["place"] and a["place"] != b["place"] and a["kind"] != "travel"
            if moving:
                need = (a["travel"] if a["travel"] is not None else 0) + buffer
                if a["travel"] is None:
                    add("WARN", day, f"no travel_min from '{a['title']}' ({a['place']}) to '{b['title']}' ({b['place']}): add a map estimate")
                elif gap < need:
                    add("ERROR", day, f"only {gap} min between '{a['title']}' and '{b['title']}', need {a['travel']} travel + {buffer} buffer = {need}")
        for it in its:
            if it["opens"] is not None and it["start"] < it["opens"]:
                add("ERROR", day, f"'{it['title']}' starts {fmt(it['start'])} before opening ({fmt(it['opens'])})")
            if it["closes"] is not None:
                if it["end"] > it["closes"]:
                    add("ERROR", day, f"'{it['title']}' ends {fmt(it['end'])} after closing ({fmt(it['closes'])})")
                elif it["kind"] == "sight" and it["closes"] - it["end"] < 30:
                    add("WARN", day, f"'{it['title']}' ends {it['closes'] - it['end']} min before closing: last entry is often 30-60 min earlier, verify")
            if it["kind"] == "sight" and it["opens"] is None:
                add("CHECK", day, f"opening hours for '{it['title']}' not given: verify on the official site for this date")
            if it["kind"] == "event" and it["booked"] not in ("yes", "y", "true"):
                add("WARN", day, f"'{it['title']}' is a timed event/ticket and is not marked booked")
        span = (its[-1]["end"] - its[0]["start"]) / 60
        if span > max_hours:
            add("WARN", day, f"day runs {fmt(its[0]['start'])}-{fmt(its[-1]['end'])} ({span:.1f} h > {max_hours} h)")
        sights = [i for i in its if i["kind"] in ("sight", "event")]
        if len(sights) > max_sights:
            add("WARN", day, f"{len(sights)} major sights/events (> {max_sights}): drop or move one")

        def has_meal(lo, hi):
            return any(i["kind"] == "meal" and i["start"] < hi and i["end"] > lo for i in its)
        if its[0]["start"] < 12 * 60 and its[-1]["end"] > 15 * 60 and not has_meal(11 * 60 + 30, 15 * 60):
            add("WARN", day, "no lunch slot between 11:30 and 15:00")
        if its[-1]["end"] > 20 * 60 and not has_meal(18 * 60, 22 * 60):
            add("WARN", day, "no dinner slot between 18:00 and 22:00")
    return days, issues


def render_html(days, issues, path, title):
    lo = min(min(i["start"] for i in its) for its in days.values()) // 60 * 60
    hi = -(-max(max(i["end"] for i in its) for its in days.values()) // 60) * 60
    px = 1.2  # pixels per minute
    hours = "".join(f'<div class="h" style="top:{(m - lo) * px}px">{fmt(m)}</div>' for m in range(lo, hi + 1, 60))
    cols = []
    for day, its in days.items():
        blocks, prev_end = [], None
        for it in its:
            top, hgt = (it["start"] - lo) * px, max(18, (it["end"] - it["start"]) * px - 3)
            col = KIND_COLOR.get(it["kind"], KIND_COLOR["other"])
            errs = [m for lv, d, m in issues if lv == "ERROR" and d == day and m.startswith(("'" + it["title"] + "'", "only")) and f"'{it['title']}'" in m]
            left = "42%" if prev_end is not None and it["start"] < prev_end else "0"
            prev_end = max(prev_end or 0, it["end"])
            style = f"top:{top}px;height:{hgt}px;left:{left};border-left-color:{'#dc2626' if errs else col}"
            cls = ("b bad" if errs else "b") + (" short" if hgt < 40 else "")
            mark = f'<em>⚠ {len(errs)}</em>' if errs else ""
            sub = f"{fmt(it['start'])}–{fmt(it['end'])}" + (f" · {html.escape(it['place'])}" if it["place"] else "")
            blocks.append(f'<div class="{cls}" style="{style}"><div class="in">{mark}'
                          f'<b>{html.escape(it["title"])}</b><span>{sub}</span></div></div>')
            if it["travel"]:
                blocks.append(f'<div class="t" style="top:{(it["end"] - lo) * px}px">↓ {it["travel"]} min</div>')
        n_err = sum(1 for lv, d, _ in issues if d == day and lv == "ERROR")
        n_warn = sum(1 for lv, d, _ in issues if d == day and lv == "WARN")
        cost = sum(i["cost"] for i in its)
        badge = f'<span class="ok">✓ timing OK</span>' if not n_err else f'<span class="err">{n_err} error(s)</span>'
        cols.append(f'<div class="day"><h2>{html.escape(day)}</h2><p class="meta">{badge} · {n_warn} warning(s) · cost {cost:.0f}</p>'
                    f'<div class="grid" style="height:{(hi - lo) * px}px">{"".join(blocks)}</div></div>')
    legend = "".join(f'<span><i style="background:{c}"></i>{k}</span>' for k, c in KIND_COLOR.items())
    css = """body{font:14px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:24px;color:#111;background:#fff}
h1{font-size:22px;margin:0 0 4px}.legend{color:#555;margin-bottom:14px}.legend span{margin-right:14px}
.legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px}
.wrap{display:flex;gap:14px}.hours{position:relative;width:44px;margin-top:49px}.h{position:absolute;font-size:11px;color:#888;transform:translateY(-6px)}
.day{flex:1;min-width:0}.day h2{font-size:16px;margin:0}.meta{margin:2px 0 10px;color:#555;font-size:12px;height:16px}
.grid{position:relative;border-top:1px solid #e5e7eb;background:repeating-linear-gradient(#fff 0 GRIDApx,#e5e7eb GRIDApx GRIDBpx)}
.b{position:absolute;left:0;right:0;border-left:4px solid;background:#f8fafc;border-radius:4px;overflow:hidden}
.in{padding:3px 6px;height:100%;box-sizing:border-box}.b b{display:block;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.b span{font-size:11px;color:#555}.t{position:absolute;right:4px;font-size:10.5px;color:#6b7280;transform:translateY(-2px)}
.bad{background:#fef2f2}.b em{float:right;font-style:normal;color:#dc2626;font-weight:700;font-size:12px}
.short b{display:inline}.short span{margin-left:6px}
.ok{color:#059669;font-weight:600}.err{color:#dc2626;font-weight:600}"""
    css = css.replace("GRIDA", str(60 * px - 1)).replace("GRIDB", str(60 * px))
    page = (f"<!doctype html><html><head><meta charset='utf-8'><title>{html.escape(title)}</title><style>{css}</style></head><body>"
            f"<h1>{html.escape(title)}</h1><div class='legend'>{legend}</div><div class='wrap'><div class='hours'>{hours}</div>"
            f"{''.join(cols)}</div></body></html>")
    Path(path).write_text(page, encoding="utf8")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--plan", required=True)
    ap.add_argument("--buffer", type=int, default=15, help="minutes of slack on top of travel time (default 15)")
    ap.add_argument("--max-sights", type=int, default=3)
    ap.add_argument("--max-hours", type=float, default=12)
    ap.add_argument("--html", help="write an HTML day-by-day timeline")
    ap.add_argument("--title", default="Itinerary")
    a = ap.parse_args()

    items = load(a.plan)
    days, issues = check(items, a.buffer, a.max_sights, a.max_hours)
    order = {"ERROR": 0, "WARN": 1, "CHECK": 2}
    for day, its in days.items():
        cost = sum(i["cost"] for i in its)
        print(f"{day}: {len(its)} items, {fmt(its[0]['start'])}-{fmt(its[-1]['end'])}, cost {cost:.2f}")
        for lv, d, msg in sorted((x for x in issues if x[1] == day), key=lambda x: order[x[0]]):
            print(f"  {lv:<5} {msg}")
    n = {k: sum(1 for x in issues if x[0] == k) for k in order}
    total = sum(i["cost"] for i in items)
    print(f"\\n{len(days)} day(s), {len(items)} items, total planned cost {total:.2f} · "
          f"{n['ERROR']} error(s), {n['WARN']} warning(s), {n['CHECK']} to verify")
    if a.html:
        render_html(days, issues, a.html, a.title)
        print(f"wrote {a.html}")
    sys.exit(1 if n["ERROR"] else 0)


if __name__ == "__main__":
    main()
` },
      { path: "templates/itinerary.md", content: `# [Destination] — [n] days, [dates] · [travellers] · pace: [relaxed/balanced/packed]

> Opening hours, prices and timetables change: every item marked **verify** must be checked on the official site or the operator's app for your exact date before you go.

## At a glance
| Day | Area / theme | Highlights | Bookings needed | Est. cost |
|---|---|---|---|---|

## Day 1 — [weekday date] · [area/theme]
| Time | What | Where | Getting there | Cost | Notes |
|---|---|---|---|---|---|
| 09:00–09:45 | Breakfast | | | | |
| 10:05–12:00 | [Sight] | | [mode, minutes] | | Timed ticket — **book**; hours **verify** |
**Plan B (rain / closed):** …
**Evening options:** …

## Budget (per person, [currency])
| Item | Per day | Days | Total | Note |
|---|---|---|---|---|
| Accommodation | | | | |
| Local transport | | | | [pass vs single tickets] |
| Food | | | | |
| Sights & tickets | | | | |
| Buffer (10%) | | | | |
| **Total** | | | | |

## Bookings checklist (in order of urgency)
- [ ] [Timed ticket] — book by [date]; sells out on weekends

## Packing list
**Documents:** passport/ID (validity rules), insurance, booking confirmations offline
**Weather-specific:** …
**Activity-specific:** …
**Tech:** adapter type [x], power bank, offline maps downloaded

## Practical notes
- Transport card / passes · tipping norms · closing days (many museums close one weekday) · emergency number
` },
      { path: "templates/plan.csv", content: `day,start,end,title,place,kind,travel_min,opens,closes,cost,booked
Day 1 · Area name,09:00,09:45,Breakfast,Hotel,meal,20,,,0,
Day 1 · Area name,10:05,12:00,Main sight (timed ticket),Neighbourhood A,sight,15,09:30,18:00,20,yes
Day 1 · Area name,12:30,13:30,Lunch near sight,Neighbourhood A,meal,25,,,25,
` },
    ],
  },
  {
    slug: "meal-prep-planner",
    title: "Meal Prep Planner",
    category: "career-life",
    tagline: "A week of meals, one merged shopping list by aisle, and a prep session that fits your Sunday — allergies respected.",
    description: "Plans a realistic week of meals around time, budget, equipment and stated allergies, then builds a merged, de-duplicated shopping list with a bundled script (scales servings, combines units, groups by aisle, flags avoided ingredients), a parallel prep-session schedule, storage and reheating times and a leftover reuse map. General guidance only, no medical or diet claims. Use when the user asks for a meal plan, meal prep, batch cooking or a shopping list from recipes.",
    tools: ["Python", "Google Sheets"],
    tags: ["meal prep", "meal plan", "shopping list", "batch cooking", "recipes", "allergies"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-code", "claude-api"],
    outcomes: ["Weekly meal table", "Merged shopping list grouped by aisle (Markdown and printable HTML)", "Allergen check against the user's avoid list", "Prep session timeline with parallel lanes", "Storage, reheating and leftover reuse plan"],
    examplePrompts: ["Meal prep plan for 2 people, 1.5 hours on Sunday, peanut allergy in the house.", "Turn these 5 recipes into one shopping list.", "Cheap batch-cook lunches for the week with a shopping list."],
    publishedAt: "2026-12-15",
    trending: true,
    body: `# Meal Prep Planner

Plan a realistic week of meals around the user's time, budget, tastes and stated allergies, then produce a merged shopping list grouped by aisle, a parallelised prep-session schedule, storage times and a leftover-reuse map so nothing is wasted. General guidance only: no medical or diet claims.

## When to use
- "Make me a meal plan for the week", "meal prep for 2 people, 1 hour on Sunday", "shopping list for these recipes", "cheap high-protein lunches I can batch cook", "use up what's in my fridge", "we have a nut allergy at home".
- Also to turn a set of existing recipes into one shopping list with combined quantities.

## Inputs to gather
1. People and servings: adults/children, which meals to cover (breakfast, lunch, dinner), eating out days.
2. **Allergies and intolerances — ask explicitly** even if not mentioned, and record the exact list. Also dietary pattern (vegetarian, halal, no pork…) and strong dislikes.
3. Time: one prep session (when, how long) plus weeknight cooking minutes available.
4. Equipment: oven, hob rings, microwave, slow cooker/air fryer, number of containers, freezer space.
5. Budget level and where they shop; pantry staples already at home.
6. Goals stated by the user (e.g. "more vegetables", "high protein", "cheap"). If they mention a medical condition (diabetes, kidney disease, pregnancy, eating disorder) or ask for a weight-loss/calorie prescription, give general planning help only and recommend a doctor or registered dietitian for targets.

## Workflow
1. **Choose 4–6 base recipes, not 21.** A typical week: 2 batch-cooked mains (4 servings each) + 1–2 quick fresh dinners + 1 breakfast batch + 1 flexible meal (leftovers/eat out). Rotate cuisines so batch meals don't feel repetitive.
2. **Design ingredient overlap.** Each perishable bought should appear in at least two meals (spinach in curry and omelette; feta in wraps and omelette; half a red onion reused). Use the whole pack sizes stores sell.
3. **Respect food safety for timing.** Cooked leftovers kept in the fridge are commonly advised to be eaten within about 3–4 days; freeze portions intended for day 4+ and thaw them in the fridge. Cool cooked food quickly (shallow containers) and refrigerate within about 2 hours; reheat until steaming hot throughout; reheat rice only once. Follow the user's local food-safety authority if they ask for exact rules.
4. **Write the plan as JSON** (\`templates/week-plan.json\`: recipes with servings and ingredient lines, the week's plan, pantry items, avoid list) and **build the shopping list** (when you can run code):
   \`\`\`bash
   python scripts/shopping_list.py --plan week.json --out shopping.md --html shopping.html
   \`\`\`
   It parses quantities (fractions, ½, ranges, metric and US units), scales each recipe to planned servings, merges the same ingredient across recipes (g+kg, tsp+tbsp+cup, cloves, cans), keeps mass and volume separate where they can't be converted safely (flagged "mixed units: check"), groups by aisle, moves pantry items to "Already at home", and **flags any ingredient matching the avoid list** (peanut also matches satay; gluten matches pasta, bread, soy sauce…) with exit code 1.
5. **Allergen gate.** If the script (or your own check without code) flags anything, replace the recipe or ingredient — never "use less" or "pick it out" — and re-run until there are 0 matches. Remind the user that packaged products can carry "may contain" warnings: check labels.
6. **Resolve mixed units** by converting to how the item is sold (200 g spinach + 2 handfuls ≈ one 260 g bag) and round up to store pack sizes.
7. **Schedule the prep session** in parallel lanes: oven (traybakes, roasting), hob (grains, curry), cold prep (chopping, overnight oats, sauces). Start the longest-cooking item first; chop everything for the session in one go; total time = longest lane + 15 minutes for portioning and cleaning.
8. **Storage plan**: per dish, fridge days, freezer suitability, reheat method; label containers with the day they are meant for.
9. **Leftover reuse map**: where each leftover or half-used ingredient goes next.
10. **Deliver** with \`templates/meal-plan.md\`, including the general-guidance note and the allergy list as stated by the user.

## Output format
Follow \`templates/meal-plan.md\`: week table → shopping list by aisle (script output) → prep session timeline with parallel lanes → storage & reheating table → leftover reuse map → swaps (unavailable, cheaper, faster).

## Quality checklist
- [ ] Allergy list asked and recorded; avoid-list matches = 0 after swaps.
- [ ] Every perishable used in 2+ meals or sized to the pack; no half-used items left without a plan.
- [ ] Meals for days 4+ come from the freezer or are cooked fresh, not 5-day-old fridge leftovers.
- [ ] Shopping list merged with quantities and no "mixed units" left unresolved.
- [ ] Prep session fits the stated time, with parallel oven/hob/cold lanes.
- [ ] Weeknight cooking within the stated minutes.
- [ ] No calorie or medical targets; general-guidance note present.

## Pitfalls to avoid
- Seven different dinners each needing fresh herbs: waste and cost. Overlap ingredients.
- Treating "may contain" or cross-contact as irrelevant for a stated severe allergy: flag it.
- Promising health outcomes ("this plan will lower cholesterol", "lose 2 kg"): out of scope.
- Ignoring equipment: three oven dishes at different temperatures in one oven.
- Scaling spices linearly for very large batches without tasting: suggest adding the last third to taste.
- Quantities in units the shop doesn't sell (37 g of feta): round to packs.

## Example
**Input:** 2 adults, 1.5-hour Sunday prep, weekday breakfasts + 3 dinners + Saturday brunch, "peanut allergy in the house", 6 recipes including a satay noodle bowl the user likes.

**Script on the draft:** 31 list items, 7 merged across recipes (garlic 6 cloves, red pepper 3, feta 160 g, honey, olive oil…), spinach "200 g + 2 handfuls" flagged mixed units, and **peanut butter flagged against the avoid list**.

**Fix:** satay bowl becomes a sesame-free ginger-soy noodle bowl (no peanut), spinach rounded to one 260 g bag; re-run → 0 avoid-list matches.
`,
    files: [
      { path: "scripts/shopping_list.py", content: `#!/usr/bin/env python3
"""Build a merged, de-duplicated shopping list from a weekly meal plan.

Standard library only. Input JSON (see templates/week-plan.json):
  {"people": 2,
   "recipes": {"Chicken traybake": {"serves": 4, "ingredients": ["600 g chicken thighs", "2 red peppers", ...]}},
   "plan": [{"day": "Mon", "meal": "dinner", "recipe": "Chicken traybake", "servings": 2}, ...],
   "pantry": ["salt", "olive oil"],            # optional: items already at home, listed separately
   "avoid": ["peanut", "shellfish"]}          # optional: allergens / ingredients to flag

    python scripts/shopping_list.py --plan week.json
    python scripts/shopping_list.py --plan week.json --out shopping.md --html shopping.html --json shopping.json

What it does: parses quantities (1/2, 1 1/2, ½, 2-3, 1.5), units and names; scales each recipe to the
planned servings; merges the same ingredient across recipes (g+kg, ml+l, tsp+tbsp+cup, counts);
keeps mass and volume separate when they cannot be converted safely; groups by store aisle; flags
anything matching an avoided ingredient. Exit code 1 if an avoided ingredient is found.
"""
import argparse
import html
import json
import math
import re
import sys
from collections import defaultdict
from fractions import Fraction
from pathlib import Path

UNITS = {  # alias -> (dimension, factor to base unit)
    "g": ("mass", 1), "gram": ("mass", 1), "grams": ("mass", 1), "kg": ("mass", 1000), "oz": ("mass", 28.35),
    "lb": ("mass", 453.6), "lbs": ("mass", 453.6),
    "ml": ("vol", 1), "l": ("vol", 1000), "litre": ("vol", 1000), "liter": ("vol", 1000), "dl": ("vol", 100), "cl": ("vol", 10),
    "tsp": ("vol", 5), "teaspoon": ("vol", 5), "teaspoons": ("vol", 5), "tbsp": ("vol", 15), "tablespoon": ("vol", 15),
    "tablespoons": ("vol", 15), "cup": ("vol", 240), "cups": ("vol", 240),
    "clove": ("clove", 1), "cloves": ("clove", 1), "can": ("can", 1), "cans": ("can", 1), "tin": ("can", 1), "tins": ("can", 1),
    "bunch": ("bunch", 1), "bunches": ("bunch", 1), "pinch": ("pinch", 1), "handful": ("handful", 1), "handfuls": ("handful", 1),
    "slice": ("slice", 1), "slices": ("slice", 1), "pack": ("pack", 1), "packs": ("pack", 1), "jar": ("jar", 1),
}
VULGAR = {"½": "1/2", "⅓": "1/3", "⅔": "2/3", "¼": "1/4", "¾": "3/4", "⅛": "1/8"}
DESCRIPTORS = r"\\b(fresh|large|small|medium|chopped|diced|sliced|minced|grated|finely|roughly|boneless|skinless|ripe|" \\
              r"cooked|uncooked|dried|frozen|tinned|canned|tins?|cans?|jars?|packs?|bags?|peeled|crushed|to taste|optional|of|about|approx\\.?)\\b"
AISLES = [
    ("Produce", ["onion", "garlic", "pepper", "tomato", "carrot", "potato", "spinach", "lettuce", "cucumber", "lemon", "lime",
                 "apple", "banana", "berry", "broccoli", "courgette", "zucchini", "mushroom", "ginger", "coriander", "cilantro",
                 "parsley", "basil", "avocado", "spring onion", "scallion", "sweet potato", "cabbage", "kale", "chilli", "chili", "leek"]),
    ("Meat & fish", ["chicken", "beef", "pork", "lamb", "turkey", "salmon", "cod", "tuna", "prawn", "shrimp", "bacon", "sausage", "mince"]),
    ("Dairy & eggs", ["milk", "yoghurt", "yogurt", "cheese", "feta", "butter", "cream", "egg", "parmesan", "mozzarella"]),
    ("Bakery", ["bread", "tortilla", "wrap", "pitta", "pita", "bun"]),
    ("Tins & jars", ["chickpea", "bean", "lentil", "coconut milk", "passata", "tomato puree", "stock", "peanut butter", "pesto"]),
    ("Dry goods", ["rice", "pasta", "noodle", "oat", "flour", "quinoa", "couscous", "sugar", "nut", "peanut", "almond", "seed"]),
    ("Spices & condiments", ["salt", "black pepper", "cumin", "paprika", "oregano", "curry", "soy sauce", "vinegar", "oil", "honey",
                             "mustard", "chilli flakes", "cinnamon", "turmeric", "garam masala", "sesame"]),
    ("Frozen", ["frozen", "pea", "sweetcorn"]),
]
ALLERGEN_WORDS = {  # what an avoid term also matches
    "peanut": ["peanut", "groundnut", "satay"], "tree nut": ["almond", "cashew", "walnut", "pecan", "hazelnut", "pistachio", "nuts"],
    "shellfish": ["prawn", "shrimp", "crab", "lobster", "mussel", "scallop", "clam", "oyster"], "fish": ["salmon", "cod", "tuna", "anchov", "fish sauce"],
    "milk": ["milk", "cheese", "butter", "cream", "yoghurt", "yogurt", "feta", "parmesan", "mozzarella"], "dairy": ["milk", "cheese", "butter", "cream", "yoghurt", "yogurt", "feta", "parmesan", "mozzarella"],
    "egg": ["egg", "mayonnaise"], "gluten": ["flour", "bread", "pasta", "couscous", "tortilla", "wrap", "pitta", "noodle", "soy sauce", "barley"],
    "soy": ["soy", "tofu", "edamame"], "sesame": ["sesame", "tahini"],
}


def qty(s):
    s = s.strip()
    for k, v in VULGAR.items():
        s = s.replace(k, " " + v)
    s = s.strip()
    m = re.match(r"^(\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:\\.\\d+)?)(?:\\s*(?:-|–|to)\\s*(\\d+(?:\\.\\d+)?))?\\s*", s)
    if not m:
        return None, s
    a = sum(Fraction(p) for p in m.group(1).split())
    if m.group(2):  # range: take the upper bound so you buy enough
        a = Fraction(m.group(2))
    return float(a), s[m.end():]


def singular(w):
    if w.endswith("ies") and len(w) > 4:
        return w[:-3] + "y"
    if w.endswith("oes"):
        return w[:-2]
    if w.endswith("s") and not w.endswith(("ss", "us", "is")) and len(w) > 3:
        return w[:-1]
    return w


def parse(line):
    raw = line
    line = re.sub(r"\\(.*?\\)", "", line.lower())
    line = line.split(",")[0]  # "onion, finely chopped" -> "onion"
    q, rest = qty(line)
    unit = None
    m = re.match(r"^([a-z]+)\\.?\\s+", rest)
    if m and m.group(1) in UNITS:
        unit, rest = m.group(1), rest[m.end():]
    name = re.sub(DESCRIPTORS, " ", rest)
    name = re.sub(r"[^a-z' -]", " ", name)
    words = [singular(w) for w in name.split()]
    if q is not None and unit is None and len(words) > 1 and words[-1] in UNITS:
        unit = words.pop()  # "3 garlic cloves" -> 3 clove garlic
    name = " ".join(words) or raw.lower().strip()
    return {"qty": q, "unit": unit, "name": name, "raw": raw}


# names that read better in the plural on a shopping list
PLURAL = {"oat": "oats", "berry": "berries", "chickpea": "chickpeas", "egg noodle": "egg noodles", "lentil": "lentils",
          "bean": "beans", "pea": "peas", "egg": "eggs", "tortilla wrap": "tortilla wraps"}


def aisle(name):
    best, best_len = "Other", 0
    for a, kws in AISLES:  # longest keyword wins: "black pepper" -> spices, "red pepper" -> produce
        for k in kws:
            if k in name and len(k) > best_len:
                best, best_len = a, len(k)
    return best


def nice(dim, base):
    if dim == "mass":
        return f"{base / 1000:.2f}".rstrip("0").rstrip(".") + " kg" if base >= 1000 else f"{math.ceil(base / 5) * 5:.0f} g"
    if dim == "vol":
        cups = f" ({base / 240:.2f}".rstrip("0").rstrip(".") + " cups)" if base >= 240 else ""
        if base >= 1000:
            return f"{base / 1000:.2f}".rstrip("0").rstrip(".") + " l" + cups
        if base < 15:
            return f"{base / 5:.1f} tsp".replace(".0 ", " ")
        if base < 60:
            return f"{base / 15:.1f} tbsp".replace(".0 ", " ")
        return f"{math.ceil(base / 10) * 10:.0f} ml" + cups
    if dim == "count":
        n = math.ceil(base - 1e-9)
        return f"{n}"
    n = math.ceil(base - 1e-9)
    return f"{n} {dim}{'s' if n > 1 and dim not in ('pinch',) else ''}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--plan", required=True)
    ap.add_argument("--out", help="markdown shopping list")
    ap.add_argument("--html", help="printable HTML shopping list")
    ap.add_argument("--json")
    a = ap.parse_args()

    data = json.loads(Path(a.plan).read_text(encoding="utf8"))
    recipes, plan = data["recipes"], data["plan"]
    pantry = {singular(p.lower().strip()) for p in data.get("pantry", [])}
    avoid = [x.lower().strip() for x in data.get("avoid", [])]
    missing = sorted({p["recipe"] for p in plan if p["recipe"] not in recipes})
    if missing:
        sys.exit(f"recipes used in the plan but not defined: {', '.join(missing)}")

    servings = defaultdict(float)
    for p in plan:
        servings[p["recipe"]] += p.get("servings", data.get("people", 1))
    totals = defaultdict(lambda: defaultdict(float))  # name -> dim -> base qty
    used_in = defaultdict(set)
    unparsed = []
    for rname, serv in servings.items():
        r = recipes[rname]
        factor = serv / r["serves"]
        for line in r["ingredients"]:
            it = parse(line)
            if it["qty"] is None:  # "salt and black pepper" -> two to-taste items
                for nm in re.split(r"\\s+(?:and|&)\\s+", it["name"]):
                    used_in[nm].add(rname)
                    totals[nm]["to taste"] += 0
                continue
            used_in[it["name"]].add(rname)
            if it["unit"]:
                dim, f = UNITS[it["unit"]]
                totals[it["name"]][dim] += it["qty"] * f * factor
            else:
                totals[it["name"]]["count"] += it["qty"] * factor

    flags = []
    for name in totals:
        for av in avoid:
            words = ALLERGEN_WORDS.get(av, [av])
            if any(w in name for w in words):
                flags.append((name, av, sorted(used_in[name])))

    groups = defaultdict(list)
    for name in sorted(totals):
        dims = totals[name]
        parts = [nice(d, v) for d, v in dims.items() if d != "to taste"] or ["to taste"]
        entry = {"name": PLURAL.get(name, name), "amount": " + ".join(parts), "recipes": sorted(used_in[name]),
                 "mixed_units": len([d for d in dims if d != "to taste"]) > 1,
                 "flag": next((av for n, av, _ in flags if n == name), None)}
        groups["Already at home (check)" if name in pantry else aisle(name)].append(entry)

    n_items = sum(len(v) for v in groups.values())
    merged = sum(1 for v in groups.values() for e in v if len(e["recipes"]) > 1)
    meals = len(plan)
    total_servings = sum(servings.values())
    order = [x for x, _ in AISLES] + ["Other", "Already at home (check)"]
    print(f"{meals} planned meals, {len(servings)} recipes, {total_servings:g} servings -> {n_items} list items "
          f"({merged} merged across recipes)")
    for g in order:
        if g not in groups:
            continue
        print(f"\\n{g.upper()}")
        for e in groups[g]:
            note = "  [mixed units: check]" if e["mixed_units"] else ""
            fl = f"  !! AVOID ({e['flag']})" if e["flag"] else ""
            print(f"  [ ] {e['name']:<24} {e['amount']:<18} {len(e['recipes'])} recipe(s){note}{fl}")
    if flags:
        print("\\nAVOID-LIST MATCHES:")
        for name, av, rs in flags:
            print(f"  '{name}' matches '{av}' in: {', '.join(rs)}")

    if a.out:
        md = [f"# Shopping list — {meals} meals, {total_servings:g} servings", ""]
        for g in order:
            if g in groups:
                md += [f"## {g}"] + [f"- [ ] {e['name']} — {e['amount']}" + (" (mixed units: check)" if e["mixed_units"] else "")
                                     + (f" **AVOID: {e['flag']}**" if e["flag"] else "") for e in groups[g]] + [""]
        Path(a.out).write_text("\\n".join(md), encoding="utf8")
        print(f"\\nwrote {a.out}")
    if a.html:
        cols = []
        for g in order:
            if g not in groups:
                continue
            lis = "".join(f"<li class='{'flag' if e['flag'] else ''}'><span class='box'></span><span class='n'>{html.escape(e['name'])}</span>"
                          f"<span class='q'>{html.escape(e['amount'])}</span>"
                          + (f"<span class='m'>×{len(e['recipes'])}</span>" if len(e["recipes"]) > 1 else "") + "</li>" for e in groups[g])
            cols.append(f"<section><h2>{html.escape(g)}</h2><ul>{lis}</ul></section>")
        week = "".join(f"<tr><td>{html.escape(p['day'])}</td><td>{html.escape(p['meal'])}</td><td>{html.escape(p['recipe'])}</td>"
                       f"<td>{p.get('servings', data.get('people', 1)):g}</td></tr>" for p in plan)
        css = """body{font:14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:28px;color:#111;background:#fff}
h1{font-size:22px;margin:0}.sub{color:#555;margin:4px 0 18px}.wrap{display:grid;grid-template-columns:1fr 2fr;gap:28px}
table{border-collapse:collapse;width:100%;font-size:13px}td{border-bottom:1px solid #eee;padding:4px 6px}td:last-child{text-align:right}
.lists{columns:2;column-gap:28px}section{break-inside:avoid;margin-bottom:16px}h2{font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:#0f766e;margin:0 0 6px}
ul{list-style:none;margin:0;padding:0}li{display:flex;gap:8px;align-items:center;padding:3px 0;border-bottom:1px dashed #e5e7eb}
.box{width:12px;height:12px;border:1.5px solid #999;border-radius:3px;flex:none}.n{flex:1}.q{font-variant-numeric:tabular-nums;color:#111;font-weight:600}
.m{font-size:11px;color:#0f766e;background:#ecfdf5;border-radius:8px;padding:0 6px}.flag .n{color:#dc2626;font-weight:700}.flag .n:after{content:' ⚠ avoid';font-size:11px}
h3{font-size:13px;margin:0 0 6px;color:#555;text-transform:uppercase;letter-spacing:.06em}"""
        page = (f"<!doctype html><html><head><meta charset='utf-8'><title>Shopping list</title><style>{css}</style></head><body>"
                f"<h1>Shopping list</h1><p class='sub'>{meals} meals · {len(servings)} recipes · {total_servings:g} servings · "
                f"{n_items} items, {merged} merged across recipes (×n = used in n recipes)</p>"
                f"<div class='wrap'><div><h3>The week</h3><table>{week}</table></div><div class='lists'>{''.join(cols)}</div></div></body></html>")
        Path(a.html).write_text(page, encoding="utf8")
        print(f"wrote {a.html}")
    if a.json:
        Path(a.json).write_text(json.dumps({"items": n_items, "merged": merged, "groups": groups,
                                            "avoid_matches": flags}, indent=2, default=list), encoding="utf8")
    sys.exit(1 if flags else 0)


if __name__ == "__main__":
    main()
` },
      { path: "templates/meal-plan.md", content: `# Meal prep plan — week of [date] · [people] · [prep time available]

> General meal-planning guidance, not medical or dietary advice. Allergies/intolerances stated: [list] — every recipe and the shopping list were checked against them; always read product labels ("may contain").

## The week
| Day | Breakfast | Lunch | Dinner | Notes |
|---|---|---|---|---|
| Mon | | | | [leftover from…] |

## Shopping list ([n] items, grouped by aisle)
[output of scripts/shopping_list.py]

## Prep session — [day], [total time]
| Time | Step | Equipment | Runs in parallel with |
|---|---|---|---|
| 0:00 | Oven on 200 °C; rice on | oven, pot | — |

## Storage & reheating
| Dish | Fridge (days) | Freezer | Reheat |
|---|---|---|---|

## Leftover & ingredient reuse map
- [Ingredient bought for A] → also used in [B] on [day]
- [Leftover] → [new meal]

## Swaps
- If [ingredient] is unavailable: …
- Budget swap: … · Faster swap: …
` },
      { path: "templates/week-plan.json", content: `{
  "people": 2,
  "avoid": [],
  "pantry": ["salt", "black pepper", "olive oil"],
  "recipes": {
    "Recipe name": {"serves": 4, "ingredients": ["400 g main protein", "1 onion, diced", "2 garlic cloves", "1 tbsp olive oil", "250 g rice"]}
  },
  "plan": [
    {"day": "Sun (prep)", "meal": "batch", "recipe": "Recipe name", "servings": 4}
  ]
}
` },
    ],
  },
];

export default skills;
