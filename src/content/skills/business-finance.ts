import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "investor-pitch-deck-builder",
    title: "Investor Pitch Deck Builder",
    category: "business-finance",
    tagline: "Turn your startup story into a tight 12-slide seed or Series A deck investors can read in three minutes.",
    description: "Builds a complete investor pitch deck (narrative, slide-by-slide copy, chart specs and speaker notes) for pre-seed to Series A startups, then stress-tests it against the questions partners ask. Use when the user asks to create, rewrite, review or tighten a pitch deck, fundraising deck, investor presentation, demo day slides or a teaser deck, or asks how to tell their startup story to VCs or angels.",
    tools: ["Google Slides", "PowerPoint", "Keynote", "Pitch", "Figma"],
    tags: ["pitch deck", "fundraising", "startup", "venture capital", "storytelling"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["12-slide deck outline with final headline copy per slide", "Speaker notes timed to a 10-minute pitch", "Chart and visual specifications for traction, market and financials", "Investor objection list with prepared answers", "Send-ahead teaser version (6-8 slides)"],
    examplePrompts: ["Build me a seed pitch deck for my B2B SaaS that automates freight invoicing — we have 40k MRR.", "Review my deck and tell me which slides a VC will skip or doubt.", "Rewrite my pitch deck headlines so the story makes sense from titles alone."],
    publishedAt: "2026-01-12",
    featured: true,
    body: `# Investor Pitch Deck Builder

Produce a fundraising deck whose story is understandable from slide headlines alone, whose claims are backed by numbers, and whose ask is unambiguous. Investors skim; every slide must earn its place in under 20 seconds.

## When to use
- The user is raising pre-seed, seed or Series A and needs a deck from scratch.
- The user has a deck and wants a critique, restructure or rewrite.
- The user needs a short "send-ahead" teaser or a demo day version (3-minute, 8-10 slides).

Do not use for internal board decks (use an investor-update or board-reporting workflow) or for sales decks aimed at customers.

## Inputs to gather
Ask only for what is missing, in one batch:
1. Company one-liner, stage, round size, instrument (SAFE, priced round) and target close date.
2. Customer: who buys, who uses, how they solve the problem today, what it costs them.
3. Product: what it does, the core insight, a screenshot or demo flow if available.
4. Traction: revenue (MRR/ARR), growth rate, customers, retention, pipeline, pilots, waitlist. Exact numbers with dates.
5. Business model: pricing, ACV, gross margin, sales motion (self-serve, inside sales, enterprise).
6. Market: target segment and how to count it (number of buyers x annual spend).
7. Competition and why now (regulation, platform shift, cost curve, behavior change).
8. Team: founders, relevant prior experience, key hires.
9. Use of funds and the milestone the round buys (e.g. "$2M ARR and Series A metrics in 18 months").

If traction is thin, ask what proof exists instead: LOIs, paid pilots, letters from design partners, usage depth.

## Workflow
1. **Pick the narrative spine.** Choose one of three based on the strongest asset:
   - Traction-led (MRR above roughly $20k or clear growth): open with the traction headline on slide 2.
   - Insight-led (pre-revenue, unique technical or market insight): lead with problem plus insight.
   - Team-led (repeat founders, rare domain expertise): bring team to slide 3.
2. **Write headlines first.** Every slide title is a full sentence stating the takeaway, not a label. "Freight teams lose 4% of revenue to invoice errors" beats "Problem". Read the headlines in sequence: they must tell the whole story on their own. Rewrite until they do.
3. **Build the standard sequence** (adapt order per spine):
   1. Title: name, one-liner, round, contact.
   2. Problem: specific persona, painful moment, quantified cost.
   3. Solution: what changes for the customer; one product visual.
   4. Why now: the shift that makes this possible now and not five years ago.
   5. Product / demo: 2-3 screenshots following one user flow.
   6. Traction: one chart (MRR or active users over time), plus 2-3 supporting metrics.
   7. Business model: pricing, ACV, gross margin, payback if known.
   8. Market: bottom-up sizing (buyers x price), with the beachhead segment called out.
   9. Competition: 2x2 or feature matrix on the two axes customers actually choose on.
   10. Go-to-market: channel that already works and how it scales.
   11. Team: photos, names, one line of relevant proof each.
   12. The ask: amount, instrument, use of funds (3-4 buckets with percentages), milestones to next round.
4. **Apply density rules.** Max ~40 words of body text per slide. One idea per slide. Numbers over adjectives. Font sizes readable when shared as PDF on a laptop (title 28pt+, body 16pt+).
5. **Specify visuals.** For each chart give: chart type, x and y axis, data series, annotation callouts. Traction charts start the y-axis at zero and show months, never "cumulative" revenue unless labeled.
6. **Write speaker notes.** 45-60 seconds per slide, total 10 minutes for 12 slides. Notes hold the detail removed from slides.
7. **Stress-test.** Produce the 10 hardest questions an investor would ask given these slides (retention, CAC, competition from incumbents, why this team, what if a big platform ships this) with crisp answers. Flag any slide whose claim cannot be backed with data.
8. **Derive variants.** Teaser deck (6-8 slides, no confidential financials), and a demo-day version (8-10 slides, one sentence per slide).

## Decision rules
- If the user has fewer than 3 paying customers, do not show a revenue chart; show usage depth, pilots or waitlist conversion instead.
- If growth is lumpy, chart a trailing 3-month average and label it as such.
- Never use a top-down "1% of a $50B market" argument. Replace with bottom-up math.
- If market size bottom-up is under roughly $1B for a VC round, say so honestly and suggest an expansion path slide (adjacent segments).
- Competition slide must name real competitors, including "spreadsheets / doing nothing". Never claim "no competitors".
- Use of funds must map to milestones; "hiring" alone is not a use of funds.

## Output format
Use the template in \`templates/deck-outline.md\`. For each slide deliver:

\`\`\`
## Slide N — [Headline sentence]
Visual: [layout and chart spec]
On-slide copy: [max ~40 words]
Speaker notes: [45-60 seconds]
Evidence: [the data backing the headline, or "MISSING — ask founder"]
\`\`\`

Then: Headline-only storyline (numbered list), Investor Q&A (10 questions), Teaser variant list, Open data gaps.

## Quality checklist
- [ ] Headlines alone tell a coherent story.
- [ ] Ask slide states amount, instrument, runway in months and the milestone it buys.
- [ ] Every number has a date and a source (internal data, customer interview, public report).
- [ ] Market sizing is bottom-up and shows the formula.
- [ ] No slide has more than one main idea or more than ~40 words.
- [ ] Traction chart is honest (axis from zero, time on x).
- [ ] Team slide shows why this team wins, not just CVs.

## Pitfalls to avoid
- Vanity metrics (signups, pageviews) presented as traction without activation or revenue.
- Invented market numbers. If a figure is unknown, leave a marked placeholder; never fabricate.
- Hockey-stick projections without the drivers that explain them.
- Hiding the ask at the end of a long appendix.
- Jargon a generalist partner would not understand on first read.

Close by noting that valuations, round terms and securities rules vary by jurisdiction and the founder should have counsel review the round documents; this is not financial or legal advice.`,
    files: [
      { path: "templates/deck-outline.md", content: `# [Company] — [Round] Deck Outline

Round: [amount] on [SAFE / priced] — target close [date]
Spine: [traction-led | insight-led | team-led]

## Headline storyline
1. [Title one-liner]
2. [Problem headline]
3. [Solution headline]
4. [Why now headline]
5. [Product headline]
6. [Traction headline]
7. [Business model headline]
8. [Market headline]
9. [Competition headline]
10. [Go-to-market headline]
11. [Team headline]
12. [Ask headline]

## Slides
### Slide 1 — [Headline]
Visual:
On-slide copy:
Speaker notes:
Evidence:

(repeat for each slide)

## Use of funds
| Bucket | % | Milestone it unlocks |
|---|---|---|
| Engineering | | |
| Go-to-market | | |
| Operations | | |
| Buffer | | |

## Investor Q&A
1. Q: | A:

## Data gaps to close before sending
- [ ]
` },
    ],
  },
  {
    slug: "three-statement-financial-model",
    title: "3-Statement Financial Model Builder",
    category: "business-finance",
    tagline: "Generate a linked income statement, balance sheet and cash flow in Excel that actually balances.",
    description: "Builds a driver-based, fully linked 3-statement financial model (income statement, balance sheet, cash flow statement) as a real Excel workbook with live formulas, a balance check and scenario-ready assumptions. Use when the user asks for a financial model, financial projections, a 5-year forecast, pro forma statements, a startup budget model, or to fix a balance sheet that does not balance.",
    tools: ["Microsoft Excel", "Google Sheets", "Python", "openpyxl", "LibreOffice Calc"],
    tags: ["financial model", "excel", "forecasting", "fp&a", "balance sheet", "cash flow"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["Excel workbook with Assumptions, Income Statement, Balance Sheet and Cash Flow tabs", "Live formulas linking every statement, no hard-coded outputs", "Automatic balance check row that must equal zero", "Assumptions summary and sensitivity notes", "Plain-English walkthrough of the model logic"],
    examplePrompts: ["Build me a 5-year 3-statement model for a DTC coffee brand doing 1.2M revenue this year.", "My balance sheet doesn't balance in year 3 — help me find the bug.", "Create financial projections in Excel I can send to my bank for a loan."],
    publishedAt: "2026-02-03",
    featured: true,
    body: `# 3-Statement Financial Model Builder

Build a driver-based annual (or monthly) model where every output is a formula of clearly separated assumptions, and the balance sheet balances in every period by construction.

## When to use
- Fundraising, bank loan applications, budgeting, or business plans that need projected statements.
- Debugging an existing model that does not balance or whose cash does not reconcile.
- Converting a revenue forecast into full financial statements.

## Inputs to gather
1. Period granularity (annual 5 years is the default; monthly 24-36 months for early startups) and currency.
2. Opening balance sheet: cash, receivables, inventory, net PP&E, payables, debt, equity. If the company is new, all zeros except cash and the equity that funded it.
3. Revenue drivers: last actual revenue and growth rates, or units x price, or customers x ARPU.
4. Cost structure: COGS % of revenue, operating expenses (% of revenue or fixed amounts), D&A, capex.
5. Working capital: DSO (days sales outstanding), DIO (days inventory), DPO (days payables).
6. Financing: debt balance, interest rate, annual repayment, planned equity raises.
7. Tax rate (effective). Ask the country; do not assume a statutory rate.

If the user has historical financials, use the last 2-3 years to calibrate ratios and show them next to the forecast.

## Workflow
1. **Separate inputs from calculations.** All inputs on an Assumptions sheet, blue font. Formulas black. Links to other sheets green. Never type a number into a calculation cell.
2. **Run the bundled generator** for a balanced starting skeleton:
   \`\`\`bash
   pip install openpyxl
   python scripts/build_three_statement_model.py --out model.xlsx --company "Acme" --revenue 1200000 --years 5
   \`\`\`
   Then edit inputs on the Assumptions sheet (growth, margins, days, capex, debt, equity raises). Open in Excel, Google Sheets or LibreOffice; formulas calculate on open.
3. **Income statement:** Revenue, COGS, Gross profit, Opex, EBITDA, D&A, EBIT, Interest, Pre-tax income, Tax = MAX(0, pre-tax x rate), Net income. If losses should carry forward, add an NOL schedule rather than negative tax.
4. **Balance sheet:**
   - Receivables = Revenue x DSO / 365; Inventory = COGS x DIO / 365; Payables = COGS x DPO / 365.
   - Net PP&E = prior + capex - D&A.
   - Debt = prior - repayment (floored at zero).
   - Equity = prior + net income + equity raised - dividends.
   - Cash comes ONLY from the cash flow statement.
5. **Cash flow statement (indirect):** Net income + D&A - increase in receivables - increase in inventory + increase in payables = CFO. CFI = -capex. CFF = equity raised - debt repaid - dividends. Ending cash = opening cash + net change.
6. **Balance check:** Total assets - (total liabilities + equity) per period. It must be exactly 0. If not, debug in this order: (a) a balance sheet item that changes without a cash flow line, (b) a sign error on working capital changes, (c) opening balance sheet not balanced, (d) interest computed on closing debt creating circularity.
7. **Avoid circular references.** Compute interest on opening debt (or average with iterative calc explicitly enabled and flagged). Default: opening balance.
8. **Sanity-check outputs:** gross margin within the industry range the user gives, cash never negative without a financing line (flag the month or year cash goes below zero and compute the funding need), DSO and DPO plausible for the business type.
9. **Scenarios:** add Base / Upside / Downside growth and margin rows and a selector cell using CHOOSE or INDEX, only after the base model balances.
10. **Explain the model** in plain English: what drives revenue, when cash bottoms out, how much funding is needed, the three assumptions the result is most sensitive to.

## Formatting standards
- One row per line item, one column per period, labels in column A, units column in B.
- Negative numbers in parentheses; thousands separators; no merged cells inside calculation blocks.
- Freeze panes at the first period column. Totals bold with a top border.
- Every sheet ends with a check row; the summary shows "OK" only if all checks are zero.

## Output format
1. The workbook (or a precise sheet-by-sheet formula spec if no file access).
2. Assumptions table: driver, value, rationale, source.
3. Key outputs table per year: revenue, gross margin %, EBITDA, net income, ending cash, funding need.
4. Sensitivity notes: impact of +/- 10% on the top three drivers.
5. Disclaimer line: "Projections are estimates based on stated assumptions, not financial advice; have an accountant review before submitting to lenders or investors."

## Quality checklist
- [ ] Balance check equals zero in every period.
- [ ] Opening balance sheet balances.
- [ ] No hard-coded numbers in calculation rows.
- [ ] Cash on balance sheet links to cash flow ending cash.
- [ ] Tax never negative unless an NOL policy is explicit.
- [ ] Units and currency labeled.

## Pitfalls to avoid
- Plugging cash or equity to force a balance. Find the real error.
- Growing opex as a flat percentage of revenue for a pre-revenue company (use a hiring plan with fixed costs instead).
- Forgetting that working capital consumes cash as revenue grows.
- Mixing monthly and annual rates (divide by 12 or use 30/365 days consistently).`,
    files: [
      { path: "scripts/build_three_statement_model.py", content: `"""Generate a linked, balancing 3-statement model in Excel with live formulas.

Usage:
    python build_three_statement_model.py --out model.xlsx --company "Acme" --revenue 1200000 --years 5
"""
import argparse

from openpyxl import Workbook
from openpyxl.styles import Font, Border, Side
from openpyxl.utils import get_column_letter

BLUE = Font(color="0000FF")
BOLD = Font(bold=True)
TOP = Border(top=Side(style="thin"))
NUM = '#,##0;(#,##0);"-"'
PCT = "0.0%"


def col(i):
    """Column letter for period i (0 = opening, 1..n = forecast years). Column B is opening."""
    return get_column_letter(2 + i)


def build(path, company, revenue, years):
    wb = Workbook()
    a = wb.active
    a.title = "Assumptions"
    a["A1"] = f"{company} - Assumptions (blue = input)"
    a["A1"].font = BOLD
    for i in range(1, years + 1):
        a[f"{col(i)}2"] = f"Year {i}"
        a[f"{col(i)}2"].font = BOLD

    # name, row, default per year (list) or scalar, format
    per_year = [
        ("Revenue growth %", 4, [0.0] + [0.30] * (years - 1), PCT),
        ("COGS % of revenue", 5, [0.40] * years, PCT),
        ("Opex % of revenue", 6, [0.45] * years, PCT),
        ("D&A % of revenue", 7, [0.03] * years, PCT),
        ("Capex % of revenue", 8, [0.04] * years, PCT),
        ("Tax rate", 9, [0.25] * years, PCT),
        ("DSO (days)", 10, [45] * years, "0"),
        ("DIO (days of COGS)", 11, [60] * years, "0"),
        ("DPO (days of COGS)", 12, [30] * years, "0"),
        ("Interest rate on opening debt", 13, [0.07] * years, PCT),
        ("Debt repayment", 14, [50000] * years, NUM),
        ("Equity raised", 15, [0] * years, NUM),
        ("Dividends", 16, [0] * years, NUM),
    ]
    for name, r, vals, fmt in per_year:
        a[f"A{r}"] = name
        for i in range(1, years + 1):
            c = a[f"{col(i)}{r}"]
            c.value = vals[i - 1]
            c.font = BLUE
            c.number_format = fmt
    a["A3"] = "Year 1 revenue"
    a["B3"] = revenue
    a["B3"].font = BLUE
    a["B3"].number_format = NUM

    a["A18"] = "Opening balance sheet"
    a["A18"].font = BOLD
    opening = [("Cash", 19, 300000), ("Receivables", 20, 100000), ("Inventory", 21, 80000),
               ("Net PP&E", 22, 150000), ("Payables", 23, 60000), ("Debt", 24, 250000)]
    for name, r, v in opening:
        a[f"A{r}"] = name
        a[f"B{r}"] = v
        a[f"B{r}"].font = BLUE
        a[f"B{r}"].number_format = NUM
    a["A25"] = "Equity (derived so opening balances)"
    a["B25"] = "=B19+B20+B21+B22-B23-B24"
    a["B25"].number_format = NUM
    a.column_dimensions["A"].width = 38

    inc = wb.create_sheet("Income Statement")
    bs = wb.create_sheet("Balance Sheet")
    cf = wb.create_sheet("Cash Flow")
    for ws in (inc, bs, cf):
        ws.column_dimensions["A"].width = 32
        ws["A1"] = f"{company} - {ws.title}"
        ws["A1"].font = BOLD
        ws["B2"] = "Opening" if ws is bs else ""
        for i in range(1, years + 1):
            ws[f"{col(i)}2"] = f"Year {i}"
            ws[f"{col(i)}2"].font = BOLD
        ws.freeze_panes = "C3"

    A = "Assumptions!"
    IS = "'Income Statement'!"
    BS = "'Balance Sheet'!"
    CF = "'Cash Flow'!"

    is_rows = ["Revenue", "COGS", "Gross profit", "Opex", "EBITDA", "D&A", "EBIT",
               "Interest", "Pre-tax income", "Tax", "Net income"]
    for k, name in enumerate(is_rows):
        inc[f"A{4 + k}"] = name
    for i in range(1, years + 1):
        c, p = col(i), col(i - 1)
        f = {
            4: f"={A}B3" if i == 1 else f"={p}4*(1+{A}{c}4)",
            5: f"=-{c}4*{A}{c}5",
            6: f"={c}4+{c}5",
            7: f"=-{c}4*{A}{c}6",
            8: f"={c}6+{c}7",
            9: f"=-{c}4*{A}{c}7",
            10: f"={c}8+{c}9",
            11: f"=-{BS}{p}14*{A}{c}13",
            12: f"={c}10+{c}11",
            13: f"=-MAX(0,{c}12*{A}{c}9)",
            14: f"={c}12+{c}13",
        }
        for r, formula in f.items():
            inc[f"{c}{r}"] = formula
            inc[f"{c}{r}"].number_format = NUM
    for r in (6, 8, 14):
        for i in range(1, years + 1):
            inc[f"{col(i)}{r}"].font = BOLD
            inc[f"{col(i)}{r}"].border = TOP
    inc["A16"] = "Gross margin %"
    for i in range(1, years + 1):
        c = col(i)
        inc[f"{c}16"] = f"=IF({c}4=0,0,{c}6/{c}4)"
        inc[f"{c}16"].number_format = PCT

    labels = {4: "Cash", 5: "Receivables", 6: "Inventory", 7: "Net PP&E", 8: "Total assets",
              10: "Payables", 11: "Debt", 12: "Total liabilities", 14: "Debt (opening ref)",
              15: "Equity", 16: "Total liabilities + equity", 18: "Balance check (must be 0)"}
    for r, name in labels.items():
        bs[f"A{r}"] = name
    bs["A14"] = None
    # Opening column B pulls from assumptions
    bs["B4"] = f"={A}B19"
    bs["B5"] = f"={A}B20"
    bs["B6"] = f"={A}B21"
    bs["B7"] = f"={A}B22"
    bs["B10"] = f"={A}B23"
    bs["B11"] = f"={A}B24"
    bs["B15"] = f"={A}B25"
    for i in range(0, years + 1):
        c, p = col(i), col(i - 1) if i > 0 else None
        if i > 0:
            bs[f"{c}4"] = f"={CF}{c}17"
            bs[f"{c}5"] = f"={IS}{c}4*{A}{c}10/365"
            bs[f"{c}6"] = f"=-{IS}{c}5*{A}{c}11/365"
            bs[f"{c}7"] = f"={p}7+{CF}{c}12*-1+{IS}{c}9"
            bs[f"{c}10"] = f"=-{IS}{c}5*{A}{c}12/365"
            bs[f"{c}11"] = f"=MAX(0,{p}11-{A}{c}14)"
            bs[f"{c}15"] = f"={p}15+{IS}{c}14+{A}{c}15-{A}{c}16"
        bs[f"{c}8"] = f"=SUM({c}4:{c}7)"
        bs[f"{c}12"] = f"={c}10+{c}11"
        bs[f"{c}14"] = f"={c}11"
        bs[f"{c}16"] = f"={c}12+{c}15"
        bs[f"{c}18"] = f"=ROUND({c}8-{c}16,2)"
        for r in (4, 5, 6, 7, 8, 10, 11, 12, 14, 15, 16, 18):
            bs[f"{c}{r}"].number_format = NUM
        for r in (8, 12, 16):
            bs[f"{c}{r}"].font = BOLD
            bs[f"{c}{r}"].border = TOP
    # Row 14 mirrors debt so interest can reference opening debt without circularity
    bs["A14"] = "Debt (for interest calc)"

    cf_rows = {4: "Net income", 5: "D&A", 6: "(Increase) in receivables", 7: "(Increase) in inventory",
               8: "Increase in payables", 9: "Cash from operations", 11: "Investing", 12: "Capex",
               13: "Cash from investing", 14: "Equity raised", 15: "Debt repaid / dividends",
               16: "Net change in cash", 17: "Ending cash", 19: "Opening cash"}
    for r, name in cf_rows.items():
        cf[f"A{r}"] = name
    cf["A11"].font = BOLD
    for i in range(1, years + 1):
        c, p = col(i), col(i - 1)
        cf[f"{c}4"] = f"={IS}{c}14"
        cf[f"{c}5"] = f"=-{IS}{c}9"
        cf[f"{c}6"] = f"=-({BS}{c}5-{BS}{p}5)"
        cf[f"{c}7"] = f"=-({BS}{c}6-{BS}{p}6)"
        cf[f"{c}8"] = f"={BS}{c}10-{BS}{p}10"
        cf[f"{c}9"] = f"=SUM({c}4:{c}8)"
        cf[f"{c}12"] = f"=-{IS}{c}4*{A}{c}8"
        cf[f"{c}13"] = f"={c}12"
        cf[f"{c}14"] = f"={A}{c}15"
        cf[f"{c}15"] = f"=-({BS}{p}11-{BS}{c}11)-{A}{c}16"
        cf[f"{c}16"] = f"={c}9+{c}13+{c}14+{c}15"
        cf[f"{c}19"] = f"={BS}{p}4"
        cf[f"{c}17"] = f"={c}19+{c}16"
        for r in (4, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 17, 19):
            cf[f"{c}{r}"].number_format = NUM
        for r in (9, 13, 16, 17):
            cf[f"{c}{r}"].font = BOLD
            cf[f"{c}{r}"].border = TOP

    summ = wb.create_sheet("Checks", 0)
    summ["A1"] = "Model integrity"
    summ["A1"].font = BOLD
    last = col(years)
    summ["A3"] = "Sum of absolute balance differences"
    summ["B3"] = f"=SUMPRODUCT(ABS({BS}B18:{last}18))"
    summ["A4"] = "Status"
    summ["B4"] = '=IF(B3<0.01,"OK","CHECK BALANCE SHEET")'
    summ["A6"] = "Minimum ending cash"
    summ["B6"] = f"=MIN({CF}C17:{last}17)"
    summ["B6"].number_format = NUM
    summ["A7"] = "Funding need (if cash goes negative)"
    summ["B7"] = "=MAX(0,-B6)"
    summ["B7"].number_format = NUM
    summ.column_dimensions["A"].width = 40
    wb.save(path)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="model.xlsx")
    ap.add_argument("--company", default="Company")
    ap.add_argument("--revenue", type=float, default=1_000_000)
    ap.add_argument("--years", type=int, default=5)
    args = ap.parse_args()
    if not 1 <= args.years <= 20:
        raise SystemExit("--years must be between 1 and 20")
    build(args.out, args.company, args.revenue, args.years)
    print(f"Wrote {args.out}")
` },
    ],
  },
  {
    slug: "saas-metrics-analyzer",
    title: "SaaS Metrics Analyzer (MRR, Churn, LTV/CAC)",
    category: "business-finance",
    tagline: "Compute MRR movements, churn, NRR and LTV/CAC from a raw subscription export and get a clear diagnosis.",
    description: "Calculates and interprets core SaaS metrics from subscription or billing exports (Stripe, Chargebee, Paddle, CSV): MRR bridge (new, expansion, contraction, churn), logo and revenue churn, net and gross revenue retention, ARPA, LTV, CAC payback and LTV/CAC. Use when the user asks to analyze SaaS metrics, compute churn or NRR, build an MRR waterfall, check unit economics, or prepare metrics for a board or investors.",
    tools: ["Python", "pandas", "Stripe", "Chargebee", "ChartMogul", "Google Sheets"],
    tags: ["saas", "mrr", "churn", "ltv", "cac", "retention", "metrics"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "agent-sdk"],
    outcomes: ["Monthly MRR bridge table (new, expansion, contraction, churn, reactivation)", "Logo churn, gross and net revenue retention by month", "LTV, CAC payback and LTV/CAC with formulas shown", "Diagnosis memo with the three biggest levers", "CSV outputs ready to chart"],
    examplePrompts: ["Here's my Stripe subscriptions export — compute MRR, churn and NRR by month.", "Is my LTV/CAC healthy? CAC is 1,800 and ARPA is 120/month at 82% gross margin.", "Build an MRR waterfall for the last 12 months for my board deck."],
    publishedAt: "2026-02-19",
    body: `# SaaS Metrics Analyzer

Turn raw subscription data into a correct MRR bridge and retention metrics, then explain what they mean and what to fix first. Correct definitions matter more than pretty charts: state every formula used.

## When to use
- The user has a billing export (Stripe, Chargebee, Recurly, Paddle) or a spreadsheet of customers and monthly amounts.
- The user asks "what is my churn / NRR / LTV / payback?".
- Board or investor prep needs consistent SaaS metrics.

## Inputs to gather
1. Data: one row per customer per month with MRR, or subscription rows with start date, end date and monthly amount. Annual plans must be normalized to monthly (annual price / 12).
2. Currency and whether amounts include tax or discounts (use net of discounts, excluding tax).
3. Sales and marketing spend per month (for CAC) and number of new customers acquired.
4. Gross margin % (hosting, support, payment fees, onboarding in COGS).
5. Definition preferences: does a paused customer count as churned? Are trials excluded? (Default: trials excluded, paused = churned only after 30 days.)

## Definitions (use exactly, and print them in the output)
- **MRR**: sum of normalized monthly recurring revenue of active paying customers at month end. Exclude one-time fees and usage overages unless the user says they are recurring.
- **New MRR**: MRR from customers with zero MRR in all prior months.
- **Reactivation MRR**: MRR from customers who had MRR before, had zero last month, and have MRR now.
- **Expansion / Contraction MRR**: increase / decrease for customers active in both months.
- **Churned MRR**: last month's MRR of customers with zero MRR this month.
- **Bridge check**: MRR(t) = MRR(t-1) + new + reactivation + expansion - contraction - churned. Must hold exactly.
- **Logo churn rate (monthly)** = customers lost in month / customers at start of month.
- **Gross revenue retention (GRR)** = (start MRR - contraction - churned) / start MRR, over a cohort of customers present at the start.
- **Net revenue retention (NRR)** = (start MRR + expansion - contraction - churned) / start MRR, same cohort, excluding new customers. Report monthly and trailing-12-month (compound the same cohort over 12 months, do not multiply monthly averages naively unless stated as an approximation).
- **ARPA** = MRR / active customers.
- **LTV** = ARPA x gross margin % / monthly revenue churn rate. If churn is below 1% per month, cap the lifetime at 5 years and say so; uncapped LTVs are misleading.
- **CAC** = sales and marketing spend in period / new customers in period (use a one-month lag if the sales cycle is longer than 30 days).
- **CAC payback (months)** = CAC / (ARPA of new customers x gross margin %).

## Workflow
1. Inspect the data: row count, date range, duplicates, negative amounts, currency mix. Report anomalies before computing.
2. Normalize to a customer x month MRR matrix. Run the bundled script when files are available:
   \`\`\`bash
   python scripts/saas_metrics.py --input subscriptions.csv --customer customer_id --month month --mrr mrr --out metrics.csv
   \`\`\`
   Input can be long format (customer, month, mrr). The script fills missing months with 0, computes the bridge, logo churn, GRR, NRR and ARPA, and asserts the bridge reconciles.
3. Compute CAC, payback and LTV with the user's spend and margin. Show the arithmetic.
4. Benchmark carefully. Do not cite invented benchmark numbers. Use widely referenced rules of thumb and label them as such: LTV/CAC of about 3 or more and CAC payback under about 12 months (SMB) to 18-24 months (enterprise) are commonly cited targets; NRR above 100% means the existing base grows without new sales.
5. Diagnose: identify which bridge component moves MRR most, which cohort or plan churns most, and whether growth is acquisition-led or expansion-led.
6. Recommend three levers ranked by expected MRR impact, each with the metric to watch.

## Output format
\`\`\`
## Summary (as of [month])
MRR: X | Growth MoM: X% | Customers: N | ARPA: X
Logo churn (avg last 3 mo): X% | GRR (T12M): X% | NRR (T12M): X%
CAC: X | Payback: X months | LTV: X | LTV/CAC: X

## MRR bridge (last 12 months)
| Month | Start | New | Reactivation | Expansion | Contraction | Churned | End |

## Diagnosis
1. ...
## Top 3 levers
| Lever | Expected impact | Metric to watch |

## Definitions used
...
\`\`\`

## Quality checklist
- [ ] Annual plans normalized to monthly.
- [ ] Bridge reconciles every month (difference 0).
- [ ] NRR excludes new customers.
- [ ] LTV churn input is revenue churn or logo churn, stated explicitly.
- [ ] No benchmark presented as a statistic without a source.

## Pitfalls to avoid
- Counting annual prepayments as MRR in the payment month (creates fake spikes).
- Dividing churned customers by end-of-month customers (inflates or deflates churn).
- Averaging percentages across months instead of recomputing from totals.
- Mixing trial users into customer counts.
- Using blended CAC (including organic) as paid CAC without saying so.

Note that these metrics are management analytics, not audited financials or financial advice.`,
    files: [
      { path: "scripts/saas_metrics.py", content: `"""Compute an MRR bridge and retention metrics from a long-format CSV.

Input columns (names configurable): customer, month (any parseable date), mrr (monthly, normalized).
Usage:
    python saas_metrics.py --input subs.csv --customer customer_id --month month --mrr mrr --out metrics.csv
"""
import argparse

import pandas as pd


def compute(df):
    df = df.copy()
    df["month"] = pd.to_datetime(df["month"]).dt.to_period("M")
    df = df.groupby(["customer", "month"], as_index=False)["mrr"].sum()
    matrix = df.pivot(index="customer", columns="month", values="mrr").fillna(0.0)
    full = pd.period_range(matrix.columns.min(), matrix.columns.max(), freq="M")
    matrix = matrix.reindex(columns=full, fill_value=0.0)

    rows = []
    months = list(matrix.columns)
    ever_active = matrix.iloc[:, 0] > 0
    for i, m in enumerate(months):
        cur = matrix[m]
        if i == 0:
            rows.append({"month": str(m), "start_mrr": 0.0, "new": cur.sum(), "reactivation": 0.0,
                         "expansion": 0.0, "contraction": 0.0, "churned": 0.0, "end_mrr": cur.sum(),
                         "start_customers": 0, "lost_customers": 0, "end_customers": int((cur > 0).sum())})
            continue
        prev = matrix[months[i - 1]]
        both = (prev > 0) & (cur > 0)
        new_mask = (prev == 0) & (cur > 0) & (~ever_active)
        react_mask = (prev == 0) & (cur > 0) & ever_active
        churn_mask = (prev > 0) & (cur == 0)
        diff = cur - prev
        row = {
            "month": str(m),
            "start_mrr": prev.sum(),
            "new": cur[new_mask].sum(),
            "reactivation": cur[react_mask].sum(),
            "expansion": diff[both & (diff > 0)].sum(),
            "contraction": diff[both & (diff < 0)].abs().sum(),
            "churned": prev[churn_mask].sum(),
            "end_mrr": cur.sum(),
            "start_customers": int((prev > 0).sum()),
            "lost_customers": int(churn_mask.sum()),
            "end_customers": int((cur > 0).sum()),
        }
        rows.append(row)
        ever_active = ever_active | (cur > 0)

    out = pd.DataFrame(rows)
    recon = (out["start_mrr"] + out["new"] + out["reactivation"] + out["expansion"]
             - out["contraction"] - out["churned"] - out["end_mrr"]).abs()
    assert (recon < 1e-6).all(), "MRR bridge does not reconcile"

    start = out["start_mrr"].where(out["start_mrr"] > 0)
    out["logo_churn_rate"] = out["lost_customers"] / out["start_customers"].where(out["start_customers"] > 0)
    out["grr_monthly"] = (out["start_mrr"] - out["contraction"] - out["churned"]) / start
    out["nrr_monthly"] = (out["start_mrr"] + out["expansion"] - out["contraction"] - out["churned"]) / start
    out["arpa"] = out["end_mrr"] / out["end_customers"].where(out["end_customers"] > 0)
    out["mom_growth"] = out["end_mrr"].pct_change()

    # Trailing-12-month cohort NRR/GRR: customers active 12 months before each month
    t12_nrr, t12_grr = [], []
    for i, m in enumerate(months):
        if i < 12:
            t12_nrr.append(None)
            t12_grr.append(None)
            continue
        base = matrix[months[i - 12]]
        cohort = base > 0
        start_mrr = base[cohort].sum()
        now = matrix[m][cohort]
        t12_nrr.append(now.sum() / start_mrr if start_mrr else None)
        t12_grr.append(now.clip(upper=base[cohort]).sum() / start_mrr if start_mrr else None)
    out["nrr_t12m"] = t12_nrr
    out["grr_t12m"] = t12_grr
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--input", required=True)
    ap.add_argument("--customer", default="customer_id")
    ap.add_argument("--month", default="month")
    ap.add_argument("--mrr", default="mrr")
    ap.add_argument("--out", default="metrics.csv")
    a = ap.parse_args()
    raw = pd.read_csv(a.input)
    raw = raw.rename(columns={a.customer: "customer", a.month: "month", a.mrr: "mrr"})
    result = compute(raw[["customer", "month", "mrr"]])
    result.to_csv(a.out, index=False)
    pd.set_option("display.width", 200)
    print(result.tail(12).round(3).to_string(index=False))
    print(f"\\nWrote {a.out}")
` },
    ],
  },
  {
    slug: "saas-pricing-strategy-designer",
    title: "SaaS Pricing Strategy Designer",
    category: "business-finance",
    tagline: "Pick the right value metric, tiers and price points — with a test plan instead of a guess.",
    description: "Designs or revises pricing and packaging for SaaS and digital products: value metric selection, good-better-best tiers, feature fencing, price points anchored on willingness-to-pay research (Van Westendorp, competitor anchors), discount and annual-plan policy, and a rollout plan for existing customers. Use when the user asks how to price a product, restructure plans, raise prices, design a pricing page, or choose between per-seat and usage-based pricing.",
    tools: ["Stripe", "Paddle", "Typeform", "Google Sheets", "Notion"],
    tags: ["pricing", "packaging", "saas", "monetization", "willingness to pay"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Value metric recommendation with rationale", "Three-tier packaging matrix with feature fences", "Price points with anchors and annual discount policy", "Van Westendorp survey script and analysis method", "Grandfathering and price-increase rollout plan"],
    examplePrompts: ["How should I price my AI meeting notes tool? Per seat or per minute?", "Design Starter / Pro / Business tiers for my project management SaaS.", "I want to raise prices 30% — how do I roll it out without losing customers?"],
    publishedAt: "2026-03-02",
    body: `# SaaS Pricing Strategy Designer

Pricing is the highest-leverage growth lever most companies under-manage. Produce a packaging and pricing proposal grounded in customer value, plus the research and rollout steps to validate it. Never present a price as "optimal" without evidence; present it as a hypothesis with a test.

## When to use
- Launching a product and choosing an initial price.
- Restructuring plans, adding a tier, moving from seats to usage, raising prices.
- Designing or critiquing a pricing page.

## Inputs to gather
1. Product, ICP segments (e.g. freelancers, SMB teams, enterprise), and who signs the check.
2. Current pricing (if any), conversion rate trial-to-paid, ARPA, churn by plan.
3. Cost to serve per customer or per unit (critical for AI products with inference costs).
4. Competitors and their public prices (ask the user to confirm; prices change).
5. What customers value most (time saved, revenue gained, risk reduced) and any quantified ROI.
6. Sales motion: self-serve, sales-assisted, enterprise contracts.

## Workflow
1. **Choose the value metric.** Score candidate metrics (seats, usage units, contacts, projects, revenue processed, outcomes) on four criteria, 1-5 each:
   - Aligns with value the customer perceives.
   - Grows naturally as the customer succeeds.
   - Easy to understand and predict on an invoice.
   - Correlates with cost to serve.
   Pick the highest total. For AI products with meaningful marginal cost, prefer a hybrid: platform fee plus included usage plus overage, so gross margin never goes negative on heavy users.
2. **Segment and tier.** Default to three tiers (good-better-best) plus an "Enterprise / contact us" tier when sales-assisted deals exist. Each tier targets one segment. Name tiers for the buyer (Solo, Team, Business), not for metals.
3. **Fence features.** Put features in the tier whose segment values them most:
   - Core value: in all tiers (limited by the value metric).
   - Collaboration, integrations, automation: middle tier.
   - Security, compliance, SSO/SAML, audit logs, admin controls, SLA: top tier.
   Each tier must have 1-3 headline differentiators, not a 40-row checklist.
4. **Set price points.**
   - Anchor on value: target capturing roughly 10-20% of the quantified value delivered, as a starting heuristic (state it is a heuristic).
   - Cross-check against competitor prices and the next-best alternative (hiring, agency, spreadsheet).
   - Tier ratios: middle tier commonly 2-3x the entry tier; top tier 2-3x middle. The middle tier should be the obvious choice for the target segment.
   - Use charm or round prices consistently (19/49/99 or 20/50/100), not mixed.
   - Check gross margin per tier at the 90th-percentile heavy user.
5. **Validate willingness to pay.** Provide a Van Westendorp survey (four questions: too cheap, a bargain/cheap, getting expensive, too expensive) for 30+ respondents per segment, and explain the analysis: plot cumulative distributions; the range between the "too cheap"/"expensive" and "cheap"/"too expensive" intersections is the acceptable range. Complement with 5-10 customer interviews about budget and alternatives.
6. **Policy.** Annual discount (commonly about 15-20%, equivalent to roughly two months free), nonprofit/education discounts, discount approval limits for sales (e.g. reps up to 10%, manager up to 20%, above requires founder), free tier vs free trial decision (free tier only when the product has network or viral effects or very low marginal cost).
7. **Price increase rollout** (if changing existing prices): grandfather existing customers for a defined period (e.g. 6-12 months) or until renewal, give 30-60 days written notice, explain what improved, offer annual lock-in at the old price as a conversion lever, and monitor churn and downgrades weekly for 90 days. Check contract terms for notice requirements.
8. **Pricing page.** Highlight the recommended tier, show annual/monthly toggle with savings stated, list 3-5 differentiators per tier, put FAQ on billing, cancellation and overages under the table, and include a clear enterprise CTA.

## Output format
1. Value metric scorecard (table).
2. Packaging matrix (tiers x headline features x limits) — use \`templates/packaging-matrix.md\`.
3. Price points with rationale and margin check.
4. WTP research plan (survey and interview guide).
5. Rollout plan with dates and metrics.
6. Risks and what would make you change the recommendation.

## Quality checklist
- [ ] One clear value metric; customers can predict their bill.
- [ ] Every tier maps to a named segment.
- [ ] Heavy-user gross margin is positive in every tier.
- [ ] Competitor prices marked "verify current" with date checked.
- [ ] Price changes respect existing contract notice terms.

## Pitfalls to avoid
- Pricing on cost-plus alone for software.
- Too many tiers (more than four self-serve choices causes decision paralysis).
- Unlimited usage on AI features with real inference costs.
- Hiding prices when the motion is self-serve.
- Changing prices for existing customers without notice.

Remind the user that consumer protection, VAT display and auto-renewal rules differ by country; have the pricing page and terms reviewed before launch.`,
    files: [
      { path: "templates/packaging-matrix.md", content: `# Packaging Matrix

| | Solo | Team (recommended) | Business | Enterprise |
|---|---|---|---|---|
| Target segment | | | | |
| Price (monthly) | | | | Contact |
| Price (annual, per month) | | | | |
| Value metric limit | | | | Custom |
| Headline differentiator 1 | | | | |
| Headline differentiator 2 | | | | |
| Headline differentiator 3 | | | | |
| Support | Email | Priority | Priority + onboarding | Dedicated + SLA |
| Security / admin | — | — | SSO, roles | SSO/SAML, audit log, DPA |

## Margin check (90th percentile user)
| Tier | Price | Cost to serve | Gross margin % |
|---|---|---|---|

## Van Westendorp questions
1. At what price would this be so expensive you would not consider buying it?
2. At what price would you consider it expensive but still consider buying it?
3. At what price would you consider it a bargain?
4. At what price would it be so cheap you would question its quality?
` },
    ],
  },
  {
    slug: "tam-sam-som-market-sizing",
    title: "TAM/SAM/SOM Market Sizing",
    category: "business-finance",
    tagline: "Bottom-up market sizing investors trust: transparent formulas, cited inputs and a sensitivity range.",
    description: "Produces defensible TAM, SAM and SOM estimates using bottom-up (buyers x annual spend) and value-theory methods, triangulated against a top-down check, with every input sourced or flagged as an assumption and a low/base/high range. Use when the user asks to size a market, estimate TAM SAM SOM, validate a market slide, or check whether a niche is big enough to build a venture-scale business.",
    tools: ["Python", "Google Sheets", "Statista", "LinkedIn Sales Navigator", "government statistics portals"],
    tags: ["market sizing", "tam", "sam", "som", "startup", "strategy"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["Bottom-up TAM/SAM/SOM with formulas shown", "Low/base/high sensitivity table", "Input source log separating facts from assumptions", "Top-down triangulation check", "Market slide copy and chart spec"],
    examplePrompts: ["Size the market for scheduling software for independent physiotherapists in Europe.", "Is TAM/SAM/SOM on my deck credible? We claim a $40B TAM.", "Give me a bottom-up market size for B2B invoice financing in France."],
    publishedAt: "2026-03-21",
    body: `# TAM/SAM/SOM Market Sizing

Size a market so that a skeptical reader can audit every number. The output is a formula, not a headline: number of buyers x price x frequency, with each input sourced or explicitly labeled as an assumption.

## Definitions
- **TAM (total addressable market):** annual revenue if every potential buyer of this category, everywhere, bought your type of solution at a realistic price.
- **SAM (serviceable available market):** the part of TAM your product and go-to-market can actually serve today (geography, segment, language, regulation, product fit).
- **SOM (serviceable obtainable market):** the share of SAM you can realistically win in a stated time frame (usually 3-5 years), bounded by sales capacity and competition.

## Inputs to gather
1. Product, buyer type (company or consumer), and the unit you sell (seat, location, account, transaction).
2. Geography and segments in scope now versus later.
3. Price or expected annual contract value per buyer.
4. Sales capacity assumptions (reps, conversion rates) or marketing funnel data, for SOM.
5. Any data the user already has: customer counts, industry reports, government statistics.

## Workflow
1. **Define the buyer precisely.** "Independent physiotherapy practices with 1-10 practitioners in France, Germany, Spain" is sizable; "healthcare" is not.
2. **Count buyers bottom-up.** Use the most authoritative source available, in this order of preference: national statistics offices and business registers (e.g. Eurostat structural business statistics, INSEE, US Census County Business Patterns), professional associations and regulator registers, platform counts (LinkedIn company search, app store categories), then paid reports. Record source name, year and URL for every count. If no source is accessible, state the assumption and the reasoning, and widen the range.
3. **Price per buyer per year.** Use the user's pricing or ACV. For pre-revenue, use competitor prices or the current spend on the alternative.
4. **Compute TAM** = all buyers (global or full category) x annual price. **SAM** = buyers matching current scope x annual price. **SOM** = SAM x achievable share, where share is derived from capacity, not picked: e.g. reps x deals per rep per year x years, or funnel volume x conversion; cross-check that the implied share of SAM is plausible (single-digit percent is typical for a young company; justify anything higher).
5. **Value-theory check (optional):** value created per buyer (hours saved x loaded hourly cost, or revenue uplift) x capture rate. Useful when the category does not exist yet.
6. **Top-down triangulation:** compare with any published category size. If bottom-up and top-down differ by more than about 3x, explain why (definition mismatch, geography, price assumption).
7. **Sensitivity:** produce low/base/high for buyer count, price and share. Run the bundled calculator:
   \`\`\`bash
   python scripts/market_size.py --buyers-total 120000 --buyers-serviceable 38000 --price 1200 --share-low 0.01 --share-base 0.03 --share-high 0.06 --range 0.25
   \`\`\`
   It prints TAM/SAM/SOM for each scenario using a +/- range on buyers and price.
8. **Write the market slide:** headline sentence with SAM (the number investors actually scrutinize), a nested-circles or bar visual, and the formula in small text underneath.

## Output format
\`\`\`
## Buyer definition
## Inputs log
| Input | Value | Source / assumption | Year | Confidence (H/M/L) |
## Calculations
TAM = [buyers] x [price] = X
SAM = [serviceable buyers] x [price] = X
SOM = [capacity logic] = X ([share]% of SAM by [year])
## Sensitivity (low / base / high)
## Triangulation
## Slide copy
## Caveats
\`\`\`

## Decision rules
- Never compute SOM as "1% of TAM". Derive it from capacity.
- Never use a broad industry number (e.g. "global healthcare IT") as TAM for a niche product.
- If an input has Low confidence and drives more than half the result, call it out as the key research gap.
- Round final numbers to 2 significant figures; false precision undermines trust.
- Use one currency and one year; convert explicitly with the rate and date.

## Quality checklist
- [ ] Every number has a source or an "assumption" label.
- [ ] TAM ≥ SAM ≥ SOM and the scope differences are stated.
- [ ] SOM is tied to a time frame and capacity logic.
- [ ] Sensitivity range shown.
- [ ] No fabricated report citations. If you cannot access a source, say so.

## Pitfalls to avoid
- Double counting buyers across segments.
- Using one-time purchase prices as annual revenue.
- Ignoring that many buyers already use a competitor and switching costs exist.
- Inflating TAM to impress; experienced investors discount it heavily.

Market sizes are estimates for planning, not investment advice.`,
    files: [
      { path: "scripts/market_size.py", content: `"""Bottom-up TAM/SAM/SOM calculator with low/base/high scenarios.

Example:
    python market_size.py --buyers-total 120000 --buyers-serviceable 38000 --price 1200 \\
        --share-low 0.01 --share-base 0.03 --share-high 0.06 --range 0.25
"""
import argparse


def fmt(x):
    for unit, div in (("B", 1e9), ("M", 1e6), ("K", 1e3)):
        if abs(x) >= div:
            return f"{x / div:,.2f}{unit}"
    return f"{x:,.0f}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--buyers-total", type=float, required=True, help="All potential buyers (TAM scope)")
    ap.add_argument("--buyers-serviceable", type=float, required=True, help="Buyers in current scope (SAM)")
    ap.add_argument("--price", type=float, required=True, help="Annual revenue per buyer")
    ap.add_argument("--share-low", type=float, required=True)
    ap.add_argument("--share-base", type=float, required=True)
    ap.add_argument("--share-high", type=float, required=True)
    ap.add_argument("--range", type=float, default=0.2, help="+/- fraction applied to buyers and price")
    a = ap.parse_args()
    if a.buyers_serviceable > a.buyers_total:
        raise SystemExit("Serviceable buyers cannot exceed total buyers")

    scenarios = {
        "low": (1 - a.range, a.share_low),
        "base": (1.0, a.share_base),
        "high": (1 + a.range, a.share_high),
    }
    print(f"{'scenario':10}{'TAM':>14}{'SAM':>14}{'SOM':>14}{'SOM % of SAM':>15}")
    for name, (mult, share) in scenarios.items():
        price = a.price * mult
        tam = a.buyers_total * mult * price
        sam = a.buyers_serviceable * mult * price
        som = sam * share
        print(f"{name:10}{fmt(tam):>14}{fmt(sam):>14}{fmt(som):>14}{share:>14.1%}")
    print("\\nFormula: TAM = total buyers x price; SAM = serviceable buyers x price; SOM = SAM x share")
    print("Low/high flex buyers and price together by the --range factor.")


if __name__ == "__main__":
    main()
` },
    ],
  },
  {
    slug: "investor-update-writer",
    title: "Monthly Investor Update Writer",
    category: "business-finance",
    tagline: "Write crisp monthly investor updates that build trust and get you real help from your backers.",
    description: "Drafts monthly or quarterly investor updates for startups: headline metrics with deltas, highlights, lowlights told candidly, cash and runway, specific asks, and a consistent format investors can scan in two minutes. Use when the user asks to write an investor update, shareholder letter, monthly update to angels or VCs, or to turn raw notes and metrics into an update email.",
    tools: ["Gmail", "Notion", "Google Sheets", "Visible", "Carta"],
    tags: ["investor relations", "startup", "update", "fundraising", "reporting"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["Ready-to-send update email with subject line", "KPI table with month-over-month deltas", "Cash, burn and runway section computed correctly", "Two to four specific, answerable asks", "Reusable template for future months"],
    examplePrompts: ["Turn these notes into my October investor update: MRR 52k, lost a big customer, hired a VP Sales.", "Write a quarterly update to my angels — we're behind plan and I want to be honest.", "Create a template for monthly investor updates I can reuse."],
    publishedAt: "2026-04-08",
    body: `# Monthly Investor Update Writer

A good update is short, consistent, numerical and honest. Investors read dozens; the ones that get help are the ones that make the ask easy. Write updates that can be scanned in two minutes and that keep the same structure every month so trends are obvious.

## When to use
- Monthly or quarterly updates to angels, VCs, advisors or a syndicate.
- Bad-news updates (missed plan, key departure, runway concern).
- Pre-fundraise "warm-up" updates to prospective investors.

## Inputs to gather
1. Period covered and company name.
2. 3-6 core KPIs with this period and last period values (e.g. MRR, growth %, customers, NRR, burn, runway). If the user tracked different KPIs last time, keep the same ones for consistency.
3. Cash at end of period, net burn this period (and average of last 3 months).
4. Highlights and lowlights (raw notes are fine).
5. Team changes, product launches, key deals.
6. What help they need: intros, hires, advice, customers.

## Workflow
1. **Compute numbers first.** Month-over-month change as both absolute and %. Runway = cash / average net monthly burn over the last 3 months (state the basis). If the company is profitable, say "default alive" and omit runway. Double-check arithmetic; investors notice.
2. **Write the TL;DR** in 2-3 sentences: the single most important thing this month, the trajectory, and the top ask.
3. **KPI table** with the same metrics every month. Add a short note for any metric that moved more than about 10% either way.
4. **Highlights** (max 3-5 bullets): outcomes, not activity. "Signed Acme, 24k ACV, our largest customer" not "Had many calls with enterprises".
5. **Lowlights** (max 3 bullets, always present): what went wrong, why, and what you are changing. Candor here is what builds credibility; never omit this section. If nothing went wrong, write the biggest risk you are watching.
6. **Asks** (2-4): specific and actionable. Bad: "intros to customers". Good: "Intro to Head of Finance at mid-size logistics firms (200-2,000 employees) in Germany; forwardable blurb below." Include a forwardable 3-line blurb when asking for intros.
7. **Optional sections:** product, team (hires, open roles with links), fundraising status (only if raising).
8. **Subject line:** "[Company] — [Month Year] update: [headline number or event]".
9. **Tone:** plain, confident, no hype words, no excuses. First person plural.

## Output format
Use \`templates/investor-update.md\`. Keep total length under roughly 400 words excluding the KPI table.

## Bad-news protocol
- Lead with it in the TL;DR, do not bury it.
- State facts, impact on plan in numbers, and the response with dates.
- If runway is under 6 months, include the plan: cut scenario, bridge, or raise timeline, and an explicit ask.
- Never surprise investors: material bad news (runway under 6 months, founder departure, lawsuit) should be communicated promptly and personally to lead investors before the group update.

## Quality checklist
- [ ] TL;DR readable in 15 seconds.
- [ ] KPI table consistent with previous months.
- [ ] Runway basis stated (cash / avg burn last 3 months).
- [ ] At least one lowlight.
- [ ] Each ask names a person type, company type or specific deliverable.
- [ ] No confidential customer data the customer has not approved sharing.

## Example
Raw notes: "MRR 52.4k (was 49.1k), lost Brightline (2.1k MRR) to in-house build, hired Sara as VP Sales, cash 610k, burn 68k/71k/74k last 3 months, need intros to logistics CFOs."

Resulting TL;DR: "MRR grew 6.7% to 52.4k despite losing Brightline (2.1k MRR) to an in-house build. Sara joined as VP Sales to own outbound. Runway is 8.6 months (610k / 71k average burn); our top ask is intros to CFOs at mid-size logistics companies."

Resulting lowlight: "Lost Brightline (4% of MRR) — they built a basic version internally. Impact: -2.1k MRR. Change: we now flag accounts with an engineering team over 20 people during onboarding and offer API access earlier."

Note how every sentence carries a number or a decision. Apply the same density to every section.

## Pitfalls to avoid
- Changing metrics month to month to hide declines.
- Walls of text; long updates are skimmed and asks get missed.
- Vague asks nobody can act on.
- Sending only good-news updates and going silent when things are hard.

Remind founders that updates to investors can carry legal weight (they should be accurate and not misleading); have counsel review statements related to fundraising when a round is open.`,
    files: [
      { path: "templates/investor-update.md", content: `Subject: [Company] — [Month Year] update: [headline]

Hi all,

**TL;DR:** [2-3 sentences: most important thing, trajectory, top ask]

| Metric | [Prev month] | [This month] | Change |
|---|---|---|---|
| MRR | | | |
| MoM growth | | | |
| Customers | | | |
| Net burn | | | |
| Cash | | | |
| Runway (months, cash / avg 3-mo burn) | | | |

**Highlights**
-
-

**Lowlights**
- [What happened] → [impact] → [what we're changing]

**Asks**
1. [Specific ask] — forwardable blurb: "[3 lines]"
2.

**Team / hiring**
-

Thanks for the support,
[Name]
` },
    ],
  },
  {
    slug: "lean-business-plan-writer",
    title: "Lean Business Plan Writer",
    category: "business-finance",
    tagline: "A lender- and investor-ready business plan in plain language, with numbers that tie together.",
    description: "Writes a concise, structured business plan (executive summary, problem and offer, market, competition, go-to-market, operations, team, financial summary, risks, milestones) or a one-page Lean Canvas, adapted to the audience: bank loan, investor, grant, incubator or internal planning. Use when the user asks to write a business plan, lean canvas, plan for a bank loan or grant application, or to turn an idea into a structured plan.",
    tools: ["Google Docs", "Microsoft Word", "Notion", "Google Sheets"],
    tags: ["business plan", "lean canvas", "small business", "startup", "bank loan"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Complete business plan document (8-15 pages) or one-page lean canvas", "Executive summary that stands alone", "Financial summary table consistent with the narrative", "Risk register with mitigations", "12-month milestone plan"],
    examplePrompts: ["Write a business plan for a specialty bakery in Lyon; I need it for a bank loan of 80k.", "Turn my app idea into a lean canvas.", "I'm applying to an incubator — help me write a business plan for my AI tutoring startup."],
    publishedAt: "2026-05-04",
    body: `# Lean Business Plan Writer

Write the shortest plan that answers the reader's real question. A banker asks "will I be repaid?", an investor asks "can this become very large?", a grant committee asks "does this meet our criteria and create impact?". Tailor emphasis accordingly while keeping a standard structure.

## When to use
- Bank or microfinance loan applications, grants, incubator or accelerator applications.
- Founders who need clarity before building, or a plan for partners and co-founders.
- Converting scattered notes into a coherent plan.

## Inputs to gather
Ask in one batch; accept rough answers:
1. Audience and purpose (loan amount, grant name and its criteria, investor stage).
2. The business: what you sell, to whom, where, at what price.
3. Evidence of demand: pre-orders, letters of intent, customer interviews, comparable businesses nearby.
4. Competition and your differentiation.
5. How customers will find you (channels) and expected conversion.
6. Operations: location, suppliers, equipment, staff, licenses and permits.
7. Team and relevant experience.
8. Startup costs, funding sources, and the first 12-36 months of expected revenue and costs (or permission to build simple estimates).

## Workflow
1. **Choose the format.**
   - Lean Canvas (one page) for early idea validation and internal clarity.
   - Lean plan (8-15 pages) for most loans, incubators, grants.
   - Full plan (20+ pages) only when the reader explicitly requires it.
2. **Draft sections in this order** (write the executive summary last):
   1. Problem and offer: customer, need, product/service, price.
   2. Market: target segment, size estimate with method (bottom-up), local or online demand evidence.
   3. Competition: 3-6 named competitors in a table (offer, price, strengths, weaknesses) and your positioning.
   4. Go-to-market: channels with expected cost and conversion, launch plan, sales process.
   5. Operations: location, suppliers, processes, key equipment, legal structure, required licenses (list them as items to verify with local authorities).
   6. Team: roles, experience, gaps and how they will be filled (hires, advisors).
   7. Financial summary: startup costs, funding sources and uses, 3-year revenue/costs/profit summary, break-even point, cash low point. For loans, add debt service coverage: annual operating cash flow / annual loan payments; lenders often look for comfortably above 1.2x (state as a typical heuristic, verify with lender).
   8. Risks and mitigations: top 5 risks with likelihood, impact and mitigation.
   9. Milestones: 12-month plan with dates and measurable outcomes.
   10. Executive summary: one page, stands alone, ends with the specific request (amount, use, repayment or return).
3. **Make the numbers tie.** Revenue in the financial summary must equal price x volume stated in the go-to-market section. Startup costs must equal uses of funds. Break-even = fixed costs / (price - variable cost per unit) — show the calculation.
4. **Evidence over adjectives.** Replace "huge demand" with the actual evidence. If evidence is missing, list it under "Validation next steps" instead of inventing it.
5. **Audience pass.** For banks: emphasize collateral, owner contribution, cash flow and conservative assumptions. For investors: market size, growth, differentiation, scalability. For grants: map each criterion to the section that satisfies it, using the funder's own vocabulary.

## Lean Canvas fields
Problem, Customer segments, Unique value proposition, Solution, Channels, Revenue streams, Cost structure, Key metrics, Unfair advantage. Fill each in 1-3 lines; leave "Unfair advantage" honest (it is often blank early).

## Output format
Markdown document with H2 sections in the order above (executive summary first in the final output), tables for competition, startup costs, sources and uses, 3-year summary, risks, milestones. End with "Assumptions and validation next steps".

## Quality checklist
- [ ] Executive summary states the ask and fits one page.
- [ ] Sources and uses balance exactly.
- [ ] Revenue logic (price x volume) is visible.
- [ ] Break-even and cash low point computed.
- [ ] Competitors are named, not "few competitors".
- [ ] Licenses, insurance and tax registration listed as items to verify locally.

## Pitfalls to avoid
- Over-optimistic month-one revenue; ramp realistically.
- Forgetting owner salary, taxes, insurance, payment fees and VAT treatment.
- Copy-paste generic market text with no connection to the specific business.
- Fabricated statistics. Use placeholders flagged for the user to fill with a sourced figure.

Add a closing note: "Financial projections are estimates, not financial advice; have an accountant review the numbers and confirm local legal and tax requirements before submission."`,
  },
  {
    slug: "competitor-analysis-matrix",
    title: "Competitor Analysis Matrix",
    category: "business-finance",
    tagline: "Map competitors on the criteria buyers actually use and find the gap you can own.",
    description: "Runs a structured competitive analysis: identifies direct, indirect and status-quo competitors, compares them on buyer-relevant criteria (pricing, positioning, features, channels, reviews), builds a positioning map, and produces a battlecard and a differentiation strategy. Use when the user asks for a competitor analysis, competitive landscape, battlecards, positioning versus a rival, or a market map for a deck.",
    tools: ["G2", "Capterra", "SimilarWeb", "LinkedIn", "Google Sheets", "Crunchbase"],
    tags: ["competitive analysis", "positioning", "strategy", "battlecard", "market research"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: ["Competitor list grouped into direct, indirect and status quo", "Comparison matrix on 8-12 buyer criteria with evidence", "2x2 positioning map specification", "Sales battlecard per main competitor", "Differentiation strategy with three concrete moves"],
    examplePrompts: ["Do a competitor analysis of Notion, Coda and ClickUp for my new docs tool aimed at agencies.", "Build a battlecard against our main competitor for the sales team.", "Who are my real competitors for a B2B expense app in Spain and where's the gap?"],
    publishedAt: "2026-06-11",
    body: `# Competitor Analysis Matrix

Competitive analysis is useful only if it changes a decision: positioning, roadmap, pricing or sales talk tracks. Build it from the buyer's point of view, with evidence, and end with moves.

## When to use
- Market research before building or launching.
- Positioning and messaging work.
- Sales enablement (battlecards, objection handling).
- Investor decks needing a competition slide.

## Inputs to gather
1. Your product, ICP and the job customers hire it for.
2. Known competitors (ask the user to list the ones prospects mention in calls).
3. The decision you need to make with this analysis.
4. Access: can you browse the web? If yes, gather public evidence; if not, work from user-provided information and mark gaps.

## Workflow
1. **Map the competitive set** in three groups:
   - Direct: same job, same buyer, similar solution.
   - Indirect: same job, different solution (agency, generalist tool, internal build).
   - Status quo: spreadsheets, email, doing nothing. Frequently the biggest competitor.
   Keep 3-6 direct, 2-4 indirect. More is noise.
2. **Pick buyer criteria.** Derive 8-12 criteria from what buyers actually weigh (from win/loss notes, sales calls, review sites): e.g. time to value, price at the target team size, specific integrations, ease of use, compliance, support quality, vertical features. Avoid internal criteria nobody buys on.
3. **Collect evidence per competitor:** positioning statement (homepage headline, verbatim), target customer, pricing (public page, date checked), key features, distribution channels, review themes (top praise and top complaint patterns from G2/Capterra/app stores), recent moves (launches, funding, hiring signals). Cite where each fact came from. Never invent customer counts, revenue or funding; write "not public" instead.
4. **Score** each competitor 1-5 per criterion with one-line justification. Use \`templates/competitor-matrix.md\`.
5. **Positioning map.** Choose two axes that matter to buyers and that separate players (e.g. "built for specialists vs generalist" x "self-serve vs sales-led"). Place competitors and identify the empty quadrant. Check that an empty quadrant reflects real demand, not a place nobody wants.
6. **Find the gap.** Look for: an underserved segment, a recurring complaint across competitor reviews, a price/packaging mismatch for a segment, a channel competitors ignore.
7. **Battlecards** for the top 2-3 competitors: when we win, when we lose, their claims and our responses, landmines (questions to ask prospects that expose the competitor's weakness honestly), proof points.
8. **Strategy:** three concrete moves (messaging, product, pricing, channel) with the metric that would show it works.

## Output format
1. Competitive set table (name, group, one-line positioning, target, price).
2. Scoring matrix with evidence.
3. Positioning map spec (axes, coordinates per player, gap).
4. Battlecards.
5. Differentiation strategy and moves.
6. Evidence log with sources and dates; list unknowns.

## Quality checklist
- [ ] Status quo included as a competitor.
- [ ] Every claim about a competitor has a source or is labeled as the user's input.
- [ ] Criteria are buyer criteria, weighted if the user knows priorities.
- [ ] Battlecard responses are factual and fair (no disparagement).
- [ ] Pricing marked with "checked on [date]".

## Where to find evidence
- Positioning and pricing: competitor homepage, pricing page, changelog, docs (check the date of the page and archived versions if prices look stale).
- Customer sentiment: G2, Capterra, Trustpilot, app store reviews, Reddit and community forums. Read the 3-star reviews first; they are the most specific about trade-offs.
- Go-to-market signals: job postings (sales vs engineering hiring mix), ad libraries (Meta Ad Library, LinkedIn ad transparency), webinar and event calendars.
- Traction proxies: web traffic estimates (label them as estimates with the tool name), app store ranking, public case studies and logos.
- Internal sources: CRM closed-lost reasons, sales call notes, churn interviews. These usually beat public data; ask the user for them.

## Pitfalls to avoid
- Feature checklists where you win every row: buyers do not trust them.
- Saying a competitor is "bad at" something without evidence.
- Confusing loud competitors with the ones actually encountered in deals.
- Outdated pricing; prices change frequently.

Comparative advertising rules vary by country; review any public comparison claims with counsel before publishing.`,
    files: [
      { path: "templates/competitor-matrix.md", content: `# Competitor Matrix — [Market] — [Date]

## Competitive set
| Competitor | Group | Positioning (verbatim) | Target | Entry price | Source |
|---|---|---|---|---|---|

## Scoring (1-5)
| Criterion (weight) | Us | Comp A | Comp B | Comp C | Status quo |
|---|---|---|---|---|---|
| | | | | | |

Justification notes:
- Comp A / criterion: ...

## Positioning map
X axis: [ ] — Y axis: [ ]
| Player | X (1-10) | Y (1-10) |
|---|---|---|

## Battlecard — [Competitor]
- When we win:
- When we lose:
- Their claim → Our response:
- Landmine questions:
- Proof points:
` },
    ],
  },
  {
    slug: "okr-planning-coach",
    title: "OKR Planning Coach",
    category: "business-finance",
    tagline: "Write OKRs that measure outcomes, not to-do lists — and keep them alive all quarter.",
    description: "Facilitates quarterly or annual OKR planning: turns strategy into 2-4 objectives with measurable key results, rewrites task-style KRs into outcome metrics, aligns company and team OKRs, sets baselines and targets, and designs a weekly check-in and end-of-quarter scoring ritual. Use when the user asks to write OKRs, review or score OKRs, set quarterly goals, cascade company goals to teams, or fix OKRs that feel like task lists.",
    tools: ["Notion", "Google Sheets", "Lattice", "Asana", "Linear"],
    tags: ["okr", "goals", "strategy", "planning", "management"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["Company OKR set with baselines and targets", "Team-level OKRs aligned to company objectives", "Rewritten key results converting tasks to outcomes", "Weekly check-in template with confidence scores", "End-of-quarter scoring and retrospective guide"],
    examplePrompts: ["Help me write Q1 OKRs for my 12-person SaaS startup — focus is reducing churn.", "These are my team's OKRs, tell me what's wrong with them.", "Cascade our company OKRs to marketing and engineering."],
    publishedAt: "2026-07-15",
    body: `# OKR Planning Coach

OKRs fail when key results are tasks, when there are too many, or when nobody looks at them after week two. Produce a small, measurable set and a cadence that keeps it alive.

## When to use
- Quarterly or annual goal setting for a company or team.
- Reviewing or scoring existing OKRs.
- Cascading or aligning goals across teams.

## Inputs to gather
1. Strategy or top priorities for the period, and the period itself.
2. Current baselines for relevant metrics (or where to get them).
3. Teams involved and their headcount.
4. Whether OKRs are tied to compensation (strongly advise against tying them directly; it pushes sandbagging).
5. Existing OKRs, if reviewing.

## Rules for good OKRs
- **Objective:** qualitative, inspiring, time-bound by the period, describes a desired state. "Make onboarding effortless for new teams."
- **Key result:** a number that moves from a baseline to a target, measurable without debate. Format: "[Metric] from [baseline] to [target]". "Activation rate (created first project within 7 days) from 34% to 50%."
- 2-4 objectives per team, 2-4 KRs per objective. More means no focus.
- KRs measure outcomes (customer or business behavior), not outputs (shipped features). Outputs go in an initiatives list under the KR.
- Mix of committed OKRs (expected 100%) and aspirational ones (a common convention treats about 0.7 as success). Label each.
- Include at least one health metric guardrail where pushing a KR could harm something (e.g. "while keeping support tickets per account flat").

## Workflow
1. **Start from strategy.** List the 3-5 most important outcomes for the period. Drop anything that is business-as-usual and already tracked by KPIs.
2. **Draft objectives** (one per outcome, max 4).
3. **Draft KRs.** For each objective ask: "How will we know, at the end of the period, that we achieved this?" Convert each answer into a metric with baseline and target.
4. **Test each KR** against this checklist:
   - Is it an outcome (not a task or a deliverable)? If it starts with "launch", "build", "hire", "write", rewrite it or move it to initiatives.
   - Is the baseline known? If not, the first initiative is to measure it; mark the KR as "baseline TBD by week 2".
   - Can a team influence it meaningfully within the period?
   - Is the target ambitious but credible? Show the math (e.g. "requires converting 120 more trials per month").
5. **Align.** For each team, link each team objective to a company objective. Teams may also own 1 objective of their own (local improvement). Check for conflicts (e.g. sales KR on volume vs CS KR on retention) and add shared KRs when two teams must collaborate.
6. **Initiatives.** Under each KR, list 2-5 bets with owners. These are hypotheses; they can change mid-quarter.
7. **Cadence:** weekly 15-minute check-in: per KR current value, confidence (1-10 or red/amber/green), blockers. Mid-quarter review to drop or change initiatives. End-of-quarter scoring (0.0-1.0) plus retrospective: what did we learn, what continues.
8. **Score** at the end: score = (actual - baseline) / (target - baseline), clamped to 0-1. Discuss the why, not just the number.

## Output format
\`\`\`
## [Company/Team] OKRs — [Period]
### O1: [Objective] (committed | aspirational)
Aligned to: [company objective]
- KR1: [metric] from [baseline] to [target] — owner — data source
- KR2: ...
Initiatives: ...
Guardrail: ...
\`\`\`
Then: rewritten KR table (before → after, reason), weekly check-in template, scoring guide.

## Common rewrites
| Before (task) | After (outcome) |
|---|---|
| Launch new onboarding flow | Activation within 7 days from 34% to 50% |
| Publish 20 blog posts | Organic signups per month from 300 to 550 |
| Hire 3 engineers | (Not a KR — initiative supporting a delivery KR) |
| Improve NPS | NPS from 31 to 40 on in-app survey (n ≥ 200) |

## Quality checklist
- [ ] Max 4 objectives, max 4 KRs each.
- [ ] Every KR has baseline, target, owner, data source.
- [ ] No KR is a task.
- [ ] Committed vs aspirational labeled.
- [ ] Guardrails where needed.
- [ ] A weekly cadence is defined.

## Pitfalls to avoid
- Listing every project as an OKR.
- Using OKRs for performance reviews directly.
- Setting KRs no one can measure until the quarter ends.
- Writing OKRs and never reviewing them.`,
  },
  {
    slug: "unit-economics-calculator",
    title: "Unit Economics Calculator",
    category: "business-finance",
    tagline: "Know exactly what each customer or order earns you after acquisition, fulfilment and payment costs.",
    description: "Computes and stress-tests unit economics for e-commerce, marketplaces, subscription and service businesses: contribution margin per order or customer, CAC, payback, LTV, break-even volume and the sensitivity of profit to price, conversion and cost changes. Use when the user asks about unit economics, contribution margin, profit per order, CAC payback, break-even, or whether a business model can be profitable.",
    tools: ["Python", "Google Sheets", "Microsoft Excel", "Shopify", "Stripe"],
    tags: ["unit economics", "contribution margin", "cac", "ltv", "break-even", "profitability"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["Unit economics waterfall from price to contribution margin", "CAC payback and LTV with assumptions listed", "Break-even volume and fixed-cost coverage", "Sensitivity table on price, CAC and retention", "Ranked list of the levers with most profit impact"],
    examplePrompts: ["My skincare store: AOV 48, COGS 14, shipping 6, CAC 32, 1.6 orders per customer per year. Am I profitable?", "Calculate unit economics for my meal-kit subscription.", "What's my break-even number of orders per month with 18k fixed costs?"],
    publishedAt: "2026-09-09",
    body: `# Unit Economics Calculator

Answer one question rigorously: does each additional unit (order, customer, subscription, booking) make money once all variable costs and acquisition are counted, and how long until it pays back? Show every step so the user can change any input.

## When to use
- E-commerce, DTC, marketplaces, subscription boxes, SaaS, agencies and service businesses.
- Before scaling paid acquisition.
- When revenue grows but cash does not.

## Inputs to gather
Ask for what matters to the model type:
- **Per order:** average order value (AOV, excl. VAT), discounts, COGS, packaging, fulfilment/pick-pack, shipping cost (net of shipping charged), payment fees (% + fixed), returns rate and cost per return, marketplace commission.
- **Per customer:** orders per customer per year (or monthly retention curve), customer lifetime assumption, CAC (paid spend / new customers; ask if blended or paid only).
- **Subscription:** monthly price, gross margin %, monthly churn.
- **Fixed costs:** monthly overhead (salaries, rent, tools) for break-even.

## Workflow
1. **Build the contribution waterfall per order:**
   - Net revenue = AOV - discounts (exclude VAT/sales tax).
   - Minus COGS, packaging, fulfilment, net shipping, payment fees, expected returns cost (returns rate x (refunded margin + handling)), marketplace fees.
   - = Contribution margin 1 (CM1, before marketing).
2. **Customer-level economics:**
   - Contribution per customer (lifetime) = CM1 per order x expected orders per customer over the horizon (use 12 or 24 months, not infinity).
   - CM2 = lifetime contribution - CAC.
   - Payback period = CAC / contribution per month per customer (or number of orders needed: CAC / CM1 per order).
   - LTV/CAC = lifetime contribution / CAC. Use contribution, never revenue, in LTV.
3. **Subscription variant:** monthly contribution = price x gross margin %; LTV = monthly contribution / monthly churn (cap at 36-60 months and state the cap); payback = CAC / monthly contribution.
4. **Break-even:** break-even units per month = fixed costs / CM1 per unit (after variable marketing if CAC applies to every order, use CM2 per order).
5. **Run the calculator** for reproducibility:
   \`\`\`bash
   python scripts/unit_economics.py --aov 48 --cogs 14 --shipping 6 --fulfilment 2.5 --fee-pct 0.029 --fee-fixed 0.30 --returns-rate 0.05 --return-cost 8 --cac 32 --orders-per-year 1.6 --years 2 --fixed-monthly 18000
   \`\`\`
   It prints the waterfall, payback, LTV/CAC, break-even and a sensitivity grid.
6. **Sensitivity:** vary price/AOV, CAC and repeat rate by +/- 10-20%; rank levers by profit impact. Usually price and retention dominate.
7. **Diagnosis and actions:** e.g. raise AOV with bundles or free-shipping thresholds set just above current AOV, cut CAC via channel mix, improve repeat rate via post-purchase flows, renegotiate shipping. Tie each action to the metric it moves.

## Decision rules
- If CM1 is negative: stop scaling acquisition; fix price or costs first.
- If payback exceeds the cash runway or about 12 months for an e-commerce brand without external funding, flag cash risk.
- If LTV/CAC is computed from revenue, recompute from contribution.
- Use paid CAC for paid-channel decisions and blended CAC for overall health; state which.

## Output format
\`\`\`
## Per-order waterfall
| Line | Amount | % of net revenue |
## Customer economics (horizon: N months)
CM1/order | orders/customer | lifetime contribution | CAC | CM2 | payback | LTV/CAC
## Break-even
## Sensitivity
## Levers ranked
## Assumptions
\`\`\`

## Quality checklist
- [ ] VAT excluded from revenue.
- [ ] Payment fees and returns included.
- [ ] Lifetime horizon stated and finite.
- [ ] CAC type (paid vs blended) stated.
- [ ] Sensitivity shown for at least three levers.

## Pitfalls to avoid
- Using gross margin (revenue - COGS) as if it were contribution.
- Infinite LTV from very low churn assumptions.
- Ignoring discounts and free shipping in promotions.
- Assuming first-order CAC applies to repeat orders that also have retention marketing costs.

These are planning estimates, not financial advice; validate with your accountant and actual cohort data.`,
    files: [
      { path: "scripts/unit_economics.py", content: `"""Per-order and per-customer unit economics with sensitivity analysis.

Example:
    python unit_economics.py --aov 48 --cogs 14 --shipping 6 --fulfilment 2.5 --fee-pct 0.029 \\
        --fee-fixed 0.30 --returns-rate 0.05 --return-cost 8 --cac 32 --orders-per-year 1.6 \\
        --years 2 --fixed-monthly 18000
"""
import argparse
import math


def economics(p):
    net = p["aov"] - p["discount"]
    fees = net * p["fee_pct"] + p["fee_fixed"]
    returns = p["returns_rate"] * p["return_cost"]
    lines = [
        ("Net revenue", net),
        ("COGS", -p["cogs"]),
        ("Packaging", -p["packaging"]),
        ("Fulfilment", -p["fulfilment"]),
        ("Net shipping", -p["shipping"]),
        ("Payment fees", -fees),
        ("Expected returns cost", -returns),
        ("Marketplace commission", -net * p["commission_pct"]),
    ]
    cm1 = sum(v for _, v in lines)
    orders = p["orders_per_year"] * p["years"]
    lifetime = cm1 * orders
    cm2 = lifetime - p["cac"]
    payback_orders = p["cac"] / cm1 if cm1 > 0 else math.inf
    ltv_cac = lifetime / p["cac"] if p["cac"] > 0 else math.inf
    per_order_cm2 = cm1 - p["cac"] / orders if orders > 0 else cm1
    breakeven = p["fixed_monthly"] / per_order_cm2 if per_order_cm2 > 0 else math.inf
    return {"lines": lines, "cm1": cm1, "net": net, "orders": orders, "lifetime": lifetime,
            "cm2": cm2, "payback_orders": payback_orders, "ltv_cac": ltv_cac,
            "breakeven_orders_month": breakeven}


def main():
    ap = argparse.ArgumentParser()
    for name, default in [("aov", None), ("cogs", None), ("discount", 0.0), ("packaging", 0.0),
                          ("fulfilment", 0.0), ("shipping", 0.0), ("fee-pct", 0.0), ("fee-fixed", 0.0),
                          ("returns-rate", 0.0), ("return-cost", 0.0), ("commission-pct", 0.0),
                          ("cac", 0.0), ("orders-per-year", 1.0), ("years", 2.0), ("fixed-monthly", 0.0)]:
        ap.add_argument(f"--{name}", type=float, default=default, required=default is None)
    p = {k.replace("-", "_"): v for k, v in vars(ap.parse_args()).items()}
    r = economics(p)

    print("Per-order waterfall")
    for label, v in r["lines"]:
        pct = v / r["net"] if r["net"] else 0
        print(f"  {label:26}{v:>10.2f}{pct:>9.1%}")
    print(f"  {'Contribution margin (CM1)':26}{r['cm1']:>10.2f}{r['cm1'] / r['net']:>9.1%}")
    print(f"\\nCustomer economics over {p['years']:g} years ({r['orders']:.2f} orders)")
    print(f"  Lifetime contribution: {r['lifetime']:.2f}")
    print(f"  CAC: {p['cac']:.2f}  ->  CM2 per customer: {r['cm2']:.2f}")
    print(f"  Payback: {r['payback_orders']:.2f} orders  |  LTV/CAC: {r['ltv_cac']:.2f}")
    print(f"  Break-even: {r['breakeven_orders_month']:.0f} orders/month to cover fixed costs")

    print("\\nSensitivity: CM2 per customer when one input changes")
    print(f"  {'input':18}{'-20%':>10}{'-10%':>10}{'+10%':>10}{'+20%':>10}")
    for key in ("aov", "cogs", "shipping", "cac", "orders_per_year"):
        row = []
        for d in (-0.2, -0.1, 0.1, 0.2):
            q = dict(p)
            q[key] = p[key] * (1 + d)
            row.append(economics(q)["cm2"])
        print(f"  {key:18}" + "".join(f"{x:>10.2f}" for x in row))


if __name__ == "__main__":
    main()
` },
    ],
  },
];

export default skills;
