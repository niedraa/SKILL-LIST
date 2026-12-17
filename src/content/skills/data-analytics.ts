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
6. **Warehouse specifics.**
   - BigQuery: filter on the partition column with constant expressions so pruning happens; cluster on high-cardinality filter columns; avoid \`SELECT *\`; use \`APPROX_COUNT_DISTINCT\` where exactness is unnecessary; materialize repeated CTEs (BigQuery may re-evaluate a CTE each time it is referenced).
   - Snowflake: check "Partitions scanned vs total" in the profile; consider a clustering key when pruning is poor; watch "Bytes spilled to remote storage" (scale warehouse or reduce data).
7. **Verify.** Re-run the plan, compare actual time, rows and buffers. Confirm the result set is identical: \`(SELECT * FROM old EXCEPT SELECT * FROM new)\` both ways, or compare counts and checksums.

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
   - Booleans: map yes/no/y/n/true/false/1/0 case-insensitively.
   - Categories: lowercase + strip, then map known variants ("U.S.", "usa", "United States" to "US"). Convert low-cardinality columns to \`category\` dtype.
   - IDs: keep as strings (leading zeros, long numbers lose precision as floats).
4. **Deduplicate.** First exact duplicates, then duplicates on the business key. When key-duplicates disagree, keep the most recent (by an updated_at column) or the most complete row, and log the rule.
5. **Missing values.** Decide per column, never blanket \`fillna(0)\`:
   - Missing because "not applicable": leave NaN or use an explicit category "none".
   - Missing at random, less than 5% and used for modelling: median/mode imputation with an \`_was_missing\` flag column.
   - Key or target columns missing: drop the row and log it.
6. **Outliers.** Flag, do not delete, unless they are impossible (negative age, price over business maximum). Use IQR (Q1 - 1.5 IQR, Q3 + 1.5 IQR) for symmetric-ish data and percentiles (p0.5 / p99.5) for skewed data. Add an \`is_outlier_<col>\` boolean.
7. **Validate.** Assert the rules: unique key, non-null required columns, ranges, allowed values. The script must exit non-zero if a rule fails so it can run in CI or a scheduler.
8. **Write outputs.** Parquet (keeps dtypes) plus CSV if the user needs Excel. Write the cleaning log as Markdown.

## Using the bundled script
\`scripts/clean_data.py\` is a working, generic pipeline. Copy it, then edit the CONFIG dictionary at the top (column maps, key columns, rules). Run:
\`\`\`bash
python scripts/clean_data.py input.csv --out clean.parquet --log cleaning_log.md
python scripts/clean_data.py input.csv --profile-only
\`\`\`
Requires pandas 2.x (and pyarrow for Parquet).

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
`,
    files: [
      {
        path: "scripts/clean_data.py",
        content: `#!/usr/bin/env python3
"""Generic, reproducible pandas cleaning pipeline.

Usage:
    python clean_data.py input.csv --out clean.parquet --log cleaning_log.md
    python clean_data.py input.xlsx --profile-only

Edit CONFIG below to adapt it to a dataset. Requires pandas>=2.0 (pyarrow for parquet).
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

import numpy as np
import pandas as pd

CONFIG = {
    "key_columns": [],            # e.g. ["order_id"]; empty = exact duplicates only
    "recency_column": None,       # e.g. "updated_at" to keep latest duplicate
    "id_columns": [],             # kept as strings
    "numeric_columns": [],        # forced numeric (currency symbols stripped)
    "date_columns": [],           # parsed to datetime
    "dayfirst": None,             # True/False/None (None = auto-detect)
    "boolean_columns": [],
    "category_maps": {},          # {"country": {"usa": "US", "united states": "US"}}
    "required_columns": [],       # rows missing these are dropped
    "ranges": {},                 # {"price": [0, 100000]}
    "outlier_columns": [],        # flagged with IQR rule
}

log: list[str] = []


def note(msg: str) -> None:
    log.append(msg)
    print(f"- {msg}")


def snake(name: str) -> str:
    name = re.sub(r"[^0-9a-zA-Z]+", "_", str(name).strip())
    name = re.sub(r"([a-z0-9])([A-Z])", r"\\1_\\2", name)
    return re.sub(r"_+", "_", name).strip("_").lower() or "col"


def read_any(path: Path) -> pd.DataFrame:
    str_cols = {c: str for c in CONFIG["id_columns"]}
    if path.suffix.lower() in {".xlsx", ".xls"}:
        return pd.read_excel(path, dtype=str_cols or None)
    return pd.read_csv(path, dtype=str_cols or None, encoding_errors="replace")


def profile(df: pd.DataFrame) -> pd.DataFrame:
    rows = []
    for c in df.columns:
        s = df[c]
        sample = s.dropna().astype(str).head(200)
        numeric_like = sample.str.replace(r"[\\s,$€£%]", "", regex=True).str.match(r"^-?\\d+(\\.\\d+)?$").mean() if len(sample) else 0
        rows.append({
            "column": c,
            "dtype": str(s.dtype),
            "null_pct": round(s.isna().mean() * 100, 2),
            "unique": int(s.nunique(dropna=True)),
            "top": (s.value_counts(dropna=True).index[0] if s.notna().any() else None),
            "numeric_like_pct": round(float(numeric_like) * 100, 1),
        })
    return pd.DataFrame(rows)


def to_number(s: pd.Series) -> pd.Series:
    if pd.api.types.is_numeric_dtype(s):
        return s
    t = s.astype("string").str.strip().str.replace(r"[\\s$€£%]", "", regex=True)
    # European format 1.234,56 -> 1234.56 when comma is the last separator
    euro = t.str.contains(r"^-?\\d{1,3}(?:\\.\\d{3})*,\\d+$", na=False)
    t = t.where(~euro, t.str.replace(".", "", regex=False).str.replace(",", ".", regex=False))
    t = t.str.replace(",", "", regex=False)
    return pd.to_numeric(t, errors="coerce")


def detect_dayfirst(s: pd.Series) -> bool:
    parts = s.dropna().astype(str).str.extract(r"^(\\d{1,2})[/.-](\\d{1,2})[/.-]")
    if parts.empty:
        return False
    first = pd.to_numeric(parts[0], errors="coerce")
    second = pd.to_numeric(parts[1], errors="coerce")
    return bool((first > 12).sum() > (second > 12).sum())


def clean(df: pd.DataFrame) -> pd.DataFrame:
    n0 = len(df)
    df = df.rename(columns=lambda c: snake(c))
    if df.columns.duplicated().any():
        counts: dict[str, int] = {}
        new = []
        for c in df.columns:
            counts[c] = counts.get(c, 0) + 1
            new.append(c if counts[c] == 1 else f"{c}_{counts[c]}")
        df.columns = new
    note(f"Normalized {len(df.columns)} column names to snake_case")

    before = df.shape
    df = df.dropna(how="all").dropna(axis=1, how="all")
    note(f"Dropped {before[0] - df.shape[0]} empty rows and {before[1] - df.shape[1]} empty columns")

    obj_cols = df.select_dtypes(include=["object", "string"]).columns
    for c in obj_cols:
        df[c] = df[c].astype("string").str.strip().replace({"": pd.NA, "nan": pd.NA, "NULL": pd.NA, "N/A": pd.NA, "n/a": pd.NA})

    for c in CONFIG["id_columns"]:
        if c in df:
            df[c] = df[c].astype("string")

    for c in CONFIG["numeric_columns"]:
        if c in df:
            had = df[c].notna().sum()
            df[c] = to_number(df[c])
            lost = had - df[c].notna().sum()
            note(f"{c}: converted to numeric ({lost} non-empty values could not be parsed -> NaN)")

    for c in CONFIG["date_columns"]:
        if c in df:
            dayfirst = CONFIG["dayfirst"] if CONFIG["dayfirst"] is not None else detect_dayfirst(df[c])
            had = df[c].notna().sum()
            df[c] = pd.to_datetime(df[c], errors="coerce", dayfirst=dayfirst, format="mixed")
            note(f"{c}: parsed dates (dayfirst={dayfirst}), {had - df[c].notna().sum()} unparseable -> NaT")

    truthy = {"true", "yes", "y", "1", "oui", "t"}
    falsy = {"false", "no", "n", "0", "non", "f"}
    for c in CONFIG["boolean_columns"]:
        if c in df:
            low = df[c].astype("string").str.lower()
            df[c] = low.map(lambda v: True if v in truthy else (False if v in falsy else pd.NA)).astype("boolean")
            note(f"{c}: mapped to boolean")

    for c, mapping in CONFIG["category_maps"].items():
        if c in df:
            low = df[c].astype("string").str.lower()
            mapped = low.map(lambda v: mapping.get(v, v) if v is not pd.NA else v)
            changed = int((mapped != low).fillna(False).sum())
            df[c] = mapped.astype("category")
            note(f"{c}: normalized categories ({changed} values remapped)")

    for c in CONFIG["required_columns"]:
        if c in df:
            n = len(df)
            df = df[df[c].notna()]
            note(f"Dropped {n - len(df)} rows missing required column {c}")

    n = len(df)
    df = df.drop_duplicates()
    note(f"Removed {n - len(df)} exact duplicate rows")
    keys = [k for k in CONFIG["key_columns"] if k in df]
    if keys:
        n = len(df)
        rc = CONFIG["recency_column"]
        if rc and rc in df:
            df = df.sort_values(rc).drop_duplicates(subset=keys, keep="last")
        else:
            df = df.assign(_completeness=df.notna().sum(axis=1)).sort_values("_completeness").drop_duplicates(subset=keys, keep="last").drop(columns="_completeness")
        note(f"Removed {n - len(df)} duplicates on key {keys}")

    for c in CONFIG["outlier_columns"]:
        if c in df and pd.api.types.is_numeric_dtype(df[c]):
            q1, q3 = df[c].quantile([0.25, 0.75])
            iqr = q3 - q1
            flag = (df[c] < q1 - 1.5 * iqr) | (df[c] > q3 + 1.5 * iqr)
            df[f"is_outlier_{c}"] = flag.fillna(False)
            note(f"{c}: flagged {int(flag.sum())} IQR outliers (not removed)")

    note(f"Rows: {n0} -> {len(df)}")
    return df.reset_index(drop=True)


def validate(df: pd.DataFrame) -> list[str]:
    errors = []
    keys = [k for k in CONFIG["key_columns"] if k in df]
    if keys and df.duplicated(subset=keys).any():
        errors.append(f"Key {keys} is not unique")
    for c in CONFIG["required_columns"]:
        if c in df and df[c].isna().any():
            errors.append(f"Required column {c} has nulls")
    for c, (lo, hi) in CONFIG["ranges"].items():
        if c in df:
            bad = df[(df[c] < lo) | (df[c] > hi)]
            if len(bad):
                errors.append(f"{c}: {len(bad)} values outside [{lo}, {hi}]")
    return errors


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("input", type=Path)
    ap.add_argument("--out", type=Path, default=Path("clean.parquet"))
    ap.add_argument("--log", type=Path, default=Path("cleaning_log.md"))
    ap.add_argument("--profile-only", action="store_true")
    args = ap.parse_args()

    raw = read_any(args.input)
    print(f"Loaded {args.input}: {raw.shape[0]} rows x {raw.shape[1]} cols")
    prof = profile(raw)
    print(prof.to_string(index=False))
    if args.profile_only:
        return 0

    df = clean(raw)
    errors = validate(df)
    if args.out.suffix == ".parquet":
        df.to_parquet(args.out, index=False)
    else:
        df.to_csv(args.out, index=False)
    args.log.write_text("# Cleaning log\\n\\n" + "\\n".join(f"{i}. {m}" for i, m in enumerate(log, 1))
                        + ("\\n\\n## Validation errors\\n" + "\\n".join(f"- {e}" for e in errors) + "\\n" if errors else "\\n\\nValidation: all rules passed\\n"))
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
8. **Segment and test significance.** For two segments at a given period, a two-proportion z-test is adequate; flag differences on cohorts with under ~100 users as directional only.
9. **Write the memo** (format below).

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
Use \`scripts/cohort_retention.py\`:
\`\`\`bash
python scripts/cohort_retention.py orders.csv --user customer_id --date order_date --freq M --out retention.csv --plot retention.png
\`\`\`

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
`,
    files: [
      {
        path: "scripts/cohort_retention.py",
        content: `#!/usr/bin/env python3
"""Cohort retention triangle from an activity/orders file.

python cohort_retention.py orders.csv --user customer_id --date order_date --freq M \\
    --out retention.csv --plot retention.png [--rolling]

freq: D (day), W (ISO week), M (month). Requires pandas, matplotlib (for --plot).
"""
import argparse

import numpy as np
import pandas as pd


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--user", required=True)
    ap.add_argument("--date", required=True)
    ap.add_argument("--freq", default="M", choices=["D", "W", "M"])
    ap.add_argument("--out", default="retention.csv")
    ap.add_argument("--plot")
    ap.add_argument("--rolling", action="store_true", help="unbounded retention")
    a = ap.parse_args()

    df = pd.read_csv(a.path, usecols=[a.user, a.date])
    df[a.date] = pd.to_datetime(df[a.date], errors="coerce")
    df = df.dropna()
    period_alias = {"D": "D", "W": "W-SUN", "M": "M"}[a.freq]
    df["period"] = df[a.date].dt.to_period(period_alias)
    df["cohort"] = df.groupby(a.user)["period"].transform("min")
    df["n"] = (df["period"] - df["cohort"]).apply(lambda x: x.n)

    current = pd.Timestamp.today().to_period(period_alias)
    df = df[df["period"] < current]

    active = df.drop_duplicates([a.user, "cohort", "n"])
    if a.rolling:
        last_n = active.groupby([a.user, "cohort"])["n"].max().reset_index()
        rows = []
        for _, r in last_n.iterrows():
            for k in range(int(r["n"]) + 1):
                rows.append((r[a.user], r["cohort"], k))
        active = pd.DataFrame(rows, columns=[a.user, "cohort", "n"])

    counts = active.groupby(["cohort", "n"])[a.user].nunique().unstack(fill_value=0)
    sizes = df.groupby("cohort")[a.user].nunique()
    pct = counts.div(sizes, axis=0)

    # mask periods that cannot be observed yet
    for cohort in pct.index:
        max_obs = (current - cohort).n - 1
        pct.loc[cohort, [c for c in pct.columns if c > max_obs]] = np.nan

    out = pct.round(4)
    out.insert(0, "cohort_size", sizes)
    out.index = out.index.astype(str)
    out.to_csv(a.out)
    weights = sizes.reindex(pct.index)
    weighted = {c: float(np.nansum(pct[c] * weights) / weights[pct[c].notna()].sum()) for c in pct.columns if pct[c].notna().any()}
    print("Weighted retention by period:")
    for k, v in weighted.items():
        print(f"  {a.freq}{k}: {v:.1%}")
    print(f"Wrote {a.out}")

    if a.plot:
        import matplotlib.pyplot as plt

        fig, ax = plt.subplots(figsize=(max(8, len(pct.columns) * 0.6), max(4, len(pct) * 0.35)))
        im = ax.imshow(pct.values.astype(float), cmap="Greens", vmin=0, vmax=1, aspect="auto")
        ax.set_xticks(range(len(pct.columns)), [f"{a.freq}{c}" for c in pct.columns])
        ax.set_yticks(range(len(pct.index)), [f"{c} (n={sizes[c]})" for c in pct.index])
        for i in range(pct.shape[0]):
            for j in range(pct.shape[1]):
                v = pct.values[i, j]
                if not np.isnan(v):
                    ax.text(j, i, f"{v:.0%}", ha="center", va="center", fontsize=7, color="white" if v > 0.5 else "black")
        ax.set_title("Cohort retention" + (" (rolling)" if a.rolling else ""))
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
\`\`\`
Requires numpy and scipy.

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
Requires numpy, scipy.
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
    t, pv = stats.ttest_ind_from_stats(m1, s1, n1, m2, s2, n2, equal_var=False)
    se = math.sqrt(s1 ** 2 / n1 + s2 ** 2 / n2)
    df = se ** 4 / ((s1 ** 2 / n1) ** 2 / (n1 - 1) + (s2 ** 2 / n2) ** 2 / (n2 - 1))
    tc = stats.t.ppf(1 - a.alpha / 2, df)
    d = m2 - m1
    print(f"Control mean {m1:.4f} (n={n1}), variant mean {m2:.4f} (n={n2})")
    print(f"Diff {d:+.4f}  CI [{d - tc * se:+.4f}, {d + tc * se:+.4f}]  rel {d / m1:+.2%}")
    print(f"Welch t = {t:.3f}, df = {df:.1f}, p = {pv:.4f}")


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
6. **Context on every number.** Comparison period (WoW, MoM, YoY same weekday-aligned), target, and conditional colour only for meaning (red = below target), never decoration. Use one accent colour; grey for everything else.
7. **Trust features.** "Last refreshed" timestamp, a definitions tab, data source notes, and known-issues callout.
8. **Write the build spec** for the tool: data sources, calculated fields (in the tool's syntax), filters, page list, chart per tile, refresh schedule, permissions.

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
7. **Final fit and intervals.** Refit on all data. Report 80% and 95% prediction intervals. If the model does not provide them, use residual bootstrap from the backtest errors.
8. **Overlay known events.** Adjust for planned events with explicit, documented uplift assumptions; never hide them inside the model.
9. **Communicate.** Point forecast, ranges, what would make it wrong, and when to re-forecast.

## Using the bundled script
\`\`\`bash
python scripts/forecast.py sales.csv --date date --value orders --freq W --horizon 12 --season 52 --out forecast.csv --plot forecast.png
\`\`\`
It compares seasonal naive vs Holt-Winters (additive and multiplicative when values are positive) with a rolling-origin backtest and writes the best model's forecast with simulated intervals. Requires pandas, numpy, statsmodels, matplotlib.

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
2. **Data quality.** Missing values by column (and whether missingness correlates with the target or time), duplicates, impossible values, inconsistent categories, constant columns, leakage candidates (columns created after the outcome). Run \`scripts/eda_profile.py\` for a first pass.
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

python eda_profile.py data.csv --target churned --outdir eda_out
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
        pairs = corr.where(np.triu(np.ones(corr.shape), 1).astype(bool)).stack().sort_values(key=np.abs, ascending=False).head(10)
        lines += ["", "## Top Spearman correlations", "", "| pair | rho |", "|---|---|"]
        lines += [f"| {i} / {j} | {v:.2f} |" for (i, j), v in pairs.items()]

    if a.target and a.target in df:
        t = df[a.target]
        if t.nunique() == 2:
            y = (t == sorted(t.dropna().unique())[-1]).astype(int)
            lines += ["", f"## Target rate by category ({a.target})", ""]
            for c in df.select_dtypes(exclude=["number", "datetime"]).columns:
                if c == a.target or df[c].nunique() > 30:
                    continue
                g = y.groupby(df[c]).agg(["sum", "count"]).sort_values("count", ascending=False).head(10)
                lines += [f"### {c}", "", "| value | n | rate | 95% CI |", "|---|---|---|---|"]
                for v, r in g.iterrows():
                    lo, hi = wilson(r["sum"], r["count"])
                    lines.append(f"| {v} | {int(r['count'])} | {r['sum'] / r['count']:.1%} | {lo:.1%} - {hi:.1%} |")
                lines.append("")

    try:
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
2. **Restructure.** Multi-select questions into one boolean column per option (percentages then sum above 100%; say so). Likert to ordered categorical and numeric (1-5). Keep "N/A / Don't know" separate, never coded as a midpoint.
3. **Weight if needed.** If the sample over-represents a segment relative to the known population, use post-stratification weights = population share / sample share per cell. Cap weights (e.g. 0.3-3) and report the effective sample size: n_eff = (sum w)^2 / sum(w^2).
4. **Topline metrics.**
   - NPS = % promoters (9-10) - % detractors (0-6). Margin of error (95%): 1.96 * sqrt((p_P + p_D - (p_P - p_D)^2) / n) * 100 points.
   - CSAT = % of 4-5 on a 5-point scale (top-2 box). CES: mean on the stated scale.
   - Proportions: 95% MOE approximately 1.96 * sqrt(p(1-p)/n); with n = 400 and p = 0.5 that is about plus or minus 4.9 points.
   - Likert: report the full distribution (stacked diverging bar) plus top-2 box; means only as secondary.
5. **Cross-tabs.** Segment columns vs answer rows with column percentages and n per column. Test differences: chi-square test of independence for the table, then two-proportion z-tests for specific cells with Holm correction. Mark significant cells (p < 0.05). Suppress or flag columns with n below 30.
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
`,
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
4. Analyze: compare periods with the same weekdays; break changes into components (traffic x conversion rate x AOV; channel mix).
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

## Pitfalls to avoid
- Using traffic_source.* as session source.
- Forgetting \`_TABLE_SUFFIX\` filters (full-history scans are expensive).
- Counting sessions as COUNT(DISTINCT ga_session_id) without the user id (session ids are not globally unique).
- Mixing intraday and daily tables for the same date (double counting).
- Comparing UI "Users" (active users) with total users from the export.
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
1. **Inventory.** List tables with row counts; classify each as source/raw, staging, intermediate, fact, dimension, snapshot, or lookup. Mark deprecated or unused tables.
2. **Table-level doc.** For each table: purpose (one sentence, business language), grain ("one row per order line"), primary key, update method and frequency, owner, upstream sources, known caveats.
3. **Column-level doc.** For each column:
   - Definition in business terms, not a restatement of the name ("created_at: timestamp (UTC) when the customer submitted checkout, not when payment cleared").
   - Type, nullability and what NULL means.
   - Allowed values / enum mapping (status codes explained), units and currency, timezone.
   - Key role: PK, FK (to table.column), natural key.
   - Sensitivity: none / internal / PII / sensitive PII (health, financial, government ID). Direct identifiers (email, phone, name, IP address) are PII.
   - Example value (anonymized).
4. **Infer carefully.** Where meaning is inferred from names or data, mark the definition with "(inferred — confirm)" so owners can validate. Never present a guess as fact.
5. **Relationships.** Derive joins from FKs and naming conventions (\`customer_id\` to \`customers.id\`); check cardinality with sample queries; render a Mermaid ERD for the core model.
6. **Traps section.** Document gotchas: soft-deleted rows (\`deleted_at\`), test accounts, currency mixes, timezone differences, late-arriving data, duplicated events.
7. **dbt output (if dbt).** Write \`schema.yml\` with descriptions and generic tests: \`unique\` and \`not_null\` on primary keys, \`relationships\` on foreign keys, \`accepted_values\` on enums. Use doc blocks (\`{% docs %}\`) for long shared definitions.
8. **Glossary.** Business terms (active customer, MRR, churned) with precise definitions and the columns/models implementing them.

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
    ],
  },
];

export default skills;
