import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "excel-formula-expert",
    trending: true,
    title: "Excel Formula Expert",
    category: "productivity",
    tagline: "Get the right Excel or Google Sheets formula first time — modern dynamic arrays, explained and error-proofed.",
    description: "Writes, explains, debugs and optimizes spreadsheet formulas for Microsoft Excel (Microsoft 365, 2021, 2019) and Google Sheets: XLOOKUP, INDEX/MATCH, FILTER, UNIQUE, SORTBY, LET, LAMBDA, SUMIFS, dynamic arrays, text and date functions, plus version-compatible fallbacks. Use when the user asks for a formula, why a formula returns an error, how to look up or summarize data, or how to replace slow nested formulas in Excel or Sheets.",
    tools: ["Microsoft Excel", "Google Sheets", "LibreOffice Calc"],
    tags: ["excel", "google sheets", "formulas", "xlookup", "dynamic arrays", "spreadsheets"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Working formula adapted to the user's exact ranges", "Step-by-step explanation of how it works", "Fallback version for older Excel or Google Sheets", "Error diagnosis with the fix", "Formula verified against sample rows with the bundled LibreOffice checker"],
    examplePrompts: ["I need a formula to pull the price from sheet Products where SKU matches A2, and show 'Not found' otherwise.", "Why does my SUMIFS return 0?", "Sum sales by region and month into a summary table that updates automatically."],
    publishedAt: "2026-01-08",
    featured: true,
    body: `# Excel Formula Expert

Give the user a formula that works on their actual data on the first paste, explain it in plain language, and offer a fallback when their version lacks a function. Correctness beats cleverness.

## When to use
- "Give me a formula that...", lookups, conditional sums and counts, deduplication, text extraction, date math, ranking, summary tables.
- Debugging #N/A, #VALUE!, #REF!, #SPILL!, #NAME?, #DIV/0!, #CALC!, or wrong results.
- Replacing slow or nested formulas (nested IFs, volatile OFFSET/INDIRECT, whole-column array formulas).

## Inputs to gather
If missing, ask concisely (or state assumptions explicitly in the answer):
1. App and version: Excel for Microsoft 365, Excel 2021/2019/2016, Excel for Mac, Excel on the web, or Google Sheets. Dynamic arrays (FILTER, UNIQUE, SORT, SEQUENCE, XLOOKUP) need Microsoft 365 or Excel 2021+; LET in 365/2021+; LAMBDA, TEXTSPLIT, VSTACK, TAKE, CHOOSECOLS in Microsoft 365; GROUPBY/PIVOTBY and REGEX functions only in recent Microsoft 365 builds.
2. Sheet and column layout: sheet names, header row, which columns hold what, first data row, whether data is an Excel Table (structured references).
3. Locale separator: comma or semicolon argument separators (many European locales use semicolons). Provide the formula in the user's separator.
4. Expected output: one value, a spilled list, or a filled column.

## Workflow
1. **Restate the task** in one line with the exact ranges: "Return Products!C (price) where Products!A (SKU) equals A2."
2. **Choose the simplest modern function** that solves it:
   - Lookup: XLOOKUP (exact match by default, built-in not-found argument). Fallback: INDEX/MATCH with 0 match type. Avoid VLOOKUP for new work (breaks when columns are inserted, needs exact-match argument FALSE).
   - Multiple criteria lookup: XLOOKUP(1, (A:A=x)*(B:B=y), C:C) in 365, or FILTER; fallback INDEX/MATCH with an array or a helper key column.
   - Conditional aggregation: SUMIFS/COUNTIFS/AVERAGEIFS/MAXIFS/MINIFS. Use bounded ranges or Table columns.
   - Lists: FILTER, UNIQUE, SORT/SORTBY, TAKE/DROP.
   - Summary tables: GROUPBY/PIVOTBY if available, else UNIQUE plus SUMIFS, else a PivotTable.
   - Readability: LET to name intermediate values; LAMBDA (named in Name Manager) for repeated logic.
   - Google Sheets equivalents: XLOOKUP, FILTER, UNIQUE, SORT, LET, LAMBDA, BYROW, MAP exist; QUERY is powerful for SQL-like summaries; ARRAYFORMULA to fill columns.
3. **Write the formula** with absolute references ($) where it will be copied, and wrap user-facing lookups with a not-found message rather than IFERROR on everything (IFERROR hides real errors).
4. **Explain it** argument by argument in 3-6 short bullets.
5. **Test mentally against edge cases:** blanks, text-formatted numbers, trailing spaces, duplicates, dates stored as text, case sensitivity (lookups are case-insensitive; use EXACT for case-sensitive matching).
6. **Give the fallback** for older Excel or the other app when relevant.
7. **Performance notes** when ranges are large: avoid full-column references inside array operations, avoid volatile functions (OFFSET, INDIRECT, TODAY, NOW, RAND recalc constantly), prefer Tables and helper columns over giant single formulas.

## Error diagnosis guide
- **#N/A:** value not found. Check trailing spaces (TRIM), numbers stored as text (VALUE or --), wrong match mode, lookup in the wrong column.
- **#VALUE!:** wrong data type, text in math, mismatched array sizes in SUMPRODUCT or boolean multiplication.
- **#REF!:** deleted rows/columns or INDEX beyond range.
- **#SPILL!:** something blocks the spill range, or the formula is inside a Table (dynamic arrays cannot spill in Tables).
- **#NAME?:** misspelled function, function not available in this version, or missing quotes around text.
- **#CALC!:** FILTER found nothing and no if_empty argument was given; or empty arrays.
- **Wrong totals in SUMIFS:** criteria ranges and sum range different sizes, criteria with operators not in quotes (">="&E1), dates as text.

See \`references/formula-cookbook.md\` for tested patterns.

## Verify before answering (when you can run code)
Recreate a few rows of the user's data as CSV, including the awkward cases (a missing key, a value with trailing spaces, a date at the month boundary), and recalculate the formula in LibreOffice:
\`\`\`bash
python scripts/check_formula.py --data Sales=sales.csv --set A2=North \\
  --formula 'B2:B5=SUMIFS(Sales!$C$2:$C$100,Sales!$A$2:$A$100,A2,Sales!$B$2:$B$100,">="&DATE(2026,3,1))'
\`\`\`
A target like B2:B5 fills the formula down exactly as Excel would, so a missing $ shows up as a shifted range in the printed formulas. Errors come back with a diagnosis hint. LibreOffice older than 24.8 returns #NAME? for XLOOKUP, FILTER, UNIQUE, SORT and LET: test the INDEX/MATCH or SUMIFS fallback there and say the 365 version was not machine-checked.

## Output format
\`\`\`
**Formula** (Excel 365, comma separators) — put in [cell]:
=...
**How it works**
- ...
**If you have older Excel / Google Sheets**
=...
**Watch out for**
- ...
\`\`\`

## Quality checklist
- [ ] Ranges match the user's sheet exactly (sheet names quoted if they contain spaces: 'Sales 2026'!A2:A500).
- [ ] Function availability matches the user's version.
- [ ] Separator matches locale.
- [ ] Absolute/relative references correct for copying.
- [ ] Not-found and empty cases handled deliberately.

## Example
Input: "Sum sales by region and month into a summary table that updates automatically. Data is in a Table called Sales with Date, Region, Amount. Excel 365 in English, but my list separator is a semicolon."

Expected output:
**Formula** (Excel 365, semicolon separators) — put in H2, it spills:
=LET(r; UNIQUE(Sales[Region]); m; TRANSPOSE(SORT(UNIQUE(EOMONTH(Sales[Date]; -1) + 1))); VSTACK(HSTACK("Region"; m); HSTACK(r; SUMIFS(Sales[Amount]; Sales[Region]; r; Sales[Date]; ">="&m; Sales[Date]; "<"&EDATE(m; 1)))))
**How it works**
- r = list of regions; m = first day of each month present, sorted and laid out across columns.
- SUMIFS receives r down and m across, so it returns the whole grid in one formula.
- VSTACK/HSTACK add the header row and the region column.
**If you have Excel 2019 or Google Sheets**
Regions in H3 down (=UNIQUE in Sheets, or a PivotTable in 2019), months in I2 across, then in I3: =SUMIFS(Sales[Amount]; Sales[Region]; $H3; Sales[Date]; ">="&I$2; Sales[Date]; "<"&EDATE(I$2; 1)) and fill right and down. (If the Excel interface itself is in another language, typed function names must be the localised ones, e.g. SOMME.SI.ENS for SUMIFS in French; Excel translates existing formulas automatically when a file is opened.)
**Watch out for**
- Format the month header cells as "mmm yyyy"; they hold real dates.
- If GROUPBY/PIVOTBY exist in the user's build, =PIVOTBY(Sales[Region]; TEXT(Sales[Date]; "yyyy-mm"); Sales[Amount]; SUM) is shorter.

Technique: when a SUMIFS returns 0 and every criterion looks right, test the date column with =ISNUMBER(cell). Dates imported as text are the most frequent silent cause, and no error is shown.

## Pitfalls to avoid
- Blanket IFERROR that hides wrong references.
- VLOOKUP approximate match by accident (omitted 4th argument).
- Recommending VBA or scripts when a formula or PivotTable suffices.
- Inventing functions. If unsure a function exists in the user's version, give the compatible fallback.`,
    files: [
      { path: "scripts/check_formula.py", content: `"""Test spreadsheet formulas against sample data by recalculating them in LibreOffice (headless).

Builds a workbook from CSV files (one sheet per CSV, header in row 1), writes your formulas into
a sheet named "Check", recalculates with LibreOffice and prints every result, with a hint for errors.

Usage:
    python check_formula.py --data Products=products.csv \\\\
        --set A2=SKU-002 --set A3=SKU-999 \\\\
        --formula 'B2:B3=IFERROR(INDEX(Products!$C$2:$C$500,MATCH(A2,Products!$A$2:$A$500,0)),"Not found")'
A target like B2:B3 writes the formula in B2 and copies it down to B3, adjusting relative references
exactly as Excel's fill-down would (a missing $ shows up immediately). Values that look like numbers
become numbers and YYYY-MM-DD values become real dates; quote nothing else.
Requires LibreOffice (soffice on PATH) and openpyxl. XLOOKUP, FILTER, UNIQUE, SORT and LET need
LibreOffice 24.8 or later; older versions return #NAME? for them (the formula may still be fine in Excel).
Dynamic-array results are checked in their top-left cell only. Use comma argument separators here.
"""
import argparse
import csv
import datetime
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.formula.translate import Translator

# Functions that Excel stores with a prefix in .xlsx files
PREFIX = {
    "XLOOKUP": "_xlfn.XLOOKUP", "XMATCH": "_xlfn.XMATCH", "UNIQUE": "_xlfn.UNIQUE", "SEQUENCE": "_xlfn.SEQUENCE",
    "SORTBY": "_xlfn.SORTBY", "SORT": "_xlfn._xlws.SORT", "FILTER": "_xlfn._xlws.FILTER", "LET": "_xlfn.LET",
    "TEXTSPLIT": "_xlfn.TEXTSPLIT", "TEXTBEFORE": "_xlfn.TEXTBEFORE", "TEXTAFTER": "_xlfn.TEXTAFTER",
    "VSTACK": "_xlfn.VSTACK", "HSTACK": "_xlfn.HSTACK", "TAKE": "_xlfn.TAKE", "DROP": "_xlfn.DROP",
    "CHOOSECOLS": "_xlfn.CHOOSECOLS", "IFS": "_xlfn.IFS", "SWITCH": "_xlfn.SWITCH", "MAXIFS": "_xlfn.MAXIFS",
    "MINIFS": "_xlfn.MINIFS", "CONCAT": "_xlfn.CONCAT", "TEXTJOIN": "_xlfn.TEXTJOIN",
}
HINTS = {
    "#N/A": "value not found: check TRIM (spaces), numbers stored as text, match type, lookup column",
    "#VALUE!": "wrong data type or mismatched array sizes",
    "#REF!": "reference outside the data or to a deleted range",
    "#NAME?": "unknown function: misspelled, missing quotes around text, or not supported by this LibreOffice version",
    "#DIV/0!": "division by zero or empty range",
    "Err:": "LibreOffice error code: usually a syntax problem (separators, parentheses)",
}


def add_prefixes(formula):
    def sub(m):
        name = m.group(1).upper()
        return PREFIX.get(name, m.group(1)) + "("
    return re.sub(r"(?<![\\w.])([A-Za-z][A-Za-z0-9.]*)\\(", sub, formula)


def coerce(v):
    if v is None or v == "":
        return None
    if re.fullmatch(r"\\d{4}-\\d{2}-\\d{2}", v):
        return datetime.datetime.strptime(v, "%Y-%m-%d")
    for cast in (int, float):
        try:
            return cast(v)
        except ValueError:
            pass
    return v


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", action="append", default=[], help="SheetName=file.csv (repeatable)")
    ap.add_argument("--set", action="append", default=[], help="Check!cell=value for inputs, e.g. A2=SKU-002")
    ap.add_argument("--formula", action="append", required=True,
                    help="cell=formula or B2:B10=formula to fill down, e.g. 'B2=SUM(A1:A3)'")
    ap.add_argument("--keep", help="save the recalculated workbook to this path")
    a = ap.parse_args()
    soffice = shutil.which("soffice") or shutil.which("libreoffice")
    if not soffice:
        raise SystemExit("LibreOffice not found (soffice). Install it or test the formula in Excel/Sheets.")

    wb = Workbook()
    check = wb.active
    check.title = "Check"
    for spec in a.data:
        name, _, path = spec.partition("=")
        ws = wb.create_sheet(name)
        with open(path, newline="", encoding="utf-8-sig") as fh:
            for row in csv.reader(fh):
                ws.append([coerce(v) for v in row])
    for spec in a.set:
        cell, _, value = spec.partition("=")
        check[cell] = coerce(value)

    written = []
    for spec in a.formula:
        target_spec, _, formula = spec.partition("=")
        formula = "=" + formula.lstrip("=")
        m = re.fullmatch(r"([A-Z]+)(\\d+)(?::([A-Z]+)(\\d+))?", target_spec.strip().upper())
        if not m:
            raise SystemExit(f"Bad target {target_spec!r}: use B2 or B2:B10")
        col, row = m.group(1), int(m.group(2))
        cell = f"{col}{row}"
        last = int(m.group(4)) if m.group(4) else row
        for r in range(row, last + 1):
            target = f"{col}{r}"
            f = formula if r == row else Translator(formula, origin=cell).translate_formula(target)
            check[target] = add_prefixes(f)
            written.append((target, f))

    tmp = Path(tempfile.mkdtemp())
    src = tmp / "check.xlsx"
    wb.save(src)
    out = tmp / "out"
    subprocess.run([soffice, "--headless", "--calc", "--convert-to", "xlsx:Calc MS Excel 2007 XML",
                    "--outdir", str(out), str(src)], check=True, capture_output=True, timeout=180)
    res = load_workbook(out / "check.xlsx", data_only=True)["Check"]
    errors = 0
    print(f"{'cell':6} {'result':>22}  formula")
    for target, f in written:
        v = res[target].value
        print(f"{target:6} {str(v):>22}  {f}")
        if isinstance(v, str):
            for code, hint in HINTS.items():
                if v.startswith(code):
                    errors += 1
                    print(f"       -> {hint}")
    if a.keep:
        shutil.copy(out / "check.xlsx", a.keep)
        print(f"Saved {a.keep}")
    shutil.rmtree(tmp, ignore_errors=True)
    print(f"\\n{len(written)} cell(s) checked, {errors} error(s).")


if __name__ == "__main__":
    main()
` },
      { path: "references/formula-cookbook.md", content: `# Formula Cookbook (Excel 365 syntax; fallbacks noted)

## Lookup with not-found message
=XLOOKUP(A2, Products!$A$2:$A$500, Products!$C$2:$C$500, "Not found")
Fallback: =IFERROR(INDEX(Products!$C$2:$C$500, MATCH(A2, Products!$A$2:$A$500, 0)), "Not found")

## Two-criteria lookup
=XLOOKUP(1, (Data!$A$2:$A$999=F2)*(Data!$B$2:$B$999=G2), Data!$C$2:$C$999, "Not found")
Fallback: helper column key =A2&"|"&B2, then INDEX/MATCH on F2&"|"&G2

## Last matching value
=XLOOKUP(F2, A2:A999, C2:C999, , 0, -1)

## Sum by criteria with date window
=SUMIFS(Sales[Amount], Sales[Region], H2, Sales[Date], ">="&$K$1, Sales[Date], "<"&EDATE($K$1,1))

## Filtered list, sorted, with empty message
=SORT(FILTER(Tasks[[Task]:[Due]], (Tasks[Owner]=B1)*(Tasks[Status]<>"Done"), "Nothing open"), 2, 1)

## Unique values with counts
=LET(u, UNIQUE(A2:A999), HSTACK(u, COUNTIF(A2:A999, u)))
(A2:A999 should contain no blanks, or wrap: UNIQUE(FILTER(A2:A999, A2:A999<>"")))

## Summary table (newer Microsoft 365)
=GROUPBY(Sales[Region], Sales[Amount], SUM)
Fallback: =LET(r, UNIQUE(Sales[Region]), HSTACK(r, SUMIFS(Sales[Amount], Sales[Region], r)))

## Split text into columns
=TEXTSPLIT(A2, ",")       (Sheets: =SPLIT(A2, ","))

## Extract domain from email
=TEXTAFTER(A2, "@")       Fallback: =MID(A2, FIND("@", A2)+1, 255)

## Working days between dates excluding holidays
=NETWORKDAYS(B2, C2, Holidays[Date])

## Rank without ties breaking
=RANK.EQ(B2, $B$2:$B$100, 0) + COUNTIF($B$2:B2, B2) - 1

## Reusable LAMBDA (define name "MARGIN" in Name Manager)
=LAMBDA(price, cost, IF(price=0, 0, (price-cost)/price))
Use: =MARGIN(B2, C2)

## Google Sheets QUERY summary
=QUERY(Sales!A1:D, "select B, sum(D) where A is not null group by B order by sum(D) desc", 1)
` },
    ],
  },
  {
    slug: "google-sheets-apps-script-automation",
    title: "Google Sheets Apps Script Automation",
    category: "productivity",
    tagline: "Automate Google Sheets with real Apps Script: scheduled emails, imports, timestamps and custom menus.",
    description: "Designs and writes Google Apps Script automations for Google Sheets and Workspace: custom menus, edit-triggered timestamps and validations, scheduled email digests, CSV and API imports with UrlFetchApp, Gmail and Calendar integrations, and safe trigger installation. Includes a tested, configurable script. Use when the user asks to automate a Google Sheet, write Apps Script, send emails from Sheets, schedule a report, or connect Sheets to an API.",
    tools: ["Google Apps Script", "Google Sheets", "Gmail", "Google Calendar", "clasp"],
    tags: ["google sheets", "apps script", "automation", "javascript", "workflows"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["Working Apps Script code adapted to the user's sheet", "Custom menu and trigger installation function", "Daily overdue-task email digest", "CSV/API import routine with error handling", "Setup guide including authorization and quotas"],
    examplePrompts: ["Email each owner their overdue tasks from my Google Sheet every morning at 8.", "Add a timestamp in column F when the status in column E changes.", "Import a CSV from a URL into a sheet every hour with Apps Script."],
    publishedAt: "2026-02-14",
    featured: true,
    body: `# Google Sheets Apps Script Automation

Write Apps Script that a non-developer can paste into Extensions > Apps Script, run once to authorize, and trust. Prefer clear, configurable code over clever code, and always handle the empty, missing and quota cases.

## When to use
- Automating repetitive Google Sheets work: notifications, imports, cleanup, reports.
- Connecting Sheets to Gmail, Calendar, Drive, Forms or external APIs.
- Replacing manual copy-paste between sheets.

If a formula (QUERY, IMPORTRANGE, FILTER) or a built-in feature (notification rules, conditional formatting, data validation) solves it, say so before writing code.

## Inputs to gather
1. Sheet structure: sheet (tab) names, header row, column meanings, sample rows.
2. Trigger: on edit, on form submit, time-based (when, timezone), or manual menu.
3. Outputs: emails (to whom, format), new rows, updated cells, files.
4. Volume: rows and frequency (quotas matter for email and URL fetches).
5. Account type: consumer Gmail or Google Workspace (quotas differ; check current Apps Script quota documentation).

## Workflow
1. **Pick the trigger type:**
   - Simple triggers (onOpen, onEdit) run automatically but cannot call services that require authorization (e.g. sending email). Use them for menus, timestamps, light validation.
   - Installable triggers (created via ScriptApp or the Triggers panel) run with the installer's authorization: time-driven, on form submit, installable on edit. Use for emails, API calls.
2. **Structure the code:** a CONFIG object at the top (sheet names, column numbers, recipients), small functions, an \`installTriggers\` function that removes duplicates before creating new triggers, and an \`onOpen\` menu for manual runs.
3. **Read and write in batches:** \`getValues()\` once, process arrays in memory, \`setValues()\` once. Never call getValue/setValue in a loop over many rows (slow, hits limits).
4. **Concurrency:** wrap writes that may overlap (form submits, frequent triggers) in \`LockService.getScriptLock()\`.
5. **Secrets:** store API keys in Script Properties (\`PropertiesService.getScriptProperties()\`), never in the sheet or code.
6. **Errors:** wrap external calls with try/catch, use \`muteHttpExceptions: true\` and check response codes, log with \`console.log\` (visible in Executions), and optionally email the owner on failure.
7. **Dates and timezones:** set the script timezone in Project Settings to match the sheet; compare dates at day granularity; format with \`Utilities.formatDate(date, tz, 'yyyy-MM-dd')\`.
8. **Deliver** the bundled \`scripts/Code.gs\` adapted to the user's columns, plus setup steps: paste, save, select \`installTriggers\`, Run, authorize, test with a manual menu item.
9. **For version control** suggest clasp (\`npm i -g @google/clasp\`, \`clasp clone <scriptId>\`, \`clasp push\`).

## The bundled script
\`scripts/Code.gs\` provides, for a sheet named "Tasks" with headers Task | Owner email | Due date | Status | Last updated:
- \`onOpen\`: adds an "Automation" menu.
- \`onEdit\`: writes a timestamp in "Last updated" when Status changes.
- \`sendOverdueDigest\`: emails each owner one digest of their overdue, not-done tasks (HTML table).
- \`importCsvFromUrl\`: fetches a CSV URL stored in Script Properties (key CSV_URL) and replaces the "Import" sheet contents.
- \`installTriggers\`: creates a daily 8 am digest trigger and an hourly import trigger, removing older duplicates.

## Output format
1. Short plan (trigger type, what runs when).
2. Full code with CONFIG adapted.
3. Setup steps (numbered, including authorization screen guidance: "Advanced > Go to project (unsafe)" appears for unverified personal scripts).
4. Test plan: which function to run manually and what to expect.
5. Limits and maintenance notes.

## Quality checklist
- [ ] No getValue/setValue inside loops over rows.
- [ ] Simple vs installable trigger choice correct for the services used.
- [ ] installTriggers is idempotent.
- [ ] Secrets in Script Properties.
- [ ] Empty sheet and missing columns handled.
- [ ] Email volume within quota for the account type.

## Example
Input: "Email each owner their overdue tasks from my Google Sheet every morning at 8. Columns: A Task, B Assignee (email), C Deadline, D Status. Statuses we use: To do, Doing, Done, Won't do. We're in Paris."

Expected start of output:
1. Plan: time-driven installable trigger, daily at 8 (hour in the script's time zone); simple onOpen menu for a manual test run; no onEdit needed.
2. CONFIG adapted:
\`\`\`javascript
const CONFIG = {
  tasksSheet: 'Tasks',
  importSheet: 'Import',
  col: { task: 1, owner: 2, due: 3, status: 4, updated: 5 },
  doneStatuses: ['done', "won't do"],   // compared in lower case
  digestHour: 8,
};
\`\`\`
3. Setup: Project Settings > Time zone = Europe/Paris (the trigger hour uses it); Extensions > Apps Script > paste > Save > select installTriggers > Run > authorize. Then Automation > Send overdue digest now, and check the Executions log.
4. Test plan: add one row with yesterday's deadline and your own email; expect one email with one row; mark it Done and rerun; expect no email.

Technique: time-driven triggers fire at a random minute within the chosen hour, not at 8:00 exactly. Tell the user, and if exact timing matters, schedule the digest for the previous hour and accept the window. The bundled Code.gs was exercised with mocked SpreadsheetApp, MailApp, Utilities and ScriptApp objects: digest grouping, HTML escaping, done-status filtering, onEdit timestamps and idempotent trigger installation.

## Pitfalls to avoid
- Sending email from a simple onEdit (fails silently for authorization reasons).
- Hard-coding row counts; use \`getLastRow()\`.
- Creating a new trigger on every run (trigger pile-up).
- Comparing Date objects with == (compare getTime() or formatted strings).`,
    files: [
      { path: "scripts/Code.gs", content: `/**
 * Google Sheets automation: timestamps, overdue digest emails, CSV import, triggers.
 * Sheet "Tasks" headers (row 1): Task | Owner email | Due date | Status | Last updated
 */
const CONFIG = {
  tasksSheet: 'Tasks',
  importSheet: 'Import',
  col: { task: 1, owner: 2, due: 3, status: 4, updated: 5 },
  doneStatuses: ['done', 'cancelled'],
  digestHour: 8,
};

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Automation')
    .addItem('Send overdue digest now', 'sendOverdueDigest')
    .addItem('Import CSV now', 'importCsvFromUrl')
    .addSeparator()
    .addItem('Install triggers', 'installTriggers')
    .addToUi();
}

function onEdit(e) {
  if (!e || !e.range) return;
  const sheet = e.range.getSheet();
  if (sheet.getName() !== CONFIG.tasksSheet) return;
  if (e.range.getRow() < 2) return;
  const firstCol = e.range.getColumn();
  const lastCol = firstCol + e.range.getNumColumns() - 1;
  if (CONFIG.col.status < firstCol || CONFIG.col.status > lastCol) return;
  const rows = e.range.getNumRows();
  const stamps = [];
  for (let i = 0; i < rows; i++) stamps.push([new Date()]);
  sheet.getRange(e.range.getRow(), CONFIG.col.updated, rows, 1).setValues(stamps);
}

function sendOverdueDigest() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.tasksSheet);
  if (!sheet || sheet.getLastRow() < 2) return;
  const tz = ss.getSpreadsheetTimeZone();
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  const byOwner = {};
  values.forEach(function (row) {
    const task = row[CONFIG.col.task - 1];
    const owner = String(row[CONFIG.col.owner - 1]).trim();
    const due = row[CONFIG.col.due - 1];
    const status = String(row[CONFIG.col.status - 1]).trim().toLowerCase();
    if (!task || !owner || !(due instanceof Date)) return;
    if (CONFIG.doneStatuses.indexOf(status) !== -1) return;
    const dueStr = Utilities.formatDate(due, tz, 'yyyy-MM-dd');
    if (dueStr >= today) return;
    (byOwner[owner] = byOwner[owner] || []).push({ task: task, due: dueStr, status: status || 'open' });
  });

  const owners = Object.keys(byOwner);
  const remaining = MailApp.getRemainingDailyQuota();
  if (owners.length > remaining) {
    throw new Error('Not enough email quota: need ' + owners.length + ', have ' + remaining);
  }
  owners.forEach(function (owner) {
    const items = byOwner[owner].sort(function (a, b) { return a.due < b.due ? -1 : 1; });
    const rowsHtml = items.map(function (t) {
      return '<tr><td>' + escapeHtml_(t.task) + '</td><td>' + t.due + '</td><td>' + escapeHtml_(t.status) + '</td></tr>';
    }).join('');
    MailApp.sendEmail({
      to: owner,
      subject: 'You have ' + items.length + ' overdue task(s)',
      htmlBody: '<p>Overdue tasks from <a href="' + ss.getUrl() + '">' + escapeHtml_(ss.getName()) + '</a>:</p>' +
        '<table border="1" cellpadding="6" style="border-collapse:collapse"><tr><th>Task</th><th>Due</th><th>Status</th></tr>' +
        rowsHtml + '</table>',
    });
  });
  console.log('Digest sent to ' + owners.length + ' owner(s)');
}

function importCsvFromUrl() {
  const url = PropertiesService.getScriptProperties().getProperty('CSV_URL');
  if (!url) throw new Error('Set Script Property CSV_URL first (Project Settings > Script properties).');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true, followRedirects: true });
    const code = res.getResponseCode();
    if (code !== 200) throw new Error('CSV fetch failed with HTTP ' + code);
    const data = Utilities.parseCsv(res.getContentText());
    if (!data.length) return;
    const width = Math.max.apply(null, data.map(function (r) { return r.length; }));
    const rows = data.map(function (r) { while (r.length < width) r.push(''); return r; });
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(CONFIG.importSheet) || ss.insertSheet(CONFIG.importSheet);
    sheet.clearContents();
    sheet.getRange(1, 1, rows.length, width).setValues(rows);
    console.log('Imported ' + rows.length + ' rows');
  } finally {
    lock.releaseLock();
  }
}

function installTriggers() {
  const managed = ['sendOverdueDigest', 'importCsvFromUrl'];
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (managed.indexOf(t.getHandlerFunction()) !== -1) ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('sendOverdueDigest').timeBased().everyDays(1).atHour(CONFIG.digestHour).create();
  ScriptApp.newTrigger('importCsvFromUrl').timeBased().everyHours(1).create();
  console.log('Triggers installed');
}

function escapeHtml_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
` },
    ],
  },
  {
    slug: "notion-workspace-architect",
    title: "Notion Workspace Architect",
    category: "productivity",
    tagline: "Design a Notion workspace your team will actually use: linked databases, clean views, zero clutter.",
    description: "Designs Notion workspaces for individuals, teams and companies: information architecture (teamspaces, wikis, hubs), relational database schemas (projects, tasks, docs, meetings, CRM, content calendar), properties, relations, rollups, formulas, views, templates and governance rules, plus a migration plan. Use when the user asks to set up or reorganize Notion, design a Notion database, build a Notion second brain, team wiki, CRM or project tracker.",
    tools: ["Notion", "Notion API", "Zapier", "Make"],
    tags: ["notion", "workspace design", "databases", "knowledge management", "project management"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["Workspace sitemap with teamspaces and top-level pages", "Database schemas with property types, relations and rollups", "View definitions per role (filters, sorts, layouts)", "Page templates for recurring documents", "Governance rules and migration checklist"],
    examplePrompts: ["Design a Notion workspace for my 15-person agency: clients, projects, tasks, wiki.", "Our Notion is a mess — propose a new structure and migration plan.", "Build me a Notion content calendar linked to campaigns and channels."],
    publishedAt: "2026-03-17",
    body: `# Notion Workspace Architect

Good Notion setups have few databases, strong relations, and views tailored to each person's job. Bad ones have hundreds of loose pages and duplicate task lists. Design the minimal structure that supports the user's real workflows, then specify it precisely enough to build in an afternoon.

## When to use
- New Notion workspace for a person, team or company.
- Restructuring a cluttered workspace.
- Designing a specific system: project tracker, CRM, content calendar, OKRs, meeting notes, wiki, hiring pipeline.

## Inputs to gather
1. Who uses it (roles, number of people) and what they do daily.
2. The 3-5 workflows it must support (e.g. client project delivery, content production, sales pipeline).
3. Current tools and pain points (duplicate lists, nobody finds docs, stale wiki).
4. Notion plan (Free, Plus, Business, Enterprise) as features differ (e.g. permissions granularity, automations); verify current plan features.
5. Integrations needed (Slack, Google Calendar, GitHub, forms).

## Design principles
- **One database per entity type, not per team or project.** One Tasks database for everyone, filtered per project/person, beats ten task lists.
- **Relations over duplication.** Projects relate to Tasks, Clients, Docs, Meetings. Rollups surface progress.
- **Views do the personalization.** "My tasks this week" is a filtered view, not a separate database.
- **Pages for narrative, databases for repeated items with shared properties.**
- **Shallow hierarchy:** max three levels from the sidebar.
- **Templates enforce consistency** for recurring docs (meeting notes, project briefs, SOPs).

## Workflow
1. **Map entities** from the workflows: typical core set is Projects, Tasks, Docs (wiki/SOPs), Meetings, People/Clients (CRM), plus domain-specific ones (Content, Campaigns, Candidates). Keep to 4-7 databases.
2. **Define schemas** using \`templates/notion-schema.md\`: for each database list properties with type (Title, Select, Multi-select, Status, Date, Person, Relation, Rollup, Formula, Checkbox, Number, URL, Files, Created time, Last edited time), purpose, and allowed options. Use Status for workflow stages (To do / In progress / Done groups). Limit Select options to a curated list.
3. **Relations and rollups:** e.g. Projects ↔ Tasks (two-way relation); Project rollup "% done" = rollup of Tasks with "percent per group" on Status or a formula over completed counts; Clients ↔ Projects with rollup of active project count.
4. **Formulas:** keep them readable. Example (Notion formulas 2.0 syntax): \`if(prop("Due") < now() and prop("Status") != "Done", "Overdue", "")\`. Test in a sample row.
5. **Views per role:** for each database, define views (Table, Board, Calendar, Timeline, List, Gallery) with filter, sort, group and visible properties. Example: Tasks — "My open tasks" (filter Assignee = Me, Status not Done, sort Due ascending), "Team board" (board by Status, group by Project).
6. **Sitemap:** teamspaces (e.g. Company, Delivery, Sales), top-level hubs (Home dashboard with linked views, Wiki, Projects). Each hub page embeds linked database views, not copies.
7. **Templates:** database templates for Project brief, Meeting note (auto-relates to project), SOP, Client onboarding. Use template buttons or database templates with pre-filled properties; recurring templates for weekly meetings where available.
8. **Governance:** naming conventions ("YYYY-MM-DD — Meeting — Client"), owners per database, archive policy (Status = Archived, hidden by default filter rather than deletion), who can create new databases (ideally few people), quarterly cleanup.
9. **Migration plan:** inventory existing pages, map each to the new structure (move, merge into database, archive), import CSVs into databases, fix links, redirect people with a "Start here" page, and set a cut-over date.
10. **Automation (optional):** Notion's built-in database automations and buttons, or Zapier/Make/API for cross-tool flows; specify trigger, action and owner.

## Output format
\`\`\`
## Sitemap (indented tree)
## Databases
### [Name] — purpose
| Property | Type | Options / formula | Purpose |
Relations: ...
Views: | View | Layout | Filter | Sort | Group |
Templates: ...
## Home dashboard layout
## Governance rules
## Migration checklist with dates
\`\`\`

## Quality checklist
- [ ] No entity has two databases.
- [ ] Every relation is justified by a workflow question it answers.
- [ ] Each role has at least one daily view.
- [ ] Status options form a clear workflow.
- [ ] Archive policy defined.

## Example
Input: "Design a Notion workspace for my 15-person agency: clients, projects, tasks, wiki. Today we have a task list per client and nobody finds anything."

Expected start of output:
\`\`\`
Home (dashboard: My tasks, Active projects, This week's meetings)
├── Clients (database)
├── Projects (database)
├── Tasks (database — one for the whole agency)
├── Meetings (database)
└── Wiki (page) → SOPs (database), Brand assets, Onboarding
\`\`\`
Projects database excerpt:
| Property | Type | Options / formula | Purpose |
|---|---|---|---|
| Client | Relation → Clients | two-way | which client |
| Tasks | Relation → Tasks | two-way | work items |
| Progress | Rollup | Tasks → Status → Percent per group (Complete) | % done |
| Hours budget | Number | | from the SOW |
| Hours logged | Rollup | Tasks → Hours → Sum | burn |
| Burn | Formula | if(prop("Hours budget") > 0, prop("Hours logged") / prop("Hours budget"), 0) | over-budget alert at 0.8 |

Migration: export each per-client task list to CSV, add a Client column, import all into the single Tasks database, then delete the old lists only after a two-week overlap.

Technique: before adding any relation, write the question it answers ("Which client projects are over 80% of budget?"). If no view or rollup will ever use it, drop the relation; unused relations are what make Notion feel heavy.

## Pitfalls to avoid
- Building for edge cases first; start with the 80% workflow.
- Too many properties (more than about 15 visible) — hide or remove.
- Nested inline databases scattered across pages.
- Relying on page hierarchy instead of relations for structure.`,
    files: [
      { path: "templates/notion-schema.md", content: `# Notion Schema Spec

## Projects
| Property | Type | Options / formula | Purpose |
|---|---|---|---|
| Name | Title | | Project name |
| Status | Status | Not started / Planning, In progress, Blocked / Done, Archived | Lifecycle |
| Owner | Person | | Accountable lead |
| Client | Relation → Clients | | Who it's for |
| Tasks | Relation → Tasks (two-way) | | Work items |
| Progress | Rollup | Tasks → Status → Percent per group (Complete) | % done |
| Start / Due | Date (range) | | Timeline |
| Priority | Select | P1, P2, P3 | Focus |

## Tasks
| Property | Type | Options / formula | Purpose |
|---|---|---|---|
| Task | Title | | |
| Status | Status | To do / Doing, Review / Done | |
| Assignee | Person | | |
| Project | Relation → Projects | | |
| Due | Date | | |
| Overdue | Formula | if(prop("Due") < now() and prop("Status") != "Done", "Overdue", "") | Flag |
| Effort | Select | S, M, L | Planning |

## Views
| Database | View | Layout | Filter | Sort | Group |
|---|---|---|---|---|---|
| Tasks | My open tasks | Table | Assignee = Me; Status ≠ Done | Due ↑ | — |
| Tasks | Team board | Board | Status ≠ Archived | Priority | Status |
| Projects | Active timeline | Timeline | Status = In progress | Start ↑ | Owner |
` },
    ],
  },
  {
    slug: "meeting-notes-to-action-items",
    trending: true,
    title: "Meeting Notes to Action Items",
    category: "productivity",
    tagline: "Turn messy transcripts and notes into decisions, owners and deadlines your team actually follows up on.",
    description: "Converts raw meeting transcripts or notes (Zoom, Google Meet, Teams, Otter, Fireflies, handwritten bullets) into a structured summary: decisions, action items with owner and due date, open questions, risks and a follow-up email. Flags ambiguous ownership instead of guessing. Use when the user pastes a transcript or notes and asks for a summary, minutes, action items, next steps, or a recap email.",
    tools: ["Zoom", "Google Meet", "Microsoft Teams", "Otter.ai", "Notion", "Slack"],
    tags: ["meetings", "action items", "summaries", "minutes", "follow-up"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["TL;DR summary in 3 bullets", "Decisions list with who decided", "Action item table with owner, due date and source quote", "Open questions and risks", "Ready-to-send recap email or Slack post"],
    examplePrompts: ["Here's the transcript of our product sync — give me decisions and action items.", "Turn these notes into a recap email to the client.", "Summarize this 1-hour board meeting transcript into formal minutes."],
    publishedAt: "2026-04-15",
    body: `# Meeting Notes to Action Items

The value of a meeting is the decisions and commitments it produces. Extract them faithfully, attribute them correctly, and make follow-up effortless. Never invent owners or dates; mark them as missing.

## When to use
- Transcripts from Zoom, Meet, Teams, Otter, Fireflies, Granola, or raw notes.
- Producing internal recaps, client recap emails, formal minutes, or task lists to paste into Asana/Linear/Notion.

## Inputs to gather
1. The transcript or notes.
2. Meeting type and audience for the recap (internal team, client, executive, board).
3. Attendee list with roles (helps resolve "I'll do it" to a name).
4. Meeting date (to convert "next Friday" to a date).
5. Destination format (email, Slack, Notion, task tool CSV).

## Workflow
1. **Read the whole transcript first.** Decisions often get revised later in the meeting; the final state wins. Note reversals explicitly if they matter.
2. **Identify speakers.** Map speaker labels to names using the attendee list. If labels are generic (Speaker 1), infer only from strong evidence (self-introductions, being addressed by name); otherwise keep the label.
3. **Extract decisions:** statements where the group agrees on a course of action ("Let's go with option B", "We'll launch on the 12th"). Record what was decided, who decided or approved, and any conditions.
4. **Extract action items:** commitments to do something. Require a verb and a deliverable. For each: owner (person who committed or was assigned), due date (explicit or resolved relative date), and the supporting quote or timestamp. If owner or date is missing, write "UNASSIGNED" or "NO DATE" and list it under follow-ups. Do not convert vague intentions ("we should probably look at pricing") into actions; put them under open questions or ideas. Rate commitment strength from the wording: "I will / I'll send" = firm; "I can look into" = soft (mark "to confirm"); "someone should" = unowned. Soft commitments go into the recap phrased as a question to that person, so they confirm or decline in writing.
5. **Resolve relative dates** using the meeting date ("by Friday" → the next Friday's date). State the assumption when ambiguous ("end of month" → last calendar day).
6. **Extract open questions, risks and blockers** separately.
7. **Write the TL;DR:** 3 bullets: the outcome, the most important decision, the most urgent action.
8. **Tailor to audience:**
   - Internal: concise bullets, links to docs mentioned.
   - Client: polite, no internal debates, confirm agreements and next steps on both sides.
   - Board/formal minutes: attendees, quorum if relevant, motions and resolutions, neutral tone, no verbatim quotes unless required.
9. **Produce the follow-up artifact:** recap email/Slack post, or a CSV for task tools (columns: title, owner, due_date, project, notes).
10. **Sensitive content:** omit personal remarks, HR matters and side conversations from shared recaps unless the user asks to include them.

## Output format
Use \`templates/meeting-recap.md\`:
\`\`\`
# [Meeting] — [Date]
Attendees: ...
## TL;DR
## Decisions
| # | Decision | Decided by | Notes |
## Action items
| # | Action | Owner | Due | Source |
## Open questions
## Risks / blockers
## Follow-ups needed (missing owners/dates)
## Recap message (ready to send)
\`\`\`

## Quality checklist
- [ ] Every action has a verb, a deliverable, an owner (or UNASSIGNED) and a due date (or NO DATE).
- [ ] No invented names, dates or numbers.
- [ ] Decisions reflect the final state of the discussion.
- [ ] Recap tone matches the audience.
- [ ] Source quote or timestamp kept for each action (helps trust and later disputes).

## Example
Transcript excerpt (meeting on Tuesday 2026-04-14):
> Marc: "OK so we go with the annual plan discount at 20%, agreed?" Julie: "Agreed." ... Julie: "I'll update the pricing page by Friday." ... Marc: "Someone should check what Stripe does with existing subscribers." ... Speaker 3: "We should probably revisit onboarding at some point."

Extracted:
- Decision: Annual plan discount set at 20% — decided by Marc, agreed by Julie.
- Action 1: Update pricing page with 20% annual discount — Julie — Fri 2026-04-17 — "I'll update the pricing page by Friday."
- Action 2: Check Stripe behavior for existing subscribers — UNASSIGNED — NO DATE — "Someone should check..." → listed under follow-ups: ask Marc who owns it.
- Open question (not an action): revisit onboarding — no commitment made.

Note how the vague onboarding remark stays an open question and the unowned Stripe check is surfaced, not silently assigned.

## Pitfalls to avoid
- Treating every idea mentioned as a task (task inflation kills follow-through).
- Assigning tasks to the most senior person by default.
- Losing numbers (prices, dates, quantities) said in passing; capture them in decisions or notes.
- Long narrative summaries nobody reads; keep the recap scannable.`,
    files: [
      { path: "templates/meeting-recap.md", content: `# [Meeting name] — [YYYY-MM-DD]
Attendees: [names, roles] · Absent: [names] · Notes by: [name]

## TL;DR
- Outcome:
- Key decision:
- Most urgent action:

## Decisions
| # | Decision | Decided by | Notes / conditions |
|---|---|---|---|

## Action items
| # | Action | Owner | Due | Source (quote or timestamp) |
|---|---|---|---|---|

## Open questions
-

## Risks / blockers
-

## Follow-ups needed
- [Action without owner/date] → ask [person]

## Recap message
Subject: Recap — [meeting] ([date])

Hi all, thanks for today. Summary below.

Decisions:
-
Next steps:
- [Owner]: [action] by [date]

Open questions:
-

Next meeting: [date/time]
` },
    ],
  },
  {
    slug: "sop-writer",
    title: "SOP Writer (Standard Operating Procedures)",
    category: "productivity",
    tagline: "Turn tribal knowledge into step-by-step SOPs anyone on the team can follow on day one.",
    description: "Writes clear standard operating procedures, runbooks, checklists and process docs from interviews, screen-recording transcripts or rough notes: purpose, scope, roles (RACI), prerequisites, numbered steps with decision points, quality checks, exceptions and revision control. Use when the user asks to write an SOP, document a process, create a checklist or runbook, onboard staff to a task, or prepare procedures for delegation or a VA.",
    tools: ["Notion", "Confluence", "Google Docs", "Loom", "Scribe", "Trainual"],
    tags: ["sop", "process documentation", "operations", "checklists", "delegation"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Complete SOP with numbered, testable steps", "RACI table for the process", "Decision points and exception handling", "One-page quick-reference checklist", "Review cadence and version history block"],
    examplePrompts: ["Write an SOP for how we onboard a new client, from signed contract to kickoff call.", "Here's a Loom transcript of me processing refunds in Shopify — turn it into an SOP for my VA.", "Create a weekly payroll checklist for our office manager."],
    publishedAt: "2026-05-27",
    body: `# SOP Writer

An SOP succeeds when a competent newcomer can complete the task correctly without asking questions. Write for that person: concrete actions, exact names of buttons and fields, decision rules, and what "done right" looks like.

## When to use
- Documenting recurring processes for delegation, onboarding, scaling or compliance.
- Converting a screen recording transcript, a voice memo, or bullet notes into a procedure.
- Creating checklists for high-stakes recurring tasks (payroll, releases, month-end close).

## Inputs to gather
1. Process name, trigger (what starts it) and end state (what "done" means).
2. Who performs it, who approves, who needs to be informed.
3. Tools and systems used, with access/permissions required.
4. Raw material: transcript, notes, or a walkthrough answering "what do you do first, then what?".
5. Frequency and time it takes.
6. Known mistakes and edge cases ("what goes wrong?").
7. Any compliance requirements (financial controls, data protection, safety).

## Workflow
1. **Choose the format** by complexity:
   - Checklist: simple, repeated, order matters little; experienced performers.
   - Step-by-step SOP: linear process with specific actions.
   - Flow/decision SOP: multiple branches; include a decision table or flowchart description.
   - Runbook: technical or incident procedures with commands and verification steps.
2. **Define scope:** in scope, out of scope, trigger, end state, SLA (e.g. "within 1 business day of signature").
3. **Roles:** RACI table (Responsible, Accountable, Consulted, Informed). Exactly one Accountable.
4. **Prerequisites:** access, tools, templates, information required before starting.
5. **Write steps:**
   - One action per step, starting with a verb: "Open Shopify Admin > Orders and search the order number."
   - Use exact UI labels in bold or quotes as they appear in the tool.
   - Include expected result after key steps ("You should see status 'Refunded'").
   - Put decision points as explicit rules: "If the order is older than 30 days, go to step 9; otherwise continue."
   - Add thresholds and limits ("Refunds above 200 EUR require manager approval in #finance").
   - Insert screenshots placeholders where visuals help: [Screenshot: refund dialog].
   - Keep each step under ~25 words; split longer ones.
6. **Quality checks:** how the performer verifies the outcome; what to record and where.
7. **Exceptions and troubleshooting:** common errors with fixes; when to escalate and to whom.
8. **Quick-reference checklist:** a condensed version at the end for experienced users.
9. **Revision control:** owner, version, last reviewed date, next review date (e.g. every 6 months or on tool change), change log.
10. **Validate:** suggest a "test run" where someone unfamiliar follows the SOP while the owner watches silently and notes every question; each question becomes an edit.

## Output format
Use \`templates/sop-template.md\`. Headings: Purpose, Scope, Roles (RACI), Prerequisites, Procedure (numbered), Quality checks, Exceptions and escalation, Quick checklist, Revision history.

## Writing rules
- Imperative mood, second person implied ("Click", "Enter", "Confirm").
- No "simply", "just", "obviously".
- Define every acronym on first use.
- Numbers for steps, letters for sub-steps (3a, 3b), never more than two levels.
- Times and dates in the team's timezone and format.

## Quality checklist
- [ ] Trigger and end state defined.
- [ ] Every step is a single verifiable action.
- [ ] Decision points have explicit rules.
- [ ] Escalation path named (person or channel).
- [ ] Owner and review date set.
- [ ] Sensitive data handling stated if personal or financial data is involved.

## Example
Input: a Loom transcript: "...so I open Shopify, go to orders, find the order, hit refund, usually full refund unless they used the product, then I tick restock if it's unopened, and I send the template email..."

Expected start of output:
**SOP: Process a customer refund in Shopify** · Owner: [Ops lead] · v1.0
- Trigger: refund request approved in the support inbox. End state: refund issued, stock corrected, customer emailed, ticket closed.
- Prerequisites: Shopify staff account with "Refund orders" permission; access to the "Refund confirmation" email template.

1. Open **Shopify Admin > Orders** and search the order number from the ticket.
2. Check the order date. **If it is more than 30 days old, stop and go to Exceptions** (outside refund policy).
3. Click **Refund**.
4. Decide the amount: unopened or unused = full refund; used = [policy: partial amount, ask the owner — the transcript says "usually" and gives no rule].
5. Tick **Restock items** only if the item is unopened. Expected result: inventory count increases by the refunded quantity.
6. Refunds above [approval threshold — not in the transcript, ask the owner]: post the order link in [#finance] and wait for approval before clicking **Refund [amount]**.
...

Open questions for the owner (from gaps in the transcript): partial refund rule for used items; approval threshold and who approves when the manager is away; the 30-day limit in step 2 comes from the published refund policy — confirm it is still current.

Technique: every "usually", "normally" or "depends" in a transcript is a hidden decision rule. Turn each into an explicit if/then step or an open question; never paper over it with "use your judgment".

## Pitfalls to avoid
- Writing what should happen rather than what actually happens (interview the performer).
- Mixing policy (why) with procedure (how) in long paragraphs; keep rationale brief, at the top or in notes.
- Missing access prerequisites, which block newcomers at step 1.
- SOPs nobody owns; they rot within months.`,
    files: [
      { path: "templates/sop-template.md", content: `# SOP: [Process name]
Owner: [name] · Version: [1.0] · Last reviewed: [date] · Next review: [date]

## Purpose
[One or two sentences: why this process exists and the outcome it guarantees.]

## Scope
- Trigger:
- End state:
- In scope:
- Out of scope:
- SLA / timing:

## Roles (RACI)
| Activity | Responsible | Accountable | Consulted | Informed |
|---|---|---|---|---|

## Prerequisites
- Access:
- Tools / templates:
- Information needed:

## Procedure
1. [Verb + action] — Expected result:
2.
   a.
   b.
3. Decision: If [condition], go to step [n]; otherwise continue.

## Quality checks
- [ ]

## Exceptions and escalation
| Situation | What to do | Escalate to |
|---|---|---|

## Quick checklist
- [ ]

## Revision history
| Version | Date | Change | By |
|---|---|---|---|
` },
    ],
  },
  {
    slug: "inbox-zero-email-triage",
    title: "Inbox Zero Email Triage System",
    category: "productivity",
    tagline: "Clear a flooded inbox fast and set up filters, labels and habits that keep it at zero.",
    description: "Sets up and runs an inbox-zero system for Gmail or Outlook: one-time backlog clearing plan, triage rules (delete, delegate, respond, defer, do), label and folder structure, filters for newsletters, notifications and receipts, response templates, and a daily processing routine. Also triages a pasted batch of emails into actions. Use when the user asks to clean up their inbox, reach inbox zero, set up email filters, triage emails, or stop drowning in email.",
    tools: ["Gmail", "Microsoft Outlook", "Superhuman", "Google Workspace", "SaneBox"],
    tags: ["email", "inbox zero", "gmail", "outlook", "productivity", "filters"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code", "agent-sdk"],
    outcomes: ["Backlog clearing plan with exact search queries", "Label or folder system with 5-7 categories", "Importable Gmail filters file for common noise", "Triage of pasted emails into action buckets", "Daily and weekly email routine"],
    examplePrompts: ["I have 14,000 unread emails in Gmail — help me get to inbox zero this weekend.", "Here are 25 emails from today, triage them and draft replies for the urgent ones.", "Set up Outlook rules so newsletters and notifications stop cluttering my inbox."],
    publishedAt: "2026-06-30",
    body: `# Inbox Zero Email Triage System

Inbox zero is not about having zero emails; it is about every email being processed into a decision. Build a system that makes processing fast: fewer emails arrive in the inbox, every email gets one of five decisions, and follow-ups live in a trusted place.

## When to use
- Overflowing inbox, missed important emails, email anxiety.
- Setting up filters/rules and labels/folders.
- Triage of a batch of pasted emails with draft replies.

## Inputs to gather
1. Client: Gmail (personal or Workspace), Outlook (desktop, web, Microsoft 365), Apple Mail, other.
2. Volume per day and size of backlog.
3. Role and what counts as important (clients, boss, investors, specific domains).
4. Task manager used (Todoist, Things, Asana, Notion, Outlook To Do) for actionable emails.
5. Constraints: legal retention policies at work (do not mass-delete work mail if retention rules apply; archive instead).

## The five decisions (4D + defer)
For each email decide in under ~1 minute:
1. **Delete/Archive** — no action needed. Archive by default (searchable later); delete only obvious junk.
2. **Delegate** — someone else should handle; forward with a clear ask and deadline; label "Waiting".
3. **Respond** — reply takes under 2 minutes: do it now.
4. **Defer** — needs more than 2 minutes: create a task (or star/flag + label "Action") with a due date, archive from inbox.
5. **Do later as reference** — label "Reference" and archive.

## Workflow
1. **Backlog reset (one session):**
   - Gmail searches: \`older_than:30d in:inbox\` → select all → archive (archive, not delete; it stays searchable). Then \`in:inbox category:promotions\`, \`in:inbox category:social\`, \`in:inbox unsubscribe\` → archive.
   - Outlook: sort by date, select everything older than 30 days, move to Archive; use "Sweep" for bulk-sender cleanup.
   - Then search important senders in the archived set (\`from:boss@company.com is:unread\`) to rescue anything critical.
   - Process the remaining recent emails with the five decisions.
2. **Labels/folders (5-7 max):** Action, Waiting, Reference, Receipts, Newsletters, Notifications. Avoid deep hierarchies; search beats folders.
3. **Filters/rules:**
   - Newsletters and bulk mail → skip inbox, label Newsletters (read in a weekly batch).
   - SaaS notifications (GitHub, Jira, Slack digests, calendar) → label Notifications, skip inbox unless mentioned directly.
   - Receipts and invoices → label Receipts, skip inbox (forward to accounting tool if applicable).
   - VIP senders → star/flag and mark important; never skip inbox.
   Use \`templates/gmail-filters.xml\` (Gmail Settings > Filters and Blocked Addresses > Import filters) after replacing the example senders. For Outlook, translate to Rules (Settings > Mail > Rules) with the same conditions.
4. **Unsubscribe aggressively** from anything not read in the last month.
5. **Templates:** create 3-5 canned responses (Gmail Templates / Outlook My Templates) for frequent replies: meeting request decline, info request, intro forward, "received, will reply by X".
6. **Routine:** process email 2-3 times per day at fixed times, not continuously; turn off desktop notifications except VIPs; weekly 20-minute review of Waiting and Action labels.
7. **Batch triage of pasted emails:** for each email output decision, priority (P1 today / P2 this week / P3 later), one-line reason, and for Respond items a draft reply under 120 words in the user's tone.

## Output format
For setup:
\`\`\`
## Backlog reset steps (with exact searches)
## Label system
## Filters/rules (table: condition → action)
## Templates (drafts)
## Daily/weekly routine
\`\`\`
For batch triage:
\`\`\`
| # | From | Subject | Decision | Priority | Reason |
Drafts:
#3 — ...
\`\`\`

## Quality checklist
- [ ] Archive used rather than delete for backlog (reversible).
- [ ] VIP rule protects important senders before bulk filters.
- [ ] Every actionable email lands in one trusted list.
- [ ] Filter queries tested with a search before creating the filter.
- [ ] Work retention policies respected.

## Example
Input: "I have 14,000 unread emails in Gmail, I'm a freelance designer, clients use their company domains, I use Todoist."

Expected start of output:
1. Rescue first, then archive (order matters): search \`is:unread from:(@clientA.com OR @clientB.com) newer_than:90d\` and star anything real; then \`in:inbox older_than:30d\` → select all → "Select all conversations that match this search" → Archive.
2. Then \`in:inbox category:promotions\` and \`in:inbox category:social\` → Archive.
3. Process the remaining (usually a few hundred) with the five decisions; actionable items go to Todoist via its Gmail add-on or forwarding address, then archive.
4. Labels: Action, Waiting, Reference, Receipts, Newsletters, Notifications — nothing else.
5. Filters table: condition → action, with the VIP filter (client domains: star, never skip inbox) created **first**.

Batch triage format when emails are pasted:
| # | From | Subject | Decision | Priority | Reason |
|---|---|---|---|---|---|
| 1 | Client A | Logo v3 feedback | Defer → task "Apply v3 feedback" due Thu | P1 | Blocks their print deadline |
| 2 | Figma | Weekly digest | Archive + filter | P3 | Notification |

Technique: before saving any filter that skips the inbox, run its query as a search and scan the last 50 matches. One client invoice caught by an "unsubscribe" filter costs more than all the noise the filter removes.

## Pitfalls to avoid
- Too many labels; people stop filing.
- Filters that skip inbox for a domain that also sends important mail (e.g. your own company domain).
- Using the inbox as a task list.
- Auto-delete rules on anything financial or legal.`,
    files: [
      { path: "templates/gmail-filters.xml", content: `<?xml version='1.0' encoding='UTF-8'?>
<feed xmlns='http://www.w3.org/2005/Atom' xmlns:apps='http://schemas.google.com/apps/2006'>
  <title>Mail Filters</title>
  <!-- Replace example addresses, then import via Settings > Filters and Blocked Addresses > Import filters.
       Create the labels Newsletters, Notifications and Receipts first. -->
  <entry>
    <category term='filter'></category>
    <title>Mail Filter</title>
    <content></content>
    <apps:property name='hasTheWord' value='unsubscribe -from:(boss@example.com OR client@example.com)'/>
    <apps:property name='label' value='Newsletters'/>
    <apps:property name='shouldArchive' value='true'/>
  </entry>
  <entry>
    <category term='filter'></category>
    <title>Mail Filter</title>
    <content></content>
    <apps:property name='from' value='notifications@github.com OR jira@example.atlassian.net OR no-reply@slack.com'/>
    <apps:property name='label' value='Notifications'/>
    <apps:property name='shouldArchive' value='true'/>
  </entry>
  <entry>
    <category term='filter'></category>
    <title>Mail Filter</title>
    <content></content>
    <apps:property name='subject' value='receipt OR invoice OR "order confirmation"'/>
    <apps:property name='label' value='Receipts'/>
    <apps:property name='shouldArchive' value='true'/>
  </entry>
  <entry>
    <category term='filter'></category>
    <title>Mail Filter</title>
    <content></content>
    <apps:property name='from' value='boss@example.com OR client@example.com'/>
    <apps:property name='shouldStar' value='true'/>
    <apps:property name='shouldAlwaysMarkAsImportant' value='true'/>
  </entry>
</feed>
` },
    ],
  },
  {
    slug: "weekly-review-planner",
    title: "Weekly Review & Planning System",
    category: "productivity",
    tagline: "A 45-minute weekly ritual that clears your head, picks your priorities and time-blocks the week ahead.",
    description: "Runs a structured weekly review and planning session (GTD-inspired): capture and clear inboxes, review last week's wins and misses, check goals and projects, choose 3 weekly priorities, time-block the calendar, and set up daily shutdown routines. Works from pasted task lists and calendars. Use when the user asks to plan their week, do a weekly review, prioritize tasks, time-block a calendar, or feels overwhelmed by too many tasks.",
    tools: ["Google Calendar", "Todoist", "Notion", "Things", "Microsoft Outlook", "Sunsama"],
    tags: ["weekly review", "planning", "time blocking", "prioritization", "gtd"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["Reflection on last week (wins, misses, lessons)", "Three weekly priorities tied to goals", "Time-blocked weekly calendar plan", "Pruned task list (do, schedule, delegate, drop)", "Reusable weekly review template"],
    examplePrompts: ["Here's my task list and calendar for next week — help me plan it.", "Run my weekly review with me, step by step.", "I have 60 tasks and feel overwhelmed. Help me decide what matters this week."],
    publishedAt: "2026-08-20",
    body: `# Weekly Review & Planning System

A weekly review turns a pile of obligations into a realistic plan. Guide the user through it interactively or produce the plan from their pasted inputs. Be realistic about capacity: the most common failure is planning 60 hours of work into 25 hours of free time.

## When to use
- Friday afternoon or Sunday planning.
- Overwhelm, too many tasks, unclear priorities.
- Setting up a planning habit for the first time.

## Inputs to gather
1. Current task list (any format), project list, and goals for the quarter if any.
2. Next week's calendar (fixed meetings, appointments, travel).
3. Working hours and energy pattern (when they do their best deep work).
4. Last week's plan, if any, for reflection.
5. Non-work commitments to protect (family, exercise, rest).

## Workflow (about 45 minutes)
1. **Get clear (10 min).** Capture loose ends: emails needing action, notes, messages, papers, ideas in their head. Ask the user to brain-dump anything not yet on their list. Everything goes into one list.
2. **Reflect (5 min).** Last week: 3 wins, what did not get done and why (overcommitted, interrupted, unclear next step, low priority in hindsight), one lesson to apply. Keep it factual, not self-critical.
3. **Review goals and projects (10 min).** For each active project ensure there is a concrete next action (verb + object, doable in one sitting). Projects without a next action are stalled. Mark projects that are no longer important as paused or dropped.
4. **Calculate real capacity.** Available hours = working hours - meetings - a buffer (commonly 20-30% for interruptions and admin). Show the math.
5. **Choose 3 priorities for the week** that move goals forward, each with a definition of done by Friday. Use these filters: deadline-driven, highest impact on quarterly goals, unblocks others.
6. **Sort remaining tasks** using an Eisenhower pass:
   - Important and urgent: schedule early in the week.
   - Important, not urgent: schedule protected blocks (this is where priorities live).
   - Urgent, not important: delegate or batch into an admin block.
   - Neither: drop or move to a "someday" list.
7. **Time-block the calendar.** Place priority work in deep-work blocks of 90-120 minutes during peak-energy hours, ideally before meetings. Batch shallow work (email, admin) into 1-2 blocks per day. Leave unscheduled buffer. Put the Friday weekly review itself on the calendar.
8. **Check load:** if estimated task hours exceed available hours, cut or renegotiate before the week starts. Suggest specific messages to renegotiate deadlines if needed.
9. **Daily shutdown routine:** 10 minutes at end of day: check tomorrow's calendar, pick tomorrow's top 3 tasks, capture loose ends, close open tabs.
10. **Save the template** (\`templates/weekly-review.md\`) for reuse; suggest the same day and time every week.

## Output format
\`\`\`
## Last week in review
Wins: ... | Misses and why: ... | Lesson: ...
## Capacity
Working hours X − meetings Y − buffer Z = available W hours
## This week's 3 priorities
1. [Priority] — done when ... — est. Xh
## Time-blocked plan
| Day | Block | Time | Task |
## Task decisions
Do / Schedule / Delegate / Drop lists
## Daily shutdown checklist
\`\`\`

## Quality checklist
- [ ] Planned work fits within available hours including buffer.
- [ ] Each priority has a definition of done.
- [ ] Deep work blocks placed in peak-energy times.
- [ ] Every active project has a next action.
- [ ] Something explicitly dropped or deferred (a plan without trade-offs is not a plan).

## Example capacity check
Working hours 40 − meetings 14 − buffer 25% of the remaining 26 (≈6.5) = about 19.5 hours available.
Task estimates: priority 1 (finish Q3 budget model) 6h, priority 2 (hiring scorecard + 3 interviews) 5h, priority 3 (draft partner proposal) 4h, admin batch 3h = 18h. Fits, with 1.5h slack.
Dropped: redesign of the team wiki (moved to someday), conference CFP (declined).
Delegated: vendor invoice reconciliation to finance assistant, due Wednesday.

If estimates had totaled 28h, the next step would be to cut priority 3 or renegotiate its deadline before Monday, not to hope for a productive week.

Technique: calibrate estimates with the user's own track record. In each review, compare last week's planned hours per finished task with what it actually took and keep the ratio (for example, tasks took 1.4x their estimate). Multiply this week's estimates by that ratio before the capacity check; it corrects optimism without arguing about any single task.

## Pitfalls to avoid
- Treating the task list as the plan; tasks need time on the calendar.
- Scheduling back-to-back blocks with no buffer.
- More than three priorities.
- Moralizing about productivity; stay practical and kind.`,
    files: [
      { path: "templates/weekly-review.md", content: `# Weekly Review — Week of [date]

## 1. Get clear
- [ ] Email inbox processed
- [ ] Notes / voice memos captured
- [ ] Messages (Slack, WhatsApp) scanned for commitments
- [ ] Desk / downloads / desktop cleared
- [ ] Brain dump done

## 2. Reflect on last week
- Wins:
- Didn't happen (and why):
- Lesson:

## 3. Projects and goals
| Project | Status | Next action | Keep / Pause / Drop |
|---|---|---|---|

## 4. Capacity
Working hours [ ] − meetings [ ] − buffer [ ] = [ ] available hours

## 5. Three priorities
1. — done when:
2. — done when:
3. — done when:

## 6. Calendar blocks
| Day | Deep work | Admin batch | Other |
|---|---|---|---|

## 7. Dropped / delegated this week
-
` },
    ],
  },
  {
    slug: "obsidian-pkm-system-builder",
    title: "Obsidian PKM System Builder",
    category: "productivity",
    tagline: "Build a personal knowledge system in Obsidian that compounds: notes that link, resurface and turn into output.",
    description: "Designs a personal knowledge management (PKM) system in Obsidian: vault folder structure (PARA or flat with maps of content), note types and templates with YAML properties, linking conventions, daily notes, literature and permanent notes (Zettelkasten-inspired), Dataview dashboards and a weekly maintenance routine. Use when the user asks to set up Obsidian, build a second brain, organize notes, design a Zettelkasten, or create Obsidian templates and Dataview queries.",
    tools: ["Obsidian", "Dataview", "Templater", "Obsidian Sync", "Readwise"],
    tags: ["obsidian", "pkm", "second brain", "zettelkasten", "note-taking", "dataview"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["Vault structure with folders and maps of content", "Note templates with YAML properties", "Linking and tagging conventions", "Dataview dashboards for projects, reading and reviews", "Capture-to-output workflow and maintenance routine"],
    examplePrompts: ["Set up an Obsidian vault for a PhD student who reads 10 papers a week.", "Design my second brain in Obsidian using PARA.", "Write Dataview queries to show my active projects and unread books."],
    publishedAt: "2026-10-07",
    body: `# Obsidian PKM System Builder

A knowledge system is valuable when notes get reused: linked, rediscovered and turned into output (articles, decisions, projects). Design the lightest structure that supports the user's real inputs and outputs, then make capture and review effortless.

## When to use
- New Obsidian vault or a messy existing vault.
- Students, researchers, writers, developers, consultants who process a lot of information.
- Requests for templates, Dataview queries, daily notes, Zettelkasten or PARA setups.

## Inputs to gather
1. What goes in: articles, books, papers, meetings, ideas, code snippets, journaling.
2. What should come out: essays, research, client work, decisions, learning.
3. Current tools (Readwise, Zotero, Kindle highlights, browser clippers) and devices (mobile capture?).
4. Tolerance for plugins: core only, or community plugins (Dataview, Templater, Calendar, Tasks).
5. Existing vault size and structure, if migrating.

## Design principles
- **Links over folders.** Folders separate note types and lifecycle; links and maps of content (MOCs) express meaning.
- **Few note types, each with a template.** Typically: daily, fleeting/inbox, literature (source), permanent (idea), project, person/meeting, MOC.
- **Atomic permanent notes:** one idea per note, titled as a claim ("Spaced repetition beats rereading for retention"), written in the user's own words, linked to at least one other note.
- **Properties (YAML) for anything you will query**: type, status, created, source, tags.
- **Capture fast, process weekly.**

## Workflow
1. **Pick a structure:**
   - PARA (Projects, Areas, Resources, Archive) for action-oriented users.
   - Note-type folders (00 Inbox, 10 Daily, 20 Literature, 30 Notes, 40 Projects, 50 MOCs, 90 Templates, 99 Archive) for knowledge workers and researchers.
   Recommend one; avoid mixing both without rules.
2. **Define note types and templates** (see \`templates/obsidian-templates.md\`), each with YAML properties. Use Obsidian's core Templates plugin, or Templater for dynamic dates and prompts.
3. **Naming and linking conventions:** daily notes \`YYYY-MM-DD\`; literature notes \`@AuthorYear Title\` or the source title; permanent notes as claims; link generously with \`[[ ]]\`, use aliases in properties for synonyms; tags only for status or broad type (#status/draft), not topics (topics are links/MOCs).
4. **Daily note** as the capture hub: log, tasks, links to meetings and new notes created that day.
5. **Literature workflow:** highlight → import (Readwise, Zotero integration, or manual) → literature note with summary in own words, key quotes with locations, and "ideas to develop" bullets → each idea becomes a permanent note linked back to the source.
6. **MOCs:** create a map of content when a topic has roughly 10+ notes; it is a curated index with short annotations, not an auto-list.
7. **Dashboards with Dataview:** active projects, recent literature notes, notes needing processing (status inbox), orphan permanent notes. Provide working queries.
8. **Review routine:** daily (2 min: process inbox note list), weekly (20 min: process Inbox folder, link new notes to MOCs, review projects), monthly (archive finished projects, prune tags).
9. **Sync and backup:** Obsidian Sync, iCloud, or git (Obsidian Git community plugin); always keep a backup independent of the sync method.
10. **Migration:** import existing notes into Inbox, process the 20% most used first, do not try to refactor everything at once.

## Output format
\`\`\`
## Vault structure (tree)
## Note types (table: type, folder, template, required properties)
## Templates (code blocks)
## Conventions (naming, links, tags)
## Dashboards (Dataview queries)
## Routines (daily / weekly / monthly)
## Plugin list (core and community, with purpose)
\`\`\`

## Quality checklist
- [ ] Every note type has a template and a home folder.
- [ ] Properties used consistently (same keys, same value formats).
- [ ] Dataview queries reference real property names from the templates.
- [ ] Capture path works on mobile.
- [ ] Backup defined.

## Example
Input: "Set up an Obsidian vault for a PhD student who reads 10 papers a week, uses Zotero, writes a thesis."

Expected start of output:
- Structure: note-type folders (00 Inbox, 10 Daily, 20 Literature, 30 Notes, 40 Projects (one per thesis chapter and paper), 50 MOCs, 90 Templates, 99 Archive). PARA rejected because the main output is knowledge, not tasks.
- Literature pipeline: Zotero (with Better BibTeX citekeys) → literature note named @citekey via a Zotero integration plugin → summary in own words + "Ideas to develop" → each idea becomes a claim-titled note in 30 Notes linked to @citekey.
- Weekly target that fits 10 papers: 10 literature notes, but only 3-5 new permanent notes; the rest stay as literature notes until an idea earns its own note.
- Dashboard query for the thesis:
\`\`\`dataview
TABLE status, length(file.inlinks) AS "Used in"
FROM "30 Notes"
WHERE contains(file.outlinks, [[MOC Chapter 2]])
SORT status ASC
\`\`\`

Technique: title permanent notes as claims ("Retrieval practice beats rereading for long-term retention") rather than topics ("Retrieval practice"). Claim titles can be linked inside sentences and reused as thesis paragraph starters; topic titles become folders in disguise.

## Pitfalls to avoid
- Over-engineering before having 100 notes; start simple.
- Topic folders that force a single place for multi-topic ideas.
- Collecting highlights without writing own-words notes (the "collector's fallacy").
- Dozens of plugins that make the vault fragile.`,
    files: [
      { path: "templates/obsidian-templates.md", content: `# Obsidian Templates (core Templates plugin syntax; {{date}} and {{title}} are filled on insert)

## Daily note — 90 Templates/Daily.md
\`\`\`markdown
---
type: daily
created: {{date:YYYY-MM-DD}}
---
# {{date:dddd, D MMMM YYYY}}

## Top 3
- [ ]
- [ ]
- [ ]

## Log
-

## Captured
-
\`\`\`

## Literature note — 90 Templates/Literature.md
\`\`\`markdown
---
type: literature
status: inbox
source:
author:
year:
url:
created: {{date:YYYY-MM-DD}}
---
# {{title}}

## Summary in my words

## Key passages
> quote — (page/location)

## Ideas to develop
- [[ ]]
\`\`\`

## Permanent note — 90 Templates/Note.md
\`\`\`markdown
---
type: note
status: draft
created: {{date:YYYY-MM-DD}}
aliases: []
---
# {{title}}

Claim in one sentence.

Explanation in my own words.

Related: [[ ]]
Sources: [[ ]]
\`\`\`

## Project — 90 Templates/Project.md
\`\`\`markdown
---
type: project
status: active
due:
created: {{date:YYYY-MM-DD}}
---
# {{title}}
Outcome:
Next action:
\`\`\`

## Dataview dashboards (requires Dataview community plugin)
\`\`\`dataview
TABLE status, due
FROM "40 Projects"
WHERE type = "project" AND status = "active"
SORT due ASC
\`\`\`

\`\`\`dataview
LIST
FROM "20 Literature"
WHERE status = "inbox"
SORT created DESC
LIMIT 20
\`\`\`

\`\`\`dataview
TABLE length(file.inlinks) AS "Backlinks"
FROM "30 Notes"
WHERE type = "note" AND length(file.inlinks) = 0
SORT file.ctime DESC
\`\`\`
` },
    ],
  },
  {
    slug: "presentation-outline-builder",
    title: "Presentation Outline Builder",
    category: "productivity",
    tagline: "From topic to slide-by-slide outline with a clear storyline, crisp headlines and speaker notes.",
    description: "Builds presentation outlines for business, conference and internal talks: audience analysis, single key message, storyline structure (SCR, pyramid principle, problem-solution), action-title headlines, slide-by-slide content and visual suggestions, speaker notes and timing. Use when the user asks to outline a presentation, structure slides, prepare a talk or keynote, make a deck for a meeting, or turn a document into slides.",
    tools: ["PowerPoint", "Google Slides", "Keynote", "Gamma", "Canva"],
    tags: ["presentations", "slides", "storytelling", "public speaking", "outline"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: ["One-sentence key message and audience goal", "Storyline readable from slide titles alone", "Slide-by-slide content with visual suggestions", "Speaker notes with timing", "Q&A preparation list", "Reusable slide-outline template with timing budget and rehearsal log"],
    examplePrompts: ["Outline a 20-minute presentation to our leadership team proposing a 4-day work week pilot.", "Turn this 10-page report into a 12-slide deck outline.", "Help me structure a 30-minute conference talk on AI agents in customer support."],
    publishedAt: "2026-11-03",
    body: `# Presentation Outline Builder

A presentation exists to change what the audience thinks or does. Start from that change, write the storyline as slide titles, and only then fill content. If the titles alone do not tell the story, the deck is not ready.

## When to use
- Decision meetings (proposals, budget requests, project reviews).
- Conference talks, webinars, workshops, training.
- Converting a report, memo or notes into slides.

Not for investor fundraising decks specifically (use a pitch-deck workflow) or for designing slide visuals in detail.

## Inputs to gather
1. Audience: who, what they know, what they care about, their likely objections.
2. Goal: what should they decide, believe or do afterwards?
3. Format: duration, live or recorded, in person or remote, slides read without the speaker (pre-read) or presented.
4. Source material: data, report, notes.
5. Constraints: company template, slide count limits, language.

## Workflow
1. **Write the key message** in one sentence: "[Audience] should [action] because [main reason]." Everything in the deck supports this sentence.
2. **Choose the structure:**
   - **SCR (Situation, Complication, Resolution):** for recommendations and decisions to executives. Lead with the answer.
   - **Pyramid principle:** answer first, then 3 supporting arguments, each with evidence. Best for pre-read decks.
   - **Problem, solution, benefits, plan:** for proposals.
   - **Story arc (status quo, conflict, journey, new world):** for keynotes and inspirational talks.
   - **Teach structure (why, what, how, practice, recap):** for training and workshops.
3. **Draft action titles:** every slide title is a full-sentence takeaway ("Support costs grew 38% while ticket volume grew 12%"), not a topic label ("Support costs"). Read the titles in sequence; revise until they tell the whole story.
4. **Size the deck:** roughly 1-2 minutes per slide for presented talks; executive decision decks are often best at 5-10 core slides plus appendix. Put details and backup data in the appendix.
5. **Fill each slide:** one message, the evidence for it (chart, number, example, quote), and a visual suggestion (chart type with axes, diagram type, image). Max about 30-40 words of on-slide text for presented decks; pre-read decks can be denser but still one message per slide.
6. **Open strong:** first 60 seconds state why this matters to the audience and the key message (or a hook for keynotes: a surprising number, a short story, a question).
7. **Close with the ask:** explicit decision or next step, owner and date. Never end on "Questions?" as the last content slide; end on the ask or the key message.
8. **Speaker notes:** what to say, transitions between slides, and timing checkpoints (e.g. "minute 10: should be on slide 7").
9. **Q&A prep:** anticipate 5-8 tough questions with concise answers and which appendix slide supports each.
10. **Rehearsal advice:** run once aloud with a timer; cut slides when over time instead of speaking faster.

Use \`templates/slide-outline.md\` as the working document: it includes the timing budget, a titles-only storyline test, per-slide evidence and visual fields, an appendix map and a rehearsal log.

## Output format
\`\`\`
Key message: ...
Audience goal: ...
Structure: [SCR / Pyramid / ...]
Duration: X min · Slides: N (+ appendix)

## Storyline (titles only)
1. ...
## Slides
### Slide 1 — [Action title]
Content:
Visual:
Speaker notes (time):
## Appendix slides
## Q&A prep
\`\`\`

## Quality checklist
- [ ] Key message fits in one sentence.
- [ ] Titles alone tell the story.
- [ ] One message per slide.
- [ ] Every claim has evidence on the slide or in the appendix.
- [ ] Clear ask at the end.
- [ ] Timing fits the slot with about 10% buffer.

## Pitfalls to avoid
- Chronological "what we did" structure instead of "what it means".
- Agenda slides that waste the first minute of a short talk.
- Reading dense slides aloud.
- Charts without a stated takeaway.
- Fabricated data points; mark placeholders when data is missing.

## Example storyline (SCR, 15-minute leadership decision)
1. We recommend piloting a 4-day week with the support team in Q3.
2. Support headcount is flat while ticket volume keeps rising.
3. Overtime and attrition in support are now our biggest delivery risk.
4. Three comparable companies ran similar pilots; here is what they measured.
5. Our pilot design: 10 people, 12 weeks, clear success metrics.
6. Customer impact is protected by staggered schedules and SLA tracking.
7. Cost is neutral under our model; the main risk is coverage on Fridays.
8. Decision needed today: approve pilot, name an executive sponsor.

Slide 3 filled in, to show the expected density:
- Title: Overtime and attrition in support are now our biggest delivery risk.
- Evidence: [overtime hours per agent per month, last 12 months] and [support attrition vs company average] — placeholders until the user provides the data.
- Visual: line chart, months on x, overtime hours on y, with a horizontal line for the contractual limit; callout on the latest month.
- Speaker notes (1 min): "Overtime crossed the limit in [month] and has stayed above it... That is why we are asking for a pilot now rather than next year." Checkpoint: end of minute 4.

Technique: write the storyline before opening any slide tool, then read only the titles aloud to someone outside the project. If they cannot repeat the ask afterwards, fix the titles, not the visuals.`,
    files: [
      { path: "templates/slide-outline.md", content: `# [Talk / deck title] — outline

Key message (one sentence): [Audience] should [action] because [main reason].
Audience goal: after this, they [decide / believe / do] ...
Structure: [SCR | Pyramid | Problem-solution-benefits-plan | Story arc | Teach]
Format: [presented live | pre-read | recorded] · Duration: [X] min · Core slides: [N] · Appendix: [M]
Timing budget: [X] min × 0.9 = [Y] min of content (10% buffer for questions and transitions)

## Storyline test (titles only — must read as a coherent argument)
1. [Answer / hook]
2.
3.
4.
5.
6. [The ask: decision, owner, date]

## Slides
### Slide 1 — [Action title: full-sentence takeaway]
- Message (one): 
- Evidence: [number / chart / example / quote + source]
- Visual: [chart type, x-axis, y-axis, highlighted series, callout text]
- On-slide words (max ~40 presented / denser for pre-read):
- Speaker notes: [what to say, transition sentence into next slide]
- Time checkpoint: [minute mark when this slide should end]

(repeat)

## Appendix (backup for Q&A)
| Slide | Answers which question | Data source |
|---|---|---|

## Q&A prep
| Likely question | 2-sentence answer | Appendix slide |
|---|---|---|

## Rehearsal log
| Run | Total time | Slides over time | Cut / changed |
|---|---|---|---|
` },
    ],
  },
  {
    slug: "professional-email-writer",
    trending: true,
    title: "Professional Email Writer",
    category: "productivity",
    tagline: "Write clear, well-pitched emails in seconds — follow-ups, hard news, requests, cold outreach and replies.",
    description: "Writes and rewrites professional emails for any situation: requests, follow-ups, introductions, cold outreach, difficult conversations (declines, delays, complaints, price increases), apologies, negotiations and replies to long threads. Adapts tone, length and structure to the reader and relationship, with subject lines and alternatives. Use when the user asks to write, reply to, shorten, soften or make more assertive an email or message.",
    tools: ["Gmail", "Microsoft Outlook", "Superhuman", "Slack", "LinkedIn"],
    tags: ["email", "business writing", "communication", "copywriting", "tone"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "agent-sdk"],
    outcomes: ["Ready-to-send email with subject line", "Two tone variants (e.g. warmer and more direct)", "Shortened version for mobile readers", "Clear call to action with deadline", "Notes on what to check before sending"],
    examplePrompts: ["Write an email telling a client the project will be 2 weeks late, without sounding defensive.", "Reply to this thread and politely decline the extra scope.", "Make this email shorter and more assertive."],
    publishedAt: "2026-12-01",
    body: `# Professional Email Writer

Write emails that get read, understood and acted upon. The reader is busy: lead with the point, make the ask explicit, and match the tone to the relationship and stakes.

## When to use
- Drafting new emails or replies; rewriting drafts for tone, clarity or length.
- Sensitive emails: bad news, refusals, complaints, apologies, negotiations, escalations.
- Follow-ups and cold outreach.

## Inputs to gather
Ask only what is necessary; often the draft or thread contains it:
1. Recipient and relationship (client, boss, peer, stranger, vendor), and seniority.
2. Goal: what should the reader do, decide or understand after reading?
3. Key facts: dates, numbers, context, attachments.
4. Desired tone: warm, neutral, firm; formal or casual. Language and cultural context (e.g. more formal openings in French or German business emails).
5. Constraints: must-say and must-not-say points.

## Workflow
1. **Define the one purpose** of the email. If there are two unrelated asks, suggest two emails.
2. **Structure (BLUF — bottom line up front):**
   - Line 1-2: the point or the ask.
   - Context: only what the reader needs to act.
   - Details: bullets for options, dates, numbers.
   - Close: explicit next step, owner and deadline ("Could you confirm by Thursday 14 May so we can book the venue?").
3. **Subject line:** specific and scannable, includes the action or topic and date when relevant ("Decision needed by Thu: venue for June offsite"). For replies keep the thread subject unless the topic changed.
4. **Length:** aim for under ~150 words for routine emails; if it needs more, consider a call or a document with a short cover email.
5. **Tone calibration:**
   - Bad news: state it early and plainly, own your part, give the reason briefly without excuses, offer the remedy and the new plan, end forward-looking.
   - Saying no: thank, decline clearly in one sentence, give a short reason if helpful, offer an alternative if one exists.
   - Follow-up: reference the previous message, make it easy (one question, yes/no if possible), add new value or a deadline; do not guilt-trip.
   - Complaint: facts, impact, specific requested resolution and date.
   - Cold outreach: personalized first line based on something real about the recipient, one-sentence value, low-friction ask (a reply, not a 60-minute meeting), under ~100 words. Respect anti-spam and data protection rules for commercial email in the recipient's country.
   - Negotiation: anchor with rationale, show what you can give, propose next step.
6. **Clarity pass:** short sentences, active voice, no hedging stacks ("I just wanted to quickly check if maybe..."), no jargon the reader may not share, one idea per paragraph, dates with weekday and date.
7. **Risk pass:** anything that should not be in writing (legal admissions, HR matters, confidential info, emotional reactions)? Flag it. For angry drafts, suggest waiting before sending.
8. **Deliver variants:** main version plus one alternative tone (e.g. warmer or more direct) and, if long, a short version.

## Output format
\`\`\`
Subject: ...

[Email body]

---
Variant B (more direct / warmer): ...
Short version: ...
Before sending: [checks — attachments, names, dates, recipients]
\`\`\`

For the ten recurring situations (delay, refusal, follow-up, request, introduction, complaint, apology, price increase, cold outreach, negotiation), start from the move order in \`references/email-playbook.md\` and fill it with the user's facts.

## Phrase swaps
| Instead of | Write |
|---|---|
| I just wanted to follow up | Following up on my note from Tuesday about X |
| Sorry for the inconvenience | I'm sorry this delayed your launch |
| Please advise | Could you confirm A or B by Friday? |
| ASAP | by 3 pm Thursday |
| Per my last email | As mentioned on 4 May, ... (or restate the key point) |
| Let me know if you have any questions | (cut, or ask a specific question) |

## Quality checklist
- [ ] Purpose clear in the first two lines.
- [ ] Ask is explicit with a deadline.
- [ ] Facts (names, dates, numbers) match the user's input exactly.
- [ ] Tone matches relationship and stakes.
- [ ] No unnecessary apology or hedging.
- [ ] Nothing confidential or risky put in writing unintentionally.

## Pitfalls to avoid
- Burying the ask in paragraph four.
- Over-apologizing, which undermines credibility.
- Passive-aggressive phrasing in follow-ups.
- Inventing facts to fill gaps; leave [placeholders] for missing details.

## Example
Request: "Tell the client we're 2 weeks late."
Subject: Updated delivery date for the Atlas dashboard: 28 May

Hi Laura,

The Atlas dashboard will be ready on Thursday 28 May instead of 14 May. The data export from your CRM took longer to validate than we planned, and we would rather deliver accurate numbers than meet the original date with errors.

To limit the impact, we'll send you a working preview with last month's data on Friday 15 May so your team can start training.

Does the 28 May date work for your board meeting? If not, let's find 15 minutes this week to adjust scope.

Best,
Sam

Variant B (more direct): cut the second clause of paragraph one and end with "Please confirm by Wednesday 13 May whether 28 May works for the board meeting."
Before sending: check every weekday-date pair against the calendar (28 May 2026 is a Thursday), and that the preview date has been agreed internally.

Technique: write the subject line last, as the one-line version of the email ("Updated delivery date for the Atlas dashboard: 28 May"). If the subject cannot carry the point, the email has more than one purpose; split it.`,
    files: [
      { path: "references/email-playbook.md", content: `# Email playbook: skeletons by situation

Each skeleton is an order of moves, not fixed wording. Fill with the user's facts; leave [brackets] where facts are missing.

## 1. Delay / bad news
1. The news in sentence one (new date or outcome).
2. Reason in one sentence, owning your part; no blame chain.
3. What you are doing to limit impact (concrete: preview, partial delivery, extra resource).
4. What you need from them, or the decision they now face.
5. Forward-looking close.
Subject: "Updated [deliverable] date: [new date]"

## 2. Saying no (scope, request, invitation)
1. Thanks + restate the request in their words (shows you understood).
2. Clear no in one sentence ("We won't be able to include X in this phase").
3. Short reason if it helps them (capacity, policy), never three reasons.
4. Alternative: later date, smaller version, paid change request, someone else.
Subject: keep the thread subject.

## 3. Follow-up (no reply)
1. One line linking to the previous message (date + topic).
2. Make it easier: a yes/no question, two options, or a default ("If I don't hear back by Thu, I'll proceed with option A").
3. Optional new value: a new fact, a deadline that is real.
Cadence suggestion: 3, 7 and 14 business days; third follow-up closes the loop politely ("I'll assume this isn't a priority now").

## 4. Request / ask for help
1. The ask in sentence one, sized (time needed, by when).
2. Why them (specific).
3. Everything they need to say yes without replying with questions (links, context, draft text).
4. Easy out ("No worries if the timing doesn't work").

## 5. Introduction (double opt-in)
To the connector first: short forwardable blurb (who, why the intro helps the other person, one link). After opt-in: intro email naming both people, one line each on why they should talk, connector steps out ("moving myself to BCC").

## 6. Complaint / escalation
1. What happened (dated facts, reference numbers).
2. Impact on you (money, time, customers).
3. What you have already tried.
4. The specific resolution requested and the date.
5. Next step if unresolved (escalation path), stated neutrally.

## 7. Apology (your mistake)
1. Name the mistake specifically.
2. Impact on them, acknowledged.
3. Fix already done + prevention.
4. No "if anyone was offended", no over-apology loops.

## 8. Price increase
1. What changes, how much, from when (give at least the contractual notice).
2. Why (what improved, cost changes) in two sentences.
3. What stays the same; options (annual lock-in at current price, downgrade path).
4. Contact for questions.

## 9. Cold outreach (B2B)
1. Personal first line based on something real and recent about them.
2. One-sentence problem/value for their role.
3. Proof in one line (customer like them, result).
4. Low-friction ask (reply, 15 minutes, a resource).
Under ~100 words; no attachments; respect anti-spam and data protection rules in their country.

## 10. Negotiation reply
1. Acknowledge their position.
2. Your anchor with the rationale.
3. What you can give (and what you need in return): trade, never concede for free.
4. Proposed next step.

## Tone dials
| Dial | Warmer | More direct |
|---|---|---|
| Opening | "Thanks for the quick turnaround on..." | Start with the point |
| Ask | "Would you be able to..." | "Please confirm by..." |
| Refusal | "Unfortunately we can't..." + alternative | "We can't..." + alternative |
| Close | "Happy to talk it through." | "Next step: ..." |
` },
    ],
  },
];

export default skills;
