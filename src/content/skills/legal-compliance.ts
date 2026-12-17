import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "contract-review-risk-checklist",
    title: "Contract Review Risk Checklist",
    category: "legal-compliance",
    tagline: "Spot the risky clauses in any commercial contract before you sign — with a redline plan for your lawyer.",
    description: "Reviews commercial contracts (SaaS agreements, MSAs, vendor, reseller, agency and services contracts) clause by clause against a risk checklist: liability caps, indemnities, auto-renewal, termination, IP, data protection, payment, governing law. Produces a risk-rated issue list, plain-English summary and suggested redlines for counsel. Use when the user asks to review a contract, check an agreement before signing, find red flags, or summarize contract terms. Not legal advice.",
    tools: ["Microsoft Word", "Google Docs", "Python", "python-docx", "DocuSign"],
    tags: ["contract review", "legal", "risk", "redlines", "commercial contracts"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["Plain-English summary of key commercial terms", "Risk-rated issue list (high, medium, low) with clause references", "Suggested redline language and fallback positions", "Questions to raise with the counterparty", "Keyword scan of the document for risky clauses"],
    examplePrompts: ["Review this SaaS vendor agreement and tell me what's risky before I sign.", "Summarize the key terms of this MSA — payment, termination, liability.", "We're the supplier — what should we push back on in this customer contract?"],
    publishedAt: "2026-01-20",
    featured: true,
    body: `# Contract Review Risk Checklist

Help the user understand what a contract obliges them to do, where the risk sits, and what to negotiate, so their lawyer's time is spent on the real issues. Always begin and end the output with the disclaimer: **"This is an informational review, not legal advice. Have a qualified lawyer in the relevant jurisdiction review before signing."**

## When to use
- Pre-signature review of commercial B2B contracts: SaaS subscriptions, MSAs and SOWs, vendor/supplier, reseller, agency, consulting, partnership agreements.
- Summarizing key terms for a non-lawyer stakeholder.
- Preparing a negotiation list.

Do not use as the sole review for: M&A documents, employment contracts with litigation risk, real estate, regulated financial products, or anything where the user indicates a dispute is already underway. Recommend a lawyer immediately in those cases.

## Inputs to gather
1. The contract text (full, including schedules, order forms, referenced policies like an AUP or DPA).
2. Which party the user is (customer or supplier), and their leverage (big customer, small vendor, standard click-through).
3. Deal value, term and what is being bought or sold.
4. Jurisdictions of both parties.
5. The user's red lines (e.g. "we cannot accept unlimited liability", "we need termination for convenience").

## Workflow
1. **Map the document.** List all sections, schedules and documents incorporated by reference (URLs to online terms count: they can change unilaterally; flag them). If a file is available, run the keyword scanner to locate risky clauses quickly:
   \`\`\`bash
   pip install python-docx
   python scripts/clause_scan.py contract.docx > scan.md
   \`\`\`
   The scan is a locator, not a review. Read every clause anyway.
2. **Extract the commercial terms** into the summary table: parties, effective date, term, renewal mechanism and notice window, fees and payment terms, price increase rights, deliverables/SLA, termination rights, liability cap, governing law and venue.
3. **Review against the checklist** in \`references/contract-checklist.md\`, section by section. For each issue record: clause number, quote (short), why it matters for this user, risk rating, suggested change, fallback position.
4. **Rate risk** using impact x likelihood:
   - High: uncapped or very large financial exposure, loss of key IP, inability to exit, regulatory non-compliance (e.g. personal data processed with no DPA), one-sided unilateral changes to core terms.
   - Medium: unfavorable but bounded terms (short cure periods, broad audit rights, long auto-renewal notice windows).
   - Low: drafting clarity, minor process terms.
5. **Check internal consistency:** defined terms used but never defined, conflicting order-of-precedence clauses, cross-references to wrong sections, missing schedules.
6. **Draft redlines.** For each High and Medium issue propose specific replacement language, phrased neutrally, plus a fallback the user could accept. Mark all language as a proposal for counsel review.
7. **Prepare the negotiation list**: issues ordered by priority, the ask, the rationale to give the counterparty, and what to trade.

## Key clause guidance (customer and supplier perspective)
- **Limitation of liability:** look for a cap (commonly expressed as fees paid or payable over the prior 12 months), exclusions of indirect damages, and carve-outs (confidentiality, data breach, IP indemnity, gross negligence, fraud). Check that carve-outs are mutual and not so broad that the cap is meaningless.
- **Indemnities:** who indemnifies whom for what (IP infringement, data breaches, third-party claims), process (notice, control of defense), and whether indemnities are capped.
- **Term and renewal:** auto-renewal length, notice window to cancel, price increase on renewal (seek a cap or notice requirement).
- **Termination:** for convenience (who has it?), for cause with cure period, effect of termination (data return, refunds of prepaid fees, transition assistance).
- **IP:** who owns deliverables, background IP, licenses granted, feedback clauses, use of customer data to train models (flag explicitly for AI vendors).
- **Data protection:** if personal data is processed for the customer, a data processing agreement (e.g. GDPR Article 28 terms) should be attached; check security commitments and breach notification timing.
- **Payment:** net terms, late fees, suspension rights, disputed invoices process, taxes.
- **Assignment and change of control:** can the other party assign to a competitor?
- **Governing law and disputes:** which law, which courts or arbitration, language.
- **Unilateral changes:** right to modify terms or policies by posting online; require notice and a right to terminate.
- **Non-solicitation, exclusivity, non-compete, most-favored-customer:** flag all; they restrict the business.

## Output format
\`\`\`
DISCLAIMER: informational review, not legal advice.
## Summary of key terms (table)
## Top 5 issues (one line each)
## Issue register
| # | Clause | Issue | Risk | Proposed change | Fallback |
## Consistency and drafting issues
## Questions for the counterparty
## Questions for your lawyer
DISCLAIMER repeated.
\`\`\`

## Quality checklist
- [ ] Every issue cites a clause number and quotes the language.
- [ ] Risk ratings reflect the user's side (customer vs supplier).
- [ ] Incorporated-by-reference documents identified.
- [ ] Data protection, liability, termination and renewal always assessed.
- [ ] Disclaimer present at top and bottom.

## Example
Input: "Review this SaaS vendor agreement before I sign. We are the customer, a 40-person company; 36k a year." The contract says: "12.1 This Agreement renews automatically for successive 36-month terms unless either party gives notice at least 90 days before the end of the then-current term. 12.4 Provider may revise the Fees on each renewal." and "9.2 Provider's aggregate liability shall not exceed the Fees paid in the three (3) months preceding the claim."

Expected start of output:
- Top issues: (1) 36-month auto-renewal with a 90-day window and uncapped renewal price increase (12.1, 12.4) — High; (2) liability cap of 3 months of fees, about 9k, with no carve-out for data breach (9.2) — High; (3) [next issue].

| # | Clause | Issue | Risk | Proposed change | Fallback |
|---|---|---|---|---|---|
| 1 | 12.1 / 12.4 | Locked in for 3 more years at a price the vendor sets | High | Renewal for 12-month terms; notice 30 days; increases capped at [5]% or CPI with 60 days' notice | 24-month renewal with the cap |
| 2 | 9.2 | Cap is 3 months of fees; a breach of our customer data would far exceed it | High | Cap at 12 months' fees; separate super-cap of [2-3x] annual fees for data protection and confidentiality breaches | 12 months' fees with data breach carve-out only |

- Calendar action: put the notice deadline (end of term minus 90 days) in the contract owner's calendar now, whatever is negotiated.

Technique: always compute what the cap is worth in money and compare it with the realistic worst case on this deal (records held x cost per notified record, re-procurement cost). A cap that reads "fees paid" sounds fair until it is converted into a number.

## Pitfalls to avoid
- Stating what a clause "legally means" in a specific jurisdiction with certainty. Explain the practical effect and flag jurisdiction-specific questions for counsel.
- Missing the order form or schedules where the real commercial terms often sit.
- Recommending aggressive redlines that do not match the user's leverage.
- Rewriting the whole contract; focus on what matters.`,
    files: [
      { path: "scripts/clause_scan.py", content: `"""Locate potentially risky clauses in a contract (.docx or .txt) by keyword pattern.

This is a navigation aid for a human or AI reviewer, not a legal analysis.
Usage:
    python clause_scan.py contract.docx > scan.md
"""
import re
import sys
from pathlib import Path

PATTERNS = {
    "Auto-renewal": r"auto(matic(ally)?)?[- ]?renew|renew(s|al)? automatically|evergreen",
    "Liability cap / exclusion": r"limitation of liability|aggregate liability|in no event shall|consequential|indirect damages",
    "Unlimited / uncapped": r"unlimited liability|without limit|uncapped",
    "Indemnity": r"indemnif|hold harmless|defend and",
    "Termination": r"terminat(e|es|ed|ion)|non-?renewal|notice period",
    "Unilateral changes": r"(may|reserves the right to) (modify|amend|change|update) (these|this|the) (terms|agreement|policies)",
    "Price increase": r"increase (the )?(fees|prices?)|price (increase|adjustment)|indexation",
    "Exclusivity / non-compete": r"exclusiv|non-?compet|shall not (engage|provide)",
    "Non-solicitation": r"non-?solicit|solicit (or hire|any employee)",
    "IP ownership / assignment": r"assigns? (all|any)? ?(right|title)|work made for hire|intellectual property rights? (shall|will) (vest|belong)",
    "Data / AI training": r"personal data|data processing|machine learning|train(ing)? (models?|algorithms?)|aggregate(d)? data",
    "Governing law / venue": r"governing law|governed by the laws|exclusive jurisdiction|arbitration",
    "Assignment / change of control": r"assign (this|its)|change of control",
    "Audit rights": r"\\baudit\\b",
    "Payment terms / late fees": r"net \\d+|late (payment|fee)|interest (at|on) (the )?(rate|overdue)|suspend",
    "Incorporated by reference": r"https?://|incorporated (herein )?by reference|as (amended|updated) from time to time",
}


def load_paragraphs(path):
    p = Path(path)
    if p.suffix.lower() == ".docx":
        from docx import Document  # pip install python-docx
        doc = Document(str(p))
        paras = [para.text for para in doc.paragraphs]
        for table in doc.tables:
            for row in table.rows:
                paras.append(" | ".join(cell.text for cell in row.cells))
        return [x.strip() for x in paras if x.strip()]
    text = p.read_text(encoding="utf-8", errors="replace")
    return [x.strip() for x in re.split(r"\\n\\s*\\n|\\r\\n\\s*\\r\\n", text) if x.strip()]


def main():
    if len(sys.argv) != 2:
        raise SystemExit("usage: python clause_scan.py CONTRACT.docx|.txt")
    paras = load_paragraphs(sys.argv[1])
    compiled = {k: re.compile(v, re.I) for k, v in PATTERNS.items()}
    print(f"# Clause scan: {Path(sys.argv[1]).name}\\n")
    print("Navigation aid only, not legal advice.\\n")
    print("| Category | Para # | Excerpt |")
    print("|---|---|---|")
    hits = {k: 0 for k in PATTERNS}
    for i, para in enumerate(paras, 1):
        for name, rx in compiled.items():
            m = rx.search(para)
            if m:
                hits[name] += 1
                start = max(0, m.start() - 80)
                excerpt = para[start:m.end() + 120].replace("|", "/").replace("\\n", " ")
                print(f"| {name} | {i} | ...{excerpt}... |")
    print("\\n## Categories with no match (check they are truly absent)\\n")
    for name, n in hits.items():
        if n == 0:
            print(f"- {name}")


if __name__ == "__main__":
    main()
` },
      { path: "references/contract-checklist.md", content: `# Commercial Contract Review Checklist

Not legal advice. Use as a structured prompt for review; confirm with counsel.

## Parties and structure
- [ ] Correct legal entity names, registration numbers, addresses
- [ ] Order of precedence between MSA, order form, SOW, policies
- [ ] All schedules and referenced documents attached or linked and archived

## Commercial
- [ ] Fees, currency, taxes (inclusive or exclusive of VAT/sales tax)
- [ ] Payment terms (net days), invoicing, disputed invoice process
- [ ] Late payment interest and suspension rights (notice before suspension?)
- [ ] Price increases: frequency, cap, notice
- [ ] Minimum commitments, overages, true-ups

## Term and exit
- [ ] Initial term, renewal mechanism, cancellation notice window
- [ ] Termination for convenience (both parties?)
- [ ] Termination for cause, cure period length
- [ ] Effects: refunds, data export format and window, transition help

## Risk allocation
- [ ] Liability cap amount and basis
- [ ] Exclusions of indirect/consequential loss
- [ ] Carve-outs from the cap (mutual? reasonable?)
- [ ] Indemnities: scope, procedure, caps
- [ ] Insurance requirements
- [ ] Warranties and disclaimers; SLA and service credits as sole remedy?

## IP and data
- [ ] Ownership of deliverables and pre-existing IP
- [ ] License scope and restrictions
- [ ] Customer data ownership, use for analytics or AI training
- [ ] DPA attached when personal data is processed; sub-processor list
- [ ] Security standards and breach notification timing
- [ ] Confidentiality: definition, duration, exclusions

## Boilerplate that matters
- [ ] Assignment and change of control
- [ ] Unilateral amendment rights
- [ ] Governing law, venue/arbitration, language
- [ ] Notices (addresses, email allowed?)
- [ ] Force majeure scope
- [ ] Non-solicit, exclusivity, non-compete, MFN
` },
    ],
  },
  {
    slug: "gdpr-compliance-audit",
    title: "GDPR Compliance Audit",
    category: "legal-compliance",
    tagline: "Audit your company's GDPR posture article by article and get a prioritized remediation plan.",
    description: "Runs a structured GDPR gap assessment for startups and SMBs: data mapping and record of processing activities (Article 30), lawful bases, transparency notices, data subject rights handling, processors and DPAs, international transfers, security, breach procedure, DPIAs and DPO need. Outputs a RAG-rated gap register and a 90-day remediation plan. Use when the user asks for a GDPR audit, GDPR checklist, data protection review or compliance gap analysis. Not legal advice.",
    tools: ["Google Sheets", "Notion", "OneTrust", "Vanta", "Drata", "Python"],
    tags: ["gdpr", "privacy", "data protection", "compliance", "audit", "ropa"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: ["Record of processing activities (ROPA) draft in CSV, checked by a bundled Python linter", "RAG-rated gap register mapped to GDPR articles", "90-day prioritized remediation plan", "Data subject request and breach response procedures", "List of documents to create or update"],
    examplePrompts: ["Do a GDPR audit of my SaaS — we use Stripe, HubSpot, AWS and Intercom.", "Create our record of processing activities.", "We're a 30-person e-commerce company in Germany; what are our biggest GDPR gaps?"],
    publishedAt: "2026-02-10",
    featured: true,
    body: `# GDPR Compliance Audit

Produce an honest, prioritized view of where an organization stands against the EU General Data Protection Regulation (Regulation (EU) 2016/679) and the UK GDPR where relevant, and a practical plan to close gaps. Open the output with: **"This assessment is informational and not legal advice. Have a qualified data protection lawyer or DPO validate conclusions."**

## When to use
- First-time GDPR review for a startup or SMB, pre-fundraise or pre-enterprise-sales due diligence.
- Annual compliance refresh.
- Responding to a customer security/privacy questionnaire that exposes gaps.

## Inputs to gather
1. Organization: size, countries of establishment, customers' locations, B2B or B2C.
2. Data inventory starting point: products, websites, apps, internal systems (HR, CRM, support, analytics, marketing, billing).
3. Vendors that touch personal data (cloud, email, analytics, payment, support, AI APIs).
4. Existing documents: privacy notice, cookie banner, DPAs, ROPA, security policies, breach log, DPIAs.
5. Special category data (health, biometrics, etc.), children's data, large-scale monitoring, or automated decisions with legal effects.
6. Who owns privacy internally.

## Workflow
1. **Determine scope and role.** For each processing activity, is the organization a controller, joint controller or processor? SaaS companies are typically controllers for their own marketing/customer account data and processors for data customers upload.
2. **Build the ROPA** (Article 30) using \`templates/ropa.csv\`: activity, purpose, lawful basis, data subjects, data categories, recipients, transfers outside EEA and safeguard, retention, security measures, system. One row per purpose, not per tool.
3. **Lawful basis check** (Article 6): each purpose has exactly one primary basis among consent, contract, legal obligation, vital interests, public task, legitimate interests. For legitimate interests, require a documented balancing test (LIA). For special categories, also an Article 9 condition. Flag purposes that rely on consent without a valid consent record.
4. **Transparency** (Articles 13-14): privacy notice covers identity and contact, DPO contact if any, purposes and bases, legitimate interests pursued, recipients, transfers and safeguards, retention, rights, right to withdraw consent, right to complain to a supervisory authority, whether provision is required, automated decision-making.
5. **Data subject rights** (Articles 15-22): intake channel, identity verification, tracker, response within one month (extendable by two further months where necessary, with notice), templates for access, erasure, rectification, portability, objection.
6. **Processors** (Article 28): every vendor processing personal data on the organization's behalf has a DPA with the required terms; sub-processor list maintained.
7. **International transfers** (Chapter V): for each transfer outside the EEA identify the mechanism: adequacy decision (for US recipients, check certification under the EU-US Data Privacy Framework), Standard Contractual Clauses (2021 set) with a transfer impact assessment, or another Article 46/49 basis.
8. **Security** (Article 32): access control, MFA, encryption at rest and in transit, logging, backups, vendor security reviews, employee training. Map to existing frameworks (ISO 27001, SOC 2) if present.
9. **Breach readiness** (Articles 33-34): procedure to assess, notify the supervisory authority within 72 hours of becoming aware where required, notify individuals when high risk, and keep an internal breach log for all breaches.
10. **DPIA and DPO** (Articles 35, 37): screen processing against high-risk criteria (large-scale special categories, systematic monitoring, innovative tech such as AI profiling). Determine whether a DPO is mandatory (core activities involving large-scale monitoring or special categories, or public authority).
11. **Retention and minimization:** retention schedule exists and is enforced technically.
12. **Marketing and cookies:** ePrivacy consent for non-essential cookies and electronic marketing (national rules vary; soft opt-in for existing customers in some countries).
13. **Score and plan.** RAG-rate each area (Red = missing or non-compliant, Amber = partial, Green = in place and evidenced). Build the remediation plan: Red items first, weighted by risk to individuals and enforcement exposure.

Use \`references/gdpr-audit-checklist.md\` as the question bank. Once the ROPA CSV exists, run the checker to catch structural gaps before the interview-based review:
\`\`\`bash
python scripts/ropa_check.py ropa.csv --csv ropa-findings.csv
\`\`\`
It flags empty Article 30 fields, legitimate interests without an LIA, several lawful bases on one purpose, special category data without an Article 9 condition, third-country transfers without a Chapter V mechanism, SCCs without a TIA reminder, vague retention ("as long as necessary"), and lists every processor whose DPA must be confirmed. Its output is a starting point; the RAG rating still needs evidence.

## Output format
\`\`\`
DISCLAIMER
## Executive summary (5 bullets, overall RAG)
## Scope and roles
## Gap register
| Area | GDPR ref | Finding | Evidence | RAG | Action | Owner | Due |
## ROPA (CSV attached)
## 90-day plan (weeks 1-2, 3-6, 7-13)
## Documents to create or update
\`\`\`

## Quality checklist
- [ ] Every finding cites the article and the evidence seen (or "no evidence provided").
- [ ] Roles (controller/processor) determined per activity.
- [ ] All vendors listed with DPA and transfer status.
- [ ] Rights and breach procedures assessed, not just documents.
- [ ] Disclaimer present.

## Example
Input: "Do a GDPR audit of my SaaS — we use Stripe, HubSpot, AWS and Intercom. 25 people, B2B, customers in France and Germany, no DPO."

Expected start of output:
- Roles: controller for website visitors, leads (HubSpot), billing (Stripe) and HR; **processor** for the data customers upload into the product (so the company needs its own DPA for customers and an Article 30(2) processor record).
- Executive summary bullets, e.g. "Red: no DPA offered to customers although we process their users' data (Art 28)"; "Amber: HubSpot tracking cookies set before consent (ePrivacy + Art 6)"; "Green: AWS eu-west-3 with encryption at rest, MFA enforced."

| Area | GDPR ref | Finding | Evidence | RAG | Action | Owner | Due |
|---|---|---|---|---|---|---|---|
| Processors | Art 28 | Intercom DPA not located | none provided | Red | Accept Intercom DPA in its settings, file a copy | Ops | Week 1 |
| Transfers | Ch. V | Stripe, HubSpot, Intercom are US-based | vendor docs | Amber | Record DPF status or SCCs per vendor; TIA where SCCs used | Ops | Week 3 |
| DPO | Art 37 | Not mandatory on current facts (no large-scale monitoring or special categories as core activity) | interview | Green | Document the reasoning; name a privacy lead | CEO | Week 2 |

Technique: audit the operations, not the documents. For each right, ask the team to demonstrate it on a test account (export a user's data, delete it, check backups and the CRM). A policy that promises deletion within 30 days with no tested process is a Red, not a Green.

## Pitfalls to avoid
- Treating a privacy policy as compliance. Operations matter more than documents.
- Defaulting to consent as the basis for everything.
- Forgetting employee and candidate data (HR is processing too).
- Ignoring AI vendors: check whether prompts containing personal data are retained or used for training, and document it.
- Quoting fine amounts as likely outcomes. The Article 83 maxima (up to EUR 20 million or 4% of worldwide annual turnover, whichever is higher, for the most serious infringements) are ceilings, not predictions.`,
    files: [
      { path: "scripts/ropa_check.py", content: `"""Check a ROPA (record of processing activities) CSV for common GDPR gaps.

Expects the columns of templates/ropa.csv. Prints one finding per gap with a RAG level,
and a per-activity summary. Informational aid, not legal advice.

Usage:
    python ropa_check.py templates/ropa.csv
    python ropa_check.py ropa.csv --csv findings.csv
"""
import argparse
import csv
import re

REQUIRED = ["activity", "purpose", "role", "lawful_basis", "data_subjects", "data_categories",
            "recipients_internal", "processors", "third_country_transfers", "transfer_safeguard",
            "retention", "security_measures", "owner"]
EMPTY = {"", "n/a", "na", "none", "-", "tbd", "?"}
VAGUE_RETENTION = re.compile(r"as long as (necessary|needed|required)|indefinite|forever|unlimited", re.I)
SAFEGUARDS = re.compile(r"adequacy|dpf|data privacy framework|scc|standard contractual|bcr|binding corporate|idta|uk addendum|art(icle)? ?49", re.I)
SPECIAL_COND = re.compile(r"art(icle)? ?9|explicit consent|employment law|9\\(2\\)", re.I)
EEA_LIKE = {"none", "no", "eea", "eu", "n/a", ""}


def blank(v):
    return (v or "").strip().lower() in EMPTY


def check(row):
    f = []
    name = row.get("activity", "?")
    for col in REQUIRED:
        if col in ("processors", "third_country_transfers", "transfer_safeguard"):
            continue
        if blank(row.get(col)):
            f.append(("RED", f"'{col}' is empty (Art 30(1) requires it)"))
    basis = (row.get("lawful_basis") or "").lower()
    if "legitimate" in basis and (row.get("lia_done") or "").strip().lower() not in ("yes", "y", "true", "done"):
        f.append(("AMBER", "legitimate interests without a documented LIA (balancing test)"))
    if "consent" in basis:
        f.append(("AMBER", "consent basis: confirm consent records (who, when, wording, withdrawal) exist"))
    if len(re.findall(r"6\\(1\\)\\([a-f]\\)", basis)) > 1 or any(sep in basis for sep in (" + ", " / ", " or ", " and ")):
        f.append(("AMBER", "several lawful bases listed: pick one primary basis per purpose"))
    special = (row.get("special_categories") or "").strip().lower()
    if special not in EMPTY and not SPECIAL_COND.search(basis):
        f.append(("RED", f"special category data ({special}) without an Article 9 condition in lawful_basis"))
    transfers = (row.get("third_country_transfers") or "").strip().lower()
    if transfers not in EEA_LIKE and not SAFEGUARDS.search(row.get("transfer_safeguard") or ""):
        f.append(("RED", f"transfer to {row.get('third_country_transfers')} without an identified Chapter V mechanism"))
    if "scc" in (row.get("transfer_safeguard") or "").lower():
        f.append(("AMBER", "SCCs relied on: make sure a transfer impact assessment is on file"))
    retention = row.get("retention") or ""
    if VAGUE_RETENTION.search(retention):
        f.append(("AMBER", f"retention '{retention}' is not a period or objective criterion"))
    if (row.get("role") or "").strip().lower() == "processor":
        f.append(("INFO", "processor activity: belongs in the Art 30(2) processor record, not the controller ROPA"))
    if not blank(row.get("processors")):
        f.append(("CHECK", f"confirm a signed Art 28 DPA for: {row.get('processors')}"))
    return name, f


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("ropa")
    ap.add_argument("--csv", help="write findings to this CSV")
    a = ap.parse_args()
    rows = list(csv.DictReader(open(a.ropa, newline="", encoding="utf-8")))
    missing_cols = [c for c in REQUIRED if rows and c not in rows[0]]
    if missing_cols:
        print("Missing columns:", ", ".join(missing_cols))
    out = []
    order = {"RED": 0, "AMBER": 1, "CHECK": 2, "INFO": 3}
    for row in rows:
        name, findings = check(row)
        worst = min((order[l] for l, _ in findings), default=4)
        status = {0: "RED", 1: "AMBER"}.get(worst, "GREEN")
        print(f"\\n[{status}] {name}")
        for level, msg in sorted(findings, key=lambda x: order[x[0]]):
            print(f"   {level:6} {msg}")
            out.append({"activity": name, "level": level, "finding": msg})
    reds = sum(1 for o in out if o["level"] == "RED")
    ambers = sum(1 for o in out if o["level"] == "AMBER")
    print(f"\\n{len(rows)} activities, {reds} red and {ambers} amber findings. Not legal advice.")
    if a.csv:
        with open(a.csv, "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=["activity", "level", "finding"])
            w.writeheader()
            w.writerows(out)
        print(f"Wrote {a.csv}")


if __name__ == "__main__":
    main()
` },
      { path: "templates/ropa.csv", content: `activity,purpose,role,lawful_basis,lia_done,data_subjects,data_categories,special_categories,source,recipients_internal,processors,third_country_transfers,transfer_safeguard,retention,security_measures,system_of_record,owner
Customer accounts,Provide the service under contract,controller,contract (Art 6(1)(b)),n/a,customers' users,"name, email, company, login logs",none,data subject,"support, engineering","AWS, Intercom",USA,DPF certification / SCCs,account life + 30 days,"MFA, encryption at rest, RBAC",Postgres (prod),CTO
Billing,Invoice and collect payment,controller,legal obligation (Art 6(1)(c)) + contract,n/a,customers,"billing contact, address, VAT number, payment metadata",none,data subject,finance,Stripe,USA,DPF certification / SCCs,10 years (check local accounting law),"access restricted to finance",Stripe,CFO
Product analytics,Improve the product,controller,legitimate interests (Art 6(1)(f)),yes,users,"pseudonymous ID, events, device data",none,automatic,product,PostHog (EU cloud),none,n/a,25 months,"pseudonymization, IP truncation",PostHog,Head of Product
Recruitment,Assess candidates,controller,steps prior to contract / legitimate interests,yes,candidates,"CV, contact, interview notes",none,data subject,hiring managers,Workable,USA,SCCs,6 months after process unless consent,RBAC,Workable,Head of People
` },
      { path: "references/gdpr-audit-checklist.md", content: `# GDPR Audit Question Bank (informational, not legal advice)

## Governance
- Who is accountable for privacy? Is there a DPO (mandatory or voluntary)?
- Is there a privacy policy framework and annual review?
- Are staff trained (induction plus refresher)?

## Records and lawful basis
- Does a ROPA exist and was it updated in the last 12 months?
- Is a lawful basis documented per purpose? LIAs for legitimate interests?
- Are consent records stored (who, when, what text, how withdrawn)?

## Transparency
- Is there a privacy notice for each audience (customers, website visitors, candidates, employees)?
- Is it provided at collection and easy to find?

## Rights
- Is there a single intake channel and a tracker with deadlines?
- How is identity verified without collecting excessive data?
- Can the product technically export and delete a user's data?

## Vendors and transfers
- Vendor inventory with DPA status, sub-processor lists, transfer mechanism, TIA where SCCs are used?
- Are AI/LLM providers configured to not retain or train on submitted data where required?

## Security and breaches
- MFA, least privilege, encryption, logging, backups, pen tests?
- Breach procedure with 72-hour clock, roles, templates, breach log?

## Risk assessments
- DPIA screening performed for new projects? DPIAs on file for high-risk processing?

## Retention
- Retention schedule per data category, enforced by automated deletion?

## Marketing and cookies
- Consent banner compliant (reject as easy as accept, no pre-ticked boxes)?
- Email marketing consent or soft opt-in documented, unsubscribe in every message?
` },
    ],
  },
  {
    slug: "privacy-policy-drafter",
    title: "Privacy Policy Drafter",
    category: "legal-compliance",
    tagline: "Draft a clear, accurate privacy notice that matches what your product actually does with data.",
    description: "Drafts a website or app privacy policy based on a structured interview about actual data practices, covering GDPR/UK GDPR Articles 13-14 transparency requirements and, where relevant, US state laws such as the CCPA/CPRA. Produces layered, plain-language notices with tables for purposes, lawful bases, recipients and retention. Use when the user asks to write, update or review a privacy policy, privacy notice or data collection disclosure. Not legal advice.",
    tools: ["Google Docs", "Notion", "Webflow", "Termly", "iubenda"],
    tags: ["privacy policy", "gdpr", "ccpa", "transparency", "legal drafting"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Complete privacy notice in plain language", "Purpose, lawful basis and retention table", "Vendor and recipient disclosure list", "US state privacy rights section when applicable", "Gap list where practices must change before publishing"],
    examplePrompts: ["Write a privacy policy for my SaaS; we use Stripe, Google Analytics, HubSpot and OpenAI.", "Review my privacy policy — is anything required by GDPR missing?", "Draft a privacy notice for my mobile fitness app that sells in the US and EU."],
    publishedAt: "2026-03-09",
    body: `# Privacy Policy Drafter

A privacy policy must describe what actually happens to personal data. Interview first, draft second. Every statement in the draft must trace back to an answer from the user; when an answer is missing, insert a bracketed placeholder rather than guessing. Begin and end with: **"Draft for review — not legal advice. Have a privacy lawyer review before publication."**

## When to use
- New website, SaaS, mobile app or e-commerce store needs a privacy notice.
- Updating a notice after adding vendors (analytics, AI APIs), new features or new markets.
- Reviewing an existing notice for missing elements.

## Inputs to gather (interview)
1. Controller identity: legal name, address, contact email, EU/UK representative if established outside the EU/UK but targeting those markets, DPO contact if appointed.
2. Audiences: website visitors, customers/users, prospects, job candidates (candidates often warrant a separate notice).
3. For each data collection point (signup, checkout, contact form, app usage, support chat, cookies/SDKs, newsletter): what data, why, and where it goes.
4. Vendors receiving data: hosting, payment, email, analytics, advertising pixels, CRM, support, AI providers. Their locations.
5. Retention periods per data category, or the criteria used.
6. Selling or sharing for cross-context behavioral advertising (US terms), profiling, automated decisions with legal or similarly significant effects.
7. Children: is the service directed at children or used by them? Minimum age?
8. Markets: EU/EEA, UK, US states (and which), others.

## Workflow
1. **Build the data map table** from the interview: purpose, data categories, source, lawful basis (Article 6; one per purpose; legitimate interests must name the interest), recipients, transfers, retention.
2. **Check practices before drafting.** Flag issues that a policy cannot fix: e.g. marketing pixels firing without consent in the EU, no DPA with a vendor, AI provider allowed to train on customer data without disclosure, no retention limits. List them in a "Fix before publishing" section.
3. **Draft in layers:** a short summary at the top (what we collect, why, who we share with, your choices), then full sections. Use headings and tables. Write at roughly a secondary-school reading level; second person ("you").
4. **Required GDPR content** (Articles 13-14): identity and contact; DPO contact; purposes and lawful bases; legitimate interests; recipients or categories; transfers outside EEA/UK and safeguards; retention; rights (access, rectification, erasure, restriction, portability, objection, withdraw consent); right to lodge a complaint with a supervisory authority; whether data provision is a contractual requirement and consequences of not providing it; automated decision-making including profiling with meaningful information; source of data if not collected from the person.
5. **US state privacy content when applicable** (thresholds vary by state; ask the user to confirm applicability with counsel): categories of personal information collected, sources, purposes, categories disclosed and to whom, whether personal information is sold or shared, sensitive personal information use, retention, consumer rights and how to exercise them, non-discrimination, authorized agents, and the "Do Not Sell or Share My Personal Information" and "Limit the Use of My Sensitive Personal Information" mechanisms when required. Recognize Global Privacy Control signals where required.
6. **AI disclosure:** if user content is sent to AI providers, state which features, what is sent, whether providers retain or train on it (per the contract the user has), and any opt-outs.
7. **Cookies:** summarize and link to a separate cookie policy; do not list cookies inline unless short.
8. **Changes and effective date:** how users will be notified of material changes.
9. **Final pass:** remove anything the company does not do; vague catch-alls like "we may share your data with partners" must be replaced with specific categories.

## Output format
Use \`templates/privacy-policy-outline.md\` as the skeleton. Deliver:
1. Data map table.
2. Fix-before-publishing list.
3. Full policy in Markdown.
4. Open questions with placeholders highlighted as [BRACKETS].

## Quality checklist
- [ ] Every vendor named in the interview appears in recipients (by name or category, consistently).
- [ ] Each purpose has one lawful basis and a retention period.
- [ ] Rights section explains how to exercise them and the response time.
- [ ] Complaint right and supervisory authority included for EU/UK.
- [ ] No claims of being "fully compliant" or "100% secure".
- [ ] Disclaimer at top and bottom of the draft response (not inside the published text).

## Example
Input: "Write a privacy policy for my SaaS; we use Stripe, Google Analytics, HubSpot and OpenAI. EU customers, French company."

Expected start of output:
1. Interview gaps asked in one batch: retention for closed accounts, whether OpenAI API data is retained or used for training under the user's account settings and contract, whether GA4 loads before consent, who the contact for privacy requests is.
2. Data map row example:

| Purpose | Data | Source | Lawful basis | Recipients | Retention |
|---|---|---|---|---|---|
| AI summaries of customer documents | document text, user ID | user upload | contract (Art 6(1)(b)) | OpenAI (processor, US) | [per vendor contract: x days] |
| Website analytics | pseudonymous ID, pages, device | cookies | consent (ePrivacy + Art 6(1)(a)) | Google (GA4) | [14] months |

3. Fix before publishing: "GA4 fires before consent on the pricing page" (from the user's answer); "No retention rule for deleted accounts: decide one (e.g. 30 days, backups 90) before the policy promises it."
4. Then the full policy, starting with the summary box.

Technique: write the summary box last and test it against the data map: every recipient category and purpose in the summary must exist in the table, and nothing in the table may contradict the summary. Most published policies fail this cross-check.

## Pitfalls to avoid
- Copying another company's policy: it will describe practices you do not have.
- Listing every possible lawful basis "just in case".
- Promising things the product cannot do (e.g. deletion within 24 hours).
- Forgetting app store privacy labels (Apple App Privacy details, Google Play Data safety) must match the policy.`,
    files: [
      { path: "templates/privacy-policy-outline.md", content: `# Privacy Policy — [Company]
Effective date: [date] · Last updated: [date]

## Summary
- What we collect:
- Why:
- Who we share it with:
- Your choices:

## 1. Who we are
[Legal name, address, contact email, EU/UK representative, DPO]

## 2. Data we collect and why
| Purpose | Data | Source | Lawful basis | Retention |
|---|---|---|---|---|

## 3. Who we share data with
| Recipient (or category) | Purpose | Location | Safeguard |
|---|---|---|---|

## 4. International transfers
## 5. How long we keep data
## 6. Your rights and how to use them
## 7. Automated decisions and AI features
## 8. Cookies and similar technologies
## 9. Children
## 10. Security
## 11. [US] Additional disclosures for [State] residents
## 12. Changes to this policy
## 13. Contact and complaints
` },
    ],
  },
  {
    slug: "saas-terms-of-service-drafter",
    title: "SaaS Terms of Service Drafter",
    category: "legal-compliance",
    tagline: "Draft balanced SaaS terms of service — B2B or B2C — tailored to your pricing, data and risk profile.",
    description: "Drafts terms of service (terms and conditions, terms of use, subscription agreement) for SaaS, apps and online platforms: accounts, acceptable use, subscriptions and auto-renewal, refunds and consumer withdrawal rights, IP, customer data and AI output, warranties, liability limits, termination, governing law. Adapts to B2B vs B2C and EU/US markets. Use when the user asks to write, update or review terms of service or terms and conditions. Not legal advice.",
    tools: ["Google Docs", "Microsoft Word", "Stripe", "Notion"],
    tags: ["terms of service", "saas", "legal drafting", "consumer law", "subscriptions"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Complete terms of service draft with numbered clauses from a 20-clause skeleton", "B2B or B2C variant choices explained", "Subscription, renewal and refund clauses aligned with pricing", "AI output and user content clauses", "Checklist of items requiring lawyer validation"],
    examplePrompts: ["Write terms of service for my B2B SaaS with monthly and annual plans.", "I sell an AI writing app to consumers in the EU and US — draft my terms.", "Review my terms of use and tell me what's missing or risky."],
    publishedAt: "2026-04-02",
    body: `# SaaS Terms of Service Drafter

Draft terms that match how the product is actually sold and used, allocate risk reasonably, and are readable. Consumer-facing terms are constrained by mandatory consumer law; business terms allow more freedom. State in every response: **"Draft for discussion — not legal advice. Have a lawyer qualified in your governing law review before publishing."**

## When to use
- Launching a SaaS, app, marketplace or AI product.
- Moving from free beta to paid plans, adding consumer plans, expanding to new countries.
- Reviewing existing terms for gaps.

## Inputs to gather
1. Company legal entity, country, and intended governing law.
2. Customers: businesses only (B2B), consumers (B2C) or both. Countries targeted.
3. Product: what it does, user-generated content, AI-generated output, integrations, marketplace between users?
4. Pricing: free tier, trials, monthly/annual plans, usage billing, auto-renewal, refund policy, price changes.
5. Data: personal data processed for customers (need a DPA for B2B), data ownership, use of data for improving the service or training models.
6. Risk: could errors cause financial loss (fintech, health, legal tech)? Any regulated activity?
7. Support and SLA commitments.

## Workflow
1. **Pick the architecture.**
   - B2C: plain-language terms of service plus privacy policy plus cookie policy.
   - B2B self-serve: terms of service plus DPA plus acceptable use policy (AUP), optionally SLA.
   - B2B sales-led: master subscription agreement plus order forms; online terms become fallback.
2. **Draft core clauses** in this order: definitions (minimal), acceptance and changes, eligibility and accounts, the service (license to use, restrictions), acceptable use (or link to AUP), fees and payment, subscriptions/renewal/cancellation, free trials, customer content and data, AI features and outputs, intellectual property and feedback, third-party services, confidentiality (B2B), warranties and disclaimers, limitation of liability, indemnities (B2B), suspension and termination, effects of termination (data export window), governing law and disputes, general (assignment, force majeure, notices, entire agreement, severability).
3. **Consumer-specific rules (B2C)** — flag for verification in each target country:
   - EU: 14-day right of withdrawal for distance contracts, with the rules on starting digital services during the withdrawal period (express request and acknowledgment); clear pre-contract information; unfair terms cannot bind consumers; consumers keep the protection of the law of their country of residence and courts. EU rules on an online withdrawal function for distance contracts apply from 19 June 2026 (Directive (EU) 2023/2673); verify implementation status.
   - US: automatic renewal laws in many states require clear disclosure, affirmative consent and easy online cancellation; check federal and state requirements current at drafting time.
   - Never exclude liability for death or personal injury caused by negligence, or for fraud, in consumer terms.
4. **Subscription clauses** must match Stripe or billing settings: renewal period, when the card is charged, how to cancel (in-app path), what happens to prepaid fees, price change notice (e.g. 30 days with right to cancel).
5. **AI clauses:** output may be inaccurate and must be reviewed by the user; ownership/assignment of outputs to the user to the extent possible; user responsibility for inputs (rights, no unlawful content); whether inputs are used for training (match the privacy policy and vendor contracts); prohibited uses.
6. **Liability (B2B):** mutual cap commonly tied to fees paid in the prior 12 months; exclusion of indirect losses; carve-outs for confidentiality breach, indemnities and the customer's payment obligations. Explain trade-offs rather than asserting market standards as fact.
7. **Changes to terms:** notice period for material changes (e.g. 30 days) and right to terminate; avoid "we may change at any time without notice".
8. **Readability pass:** short sentences, numbered clauses, summaries in bold at the top of long sections. Avoid all-caps blocks except where a jurisdiction expects conspicuous disclaimers; mention this to the user.
9. **Consistency pass** with the privacy policy, pricing page, checkout copy and cancellation flow.

Start from \`templates/terms-skeleton.md\`: it lists the 20 clauses in order with (B2B) / (B2C) variants and a must-verify appendix; delete what does not apply rather than leaving empty headings.

## Output format
\`\`\`
DISCLAIMER
## Architecture recommendation
## Terms of Service (numbered clauses)
## Choices made and alternatives (table: clause, choice, why, alternative)
## Must-verify list for counsel
DISCLAIMER
\`\`\`

## Quality checklist
- [ ] Renewal, cancellation and refund terms match the actual billing flow.
- [ ] B2C draft respects mandatory consumer rights; no clause pretends to waive them.
- [ ] AI and user-content clauses consistent with privacy policy.
- [ ] Data export window after termination specified.
- [ ] Governing law and dispute forum chosen, with consumer exceptions noted.
- [ ] Disclaimers present.

## Example
Input: "I sell an AI writing app to consumers in the EU and US. 9.99/month or 79/year, 7-day free trial that converts automatically, cancel any time in the app."

Expected start of output:
- Architecture: B2C terms + privacy policy + cookie policy; no DPA (consumers are not controllers).
- Choices table:

| Clause | Choice | Why | Alternative |
|---|---|---|---|
| Trial | Converts to monthly after 7 days; reminder email 2 days before | Auto-renewal laws and consumer expectations require clear disclosure before charging | Require card-less trial and opt-in to pay |
| Withdrawal (EU) | 14-day right; user asks to start immediately and acknowledges the effect on the right; pro-rata refund on withdrawal | Matches how digital services start during the withdrawal period | Full refund within 14 days (simpler, costs more) |
| AI output | User owns outputs as far as law allows; outputs may be inaccurate; inputs not used for training (must match vendor settings) | Consistency with privacy policy | Opt-in training with a visible toggle |
| Governing law | [Company's country], without depriving consumers of the protection of their country of residence | Mandatory for EU consumers | — |

- Must-verify list starts with: annual-plan renewal reminder rules per US state; EU withdrawal-function implementation status; trial-to-paid disclosure wording at checkout.

Technique: draft the subscription clause by reading the actual checkout and cancellation screens aloud, step by step. Every mismatch between the clause and the screens is a dispute or chargeback waiting to happen; fix the screen or the clause.

## Pitfalls to avoid
- Copying US-style one-sided terms into EU consumer contexts.
- Unlimited unilateral modification rights.
- Promising uptime or support levels the team cannot deliver.
- Forgetting the Digital Services Act if the platform hosts user content in the EU (notice-and-action, statement of reasons, points of contact); flag for counsel.`,
    files: [
      { path: "templates/terms-skeleton.md", content: `# Terms of Service — [Product] (draft skeleton — not legal advice; have counsel review)

Version [x] · Effective [date] · Previous versions: [link]
Variant: [B2B self-serve | B2C | both — mark clauses with (B2B) / (B2C)]

> **Summary box (B2C, optional):** who we are, what you pay and when, how to cancel, what we do with your content, how to contact us.

1. **Who we are and how these terms work**
   [Legal entity, registered address, company number, VAT number, contact email.] How you accept (account creation / checkout click-wrap, never browse-wrap). Order of precedence: Order Form > these Terms > policies.
2. **Changes to these terms**
   Material changes notified [30] days in advance by email/in-app; right to cancel before they take effect; non-material changes effective on posting. (B2C) Changes cannot remove mandatory rights.
3. **Eligibility and accounts**
   Minimum age [16/18]; business-use representation (B2B); account security; one person per seat if priced per seat.
4. **The service**
   Licence to access and use during the subscription; restrictions (no reverse engineering except where law allows, no resale, no circumventing limits); right to change features without materially reducing core functionality during a paid term.
5. **Acceptable use** — summary plus link to AUP; illegal content; security testing only with permission; rate limits.
6. **Fees, billing and taxes**
   Prices on the pricing page or Order Form; [monthly/annual] in advance; taxes [excluded (B2B) / included (B2C display)]; failed payments: [x] reminders over [y] days, then downgrade or suspension after notice; (B2B) disputed invoices raised within [15] days.
7. **Subscriptions, renewal and cancellation**
   Auto-renews for the same period; renewal reminder [for annual plans, x days before]; cancel any time in [Settings > Billing], effective at period end; price changes notified [30] days ahead with right to cancel. (B2C) Must match the checkout disclosure and cancellation flow exactly.
8. **Free trials and free plans** — length, what happens at the end (converts only with prior clear disclosure), limits on free plans.
9. **Refunds and right of withdrawal**
   (B2B) [No refunds except ...]. (B2C, EU/UK) 14-day withdrawal right; if the user asks to start immediately, acknowledgement that the right is lost once the digital service is fully performed (or pro-rata for services); withdrawal function as required by law; model withdrawal form.
10. **Customer content and data** — customer owns its content; licence to host and process to provide the service; DPA (B2B) and Privacy Policy incorporated; data export available during the term and [30] days after termination; deletion thereafter.
11. **AI features** — outputs may be inaccurate or similar to others' outputs; user reviews before relying; ownership of outputs assigned to the user as far as permitted; inputs [are/are not] used to train models (must match privacy policy and vendor contracts); prohibited uses.
12. **Intellectual property and feedback** — provider keeps the platform IP; feedback licence (non-confidential, royalty-free).
13. **Third-party services** — integrations governed by their own terms; no responsibility for third-party availability.
14. **Confidentiality (B2B)** — mutual; standard exclusions; [3] years after termination.
15. **Warranties and disclaimers** — (B2B) service materially as described; disclaimer of implied warranties to the extent permitted. (B2C) statutory conformity rights unaffected.
16. **Limitation of liability**
   (B2B) Each party's total liability capped at fees paid or payable in the [12] months before the claim; no indirect or consequential losses; carve-outs: [payment obligations, indemnities, breach of confidentiality, gross negligence, wilful misconduct, fraud]. (B2C) Never excludes liability for death or personal injury caused by negligence, fraud, or statutory rights.
17. **Indemnities (B2B)** — provider: third-party IP claims about the service; customer: its content and unlawful use.
18. **Suspension and termination** — suspension for non-payment or serious AUP breach with notice where practical; termination for convenience at period end; for material breach after [30] days' cure; effects: access ends, export window, refund of prepaid fees if provider terminates for convenience.
19. **Governing law and disputes** — (B2B) [law] and [courts/arbitration]; (B2C) consumers keep protections and courts of their country of residence; EU ODR/ADR information if required.
20. **General** — assignment (with change-of-control carve-out), force majeure, notices (email allowed), entire agreement, severability, no waiver, language versions.

Appendix: Must-verify list for counsel
- [ ] Consumer withdrawal and online cancellation rules for each target country
- [ ] Auto-renewal disclosure and cancellation requirements (US states, EU, UK)
- [ ] Digital Services Act duties if users can publish content in the EU
- [ ] Liability cap and carve-outs acceptable under the governing law
- [ ] Consistency with Privacy Policy, DPA, pricing page and checkout copy
` },
    ],
  },
  {
    slug: "nda-review-assistant",
    title: "NDA Review Assistant",
    category: "legal-compliance",
    tagline: "Review any NDA in minutes: flag one-sided terms, hidden non-competes and missing carve-outs.",
    description: "Reviews non-disclosure agreements (mutual and one-way) against a practical checklist: definition of confidential information, standard exclusions, permitted disclosures, term and survival, return or destruction, residuals, non-solicit and non-compete creep, remedies, governing law. Produces a risk table and a marked-up counterproposal. Use when the user asks to review, compare, sign or draft an NDA or confidentiality agreement. Not legal advice.",
    tools: ["Microsoft Word", "Google Docs", "DocuSign", "PandaDoc"],
    tags: ["nda", "confidentiality", "contract review", "legal", "startups"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Sign / negotiate / do-not-sign recommendation with reasons", "Clause-by-clause risk table", "Proposed replacement language for problem clauses", "Short email to the counterparty requesting changes", "Fair mutual NDA template when drafting from scratch"],
    examplePrompts: ["A potential investor sent me their NDA — is it OK to sign?", "Review this mutual NDA with a supplier and suggest changes.", "Draft a simple mutual NDA for partnership discussions."],
    publishedAt: "2026-04-23",
    body: `# NDA Review Assistant

NDAs look routine but can hide non-competes, non-solicits, one-way obligations and perpetual terms. Review quickly, explain plainly, and propose balanced fixes. Always include: **"Informational review, not legal advice. Consult a lawyer for high-stakes or unusual agreements."**

## When to use
- Before signing an NDA with an investor, partner, vendor, customer or acquirer.
- When drafting a mutual NDA for discussions.
- Comparing an NDA against the user's standard.

Note: many institutional VCs decline to sign NDAs for pitch meetings; if the user is pitching investors, mention that asking for one may be unusual and suggest sharing only what they are comfortable becoming public.

## Inputs to gather
1. The NDA text.
2. Which party the user is and whether they mainly disclose, receive or both.
3. Purpose of the discussions (e.g. evaluating a partnership, due diligence for acquisition, hiring a contractor).
4. Any information that is especially sensitive (source code, customer lists, trade secrets).

## Workflow
1. **Classify:** mutual or one-way; who is the disclosing party in practice. If the user mostly receives information but the NDA is one-way in the other party's favor, that is normal; if the user mostly discloses and the NDA only protects the other side, that is a red flag.
2. **Check each element:**
   - **Definition of confidential information:** reasonable (marked, or identified as confidential, or that a reasonable person would understand to be confidential) vs overbroad (everything ever disclosed, in any form, including information already known).
   - **Standard exclusions** (all four should be present): already public through no fault of the recipient; already known to the recipient without restriction; independently developed without use of the information; lawfully received from a third party without restriction.
   - **Permitted disclosures:** to employees, advisors, affiliates, financing sources on a need-to-know basis under similar obligations; legally compelled disclosure with prompt notice (where lawful) and cooperation.
   - **Purpose limitation:** use only for the stated purpose.
   - **Term:** duration of the disclosure period and of the confidentiality obligation. A fixed period of a few years after disclosure is common for general business information; trade secrets may be protected for as long as they remain trade secrets. Perpetual obligations on all information are a negotiation point.
   - **Return or destruction:** on request, with carve-outs for automatic backups and legal retention, which remain confidential.
   - **No license, no obligation to proceed, no warranty** on the information.
   - **Remedies:** injunctive relief acknowledgment is common; watch for liquidated damages, indemnities or attorney's fees clauses that are one-sided.
   - **Residuals clause:** allows use of information retained in unaided memory; risky for the discloser of technical information. Remove or narrow if the user discloses.
   - **Hidden restrictive covenants:** non-solicitation of employees or customers, non-compete, exclusivity, standstill. These do not belong in a standard NDA; flag as High.
   - **Assignment, governing law, venue.**
   - **US-specific:** if one party is an individual employee or contractor, the Defend Trade Secrets Act whistleblower immunity notice is relevant; flag for counsel.
3. **Rate each issue** High (sign only after change), Medium (negotiate if possible), Low (acceptable).
4. **Recommendation:** Sign as-is / Sign after changes / Do not sign without a lawyer.
5. **Draft changes:** replacement language for each High/Medium issue, then a short polite email to the counterparty listing requested changes.
6. **Drafting from scratch:** use \`templates/mutual-nda.md\`, fill party names, purpose, term, governing law.

## Output format
\`\`\`
DISCLAIMER
Recommendation: [Sign / Sign after changes / Lawyer needed] — one-sentence reason
| Clause | What it says | Issue | Risk | Proposed fix |
Proposed language:
Email to counterparty:
\`\`\`

## Quality checklist
- [ ] All four standard exclusions checked.
- [ ] Hidden non-compete/non-solicit searched explicitly.
- [ ] Term of obligation identified (and survival).
- [ ] Recommendation stated in one line.

## Example
Input: "A supplier sent their 'Mutual NDA' before we share our product roadmap. Is it OK?" Key clauses: "2. Confidential Information means all information disclosed by Company..."; "6. For 24 months, Recipient shall not solicit or hire any employee of Company"; "8. Recipient may use Residuals for any purpose."

Expected start of output:
Recommendation: **Sign after changes** — the title says mutual but clause 2 only protects the supplier, and clauses 6 and 8 go beyond an NDA.

| Clause | What it says | Issue | Risk | Proposed fix |
|---|---|---|---|---|
| 2 | Only "Company" information is protected | Not mutual in practice; our roadmap is unprotected | High | "information disclosed by either Party (the Discloser)" |
| 6 | 24-month non-hire of their staff | Restrictive covenant hidden in an NDA | High | Delete; fallback: non-solicitation only (general job ads excluded), 12 months, mutual |
| 8 | Residuals usable for any purpose | Lets them reuse our roadmap ideas from memory | High (we disclose) | Delete; fallback: residuals exclude product plans, source code and customer data |
| — | No "independently developed" exclusion | Could capture our own work | Medium | Add the four standard exclusions |

Email to counterparty (short, neutral): three requested changes, offer to use the user's own mutual template instead.

Technique: run the "role swap" test. Re-read every operative clause replacing the defined party names with "we" and "they" for the user's side; one-way obligations hidden behind a "Mutual" title become obvious immediately.

## Pitfalls to avoid
- Treating "mutual" in the title as proof of mutuality; check the operative clauses.
- Missing that "affiliates" of a large counterparty may include competitors.
- Accepting a definition that captures information the user independently developed.`,
    files: [
      { path: "templates/mutual-nda.md", content: `# Mutual Non-Disclosure Agreement (template — not legal advice; have counsel review)

This Agreement is made on [DATE] between [PARTY A LEGAL NAME], [address] and [PARTY B LEGAL NAME], [address] (each a "Party").

1. Purpose. The Parties wish to exchange information to evaluate [PURPOSE] (the "Purpose").

2. Confidential Information. Information disclosed by a Party ("Discloser") to the other ("Recipient") that is marked or identified as confidential, or that a reasonable person would understand to be confidential given its nature and the circumstances of disclosure.

3. Exclusions. Confidential Information does not include information that the Recipient can show: (a) is or becomes public through no breach by Recipient; (b) was known to Recipient without restriction before disclosure; (c) is independently developed without use of the Confidential Information; or (d) is lawfully received from a third party without restriction.

4. Obligations. Recipient will use Confidential Information only for the Purpose, protect it with at least reasonable care, and disclose it only to its employees, officers, advisors and contractors who need to know it for the Purpose and are bound by confidentiality obligations no less protective.

5. Compelled disclosure. Recipient may disclose Confidential Information if required by law, after giving Discloser prompt notice where legally permitted and reasonable cooperation to seek protection.

6. Return or destruction. On request, Recipient will return or destroy Confidential Information, except copies retained in automatic backups or as required by law, which remain subject to this Agreement.

7. Term. This Agreement covers disclosures made within [12] months of its date. Obligations last [3] years from each disclosure, and for trade secrets for as long as they remain trade secrets under applicable law.

8. No license or obligation. No rights or licenses are granted except as stated. Neither Party is obliged to enter into any further agreement. Information is provided "as is".

9. Remedies. Unauthorized disclosure may cause irreparable harm; the Discloser may seek injunctive relief in addition to other remedies.

10. General. Governing law: [LAW]. Courts: [VENUE]. This is the entire agreement on its subject. Amendments must be in writing.

Signed: ______________ (Party A)   ______________ (Party B)
` },
    ],
  },
  {
    slug: "gdpr-dpa-review-checklist",
    title: "GDPR DPA Review Checklist",
    category: "legal-compliance",
    tagline: "Check any Data Processing Agreement against GDPR Article 28 in minutes, from either side of the table.",
    description: "Reviews or drafts Data Processing Agreements (DPAs) between controllers and processors against GDPR Article 28(3) mandatory terms and common negotiation points: instructions, confidentiality, security measures, sub-processors, assistance, breach notification timing, deletion, audits, international transfers and SCCs. Use when the user asks to review a DPA, check a vendor DPA, draft a DPA for their SaaS, or answer a customer's DPA redlines. Not legal advice.",
    tools: ["Microsoft Word", "Google Docs", "Vanta", "OneTrust"],
    tags: ["gdpr", "dpa", "article 28", "vendor management", "privacy", "sccs"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Article 28(3) compliance matrix (present, partial, missing)", "Negotiation issue list from controller or processor perspective", "Suggested clause language for gaps", "Transfer mechanism and TOMs annex check", "Response to customer redlines"],
    examplePrompts: ["Check this vendor's DPA against GDPR Article 28.", "A customer redlined our DPA — they want 24-hour breach notice and unlimited audits. How do we respond?", "Draft a DPA for my B2B SaaS that processes customer contact data."],
    publishedAt: "2026-05-19",
    body: `# GDPR DPA Review Checklist

A Data Processing Agreement must contain the Article 28(3) GDPR terms, and the commercial points around them (breach timing, audits, liability, sub-processors) are where negotiations happen. Start every response with: **"Informational review, not legal advice. Have a data protection lawyer confirm before signing."**

## When to use
- Reviewing a vendor DPA (user is controller).
- Drafting or defending the user's own DPA (user is processor, typically a SaaS).
- Answering customer DPA redlines during procurement.

## Inputs to gather
1. The DPA and the main agreement it attaches to (liability caps often sit in the main agreement).
2. User's role: controller or processor (or both in different activities).
3. Processing description: data subjects, categories, special categories, purposes, duration.
4. Sub-processor list and their locations.
5. Transfer situation: any processing or access from outside the EEA/UK.
6. User's security posture (certifications, standard TOMs document).

## Article 28(3) mandatory terms (check each)
The contract must set out subject matter, duration, nature and purpose of processing, type of personal data, categories of data subjects, and the controller's obligations and rights. It must require the processor to:
1. (a) Process only on documented instructions, including on transfers, unless required by law (and inform the controller of such legal requirement unless prohibited).
2. (b) Ensure persons authorized to process are bound by confidentiality.
3. (c) Take all measures required by Article 32 (security).
4. (d) Respect conditions for engaging sub-processors: prior specific or general written authorization; for general authorization, inform of intended changes and give the controller an opportunity to object; flow down the same obligations (Article 28(2) and (4)).
5. (e) Assist the controller with data subject rights requests by appropriate technical and organizational measures.
6. (f) Assist with Articles 32-36 obligations (security, breach notification, DPIAs, prior consultation).
7. (g) Delete or return all personal data at the end of services, and delete existing copies unless law requires storage, at the controller's choice.
8. (h) Make available all information necessary to demonstrate compliance and allow for and contribute to audits, including inspections; and immediately inform the controller if an instruction infringes data protection law.

## Workflow
1. **Build the compliance matrix** using \`references/dpa-checklist.md\`: each mandatory term marked Present / Partial / Missing with the clause reference.
2. **Check the processing annex** (Annex I in SCC-style DPAs): specific enough to be meaningful, not "any personal data for any purpose".
3. **Check TOMs annex:** concrete measures (encryption, access control, logging, backup, testing) rather than generic statements.
4. **Sub-processors:** list available (URL or annex), notice period for changes (commonly 14-30 days), objection right and its consequence (e.g. termination of affected service with refund of prepaid fees).
5. **Breach notification:** "without undue delay" is the GDPR standard for processors (Article 33(2)). Controllers often ask for a fixed window (e.g. 24-72 hours) because they have their own 72-hour clock toward the supervisory authority. Processors should commit to a realistic window measured from confirmation of a breach and to providing the Article 33(3) information as it becomes available.
6. **Audits:** reasonable approach is reliance on third-party reports (SOC 2, ISO 27001) first, on-site audits on reasonable notice, limited frequency (e.g. once per year) except after a breach or regulator request, at the controller's cost unless material non-compliance is found.
7. **Transfers:** identify each transfer and mechanism (adequacy including EU-US Data Privacy Framework certification where applicable, 2021 SCCs with the correct module, UK IDTA or UK Addendum for UK data). Check that a transfer impact assessment exists when relying on SCCs.
8. **Liability:** check whether DPA liability is subject to the main agreement cap, uncapped, or has a separate super-cap. This is usually the most negotiated point; present options and trade-offs.
9. **Deletion:** timeframe after termination (e.g. 30-90 days), backups handled by rotation, certification on request.
10. **Responding to redlines (processor side):** accept anything that merely restates GDPR; negotiate commercial expansions (fixed short breach windows, unlimited audits, uncapped liability, prior specific approval of every sub-processor) with standard fallback positions.

## Output format
\`\`\`
DISCLAIMER
## Summary (role, overall status, top 3 issues)
## Article 28(3) matrix
| Requirement | Status | Clause | Comment |
## Commercial issues
| Topic | Current | Risk | Proposed position | Fallback |
## Proposed clause language
## Transfer analysis
\`\`\`

## Quality checklist
- [ ] All eight 28(3) obligations plus processing details checked.
- [ ] Sub-processor regime includes objection mechanism.
- [ ] Breach notification commitment is concrete.
- [ ] Transfer mechanism identified for each non-EEA recipient.
- [ ] Liability interaction with main agreement analyzed.

## Example
Input: "A customer redlined our DPA — they want 24-hour breach notice and unlimited on-site audits. We're a 20-person SaaS, processor, SOC 2 Type II."

Expected start of output:
| Topic | Their ask | Risk to us | Proposed position | Fallback |
|---|---|---|---|---|
| Breach notice | 24 hours from occurrence | Clock can start before we know; first 24h is investigation | "without undue delay and within 48 hours of confirming a Personal Data Breach affecting Customer Data", with Art 33(3) information provided in phases | 36 hours from confirmation |
| Audits | Unlimited on-site | Cost and security exposure; one customer's auditors in our systems | SOC 2 Type II report + questionnaire yearly; on-site once per 12 months on 30 days' notice, at customer cost, scoped to processing of their data; extra audits after a breach or regulator request | Remote audit via screen share instead of on-site |

Response email paragraph: "We accept the change wherever it restates GDPR (Art 28(3)(h) audits, Art 33(2) notification). Where it goes beyond the regulation, we propose the positions above, which match what we commit to all customers."

Technique: measure the breach clock from **confirmation** (or awareness) and promise the Article 33(3) information "as it becomes available". This gives the controller what it needs for its own 72-hour notice without the processor promising facts it cannot yet know.

## Pitfalls to avoid
- Signing a DPA when the vendor is actually an independent controller (e.g. some ad platforms); the right document may be a controller-to-controller agreement.
- Copying a DPA without filling the annexes.
- Forgetting UK GDPR transfer tools for UK data.`,
    files: [
      { path: "references/dpa-checklist.md", content: `# DPA Review Matrix (informational, not legal advice)

| # | Requirement | GDPR ref | Status (P/Pa/M) | Clause | Notes |
|---|---|---|---|---|---|
| 1 | Subject matter, duration, nature, purpose | 28(3) | | | |
| 2 | Types of personal data, categories of data subjects | 28(3) | | | |
| 3 | Documented instructions only | 28(3)(a) | | | |
| 4 | Notify if instruction infringes law | 28(3) final para | | | |
| 5 | Confidentiality of personnel | 28(3)(b) | | | |
| 6 | Article 32 security measures (TOMs annex) | 28(3)(c) | | | |
| 7 | Sub-processor authorization and objection | 28(2), 28(3)(d), 28(4) | | | |
| 8 | Flow-down to sub-processors | 28(4) | | | |
| 9 | Assistance with data subject rights | 28(3)(e) | | | |
| 10 | Assistance with Art 32-36 (security, breach, DPIA) | 28(3)(f) | | | |
| 11 | Deletion or return at end | 28(3)(g) | | | |
| 12 | Information and audits | 28(3)(h) | | | |
| 13 | International transfer mechanism | Chapter V | | | |
| 14 | Breach notification window and content | 33(2), 33(3) | | | |
| 15 | Liability and its relation to main agreement | contract | | | |

## Common negotiated positions
- Breach notice: processor "without undue delay and in any event within [48-72] hours of confirming a breach".
- Audits: reports first; on-site max once per 12 months with 30 days' notice, except after breach or regulator demand.
- Sub-processor changes: [30] days' notice by email/subscription; objection leads to good-faith discussion, then termination right for affected service with pro-rata refund.
` },
    ],
  },
  {
    slug: "cookie-consent-compliance-audit",
    title: "Cookie Consent Compliance Audit",
    category: "legal-compliance",
    tagline: "Find trackers firing before consent and fix your cookie banner — with an automated browser scan.",
    description: "Audits a website's cookie banner and tracking setup against EU ePrivacy and GDPR consent standards: scans cookies and third-party requests before and after consent with a Playwright script, checks banner design (reject as easy as accept, no pre-ticked boxes, granular choices), Google Consent Mode v2 configuration, and cookie policy accuracy. Use when the user asks to audit cookies, check a cookie banner, verify consent mode, or fix trackers loading without consent. Not legal advice.",
    tools: ["Playwright", "Python", "Google Tag Manager", "Cookiebot", "Didomi", "Axeptio"],
    tags: ["cookies", "consent", "eprivacy", "gdpr", "consent mode", "tracking"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "agent-sdk"],
    outcomes: ["Before-consent, after-accept and after-reject tracker inventory from an automated Playwright scan with vendor classification", "Banner design compliance findings with screenshots guidance", "Google Consent Mode v2 configuration checklist", "Cookie table for the cookie policy", "Prioritized fix list for developers and marketing"],
    examplePrompts: ["Audit the cookie banner on mystore.com — are we compliant in France?", "Which trackers fire before consent on my site?", "Check that our Google Consent Mode v2 setup is right."],
    publishedAt: "2026-06-24",
    body: `# Cookie Consent Compliance Audit

The most common violation is simple: marketing and analytics tags fire before the visitor consents. Verify behavior technically first, then review the banner and documentation. Open with: **"Technical audit for information, not legal advice. Requirements vary by country; confirm with counsel or your DPO."**

## When to use
- Any website or web app with visitors in the EU/EEA or UK using analytics, advertising, session replay, chat widgets or embedded media.
- After a tag manager change, new marketing pixel or CMP migration.
- Before a regulator inquiry or customer audit.

## Legal frame (summarize, do not overstate)
- Storing or accessing information on a user's device requires prior consent unless strictly necessary for a service explicitly requested (ePrivacy Directive Article 5(3), implemented nationally). GDPR defines valid consent: freely given, specific, informed, unambiguous, by clear affirmative action, as easy to withdraw as to give.
- Supervisory authority guidance (e.g. CNIL in France, ICO in the UK, EDPB) adds expectations such as: refusing must be as easy as accepting (a reject option at the same level as accept), no pre-ticked boxes, no consent by scrolling, granular purposes, and periodic renewal of the choice. CNIL guidance also recommends a limited cookie lifetime (13 months) and keeping the choice for a limited period (6 months is the recommended reference). Check the current national guidance for each market.

## Inputs to gather
1. URL(s) to test, including key templates (home, product, checkout, blog).
2. Target markets.
3. CMP in use (Cookiebot, OneTrust, Didomi, Axeptio, Usercentrics, custom) and tag manager.
4. Marketing stack (GA4, Google Ads, Meta Pixel, TikTok, LinkedIn Insight, Hotjar, etc.).

## Workflow
1. **Automated scan.** Run the bundled script in a clean browser context:
   \`\`\`bash
   pip install playwright && playwright install chromium
   python scripts/cookie_scan.py https://example.com --accept-selector "#accept-all" --reject-selector "#reject-all" --out scan.json
   \`\`\`
   Add \`--reject-selector "#reject-all"\` and \`--path /checkout --path /blog\` to cover key templates. Each state (before consent, after accept, after reject) runs in a fresh browser context, so a stored choice never contaminates the next run. The script records cookies (with lifetime in days), localStorage keys and third-party hosts, classifies about 50 common vendors (GA4, Google Ads, Meta, TikTok, LinkedIn, Hotjar, Clarity, HubSpot, CMPs) and prints a P1 line whenever analytics, marketing or session-replay items are present before consent or after reject. Unknown items are labelled for manual review. Use \`--executable-path\` to point at an installed Chrome if Playwright's browser download is blocked.
2. **Classify each cookie/tracker**: strictly necessary, preferences, analytics/measurement, marketing/advertising, social/embedded media. Identify the vendor and purpose; mark unknowns for investigation.
3. **Banner design review** (manual, desktop and mobile):
   - Accept and reject buttons on the first layer, comparable prominence.
   - No pre-checked purpose toggles; "legitimate interest" toggles for tracking are a red flag under ePrivacy.
   - Clear purposes and vendor list available; link to cookie policy.
   - Closing the banner (X) does not equal consent.
   - Withdrawal: a persistent link or icon to reopen preferences.
   - Choice remembered; banner not shown on every page after refusal.
4. **Google Consent Mode v2** (when using Google tags with EEA traffic): default state set to denied for ad_storage, analytics_storage, ad_user_data and ad_personalization before any Google tag fires; update on consent via the CMP; check in Tag Assistant that the default fires first. Basic mode blocks tags until consent; advanced mode sends cookieless pings — document which is used and confirm with counsel that advanced mode suits the jurisdiction.
5. **Server-side and non-cookie tracking:** localStorage, fingerprinting, pixels via server-side GTM are also subject to Article 5(3) where they access the device or are part of tracking; review them.
6. **Cookie policy check:** table of cookies with name, provider, purpose, category, duration matches the scan.
7. **Prioritize fixes:** P1 non-essential trackers before consent or after reject; P2 banner design defects; P3 documentation mismatches.

## Output format
\`\`\`
DISCLAIMER
## Summary: status per page, number of pre-consent trackers
## Pre-consent findings
| Cookie/host | Vendor | Category | Set before consent? | After reject? | Fix |
## Banner design findings
## Consent Mode findings
## Cookie policy table (corrected)
## Fix list (P1/P2/P3, owner)
\`\`\`

## Quality checklist
- [ ] Scan run in a fresh context with no stored consent.
- [ ] Both accept and reject paths tested.
- [ ] Mobile banner reviewed.
- [ ] Every tracker classified with vendor and purpose.
- [ ] Consent Mode default state verified to fire before tags.

## Example
Input: "Which trackers fire before consent on mystore.fr? We use Didomi and GTM with GA4 and Meta."

Expected start of output (after running the scan with the Didomi agree and disagree button selectors):
| Cookie/host | Vendor | Category | Set before consent? | After reject? | Fix |
|---|---|---|---|---|---|
| _ga, _ga_XXXX | Google Analytics | analytics | yes | yes | P1: GA4 tag triggers on "All Pages"; change trigger to the CMP consent event or rely on Consent Mode default denied |
| connect.facebook.net | Meta Pixel | marketing | no | no | OK |
| www.googletagmanager.com | GTM | tag manager | yes | yes | Acceptable if it only loads tags gated by consent; verify in Tag Assistant |
| didomi_token | Didomi | strictly necessary | yes | yes | OK (stores the choice) |

- Banner: "Continuer sans accepter" is a small grey link in the top corner while "Accepter" is a large button. Current CNIL guidance requires refusing to be as easy as accepting; P2 recommendation: make refusal a button with the same size and level as "Accepter", and verify against the latest guidance.
- Policy: cookie table lists 9 cookies; scan found 14; add the 5 missing.

Technique: read the **after reject** run first. Teams test the accept path because that is what marketing sees, and tags that ignore the refusal are the most common and most visible finding in regulator checks.

## Pitfalls to avoid
- Trusting the CMP's auto-scan alone; it misses tags injected outside the tag manager.
- Classifying analytics as strictly necessary (generally not accepted; narrow exemptions exist in some countries for configured audience measurement, check local rules).
- Testing from a non-EU IP when the CMP geo-targets; use a matching location or force the EU banner.`,
    files: [
      { path: "scripts/cookie_scan.py", content: `"""Scan cookies, localStorage and third-party requests before consent, after accept and after reject.

Each path runs in a fresh browser context, so no stored consent leaks between runs.
Requires: pip install playwright && playwright install chromium
Usage:
    python cookie_scan.py https://example.com --accept-selector "#didomi-notice-agree-button" \\\\
        --reject-selector "#didomi-notice-disagree-button" --out scan.json
    python cookie_scan.py https://example.com --path /checkout --path /blog
Selectors: inspect the banner buttons in DevTools; text selectors also work, e.g. "text=Tout refuser".
Navigation aid for an audit, not legal advice.
"""
import argparse
import json
from urllib.parse import urljoin, urlparse

from playwright.sync_api import sync_playwright

TWO_LEVEL_SUFFIXES = {"co.uk", "org.uk", "ac.uk", "gov.uk", "com.au", "net.au", "co.nz", "co.jp", "com.br",
                      "com.mx", "co.za", "com.tr", "co.in", "com.sg", "com.cn", "co.kr", "gouv.fr", "com.es"}

# host fragment or cookie-name prefix -> (vendor, category). Unknowns are reported for manual review.
KNOWN = [
    ("google-analytics.com", "Google Analytics", "analytics"), ("analytics.google.com", "Google Analytics", "analytics"),
    ("googletagmanager.com", "Google Tag Manager (loads other tags)", "tag manager"),
    ("doubleclick.net", "Google Ads / DoubleClick", "marketing"), ("googleadservices.com", "Google Ads", "marketing"),
    ("googlesyndication.com", "Google AdSense", "marketing"), ("connect.facebook.net", "Meta Pixel", "marketing"),
    ("facebook.com/tr", "Meta Pixel", "marketing"), ("analytics.tiktok.com", "TikTok Pixel", "marketing"),
    ("snap.licdn.com", "LinkedIn Insight Tag", "marketing"), ("px.ads.linkedin.com", "LinkedIn Ads", "marketing"),
    ("bat.bing.com", "Microsoft Advertising UET", "marketing"), ("clarity.ms", "Microsoft Clarity", "analytics / session replay"),
    ("hotjar.com", "Hotjar", "analytics / session replay"), ("static.ads-twitter.com", "X (Twitter) Ads", "marketing"),
    ("ct.pinterest.com", "Pinterest Tag", "marketing"), ("criteo", "Criteo", "marketing"), ("taboola", "Taboola", "marketing"),
    ("youtube.com", "YouTube embed", "social / embedded media"), ("vimeo.com", "Vimeo embed", "social / embedded media"),
    ("intercom", "Intercom", "functional / support"), ("hs-scripts.com", "HubSpot", "marketing"),
    ("hs-analytics.net", "HubSpot analytics", "analytics"), ("segment.com", "Segment", "analytics"),
    ("mixpanel.com", "Mixpanel", "analytics"), ("posthog.com", "PostHog", "analytics"),
    ("fonts.googleapis.com", "Google Fonts (transmits IP)", "third-party resource"),
    ("cookiebot.com", "Cookiebot CMP", "consent"), ("onetrust.com", "OneTrust CMP", "consent"),
    ("cookielaw.org", "OneTrust CMP", "consent"), ("didomi.io", "Didomi CMP", "consent"),
    ("axeptio", "Axeptio CMP", "consent"), ("usercentrics", "Usercentrics CMP", "consent"),
    ("stripe.com", "Stripe", "strictly necessary (payments) - verify"),
]
COOKIE_PREFIXES = [
    ("_ga", "Google Analytics", "analytics"), ("_gid", "Google Analytics", "analytics"),
    ("_gcl", "Google Ads conversion linker", "marketing"), ("_fbp", "Meta Pixel", "marketing"),
    ("_fbc", "Meta Pixel", "marketing"), ("_ttp", "TikTok Pixel", "marketing"), ("_uet", "Microsoft Advertising", "marketing"),
    ("_clck", "Microsoft Clarity", "analytics"), ("_clsk", "Microsoft Clarity", "analytics"),
    ("_hj", "Hotjar", "analytics / session replay"), ("li_", "LinkedIn", "marketing"), ("bcookie", "LinkedIn", "marketing"),
    ("IDE", "Google DoubleClick", "marketing"), ("hubspotutk", "HubSpot", "marketing"), ("__hs", "HubSpot", "marketing"),
    ("ajs_", "Segment", "analytics"), ("mp_", "Mixpanel", "analytics"), ("ph_", "PostHog", "analytics"),
    ("CookieConsent", "Cookiebot consent state", "strictly necessary"), ("OptanonConsent", "OneTrust consent state", "strictly necessary"),
    ("didomi_token", "Didomi consent state", "strictly necessary"), ("axeptio", "Axeptio consent state", "strictly necessary"),
]
NON_ESSENTIAL = ("analytics", "marketing", "session replay", "social")


def registrable(host):
    parts = host.lower().split(".")
    if len(parts) >= 3 and ".".join(parts[-2:]) in TWO_LEVEL_SUFFIXES:
        return ".".join(parts[-3:])
    return ".".join(parts[-2:]) if len(parts) >= 2 else host


def classify_host(url):
    for frag, vendor, cat in KNOWN:
        if frag in url:
            return vendor, cat
    return "unknown", "unclassified - investigate"


def classify_cookie(name):
    for prefix, vendor, cat in COOKIE_PREFIXES:
        if name.startswith(prefix):
            return vendor, cat
    return "unknown", "unclassified - investigate"


def run_path(pw, a, urls, selector):
    browser = pw.chromium.launch(executable_path=a.executable_path) if a.executable_path else pw.chromium.launch()
    context = browser.new_context(locale=a.locale)
    page = context.new_page()
    site = registrable(urlparse(urls[0]).hostname or "")
    requests = {}

    def on_request(req):
        host = urlparse(req.url).hostname or ""
        if host and registrable(host) != site and host not in requests:
            requests[host] = req.url

    page.on("request", on_request)
    clicked = None
    for i, url in enumerate(urls):
        page.goto(url, wait_until="load")
        page.wait_for_timeout(a.wait_ms)
        if i == 0 and selector:
            try:
                page.click(selector, timeout=10000)
                clicked = True
            except Exception as exc:  # banner not found or selector wrong
                clicked = f"click failed: {exc.__class__.__name__}"
            page.wait_for_timeout(a.wait_ms)
            page.reload(wait_until="load")
            page.wait_for_timeout(a.wait_ms)
    storage = page.evaluate("() => Object.keys(window.localStorage)")
    cookies = []
    for c in context.cookies():
        vendor, cat = classify_cookie(c["name"])
        cookies.append({"name": c["name"], "domain": c["domain"], "expires": c["expires"],
                        "lifetime_days": round((c["expires"] - __import__("time").time()) / 86400) if c["expires"] > 0 else "session",
                        "vendor": vendor, "category": cat})
    hosts = []
    for host, first_url in sorted(requests.items()):
        vendor, cat = classify_host(first_url)
        hosts.append({"host": host, "vendor": vendor, "category": cat})
    browser.close()
    return {"clicked": clicked, "cookies": sorted(cookies, key=lambda c: (c["domain"], c["name"])),
            "third_party_hosts": hosts, "local_storage_keys": sorted(storage)}


def flag(items):
    return [x for x in items if any(k in x["category"] for k in NON_ESSENTIAL)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("url")
    ap.add_argument("--path", action="append", default=[], help="extra paths to visit after the landing page")
    ap.add_argument("--accept-selector")
    ap.add_argument("--reject-selector")
    ap.add_argument("--wait-ms", type=int, default=5000)
    ap.add_argument("--locale", default="fr-FR")
    ap.add_argument("--executable-path", help="use an installed Chrome/Chromium instead of Playwright's")
    ap.add_argument("--out", default="scan.json")
    a = ap.parse_args()
    urls = [a.url] + [urljoin(a.url, p) for p in a.path]

    result = {"url": a.url, "pages": urls}
    with sync_playwright() as pw:
        result["before_consent"] = run_path(pw, a, urls, None)
        if a.accept_selector:
            result["after_accept"] = run_path(pw, a, urls, a.accept_selector)
        if a.reject_selector:
            result["after_reject"] = run_path(pw, a, urls, a.reject_selector)
    with open(a.out, "w", encoding="utf-8") as fh:
        json.dump(result, fh, indent=2)

    for state in ("before_consent", "after_accept", "after_reject"):
        if state not in result:
            continue
        r = result[state]
        print(f"\\n== {state}" + (f" (click: {r['clicked']})" if r["clicked"] is not None else ""))
        print(f"   {len(r['cookies'])} cookies, {len(r['third_party_hosts'])} third-party hosts, "
              f"{len(r['local_storage_keys'])} localStorage keys")
        for c in r["cookies"]:
            life = f"{c['lifetime_days']} d" if isinstance(c["lifetime_days"], int) else "session"
            print(f"   cookie  {c['name']:28} {c['domain']:28} {c['category']:28} {life}")
        for h in r["third_party_hosts"]:
            print(f"   host    {h['host']:57} {h['category']}")
        storage = [{"name": k, "category": classify_cookie(k)[1]} for k in r["local_storage_keys"]]
        for item in storage:
            print(f"   storage {item['name']:57} {item['category']}")
        if state != "after_accept":
            bad = flag(r["cookies"]) + flag(r["third_party_hosts"]) + flag(storage)
            if bad:
                print(f"   >>> P1 FINDING: {len(bad)} non-essential item(s) present {state.replace('_', ' ')}")
    long_lived = [c for c in result.get("after_accept", result["before_consent"])["cookies"]
                  if isinstance(c["lifetime_days"], int) and c["lifetime_days"] > 395]
    if long_lived:
        print(f"\\nNote: {len(long_lived)} cookie(s) live longer than 13 months; check national guidance (e.g. CNIL).")
    print(f"\\nSaved {a.out}. Unclassified items need manual review. Not legal advice.")


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "eu-ai-act-readiness-assessment",
    title: "EU AI Act Readiness Assessment",
    category: "legal-compliance",
    tagline: "Classify your AI systems under the EU AI Act, find your obligations and build a dated readiness plan.",
    description: "Assesses an organization's AI systems against the EU AI Act (Regulation (EU) 2024/1689): builds an AI inventory, determines role (provider, deployer, importer, distributor), classifies risk (prohibited, high-risk, transparency, minimal, general-purpose AI), maps obligations and application dates, and produces a gap analysis and roadmap. Use when the user asks about EU AI Act compliance, AI risk classification, AI governance, or what the AI Act means for their product. Not legal advice.",
    tools: ["Google Sheets", "Notion", "Confluence", "Jira"],
    tags: ["eu ai act", "ai governance", "compliance", "risk classification", "ai regulation"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: ["AI system inventory with role and risk classification", "Obligations map per system with application dates", "Gap analysis against provider or deployer duties", "AI literacy and transparency action list", "Prioritized readiness roadmap"],
    examplePrompts: ["We sell an AI tool that screens CVs to EU customers — what does the AI Act require from us?", "Classify our AI features under the EU AI Act.", "Build an AI Act readiness plan for our fintech using GPT-based chatbots."],
    publishedAt: "2026-08-05",
    body: `# EU AI Act Readiness Assessment

Help organizations understand which parts of Regulation (EU) 2024/1689 (the AI Act) apply to them and what to do next. The Act's timelines and secondary guidance are evolving: amendments have been proposed by the European Commission (the "Digital Omnibus" package) that may change some application dates for high-risk obligations. Always tell the user to verify the current consolidated text and dates. Open with: **"Informational assessment, not legal advice. Confirm classifications and obligations with qualified counsel."**

## When to use
- Companies building, selling or using AI systems in the EU market (including non-EU companies whose AI output is used in the EU).
- Procurement questionnaires asking about AI Act compliance.
- Setting up AI governance.

## Key concepts
- **Roles:** provider (develops or has developed an AI system/GPAI model and places it on the market under its name), deployer (uses an AI system under its authority in a professional capacity), importer, distributor. A deployer that substantially modifies a high-risk system or puts its name on it can become a provider.
- **Risk tiers:**
  - Prohibited practices (Article 5), e.g. manipulative techniques causing significant harm, exploitation of vulnerabilities, social scoring, untargeted scraping to build facial recognition databases, emotion recognition in workplaces and education (with exceptions), certain biometric categorization and real-time remote biometric identification uses.
  - High-risk (Article 6): AI that is a safety component of products under Annex I legislation, or use cases in Annex III (biometrics, critical infrastructure, education, employment and worker management, access to essential services such as credit scoring and certain insurance pricing, law enforcement, migration, justice and democratic processes). Article 6(3) allows certain Annex III systems not to be high-risk when they do not pose significant risk (e.g. narrow procedural tasks), except where they perform profiling; this must be documented.
  - Transparency obligations (Article 50): disclose AI interaction (chatbots), mark synthetic content in machine-readable form, disclose deepfakes, and inform people exposed to emotion recognition or biometric categorization.
  - General-purpose AI models (Chapter V): obligations for GPAI model providers (technical documentation, copyright policy, training content summary), with additional duties for models with systemic risk.
  - Minimal risk: no specific obligations beyond AI literacy.
- **Application dates (as adopted, verify for amendments):** entry into force 1 August 2024; prohibitions and AI literacy (Article 4) from 2 February 2025; GPAI obligations and governance from 2 August 2025; most remaining provisions including Annex III high-risk and Article 50 transparency from 2 August 2026; high-risk systems under Annex I product legislation from 2 August 2027.
- **Penalties (maxima):** up to EUR 35 million or 7% of worldwide annual turnover for prohibited practices; up to EUR 15 million or 3% for most other obligations; up to EUR 7.5 million or 1% for supplying incorrect information; lower ceilings apply to SMEs.

## Inputs to gather
1. List of AI systems and features (built in-house, bought, or embedded third-party models), their purpose and users.
2. Where they are placed on the market or used; whether outputs are used in the EU.
3. Whether the organization trains or fine-tunes models, or only calls APIs.
4. Existing governance: risk management, data governance, QA, incident handling, ISO/IEC 42001 status.

## Workflow
1. **Inventory** every AI system in \`templates/ai-inventory.csv\`: name, description, intended purpose, model source, role, users, affected persons, EU nexus.
2. **Screen for prohibited practices** first. Any potential hit is a stop-and-escalate item.
3. **Classify** each system: check Annex I product link, then each Annex III area against the intended purpose; apply the Article 6(3) analysis and document reasoning; then Article 50 transparency triggers; else minimal.
4. **Map obligations by role:**
   - High-risk providers: risk management system, data governance, technical documentation, record-keeping/logging, transparency and instructions for use, human oversight design, accuracy/robustness/cybersecurity, quality management system, conformity assessment, CE marking, EU database registration, post-market monitoring, serious incident reporting.
   - High-risk deployers: use per instructions, assign competent human oversight, ensure input data relevance where they control it, monitor and keep logs, inform workers' representatives before workplace use, inform affected persons where required, fundamental rights impact assessment for certain deployers (public bodies, some private services, credit and insurance uses).
   - Everyone: AI literacy measures for staff dealing with AI systems.
   - Article 50: chatbot disclosure, content marking for generative output, deepfake labeling.
   - Organizations integrating a third-party GPAI model: obtain the provider's documentation and usage policies; they are usually deployers or downstream providers, not GPAI model providers.
5. **Gap analysis:** for each obligation, current state (none, partial, in place), evidence, owner.
6. **Roadmap:** prioritize by application date and risk: prohibited screening and AI literacy (already applicable), transparency (Article 50), high-risk programs, then optimization. Link to standards (harmonised standards under development by CEN-CENELEC JTC 21; ISO/IEC 42001 as a management system foundation).

## Output format
\`\`\`
DISCLAIMER + note to verify current dates/amendments
## Summary (systems count by tier, role, top risks)
## Inventory and classification table
| System | Purpose | Role | Tier | Reasoning | Articles |
## Obligations and gaps
## Roadmap (by quarter, tied to dates)
## Open questions for counsel
\`\`\`

## Quality checklist
- [ ] Every system classified with written reasoning, not just a label.
- [ ] Role determined per system, including provider-switch scenarios.
- [ ] Prohibited practices screened explicitly.
- [ ] AI literacy addressed.
- [ ] Dates flagged as subject to amendment.

## Example
Input: "We sell an AI tool that ranks CVs for recruiters, to EU customers. It uses a third-party LLM API plus our own scoring model."

Expected start of output:
| System | Purpose | Role | Tier | Reasoning | Articles |
|---|---|---|---|---|---|
| CV ranking | Rank and filter job applicants | Provider (we place it on the market under our name) | High-risk | Annex III point 4(a): recruitment or selection, in particular to analyse and filter applications and evaluate candidates. Article 6(3) exception not available because the system profiles natural persons | Art 6, 9-17, 43, 49, 72-73 |
| Built-in assistant chat | Answers recruiter questions | Provider | Transparency | Users interact with an AI system | Art 50(1) |
| Underlying LLM | General-purpose model | Downstream provider (not GPAI provider) | — | We integrate, not train, the model; obtain the GPAI provider's documentation | Art 53 (their duties), Art 25 value chain |

- Customers (employers) are **deployers**: tell them in the instructions for use about human oversight, logging, informing candidates and worker representatives. Put this in the product docs and the contract.
- Roadmap first items: risk management system and technical documentation for the ranking model; data governance check of training data for bias; logging design; conformity assessment route (internal control under Annex VI for most Annex III systems — verify); EU database registration before placing on the market; dates checked against the current consolidated text.

Technique: classify by the **intended purpose written in your own marketing and docs**, not by the technology. If the sales page says "automatically shortlists the best candidates", that sentence decides the Annex III classification, whatever the model does internally; align the marketing copy with the assessment.

## Pitfalls to avoid
- Assuming "we only use an API, so the Act does not apply". Deployers have duties; building a product on an API usually makes you the provider of that AI system.
- Classifying by technology instead of intended purpose.
- Treating the Article 6(3) exception as automatic.`,
    files: [
      { path: "templates/ai-inventory.csv", content: `system_name,description,intended_purpose,model_source,in_house_or_vendor,role,users,affected_persons,eu_nexus,prohibited_screen,annex_i_link,annex_iii_area,art_6_3_exception_reasoning,art_50_trigger,risk_tier,key_obligations,current_state,owner,next_action,due_date
Support chatbot,Answers customer questions on website,Customer support,Third-party LLM API,in-house integration,provider (of the chatbot system),customers,customers,EU customers,none identified,no,none,n/a,yes - AI interaction disclosure,transparency,Art 50 disclosure; AI literacy,partial,Head of Support,Add disclosure line to widget,2026-08-01
CV ranking,Ranks applicants for recruiters,Recruitment screening,Vendor SaaS,vendor,deployer,HR team,job candidates,EU candidates,none identified,no,employment (Annex III point 4),not applicable - profiling,no,high-risk,Deployer duties: oversight; logs; inform candidates and worker reps,none,Head of People,Request vendor documentation and instructions for use,2026-07-15
` },
    ],
  },
  {
    slug: "trademark-clearance-search-prep",
    title: "Trademark Clearance Search Prep",
    category: "legal-compliance",
    tagline: "Pre-screen your brand name across trademark registries and prepare a clean brief for your attorney.",
    description: "Guides a structured trademark knockout search and filing preparation: distinctiveness assessment, Nice class selection, searches in USPTO, EUIPO, WIPO Global Brand Database, TMview and national offices, common-law and domain checks, likelihood-of-confusion screening, and a filing brief with goods and services descriptions. Use when the user asks whether a brand name is available, how to trademark a name, which classes to file in, or to prepare for a trademark attorney. Not legal advice.",
    tools: ["USPTO Trademark Search", "EUIPO eSearch plus", "TMview", "WIPO Global Brand Database", "INPI"],
    tags: ["trademark", "branding", "ip", "naming", "clearance"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["Distinctiveness rating for each candidate name", "Recommended Nice classes with draft goods and services wording", "Search plan with exact registries and query variants", "Conflict screening table with risk levels", "Attorney-ready filing brief"],
    examplePrompts: ["Is 'Lumora' available as a trademark for a skincare brand in the EU and US?", "Which trademark classes should my AI note-taking app file in?", "Help me prepare a trademark search before I pay a lawyer."],
    publishedAt: "2026-09-17",
    body: `# Trademark Clearance Search Prep

Give founders a structured first look at trademark risk before they invest in a name, and produce a brief that makes an attorney's clearance search faster and cheaper. A knockout search finds obvious conflicts; it cannot clear a mark. Include in every response: **"Preliminary screening, not legal advice. A trademark attorney should run a full clearance search and handle filing."**

## When to use
- Choosing between candidate brand, product or company names.
- Before buying domains, printing packaging or launching ads.
- Preparing to file a trademark application.

## Inputs to gather
1. Candidate names (up to 5) and any logo plans.
2. Goods and services: what exactly will be sold under the name now and in the next 3 years.
3. Markets: countries/regions where the brand will be used.
4. First-use date (if already in use) and existing domains or handles.

## Workflow
1. **Distinctiveness screen** (strongest to weakest): fanciful (invented word), arbitrary (real word unrelated to the goods), suggestive (hints at a quality), descriptive (describes the goods or a characteristic; usually refused without acquired distinctiveness), generic (unregistrable). Rate each candidate and explain. Recommend dropping descriptive candidates early.
2. **Select Nice classes.** Identify classes from the goods/services. Common examples: 9 (downloadable software, apps), 42 (SaaS, non-downloadable software, software design), 35 (advertising, business services, online retail services), 41 (education, entertainment), 3 (cosmetics), 25 (clothing), 30 (coffee, bakery), 36 (financial services). Use each office's ID manual/harmonised terms (USPTO ID Manual, EUIPO TMclass) to draft acceptable wording. Avoid overbroad claims that cannot be supported by use or intent.
3. **Build query variants:** exact spelling, phonetic equivalents (Lumora/Loomora/Lumorah), plural, translations where relevant, split words, leading/trailing additions, visually similar letters.
4. **Search registries** (the user or an agent with browsing runs these; record date and result counts):
   - USPTO Trademark Search (US federal), filtered to live marks and relevant classes and coordinated classes.
   - EUIPO eSearch plus (EU trade marks) and TMview (EU national offices plus many others).
   - WIPO Global Brand Database (international registrations and many national collections).
   - National offices for priority markets (e.g. INPI France, DPMA Germany, UKIPO).
5. **Common-law and marketplace check:** web search, app stores, Amazon, social handles, company registers (Companies House, national registries), and domain availability. Unregistered prior users can have rights in some jurisdictions.
6. **Screen likelihood of confusion** for each hit: similarity of marks (sight, sound, meaning, overall impression) x relatedness of goods/services x channels of trade x strength of the earlier mark. Rate Low/Medium/High and explain. Identical or near-identical marks in the same or related classes are High.
7. **Recommend:** proceed to full attorney clearance, modify, or drop. Suggest filing strategy questions for counsel: base application country, EU trade mark vs national, Madrid Protocol international extension, priority deadlines (six months under the Paris Convention), word mark first versus logo.
8. **Prepare the filing brief** with \`templates/filing-brief.md\`.

## Output format
\`\`\`
DISCLAIMER
## Candidate scorecard
| Name | Distinctiveness | Biggest conflict | Risk | Recommendation |
## Classes and draft wording
## Search log
| Registry | Query | Date | Relevant hits |
## Conflict analysis
## Filing brief (for attorney)
\`\`\`

## Quality checklist
- [ ] Descriptive names flagged before searching.
- [ ] Classes cover current and near-term goods/services, not everything.
- [ ] Phonetic and visual variants searched.
- [ ] Each hit evaluated on mark similarity and goods relatedness.
- [ ] Search date recorded (registers change daily).

## Example
Input: "Is 'Lumora' available as a trademark for a skincare brand in the EU and US? We'll sell creams online and maybe candles later."

Expected start of output:
| Name | Distinctiveness | Biggest conflict | Risk | Recommendation |
|---|---|---|---|---|
| Lumora | Arbitrary-to-fanciful for cosmetics (no descriptive meaning; "lum-" suggests light/radiance, mildly suggestive) | [to be filled from searches] | [pending] | Search before deciding |

- Classes: 3 (cosmetics, non-medicated skin care preparations), 35 (online retail services for cosmetics), 4 (candles) only if candles launch within about 3 years — otherwise skip to avoid claims without use or intent.
- Query variants: LUMORA, LUMORAH, LOOMORA, LUMMORA, LUMORA + common descriptors, and marks sharing the "LUMOR" stem (LUMORE, LUMORIA) in classes 3, 5, 35 and 44.
- Search log template filled with registry, query, date and hit count; for each relevant hit: owner, number, classes, status, and a confusion rating.
- Wording: "no obvious conflicts found in the sources searched on [date]" — never "available".

Technique: search the **stem and the sound**, not the word. Examiners and opponents compare overall impression, so LUMORA vs LUMORIA in class 3 is a real risk even though an exact-match search returns nothing.

## Pitfalls to avoid
- Assuming a free domain means the name is free to use.
- Searching only the exact spelling.
- Ignoring related classes (e.g. software in 9 vs SaaS in 42 vs the industry the software serves).
- Telling the user a name is "available"; say "no obvious conflicts found in the sources searched".`,
    files: [
      { path: "templates/filing-brief.md", content: `# Trademark Filing Brief (prepared for attorney review — not legal advice)

Applicant: [legal entity, address, country of incorporation]
Mark: [WORD MARK] — logo planned: [yes/no]
First use: [date or intent-to-use]
Markets: [countries/regions, priority order]

## Goods and services
| Nice class | Draft description (ID manual / TMclass terms) | In use now? |
|---|---|---|

## Knockout search summary
| Registry | Date | Query variants | Relevant hits (owner, reg. no., class, status) | Risk |
|---|---|---|---|---|

## Common-law findings
- Web / marketplaces:
- Company registers:
- Domains / handles:

## Questions for counsel
1. Full clearance scope and budget
2. Filing route: national / EUTM / Madrid
3. Word mark vs figurative mark
4. Priority claim deadline
` },
    ],
  },
  {
    slug: "freelance-services-agreement-drafter",
    title: "Freelance Services Agreement Drafter",
    category: "legal-compliance",
    tagline: "A clear freelance contract that gets you paid on time, protects scope and settles IP — client or freelancer side.",
    description: "Drafts and reviews freelance and independent contractor agreements for designers, developers, writers, consultants and agencies: scope and deliverables, acceptance, change requests, fees, deposits and late payment, IP transfer on payment, confidentiality, termination and kill fees, liability cap, and contractor-status safeguards. Use when the user asks for a freelance contract, contractor agreement, statement of work, client agreement, or to review terms from a client. Not legal advice.",
    tools: ["Google Docs", "Microsoft Word", "DocuSign", "Bonsai", "Notion"],
    tags: ["freelance", "contract", "statement of work", "independent contractor", "ip assignment"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Complete services agreement with numbered clauses", "Statement of work with deliverables, milestones and acceptance criteria", "Payment schedule with deposit and late-payment terms", "Change request process and rate card", "Review notes on a client-provided contract"],
    examplePrompts: ["Write a freelance contract for a 3-month web development project at 18k, 30% deposit.", "A client sent me their contractor agreement — what should I push back on?", "Create a statement of work template for my design studio."],
    publishedAt: "2026-11-12",
    body: `# Freelance Services Agreement Drafter

Most freelance disputes come from vague scope, unclear acceptance and missing payment protections. Draft agreements that make those three things explicit. Include in every response: **"Template and guidance only, not legal advice. Have a local lawyer review, especially for large projects or cross-border work."**

## When to use
- Freelancers or agencies needing a contract or SOW for a client project.
- Clients engaging contractors who need IP and confidentiality protection.
- Reviewing a client's paper from the freelancer side (or vice versa).

## Inputs to gather
1. Parties (legal names, addresses, business IDs), countries.
2. Which side the user is on.
3. Project: deliverables, out-of-scope items, timeline, milestones, dependencies on client input.
4. Fees: fixed price, time and materials or retainer; currency; deposit; payment schedule; expenses.
5. Revisions included and how acceptance works.
6. IP: what the client gets (assignment vs license), what the freelancer keeps (pre-existing tools, code libraries, templates), portfolio rights.
7. Confidentiality, non-solicitation needs, and whether personal data will be processed (then a DPA may be needed).

## Workflow
1. **Structure:** master services agreement (general terms) plus a statement of work per project; for one-off small projects a single combined agreement works. Use \`templates/freelance-agreement.md\`.
2. **Scope:** list deliverables concretely (e.g. "responsive marketing site, up to 8 page templates, built on Webflow; CMS setup for blog"). Add an explicit out-of-scope list. Define client dependencies (content, access, feedback within N business days) and what happens to the timeline if they slip.
3. **Acceptance:** client reviews each deliverable within a set window (e.g. 5 business days); silence or use in production counts as acceptance; a fixed number of revision rounds included; further changes handled by change requests.
4. **Change requests:** written request, freelancer quotes time and cost impact, work starts after written approval. Include an hourly or day rate for extra work.
5. **Payment:** deposit before start (commonly 25-50% for fixed-price projects), milestone payments, final payment on acceptance; net terms (e.g. 14 or 30 days); right to pause work if invoices are overdue after notice. Late payment: in the EU, B2B late payment interest rules apply (Late Payment Directive 2011/7/EU as implemented); in France, invoices to business clients must mention late payment penalties and the fixed EUR 40 recovery indemnity. Ask the user's country and include the locally required mentions as items to verify.
6. **IP:** assignment of rights in final deliverables upon full payment (protects the freelancer's leverage); freelancer retains pre-existing materials and grants a license to use them as embedded; open-source components remain under their licenses; portfolio use with confidentiality limits. Note that some countries restrict assignments of authors' rights and require specific wording listing rights, territory and duration (e.g. France); flag for counsel.
7. **Termination:** either party with written notice; client pays for work done to date plus a kill fee (e.g. a percentage of the remaining fee) for fixed-price projects; deposit non-refundable to the extent it covers work performed or reserved capacity, subject to consumer law if the client is a consumer.
8. **Liability:** cap at fees paid under the SOW; exclude indirect losses; freelancer not responsible for client-provided content or third-party platforms.
9. **Independent contractor status:** freelancer controls how and when work is done, uses own equipment, can work for others, invoices as a business. Avoid clauses that mimic employment (fixed hours, exclusivity, integration in client teams under direct supervision). Misclassification rules vary (e.g. US state tests, IR35 in the UK); flag if the relationship looks like employment.
10. **Review mode:** when reviewing a client's contract, flag: unlimited liability, IP assignment before payment, broad non-competes, unlimited revisions, payment on "client satisfaction", net 60-90 terms, indemnities for everything.

## Output format
\`\`\`
DISCLAIMER
## Key terms summary (table)
## Agreement (numbered clauses)
## Statement of Work
## Payment schedule
## Notes for the user (choices and alternatives)
\`\`\`

## Quality checklist
- [ ] Deliverables and out-of-scope list both present.
- [ ] Acceptance window and revision count defined.
- [ ] Deposit, milestones, net terms, late payment and pause rights stated.
- [ ] IP transfer tied to full payment; pre-existing materials carved out.
- [ ] Termination and kill fee defined.
- [ ] Local mandatory mentions flagged for verification.

## Example
Input: "Freelance contract for a 3-month web development project at 18k, 30% deposit. I'm a French freelancer, client is a German company."

Expected start of output:
| Term | Choice |
|---|---|
| Fees | 18,000 EUR fixed: 30% deposit (5,400) before start; 40% (7,200) on design and staging approval; 30% (5,400) on final acceptance |
| Payment terms | 30 days from invoice; work pauses after 7 days overdue following written notice |
| Late payment | Interest and fixed recovery indemnity as required by the governing law (France: invoices to business clients must state late-payment penalties and the 40 EUR fixed indemnity); verify |
| Acceptance | 5 business days per deliverable; 2 revision rounds; production use = acceptance |
| IP | Rights in final deliverables assigned on full payment; French law requires the assigned rights, territory and duration to be listed — clause drafted with placeholders for counsel |
| Kill fee | Termination for convenience: pay work done + 25% of the remaining fee |
| Governing law | French law, [courts]; flag that cross-border B2B within the EU allows this choice |

Then the agreement and the SOW with deliverables ("Webflow marketing site, up to 8 templates, CMS for blog, 2 rounds") and the out-of-scope list (copywriting, photography, SEO beyond basic meta tags, hosting fees).

Technique: tie each payment to an event the client controls (approval, acceptance) **and** a fallback date ("or 10 business days after delivery, whichever is earlier"). Otherwise a client who never reviews never has to pay.

## Pitfalls to avoid
- "Unlimited revisions" or "until the client is satisfied".
- Starting work before the deposit clears.
- Assigning all IP including the freelancer's reusable toolkit.
- Silent scope creep accepted by email without a change request.`,
    files: [
      { path: "templates/freelance-agreement.md", content: `# Freelance Services Agreement (template — not legal advice; have a lawyer review)

Between [FREELANCER LEGAL NAME / BUSINESS ID], [address] ("Freelancer") and [CLIENT LEGAL NAME / BUSINESS ID], [address] ("Client").

1. Services. Freelancer will provide the services described in each Statement of Work ("SOW"). Each SOW is governed by this Agreement.
2. Client responsibilities. Client will provide content, access and feedback listed in the SOW within [5] business days of request. Delays extend deadlines accordingly.
3. Acceptance. Client will review each deliverable within [5] business days. Deliverables are accepted when Client approves in writing, the review period ends without a written list of non-conformities, or Client uses them in production. The SOW states included revision rounds.
4. Changes. Changes to scope require a written change request. Freelancer will estimate time and cost; work begins after Client's written approval. Additional work is billed at [RATE].
5. Fees and payment. Fees are set out in the SOW. Invoices are due within [14] days. A deposit of [30]% is due before work starts. If an invoice is overdue by more than [7] days after written notice, Freelancer may pause work. Late payments bear interest at [RATE / statutory rate] [plus fixed recovery indemnity where applicable by law].
6. Intellectual property. Upon full payment, Freelancer assigns to Client the rights in the final deliverables [specify rights, territory and duration as required by local law]. Freelancer retains all pre-existing materials, tools and know-how and grants Client a non-exclusive, perpetual license to use them as incorporated in the deliverables. Third-party and open-source components remain under their own licenses. Freelancer may show the work in its portfolio unless the SOW states otherwise.
7. Confidentiality. Each party keeps the other's confidential information confidential during and for [3] years after this Agreement.
8. Independent contractor. Freelancer is an independent business, controls the means and schedule of work, and may provide services to others.
9. Warranties and liability. Freelancer will perform the services with reasonable skill and care. Each party's total liability under a SOW is limited to the fees paid under that SOW, except for liability that cannot be limited by law. Neither party is liable for indirect or consequential losses.
10. Termination. Either party may terminate a SOW with [14] days' written notice. Client will pay for work performed to the termination date and, for fixed-price SOWs, a termination fee of [25]% of the remaining fees.
11. General. Governing law: [LAW]. Disputes: [COURTS]. Entire agreement; amendments in writing; notices by email to the addresses above.

## Statement of Work #[n]
- Project:
- Deliverables:
- Out of scope:
- Client inputs and deadlines:
- Milestones and dates:
- Revision rounds included:
- Fees and schedule: deposit [ ] / milestone [ ] / final [ ]

Signatures: __________ (Freelancer)   __________ (Client)   Date: ______
` },
    ],
  },
];

export default skills;
