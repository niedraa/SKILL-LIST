import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "sql-query-optimizer",
    title: "SQL Query Optimizer",
    category: "data-analytics",
    tagline: "Turn slow, sprawling SQL into fast, readable queries backed by EXPLAIN evidence and the right indexes.",
    description:
      "Diagnoses and rewrites slow SQL for PostgreSQL, MySQL, BigQuery and Snowflake. Reads EXPLAIN / EXPLAIN ANALYZE output, finds the real bottleneck (scans, bad joins, sorts, spills), proposes indexes and query rewrites, and proves the gain. Use when the user asks to optimize, speed up, tune or review a SQL query, explain a query plan, or asks why a query is slow or expensive.",
    tools: ["PostgreSQL", "MySQL", "BigQuery", "Snowflake"],
    tags: ["sql", "performance", "query plan", "indexing", "postgres", "bigquery"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Annotated diagnosis of the query plan with the true bottleneck",
      "Rewritten query with every change justified",
      "Index / clustering recommendations with write-cost trade-offs",
      "Before/after verification checklist with the exact commands to run",
    ],
    examplePrompts: [
      "This Postgres query takes 14 seconds, here is the EXPLAIN ANALYZE — what's wrong?",
      "Our BigQuery dashboard query scans 2 TB a day. Can you make it cheaper?",
      "Review this SQL for performance before I ship it to production.",
    ],
    publishedAt: "2026-01-08",
    featured: true,
    body: `# SQL Query Optimizer

Make a slow or expensive query fast and cheap, with evidence. Never guess: every recommendation must point at a line of the plan, a statistic, or a measurable cost.

## When to use
- A query is slow, times out, or locks tables.
- A warehouse query (BigQuery, Snowflake) costs too much because of bytes scanned or credits used.
- The user pastes an EXPLAIN / EXPLAIN ANALYZE / query profile and asks what it means.
- Code review of SQL before it hits production.

## Inputs to gather
Ask only for what is missing:
1. Engine and version (PostgreSQL 16, MySQL 8.0, BigQuery, Snowflake...). Optimizer behaviour differs.
2. The full query text, including CTEs and parameter values used in the slow run.
3. The plan: \`EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)\` for Postgres, \`EXPLAIN ANALYZE\` for MySQL 8.0.18+, the Execution details tab for BigQuery, the Query Profile for Snowflake.
4. Table sizes (row counts), existing indexes (\`\\d table\` in psql, \`SHOW INDEX FROM t\` in MySQL), partitioning and clustering keys.
5. The target: latency (p95 in ms), cost (bytes scanned), or concurrency.

If no plan is available, still give a ranked list of hypotheses, then the exact command to confirm each.

## Workflow
1. **Restate intent.** Summarize in one sentence what the query should return. Bugs (fan-out joins, accidental cross joins, DISTINCT hiding duplicates) are often the real performance problem.
2. **Read the plan bottom-up.** For each node note: operation, estimated rows, actual rows, loops, time, buffers. Flag:
   - Estimate vs actual off by more than 10x: stale statistics or correlated predicates. Fix: \`ANALYZE table;\`, extended statistics (\`CREATE STATISTICS ... (dependencies)\` in Postgres).
   - Seq Scan on a large table returning under ~5% of rows: missing or unusable index.
   - Nested Loop with a large outer side (loops in the thousands) over a non-indexed inner: needs an index on the join key or a hash join.
   - Sort / Hash with "external merge" or "Disk:": raise \`work_mem\` for the session or reduce the rows before sorting.
   - Rows Removed by Filter far larger than rows returned: predicate is not sargable or index is wrong.
3. **Check sargability.** Rewrite predicates so the indexed column stands alone:
   - \`WHERE date(created_at) = '2026-01-01'\` becomes \`WHERE created_at >= '2026-01-01' AND created_at < '2026-01-02'\`.
   - \`WHERE lower(email) = ...\` needs an expression index or a citext column.
   - \`WHERE col + 1 > 10\` becomes \`WHERE col > 9\`.
   - Leading wildcard \`LIKE '%abc'\` cannot use a b-tree; use trigram (\`pg_trgm\` GIN) or full-text search.
   - Implicit casts (comparing varchar to integer) disable indexes in MySQL; match types.
4. **Design indexes deliberately.**
   - Composite order: equality columns first, then the range column, then columns for ORDER BY. Add INCLUDE columns (Postgres 11+) for index-only scans.
   - Partial indexes for hot subsets: \`CREATE INDEX ... WHERE status = 'open'\`.
   - Each index costs writes and storage. On write-heavy tables (more than ~1k writes/s) state the trade-off explicitly.
   - Production DDL: \`CREATE INDEX CONCURRENTLY\` (Postgres) or \`ALGORITHM=INPLACE, LOCK=NONE\` (MySQL).
5. **Rewrite the query.** Common wins, in order of frequency:
   - Aggregate before joining (pre-aggregate the many side in a CTE or subquery).
   - Replace \`IN (SELECT ...)\` on huge sets with \`EXISTS\` when the planner chooses poorly; replace \`NOT IN\` with \`NOT EXISTS\` (also fixes NULL semantics).
   - Replace correlated subqueries in SELECT with a join or a window function.
   - Keyset pagination (\`WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 50\`) instead of large OFFSETs.
   - Remove \`SELECT *\`; on columnar warehouses it is the number one cost driver.
   - Replace \`DISTINCT\` used to hide a fan-out with the correct join condition.
   - \`UNION\` to \`UNION ALL\` when duplicates are impossible.
   - \`WHERE a = $1 OR b = $2\` on two different indexed columns: rewrite as two indexed queries joined with \`UNION\` (Postgres can sometimes BitmapOr, MySQL often cannot).
   - Top-N per group ("latest 3 orders per customer"): \`CROSS JOIN LATERAL (SELECT ... WHERE o.customer_id = c.id ORDER BY created_at DESC LIMIT 3)\` backed by an index on \`(customer_id, created_at DESC)\` beats \`ROW_NUMBER()\` over the whole table when groups are few relative to rows.
   - Generic plans for prepared statements (Postgres): if a parameterized query is slow but the literal version is fast, compare \`EXPLAIN (ANALYZE) EXECUTE stmt(...)\` after 5+ executions; skewed values may need \`plan_cache_mode = force_custom_plan\` for that query.
6. **Warehouse specifics.**
   - BigQuery: filter on the partition column with constant expressions so pruning happens; cluster on high-cardinality filter columns; avoid \`SELECT *\`; use \`APPROX_COUNT_DISTINCT\` where exactness is unnecessary; materialize repeated CTEs (BigQuery may re-evaluate a CTE each time it is referenced).
   - Snowflake: check "Partitions scanned vs total" in the profile; consider a clustering key when pruning is poor; watch "Bytes spilled to remote storage" (scale warehouse or reduce data).
7. **Decide what "fast enough" means.** Optimize by total cost, not by the single slowest run: \`pg_stat_statements\` ordered by \`total_exec_time\` often shows a 20 ms query called 2 million times a day is a bigger target than a 14 s monthly report.
8. **Verify.** Re-run the plan, compare actual time, rows and buffers. Confirm the result set is identical: \`(SELECT * FROM old EXCEPT SELECT * FROM new)\` both ways, or compare counts and checksums.

## Output format
\`\`\`
## Diagnosis
Bottleneck: <node + evidence line from the plan>
Secondary issues: <bullets>

## Rewritten query
<sql>

## Changes and why
| # | Change | Evidence | Expected effect |

## Index / storage recommendations
<DDL, with write-cost note>

## Verify
<exact commands, expected plan shape>
\`\`\`

## Quality checklist
- Every claim cites a plan node, statistic or documented engine behaviour.
- Result equivalence is addressed (NULLs, duplicates, ordering).
- DDL is safe for production (concurrent / online variants).
- Engine-specific syntax matches the stated engine and version.
- Expected improvement is phrased as a hypothesis until measured.

## Pitfalls to avoid
- Recommending an index for every column in WHERE. Prefer one well-ordered composite index.
- Quoting EXPLAIN costs as milliseconds; costs are arbitrary units.
- Testing on a warm cache only; report cold and warm when it matters.
- Adding optimizer hints before fixing statistics and sargability.
- Changing semantics silently (LEFT JOIN turned into INNER JOIN by a WHERE on the right table).

See \`references/plan-reading-cheatsheet.md\` for node-by-node interpretation.

## Example
Input (PostgreSQL 16, \`orders\` 18M rows, p95 target 200 ms):
\`\`\`
SELECT * FROM orders WHERE date(created_at) = '2026-03-01' AND status = 'paid' ORDER BY created_at DESC LIMIT 50;
Limit (actual time=14210..14212 rows=50)
  -> Sort (Sort Method: top-N heapsort Memory: 98kB) (actual time=14190..14201 rows=50)
     -> Seq Scan on orders (actual time=0.04..14102 rows=61204) Buffers: shared read=1210440 Filter: ((status = 'paid') AND (date(created_at) = '2026-03-01'))
        Rows Removed by Filter: 17938796
\`\`\`
Expected output (beginning):
\`\`\`
## Diagnosis
Bottleneck: Seq Scan on orders — 17.9M rows removed by filter to return 61k (0.3%); the predicate wraps created_at in date(), so no index on created_at can be used.
Secondary issues: 61k rows sorted to keep 50; SELECT * reads every column (blocks index-only scans).

## Rewritten query
SELECT id, customer_id, total, created_at FROM orders
WHERE created_at >= '2026-03-01' AND created_at < '2026-03-02' AND status = 'paid'
ORDER BY created_at DESC LIMIT 50;

## Index / storage recommendations
CREATE INDEX CONCURRENTLY orders_status_created_idx ON orders (status, created_at DESC) INCLUDE (customer_id, total);
-- equality column first, range/sort column second: the LIMIT 50 is read straight off the index, no sort.
\`\`\`
`,
    files: [
      {
        path: "references/plan-reading-cheatsheet.md",
        content: `# Query plan reading cheatsheet

## PostgreSQL nodes
| Node | Fine when | Problem when | Usual fix |
|---|---|---|---|
| Seq Scan | Small table or most rows needed | Large table, few rows returned | Index on filter column(s); sargable predicate |
| Index Scan | Selective predicate | Many loops, random I/O on huge range | Composite index, covering index (INCLUDE) |
| Index Only Scan | Always good | Heap Fetches high | VACUUM to update the visibility map |
| Bitmap Heap Scan | Medium selectivity | Lossy blocks / recheck heavy | More work_mem, better index |
| Nested Loop | Small outer, indexed inner | Outer has thousands of rows, inner unindexed | Index on inner join key, check estimates |
| Hash Join | Large equi-joins | Batches greater than 1 (spilling) | Raise work_mem, reduce input rows |
| Merge Join | Pre-sorted inputs | Extra Sort nodes before it | Index matching join order |
| Sort | Small input | "external merge Disk:" | work_mem, index for ORDER BY, LIMIT earlier |
| HashAggregate | Few groups | Spills to disk | Pre-filter, work_mem |

## Useful commands
\`\`\`sql
EXPLAIN (ANALYZE, BUFFERS, SETTINGS, FORMAT TEXT) SELECT ...;
SELECT relname, n_live_tup, last_analyze, last_autoanalyze FROM pg_stat_user_tables ORDER BY n_live_tup DESC;
SELECT query, calls, mean_exec_time, total_exec_time FROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 20;
SET LOCAL work_mem = '256MB';
CREATE STATISTICS orders_dep (dependencies) ON country, region FROM orders; ANALYZE orders;
\`\`\`

## MySQL 8
\`\`\`sql
EXPLAIN ANALYZE SELECT ...;
EXPLAIN FORMAT=TREE SELECT ...;
SHOW INDEX FROM orders;
ANALYZE TABLE orders;
\`\`\`
"type" column worst to best: ALL, index, range, ref, eq_ref, const.
"Using filesort" or "Using temporary" in Extra are signals to look at ORDER BY / GROUP BY indexes.

## BigQuery
- Check "Bytes processed" before running (dry run): \`bq query --dry_run --use_legacy_sql=false 'SELECT ...'\`.
- Partition filter must be on the partitioning column directly.
- In the execution graph, look for stages with high "Records written" relative to input (fan-out) and "Wait" vs "Compute" time skew (data skew on a join key).

## Snowflake
- Query Profile: "Partitions scanned" vs "Partitions total" (pruning), "Bytes spilled to local/remote storage", "Exploding join" warnings.
- \`SELECT SYSTEM$CLUSTERING_INFORMATION('db.schema.table', '(col)');\`
`,
      },
    ],
  },
  {
    slug: "pandas-data-cleaning-pipeline",
    title: "Pandas Data Cleaning Pipeline",
    category: "data-analytics",
    tagline: "Messy CSV in, analysis-ready dataset out — with a reproducible script and a cleaning log you can audit.",
    description:
      "Builds a reproducible pandas cleaning pipeline for messy CSV or Excel data: profiling, type coercion, deduplication, missing values, outliers, string normalization, date parsing and validation, with a change log for every step. Use when the user asks to clean, tidy, normalize, deduplicate or prepare a dataset, fix messy spreadsheet data, or make data analysis-ready in Python.",
    tools: ["Python", "pandas", "Jupyter"],
    tags: ["pandas", "data cleaning", "python", "etl", "data quality"],
    level: "beginner",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Data quality profile of the raw file",
      "Reproducible clean_data.py tailored to the dataset",
      "Clean output file (CSV or Parquet) with enforced dtypes",
      "Cleaning log listing every transformation and rows affected",
    ],
    examplePrompts: [
      "Clean this customers.csv — duplicate emails, mixed date formats, prices stored as text.",
      "Write a pandas script that prepares our Shopify export for analysis.",
      "My Excel file has merged headers and blank rows, make it tidy.",
    ],
    publishedAt: "2026-01-21",
    featured: true,
    body: `# Pandas Data Cleaning Pipeline

Turn a messy tabular file into a tidy, typed, validated dataset, and leave behind a script that reproduces it exactly. Cleaning decisions are analysis decisions: log them.

## When to use
- CSV / Excel exports from CRMs, e-commerce platforms, surveys or spreadsheets.
- Data with mixed types, inconsistent categories, duplicates, broken dates, or text-encoded numbers.
- Before any analysis, dashboard or model where garbage in means garbage out.

## Inputs to gather
1. The file (or the first 50 rows plus \`df.dtypes\` and \`df.shape\` if it is private or large).
2. What one row represents (the grain): an order, a customer, an order line?
3. The primary key, or the columns that should make a row unique.
4. Downstream use: BI tool, modelling, reporting. This decides how to treat missing values and outliers.
5. Any business rules (prices must be positive, country must be ISO-2, dates after 2020...).

## Workflow
1. **Profile first, change nothing.** Run \`scripts/clean_data.py --profile-only\` (or the equivalent in a notebook). Report: shape, dtypes, null % per column, unique counts, top values, numeric min/max, suspected types (numbers stored as strings, dates stored as strings).
2. **Fix structure.**
   - Header row not on line 1: use \`skiprows\` / \`header=\`.
   - Normalize column names to snake_case, strip whitespace, de-duplicate names.
   - Drop fully empty rows and columns; log counts.
   - Wide to long (\`melt\`) when months or questions are spread across columns.
3. **Coerce types explicitly.**
   - Numbers: strip currency symbols, thousands separators and spaces; handle European decimals (\`1.234,56\`) by detecting the pattern per column, never globally. Use \`pd.to_numeric(errors="coerce")\` and log how many values became NaN that were not empty before.
   - Dates: \`pd.to_datetime(format=...)\` when the format is known; otherwise detect day-first vs month-first by checking values where the first part exceeds 12. Never let ambiguous dates be guessed silently; report them.
   - Accounting negatives \`(1,234.50)\` and trailing minus signs are negative numbers, not text; percentages ("12%") need a decision: store 12 or 0.12, and say which in the column name (\`discount_pct\`).
   - Booleans: map yes/no/y/n/true/false/1/0 case-insensitively.
   - Categories: lowercase + strip, then map known variants ("U.S.", "usa", "United States" to "US"). Convert low-cardinality columns to \`category\` dtype.
   - IDs: keep as strings (leading zeros, long numbers lose precision as floats).
4. **Deduplicate.** Normalize before you deduplicate (trimmed, lowercased emails; phone numbers stripped to digits with country code), otherwise "Jane@X.com " and "jane@x.com" survive as two customers. First exact duplicates, then duplicates on the business key. When key-duplicates disagree, keep the most recent (by an updated_at column) or the most complete row, and log the rule.
5. **Missing values.** Decide per column, never blanket \`fillna(0)\`:
   - Missing because "not applicable": leave NaN or use an explicit category "none".
   - Missing at random, less than 5% and used for modelling: median/mode imputation with an \`_was_missing\` flag column.
   - Key or target columns missing: drop the row and log it.
6. **Outliers.** Flag, do not delete, unless they are impossible (negative age, price over business maximum). Use IQR (Q1 - 1.5 IQR, Q3 + 1.5 IQR) for symmetric-ish data and percentiles (p0.5 / p99.5) for skewed data. Add an \`is_outlier_<col>\` boolean.
7. **Validate.** Assert the rules: unique key, non-null required columns, ranges, allowed values. The script must exit non-zero if a rule fails so it can run in CI or a scheduler.
8. **Write outputs.** Parquet (keeps dtypes) plus CSV if the user needs Excel. Write the cleaning log as Markdown.

## Using the bundled script
\`scripts/clean_data.py\` is a tested, generic pipeline. It reads every column as text first (so IDs keep leading zeros), normalizes headers and null tokens ("N/A", "NULL", "-"), auto-detects identifiers, booleans, dates and numbers for columns you did not configure, and writes a numbered cleaning log. Put dataset-specific rules in a JSON config instead of editing code (keys are listed in the script header; column names are the snake_case names shown by \`--profile-only\`):
\`\`\`bash
python scripts/clean_data.py input.csv --profile-only
python scripts/clean_data.py input.csv --out clean.parquet --log cleaning_log.md --config config.json
\`\`\`
Exit code 1 means a validation rule failed (key not unique, required nulls, out-of-range values): the outputs are still written so you can inspect them, but do not hand them over until the rule passes or the user accepts the exception. Use \`--no-auto\` when the automatic type detection guesses wrong and list every column explicitly. Requires pandas 2.x (and pyarrow for Parquet).

## Output format
1. Profile summary table (column, dtype before, dtype after, null % before/after, notes).
2. The tailored script.
3. Cleaning log: numbered steps, each with rows affected.
4. Open questions for the user (ambiguous dates, unknown category values).

## Quality checklist
- Row count before and after is reported, with every dropped row explained.
- No silent type coercion: coerced-to-NaN counts are logged.
- IDs preserved as strings; no scientific notation in exports.
- The script is idempotent: running it twice yields the same output.
- Validation assertions exist and fail loudly.

## Pitfalls to avoid
- Using \`inplace=True\` chains that make the pipeline hard to read; prefer method chaining or explicit reassignments.
- Imputing before splitting train/test for modelling (leakage).
- Stripping accents or case from names that are proper nouns used for display.
- Reading Excel without \`dtype=str\` for ID columns.
- Fixing data by hand in Excel after the script: put every fix in code.

## Example
Input: \`orders_export.csv\` (6 rows) with headers \`Order ID, Customer Email, Order Date, Total Price, Country, Is Gift, updated_at\`, values like \`00123\`, \`31/01/2026\`, \`"1.234,56"\`, \`$45.00\`, \`USA\` / \`united states\`, one blank row and one order exported twice.

Expected output (beginning):
\`\`\`
| column | dtype before | dtype after | null % before -> after | notes |
| order_id | text | string | 16.7 -> 0 | leading zeros kept (00123) — never cast to int |
| order_date | text | datetime | 16.7 -> 20 | day-first detected (31/01); 1 value "not a date" -> NaT, listed below |
| total_price | text | Float64 | 33.3 -> 25 | "1.234,56" read as 1234.56 (European format detected per value) |

Cleaning log
1. Normalized 7 column names to snake_case; null tokens -> NA
2. Dropped 1 empty row
3. Removed 1 duplicate on key [order_id] (kept latest updated_at)
4. Validation FAILED: total_price has 1 value outside [0, 10000] (order 00126 = 99999) -> confirm with the user before excluding
Rows: 6 -> 4
\`\`\`
`,
    files: [
      {
        path: "scripts/clean_data.py",
        content: `#!/usr/bin/env python3
"""Generic, reproducible pandas cleaning pipeline with a cleaning log.

Usage:
    python clean_data.py input.csv --profile-only
    python clean_data.py input.csv --out clean.parquet --log cleaning_log.md [--config config.json] [--no-auto]

Everything is read as text first, then coerced explicitly, so IDs keep leading zeros and
nothing is silently converted. Column names in the config are the snake_case names
(as printed by --profile-only). Columns not mentioned in the config are type-detected
automatically (disable with --no-auto). Requires pandas>=2.0 (pyarrow for .parquet).

config.json example:
{
  "key_columns": ["order_id"], "recency_column": "updated_at",
  "id_columns": ["order_id"], "numeric_columns": ["total_price"],
  "date_columns": ["order_date"], "dayfirst": null,
  "boolean_columns": ["is_gift"],
  "category_maps": {"country": {"usa": "US", "united states": "US", "fr": "FR", "france": "FR"}},
  "required_columns": ["order_id"], "ranges": {"total_price": [0, 10000]},
  "outlier_columns": ["total_price"]
}
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

import pandas as pd

CONFIG: dict = {
    "key_columns": [],        # empty = exact duplicates only
    "recency_column": None,   # keep the latest row per key when set
    "id_columns": [],         # kept as strings
    "numeric_columns": [],    # currency symbols / thousands separators stripped
    "date_columns": [],
    "dayfirst": None,         # True/False/None (None = detect per column)
    "boolean_columns": [],
    "category_maps": {},      # {"country": {"usa": "US"}} keys are lowercase
    "required_columns": [],   # rows missing these are dropped (and logged)
    "ranges": {},             # {"price": [0, 100000]} -> validation errors
    "outlier_columns": [],    # flagged with the IQR rule, never removed
}
NULL_TOKENS = {"", "nan", "null", "none", "n/a", "na", "-", "#n/a"}
TRUTHY = {"true", "yes", "y", "1", "t", "oui"}
FALSY = {"false", "no", "n", "0", "f", "non"}
log: list[str] = []


def note(msg: str) -> None:
    log.append(msg)
    print(f"- {msg}")


def snake(name: str) -> str:
    name = re.sub(r"([a-z0-9])([A-Z])", r"\\1_\\2", str(name).strip())
    name = re.sub(r"[^0-9a-zA-Z]+", "_", name)
    return re.sub(r"_+", "_", name).strip("_").lower() or "col"


def read_any(path: Path) -> pd.DataFrame:
    if path.suffix.lower() in {".xlsx", ".xls"}:
        return pd.read_excel(path, dtype=str)
    return pd.read_csv(path, dtype=str, keep_default_na=False, encoding_errors="replace")


NUM_RE = re.compile(r"^[-+]?\\(?[$€£]?\\s?\\d[\\d\\s.,']*\\)?%?$")


def numeric_share(s: pd.Series) -> float:
    v = s.dropna().astype(str).str.strip()
    return float(v.str.match(NUM_RE).mean()) if len(v) else 0.0


def to_number(s: pd.Series) -> pd.Series:
    t = s.astype("string").str.strip()
    neg = t.str.match(r"^\\(.*\\)$", na=False)  # accounting negatives (123.45)
    t = t.str.replace(r"[\\s$€£%'()+]", "", regex=True)
    euro = t.str.contains(r"^-?\\d{1,3}(?:\\.\\d{3})*,\\d+$|^-?\\d+,\\d{1,2}$", na=False)
    t = t.where(~euro, t.str.replace(".", "", regex=False).str.replace(",", ".", regex=False))
    t = t.str.replace(",", "", regex=False)
    out = pd.to_numeric(t, errors="coerce")
    return out.where(~neg, -out)


def detect_dayfirst(s: pd.Series) -> bool:
    parts = s.dropna().astype(str).str.extract(r"^(\\d{1,2})[/.-](\\d{1,2})[/.-]")
    first = pd.to_numeric(parts[0], errors="coerce")
    second = pd.to_numeric(parts[1], errors="coerce")
    return bool((first > 12).sum() > (second > 12).sum())


def date_share(s: pd.Series) -> float:
    v = s.dropna().astype(str)
    v = v[v.str.contains(r"\\d{1,4}[/.-]\\d{1,2}[/.-]\\d{1,4}", regex=True)]
    return len(v) / max(1, s.notna().sum())


def auto_detect(df: pd.DataFrame, cfg: dict) -> None:
    mentioned = set().union(*[set(cfg[k]) for k in ("id_columns", "numeric_columns", "date_columns", "boolean_columns")],
                            cfg["category_maps"].keys())
    for c in df.columns:
        if c in mentioned or df[c].notna().sum() == 0:
            continue
        v = df[c].dropna().astype(str).str.strip()
        low = set(v.str.lower().unique())
        if re.search(r"(^|_)(id|uuid|sku|code|zip|postcode|phone)($|_)", c) or v.str.match(r"^0\\d+$").any():
            cfg["id_columns"].append(c)
            note(f"{c}: auto-detected as identifier (kept as text)")
        elif low <= TRUTHY | FALSY and len(low) <= 4:
            cfg["boolean_columns"].append(c)
            note(f"{c}: auto-detected as boolean")
        elif date_share(df[c]) >= 0.8:
            cfg["date_columns"].append(c)
            note(f"{c}: auto-detected as date")
        elif numeric_share(df[c]) >= 0.9:
            cfg["numeric_columns"].append(c)
            note(f"{c}: auto-detected as numeric")


def profile(df: pd.DataFrame) -> pd.DataFrame:
    rows = []
    for c in df.columns:
        s = df[c]
        vc = s.value_counts(dropna=True)
        rows.append({
            "column": c,
            "null_pct": round(s.isna().mean() * 100, 1),
            "unique": int(s.nunique(dropna=True)),
            "top": vc.index[0] if len(vc) else None,
            "numeric_like_pct": round(numeric_share(s) * 100, 1),
            "date_like_pct": round(date_share(s) * 100, 1),
            "leading_zeros": bool(s.dropna().astype(str).str.match(r"^0\\d+$").any()),
        })
    return pd.DataFrame(rows)


def normalize(df: pd.DataFrame) -> pd.DataFrame:
    df = df.rename(columns=snake)
    counts: dict[str, int] = {}
    cols = []
    for c in df.columns:
        counts[c] = counts.get(c, 0) + 1
        cols.append(c if counts[c] == 1 else f"{c}_{counts[c]}")
    df.columns = cols
    for c in df.columns:
        s = df[c].astype("string").str.strip()
        df[c] = s.mask(s.str.lower().isin(NULL_TOKENS))
    return df


def clean(df: pd.DataFrame, cfg: dict, auto: bool) -> pd.DataFrame:
    n0 = len(df)
    df = normalize(df)
    note(f"Normalized {len(df.columns)} column names to snake_case; null tokens {sorted(NULL_TOKENS - {''})} -> NA")
    before = df.shape
    df = df.dropna(how="all").dropna(axis=1, how="all")
    note(f"Dropped {before[0] - df.shape[0]} empty rows and {before[1] - df.shape[1]} empty columns")
    if auto:
        auto_detect(df, cfg)

    for c in cfg["numeric_columns"]:
        if c in df:
            had = int(df[c].notna().sum())
            df[c] = to_number(df[c])
            note(f"{c}: numeric ({had - int(df[c].notna().sum())} non-empty values unparseable -> NaN)")
    for c in cfg["date_columns"]:
        if c in df:
            dayfirst = cfg["dayfirst"] if cfg["dayfirst"] is not None else detect_dayfirst(df[c])
            had = int(df[c].notna().sum())
            df[c] = pd.to_datetime(df[c], errors="coerce", dayfirst=dayfirst, format="mixed")
            note(f"{c}: dates parsed (dayfirst={dayfirst}); {had - int(df[c].notna().sum())} unparseable -> NaT")
    for c in cfg["boolean_columns"]:
        if c in df:
            low = df[c].str.lower()
            df[c] = low.map(lambda v: True if v in TRUTHY else (False if v in FALSY else pd.NA)).astype("boolean")
            note(f"{c}: mapped to boolean")
    for c, mapping in cfg["category_maps"].items():
        if c in df:
            low = df[c].str.lower()
            mapped = low.map(lambda v: mapping.get(v, v) if isinstance(v, str) else v)
            note(f"{c}: {int((mapped != low).fillna(False).sum())} values remapped; unmapped values: "
                 f"{sorted(set(mapped.dropna()) - set(mapping.values()))[:10]}")
            df[c] = mapped.astype("category")

    for c in cfg["required_columns"]:
        if c in df:
            n = len(df)
            df = df[df[c].notna()]
            note(f"Dropped {n - len(df)} rows missing required column {c}")
    n = len(df)
    df = df.drop_duplicates()
    note(f"Removed {n - len(df)} exact duplicate rows")
    keys = [k for k in cfg["key_columns"] if k in df]
    if keys:
        n = len(df)
        rc = cfg["recency_column"]
        if rc and rc in df:
            df = df.sort_values(rc, kind="stable").drop_duplicates(subset=keys, keep="last")
            rule = f"latest {rc}"
        else:
            df = (df.assign(_filled=df.notna().sum(axis=1)).sort_values("_filled", kind="stable")
                    .drop_duplicates(subset=keys, keep="last").drop(columns="_filled"))
            rule = "most complete row"
        note(f"Removed {n - len(df)} duplicates on key {keys} (kept {rule})")
    for c in cfg["outlier_columns"]:
        if c in df and pd.api.types.is_numeric_dtype(df[c]):
            q1, q3 = df[c].quantile([0.25, 0.75])
            iqr = q3 - q1
            flag = ((df[c] < q1 - 1.5 * iqr) | (df[c] > q3 + 1.5 * iqr)).fillna(False)
            df[f"is_outlier_{c}"] = flag
            note(f"{c}: flagged {int(flag.sum())} IQR outliers (kept)")
    note(f"Rows: {n0} -> {len(df)}")
    return df.reset_index(drop=True)


def validate(df: pd.DataFrame, cfg: dict) -> list[str]:
    errors = []
    keys = [k for k in cfg["key_columns"] if k in df]
    if keys and df.duplicated(subset=keys).any():
        errors.append(f"Key {keys} is not unique")
    for c in cfg["required_columns"]:
        if c in df and df[c].isna().any():
            errors.append(f"Required column {c} has nulls")
    for c, (lo, hi) in cfg["ranges"].items():
        if c in df:
            bad = int(((df[c] < lo) | (df[c] > hi)).sum())
            if bad:
                errors.append(f"{c}: {bad} values outside [{lo}, {hi}]")
    return errors


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("input", type=Path)
    ap.add_argument("--out", type=Path, default=Path("clean.parquet"))
    ap.add_argument("--log", type=Path, default=Path("cleaning_log.md"))
    ap.add_argument("--config", type=Path)
    ap.add_argument("--profile-only", action="store_true")
    ap.add_argument("--no-auto", action="store_true", help="only apply types listed in the config")
    args = ap.parse_args()

    cfg = {k: (v.copy() if isinstance(v, (list, dict)) else v) for k, v in CONFIG.items()}
    if args.config:
        user = json.loads(args.config.read_text())
        unknown = set(user) - set(cfg)
        if unknown:
            print(f"Unknown config keys: {sorted(unknown)}", file=sys.stderr)
            return 2
        cfg.update(user)

    raw = read_any(args.input)
    print(f"Loaded {args.input}: {raw.shape[0]} rows x {raw.shape[1]} cols")
    if args.profile_only:
        print(profile(normalize(raw.copy())).to_string(index=False))
        return 0

    df = clean(raw, cfg, auto=not args.no_auto)
    errors = validate(df, cfg)
    if args.out.suffix == ".parquet":
        df.to_parquet(args.out, index=False)
    else:
        df.to_csv(args.out, index=False, date_format="%Y-%m-%d")
    report = "# Cleaning log\\n\\n" + "\\n".join(f"{i}. {m}" for i, m in enumerate(log, 1))
    report += ("\\n\\n## Validation errors\\n" + "\\n".join(f"- {e}" for e in errors)) if errors else "\\n\\nValidation: all rules passed"
    args.log.write_text(report + "\\n")
    print(f"Wrote {args.out} and {args.log}")
    if errors:
        print("VALIDATION FAILED:\\n" + "\\n".join(errors), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
`,
      },
    ],
  },
  {
    slug: "cohort-retention-analysis",
    title: "Cohort & Retention Analysis",
    category: "data-analytics",
    tagline: "Build retention triangles, spot where users churn and explain why — in SQL or pandas.",
    description:
      "Builds cohort retention analyses from event or order data: defines cohorts and activity correctly, produces retention triangles and curves, revenue retention (NRR/GRR), and segment comparisons, then writes an insight summary. Use when the user asks for cohort analysis, retention curves, churn by signup month, a retention heatmap, customer lifetime patterns, or N-day retention.",
    tools: ["Python", "pandas", "SQL", "BigQuery", "Looker Studio"],
    tags: ["cohort", "retention", "churn", "saas metrics", "pandas", "sql"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Retention triangle (counts and percentages) as CSV",
      "Retention curve chart and heatmap",
      "Revenue retention (NRR / GRR) by cohort when revenue data exists",
      "Insight memo with segment comparisons and recommended next analyses",
      "Per-segment retention curves and cohort revenue retention CSVs from the bundled script",
    ],
    examplePrompts: [
      "Here's our orders table — build a monthly cohort retention heatmap.",
      "What is our D1, D7, D30 retention by acquisition channel?",
      "Write the SQL for weekly retention cohorts in BigQuery.",
    ],
    publishedAt: "2026-02-04",
    body: `# Cohort & Retention Analysis

Answer "do users stick around, and which ones?" with a correctly defined cohort analysis. Most retention mistakes are definition mistakes, so lock definitions before computing anything.

## When to use
- Product retention (D1/D7/D30, weekly or monthly active cohorts).
- E-commerce repeat purchase cohorts.
- SaaS logo and revenue retention (GRR, NRR).
- Comparing segments: channel, plan, country, first product, onboarding variant.

## Inputs to gather
1. Data shape: an events table (user_id, event_time, event_name) or orders table (customer_id, order_date, revenue).
2. Cohort definition: first seen, signup, first purchase, or first paid date.
3. Activity definition: any event, a key "value" event, a purchase, or being subscribed.
4. Period grain: day, week (ISO weeks, Monday start) or month.
5. Retention type (ask, default to classic):
   - **Classic (bounded)**: active in exactly period N.
   - **Rolling (unbounded)**: active in period N or any later period. Always higher; label clearly.
6. Segments to compare and the timezone of timestamps.

## Workflow
1. **Define the cohort.** cohort_period = truncated first qualifying date per user. Exclude test/internal accounts and users whose cohort is too young to observe period N (right-censoring).
2. **Compute period index.** period_number = number of whole periods between cohort_period and activity period. For months: \`(year_a - year_c) * 12 + (month_a - month_c)\`.
3. **Count distinct active users** per (cohort, period_number). Divide by cohort size (period 0 count when the cohort event is itself an activity; otherwise the cohort table count).
4. **Mask incomplete cells.** The last cohort's latest periods are not finished: leave them blank, never 0. The current calendar period is incomplete for everyone; exclude it.
5. **Visualize.**
   - Heatmap: rows = cohorts (oldest on top), columns = period_number, cells = %, sequential single-hue colour scale, annotate values.
   - Curves: one line per cohort or per segment, x = period_number, y = % retained. Use a weighted average curve as the headline.
6. **Read the shape.**
   - Curve flattens (plateau): product-market fit signal for that segment. Report the plateau level.
   - Curve keeps declining to zero: no habitual use.
   - Newer cohorts above older ones at the same age: improvements are working.
   - Smile curve (retention rises later): reactivation or seasonality; verify with event mix.
7. **Revenue retention (SaaS).** For each cohort: GRR = (starting MRR - churn - contraction) / starting MRR, capped at 100%. NRR = (starting MRR - churn - contraction + expansion) / starting MRR. Compute on the cohort of customers present at period start; new customers never enter the numerator.
8. **Separate mix shift from real change.** If the headline curve dropped, compare per-segment curves at the same period index before concluding the product got worse: when every segment is flat but the share of a low-retention segment grew (e.g. paid social after a campaign), the drop is a mix effect. Report both the blended and the per-segment numbers.
9. **Segment and test significance.** For two segments at a given period, a two-proportion z-test is adequate; flag differences on cohorts with under ~100 users as directional only.
10. **Write the memo** (format below).

## SQL template (BigQuery, monthly)
\`\`\`sql
WITH first_seen AS (
  SELECT user_id, DATE_TRUNC(MIN(DATE(event_time)), MONTH) AS cohort_month
  FROM \`project.dataset.events\`
  GROUP BY user_id
),
activity AS (
  SELECT DISTINCT user_id, DATE_TRUNC(DATE(event_time), MONTH) AS activity_month
  FROM \`project.dataset.events\`
  WHERE event_name IN ('core_action')
)
SELECT
  f.cohort_month,
  DATE_DIFF(a.activity_month, f.cohort_month, MONTH) AS period_number,
  COUNT(DISTINCT a.user_id) AS active_users,
  ANY_VALUE(c.cohort_size) AS cohort_size,
  SAFE_DIVIDE(COUNT(DISTINCT a.user_id), ANY_VALUE(c.cohort_size)) AS retention
FROM first_seen f
JOIN activity a USING (user_id)
JOIN (SELECT cohort_month, COUNT(*) AS cohort_size FROM first_seen GROUP BY 1) c USING (cohort_month)
WHERE a.activity_month < DATE_TRUNC(CURRENT_DATE(), MONTH)
GROUP BY 1, 2
ORDER BY 1, 2;
\`\`\`
Postgres: replace DATE_TRUNC/DATE_DIFF with \`date_trunc('month', ...)\` and age arithmetic.

## pandas
Use \`scripts/cohort_retention.py\` (tested; pandas + numpy, matplotlib for the heatmap):
\`\`\`bash
python scripts/cohort_retention.py orders.csv --user customer_id --date order_date --freq M \\
  --out retention.csv --plot retention.png --revenue revenue --segment channel
\`\`\`
It excludes the current (incomplete) period, blanks cells that cannot be observed yet, prints the cohort-size-weighted curve with the number of cohorts behind each point, flags cohorts under 100 users, and with \`--revenue\` / \`--segment\` writes \`retention_revenue.csv\` (cohort revenue in period N / its period-0 revenue) and \`retention_segments.csv\` (one weighted curve per first-touch segment). Add \`--rolling\` for unbounded retention and \`--asof YYYY-MM-DD\` to reproduce a past report.

## Output format
\`\`\`
# Retention analysis — <product>, <date range>
Definitions: cohort = ..., activity = ..., grain = ..., type = classic|rolling
Headline: M1 retention X% (weighted), plateau at ~Y% from M<k>
## Triangle (attached CSV + heatmap)
## What changed across cohorts
## Segment comparison (table: segment, n, M1, M3, M6)
## Caveats (censoring, small cohorts, tracking changes)
## Recommended next questions
\`\`\`

## Quality checklist
- Definitions written at the top of the output.
- Incomplete periods are blank, not zero.
- Cohort sizes shown next to percentages.
- Weighted (not simple) average used for the headline curve.
- Classic vs rolling clearly labelled.

## Pitfalls to avoid
- Mixing timezones between cohort and activity dates.
- Counting events instead of distinct users.
- Including the current partial month.
- Comparing segments with very different cohort ages without aligning on period_number.
- Treating reactivated users as new cohorts.

## Example
Input: "Here's orders.csv (customer_id, order_date, revenue, channel) — monthly retention heatmap and whether paid ads customers stick."

Expected output (beginning):
\`\`\`
# Retention analysis — Shop orders, Jun 2025 to Nov 2026
Definitions: cohort = month of first order; activity = any order; grain = calendar month (UTC); type = classic
Headline: M1 repeat rate 39.2% (weighted over 17 cohorts), falling to 8.4% by M6 — no plateau yet, so repeat
purchasing is not habitual for most customers.

## Segment comparison
| first-touch channel | customers | M1 | M3 | M6 |
| ads      | 989  | 42.7% | 23.1% | 8.6% |
| organic  | 1003 | 35.4% | 24.7% | 8.9% |
| referral | 1008 | 39.7% | 24.9% | 7.8% |
Ads customers repeat more in M1 (+7.3 pts vs organic, two-proportion z-test p < 0.01) but the gap is gone by M3:
the early lift looks like discount-driven second orders, not loyalty. Check whether M1 orders used a promo code.
\`\`\`
`,
    files: [
      {
        path: "scripts/cohort_retention.py",
        content: `#!/usr/bin/env python3
"""Cohort retention triangle (+ optional revenue retention and segment curves).

python cohort_retention.py orders.csv --user customer_id --date order_date --freq M \\
    --out retention.csv --plot retention.png [--rolling] [--revenue revenue] [--segment channel] \\
    [--asof 2026-12-01]

freq: D (day), W (ISO week, Monday start), M (month).
--rolling   unbounded retention (active in period N or any later period)
--revenue   also writes <out>_revenue.csv: cohort revenue in period N / cohort revenue in period 0
--segment   column holding the user's segment; the value on the user's FIRST row is used
            (first-touch), and a weighted curve per segment is printed and saved to <out>_segments.csv
--asof      treat this date as "today" (default: today); the period containing it is excluded
Requires pandas, numpy (matplotlib for --plot).
"""
import argparse
from pathlib import Path

import numpy as np
import pandas as pd


def weighted_curve(pct: pd.DataFrame, sizes: pd.Series) -> pd.Series:
    out = {}
    for c in pct.columns:
        mask = pct[c].notna()
        if mask.any():
            w = sizes.reindex(pct.index)[mask]
            out[c] = float((pct.loc[mask, c] * w).sum() / w.sum())
    return pd.Series(out)


def triangle(df, user, current, rolling):
    active = df.drop_duplicates([user, "cohort", "n"])[[user, "cohort", "n"]]
    if rolling:
        last_n = active.groupby([user, "cohort"])["n"].max().reset_index()
        active = last_n.loc[last_n.index.repeat(last_n["n"] + 1)].copy()
        active["n"] = active.groupby([user, "cohort"]).cumcount()
    counts = active.groupby(["cohort", "n"])[user].nunique().unstack(fill_value=0)
    sizes = df.groupby("cohort")[user].nunique()
    pct = counts.div(sizes, axis=0).astype(float)
    for cohort in pct.index:  # blank (not zero) for periods not observable yet
        max_obs = (current - cohort).n - 1
        pct.loc[cohort, [c for c in pct.columns if c > max_obs]] = np.nan
    return pct, sizes


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--user", required=True)
    ap.add_argument("--date", required=True)
    ap.add_argument("--freq", default="M", choices=["D", "W", "M"])
    ap.add_argument("--out", default="retention.csv")
    ap.add_argument("--plot")
    ap.add_argument("--rolling", action="store_true", help="unbounded retention")
    ap.add_argument("--revenue")
    ap.add_argument("--segment")
    ap.add_argument("--asof")
    a = ap.parse_args()

    cols = [a.user, a.date] + [c for c in (a.revenue, a.segment) if c]
    df = pd.read_csv(a.path, usecols=cols)
    df[a.date] = pd.to_datetime(df[a.date], errors="coerce")
    bad = int(df[a.date].isna().sum())
    df = df.dropna(subset=[a.user, a.date])
    if bad:
        print(f"Dropped {bad} rows with unparseable dates")
    alias = {"D": "D", "W": "W-SUN", "M": "M"}[a.freq]
    df["period"] = df[a.date].dt.to_period(alias)
    df = df.sort_values(a.date)
    df["cohort"] = df.groupby(a.user)["period"].transform("min")
    df["n"] = (df["period"] - df["cohort"]).apply(lambda x: x.n)
    current = (pd.Timestamp(a.asof) if a.asof else pd.Timestamp.today()).to_period(alias)
    df = df[df["period"] < current]  # the current period is incomplete for everyone

    pct, sizes = triangle(df, a.user, current, a.rolling)
    out = pct.round(4)
    out.insert(0, "cohort_size", sizes)
    out.index = out.index.astype(str)
    out.to_csv(a.out)
    curve = weighted_curve(pct, sizes)
    print(("Rolling" if a.rolling else "Classic") + " retention, weighted by cohort size:")
    for k, v in curve.items():
        n_cohorts = int(pct[k].notna().sum())
        print(f"  {a.freq}{k}: {v:6.1%}  ({n_cohorts} cohorts)")
    small = sizes[sizes < 100]
    if len(small):
        print(f"Note: {len(small)} cohort(s) under 100 users — treat their cells as directional")
    print(f"Wrote {a.out}")
    stem = Path(a.out).with_suffix("")

    if a.revenue:
        rev = df.groupby(["cohort", "n"])[a.revenue].sum().unstack(fill_value=0.0)
        base = rev[0].replace(0, np.nan)
        rr = rev.div(base, axis=0)
        rr = rr.where(pct.reindex(columns=rr.columns).notna())
        rr.index = rr.index.astype(str)
        rr.round(4).to_csv(f"{stem}_revenue.csv")
        print(f"Wrote {stem}_revenue.csv (revenue in period N / period-0 revenue of the same cohort; "
              "values above 100% mean expansion outweighs churn)")

    if a.segment:
        first_seg = df.groupby(a.user)[a.segment].first()
        rows, n_users = {}, {}
        for seg, users in first_seg.groupby(first_seg):
            sub = df[df[a.user].isin(users.index)]
            p, s = triangle(sub, a.user, current, a.rolling)
            rows[seg] = weighted_curve(p, s)
            n_users[seg] = int(s.sum())
        seg_df = pd.DataFrame(rows).T
        seg_df.insert(0, "users", pd.Series(n_users))
        seg_df.to_csv(f"{stem}_segments.csv")
        show = [c for c in [1, 3, 6, 12] if c in seg_df.columns]
        print(f"Segment curves (first-touch {a.segment}):")
        print(seg_df[["users"] + show].to_string(formatters={c: (lambda x: f"{x:.1%}") for c in show}))
        print(f"Wrote {stem}_segments.csv")

    if a.plot:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt

        fig, ax = plt.subplots(figsize=(max(8, len(pct.columns) * 0.6), max(4, len(pct) * 0.35)))
        im = ax.imshow(pct.values, cmap="Greens", vmin=0, vmax=1, aspect="auto")
        ax.set_xticks(range(len(pct.columns)), [f"{a.freq}{c}" for c in pct.columns])
        ax.set_yticks(range(len(pct.index)), [f"{c} (n={sizes[c]})" for c in pct.index])
        for i in range(pct.shape[0]):
            for j in range(pct.shape[1]):
                v = pct.values[i, j]
                if not np.isnan(v):
                    ax.text(j, i, f"{v:.0%}", ha="center", va="center", fontsize=7, color="white" if v > 0.5 else "black")
        ax.set_title("Cohort retention" + (" (rolling)" if a.rolling else " (classic)"))
        fig.colorbar(im, ax=ax, format=lambda x, _: f"{x:.0%}")
        fig.tight_layout()
        fig.savefig(a.plot, dpi=160)
        print(f"Wrote {a.plot}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "ab-test-statistical-analyzer",
    title: "A/B Test Statistical Analyzer",
    category: "data-analytics",
    tagline: "Rigorous A/B test readouts: sample size, significance, confidence intervals and a clear ship / don't-ship call.",
    description:
      "Plans and analyzes A/B and multivariate experiments with real statistics: sample size and duration planning, sample ratio mismatch checks, two-proportion z-tests, Welch t-tests, confidence intervals, multiple-comparison corrections and guardrail metrics, ending in a decision memo. Use when the user asks if a test is significant, how long to run an experiment, how many users are needed, or to analyze A/B test results.",
    tools: ["Python", "SciPy", "Optimizely", "GrowthBook", "Statsig"],
    tags: ["ab testing", "statistics", "experimentation", "cro", "significance"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Pre-test plan with sample size, MDE and duration",
      "SRM check and validity report",
      "Effect estimates with confidence intervals for primary and guardrail metrics",
      "Decision memo: ship, iterate or stop, with rationale",
      "Revenue-metric readout with winsorized and CUPED estimates from per-user data",
    ],
    examplePrompts: [
      "Control: 10,412 visitors, 312 conversions. Variant: 10,388 visitors, 361. Is it significant?",
      "How many users do I need to detect a 5% relative lift on a 3% conversion rate?",
      "Analyze this experiment export and tell me whether to ship the new checkout.",
    ],
    publishedAt: "2026-02-19",
    body: `# A/B Test Statistical Analyzer

Give a statistically honest answer to "did it work?" and "should we ship?". Default to frequentist fixed-horizon tests; be explicit about every assumption.

## When to use
- Planning: sample size, minimum detectable effect (MDE), test duration.
- Readout: conversion rates, revenue per user, average order value, any continuous metric.
- Sanity checks: sample ratio mismatch (SRM), peeking, novelty effects.

## Inputs to gather
1. Hypothesis and primary metric (one), plus guardrail metrics (e.g. refund rate, latency, unsubscribe rate).
2. Unit of randomization (user, session, account) and unit of analysis. They must match, otherwise use the delta method or cluster-level analysis.
3. Planned split (50/50?) and observed counts per arm.
4. For conversion metrics: users and conversions per arm. For continuous metrics: n, mean, standard deviation per arm, or raw per-user data.
5. Test start/end dates, whether results were checked early, and whether the test stopped on a significant result.
6. Significance level (default alpha = 0.05, two-sided) and power (default 0.8).

## Workflow
### Planning
1. Baseline rate p, MDE as relative lift. Required n per arm for two proportions:
   n = (z_(1-alpha/2) * sqrt(2 p_bar (1-p_bar)) + z_(1-beta) * sqrt(p1(1-p1) + p2(1-p2)))^2 / (p2-p1)^2.
   Use \`scripts/ab_test.py plan\` to compute it rather than by hand.
2. Duration = ceil(n_total / eligible daily traffic), rounded up to whole weeks (minimum 1 full week, preferably 2) to cover weekday seasonality.
3. If duration exceeds ~6 weeks, recommend a bigger MDE, a more sensitive metric, or variance reduction (CUPED with pre-period data).

### Analysis
1. **Validity first.**
   - SRM: chi-square goodness-of-fit of observed arm counts against the planned split. If p < 0.001, stop: results are not trustworthy until the assignment/logging bug is found.
   - Check the test ran full weeks and the population matches the plan.
   - Peeking: if the user stopped early at first significance, warn that the false-positive rate is inflated; recommend sequential testing or a fixed horizon next time.
2. **Primary metric.**
   - Proportions: two-proportion z-test (pooled SE for the test, unpooled SE for the CI). Report absolute and relative lift with 95% CI.
   - Continuous: Welch's t-test (unequal variances). For heavy-tailed revenue, also report a winsorized (p99) analysis or bootstrap CI.
3. **Guardrails.** Test each; a significant harm on a guardrail blocks shipping regardless of the primary result.
4. **Multiple comparisons.** More than 2 arms or several primary metrics: apply Holm-Bonferroni (default) or Benjamini-Hochberg for exploratory metric sets. State which.
5. **Segments.** Treat segment results as exploratory. Do not ship based on a segment found after the fact unless re-tested.
6. **Practical significance.** Compare the CI to the business threshold: a "significant" +0.3% lift may not cover implementation cost. A non-significant result with a CI that excludes the MDE means "no meaningful effect", not "inconclusive".

### Revenue and other heavy-tailed metrics
- A handful of whales can swing a revenue test: compare the raw and the p99-winsorized result. If they disagree in sign or significance, report both and say the result hinges on a few users (list how many users sit above the cap in each arm).
- CUPED: regress the metric on the same metric from a pre-period (e.g. 28 days before assignment) and test the residualized metric. Typical variance reduction depends on how stable the metric is per user; report the reduction the script prints instead of promising a number. The covariate must be measured before assignment.
- Decide the primary estimator (raw, winsorized, CUPED) in the pre-test plan. Picking whichever one is significant after the fact is p-hacking.

## Decision rules
| Primary result | Guardrails | Decision |
|---|---|---|
| Significant positive, CI lower bound above business threshold | OK | Ship |
| Significant positive, CI includes trivial effects | OK | Ship if cheap to maintain, else extend or iterate |
| Not significant, CI excludes MDE | OK | Stop: no meaningful effect |
| Not significant, CI wide | OK | Underpowered: extend to planned n or accept uncertainty |
| Any | Significant harm | Do not ship; investigate |
| SRM detected | Any | Invalid: fix instrumentation, rerun |

## Using the bundled script
\`\`\`bash
python scripts/ab_test.py plan --baseline 0.03 --mde 0.05 --alpha 0.05 --power 0.8 --daily 4000
python scripts/ab_test.py proportions --n 10412 10388 --x 312 361
python scripts/ab_test.py means --n 5000 5010 --mean 42.1 43.4 --sd 30.2 31.0
python scripts/ab_test.py srm --n 10412 10388 --split 0.5 0.5
python scripts/ab_test.py users users.csv --arm variant --metric revenue --pre revenue_prev_28d --control A
\`\`\`
\`users\` takes one row per randomized user (missing metric = 0) and prints, per arm vs control: raw Welch test, a p99-winsorized test (cap printed), CUPED and winsorized + CUPED estimates, and the variance reduction CUPED achieved. Requires numpy and scipy (pandas for \`users\`).

## Output format
\`\`\`
# Experiment readout — <name>
Validity: SRM p = ..., duration = ... full weeks, peeking: yes/no
| Metric | Control | Variant | Abs. diff | Rel. lift | 95% CI (rel.) | p-value |
Guardrails: ...
Decision: SHIP / ITERATE / STOP / INVALID — one-paragraph rationale
Caveats and follow-ups
\`\`\`

## Quality checklist
- SRM checked before anything else.
- Confidence intervals reported, not only p-values.
- Relative and absolute effects both shown.
- Corrections applied for multiple arms/metrics and named.
- Decision maps to the rules table.

## Pitfalls to avoid
- Saying "95% chance the variant is better" for a frequentist p-value. Phrase: "if there were no true difference, a result at least this extreme would occur X% of the time".
- Analyzing sessions when randomization was per user.
- Using a t-test on per-session conversion with repeated users (non-independent).
- Declaring "no effect" from an underpowered test.
- Mixing pre- and post-launch traffic or including users exposed to both arms.

## Example
Input: "Control: 10,412 visitors, 312 conversions. Variant: 10,388 visitors, 361. Planned 50/50, ran 14 days, nobody peeked. Ship?"

Expected output (beginning):
\`\`\`
# Experiment readout — Checkout redesign
Validity: SRM chi2 = 0.03, p = 0.87 (no mismatch) | duration = 2 full weeks | peeking: no
| Metric | Control | Variant | Abs. diff | Rel. lift | 95% CI (rel.) | p-value |
| Conversion | 2.997% | 3.475% | +0.48 pts | +16.0% | -0.1% to +32.0% | 0.051 |
Decision: ITERATE (not significant at alpha = 0.05; CI wide). The plausible range runs from "no effect" to
+32%, so the test is underpowered for a lift this size: to detect +10% relative on a 3% baseline with 80% power
you need about 53,000 users per arm (run \`ab_test.py plan --baseline 0.03 --mde 0.10\`). Extend to that sample
with the same fixed horizon rather than stopping on the next significant peek.
\`\`\`
`,
    files: [
      {
        path: "scripts/ab_test.py",
        content: `#!/usr/bin/env python3
"""A/B test planning and analysis.

Subcommands:
  plan         sample size per arm for a two-proportion test
  proportions  two-proportion z-test with CIs (2+ arms, Holm correction vs control)
  means        Welch t-test from summary statistics
  srm          sample ratio mismatch chi-square test
  users        per-user CSV: Welch t-test, p99 winsorized check and CUPED variance reduction
Requires numpy, scipy (pandas for "users").

users example:
  python ab_test.py users data.csv --arm variant --metric revenue --pre revenue_prev_28d --control A
"""
import argparse
import math

import numpy as np
from scipy import stats


def plan(a):
    p1 = a.baseline
    p2 = p1 * (1 + a.mde)
    za = stats.norm.ppf(1 - a.alpha / 2)
    zb = stats.norm.ppf(a.power)
    pbar = (p1 + p2) / 2
    n = (za * math.sqrt(2 * pbar * (1 - pbar)) + zb * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2 / (p2 - p1) ** 2
    n = math.ceil(n)
    print(f"Baseline {p1:.4f} -> {p2:.4f} (relative MDE {a.mde:+.1%})")
    print(f"Required sample per arm: {n:,}  (total {n * a.arms:,} for {a.arms} arms)")
    if a.daily:
        days = math.ceil(n * a.arms / a.daily)
        weeks = max(1, math.ceil(days / 7))
        print(f"At {a.daily:,} eligible users/day: {days} days -> run {weeks} full week(s)")


def holm(pvals):
    m = len(pvals)
    order = np.argsort(pvals)
    adj = np.empty(m)
    running = 0.0
    for rank, idx in enumerate(order):
        running = max(running, min(1.0, (m - rank) * pvals[idx]))
        adj[idx] = running
    return adj


def proportions(a):
    n = np.array(a.n, dtype=float)
    x = np.array(a.x, dtype=float)
    if len(n) != len(x) or len(n) < 2:
        raise SystemExit("--n and --x need the same length (>= 2); first value is control")
    p = x / n
    z_ci = stats.norm.ppf(1 - a.alpha / 2)
    rows, pvals = [], []
    for i in range(1, len(n)):
        pooled = (x[0] + x[i]) / (n[0] + n[i])
        se_pool = math.sqrt(pooled * (1 - pooled) * (1 / n[0] + 1 / n[i]))
        diff = p[i] - p[0]
        z = diff / se_pool if se_pool > 0 else 0.0
        pv = 2 * (1 - stats.norm.cdf(abs(z)))
        se = math.sqrt(p[0] * (1 - p[0]) / n[0] + p[i] * (1 - p[i]) / n[i])
        lo, hi = diff - z_ci * se, diff + z_ci * se
        rows.append((i, diff, lo, hi, z, pv))
        pvals.append(pv)
    adj = holm(np.array(pvals)) if len(pvals) > 1 else np.array(pvals)
    print(f"Control: {int(x[0])}/{int(n[0])} = {p[0]:.4%}")
    for (i, diff, lo, hi, z, pv), pa in zip(rows, adj):
        rel = diff / p[0] if p[0] else float("nan")
        print(f"Variant {i}: {int(x[i])}/{int(n[i])} = {p[i]:.4%}")
        print(f"  abs diff {diff:+.4%}  CI [{lo:+.4%}, {hi:+.4%}]")
        print(f"  rel lift {rel:+.2%}  CI approx [{lo / p[0]:+.2%}, {hi / p[0]:+.2%}]")
        print(f"  z = {z:.3f}  p = {pv:.4f}" + (f"  Holm-adjusted p = {pa:.4f}" if len(rows) > 1 else ""))
        print("  -> significant" if pa < a.alpha else "  -> not significant", f"at alpha={a.alpha}")


def means(a):
    n1, n2 = a.n
    m1, m2 = a.mean
    s1, s2 = a.sd
    t, pv = stats.ttest_ind_from_stats(m2, s2, n2, m1, s1, n1, equal_var=False)
    se = math.sqrt(s1 ** 2 / n1 + s2 ** 2 / n2)
    df = se ** 4 / ((s1 ** 2 / n1) ** 2 / (n1 - 1) + (s2 ** 2 / n2) ** 2 / (n2 - 1))
    tc = stats.t.ppf(1 - a.alpha / 2, df)
    d = m2 - m1
    print(f"Control mean {m1:.4f} (n={n1}), variant mean {m2:.4f} (n={n2})")
    print(f"Diff {d:+.4f}  CI [{d - tc * se:+.4f}, {d + tc * se:+.4f}]  rel {d / m1:+.2%}")
    print(f"Welch t = {t:.3f}, df = {df:.1f}, p = {pv:.4f}")


def welch(x, y, alpha):
    """Return diff (y - x), CI and p-value for two samples."""
    nx, ny = len(x), len(y)
    vx, vy = x.var(ddof=1) / nx, y.var(ddof=1) / ny
    se = math.sqrt(vx + vy)
    df = (vx + vy) ** 2 / (vx ** 2 / (nx - 1) + vy ** 2 / (ny - 1))
    d = y.mean() - x.mean()
    tc = stats.t.ppf(1 - alpha / 2, df)
    p = 2 * stats.t.sf(abs(d / se), df) if se > 0 else 1.0
    return d, d - tc * se, d + tc * se, p


def users(a):
    import pandas as pd

    df = pd.read_csv(a.path)
    cols = [a.arm, a.metric] + ([a.pre] if a.pre else [])
    missing = [c for c in cols if c not in df]
    if missing:
        raise SystemExit(f"columns not found: {missing}")
    df = df.dropna(subset=[a.arm])
    df[a.metric] = pd.to_numeric(df[a.metric], errors="coerce").fillna(0.0)  # no event = 0
    arms = sorted(df[a.arm].astype(str).unique())
    control = a.control or arms[0]
    if control not in arms or len(arms) < 2:
        raise SystemExit(f"need a control arm among {arms}")
    df[a.arm] = df[a.arm].astype(str)
    cap = df[a.metric].quantile(a.winsor)
    df["_w"] = df[a.metric].clip(upper=cap)
    if a.pre:
        df[a.pre] = pd.to_numeric(df[a.pre], errors="coerce").fillna(0.0)
        x = df[a.pre]
        theta = np.cov(df[a.metric], x, ddof=1)[0, 1] / x.var(ddof=1) if x.var(ddof=1) > 0 else 0.0
        df["_cuped"] = df[a.metric] - theta * (x - x.mean())
        xw = x.clip(upper=x.quantile(a.winsor))
        theta_w = np.cov(df["_w"], xw, ddof=1)[0, 1] / xw.var(ddof=1) if xw.var(ddof=1) > 0 else 0.0
        df["_wcuped"] = df["_w"] - theta_w * (xw - xw.mean())
    print(f"Arms: {', '.join(f'{k}={v}' for k, v in df[a.arm].value_counts().sort_index().items())} | control = {control}")
    c = df[df[a.arm] == control]
    for arm in arms:
        if arm == control:
            continue
        t = df[df[a.arm] == arm]
        print(f"\\n{arm} vs {control} — metric {a.metric} (control mean {c[a.metric].mean():.4f})")
        rows = [("raw", a.metric), (f"winsorized p{a.winsor * 100:g} (cap {cap:.2f})", "_w")]
        if a.pre:
            rows += [("CUPED", "_cuped"), ("winsorized + CUPED", "_wcuped")]
        for label, col in rows:
            d, lo, hi, p = welch(c[col].to_numpy(float), t[col].to_numpy(float), a.alpha)
            base = c[col].mean()
            rel = f"  rel {d / base:+.2%}" if base else ""
            print(f"  {label:<34} diff {d:+.4f}  CI [{lo:+.4f}, {hi:+.4f}]{rel}  p = {p:.4f}")
        if a.pre:
            red = 1 - df["_cuped"].var(ddof=1) / df[a.metric].var(ddof=1)
            red_w = 1 - df["_wcuped"].var(ddof=1) / df["_w"].var(ddof=1)
            print(f"  CUPED variance reduction: {red:.1%} raw, {red_w:.1%} winsorized (theta = {theta:.4f}, {theta_w:.4f}).")
            print("  The pre-period metric must be measured before assignment, or CUPED can bias the estimate.")


def srm(a):
    n = np.array(a.n, dtype=float)
    split = np.array(a.split, dtype=float)
    expected = n.sum() * split / split.sum()
    chi2, pv = stats.chisquare(n, expected)
    print(f"Observed {n.astype(int).tolist()} expected {np.round(expected).astype(int).tolist()}")
    print(f"chi2 = {chi2:.3f}, p = {pv:.6f}")
    print("SRM DETECTED: do not trust results" if pv < 0.001 else "No SRM detected")


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("plan")
    p.add_argument("--baseline", type=float, required=True)
    p.add_argument("--mde", type=float, required=True, help="relative, e.g. 0.05 for +5%%")
    p.add_argument("--alpha", type=float, default=0.05)
    p.add_argument("--power", type=float, default=0.8)
    p.add_argument("--arms", type=int, default=2)
    p.add_argument("--daily", type=int)
    p.set_defaults(fn=plan)
    q = sub.add_parser("proportions")
    q.add_argument("--n", type=int, nargs="+", required=True)
    q.add_argument("--x", type=int, nargs="+", required=True)
    q.add_argument("--alpha", type=float, default=0.05)
    q.set_defaults(fn=proportions)
    m = sub.add_parser("means")
    m.add_argument("--n", type=int, nargs=2, required=True)
    m.add_argument("--mean", type=float, nargs=2, required=True)
    m.add_argument("--sd", type=float, nargs=2, required=True)
    m.add_argument("--alpha", type=float, default=0.05)
    m.set_defaults(fn=means)
    s = sub.add_parser("srm")
    s.add_argument("--n", type=int, nargs="+", required=True)
    s.add_argument("--split", type=float, nargs="+", required=True)
    s.set_defaults(fn=srm)
    u = sub.add_parser("users")
    u.add_argument("path")
    u.add_argument("--arm", required=True)
    u.add_argument("--metric", required=True)
    u.add_argument("--pre", help="same metric measured before the experiment (enables CUPED)")
    u.add_argument("--control")
    u.add_argument("--winsor", type=float, default=0.99)
    u.add_argument("--alpha", type=float, default=0.05)
    u.set_defaults(fn=users)
    args = ap.parse_args()
    args.fn(args)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "kpi-dashboard-designer",
    title: "KPI Dashboard Designer",
    category: "data-analytics",
    tagline: "Design dashboards people actually use: the right KPIs, precise definitions and a layout that answers questions in 5 seconds.",
    description:
      "Designs business dashboards end to end: clarifies decisions and audiences, selects a north-star metric and KPI tree, writes unambiguous metric definitions, picks chart types, and produces a wireframe and build spec for Looker Studio, Power BI, Tableau or Metabase. Use when the user asks to design a dashboard, choose KPIs, build a metrics framework, define metrics, or redesign a cluttered report.",
    tools: ["Looker Studio", "Power BI", "Tableau", "Metabase"],
    tags: ["dashboard", "kpi", "metrics", "bi", "data visualization"],
    level: "beginner",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "KPI tree from north-star metric to operational drivers",
      "Metric definition sheet (formula, grain, filters, owner)",
      "Dashboard wireframe with layout and chart choices",
      "Build spec for the target BI tool",
    ],
    examplePrompts: [
      "Design an executive dashboard for our B2B SaaS.",
      "Which KPIs should a Shopify store owner track weekly? Make me a dashboard spec.",
      "Our Power BI report has 40 charts and nobody uses it. Help me redesign it.",
    ],
    publishedAt: "2026-03-10",
    body: `# KPI Dashboard Designer

A dashboard is a decision tool, not a data dump. Design backwards from the decisions it should trigger, then define every number so two people cannot compute it differently.

## When to use
- New dashboard or metrics framework for a team, product or company.
- Redesign of a cluttered, distrusted or unused report.
- Defining KPIs and their formulas before implementation in a BI tool.

## Inputs to gather
1. Audience (executive, team lead, operator) and how often they look (daily, weekly, monthly).
2. The 3-5 decisions or questions it must answer ("Should we increase ad spend?", "Which region is behind target?").
3. Business model (SaaS, e-commerce, marketplace, media, services) and available data sources.
4. Targets or benchmarks that exist internally.
5. BI tool and constraints (Looker Studio, Power BI, Tableau, Metabase; refresh frequency).

## Workflow
1. **Decisions first.** Write each decision as "When <metric> <condition>, <owner> will <action>". A metric without an action goes to an appendix tab or is dropped.
2. **Build the KPI tree.** One north-star metric that captures delivered customer value (weekly active teams, orders delivered, revenue retained), decomposed into multiplicative or additive drivers:
   - E-commerce: Revenue = Sessions x Conversion rate x Average order value; plus repeat rate.
   - SaaS: New MRR + Expansion MRR - Contraction MRR - Churned MRR = Net new MRR.
   - Marketplace: GMV = Buyers x Orders per buyer x AOV; plus liquidity (% listings sold).
   Keep 1 north star, 3-5 level-1 drivers, operational metrics below.
   Pair every metric someone is rewarded on with a counter-metric that exposes gaming: conversion rate with refund rate, tickets closed with reopen rate, new MRR with 90-day logo churn of those accounts, CAC with payback period.
3. **Define each metric precisely** using \`templates/metric-definition.md\`: name, business question, formula, numerator/denominator filters, grain, time zone, inclusion rules (test accounts, refunds, taxes), source table, owner, target, direction (higher is better?).
4. **Pick visual forms.**
   - Single KPI vs target: big number + delta vs previous period + sparkline.
   - Trend over time: line chart (do not use area for multiple series).
   - Comparison across categories: horizontal bar sorted by value.
   - Part-to-whole with 2-5 parts: stacked bar; avoid pie beyond 3 slices.
   - Distribution: histogram or box plot.
   - Funnel: horizontal bar with step conversion annotated.
   - Two-variable relationship: scatter.
   Never use 3D charts, dual axes with unrelated scales, or gauges for anything but a single bounded value.
5. **Layout (F-pattern).** Top row: 4-6 headline KPI cards in tree order. Middle: trends of those KPIs. Bottom: breakdowns and diagnostic tables. Filters (date range, segment) top-right, global. Maximum ~8-10 visuals per page; additional detail goes to drill-through pages.
6. **Separate signal from noise before colouring anything red.** For each weekly KPI, look at its last 12-26 weeks: compute the mean and standard deviation of week-over-week changes and only flag a change larger than about 2 standard deviations, or 3+ consecutive points on the same side of the trend, as "needs attention" (a simple control-chart rule). Small numbers swing: below ~50 events per period, show a 4-week rolling value instead of the raw weekly one.
7. **Context on every number.** Comparison period (WoW, MoM, YoY same weekday-aligned), target, and conditional colour only for meaning (red = below target), never decoration. Use one accent colour; grey for everything else.
8. **Trust features.** "Last refreshed" timestamp, a definitions tab, data source notes, and known-issues callout.
9. **Write the build spec** for the tool: data sources, calculated fields (in the tool's syntax), filters, page list, chart per tile, refresh schedule, permissions.

## Tool-specific notes
- Looker Studio: use blended data sparingly (performance); calculated fields like \`SUM(revenue) / COUNT_DISTINCT(order_id)\`; enable "Comparison date range" on scorecards.
- Power BI: build a star schema; write DAX measures, e.g. \`AOV = DIVIDE(SUM(Orders[Revenue]), DISTINCTCOUNT(Orders[OrderID]))\`; use a dedicated Date table marked as date table for time intelligence (\`SAMEPERIODLASTYEAR\`).
- Tableau: LOD expressions for cohort-level metrics, e.g. \`{ FIXED [Customer ID] : MIN([Order Date]) }\`.
- Metabase: define Metrics and Segments in the data model so questions reuse them.

## Output format
1. Decision table (decision, metric, threshold, owner).
2. KPI tree (indented list or Mermaid flowchart).
3. Metric definitions (filled template per metric).
4. Wireframe in ASCII or a grid description per page.
5. Build spec for the chosen tool.

## Quality checklist
- Every visible metric maps to a decision.
- No metric is defined twice with different formulas.
- Ratios specify numerator and denominator filters separately.
- Each KPI card has a comparison and a target or explicit "no target".
- First screen answers the main question without scrolling.

## Pitfalls to avoid
- Vanity metrics (total registered users, page views) as headlines.
- Averages of averages (average of daily conversion rates instead of total conversions / total sessions).
- Mixing grains on one chart (daily and monthly).
- Colour-coding everything; it becomes noise.
- Building before definitions are signed off by the metric owner.

## Example
Input: "Design a weekly dashboard for our Shopify store's founder. Decisions: ad budget, which products to restock, whether the new checkout works. Tool: Looker Studio."

Expected output (beginning):
\`\`\`
## Decision table
| Decision | Metric | Threshold | Owner |
| Raise / cut Meta budget | Blended ROAS (revenue / total ad spend), 7-day | < 2.5 two weeks running -> cut 20% | Founder |
| Restock | Weeks of cover per SKU (units on hand / avg weekly units sold, last 4 weeks) | < 3 weeks -> reorder | Ops |
| Checkout health | Checkout completion (orders / sessions with begin_checkout) | Drop > 2 SD of weekly change -> investigate | Founder |

## KPI tree
Net revenue (north star, excl. tax, shipping, refunds)
├─ Sessions (by channel)
├─ Conversion rate = orders / sessions      counter-metric: refund rate
└─ AOV = net revenue / orders               counter-metric: discount share of gross sales
   + Returning-customer revenue share

## Page 1 wireframe (1200 px wide)
Row 1: 5 scorecards — Net revenue | Orders | Conversion | AOV | Blended ROAS (each: value, vs prev 7 days, vs same week last year)
Row 2: line chart, net revenue by week, 26 weeks, target line dashed
...
\`\`\`
`,
    files: [
      {
        path: "templates/metric-definition.md",
        content: `# Metric definition: <Metric name>

| Field | Value |
|---|---|
| Business question | What does this tell us? |
| Decision it drives | When X, owner does Y |
| Formula | numerator / denominator |
| Numerator | e.g. count distinct order_id where status = 'paid' |
| Denominator | e.g. count distinct session_id (exclude bots, internal IPs) |
| Grain | day / week (ISO, Monday) / month |
| Time zone | e.g. Europe/Paris |
| Inclusions / exclusions | refunds? taxes? shipping? test accounts? |
| Source tables | schema.table (field) |
| Refresh | hourly / daily at 06:00 |
| Direction | higher is better / lower is better |
| Target | value + period, or "no target" |
| Comparison shown | WoW / MoM / YoY (weekday-aligned) |
| Owner | name / team |
| Known caveats | tracking changes, backfills |
| Version / last change | date and description |
`,
      },
    ],
  },
  {
    slug: "time-series-forecasting",
    title: "Time Series Forecasting",
    category: "data-analytics",
    tagline: "Honest forecasts for sales, traffic or demand — backtested baselines, prediction intervals, and plain-language caveats.",
    description:
      "Builds and evaluates forecasts for business time series such as revenue, orders, traffic, demand or headcount using seasonal naive baselines, exponential smoothing (ETS) and regression with holidays, with rolling-origin backtests, MAPE/MASE metrics and prediction intervals. Use when the user asks to forecast, predict next month or quarter, project sales, plan capacity or check whether a forecast is reliable.",
    tools: ["Python", "statsmodels", "pandas", "Excel"],
    tags: ["forecasting", "time series", "statsmodels", "demand planning", "python"],
    level: "advanced",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Backtest comparison of baseline vs candidate models",
      "Forecast with 80% and 95% prediction intervals (CSV + chart)",
      "Accuracy report (MAE, MAPE, MASE) on held-out periods",
      "Assumptions and risk memo for stakeholders",
    ],
    examplePrompts: [
      "Forecast our weekly orders for the next 12 weeks from this CSV.",
      "Is our finance team's revenue projection realistic? Here's 3 years of monthly data.",
      "Predict daily website traffic for Q4 including Black Friday.",
    ],
    publishedAt: "2026-04-02",
    body: `# Time Series Forecasting

Produce forecasts that beat a simple baseline on held-out data and communicate uncertainty honestly. A forecast without intervals and a backtest is an opinion.

## When to use
- Revenue, orders, traffic, tickets, inventory demand, staffing forecasts.
- Sanity-checking someone else's projection.
- Capacity planning and target setting.

## Inputs to gather
1. The series: date column + value column, at its natural grain (daily, weekly, monthly). At least 2 full seasonal cycles (2 years for monthly with yearly seasonality; 8+ weeks for daily with weekly seasonality).
2. Horizon (how far ahead) and the decision it serves.
3. Known events: promotions, price changes, launches, outages, holidays, tracking changes.
4. Whether exogenous drivers exist and will be known in the future (planned marketing spend, holidays) — only drivers known in advance can be used.

## Workflow
1. **Inspect and clean.** Plot the series. Check for missing dates (reindex to a complete calendar; fill zeros only if zero is real), outliers from one-off events, and level shifts (tracking changes). Document every adjustment.
2. **Decompose.** STL or seasonal_decompose to see trend, seasonality and residual strength. Decide additive vs multiplicative: if seasonal swings grow with the level, use multiplicative or model log(values).
3. **Choose the aggregation level.** Forecast at the level needed for the decision; noisy daily SKU series often forecast better aggregated weekly and then disaggregated by historical shares.
4. **Baselines (always).**
   - Naive: last value.
   - Seasonal naive: value from the same period last season.
   - Drift or moving average for non-seasonal series.
5. **Candidate models.**
   - ETS / Holt-Winters (\`statsmodels.tsa.holtwinters.ExponentialSmoothing\` or \`statsmodels.tsa.exponential_smoothing.ets.ETSModel\` for intervals): strong default for business series.
   - SARIMA (\`statsmodels.tsa.statespace.sarimax.SARIMAX\`) when autocorrelation structure matters; can add exogenous regressors.
   - Regression with calendar features (trend, month/weekday dummies, holiday flags) for interpretability.
   - Gradient boosting on lag features only for many related series with enough history; avoid for a single short series.
6. **Backtest with rolling origin.** At least 3 folds; each fold trains on data up to a cutoff and forecasts the horizon. Metrics: MAE (units), MAPE (avoid if values near zero), MASE (scaled by seasonal naive in-sample error; below 1 means better than seasonal naive). Choose the model with the best average MASE, not the best fit on training data.
7. **Final fit and intervals.** Refit on all data. Report 80% and 95% prediction intervals. If the model does not provide them, use residual bootstrap from the backtest errors. Check calibration against the backtest: an honest 80% interval should contain roughly 8 in 10 held-out actuals. If it contains far fewer (say under 6 in 10), the model-based intervals are too narrow — widen them with the empirical quantiles of backtest errors at each horizon step and say so.
8. **Hierarchies must add up.** When forecasting a total and its parts (regions, SKUs), forecast at the most reliable level and reconcile: top-down by recent shares for noisy parts, bottom-up when the parts are well-behaved. Never publish parts that do not sum to the published total.
9. **Overlay known events.** Adjust for planned events with explicit, documented uplift assumptions; never hide them inside the model.
10. **Communicate.** Point forecast, ranges, what would make it wrong, and when to re-forecast.

## Using the bundled script
\`\`\`bash
python scripts/forecast.py sales.csv --date date --value orders --freq W --horizon 12 --season 52 --out forecast.csv --plot forecast.png
\`\`\`
It resamples to a complete calendar (gaps are interpolated, so tell the user if any existed), compares seasonal naive vs damped Holt-Winters (additive, and multiplicative when all values are positive) with a rolling-origin backtest, prints MAE / MAPE / MASE per model, and writes the best model's forecast with simulated 80% and 95% intervals. Monthly data: \`--freq M --season 12\`; daily data with weekly seasonality: \`--freq D --season 7\`. It needs at least two full seasons plus folds x horizon of history; with less, it stops and says so — fall back to seasonal naive or a judgment forecast with wide ranges. Requires pandas, numpy, statsmodels, matplotlib.

## Output format
\`\`\`
# Forecast — <series>, horizon <h> <periods>
Data: <range>, <n> points, adjustments: ...
## Backtest (rolling origin, k folds)
| Model | MAE | MAPE | MASE |
Chosen model: ... because ...
## Forecast table (period, point, 80% low/high, 95% low/high)
## Chart
## Assumptions and risks
## Re-forecast trigger (e.g. actuals outside 80% band 2 periods in a row)
\`\`\`

## Quality checklist
- Seasonal naive baseline included and beaten (or the user is told it was not).
- No future information leaks into training folds (holiday flags are fine; actual future spend is not).
- Intervals widen with horizon.
- Units and period labels are explicit.
- Adjustments to history documented.

## Pitfalls to avoid
- Reporting in-sample fit as accuracy.
- MAPE on series with zeros or near-zero values.
- Extrapolating a trend from a short window (e.g. a launch spike).
- Forecasting a ratio directly when numerator and denominator have different dynamics; forecast components.
- Presenting a single number to decision makers without a range.

## Example
Input: "Forecast weekly orders for the next 12 weeks" + \`weekly.csv\` (180 weeks, Jan 2023 to Jun 2026).

Expected output (beginning):
\`\`\`
# Forecast — weekly orders, horizon 12 weeks
Data: 2023-01-02 to 2026-06-08, 180 weekly points, no gaps, no adjustments
## Backtest (rolling origin, 3 folds x 12 weeks)
| Model | MAE | MAPE | MASE |
| seasonal naive | 42.2 | 12.6% | 0.96 |
| Holt-Winters additive (damped) | 13.9 | 4.2% | 0.32 |
| Holt-Winters multiplicative | 16.1 | 4.8% | 0.36 |
Chosen model: Holt-Winters additive — lowest MASE, about a third of the seasonal-naive error; seasonal swing does not grow with the level.
## Forecast table
| Week of | Point | 80% | 95% |
| 2026-06-15 | 345 | 330-360 | 323-368 |
...
## Re-forecast trigger
Actuals outside the 80% band two weeks in a row, or any planned promotion not in the history.
\`\`\`
`,
    files: [
      {
        path: "scripts/forecast.py",
        content: `#!/usr/bin/env python3
"""Backtested forecast: seasonal naive vs Holt-Winters.

python forecast.py data.csv --date date --value y --freq W --horizon 12 --season 52 \\
    --out forecast.csv --plot forecast.png
Requires pandas, numpy, statsmodels, matplotlib.
"""
import argparse
import warnings

import numpy as np
import pandas as pd
from statsmodels.tsa.holtwinters import ExponentialSmoothing

warnings.filterwarnings("ignore")
FREQ = {"D": "D", "W": "W-MON", "M": "MS"}


def seasonal_naive(train: pd.Series, h: int, m: int) -> np.ndarray:
    last = train.values[-m:] if len(train) >= m else train.values[-1:]
    reps = int(np.ceil(h / len(last)))
    return np.tile(last, reps)[:h]


def fit_hw(train: pd.Series, m: int, seasonal: str | None):
    use_season = seasonal if len(train) >= 2 * m else None
    model = ExponentialSmoothing(
        train,
        trend="add",
        damped_trend=True,
        seasonal=use_season,
        seasonal_periods=m if use_season else None,
        initialization_method="estimated",
    )
    return model.fit(optimized=True)


def mase_scale(train: pd.Series, m: int) -> float:
    v = train.values
    lag = m if len(v) > m else 1
    d = np.abs(v[lag:] - v[:-lag])
    return float(d.mean()) if len(d) and d.mean() > 0 else 1.0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--date", required=True)
    ap.add_argument("--value", required=True)
    ap.add_argument("--freq", default="W", choices=list(FREQ))
    ap.add_argument("--horizon", type=int, default=12)
    ap.add_argument("--season", type=int, default=52)
    ap.add_argument("--folds", type=int, default=3)
    ap.add_argument("--out", default="forecast.csv")
    ap.add_argument("--plot")
    a = ap.parse_args()

    df = pd.read_csv(a.path, parse_dates=[a.date])
    y = df.set_index(a.date)[a.value].resample(FREQ[a.freq]).sum(min_count=1)
    y = y.interpolate(limit_direction="both").astype(float)
    h, m = a.horizon, a.season
    positive = bool((y > 0).all())

    candidates = {"seasonal_naive": None, "hw_additive": "add"}
    if positive:
        candidates["hw_multiplicative"] = "mul"

    scores = {k: {"mae": [], "mape": [], "mase": []} for k in candidates}
    for f in range(a.folds, 0, -1):
        cut = len(y) - f * h
        if cut < max(2 * m, 8):
            continue
        train, test = y.iloc[:cut], y.iloc[cut:cut + h]
        scale = mase_scale(train, m)
        for name, seas in candidates.items():
            try:
                pred = seasonal_naive(train, len(test), m) if seas is None else fit_hw(train, m, seas).forecast(len(test)).values
            except Exception:
                continue
            err = test.values - pred
            scores[name]["mae"].append(np.mean(np.abs(err)))
            nz = test.values != 0
            scores[name]["mape"].append(np.mean(np.abs(err[nz] / test.values[nz])) if nz.any() else np.nan)
            scores[name]["mase"].append(np.mean(np.abs(err)) / scale)

    print(f"{'model':<20}{'MAE':>12}{'MAPE':>10}{'MASE':>8}")
    summary = {}
    for k, s in scores.items():
        if s["mase"]:
            summary[k] = np.mean(s["mase"])
            print(f"{k:<20}{np.mean(s['mae']):>12.2f}{np.nanmean(s['mape']):>10.1%}{summary[k]:>8.3f}")
    if not summary:
        raise SystemExit("Not enough history for backtesting: need at least 2 seasons + folds x horizon")
    best = min(summary, key=summary.get)
    print(f"Best model by MASE: {best}")

    idx = pd.date_range(y.index[-1], periods=h + 1, freq=FREQ[a.freq])[1:]
    if candidates[best] is None:
        point = seasonal_naive(y, h, m)
        resid = (y - y.shift(m)).dropna().values
        rng = np.random.default_rng(0)
        sims = point + rng.choice(resid, size=(2000, h)) * np.sqrt(np.ceil(np.arange(1, h + 1) / m))
    else:
        fit = fit_hw(y, m, candidates[best])
        point = fit.forecast(h).values
        sims = np.asarray(fit.simulate(h, repetitions=2000, error="add", anchor="end")).T
    q = np.percentile(sims, [2.5, 10, 90, 97.5], axis=0)
    out = pd.DataFrame({"period": idx, "forecast": point, "lo95": q[0], "lo80": q[1], "hi80": q[2], "hi95": q[3]})
    out.to_csv(a.out, index=False, float_format="%.2f")
    print(f"Wrote {a.out}")

    if a.plot:
        import matplotlib.pyplot as plt

        fig, ax = plt.subplots(figsize=(10, 4.5))
        ax.plot(y.index, y.values, color="#334155", lw=1.4, label="actual")
        ax.plot(out["period"], out["forecast"], color="#0d9488", lw=2, label=f"forecast ({best})")
        ax.fill_between(out["period"], out["lo95"], out["hi95"], color="#0d9488", alpha=0.12, label="95%")
        ax.fill_between(out["period"], out["lo80"], out["hi80"], color="#0d9488", alpha=0.25, label="80%")
        ax.legend(frameon=False)
        ax.spines[["top", "right"]].set_visible(False)
        fig.tight_layout()
        fig.savefig(a.plot, dpi=160)
        print(f"Wrote {a.plot}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "exploratory-data-analysis-report",
    title: "Exploratory Data Analysis Report",
    category: "data-analytics",
    tagline: "From unknown dataset to a structured EDA report with distributions, relationships, anomalies and next questions.",
    description:
      "Runs a disciplined exploratory data analysis on any tabular dataset and writes a stakeholder-ready report: data overview, quality issues, univariate distributions, relationships, segment differences, anomalies and ranked hypotheses for follow-up. Use when the user uploads a dataset and asks to explore it, find insights, understand the data, summarize a CSV, or do an EDA.",
    tools: ["Python", "pandas", "matplotlib", "Jupyter"],
    tags: ["eda", "exploratory analysis", "insights", "pandas", "visualization"],
    level: "beginner",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Dataset overview and data quality findings",
      "Key distribution and relationship charts",
      "Ranked list of insights with evidence",
      "Hypotheses and recommended next analyses",
    ],
    examplePrompts: [
      "I just got this CSV of 50k transactions — what's interesting in it?",
      "Do an EDA on our churn dataset and tell me what drives churn.",
      "Summarize this dataset for my manager with charts.",
    ],
    publishedAt: "2026-05-06",
    body: `# Exploratory Data Analysis Report

Explore a dataset systematically and report what matters, separating observation from interpretation. The deliverable is a short, evidence-backed report, not a wall of charts.

## When to use
- New or unfamiliar dataset.
- Before modelling, dashboarding or answering a specific business question.
- "Find insights in this data" requests.

## Inputs to gather
1. The dataset (or a representative sample and schema).
2. The business context: what is a row, where does the data come from, what time period?
3. The question behind the request, if any ("why are sales down?", "what drives churn?"). If there is a target variable, name it.
4. Audience for the report (analyst vs executive) to set the level of detail.

## Workflow
1. **Overview.** Rows, columns, grain, time span, column types (numeric, categorical, datetime, text, ID). Identify the key, the target (if any), and dimensions vs measures.
2. **Data quality.** Missing values by column (and whether missingness correlates with the target or time), duplicates, impossible values, inconsistent categories, constant columns, leakage candidates (columns created after the outcome). Run \`scripts/eda_profile.py data.csv --target <col> [--positive <value>] --outdir eda_out\` for a first pass: it writes \`profile.md\` (column table with robust-outlier counts, top Spearman pairs, monthly volume with missing months flagged, target medians and missingness by class, target rate per category with Wilson 95% CIs including a "(missing)" bucket) plus histograms. Missingness that differs between target classes is itself a finding (often a tracking or process artefact).
3. **Univariate.**
   - Numeric: describe() plus skew; histogram (log scale if skew above ~2); note heavy tails and spikes at round numbers or defaults (0, 999).
   - Categorical: frequency table; group long tails into "other" (keep top 10 or categories above 1%).
   - Datetime: volume over time; gaps; day-of-week and hour patterns.
4. **Bivariate / target-focused.**
   - Numeric vs numeric: Spearman correlation matrix (robust to outliers); scatter for the top pairs; beware correlation driven by a few points.
   - Categorical vs target: rate per category with counts and 95% CI (Wilson for proportions); sort by effect.
   - Numeric vs binary target: compare distributions (box plot or binned rate).
   - Time: target metric over time by key segment.
5. **Segments and Simpson's paradox.** Re-check top findings within major segments (country, channel, plan). If a relationship reverses within segments, report it prominently.
6. **Anomalies.** Sudden level shifts, spikes, records far outside the bulk (robust z-score with median and MAD above 3.5).
7. **Rank insights** by (size of effect) x (confidence) x (actionability). Keep 5-7.
8. **Write hypotheses** for each insight and the analysis that would confirm it (experiment, controlled comparison, more data).

## Charting rules
- One message per chart; the title states the finding ("Churn is 2.3x higher on monthly plans"), the subtitle states the metric and period.
- Sort bars by value; start bar axes at zero.
- Use a single highlight colour for the point of the chart; grey for context.
- Always show n for rates.

## Output format
\`\`\`
# EDA — <dataset>
## TL;DR (3-5 bullets)
## Dataset overview (table: rows, columns, period, grain, key)
## Data quality issues (table: issue, columns, rows affected, impact, suggested fix)
## Key findings
### 1. <finding as a sentence>
Evidence: numbers + chart reference. Confidence: high/medium/low. Caveat: ...
## Hypotheses and next analyses
## Appendix: column profiles
\`\`\`

## Quality checklist
- Every finding cites a number with its denominator.
- Correlation is never presented as causation; wording is "associated with".
- Data quality issues that could invalidate findings are listed before the findings.
- Small groups (n below ~30) are flagged or merged.
- TL;DR readable by a non-analyst in 30 seconds.

## Pitfalls to avoid
- Producing 40 charts with no narrative.
- Reporting means on skewed data without medians.
- Ignoring time: a "difference" between segments may be a mix shift over time.
- Treating IDs or zip codes as numeric features.
- Using leakage columns (e.g. cancellation_reason) as "drivers" of churn.

## Example
User: "Here is 50k transactions, what's interesting?" Good TL;DR bullets look like:
- "62% of revenue comes from 8% of customers (n = 3,980 of 49,700); repeat buyers average 4.1 orders."
- "Refund rate doubled after 2026-03-14 (2.1% to 4.3%), concentrated in the 'Home' category — check the supplier change on that date."
- "Data issue: 1,204 orders (2.4%) have a NULL country, all from the mobile app since v5.2; exclude from geo analysis until fixed."
Each bullet: a number with its base, a comparison, and an implication or a caveat.
`,
    files: [
      {
        path: "scripts/eda_profile.py",
        content: `#!/usr/bin/env python3
"""Quick EDA profile to Markdown + charts.

python eda_profile.py data.csv --target churned [--positive yes] --outdir eda_out
Writes profile.md (column table, robust outliers, Spearman pairs, monthly volume with gaps,
target rates with Wilson CIs incl. a "(missing)" bucket) and histograms.
Requires pandas, numpy, matplotlib.
"""
import argparse
from pathlib import Path

import numpy as np
import pandas as pd


def wilson(k: float, n: float, z: float = 1.96):
    if n == 0:
        return (np.nan, np.nan)
    p = k / n
    denom = 1 + z ** 2 / n
    centre = (p + z ** 2 / (2 * n)) / denom
    half = z * np.sqrt(p * (1 - p) / n + z ** 2 / (4 * n ** 2)) / denom
    return centre - half, centre + half


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--target")
    ap.add_argument("--positive", help="value of --target that counts as 1 (default: last value in sort order)")
    ap.add_argument("--outdir", default="eda_out")
    a = ap.parse_args()
    out = Path(a.outdir)
    out.mkdir(parents=True, exist_ok=True)

    df = pd.read_csv(a.path, low_memory=False)
    for c in df.columns:
        if pd.api.types.is_object_dtype(df[c]) or pd.api.types.is_string_dtype(df[c]):
            parsed = pd.to_datetime(df[c], errors="coerce", format="mixed")
            if parsed.notna().mean() > 0.9:
                df[c] = parsed

    lines = [f"# EDA profile: {a.path}", "", f"Rows: {len(df):,} | Columns: {df.shape[1]} | Exact duplicate rows: {int(df.duplicated().sum()):,}", ""]
    lines += ["## Columns", "", "| column | dtype | missing % | unique | notes |", "|---|---|---|---|---|"]
    for c in df.columns:
        s = df[c]
        notes = []
        if s.nunique(dropna=True) <= 1:
            notes.append("constant")
        if s.nunique(dropna=True) == len(s.dropna()) and len(s.dropna()) > 50:
            notes.append("unique (ID?)")
        if pd.api.types.is_numeric_dtype(s) and s.notna().sum() > 10:
            sk = s.skew()
            if abs(sk) > 2:
                notes.append(f"skew {sk:.1f}")
            med = s.median()
            mad = (s - med).abs().median()
            if mad > 0:
                rz = 0.6745 * (s - med).abs() / mad
                n_out = int((rz > 3.5).sum())
                if n_out:
                    notes.append(f"{n_out} robust outliers")
        lines.append(f"| {c} | {s.dtype} | {s.isna().mean() * 100:.1f} | {s.nunique(dropna=True):,} | {', '.join(notes)} |")

    num = df.select_dtypes(include="number")
    if num.shape[1] >= 2:
        corr = num.corr(method="spearman")
        pairs = corr.where(np.triu(np.ones(corr.shape), 1).astype(bool)).stack().dropna().sort_values(key=np.abs, ascending=False).head(10)
        lines += ["", "## Top Spearman correlations", "", "| pair | rho |", "|---|---|"]
        lines += [f"| {i} / {j} | {v:.2f} |" for (i, j), v in pairs.items()]

    dates = [c for c in df.columns if pd.api.types.is_datetime64_any_dtype(df[c])]
    for c in dates[:3]:
        s = df[c].dropna()
        if s.empty:
            continue
        monthly = s.dt.to_period("M").value_counts().sort_index()
        lines += ["", f"## Volume by month ({c}: {s.min().date()} to {s.max().date()})", "", "| month | rows |", "|---|---|"]
        lines += [f"| {k} | {v:,} |" for k, v in monthly.items()]
        full = pd.period_range(monthly.index.min(), monthly.index.max(), freq="M")
        gaps = [str(p) for p in full if p not in monthly.index]
        if gaps:
            lines.append(f"Months with no rows (possible tracking gap): {', '.join(gaps)}")

    if a.target and a.target in df:
        t = df[a.target]
        if t.nunique() == 2:
            positive = a.positive if a.positive is not None else sorted(t.dropna().astype(str).unique())[-1]
            y = (t.astype(str) == str(positive)).astype(int)
            lines += ["", f"## Target: {a.target} = {positive!r} (overall rate {y.mean():.1%}, n = {len(y):,})", ""]
            lines += ["### Numeric features by target (medians; compare distributions, not just means)", "",
                      "| feature | median when 0 | median when 1 | missing % when 0 | missing % when 1 |", "|---|---|---|---|---|"]
            for c in num.columns:
                if c == a.target:
                    continue
                g0, g1 = df.loc[y == 0, c], df.loc[y == 1, c]
                lines.append(f"| {c} | {g0.median():.4g} | {g1.median():.4g} | {g0.isna().mean() * 100:.1f} | {g1.isna().mean() * 100:.1f} |")
            lines.append("")
            for c in df.select_dtypes(exclude=["number", "datetime"]).columns:
                if c == a.target or df[c].nunique() > 30:
                    continue
                cat = df[c].astype("string").fillna("(missing)")
                g = y.groupby(cat).agg(["sum", "count"]).sort_values("count", ascending=False).head(10)
                lines += [f"### {c}", "", "| value | n | rate | 95% CI (Wilson) |", "|---|---|---|---|"]
                for v, r in g.iterrows():
                    lo, hi = wilson(r["sum"], r["count"])
                    lines.append(f"| {v} | {int(r['count'])} | {r['sum'] / r['count']:.1%} | {lo:.1%} - {hi:.1%} |")
                lines.append("")

    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt

        for c in num.columns[:20]:
            s = num[c].dropna()
            if s.empty:
                continue
            fig, ax = plt.subplots(figsize=(6, 3.2))
            log = s.min() > 0 and abs(s.skew()) > 2
            ax.hist(np.log10(s) if log else s, bins=40, color="#14b8a6")
            ax.set_title(f"{c}" + (" (log10)" if log else ""))
            ax.spines[["top", "right"]].set_visible(False)
            fig.tight_layout()
            fig.savefig(out / f"hist_{c}.png", dpi=120)
            plt.close(fig)
        lines += ["", f"Histograms written to {out}/hist_*.png"]
    except ImportError:
        lines += ["", "matplotlib not installed: charts skipped"]

    (out / "profile.md").write_text("\\n".join(lines))
    print("\\n".join(lines))


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "survey-data-analysis",
    title: "Survey Data Analysis",
    category: "data-analytics",
    tagline: "Analyze survey results properly: weighting, cross-tabs, NPS, open-text coding and margins of error.",
    description:
      "Analyzes survey exports from Typeform, Google Forms, SurveyMonkey or Qualtrics: cleans responses, handles multi-select and Likert scales, computes NPS/CSAT/CES with margins of error, builds significance-tested cross-tabs, codes open-ended answers into themes and writes an insight report. Use when the user asks to analyze survey results, NPS feedback, customer research data, or questionnaire responses.",
    tools: ["Google Forms", "Typeform", "SurveyMonkey", "Qualtrics", "Excel"],
    tags: ["survey", "nps", "market research", "likert", "cross-tab", "voice of customer"],
    level: "intermediate",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Cleaned response dataset with quality exclusions logged",
      "Topline results with margins of error",
      "Significance-tested cross-tabs by key segments",
      "Coded open-text themes with counts and verbatims",
      "Insight report with recommendations",
      "Tested survey_stats.py: exclusion flags, post-stratification weights, NPS and cross-tabs with margins of error",
    ],
    examplePrompts: [
      "Here's our NPS survey export with 1,200 responses. What are the takeaways?",
      "Code these 400 open-ended answers into themes.",
      "Compare satisfaction between free and paid users — are differences significant?",
    ],
    publishedAt: "2026-06-11",
    body: `# Survey Data Analysis

Turn raw survey responses into defensible insights. Respect the instrument (how questions were asked) and the sample (who answered) before reporting any number.

## When to use
- NPS, CSAT, CES and product-market-fit surveys.
- Customer, employee or market research questionnaires.
- Open-ended feedback that needs thematic coding.

## Inputs to gather
1. Export file and the questionnaire itself (exact wording, answer options, logic/skip patterns, which questions were required).
2. How respondents were recruited and how many were invited (response rate, likely bias).
3. Key segments to compare (plan, tenure, country, role).
4. Population benchmarks if weighting is needed (e.g. true share of customers by plan).

## Workflow
1. **Clean and exclude, with a log.**
   - Remove test responses, duplicates (same email/respondent ID; keep the latest complete one).
   - Speeders: completion time under one-third of the median.
   - Straight-liners on grids of 5+ items (identical answers to all items, especially with reversed items).
   - Failed attention checks if present.
   - Report n before and after each exclusion.
   - Run \`scripts/survey_stats.py quality\` to flag duplicates, speeders and straight-liners in one pass; it adds \`flag_*\` columns and an \`exclude\` column instead of deleting rows, so the decision stays reviewable.
2. **Restructure.** Multi-select questions into one boolean column per option (percentages then sum above 100%; say so). Likert to ordered categorical and numeric (1-5). Keep "N/A / Don't know" separate, never coded as a midpoint.
3. **Weight if needed.** If the sample over-represents a segment relative to the known population, use post-stratification weights = population share / sample share per cell. Cap weights (e.g. 0.3-3) and report the effective sample size: n_eff = (sum w)^2 / sum(w^2). \`scripts/survey_stats.py weights --var plan --population '{"free": 0.7, "pro": 0.3}'\` does this for one variable and prints the design effect; with two or more weighting variables use raking (iterative proportional fitting) instead of crossing cells that end up nearly empty.
4. **Topline metrics.**
   - NPS = % promoters (9-10) - % detractors (0-6). Margin of error (95%): 1.96 * sqrt((p_P + p_D - (p_P - p_D)^2) / n) * 100 points.
   - CSAT = % of 4-5 on a 5-point scale (top-2 box). CES: mean on the stated scale.
   - Proportions: 95% MOE approximately 1.96 * sqrt(p(1-p)/n); with n = 400 and p = 0.5 that is about plus or minus 4.9 points.
   - Likert: report the full distribution (stacked diverging bar) plus top-2 box; means only as secondary.
   - NPS by segment with margins of error and a Holm-corrected z-test between segments: \`survey_stats.py nps --score nps --by plan [--weight weight]\`.
5. **Cross-tabs.** \`survey_stats.py crosstab --row q7 --col plan [--weight weight] [--multi-sep ";"] [--order "..."]\` prints column percentages with ▲/▼ markers and the chi-square test. Segment columns vs answer rows with column percentages and n per column. Test differences: chi-square test of independence for the table, then two-proportion z-tests for specific cells with Holm correction. Mark significant cells (p < 0.05). Suppress or flag columns with n below 30.
6. **Open-text coding.**
   - Read a random 50-100 answers first; draft a codebook of 8-15 themes with definitions and an example each.
   - Code all answers (multiple codes allowed); include "other" and "unclear".
   - Validate: re-code a 10% sample blind; if agreement is below ~80%, sharpen definitions.
   - Report theme frequency (% of respondents who answered the question), sentiment, and 2-3 representative, anonymized verbatims per theme.
   - Link themes to scores (e.g. top themes among detractors vs promoters).
7. **Driver analysis (optional).** Correlate attribute ratings with the overall score (Spearman), or a simple regression; present as "associated with", and plot importance vs performance quadrants.
8. **Write the report.**

## Output format
\`\`\`
# <Survey name> — results (n = ..., fielded <dates>, response rate ...)
## Executive summary (5 bullets, each with a number)
## Methodology & sample (exclusions table, weighting, MOE)
## Topline (metric, value, 95% MOE)
## Segment differences (only significant or decision-relevant)
## What people said (theme table: theme, % mentioning, sentiment, example quote)
## Recommendations (action, evidence, owner)
## Appendix: full cross-tabs, codebook
\`\`\`

## Quality checklist
- Exact question wording shown next to each result.
- n reported for every percentage; small bases flagged.
- Multi-select totals explained.
- No verbatim includes personal data (names, emails, company names unless allowed).
- Significance claims are backed by a named test.

## Pitfalls to avoid
- Averaging NPS scores (the mean of 0-10) instead of computing NPS.
- Treating a self-selected sample as representative of all customers without caveat.
- Over-reading tiny differences within the margin of error.
- Coding open text with themes so broad ("product") they are not actionable.
- Ignoring skip logic: respondents not shown a question are not "no".

## Using the bundled script
\`scripts/survey_stats.py\` (pandas, numpy, scipy; tested) has four subcommands that chain: \`quality\` -> \`weights\` -> \`nps\` / \`crosstab\`. Later steps drop rows the quality step marked \`exclude\`. Margins of error use the effective sample size whenever weights are present, so weighted results never look more precise than they are.

## Example
Input: "NPS export, 900 responses, columns respondent_id, duration_s, plan, nps (0-10), q7 satisfaction, features (multi-select). Our customer base is 70% free / 30% pro."

Expected output (beginning):
\`\`\`
# Customer NPS survey — results (n = 859 after exclusions, weighted to plan mix)
## Methodology & sample
| Step | Removed | Remaining |
| Raw responses | — | 900 |
| Duplicate respondent_id (kept latest) | 2 | 898 |
| Speeders (< 100 s, one third of median) | 10 flagged | |
| Straight-liners on Q5 grid (5 items) | 31 flagged | |
| Any flag (flags overlap) | 41 | 859 |
Weighting: post-stratified on plan (sample 48% free / 52% pro vs customer base 70% / 30%);
weights 1.46 / 0.58, effective n = 724.
## Topline
| Metric | Value | 95% MOE |
| NPS (weighted) | -24 | ±5.7 pts |
| NPS free | -38 | ±7.1 |
| NPS pro | +8 | ±7.5 |
Free vs pro differ by 46 points (z-test, p < 0.001) — the unweighted NPS (-14) overstates satisfaction because pro users answered more.
\`\`\`
`,
    files: [
      {
        path: "scripts/survey_stats.py",
        content: `#!/usr/bin/env python3
"""Survey statistics: quality flags, post-stratification weights, NPS with margins of error,
and significance-tested cross-tabs. Requires pandas, numpy, scipy.

  python survey_stats.py quality  responses.csv --id respondent_id --duration duration_s \\
      --grid q5_a q5_b q5_c q5_d q5_e --out flagged.csv
  python survey_stats.py weights  responses.csv --var plan --population '{"free": 0.7, "pro": 0.3}' \\
      --cap 0.3 3 --out weighted.csv
  python survey_stats.py nps      responses.csv --score nps --by plan [--weight weight]
  python survey_stats.py crosstab responses.csv --row q7 --col plan [--multi-sep ";"] [--weight weight] [--order "A,B,C"]

Rows with exclude == True (written by the quality step) are dropped automatically by weights/nps/crosstab.

Margins of error are 95% and use the effective sample size n_eff = (sum w)^2 / sum(w^2) when weighted.
"""
import argparse
import json
import math
import sys

import numpy as np
import pandas as pd
from scipy import stats

Z = 1.959964


def n_eff(w: pd.Series) -> float:
    w = w.astype(float)
    return float(w.sum() ** 2 / (w ** 2).sum()) if len(w) else 0.0


def holm(p: list) -> list:
    order = np.argsort(p)
    adj, running = [0.0] * len(p), 0.0
    for rank, i in enumerate(order):
        running = max(running, min(1.0, (len(p) - rank) * p[i]))
        adj[i] = running
    return adj


def load(path: str) -> pd.DataFrame:
    """Read responses; rows flagged exclude == True by the quality step are dropped."""
    df = pd.read_csv(path)
    if "exclude" in df:
        ex = df["exclude"].astype(str).str.lower().isin(["true", "1"])
        if ex.any():
            print(f"(dropping {int(ex.sum())} rows flagged exclude by the quality step)")
        df = df[~ex].copy()
    return df


def weights_of(df, col):
    return df[col].astype(float) if col else pd.Series(1.0, index=df.index)


# ---------------------------------------------------------------- quality
def quality(a):
    df = pd.read_csv(a.path)
    n0 = len(df)
    df["flag_duplicate"] = df.duplicated(subset=[a.id], keep="last") if a.id else False
    if a.duration:
        d = pd.to_numeric(df[a.duration], errors="coerce")
        df["flag_speeder"] = d < d.median() / 3
    else:
        df["flag_speeder"] = False
    if a.grid:
        g = df[a.grid]
        df["flag_straightliner"] = (g.nunique(axis=1, dropna=True) == 1) & g.notna().all(axis=1)
    else:
        df["flag_straightliner"] = False
    df["exclude"] = df[["flag_duplicate", "flag_speeder", "flag_straightliner"]].any(axis=1)
    print(f"Responses: {n0}")
    for f in ["flag_duplicate", "flag_speeder", "flag_straightliner"]:
        print(f"  {f}: {int(df[f].sum())}")
    print(f"  excluded (any flag): {int(df['exclude'].sum())} -> analysable n = {int((~df['exclude']).sum())}")
    if a.duration:
        print(f"  speeder threshold: under {pd.to_numeric(df[a.duration], errors='coerce').median() / 3:.0f} (one third of the median)")
    df.to_csv(a.out, index=False)
    print(f"Wrote {a.out} (filter on exclude == False; review flags before dropping)")


# ---------------------------------------------------------------- weights
def make_weights(a):
    df = load(a.path)
    pop = json.loads(a.population)
    total = sum(pop.values())
    pop = {str(k): v / total for k, v in pop.items()}
    sample = df[a.var].astype(str).value_counts(normalize=True)
    missing = set(sample.index) - set(pop)
    if missing:
        sys.exit(f"population shares missing for: {sorted(missing)}")
    raw = df[a.var].astype(str).map(lambda v: pop[v] / sample[v])
    lo, hi = a.cap
    w = raw.clip(lo, hi)
    w = w * len(w) / w.sum()  # mean weight 1
    df["weight"] = w.round(4)
    print("| cell | sample share | population share | weight |")
    print("|---|---|---|---|")
    for k in sorted(pop):
        if k in sample:
            print(f"| {k} | {sample[k]:.1%} | {pop[k]:.1%} | {w[df[a.var].astype(str) == k].iloc[0]:.3f} |")
    print(f"n = {len(df)}, effective n = {n_eff(w):.0f} (design effect {len(df) / n_eff(w):.2f})")
    if (raw < lo).any() or (raw > hi).any():
        print(f"Note: weights were capped to [{lo}, {hi}]; weighted shares will not match the population exactly")
    df.to_csv(a.out, index=False)
    print(f"Wrote {a.out}")


# ---------------------------------------------------------------- nps
def nps_stats(score: pd.Series, w: pd.Series):
    m = score.notna()
    s, w = score[m].astype(float), w[m]
    if not len(s):
        return None
    W = w.sum()
    pp = w[s >= 9].sum() / W
    pd_ = w[s <= 6].sum() / W
    ne = n_eff(w)
    var = (pp + pd_ - (pp - pd_) ** 2) / ne
    return {"n": int(m.sum()), "n_eff": ne, "promoters": pp, "passives": 1 - pp - pd_, "detractors": pd_,
            "nps": (pp - pd_) * 100, "moe": Z * math.sqrt(var) * 100, "var": var}


def nps(a):
    df = load(a.path)
    score = pd.to_numeric(df[a.score], errors="coerce")
    bad = score.notna() & ~score.between(0, 10)
    if bad.any():
        sys.exit(f"{int(bad.sum())} scores outside 0-10: check the column")
    w = weights_of(df, a.weight)
    overall = nps_stats(score, w)
    print("| group | n | promoters | passives | detractors | NPS | 95% MOE |")
    print("|---|---|---|---|---|---|---|")

    def row(name, r):
        flag = " (n < 30: directional)" if r["n"] < 30 else ""
        print(f"| {name}{flag} | {r['n']} | {r['promoters']:.1%} | {r['passives']:.1%} | {r['detractors']:.1%} | "
              f"{r['nps']:+.1f} | ±{r['moe']:.1f} |")

    row("All", overall)
    if a.by:
        groups = {}
        for g, sub in df.groupby(a.by):
            r = nps_stats(score[sub.index], w[sub.index])
            if r:
                groups[g] = r
                row(str(g), r)
        names = list(groups)
        pairs, pvals = [], []
        for i in range(len(names)):
            for j in range(i + 1, len(names)):
                r1, r2 = groups[names[i]], groups[names[j]]
                z = (r1["nps"] - r2["nps"]) / 100 / math.sqrt(r1["var"] + r2["var"])
                pairs.append((names[i], names[j], r1["nps"] - r2["nps"]))
                pvals.append(2 * stats.norm.sf(abs(z)))
        if pairs:
            print("\\nPairwise NPS differences (z-test on NPS, Holm-adjusted):")
            for (g1, g2, d), p, pa in zip(pairs, pvals, holm(pvals)):
                print(f"  {g1} vs {g2}: {d:+.1f} pts  p = {p:.4f}  adj p = {pa:.4f}" + ("  *" if pa < 0.05 else ""))


# ---------------------------------------------------------------- crosstab
def crosstab(a):
    df = load(a.path)
    df = df[df[a.row].notna() & df[a.col].notna()].copy()
    w = weights_of(df, a.weight)
    cols = sorted(df[a.col].astype(str).unique())
    df[a.col] = df[a.col].astype(str)
    if a.multi_sep:
        options = sorted({o.strip() for v in df[a.row].astype(str) for o in v.split(a.multi_sep) if o.strip()})
        ind = pd.DataFrame({o: df[a.row].astype(str).apply(lambda v, o=o: o in [x.strip() for x in v.split(a.multi_sep)])
                            for o in options}, index=df.index)
    else:
        options = list(df[a.row].astype(str).value_counts().index)
        if a.order:
            wanted = [o.strip() for o in a.order.split(",")]
            options = [o for o in wanted if o in options] + [o for o in options if o not in wanted]
        ind = pd.DataFrame({o: df[a.row].astype(str) == o for o in options}, index=df.index)

    base = {c: w[df[a.col] == c].sum() for c in cols}
    neff = {c: n_eff(w[df[a.col] == c]) for c in cols}
    header = "| answer | " + " | ".join(f"{c} (n={int((df[a.col] == c).sum())})" for c in cols) + " | total |"
    pct, tests = {}, []
    for o in options:
        for c in cols:
            m = df[a.col] == c
            p1 = w[m & ind[o]].sum() / base[c] if base[c] else float("nan")
            rest = ~m
            n1, n2 = neff[c], n_eff(w[rest])
            p2 = w[rest & ind[o]].sum() / w[rest].sum() if w[rest].sum() else float("nan")
            pooled = (p1 * n1 + p2 * n2) / (n1 + n2) if n2 else float("nan")
            se = math.sqrt(pooled * (1 - pooled) * (1 / n1 + 1 / n2)) if n2 and 0 < pooled < 1 else 0.0
            pv = 2 * stats.norm.sf(abs((p1 - p2) / se)) if se else 1.0
            pct[(o, c)] = p1
            tests.append(((o, c), pv, p1 > p2))
    adj = dict(zip([t[0] for t in tests], holm([t[1] for t in tests])))
    higher = {t[0]: t[2] for t in tests}
    print(f"Column % of {a.col}; ▲/▼ = differs from all other respondents (two-proportion z-test, Holm-adjusted p < 0.05)")
    print(header)
    print("|" + "---|" * (len(cols) + 2))
    for o in options:
        row = []
        for c in cols:
            mark = ("▲" if higher[(o, c)] else "▼") if adj[(o, c)] < 0.05 else ""
            row.append(f"{pct[(o, c)]:.1%}{mark}")
        print(f"| {o} | " + " | ".join(row) + f" | {w[ind[o]].sum() / w.sum():.1%} |")
    small = [c for c in cols if (df[a.col] == c).sum() < 30]
    if small:
        print(f"Columns with n < 30 (directional only): {small}")
    if not a.multi_sep and len(options) > 1 and len(cols) > 1:
        table = pd.crosstab(df[a.row].astype(str), df[a.col])
        chi2, p, dof, exp = stats.chi2_contingency(table)
        warn = " (some expected counts < 5: merge small answers)" if (exp < 5).any() else ""
        print(f"Chi-square test of independence (unweighted counts): chi2 = {chi2:.2f}, df = {dof}, p = {p:.4f}{warn}")
    if a.multi_sep:
        print("Multi-select: column percentages sum to more than 100%.")


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    q = sub.add_parser("quality")
    q.add_argument("path")
    q.add_argument("--id")
    q.add_argument("--duration")
    q.add_argument("--grid", nargs="*")
    q.add_argument("--out", default="flagged.csv")
    q.set_defaults(fn=quality)
    w = sub.add_parser("weights")
    w.add_argument("path")
    w.add_argument("--var", required=True)
    w.add_argument("--population", required=True, help='JSON shares, e.g. {"free": 0.7, "pro": 0.3}')
    w.add_argument("--cap", type=float, nargs=2, default=[0.3, 3.0])
    w.add_argument("--out", default="weighted.csv")
    w.set_defaults(fn=make_weights)
    n = sub.add_parser("nps")
    n.add_argument("path")
    n.add_argument("--score", required=True)
    n.add_argument("--by")
    n.add_argument("--weight")
    n.set_defaults(fn=nps)
    c = sub.add_parser("crosstab")
    c.add_argument("path")
    c.add_argument("--row", required=True)
    c.add_argument("--col", required=True)
    c.add_argument("--multi-sep")
    c.add_argument("--weight")
    c.add_argument("--order", help="comma-separated answer order for scales, e.g. 'Very satisfied,Satisfied,...'")
    c.set_defaults(fn=crosstab)
    a = ap.parse_args()
    a.fn(a)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "ga4-bigquery-analysis",
    title: "GA4 & BigQuery Analytics",
    category: "data-analytics",
    tagline: "Answer real marketing questions from GA4 — with correct BigQuery export SQL, attribution caveats and clean reporting.",
    description:
      "Analyzes Google Analytics 4 data through the UI, Explorations and the BigQuery export: writes correct SQL over events_* tables with UNNEST of event_params, builds funnels, landing page, channel and e-commerce reports, reconciles GA4 UI vs BigQuery differences and audits tracking. Use when the user asks about GA4 reports, GA4 BigQuery queries, conversion funnels, traffic drops or GA4 tracking issues.",
    tools: ["Google Analytics 4", "BigQuery", "Looker Studio", "Google Tag Manager"],
    tags: ["ga4", "google analytics", "bigquery", "web analytics", "funnels", "sql"],
    level: "advanced",
    compatibility: ["claude-ai", "claude-api", "claude-code"],
    outcomes: [
      "Correct BigQuery SQL for the requested GA4 analysis",
      "Funnel, channel or landing page report with interpretation",
      "Tracking audit with prioritized fixes",
      "Explanation of differences between GA4 UI and export numbers",
    ],
    examplePrompts: [
      "Write BigQuery SQL for a checkout funnel from our GA4 export.",
      "Organic traffic dropped 30% last week in GA4 — help me find out why.",
      "Why don't my GA4 UI numbers match BigQuery?",
    ],
    publishedAt: "2026-07-15",
    body: `# GA4 & BigQuery Analytics

Get trustworthy answers from Google Analytics 4. Know the data model (event-based, user-scoped and session-scoped attributes) and the known gaps between interfaces, and write export SQL that matches GA4 definitions as closely as possible.

## When to use
- Reports GA4's UI cannot produce (custom funnels, cohort cuts, joining CRM data).
- Investigating traffic or conversion changes.
- Tracking audits (missing events, duplicate purchases, self-referrals).
- Reconciling UI vs BigQuery.

## Inputs to gather
1. Property type (standard or 360), whether the BigQuery export is enabled (daily and/or streaming), dataset name \`analytics_<property_id>\`.
2. Key events (formerly "conversions") and e-commerce implementation (recommended events: view_item, add_to_cart, begin_checkout, purchase with items array).
3. Consent mode status (affects modeled data in the UI and what appears in the export).
4. Timezone of the property (export \`event_date\` follows the property timezone; \`event_timestamp\` is UTC microseconds).
5. The question and date range.

## GA4 export essentials
- One table per day: \`events_YYYYMMDD\`; streaming: \`events_intraday_YYYYMMDD\`. Query with a wildcard and \`_TABLE_SUFFIX BETWEEN '20260101' AND '20260131'\` for cost control.
- Parameters are in the repeated record \`event_params\` (key, value.string_value / int_value / double_value / float_value). Extract with a subquery: \`(SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id')\`.
- Session key = user_pseudo_id + ga_session_id.
- Traffic source: \`traffic_source.*\` is the user's FIRST acquisition source, not the session source. For session-level source use \`collected_traffic_source\` (available in exports since mid-2023) or \`session_traffic_source_last_click\` (added in 2024) where present; otherwise reconstruct from the session_start / page_view event \`source\`, \`medium\`, \`campaign\` params.
- E-commerce items are in the repeated \`items\` record; revenue in \`ecommerce.purchase_revenue\`.

## Workflow
1. Translate the question into events, parameters and a scope (user, session, event).
2. Write the SQL using the patterns in \`references/ga4-bigquery-queries.sql\`; always restrict \`_TABLE_SUFFIX\`; dry-run to check bytes.
3. Validate on one day against the GA4 UI. Expect differences; explain them (see below). Above ~5% on totals for unsampled, consent-unaffected metrics means a query or tracking issue.
4. Analyze: compare periods with the same weekdays; break changes into components (traffic x conversion rate x AOV; channel mix). Attribute a revenue change exactly with a log decomposition: ln(R1/R0) = ln(S1/S0) + ln(CR1/CR0) + ln(AOV1/AOV0); each term's share of the total log change is that driver's share of the revenue change, and the shares add up with no interaction residual.
5. For drops, run the diagnosis tree:
   - All channels or one? All pages or a template? All devices/browsers?
   - Did a deployment or tag change happen? Check Tag Manager versions and annotations.
   - Is it real (server logs, Search Console clicks, payment provider orders) or a tracking loss?
   - Consent banner change? Bot filtering? Referral exclusion changes (payment gateways appearing as referrals)?
6. Report with numbers, the comparison period and caveats.

## Why UI and BigQuery differ
- UI uses HyperLogLog++ approximations for user and session counts at scale; BigQuery COUNT(DISTINCT) is exact (use \`APPROX_COUNT_DISTINCT\` to approximate the UI).
- Consent mode behavioral modeling and data thresholds apply to the UI only.
- Google Signals and reporting identity (blended) affect UI user counts.
- Attribution: UI reports use the property's attribution model for key events; the export has raw events.
- Late-arriving events: daily tables can be updated for up to 72 hours.

## Tracking audit checklist
- Duplicate purchase events per transaction_id (count purchases grouped by transaction_id with count above 1).
- (not set) landing pages or sources above ~2% of sessions.
- Self-referrals and payment gateways in session sources.
- Key events firing without required parameters (value, currency).
- PII in page_location query strings (emails, phone numbers): must be removed; it violates Google's policies.
- Internal traffic filter active and developer traffic excluded.

## Output format
\`\`\`
## Question
## Method (tables, date range, definitions, scope)
## SQL (commented)
## Results (table + interpretation)
## Discrepancies and caveats
## Next steps / tracking fixes (priority, effort, owner)
\`\`\`

## Quality checklist
- Every query restricts \`_TABLE_SUFFIX\` and states the bytes it will scan (dry run) before running.
- Scope is explicit for every metric: user, session (user_pseudo_id + ga_session_id) or event.
- Session source comes from session-level fields or session_start parameters, never \`traffic_source.*\`.
- One day was reconciled against the GA4 UI and the gap is explained with the reasons listed above.
- Period comparisons use the same weekdays and the same consent / tracking setup (note any tag changes in between).
- Revenue states currency, whether tax and shipping are included, and how refunds are handled.
- No query output or report contains PII from \`page_location\` or event parameters.

## Pitfalls to avoid
- Using traffic_source.* as session source.
- Forgetting \`_TABLE_SUFFIX\` filters (full-history scans are expensive).
- Counting sessions as COUNT(DISTINCT ga_session_id) without the user id (session ids are not globally unique).
- Mixing intraday and daily tables for the same date (double counting).
- Comparing UI "Users" (active users) with total users from the export.

## Example
Input: "Organic traffic dropped 30% last week in GA4 — help me find out why." (BigQuery export enabled, property timezone Europe/Paris.)

Expected output (beginning):
\`\`\`
## Question
Is the -30% in organic sessions (Mon 2026-11-09 to Sun 11-15 vs the previous Mon-Sun) real, and where is it concentrated?

## Method
Tables: analytics_123456789.events_20261102 to events_20261115 (daily tables only, no intraday).
Session = user_pseudo_id + ga_session_id; source/medium = collected_traffic_source of the first event in the session
that carries one. Organic = medium 'organic'. Dry run: 3.1 GB.

## Results
| Landing page template | Sessions prev | Sessions last | Change |
| /blog/* | 41,200 | 39,800 | -3% |
| /product/* | 22,900 | 6,100 | -73% |
| other | 8,400 | 8,200 | -2% |
The drop is almost entirely /product/* pages. Search Console clicks for /product/* fell by a similar amount
(so it is a real traffic loss, not a tagging loss) starting on the day of release 4.12, which changed product URLs
— check redirects and canonicals next.
\`\`\`
`,
    files: [
      {
        path: "references/ga4-bigquery-queries.sql",
        content: `-- GA4 BigQuery export query patterns. Replace project.analytics_123456789.
-- Always restrict _TABLE_SUFFIX to the needed range.

-- 1) Sessions, users, key events and revenue per day
SELECT
  PARSE_DATE('%Y%m%d', event_date) AS day,
  COUNT(DISTINCT user_pseudo_id) AS users,
  COUNT(DISTINCT CONCAT(user_pseudo_id, CAST((SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS STRING))) AS sessions,
  COUNTIF(event_name = 'purchase') AS purchases,
  SUM(IF(event_name = 'purchase', ecommerce.purchase_revenue, 0)) AS revenue
FROM \`project.analytics_123456789.events_*\`
WHERE _TABLE_SUFFIX BETWEEN '20260101' AND '20260131'
GROUP BY day
ORDER BY day;

-- 2) Session-level source / medium (first event of session carrying source)
WITH ev AS (
  SELECT
    user_pseudo_id,
    (SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS session_id,
    event_timestamp,
    collected_traffic_source.manual_source AS src,
    collected_traffic_source.manual_medium AS med,
    event_name,
    ecommerce.purchase_revenue AS revenue
  FROM \`project.analytics_123456789.events_*\`
  WHERE _TABLE_SUFFIX BETWEEN '20260101' AND '20260131'
),
sessions AS (
  SELECT
    user_pseudo_id, session_id,
    ARRAY_AGG(STRUCT(src, med) IGNORE NULLS ORDER BY event_timestamp LIMIT 1)[SAFE_OFFSET(0)] AS first_src,
    COUNTIF(event_name = 'purchase') AS purchases,
    SUM(IFNULL(revenue, 0)) AS revenue
  FROM ev
  GROUP BY 1, 2
)
SELECT
  IFNULL(first_src.src, '(direct)') AS source,
  IFNULL(first_src.med, '(none)') AS medium,
  COUNT(*) AS sessions,
  SUM(purchases) AS purchases,
  SAFE_DIVIDE(COUNTIF(purchases > 0), COUNT(*)) AS session_conversion_rate,
  SUM(revenue) AS revenue
FROM sessions
GROUP BY 1, 2
ORDER BY sessions DESC;

-- 3) Closed checkout funnel per session (steps must happen in order)
WITH steps AS (
  SELECT
    CONCAT(user_pseudo_id, CAST((SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS STRING)) AS sid,
    MIN(IF(event_name = 'view_item', event_timestamp, NULL)) AS t1,
    MIN(IF(event_name = 'add_to_cart', event_timestamp, NULL)) AS t2,
    MIN(IF(event_name = 'begin_checkout', event_timestamp, NULL)) AS t3,
    MIN(IF(event_name = 'purchase', event_timestamp, NULL)) AS t4
  FROM \`project.analytics_123456789.events_*\`
  WHERE _TABLE_SUFFIX BETWEEN '20260101' AND '20260131'
  GROUP BY sid
)
SELECT
  COUNTIF(t1 IS NOT NULL) AS view_item,
  COUNTIF(t1 IS NOT NULL AND t2 > t1) AS add_to_cart,
  COUNTIF(t1 IS NOT NULL AND t2 > t1 AND t3 > t2) AS begin_checkout,
  COUNTIF(t1 IS NOT NULL AND t2 > t1 AND t3 > t2 AND t4 > t3) AS purchase
FROM steps;

-- 4) Landing pages with engagement
WITH pv AS (
  SELECT
    CONCAT(user_pseudo_id, CAST((SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS STRING)) AS sid,
    (SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'entrances') AS entrances,
    REGEXP_REPLACE((SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'page_location'), r'\\?.*$', '') AS page,
    (SELECT value.string_value FROM UNNEST(event_params) WHERE key = 'session_engaged') AS engaged
  FROM \`project.analytics_123456789.events_*\`
  WHERE _TABLE_SUFFIX BETWEEN '20260101' AND '20260131'
    AND event_name IN ('page_view', 'user_engagement')
)
SELECT
  page AS landing_page,
  COUNT(DISTINCT sid) AS sessions
FROM pv
WHERE entrances = 1
GROUP BY page
ORDER BY sessions DESC
LIMIT 100;

-- 5) Duplicate purchase audit
SELECT ecommerce.transaction_id, COUNT(*) AS purchase_events
FROM \`project.analytics_123456789.events_*\`
WHERE _TABLE_SUFFIX BETWEEN '20260101' AND '20260131'
  AND event_name = 'purchase'
GROUP BY 1
HAVING COUNT(*) > 1
ORDER BY purchase_events DESC;

-- 6) Item performance
SELECT
  i.item_name,
  SUM(i.quantity) AS units,
  SUM(i.item_revenue) AS item_revenue
FROM \`project.analytics_123456789.events_*\`, UNNEST(items) AS i
WHERE _TABLE_SUFFIX BETWEEN '20260101' AND '20260131'
  AND event_name = 'purchase'
GROUP BY 1
ORDER BY item_revenue DESC;
`,
      },
    ],
  },
  {
    slug: "data-dictionary-writer",
    title: "Data Dictionary Writer",
    category: "data-analytics",
    tagline: "Document every table and column so analysts stop guessing — generated from your schema, enriched with business meaning.",
    description:
      "Produces data dictionaries and documentation for databases, warehouses and dbt projects: table purpose and grain, column definitions, types, allowed values, keys and relationships, PII classification, freshness and caveats, output as Markdown, CSV or dbt schema.yml. Use when the user asks to document a database, write a data dictionary, describe tables, create dbt docs, or build a data catalog.",
    tools: ["dbt", "PostgreSQL", "BigQuery", "Snowflake", "Notion"],
    tags: ["data dictionary", "documentation", "dbt", "data catalog", "data governance"],
    level: "beginner",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: [
      "Table-level documentation with purpose, grain and owner",
      "Column-level dictionary with definitions, types, allowed values and PII flags",
      "Relationship map (keys, joins, ERD in Mermaid)",
      "dbt schema.yml with descriptions and tests",
      "Auto-drafted dictionary CSV, dbt schema.yml and Mermaid ERD from table extracts (profile_to_dictionary.py)",
    ],
    examplePrompts: [
      "Here's our Postgres schema dump — write a data dictionary.",
      "Generate dbt schema.yml docs and tests for these models.",
      "Document our BigQuery dataset for new analysts.",
    ],
    publishedAt: "2026-09-03",
    body: `# Data Dictionary Writer

Create documentation an analyst can trust on day one: what each table is, what one row means, how to join it, and which columns carry traps.

## When to use
- Documenting a database, warehouse dataset or dbt project.
- Onboarding analysts; preparing for a data catalog (DataHub, Atlan, dbt Explorer).
- Before a GDPR/PII review where columns need classification.

## Inputs to gather
1. Schema metadata. Ask the user to run one of:
   - PostgreSQL: \`SELECT table_name, column_name, data_type, is_nullable FROM information_schema.columns WHERE table_schema = 'public' ORDER BY table_name, ordinal_position;\`
   - BigQuery: \`SELECT table_name, column_name, data_type, is_nullable FROM my_project.my_dataset.INFORMATION_SCHEMA.COLUMNS ORDER BY table_name, ordinal_position;\`
   - Snowflake: \`SELECT table_name, column_name, data_type, is_nullable, comment FROM information_schema.columns WHERE table_schema = 'PUBLIC';\`
   - dbt: the model SQL files and existing yml.
2. Constraints / foreign keys if declared, and sample rows (5-10 per table, anonymized).
3. Value profiles for categorical columns: \`SELECT col, COUNT(*) FROM t GROUP BY 1 ORDER BY 2 DESC LIMIT 20\`.
4. Business glossary or existing docs; who owns each domain.
5. Output target: Markdown, CSV/Sheets, Notion, or dbt yml.

## Workflow
0. **Draft from data, then write meaning.** When extracts are available (CSV or Parquet, one file per table, anonymized or sampled), run \`scripts/profile_to_dictionary.py\` first. It fills the mechanical fields — type, nullability, null %, allowed values, PK candidates, FK candidates verified by value containment (at least 99% of values found in the target key), PII guesses from names and value patterns, masked examples — and writes a \`dbt schema.yml\` skeleton with tests and a Mermaid ERD. Your job is then the part a script cannot do: definitions, grain wording, null meaning, traps.
1. **Inventory.** List tables with row counts; classify each as source/raw, staging, intermediate, fact, dimension, snapshot, or lookup. Mark deprecated or unused tables.
2. **Table-level doc.** For each table: purpose (one sentence, business language), grain ("one row per order line"), primary key, update method and frequency, owner, upstream sources, known caveats.
3. **Column-level doc.** For each column:
   - Definition in business terms, not a restatement of the name ("created_at: timestamp (UTC) when the customer submitted checkout, not when payment cleared").
   - Type, nullability and what NULL means.
   - Allowed values / enum mapping (status codes explained), units and currency, timezone.
   - Key role: PK, FK (to table.column), natural key.
   - Sensitivity: none / internal / PII / sensitive PII (health, financial, government ID). Direct identifiers (email, phone, name, IP address) are PII.
   - Example value (anonymized).
4. **Trace before you define.** For derived columns (dbt models, views), read the SQL that produces them and state the actual rule: \`is_active\` defined as "has logged in within 30 days of the snapshot date" is useful; "whether the user is active" is not. Where two models compute the same business term differently, list both and flag the conflict for the owner.
5. **Infer carefully.** Where meaning is inferred from names or data, mark the definition with "(inferred — confirm)" so owners can validate. Never present a guess as fact.
6. **Relationships.** Derive joins from FKs and naming conventions (\`customer_id\` to \`customers.id\`); check cardinality with sample queries; render a Mermaid ERD for the core model.
7. **Traps section.** Document gotchas: soft-deleted rows (\`deleted_at\`), test accounts, currency mixes, timezone differences, late-arriving data, duplicated events.
8. **dbt output (if dbt).** Write \`schema.yml\` with descriptions and generic tests: \`unique\` and \`not_null\` on primary keys, \`relationships\` on foreign keys, \`accepted_values\` on enums. Use doc blocks (\`{% docs %}\`) for long shared definitions.
9. **Glossary.** Business terms (active customer, MRR, churned) with precise definitions and the columns/models implementing them.

## Output format
Markdown per table:
\`\`\`
## orders
Purpose: ...  |  Grain: one row per order  |  PK: order_id  |  Owner: ...  |  Refresh: hourly
Upstream: shopify.orders  |  Caveats: ...
| Column | Type | Null | Definition | Values / units | Key | Sensitivity |
\`\`\`
dbt yml example:
\`\`\`yaml
version: 2
models:
  - name: fct_orders
    description: "One row per paid order. Excludes test orders and fully refunded orders."
    columns:
      - name: order_id
        description: "Shopify order identifier."
        data_tests: [unique, not_null]
      - name: customer_id
        description: "FK to dim_customers."
        data_tests:
          - relationships:
              to: ref('dim_customers')
              field: customer_id
      - name: status
        data_tests:
          - accepted_values:
              values: ['paid', 'partially_refunded']
\`\`\`
(dbt 1.8+ uses \`data_tests:\`; older versions use \`tests:\`. Match the project's version.)

Also see \`templates/data-dictionary.csv\` for a spreadsheet layout.

## Using the bundled script
\`\`\`bash
python scripts/profile_to_dictionary.py extracts/orders.csv extracts/customers.csv \\
  --out dictionary.csv --dbt schema.yml --erd erd.md
\`\`\`
Output columns match the template. Everything it writes is marked \`inferred - confirm\`; never publish its PK/FK/PII guesses without checking them (a column can be unique in a sample and not in production; a free-text column can contain emails the pattern check missed). Requires pandas (pyarrow for Parquet).

## Quality checklist
- Every table has a grain sentence.
- Every column definition adds information beyond the column name.
- Inferred definitions are marked for confirmation.
- PII columns flagged; no real personal data in examples.
- Enums fully decoded; units and timezones stated.

## Pitfalls to avoid
- Copying column names as definitions ("user_id: the user id").
- Documenting the raw layer only while analysts use marts.
- Forgetting to version and date the dictionary.
- Writing docs outside the repo when dbt is used (they drift); keep them in yml.

## Example
Input: "Document these two tables for new analysts" + \`orders.csv\` (2,000 rows) and \`customers.csv\` (300 rows).

Expected output (beginning):
\`\`\`
## orders
Purpose: paid and refunded web-shop orders (inferred — confirm)  |  Grain: one row per order  |  PK: order_id
Upstream: shop backend export  |  Refresh: TBD  |  Owner: TBD
Caveats: status mixes refunded and partially refunded orders — revenue analyses must filter or net refunds.
| Column | Type | Null | Definition | Values / units | Key | Sensitivity |
| order_id | INTEGER | NO | Order number shown to the customer (inferred — confirm) | 1000-2999 | PK | none |
| customer_id | STRING | NO | Customer who placed the order | c_<n> | FK -> customers.customer_id (100% match) | internal |
| status | STRING | NO | Payment state at export time (inferred — confirm) | paid 85%, refunded 10%, partially_refunded 5% | | none |
| coupon_code | STRING | YES (80%) | Promo code entered at checkout; NULL = no code used (inferred — confirm) | WELCOME10 | | none |

## customers
| email | STRING | NO | Login and contact email | | natural key? | PII — mask in shared extracts |
\`\`\`
`,
    files: [
      {
        path: "templates/data-dictionary.csv",
        content: `table,table_grain,column,data_type,nullable,null_meaning,definition,allowed_values_or_units,key_role,references,sensitivity,example,owner,status,last_reviewed
orders,one row per order,order_id,STRING,NO,,Unique order identifier from Shopify,,PK,,none,#1042,data-team,confirmed,2026-09-01
orders,one row per order,customer_id,STRING,YES,guest checkout,Customer who placed the order,,FK,customers.customer_id,internal,c_8812,data-team,confirmed,2026-09-01
orders,one row per order,created_at,TIMESTAMP,NO,,When checkout was submitted (UTC),UTC,,,none,2026-08-30T14:02:11Z,data-team,inferred - confirm,2026-09-01
orders,one row per order,total_price,NUMERIC,NO,,Order total including tax and shipping,EUR,,,none,59.90,finance,confirmed,2026-09-01
customers,one row per customer,email,STRING,YES,not collected,Customer email address,,natural key,,PII,jane.doe@example.com,crm-team,confirmed,2026-09-01
`,
      },
      {
        path: "scripts/profile_to_dictionary.py",
        content: `#!/usr/bin/env python3
"""Draft a data dictionary from table extracts (CSV or Parquet, one file per table).

python profile_to_dictionary.py data/orders.csv data/customers.csv --out dictionary.csv \\
    [--dbt schema.yml] [--erd erd.md] [--sample 200000]

For each column it infers: type, nullability and null %, distinct count, masked example,
allowed values (<= 15 distinct), key role (PK candidate / FK candidate verified by value
containment against other tables' PK candidates), and a sensitivity guess (PII by name and
value patterns). Every inferred field is marked status = "inferred - confirm": an owner must
review definitions before publishing. Output columns match templates/data-dictionary.csv.
Requires pandas (pyarrow for Parquet).
"""
import argparse
import csv
import re
from pathlib import Path

import pandas as pd

PII_NAME = re.compile(r"(^|_)(e?mail|phone|mobile|first_?name|last_?name|full_?name|surname|address|street|"
                      r"zip|postcode|postal|ip(_address)?|dob|birth|ssn|passport|iban|national_id|tax_id)($|_)")
SENSITIVE_NAME = re.compile(r"(^|_)(health|diagnos|religion|ethnic|salary|iban|card|ssn|passport|national_id)($|_)")
VALUE_PATTERNS = {
    "email": re.compile(r"^[^@\\s]+@[^@\\s]+\\.[a-z]{2,}$", re.I),
    "phone": re.compile(r"^\\+?[\\d\\s().-]{8,}$"),
    "ipv4": re.compile(r"^(\\d{1,3}\\.){3}\\d{1,3}$"),
    "iban": re.compile(r"^[A-Z]{2}\\d{2}[A-Z0-9]{10,30}$"),
}
FIELDS = ["table", "table_grain", "column", "data_type", "nullable", "null_meaning", "definition",
          "allowed_values_or_units", "key_role", "references", "sensitivity", "example", "owner", "status",
          "last_reviewed"]


def read(path: Path, sample: int) -> pd.DataFrame:
    if path.suffix.lower() == ".parquet":
        df = pd.read_parquet(path)
    else:
        df = pd.read_csv(path, low_memory=False, nrows=sample)
    return df.head(sample)


def infer_type(s: pd.Series) -> str:
    if pd.api.types.is_bool_dtype(s):
        return "BOOLEAN"
    if pd.api.types.is_integer_dtype(s):
        return "INTEGER"
    if pd.api.types.is_float_dtype(s):
        nn = s.dropna()
        return "INTEGER" if len(nn) and (nn % 1 == 0).all() else "NUMERIC"
    if pd.api.types.is_datetime64_any_dtype(s):
        return "TIMESTAMP"
    v = s.dropna().astype(str)
    if len(v):
        if v.str.match(r"^\\d{4}-\\d{2}-\\d{2}$").mean() > 0.95:
            return "DATE"
        if v.str.match(r"^\\d{4}-\\d{2}-\\d{2}[ T]\\d{2}:\\d{2}").mean() > 0.95:
            return "TIMESTAMP"
    return "STRING"


def sensitivity(name: str, s: pd.Series, typ: str) -> str:
    n = name.lower()
    if SENSITIVE_NAME.search(n):
        return "sensitive PII (inferred)"
    hits = []
    if typ == "STRING":  # value patterns only make sense on text (dates and amounts look like phone numbers)
        v = s.dropna().astype(str).head(500)
        v = v[~v.str.match(r"^\\d{4}-\\d{2}-\\d{2}")]
        for k, rx in VALUE_PATTERNS.items():
            ok = v.str.match(rx)
            if k == "phone":
                ok &= v.str.count(r"\\d") >= 8
            if len(v) and ok.mean() > 0.8:
                hits.append(k)
    if PII_NAME.search(n) or hits:
        return "PII (inferred" + (f": values look like {hits[0]}" if hits else "") + ")"
    return "none (inferred)"


def mask(value, sens: str) -> str:
    text = str(value)
    if sens.startswith(("PII", "sensitive")):
        if "@" in text:
            user, _, dom = text.partition("@")
            return user[:1] + "***@" + dom
        return text[:2] + "***" if len(text) > 2 else "***"
    return text[:60]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+", type=Path)
    ap.add_argument("--out", default="dictionary.csv")
    ap.add_argument("--dbt")
    ap.add_argument("--erd")
    ap.add_argument("--sample", type=int, default=200_000)
    a = ap.parse_args()

    tables = {p.stem: read(p, a.sample) for p in a.files}
    pk = {}
    for t, df in tables.items():
        cands = [c for c in df.columns if df[c].notna().all() and df[c].is_unique and len(df) > 1
                 and infer_type(df[c]) in ("INTEGER", "STRING")]
        named = [c for c in cands if c.lower() in ("id", f"{t.rstrip('s')}_id", f"{t}_id")]
        pk[t] = (named or [c for c in cands if c.lower().endswith("id")] or cands[:1])[:1]

    rows, rels, tests = [], [], {}
    for t, df in tables.items():
        tests[t] = []
        for c in df.columns:
            s = df[c]
            typ = infer_type(s)
            sens = sensitivity(c, s, typ)
            nn = s.dropna()
            nunique = int(nn.nunique())
            role, ref = "", ""
            if c in pk[t]:
                role = "PK candidate"
            elif c.lower().endswith("_id"):
                for t2, keys in pk.items():
                    if t2 == t or not keys:
                        continue
                    target = tables[t2][keys[0]].dropna().astype(str)
                    vals = nn.astype(str)
                    if len(vals) and vals.isin(set(target)).mean() >= 0.99:
                        role, ref = "FK candidate", f"{t2}.{keys[0]}"
                        coverage = vals.isin(set(target)).mean()
                        rels.append((t, c, t2, keys[0], coverage))
                        break
                else:
                    role = "FK? (no matching table supplied)"
            allowed = ""
            if 0 < nunique <= 15 and typ in ("STRING", "INTEGER", "BOOLEAN") and not sens.startswith(("PII", "sensitive")) \\
                    and role != "PK candidate" and len(nn) >= 3 * nunique:
                vc = nn.astype(str).value_counts()
                allowed = "; ".join(f"{k} ({v / len(nn):.0%})" for k, v in vc.items())
            if typ in ("NUMERIC", "INTEGER") and not allowed and len(nn):
                allowed = f"range {nn.min():g} to {nn.max():g}"
            null_pct = s.isna().mean() * 100
            rows.append({
                "table": t, "table_grain": f"one row per {pk[t][0]} (inferred - confirm)" if pk[t] else "TBD - no unique key found",
                "column": c, "data_type": typ, "nullable": "YES" if null_pct else "NO",
                "null_meaning": f"{null_pct:.1f}% null - meaning TBD" if null_pct else "",
                "definition": "TBD (write in business terms; do not restate the name)",
                "allowed_values_or_units": allowed, "key_role": role, "references": ref, "sensitivity": sens,
                "example": mask(nn.iloc[0], sens) if len(nn) else "", "owner": "TBD",
                "status": "inferred - confirm", "last_reviewed": "",
            })
            col_tests = []
            if role == "PK candidate":
                col_tests += ["unique", "not_null"]
            if role == "FK candidate":
                t2, k2 = ref.split(".")
                col_tests.append({"relationships": {"to": f"ref('{t2}')", "field": k2}})
            if allowed and ";" in allowed and typ == "STRING":
                col_tests.append({"accepted_values": {"values": [x.rsplit(" (", 1)[0] for x in allowed.split("; ")]}})
            tests[t].append((c, typ, sens, col_tests))

    with open(a.out, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=FIELDS)
        w.writeheader()
        w.writerows(rows)
    print(f"Wrote {a.out}: {len(rows)} columns across {len(tables)} tables")
    for t in tables:
        print(f"  {t}: {len(tables[t]):,} rows sampled, key = {pk[t] or 'none found'}")
    for t, c, t2, k2, cov in rels:
        print(f"  relationship: {t}.{c} -> {t2}.{k2} ({cov:.1%} of values match)")
    pii = [r for r in rows if not r["sensitivity"].startswith("none")]
    if pii:
        print(f"  {len(pii)} column(s) flagged PII/sensitive: " + ", ".join(f"{r['table']}.{r['column']}" for r in pii))

    if a.dbt:
        def q(v):
            return "'" + str(v).replace("'", "''") + "'"
        out = ["version: 2", "", "models:"]
        for t, cols in tests.items():
            out += [f"  - name: {t}", f"    description: {q('TBD: purpose. Grain: one row per ' + (pk[t][0] if pk[t] else '?') + '.')}", "    columns:"]
            for c, typ, sens, col_tests in cols:
                out.append(f"      - name: {c}")
                desc = "TBD" + (" [PII]" if not sens.startswith("none") else "")
                out.append(f"        description: {q(desc)}")
                if col_tests:
                    out.append("        data_tests:")
                    for tst in col_tests:
                        if isinstance(tst, str):
                            out.append(f"          - {tst}")
                        elif "relationships" in tst:
                            r = tst["relationships"]
                            out += ["          - relationships:", f"              to: {r['to']}", f"              field: {r['field']}"]
                        else:
                            vals = ", ".join(q(v) for v in tst["accepted_values"]["values"])
                            out += ["          - accepted_values:", f"              values: [{vals}]"]
        Path(a.dbt).write_text("\\n".join(out) + "\\n")
        print(f"Wrote {a.dbt} (dbt 1.8+ 'data_tests:'; rename to 'tests:' for older projects)")

    if a.erd:
        lines = ["\`\`\`mermaid", "erDiagram"]
        for t, cols in tests.items():
            lines.append(f"    {t} {{")
            for c, typ, sens, col_tests in cols:
                tag = " PK" if c in pk[t] else (" FK" if any(r[0] == t and r[1] == c for r in rels) else "")
                lines.append(f"        {typ.lower()} {c}{tag}")
            lines.append("    }")
        for t, c, t2, k2, cov in rels:
            lines.append(f"    {t2} ||--o{{ {t} : \\"{c}\\"")
        lines.append("\`\`\`")
        Path(a.erd).write_text("\\n".join(lines) + "\\n")
        print(f"Wrote {a.erd}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
];

export default skills;
