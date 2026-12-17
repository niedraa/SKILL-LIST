import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "openapi-rest-api-designer",
    title: "REST API & OpenAPI 3.1 Designer",
    category: "backend-devops",
    tagline: "Design consistent, evolvable REST APIs with a lint-clean OpenAPI 3.1 spec before writing a line of server code.",
    description: "Designs REST APIs contract-first: resource modeling, URL and naming conventions, pagination, filtering, idempotency, error format (RFC 9457 problem details), versioning and auth, then writes a complete OpenAPI 3.1 spec with reusable components plus a Spectral ruleset to enforce the style guide in CI. Use when the user designs a new API, writes or reviews an OpenAPI or Swagger spec, asks about REST conventions, pagination, versioning or API error handling.",
    tools: ["OpenAPI","Spectral","Redocly","Postman","Stoplight"],
    tags: ["api design","openapi","rest","swagger","api governance","backend"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Resource model and endpoint table",
      "Complete OpenAPI 3.1 YAML with shared components",
      "API style guide (naming, pagination, errors, versioning)",
      "Spectral ruleset enforcing the guide in CI",
      "Review findings for an existing spec",
    ],
    examplePrompts: [
      "Design the REST API for a multi-tenant invoicing app and write the OpenAPI spec",
      "Review our OpenAPI file for consistency and breaking-change risks",
      "How should we paginate, filter and version our public API?",
    ],
    publishedAt: "2026-01-20",
    featured: true,
    body: `# REST API & OpenAPI 3.1 Designer

Design the contract first, agree on it, then implement. A good API is predictable: once a developer learns one endpoint, they can guess the rest.

## When to use
- Designing a new service or public/partner API.
- Writing or reviewing an OpenAPI (Swagger) document.
- Settling conventions: pagination, errors, versioning, idempotency, naming.

## Inputs to gather
1. Domain entities and their relationships; main use cases (who calls what, how often).
2. Consumers: internal frontend, mobile, partners, public developers (public APIs need stricter stability).
3. Auth model (OAuth 2.0/OIDC, API keys, session cookies), multi-tenancy.
4. Existing conventions or specs to stay consistent with.
5. Non-functional needs: rate limits, latency, payload sizes, webhooks.

## Conventions (defaults — adapt to existing style if one exists)
- **Resources:** plural nouns, kebab-case paths: \`/v1/invoices\`, \`/v1/invoices/{invoiceId}/line-items\`. Max nesting 2 levels; beyond that, use top-level resources with filters.
- **Fields:** one casing everywhere (camelCase for JSON is common; snake_case is fine if consistent). Timestamps ISO 8601 UTC (\`2026-05-01T12:00:00Z\`) with \`At\` suffix (\`createdAt\`). Money as integer minor units + currency (\`amount: 1299, currency: "EUR"\`) or decimal string — never float.
- **IDs:** opaque strings (UUIDv7, ULID or prefixed like \`inv_...\`); never expose sequential integers for public resources.
- **Methods:** GET (safe), POST create/actions, PUT full replace, PATCH partial (JSON Merge Patch), DELETE. Non-CRUD actions as sub-resources: \`POST /v1/invoices/{id}/send\`.
- **Status codes:** 200, 201 + \`Location\`, 202 async, 204 no body, 400 malformed, 401 unauthenticated, 403 forbidden, 404, 409 conflict, 412 precondition failed (ETag), 422 validation, 429 rate limited (+ \`Retry-After\`), 5xx server.
- **Errors:** RFC 9457 Problem Details (\`application/problem+json\`): \`type\`, \`title\`, \`status\`, \`detail\`, \`instance\`, plus an \`errors\` array for field-level validation (\`{ "pointer": "/email", "detail": "..." }\`) and a stable machine \`code\`.
- **Pagination:** cursor-based for large/changing collections: \`?limit=50&cursor=...\` → \`{ data: [...], nextCursor: "..." | null }\`. Offset pagination only for small, admin-like datasets. Cap \`limit\` (e.g. max 100).
- **Filtering & sorting:** \`?status=paid&createdAfter=...&sort=-createdAt\`. Document every filter; no generic query language unless needed.
- **Idempotency:** \`Idempotency-Key\` header on POSTs that create or charge; store key + response for 24h.
- **Concurrency:** \`ETag\` on GET, \`If-Match\` on PUT/PATCH/DELETE for resources edited by multiple actors.
- **Versioning:** major version in path (\`/v1\`) for public APIs; additive changes don't bump. Breaking = removing/renaming fields, changing types or semantics, new required inputs, stricter validation. Deprecate with \`Deprecation\` and \`Sunset\` headers and a timeline.

## Workflow
1. **Model resources.** List entities, ownership (tenant/user), lifecycle states, and relationships. Draw the state machine for stateful entities (invoice: draft → open → paid | void).
2. **Endpoint table.** Method | Path | Purpose | Auth scope | Request | Response | Errors | Idempotent?
3. **Write the spec** from \`templates/openapi.yaml\`: \`openapi: 3.1.0\`, \`info\`, \`servers\`, \`security\`, tags, paths, and \`components\` (schemas, parameters, responses, securitySchemes). Reuse via \`$ref\` for pagination params, Problem responses and common headers. Every schema has \`required\`, examples, and \`additionalProperties: false\` for request bodies where strictness helps.
4. **Read/write models.** Separate \`InvoiceCreate\`, \`InvoiceUpdate\`, \`Invoice\` (response) schemas, or use \`readOnly\`/\`writeOnly\`. Server-generated fields (\`id\`, \`createdAt\`) are \`readOnly\`.
5. **Lint.** Use \`templates/.spectral.yaml\` (extends \`spectral:oas\`) and run \`npx @stoplight/spectral-cli lint openapi.yaml\`. Fix errors; justify any warning left.
6. **Review with consumers.** Generate docs (Redocly, Scalar or Swagger UI) and a mock server (Prism: \`npx @stoplight/prism-cli mock openapi.yaml\`) so frontend can build before backend exists.
7. **Breaking-change guard.** In CI, diff the spec against main (e.g. \`oasdiff breaking base.yaml head.yaml\`) and fail on unapproved breaking changes.
8. **Webhooks** (if needed): document under \`webhooks:\` (OpenAPI 3.1), sign payloads (HMAC with timestamp), include event \`id\` and \`type\`, retry with backoff, consumers must be idempotent.

## Output format
\`\`\`
## Resource model & state machines
## Endpoint table
## Style guide decisions (bullets)
## openapi.yaml (complete)
## .spectral.yaml
## Open questions / risks
\`\`\`

## Quality checklist
- Every operation has \`operationId\`, tags, summary, documented error responses, and examples.
- Consistent casing, pluralization, timestamp and money formats across all schemas.
- All list endpoints paginated with a max limit.
- Creates/charges support idempotency keys.
- Auth scopes defined per operation; tenant isolation explicit.
- Spec passes Spectral with zero errors.

## Pitfalls to avoid
- Verbs in paths (\`/getInvoices\`, \`/createUser\`).
- Returning 200 with \`{ "success": false }\`.
- Leaking internal database fields or enums that will change.
- Unbounded list endpoints.
- Versioning every minor change; or never versioning and breaking clients.

## Example
Input: "Invoicing API for our B2B SaaS: create invoices, send them, record payments. Partners will integrate."

Start of output:
> **State machine:** \`draft → open → paid | void\`; only \`draft\` is editable (PATCH on \`open\` → 409 with code \`invoice_not_editable\`).
>
> | Method | Path | Purpose | Scope | Idempotent | Errors |
> |---|---|---|---|---|---|
> | POST | /v1/invoices | Create draft | \`invoices:write\` | \`Idempotency-Key\` | 401, 403, 409, 422 |
> | GET | /v1/invoices?status=open&limit=50&cursor=… | List (cursor) | \`invoices:read\` | yes | 400, 401 |
> | POST | /v1/invoices/{invoiceId}/send | Action: email + move to \`open\` | \`invoices:write\` | \`Idempotency-Key\` | 404, 409, 422 |
> | PATCH | /v1/invoices/{invoiceId} | Edit draft (Merge Patch, \`If-Match\`) | \`invoices:write\` | no | 404, 409, 412, 422 |
>
> Validation error body (\`application/problem+json\`):
> \`\`\`json
> { "type": "https://api.example.com/problems/validation", "title": "Invalid request", "status": 422,
>   "code": "validation_failed", "errors": [{ "pointer": "/lineItems/0/amount", "detail": "Must be a positive integer in minor units" }] }
> \`\`\`
`,
    files: [
      {
        path: "templates/.spectral.yaml",
        content: `extends: ["spectral:oas"]
rules:
  operation-operationId: error
  operation-tags: error
  operation-description: off
  paths-kebab-case:
    description: Path segments must be kebab-case (parameters excepted)
    severity: error
    given: $.paths[*]~
    then:
      function: pattern
      functionOptions:
        match: "^(/([a-z0-9]+(-[a-z0-9]+)*|\\\\{[a-zA-Z]+\\\\}))+$"
  no-verbs-in-paths:
    description: Avoid CRUD verbs in paths; use HTTP methods
    severity: warn
    given: $.paths[*]~
    then:
      function: pattern
      functionOptions:
        notMatch: "/(get|create|update|delete|list)[A-Za-z-]*(/|$)"
  camel-case-properties:
    description: Schema property names must be camelCase
    severity: error
    given: $.components.schemas[*].properties[*]~
    then:
      function: casing
      functionOptions:
        type: camel
  error-responses-use-problem-json:
    description: 4xx/5xx responses should use application/problem+json
    severity: warn
    given: $.paths[*][*].responses[?(@property >= '400')].content
    then:
      field: application/problem+json
      function: truthy
  list-endpoints-paginated:
    description: GET collection operations should accept a limit parameter
    severity: warn
    given: $.paths[?(!@property.match(/\\}$/))].get
    then:
      field: parameters
      function: truthy
`,
      },
      {
        path: "templates/openapi.yaml",
        content: `openapi: 3.1.0
info:
  title: Invoicing API
  version: 1.0.0
  description: Contract-first API. Errors follow RFC 9457 (application/problem+json).
  contact:
    name: API Team
servers:
  - url: https://api.example.com/v1
security:
  - oauth2: [invoices:read]
tags:
  - name: Invoices
paths:
  /invoices:
    get:
      operationId: listInvoices
      summary: List invoices
      tags: [Invoices]
      parameters:
        - $ref: "#/components/parameters/Limit"
        - $ref: "#/components/parameters/Cursor"
        - name: status
          in: query
          schema: { $ref: "#/components/schemas/InvoiceStatus" }
        - name: sort
          in: query
          schema: { type: string, enum: [createdAt, -createdAt, dueAt, -dueAt], default: -createdAt }
      responses:
        "200":
          description: A page of invoices
          content:
            application/json:
              schema:
                type: object
                required: [data, nextCursor]
                properties:
                  data:
                    type: array
                    items: { $ref: "#/components/schemas/Invoice" }
                  nextCursor:
                    type: [string, "null"]
        "401": { $ref: "#/components/responses/Unauthorized" }
        "429": { $ref: "#/components/responses/TooManyRequests" }
    post:
      operationId: createInvoice
      summary: Create a draft invoice
      tags: [Invoices]
      security:
        - oauth2: [invoices:write]
      parameters:
        - $ref: "#/components/parameters/IdempotencyKey"
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: "#/components/schemas/InvoiceCreate" }
            example:
              customerId: cus_01HZX3
              currency: EUR
              dueAt: "2026-06-30T00:00:00Z"
              lineItems:
                - description: Consulting, May
                  quantity: 10
                  unitAmount: 12000
      responses:
        "201":
          description: Created
          headers:
            Location:
              schema: { type: string, format: uri }
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Invoice" }
        "401": { $ref: "#/components/responses/Unauthorized" }
        "409": { $ref: "#/components/responses/Conflict" }
        "422": { $ref: "#/components/responses/ValidationError" }
  /invoices/{invoiceId}:
    parameters:
      - name: invoiceId
        in: path
        required: true
        schema: { type: string, pattern: "^inv_[A-Za-z0-9]+$" }
    get:
      operationId: getInvoice
      summary: Retrieve an invoice
      tags: [Invoices]
      responses:
        "200":
          description: The invoice
          headers:
            ETag: { schema: { type: string } }
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Invoice" }
        "404": { $ref: "#/components/responses/NotFound" }
  /invoices/{invoiceId}/send:
    parameters:
      - name: invoiceId
        in: path
        required: true
        schema: { type: string }
    post:
      operationId: sendInvoice
      summary: Finalize and email the invoice to the customer
      tags: [Invoices]
      security:
        - oauth2: [invoices:write]
      parameters:
        - $ref: "#/components/parameters/IdempotencyKey"
      responses:
        "202": { description: Accepted for delivery }
        "404": { $ref: "#/components/responses/NotFound" }
        "409": { $ref: "#/components/responses/Conflict" }
components:
  securitySchemes:
    oauth2:
      type: oauth2
      flows:
        clientCredentials:
          tokenUrl: https://auth.example.com/oauth/token
          scopes:
            invoices:read: Read invoices
            invoices:write: Create and modify invoices
  parameters:
    Limit:
      name: limit
      in: query
      schema: { type: integer, minimum: 1, maximum: 100, default: 25 }
    Cursor:
      name: cursor
      in: query
      schema: { type: string }
    IdempotencyKey:
      name: Idempotency-Key
      in: header
      required: false
      schema: { type: string, maxLength: 255 }
  schemas:
    InvoiceStatus:
      type: string
      enum: [draft, open, paid, void]
    Money:
      type: object
      required: [amount, currency]
      properties:
        amount: { type: integer, description: Minor units (cents) }
        currency: { type: string, pattern: "^[A-Z]{3}$" }
    LineItem:
      type: object
      additionalProperties: false
      required: [description, quantity, unitAmount]
      properties:
        description: { type: string, maxLength: 500 }
        quantity: { type: integer, minimum: 1 }
        unitAmount: { type: integer, minimum: 0, description: Minor units }
    InvoiceCreate:
      type: object
      additionalProperties: false
      required: [customerId, currency, lineItems]
      properties:
        customerId: { type: string }
        currency: { type: string, pattern: "^[A-Z]{3}$" }
        dueAt: { type: string, format: date-time }
        lineItems:
          type: array
          minItems: 1
          maxItems: 250
          items: { $ref: "#/components/schemas/LineItem" }
    Invoice:
      type: object
      required: [id, status, customerId, total, lineItems, createdAt]
      properties:
        id: { type: string, readOnly: true, examples: [inv_01HZX9K] }
        status: { $ref: "#/components/schemas/InvoiceStatus" }
        customerId: { type: string }
        total: { $ref: "#/components/schemas/Money" }
        lineItems:
          type: array
          items: { $ref: "#/components/schemas/LineItem" }
        dueAt: { type: [string, "null"], format: date-time }
        createdAt: { type: string, format: date-time, readOnly: true }
    Problem:
      type: object
      required: [type, title, status]
      properties:
        type: { type: string, format: uri-reference }
        title: { type: string }
        status: { type: integer }
        detail: { type: string }
        instance: { type: string }
        code: { type: string, description: Stable machine-readable error code }
        errors:
          type: array
          items:
            type: object
            required: [pointer, detail]
            properties:
              pointer: { type: string, description: JSON Pointer to the invalid field }
              detail: { type: string }
  responses:
    Unauthorized:
      description: Missing or invalid credentials
      content:
        application/problem+json:
          schema: { $ref: "#/components/schemas/Problem" }
    NotFound:
      description: Resource not found
      content:
        application/problem+json:
          schema: { $ref: "#/components/schemas/Problem" }
    Conflict:
      description: State conflict (e.g. invoice not in draft, idempotency key reused with different body)
      content:
        application/problem+json:
          schema: { $ref: "#/components/schemas/Problem" }
    ValidationError:
      description: Request body failed validation
      content:
        application/problem+json:
          schema: { $ref: "#/components/schemas/Problem" }
    TooManyRequests:
      description: Rate limit exceeded
      headers:
        Retry-After: { schema: { type: integer } }
      content:
        application/problem+json:
          schema: { $ref: "#/components/schemas/Problem" }
`,
      },
    ],
  },
  {
    slug: "postgres-schema-index-tuner",
    title: "Postgres Schema & Index Tuner",
    category: "backend-devops",
    tagline: "Model Postgres schemas that scale and find the exact index that turns a 4-second query into 4 milliseconds.",
    description: "Designs PostgreSQL schemas and tunes query performance: data types, constraints, keys, multi-tenant patterns, partitioning, then diagnoses slow queries with EXPLAIN (ANALYZE, BUFFERS) and pg_stat_statements, proposes B-tree, partial, covering, GIN, BRIN or expression indexes, and flags unused, duplicate and missing foreign-key indexes with bundled diagnostic SQL. Use when the user designs a database schema, has slow Postgres queries, asks which index to add, or wants a database health review.",
    tools: ["PostgreSQL","pg_stat_statements","EXPLAIN","Supabase","Neon"],
    tags: ["postgresql","database","indexing","sql","performance","schema design"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Reviewed schema DDL with types, constraints and keys",
      "EXPLAIN plan interpretation with the root cause",
      "Index proposals with exact CREATE INDEX CONCURRENTLY statements",
      "Health report: unused, duplicate, missing FK indexes, bloat signals",
      "Safe migration plan for production",
    ],
    examplePrompts: [
      "This query takes 3 seconds — here's the EXPLAIN ANALYZE, what index do I need?",
      "Design the Postgres schema for a multi-tenant project management app",
      "Run a health check on our Postgres database indexes",
    ],
    publishedAt: "2026-02-17",
    body: `# Postgres Schema & Index Tuner

Fix performance with evidence: read the plan, find where time and buffers go, and add the narrowest index that serves the real query pattern — then verify with a second plan.

## When to use
- Designing or reviewing a PostgreSQL schema.
- Slow queries, high CPU/IO, timeouts, lock contention.
- Periodic index and health reviews.

## Inputs to gather
1. Postgres version and hosting (self-managed, RDS/Aurora, Cloud SQL, Supabase, Neon).
2. The slow query text with real parameter values, and \`EXPLAIN (ANALYZE, BUFFERS, VERBOSE)\` output (run on a replica or staging with production-like data when possible — \`ANALYZE\` executes the query).
3. Table definitions (\`\\d+ table\`), row counts, write vs read ratio.
4. \`pg_stat_statements\` top queries if available.
5. ORM in use (Prisma, Drizzle, SQLAlchemy, ActiveRecord) — affects generated SQL.

## Schema design rules
- **Keys:** \`bigint generated always as identity\` or UUIDv7 (time-ordered, index-friendly) for primary keys; avoid random UUIDv4 PKs on very hot insert tables when write amplification matters.
- **Types:** \`text\` with \`CHECK\` length constraints instead of arbitrary \`varchar(n)\`; \`timestamptz\` always; \`numeric\` for money (or integer minor units); \`jsonb\` only for genuinely schemaless attributes — query-critical fields become columns.
- **Constraints:** \`NOT NULL\` by default, foreign keys with explicit \`ON DELETE\`, \`CHECK\` for enums or use a lookup table/enum type, \`UNIQUE\` for business keys (partial unique for soft-delete: \`WHERE deleted_at IS NULL\`).
- **Multi-tenancy:** \`tenant_id\` on every tenant-owned table, leading column in composite indexes, enforced by Row Level Security where the stack supports it.
- **Big tables:** declarative partitioning by time (monthly) for append-heavy data with retention needs; partition only when tables reach tens/hundreds of millions of rows or retention deletes hurt.

## Reading EXPLAIN
1. Read inside-out; find the node with the largest *actual time × loops*.
2. Compare \`rows\` estimated vs actual: off by 10x+ means stale or insufficient statistics → \`ANALYZE table\`, raise \`default_statistics_target\` for that column, or extended statistics (\`CREATE STATISTICS\`) for correlated columns.
3. \`Seq Scan\` on a large table with a selective filter (returns under a few % of rows) → index candidate. A seq scan returning most of the table is correct.
4. \`Rows Removed by Filter\` high → index doesn't match the predicate.
5. \`Buffers: shared read\` high → IO bound; \`shared hit\` → cached.
6. \`Sort Method: external merge Disk\` → \`work_mem\` too small for this query or missing index providing order.
7. Nested Loop with a large outer side and an inner seq scan → missing index on the join key.
8. \`Heap Fetches\` high on Index Only Scan → visibility map stale; check autovacuum.

## Index selection
- **B-tree composite:** order columns by equality predicates first, then range/sort. \`WHERE tenant_id = $1 AND status = $2 ORDER BY created_at DESC\` → \`(tenant_id, status, created_at DESC)\`.
- **Partial:** when queries always filter a subset: \`WHERE status = 'pending'\` → \`... WHERE status = 'pending'\`. Small and cheap to maintain.
- **Covering:** \`INCLUDE (col)\` to enable index-only scans for hot read paths.
- **Expression:** \`lower(email)\` for case-insensitive lookup, or use \`citext\`.
- **GIN:** \`jsonb\` containment (\`@>\`), arrays, full-text search (\`tsvector\`), trigram (\`pg_trgm\`) for \`ILIKE '%term%'\`.
- **BRIN:** huge append-only tables queried by naturally ordered column (time).
- Foreign key columns used in joins or cascading deletes need an index (Postgres does not create one automatically).
- Every index slows writes and uses memory; remove unused ones.

## Workflow
1. Run \`sql/diagnostics.sql\` sections: top queries by total time (pg_stat_statements), tables with high sequential scans, unused indexes, duplicate indexes, FK columns without indexes, approximate bloat signals, cache hit ratio, long-running queries and locks.
2. Pick the top 3–5 queries by \`total_exec_time\` (not just slowest single run).
3. For each: get the plan, identify the root cause, propose a fix — index, query rewrite (avoid \`OR\` across columns → \`UNION ALL\`, avoid functions on indexed columns, replace \`OFFSET\` pagination with keyset \`WHERE (created_at, id) < ($1, $2)\`), or statistics.
4. Write the migration: \`CREATE INDEX CONCURRENTLY\` (cannot run inside a transaction block; many migration tools need a flag to disable the transaction), set \`lock_timeout\` for DDL, and drop replaced indexes concurrently after verification.
5. Verify: re-run EXPLAIN ANALYZE, compare timing and buffers, watch write latency.

## Output format
\`\`\`
## Findings summary (top issues by impact)
## Query-by-query: SQL | plan excerpt | root cause | fix | before/after
## Index changes (CREATE/DROP ... CONCURRENTLY)
## Schema recommendations (DDL diff)
## Migration & rollout plan
## Monitoring follow-up
\`\`\`

## Quality checklist
- Every recommendation backed by a plan or statistic.
- Composite index column order justified by predicates.
- Index DDL uses CONCURRENTLY for production tables.
- Unused-index drops checked against stats reset date and replicas (stats are per-instance).
- No recommendation to disable autovacuum or set unsafe settings like \`fsync=off\`.

## Pitfalls to avoid
- Adding an index for every slow query without looking at write load.
- Trusting \`EXPLAIN\` without \`ANALYZE\` for diagnosis.
- Running \`EXPLAIN ANALYZE\` on destructive statements in production (wrap in a transaction and roll back, or use staging).
- Indexing low-cardinality columns alone (boolean) — use partial indexes instead.
- Ignoring that \`pg_stat_user_indexes\` resets on stats reset and differs per replica.

## Example
Input: top query by \`total_exec_time\` in \`pg_stat_statements\`:
\`\`\`sql
SELECT * FROM orders WHERE tenant_id = $1 AND status = 'pending' ORDER BY created_at DESC LIMIT 50;
\`\`\`
Plan excerpt: \`Index Scan using orders_tenant_id_idx ... Rows Removed by Filter: 184,220\` → \`Sort Method: top-N heapsort\` — the index finds the tenant, then filters and sorts most of its rows.

Start of output:
> **Root cause:** index matches only the first predicate; status filter and ordering happen after reading every row of the tenant.
> **Fix:** \`CREATE INDEX CONCURRENTLY orders_tenant_pending_created_idx ON orders (tenant_id, created_at DESC) WHERE status = 'pending';\` — partial (pending is a small, hot subset), equality column first, sort column second, so the plan becomes an index scan that stops after 50 rows.
> **Rollout:** run outside a transaction with \`SET lock_timeout = '5s'\`; verify with \`EXPLAIN (ANALYZE, BUFFERS)\` (expect no Sort node and a large drop in shared buffers read); then check \`pg_stat_user_indexes\` after a week to decide whether \`orders_tenant_id_idx\` is still used before dropping it concurrently.
`,
    files: [
      {
        path: "sql/diagnostics.sql",
        content: `-- Postgres health & index diagnostics. Read-only queries. Run with psql:
--   psql "$DATABASE_URL" -f diagnostics.sql
-- Some sections need the pg_stat_statements extension (CREATE EXTENSION pg_stat_statements;
-- plus shared_preload_libraries on self-managed servers). Column names below are for PG 13+.

\\echo '== 1. Top 15 queries by total execution time (pg_stat_statements) =='
SELECT round(total_exec_time::numeric, 0) AS total_ms,
       calls,
       round(mean_exec_time::numeric, 2) AS mean_ms,
       round((100 * total_exec_time / nullif(sum(total_exec_time) OVER (), 0))::numeric, 1) AS pct,
       rows,
       left(regexp_replace(query, '\\s+', ' ', 'g'), 160) AS query
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 15;

\\echo '== 2. Tables with many sequential scans (index candidates) =='
SELECT schemaname, relname,
       seq_scan, seq_tup_read,
       idx_scan,
       n_live_tup,
       CASE WHEN seq_scan > 0 THEN seq_tup_read / seq_scan END AS avg_rows_per_seq_scan
FROM pg_stat_user_tables
WHERE n_live_tup > 10000
ORDER BY seq_tup_read DESC
LIMIT 20;

\\echo '== 3. Unused indexes (check stats age and replicas before dropping) =='
SELECT s.schemaname, s.relname AS table, s.indexrelname AS index,
       pg_size_pretty(pg_relation_size(s.indexrelid)) AS size,
       s.idx_scan
FROM pg_stat_user_indexes s
JOIN pg_index i ON i.indexrelid = s.indexrelid
WHERE s.idx_scan = 0
  AND NOT i.indisunique
  AND NOT i.indisprimary
ORDER BY pg_relation_size(s.indexrelid) DESC;

\\echo '== 4. Duplicate indexes (same table, same columns and expressions) =='
SELECT indrelid::regclass AS table,
       array_agg(indexrelid::regclass) AS indexes,
       pg_size_pretty(sum(pg_relation_size(indexrelid))) AS total_size
FROM pg_index
GROUP BY indrelid, indkey::text, coalesce(indexprs::text, ''), coalesce(indpred::text, '')
HAVING count(*) > 1;

\\echo '== 5. Foreign keys without a supporting index (leading columns) =='
SELECT c.conrelid::regclass AS table,
       c.conname AS fk,
       (SELECT string_agg(a.attname, ', ' ORDER BY x.n)
          FROM unnest(c.conkey) WITH ORDINALITY AS x(attnum, n)
          JOIN pg_attribute a ON a.attrelid = c.conrelid AND a.attnum = x.attnum) AS columns
FROM pg_constraint c
WHERE c.contype = 'f'
  AND NOT EXISTS (
    SELECT 1 FROM pg_index i
    WHERE i.indrelid = c.conrelid
      AND (i.indkey::int2[])[0:array_length(c.conkey, 1) - 1] @> c.conkey
      AND (i.indkey::int2[])[0:array_length(c.conkey, 1) - 1] <@ c.conkey
  )
ORDER BY 1;

\\echo '== 6. Dead tuples and autovacuum recency (bloat signal) =='
SELECT schemaname, relname, n_live_tup, n_dead_tup,
       round(100.0 * n_dead_tup / nullif(n_live_tup + n_dead_tup, 0), 1) AS dead_pct,
       last_autovacuum, last_autoanalyze
FROM pg_stat_user_tables
WHERE n_dead_tup > 1000
ORDER BY n_dead_tup DESC
LIMIT 20;

\\echo '== 7. Cache hit ratio (tables) =='
SELECT round(100.0 * sum(heap_blks_hit) / nullif(sum(heap_blks_hit) + sum(heap_blks_read), 0), 2) AS table_hit_pct
FROM pg_statio_user_tables;

\\echo '== 8. Largest tables and their index share =='
SELECT relid::regclass AS table,
       pg_size_pretty(pg_total_relation_size(relid)) AS total,
       pg_size_pretty(pg_relation_size(relid)) AS heap,
       pg_size_pretty(pg_indexes_size(relid)) AS indexes
FROM pg_stat_user_tables
ORDER BY pg_total_relation_size(relid) DESC
LIMIT 15;

\\echo '== 9. Long-running queries (> 1 minute) =='
SELECT pid, now() - query_start AS duration, state, wait_event_type, wait_event,
       left(regexp_replace(query, '\\s+', ' ', 'g'), 160) AS query
FROM pg_stat_activity
WHERE state <> 'idle' AND now() - query_start > interval '1 minute'
ORDER BY duration DESC;

\\echo '== 10. Blocked and blocking sessions =='
SELECT blocked.pid AS blocked_pid,
       left(blocked.query, 80) AS blocked_query,
       blocking.pid AS blocking_pid,
       left(blocking.query, 80) AS blocking_query,
       now() - blocked.query_start AS waiting_for
FROM pg_stat_activity blocked
JOIN LATERAL unnest(pg_blocking_pids(blocked.pid)) AS b(pid) ON true
JOIN pg_stat_activity blocking ON blocking.pid = b.pid;

\\echo '== 11. Stats reset time (interpret unused-index results relative to this) =='
SELECT stats_reset FROM pg_stat_database WHERE datname = current_database();
`,
      },
    ],
  },
  {
    slug: "dockerfile-optimizer",
    title: "Dockerfile Optimizer",
    category: "backend-devops",
    tagline: "Smaller, faster, safer container images: multi-stage builds, cache-friendly layers and non-root runtimes.",
    description: "Audits and rewrites Dockerfiles for size, build speed and security: multi-stage builds, layer ordering for cache hits, BuildKit cache mounts, minimal or distroless base images, non-root users, pinned versions, healthchecks, .dockerignore, and vulnerability scanning with Trivy or Docker Scout. Includes production templates for Node.js/Next.js and Python. Use when the user asks to optimize, review or write a Dockerfile, reduce image size, speed up Docker builds, or harden containers.",
    tools: ["Docker","BuildKit","Trivy","Docker Scout","Hadolint","dive"],
    tags: ["docker","containers","dockerfile","devops","security","build performance"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Dockerfile audit with findings by severity",
      "Rewritten multi-stage Dockerfile",
      "Matching .dockerignore",
      "Before/after image size and build-time measurement commands",
      "Vulnerability scan and hardening checklist",
    ],
    examplePrompts: [
      "My Node image is 1.8 GB — optimize this Dockerfile",
      "Write a production Dockerfile for a Next.js standalone app",
      "Review our Python FastAPI Dockerfile for security issues",
    ],
    publishedAt: "2026-03-30",
    featured: true,
    body: `# Dockerfile Optimizer

Optimize for three things in order: **security** (minimal, non-root, pinned, no secrets), **build speed** (cache hits on every code change), and **size** (only runtime artifacts in the final stage). Always measure before and after.

## When to use
- Images are large, slow to build or push, or flagged by scanners.
- Writing a new production Dockerfile.
- Container security reviews.

## Inputs to gather
1. The current Dockerfile, \`.dockerignore\`, and the build command used in CI.
2. Language/runtime and package manager (npm/pnpm/yarn, pip/uv/poetry, Go modules, Maven/Gradle).
3. How the app starts, which port, needed OS packages (e.g. \`libvips\`, \`ca-certificates\`).
4. Target platforms (linux/amd64, linux/arm64) and registry.
5. Constraints: must stay on Debian/Ubuntu, need a shell for debugging, compliance requirements.

## Audit checklist (find, then fix)
- **Base image:** \`latest\` or unpinned tags → pin a specific version tag (and optionally digest \`@sha256:...\` with automated updates via Renovate/Dependabot). Prefer slim variants (\`node:22-bookworm-slim\`, \`python:3.13-slim\`) or distroless/Chainguard images for the runtime stage. Alpine (musl) can cause native module and DNS edge cases — use it deliberately.
- **Multi-stage:** build tools, compilers, dev dependencies and source files must not reach the final stage.
- **Layer order:** copy dependency manifests first (\`package.json\` + lockfile), install, then copy source. Any \`COPY . .\` before install busts the cache on every code change.
- **Cache mounts:** \`RUN --mount=type=cache,target=/root/.npm npm ci\` (or \`/root/.cache/pip\`, \`/go/pkg/mod\`) keeps package caches across builds without bloating layers.
- **Package installs:** \`apt-get update && apt-get install -y --no-install-recommends ... && rm -rf /var/lib/apt/lists/*\` in a single \`RUN\`.
- **Secrets:** never \`ARG\`/\`ENV\` tokens or \`COPY .npmrc\` with credentials; use \`RUN --mount=type=secret,id=npmrc,target=/root/.npmrc\`.
- **User:** run as non-root (\`USER node\`, or create a UID ≥ 10000); files owned appropriately (\`COPY --chown\`).
- **Process:** exec-form \`CMD ["node", "server.js"]\` so signals reach the app; use \`tini\`/\`--init\` if the app spawns children or doesn't handle SIGTERM.
- **Runtime config:** \`ENV NODE_ENV=production\`, \`PYTHONDONTWRITEBYTECODE=1\`, \`PYTHONUNBUFFERED=1\`; \`EXPOSE\` documents port; \`HEALTHCHECK\` if the orchestrator doesn't provide probes (Kubernetes uses its own probes; Docker Compose/ECS can use HEALTHCHECK).
- **.dockerignore:** exclude \`.git\`, \`node_modules\`, build outputs, \`.env*\`, tests, docs, local caches — smaller context and no leaked secrets.
- **Lint:** \`hadolint Dockerfile\`.

## Workflow
1. **Measure baseline:** \`docker build -t app:before .\` with timing; \`docker image ls app:before\` for size; \`dive app:before\` for layer waste; \`docker history\`.
2. **Audit** against the checklist; list findings with severity (critical: secrets, root with writable app dir in sensitive context; high: unpinned base, dev deps in final; medium: cache order; low: style).
3. **Rewrite** using \`templates/Dockerfile.nextjs\` (Next.js \`output: "standalone"\`) or \`templates/Dockerfile.python\` (uv-based) as starting points. Keep the user's runtime requirements.
4. **Build for target platforms:** \`docker buildx build --platform linux/amd64,linux/arm64 ...\` if needed; in CI enable registry or GitHub Actions cache (\`--cache-to type=gha,mode=max --cache-from type=gha\`).
5. **Scan:** \`trivy image app:after\` or \`docker scout cves app:after\`; fix critical/high by updating base or packages; document accepted risks.
6. **Verify behavior:** run the container, hit the health endpoint, check it runs as non-root (\`docker run --rm app:after id\`), check graceful shutdown (\`docker stop\` completes quickly, app logs shutdown).
7. **Report** before/after size, build time cold and warm (code-only change), CVE counts.

## Output format
\`\`\`
## Findings (Severity | Line | Issue | Fix)
## Optimized Dockerfile
## .dockerignore
## Build & CI cache commands
## Results: size before/after, warm rebuild time, CVEs (critical/high) before/after
## Follow-ups (base image update automation, SBOM, signing)
\`\`\`

## Quality checklist
- Final stage contains only runtime + app artifacts; no compilers, no dev deps, no source maps unless needed.
- Dependency install layer is cached when only source changes.
- Non-root user; no secrets in layers (\`docker history\` clean).
- Base images pinned; update automation suggested.
- App receives SIGTERM and exits gracefully.
- Hadolint passes or exceptions justified.

## Pitfalls to avoid
- \`npm install\` instead of \`npm ci\` (non-reproducible).
- Copying the whole repo into the runtime stage "just in case".
- Deleting files in a later layer to save space (they still exist in earlier layers).
- Using distroless without a plan for debugging (use ephemeral debug containers or a \`:debug\` variant).
- Optimizing size while ignoring build time — developers rebuild far more often than they pull.

## Example
Input Dockerfile (Next.js):
\`\`\`dockerfile
FROM node:latest
WORKDIR /app
COPY . .
RUN npm install && npm run build
ENV NPM_TOKEN=abc123
CMD npm start
\`\`\`
Start of output:
> | Severity | Line | Issue | Fix |
> |---|---|---|---|
> | Critical | 5 | Token baked into the image (\`docker history\` shows it) | Remove; rotate the token; use \`RUN --mount=type=secret,id=npmrc\` |
> | High | 1 | \`node:latest\`, full Debian image, runs as root | \`node:22-bookworm-slim\` pinned (digest via Renovate), \`USER node\` in the runtime stage |
> | High | 3–4 | \`COPY . .\` before install busts the dependency cache on every code change; dev deps shipped | Multi-stage: copy \`package.json\` + lockfile → \`npm ci\` with cache mount → build → copy \`.next/standalone\` only |
> | Medium | 6 | Shell-form \`CMD\` — \`SIGTERM\` goes to \`sh\`, not Node | \`CMD ["node", "server.js"]\` |
>
> Results table to fill from real runs: \`docker image ls\` size before/after, warm rebuild after a one-line code change, \`trivy image\` critical/high counts.
`,
    files: [
      {
        path: "templates/.dockerignore",
        content: `# VCS and editor
.git
.gitignore
.vscode
.idea
*.swp

# Dependencies and build output (rebuilt inside the image)
node_modules
.next
dist
build
coverage
.venv
__pycache__
*.pyc
.pytest_cache
.mypy_cache
.ruff_cache

# Secrets and local config
.env
.env.*
!.env.example
*.pem
*.key
.npmrc

# Docs, tests, CI (not needed at runtime)
docs
tests
e2e
playwright-report
test-results
.github
Dockerfile*
docker-compose*.yml
README.md
`,
      },
      {
        path: "templates/Dockerfile.nextjs",
        content: `# syntax=docker/dockerfile:1
# Production image for a Next.js app with output: "standalone" in next.config.
# Build: docker build -t web:latest .
ARG NODE_VERSION=22

FROM node:\${NODE_VERSION}-bookworm-slim AS base
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

# ---- deps: install with cache mount, only manifests copied ----
FROM base AS deps
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# ---- build ----
FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Public build-time env vars only. Never pass secrets as ARG.
RUN npm run build

# ---- runtime ----
FROM node:\${NODE_VERSION}-bookworm-slim AS runtime
ENV NODE_ENV=production \\
    NEXT_TELEMETRY_DISABLED=1 \\
    PORT=3000 \\
    HOSTNAME=0.0.0.0
WORKDIR /app
# The official node image ships a non-root "node" user (uid 1000).
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
`,
      },
      {
        path: "templates/Dockerfile.python",
        content: `# syntax=docker/dockerfile:1
# Production image for a Python web app (FastAPI/Django/Flask) managed with uv.
# Expects pyproject.toml + uv.lock. App served by uvicorn on port 8000 (adjust CMD).
ARG PYTHON_VERSION=3.13

FROM python:\${PYTHON_VERSION}-slim AS build
# Pin uv to the minor version you use locally (Renovate can bump it)
COPY --from=ghcr.io/astral-sh/uv:0.9 /uv /usr/local/bin/uv
ENV UV_COMPILE_BYTECODE=1 \\
    UV_LINK_MODE=copy \\
    UV_PYTHON_DOWNLOADS=never
WORKDIR /app
# Install dependencies first (cached unless lockfile changes)
RUN --mount=type=cache,target=/root/.cache/uv \\
    --mount=type=bind,source=uv.lock,target=uv.lock \\
    --mount=type=bind,source=pyproject.toml,target=pyproject.toml \\
    uv sync --locked --no-install-project --no-dev
COPY . .
RUN --mount=type=cache,target=/root/.cache/uv \\
    uv sync --locked --no-dev

FROM python:\${PYTHON_VERSION}-slim AS runtime
ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1 \\
    PATH="/app/.venv/bin:$PATH"
RUN groupadd --system --gid 10001 app && useradd --system --uid 10001 --gid app --no-create-home app
WORKDIR /app
COPY --from=build --chown=app:app /app /app
USER app
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
`,
      },
    ],
  },
  {
    slug: "github-actions-ci-architect",
    title: "GitHub Actions CI/CD Architect",
    category: "backend-devops",
    tagline: "Fast, secure GitHub Actions pipelines: caching, matrix, parallel jobs, OIDC deploys and least-privilege tokens.",
    description: "Designs and optimizes GitHub Actions workflows: job graph for lint, type-check, test and build in parallel, dependency and build caching, matrices, concurrency cancellation, reusable workflows, environment-protected deployments with OIDC instead of long-lived cloud keys, pinned actions and least-privilege GITHUB_TOKEN permissions. Use when the user wants a CI/CD pipeline, faster GitHub Actions, secure deployments, or to debug and harden existing workflows.",
    tools: ["GitHub Actions","Docker","AWS","Google Cloud","Vercel","actionlint"],
    tags: ["github actions","ci/cd","devops","automation","security","pipelines"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Pipeline design (job graph, triggers, gates)",
      "Production-ready workflow YAML with caching and concurrency",
      "OIDC-based deploy job with environment protection",
      "Security hardening report (permissions, pinning, untrusted input)",
      "CI duration before/after estimate and measurement plan",
    ],
    examplePrompts: [
      "Set up GitHub Actions CI for our pnpm monorepo with tests and preview deploys",
      "Our CI takes 25 minutes — make it faster",
      "Deploy to AWS from GitHub Actions without storing access keys",
    ],
    publishedAt: "2026-04-21",
    body: `# GitHub Actions CI/CD Architect

A good pipeline gives a trustworthy signal in minutes, deploys without humans copying secrets around, and cannot be hijacked by a malicious pull request.

## When to use
- Creating CI/CD for a repository on GitHub.
- Slow or flaky pipelines; high Actions minute bills.
- Security reviews of workflows (secrets, permissions, third-party actions).

## Inputs to gather
1. Repo layout (single app vs monorepo), language/package manager, test commands.
2. Deploy targets (Vercel, AWS, GCP, Azure, Kubernetes, Fly.io, container registry) and environments (preview, staging, production).
3. Branching model and required checks; who can approve production deploys.
4. Current workflow files and typical duration per job.
5. Runner type: GitHub-hosted, larger runners, or self-hosted.

## Design principles
- **Fail fast, in parallel:** lint, type-check, unit tests and build as separate jobs that run concurrently; slower E2E only after the fast checks pass (or in parallel on a schedule if minutes are tight).
- **Cache dependencies** (\`actions/setup-node\` with \`cache: pnpm|npm\`, \`actions/setup-python\` with \`cache: pip\`, or \`actions/cache\` keyed on lockfile hash). Cache build outputs where tools support it (Turborepo/Nx remote cache, Docker \`type=gha\` cache).
- **Cancel superseded runs:** \`concurrency: { group: \${{ github.workflow }}-\${{ github.ref }}, cancel-in-progress: true }\` for PRs; never cancel in-progress production deploys.
- **Only run what changed:** \`paths\` filters or monorepo affected-graph commands (\`turbo run test --filter=...[origin/main]\`, \`nx affected\`).
- **Least privilege:** top-level \`permissions: contents: read\`; grant extra per job (\`id-token: write\` for OIDC, \`pull-requests: write\` for comments).
- **No long-lived cloud keys:** use OpenID Connect (\`aws-actions/configure-aws-credentials\` with \`role-to-assume\`, \`google-github-actions/auth\` with Workload Identity Federation, \`azure/login\` with federated credentials). Scope the cloud trust policy to the repo and branch/environment (\`sub\` claim).
- **Pin third-party actions** to a full commit SHA (with the version in a comment); let Dependabot/Renovate update them. First-party \`actions/*\` at least to a major tag; SHA pinning is still stricter.
- **Protect deployments:** GitHub Environments with required reviewers, branch restrictions and environment-scoped secrets.

## Security rules for untrusted input
- Treat \`github.event.pull_request.title\`, \`head_ref\`, issue bodies, commit messages as untrusted. Never interpolate them directly in \`run:\` scripts (\`\${{ github.event.pull_request.title }}\` inside shell = script injection). Pass via \`env:\` and reference \`"$TITLE"\`.
- \`pull_request_target\` and \`workflow_run\` run with secrets in the base repo context: never check out and execute PR code in them.
- Fork PRs don't receive secrets on \`pull_request\` — design tests to run without secrets, or gate with labels and approval.
- Self-hosted runners must not be used for public repositories' PRs.
- Add \`actionlint\` to CI and consider \`zizmor\` for workflow security auditing.

## Workflow
1. **Map the job graph:** triggers (\`pull_request\`, \`push\` to main, \`workflow_dispatch\`, \`schedule\`), jobs, dependencies (\`needs\`), and gates.
2. **Write CI** from \`workflows/ci.yml\`: setup with caching, parallel quality jobs, test with service containers (Postgres/Redis) if needed, build artifact upload.
3. **Write deploy** from \`workflows/deploy.yml\`: triggered on main (or tags), environment protection, OIDC auth, build-once-deploy-many (promote the same artifact/image digest from staging to production), and smoke test after deploy.
4. **Optimize time:** measure per-job duration in the Actions UI; target PR feedback under ~10 minutes. Techniques: caching, sharding tests (\`--shard=\${{ matrix.shard }}/4\`), skipping unchanged packages, using larger runners for the bottleneck job only, avoiding \`npm install\` in multiple jobs (or accept it with good caching).
5. **Reusable building blocks:** composite actions for repeated setup; reusable workflows (\`workflow_call\`) for shared pipelines across repos.
6. **Harden:** permissions block, SHA pins, injection review, secrets inventory (delete unused), branch protection requiring the CI checks.
7. **Validate:** run \`actionlint\`; push to a branch and verify the full graph; test a failing case to confirm it blocks merge.

## Output format
\`\`\`
## Pipeline diagram (jobs and needs)
## .github/workflows/ci.yml
## .github/workflows/deploy.yml
## Cloud OIDC trust setup (policy/condition snippet)
## Security review findings (Severity | File:line | Issue | Fix)
## Expected durations and how to measure
\`\`\`

## Quality checklist
- \`permissions\` declared at top level with read-only default.
- No secrets echoed; no untrusted expressions inside \`run:\`.
- Third-party actions pinned to SHAs.
- Concurrency configured; caches keyed on lockfiles.
- Production deploy requires environment approval and uses OIDC.
- Same artifact promoted across environments; deploy has a smoke test and documented rollback.

## Pitfalls to avoid
- One giant sequential job doing everything.
- Caching \`node_modules\` across different lockfiles or OSes (cache the package manager store instead).
- \`pull_request_target\` + checkout of PR head + build = secret exfiltration risk.
- Static \`AWS_ACCESS_KEY_ID\` secrets that never rotate.
- Retrying flaky tests forever instead of fixing them.

## Example
Input workflow excerpt:
\`\`\`yaml
on: pull_request_target
jobs:
  greet:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { ref: \${{ github.event.pull_request.head.sha }} }
      - run: echo "Thanks for \${{ github.event.pull_request.title }}" && npm ci && npm test
\`\`\`
Start of output:
> | Severity | File:line | Issue | Fix |
> |---|---|---|---|
> | Critical | pr.yml:1–7 | \`pull_request_target\` runs with base-repo secrets and a write token, then checks out and executes fork code (\`npm ci\` runs install scripts) | Use \`pull_request\` for build/test; keep \`pull_request_target\` only for labeling/commenting without checking out PR code |
> | High | pr.yml:8 | PR title interpolated into shell → script injection (a title like \`"; curl … | sh #\`) | \`env: { TITLE: \${{ github.event.pull_request.title }} }\` and \`echo "Thanks for $TITLE"\` |
> | Medium | pr.yml | No \`permissions:\` block; default token scope applies | Top-level \`permissions: contents: read\` |
>
> Verify with \`actionlint\` and \`zizmor .github/workflows/\` — both should report zero findings after the fix.
`,
    files: [
      {
        path: "workflows/ci.yml",
        content: `# Tags are shown for readability. Pin third-party actions to full commit SHAs
# (e.g. uses: owner/action@<sha> # v4.1.0) and let Dependabot/Renovate update them.
name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: \${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: \${{ github.event_name == 'pull_request' }}

env:
  NODE_VERSION: "22"

jobs:
  lint:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v5
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v5
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint

  typecheck:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v5
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v5
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm typecheck

  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    services:
      postgres:
        image: postgres:17
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: app_test
        ports: ["5432:5432"]
        options: >-
          --health-cmd "pg_isready -U postgres"
          --health-interval 5s
          --health-timeout 5s
          --health-retries 10
    env:
      DATABASE_URL: postgres://postgres:postgres@localhost:5432/app_test
    steps:
      - uses: actions/checkout@v5
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v5
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm test -- --reporter=default

  build:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v5
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v5
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
      - uses: actions/upload-artifact@v4
        with:
          name: build
          path: .next/
          retention-days: 3
          include-hidden-files: true

  e2e:
    needs: [lint, typecheck, test, build]
    runs-on: ubuntu-latest
    timeout-minutes: 20
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2]
    steps:
      - uses: actions/checkout@v5
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v5
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright install --with-deps chromium
      - run: pnpm exec playwright test --shard=\${{ matrix.shard }}/2
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report-\${{ matrix.shard }}
          path: playwright-report/
          retention-days: 7
`,
      },
      {
        path: "workflows/deploy.yml",
        content: `# Tags are shown for readability. Pin third-party actions to full commit SHAs
# (e.g. uses: owner/action@<sha> # v4.1.0) and let Dependabot/Renovate update them.
name: Deploy

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

# Never cancel a deployment midway; queue them instead.
concurrency:
  group: deploy-\${{ github.ref }}
  cancel-in-progress: false

env:
  AWS_REGION: eu-west-3
  ECR_REPOSITORY: web

jobs:
  build-image:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write   # OIDC token for AWS
    outputs:
      image: \${{ steps.meta.outputs.image }}
    steps:
      - uses: actions/checkout@v5
      - uses: aws-actions/configure-aws-credentials@v5
        with:
          role-to-assume: \${{ vars.AWS_DEPLOY_ROLE_ARN }}
          aws-region: \${{ env.AWS_REGION }}
      - id: ecr
        uses: aws-actions/amazon-ecr-login@v2
      - uses: docker/setup-buildx-action@v3
      - id: meta
        run: echo "image=\${{ steps.ecr.outputs.registry }}/\${{ env.ECR_REPOSITORY }}:\${{ github.sha }}" >> "$GITHUB_OUTPUT"
      - uses: docker/build-push-action@v6
        with:
          context: .
          push: true
          tags: \${{ steps.meta.outputs.image }}
          cache-from: type=gha
          cache-to: type=gha,mode=max

  deploy-staging:
    needs: build-image
    runs-on: ubuntu-latest
    environment: staging
    permissions:
      contents: read
      id-token: write
    steps:
      - uses: aws-actions/configure-aws-credentials@v5
        with:
          role-to-assume: \${{ vars.AWS_DEPLOY_ROLE_ARN }}
          aws-region: \${{ env.AWS_REGION }}
      - name: Deploy image to staging
        env:
          IMAGE: \${{ needs.build-image.outputs.image }}
        run: |
          echo "Deploying $IMAGE to staging"
          # Replace with your deploy command, e.g.:
          # aws ecs update-service --cluster staging --service web --force-new-deployment
      - name: Smoke test
        run: curl --fail --retry 5 --retry-delay 5 "\${{ vars.STAGING_URL }}/api/health"

  deploy-production:
    needs: [build-image, deploy-staging]
    runs-on: ubuntu-latest
    environment: production   # configure required reviewers in repo settings
    permissions:
      contents: read
      id-token: write
    steps:
      - uses: aws-actions/configure-aws-credentials@v5
        with:
          role-to-assume: \${{ vars.AWS_DEPLOY_ROLE_ARN }}
          aws-region: \${{ env.AWS_REGION }}
      - name: Promote the same image to production
        env:
          IMAGE: \${{ needs.build-image.outputs.image }}
        run: |
          echo "Deploying $IMAGE to production"
          # aws ecs update-service --cluster production --service web --force-new-deployment
      - name: Smoke test
        run: curl --fail --retry 5 --retry-delay 5 "\${{ vars.PRODUCTION_URL }}/api/health"
`,
      },
    ],
  },
  {
    slug: "kubernetes-manifest-reviewer",
    title: "Kubernetes Manifest Reviewer",
    category: "backend-devops",
    tagline: "Catch the misconfigurations that cause outages and breaches before kubectl apply — probes, limits, security, rollouts.",
    description: "Reviews Kubernetes manifests, Helm charts and Kustomize output for reliability, security and cost: resource requests and limits, liveness/readiness/startup probes, rollout strategy, PodDisruptionBudgets, topology spread, securityContext and Pod Security Standards, RBAC, NetworkPolicies, secrets handling and image pinning, with a bundled Python linter that flags issues per object. Use when the user asks to review Kubernetes YAML, harden a deployment, debug CrashLoopBackOff or OOMKilled pods, or prepare workloads for production.",
    tools: ["Kubernetes","Helm","Kustomize","kubectl","Python","Trivy"],
    tags: ["kubernetes","k8s","helm","devops","security","reliability"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Per-object findings report with severity and fix",
      "Hardened Deployment/Service/PDB/NetworkPolicy YAML",
      "Resource sizing recommendations from observed usage",
      "Production readiness checklist results",
      "Linter output from the bundled script",
    ],
    examplePrompts: [
      "Review these Kubernetes manifests before we go to production",
      "Our pods keep getting OOMKilled and restarted — check the deployment",
      "Harden this Helm chart's securityContext and RBAC",
    ],
    publishedAt: "2026-05-27",
    body: `# Kubernetes Manifest Reviewer

Most Kubernetes incidents are configuration, not code: missing probes, no requests, a single replica, root containers, \`latest\` tags. Review every workload against a production-readiness bar and output corrected YAML.

## When to use
- Pre-production review of manifests, Helm charts (\`helm template\`) or Kustomize builds (\`kustomize build\`).
- Debugging CrashLoopBackOff, OOMKilled, failed rollouts, pods stuck Pending, noisy neighbors.
- Security hardening and Pod Security Standards adoption.

## Inputs to gather
1. Rendered YAML (render Helm/Kustomize first; review what actually gets applied).
2. Cluster context: managed service (EKS, GKE, AKS), Kubernetes version, ingress controller, service mesh, autoscalers (HPA, KEDA, Karpenter/Cluster Autoscaler).
3. App behavior: startup time, memory profile, statefulness, graceful shutdown support.
4. Observed usage (\`kubectl top pods\`, Prometheus/metrics) for sizing.
5. For incidents: \`kubectl describe pod\`, events, \`kubectl logs --previous\`.

## Review dimensions
**Reliability**
- \`replicas ≥ 2\` for anything user-facing (or HPA \`minReplicas ≥ 2\`), PodDisruptionBudget (\`maxUnavailable: 1\` or \`minAvailable\`), \`topologySpreadConstraints\` across zones/nodes.
- Probes: \`readinessProbe\` always (gates traffic); \`livenessProbe\` only for detecting deadlocks — must not depend on downstream services and must be more lenient than readiness; \`startupProbe\` for slow starters instead of huge \`initialDelaySeconds\`.
- Rollout: \`RollingUpdate\` with \`maxUnavailable: 0\`, \`maxSurge: 25%\` for zero-downtime; \`minReadySeconds\` for stability; \`progressDeadlineSeconds\`.
- Graceful shutdown: app handles SIGTERM; \`terminationGracePeriodSeconds\` ≥ drain time; a short \`preStop\` sleep (e.g. 5–10s) helps endpoints propagate before shutdown.

**Resources**
- Requests set for CPU and memory on every container (scheduling and HPA depend on them). Memory limit set (equal to request for predictable behavior, or modestly above). CPU limits are debated: they can cause throttling of latency-sensitive services; many teams set CPU requests and omit CPU limits — state the trade-off and follow the cluster's policy.
- Size from data: request ≈ p90–p95 of observed usage; memory limit with headroom above peak. OOMKilled → raise memory limit or fix leak (check heap settings like \`--max-old-space-size\` or JVM \`-XX:MaxRAMPercentage\`).

**Security** (aim for Pod Security Standards "restricted")
- \`securityContext\`: \`runAsNonRoot: true\`, \`runAsUser\` non-zero, \`allowPrivilegeEscalation: false\`, \`readOnlyRootFilesystem: true\` (mount \`emptyDir\` for tmp), \`capabilities.drop: ["ALL"]\`, \`seccompProfile.type: RuntimeDefault\`.
- No \`privileged\`, \`hostNetwork\`, \`hostPID\`, \`hostPath\` without strong justification.
- Images pinned by version (digest preferred), from trusted registries; no \`:latest\`; \`imagePullPolicy\` consistent.
- \`automountServiceAccountToken: false\` unless the pod calls the API; dedicated ServiceAccount; RBAC Roles scoped to namespace and verbs needed — no wildcards, no \`cluster-admin\` bindings for apps.
- Secrets via Secret objects mounted as files or env from external secret managers (External Secrets Operator, CSI driver, Sealed Secrets) — never plaintext in ConfigMaps or Git.
- NetworkPolicy: default-deny ingress per namespace, then allow specific traffic.

**Operability & cost**
- Standard labels (\`app.kubernetes.io/name\`, \`instance\`, \`version\`, \`part-of\`), annotations for owners.
- HPA on CPU/memory or custom metrics with sane min/max; requests must be set for HPA to work.
- Namespace \`ResourceQuota\`/\`LimitRange\` defaults.
- Over-provisioned requests (usage far below requests) waste node capacity.

## Workflow
1. Render manifests; run \`python scripts/k8s_review.py rendered.yaml\` (requires PyYAML). It lists findings per object: missing probes/resources, root/privileged settings, \`latest\` tags, single replicas, missing PDB for Deployments, missing NetworkPolicy in the namespace, hostPath, wildcard RBAC, secrets in ConfigMaps.
2. Complement with \`kubectl apply --dry-run=server\` (schema/admission), and optionally \`kube-score\`, \`kubeconform\`, \`trivy config\`/\`checkov\` for policy scanning.
3. For incidents, map symptoms: CrashLoopBackOff → logs \`--previous\`, failing liveness probe, missing config; OOMKilled → memory limit vs usage; Pending → insufficient requests capacity, taints/affinity, PVC binding; ImagePullBackOff → tag/registry auth.
4. Write findings by severity and produce corrected YAML for each workload.
5. Provide a rollout plan: apply to staging, watch \`kubectl rollout status\`, error rates and latency, then production.

## Output format
\`\`\`
## Summary (objects reviewed, findings by severity, top risks)
## Findings: Severity | Kind/Name | Container | Issue | Fix
## Corrected manifests (full YAML)
## Sizing recommendations (current vs observed vs proposed)
## Rollout & verification steps
\`\`\`

## Quality checklist
- Every container: requests, memory limit, readiness probe, securityContext, pinned image.
- User-facing workloads: ≥ 2 replicas, PDB, spread constraints, zero-downtime rollout.
- No wildcard RBAC; ServiceAccount token not mounted unless needed.
- Namespace has default-deny NetworkPolicy plus explicit allows.
- No secrets in plain ConfigMaps or committed YAML.

## Pitfalls to avoid
- Liveness probes hitting endpoints that check the database — a DB blip restarts every pod.
- Identical liveness and readiness probes.
- Setting limits far below real usage to "save money" (OOM loops).
- \`readOnlyRootFilesystem\` without writable \`emptyDir\` mounts for temp/cache paths.
- Reviewing Helm templates instead of rendered output.

## Example
\`python scripts/k8s_review.py rendered.yaml\` on a two-Deployment chart (excerpt):
\`\`\`
CRITICAL default/ClusterRoleBinding/web-admin: Binding to cluster-admin
HIGH     shop/Deployment/web [web]: image 'ghcr.io/acme/web:latest' is unpinned or uses :latest
HIGH     shop/Deployment/web [web]: missing readinessProbe
MEDIUM   shop/Deployment/web: replicas=1; user-facing workloads should run >= 2 (or use an HPA with minReplicas >= 2)
\`\`\`
Corrected container block for \`web\` (Node app, observed p95 ~180m CPU / 300Mi memory):
\`\`\`yaml
image: ghcr.io/acme/web:1.8.3
resources:
  requests: { cpu: 200m, memory: 320Mi }
  limits: { memory: 384Mi }          # no CPU limit: latency-sensitive, cluster policy allows it
readinessProbe: { httpGet: { path: /ready, port: 3000 }, periodSeconds: 5, failureThreshold: 3 }
livenessProbe: { httpGet: { path: /live, port: 3000 }, periodSeconds: 10, failureThreshold: 6 }  # no DB check
securityContext: { runAsNonRoot: true, runAsUser: 10001, allowPrivilegeEscalation: false,
                   readOnlyRootFilesystem: true, capabilities: { drop: ["ALL"] }, seccompProfile: { type: RuntimeDefault } }
\`\`\`
Plus: \`replicas: 2\`, a PDB with \`maxUnavailable: 1\`, the ClusterRoleBinding replaced by a namespaced Role with the 3 verbs the app uses, and an \`emptyDir\` at \`/tmp\`.
`,
    files: [
      {
        path: "scripts/k8s_review.py",
        content: `#!/usr/bin/env python3
"""Opinionated Kubernetes manifest reviewer.

Usage:
    helm template my-release ./chart > rendered.yaml   # or: kustomize build . > rendered.yaml
    python k8s_review.py rendered.yaml [more.yaml ...] [--json]
Requires: pip install pyyaml
Exit code 1 if any HIGH or CRITICAL finding.
"""
import argparse
import json
import sys

import yaml

WORKLOADS = {"Deployment", "StatefulSet", "DaemonSet", "Job", "CronJob", "ReplicaSet", "Pod"}
SEV_ORDER = {"CRITICAL": 0, "HIGH": 1, "MEDIUM": 2, "LOW": 3}


def pod_spec(obj):
    kind = obj.get("kind")
    spec = obj.get("spec") or {}
    if kind == "Pod":
        return spec
    if kind == "CronJob":
        return (((spec.get("jobTemplate") or {}).get("spec") or {}).get("template") or {}).get("spec") or {}
    return (spec.get("template") or {}).get("spec") or {}


def pod_labels(obj):
    kind = obj.get("kind")
    if kind == "Pod":
        return (obj.get("metadata") or {}).get("labels") or {}
    if kind == "CronJob":
        return ((((obj.get("spec") or {}).get("jobTemplate") or {}).get("spec") or {}).get("template") or {}).get("metadata", {}).get("labels") or {}
    return (((obj.get("spec") or {}).get("template") or {}).get("metadata") or {}).get("labels") or {}


def review(docs):
    findings = []

    def add(sev, obj, msg, container=""):
        md = obj.get("metadata") or {}
        findings.append({
            "severity": sev,
            "object": f"{obj.get('kind')}/{md.get('name', '?')}",
            "namespace": md.get("namespace", "default"),
            "container": container,
            "issue": msg,
        })

    namespaces_with_netpol = {(d.get("metadata") or {}).get("namespace", "default") for d in docs if d.get("kind") == "NetworkPolicy"}
    pdbs = [d for d in docs if d.get("kind") == "PodDisruptionBudget"]
    hpas = {((d.get("spec") or {}).get("scaleTargetRef") or {}).get("name") for d in docs if d.get("kind") == "HorizontalPodAutoscaler"}
    workload_namespaces = set()

    for obj in docs:
        kind = obj.get("kind")
        md = obj.get("metadata") or {}
        ns = md.get("namespace", "default")

        if kind == "ConfigMap":
            for k in (obj.get("data") or {}):
                if any(s in k.lower() for s in ("password", "secret", "token", "apikey", "api_key", "private_key")):
                    add("HIGH", obj, f"ConfigMap key '{k}' looks like a secret; use a Secret or external secret manager")

        if kind in ("Role", "ClusterRole"):
            for rule in obj.get("rules") or []:
                if "*" in (rule.get("verbs") or []) or "*" in (rule.get("resources") or []):
                    add("HIGH", obj, "RBAC rule uses wildcard verbs/resources")
                if "secrets" in (rule.get("resources") or []) and set(rule.get("verbs") or []) & {"get", "list", "watch", "*"}:
                    add("MEDIUM", obj, "RBAC grants read access to secrets; confirm it is required")

        if kind in ("ClusterRoleBinding", "RoleBinding"):
            if ((obj.get("roleRef") or {}).get("name")) == "cluster-admin":
                add("CRITICAL", obj, "Binding to cluster-admin")

        if kind not in WORKLOADS:
            continue
        workload_namespaces.add(ns)
        spec = obj.get("spec") or {}
        ps = pod_spec(obj)
        name = md.get("name")

        if kind in ("Deployment", "StatefulSet"):
            replicas = spec.get("replicas", 1)
            if replicas < 2 and name not in hpas:
                add("MEDIUM", obj, f"replicas={replicas}; user-facing workloads should run >= 2 (or use an HPA with minReplicas >= 2)")
            labels = pod_labels(obj)
            covered = False
            for pdb in pdbs:
                sel = ((pdb.get("spec") or {}).get("selector") or {}).get("matchLabels") or {}
                pdb_ns = (pdb.get("metadata") or {}).get("namespace", "default")
                if pdb_ns == ns and sel and all(labels.get(k) == v for k, v in sel.items()):
                    covered = True
            if not covered:
                add("MEDIUM", obj, "No PodDisruptionBudget selects this workload")
            if not ps.get("topologySpreadConstraints") and not (ps.get("affinity") or {}).get("podAntiAffinity"):
                add("LOW", obj, "No topologySpreadConstraints or podAntiAffinity; replicas may land on one node/zone")
            if kind == "Deployment":
                strat = spec.get("strategy") or {}
                ru = strat.get("rollingUpdate") or {}
                if strat.get("type", "RollingUpdate") == "RollingUpdate" and str(ru.get("maxUnavailable", "25%")) not in ("0", "0%"):
                    add("LOW", obj, "rollingUpdate.maxUnavailable is not 0; consider 0 with maxSurge for zero-downtime")

        if ps.get("hostNetwork") or ps.get("hostPID") or ps.get("hostIPC"):
            add("HIGH", obj, "Uses hostNetwork/hostPID/hostIPC")
        for v in ps.get("volumes") or []:
            if "hostPath" in v:
                add("HIGH", obj, f"hostPath volume '{v.get('name')}'")
        if ps.get("automountServiceAccountToken") is not False:
            add("LOW", obj, "automountServiceAccountToken not set to false; disable unless the pod calls the Kubernetes API")
        pod_sc = ps.get("securityContext") or {}

        for c in (ps.get("containers") or []) + (ps.get("initContainers") or []):
            cname = c.get("name", "?")
            is_init = c in (ps.get("initContainers") or [])
            image = c.get("image", "")
            last = image.rsplit("/", 1)[-1]
            if "@sha256:" not in image and (":" not in last or last.endswith(":latest")):
                add("HIGH", obj, f"image '{image}' is unpinned or uses :latest", cname)
            res = c.get("resources") or {}
            req, lim = res.get("requests") or {}, res.get("limits") or {}
            if "cpu" not in req or "memory" not in req:
                add("HIGH", obj, "missing CPU and/or memory requests", cname)
            if "memory" not in lim:
                add("MEDIUM", obj, "missing memory limit", cname)
            if not is_init and kind not in ("Job", "CronJob"):
                if "readinessProbe" not in c:
                    add("HIGH", obj, "missing readinessProbe", cname)
                if "livenessProbe" in c and "readinessProbe" in c and c["livenessProbe"] == c["readinessProbe"]:
                    add("MEDIUM", obj, "livenessProbe identical to readinessProbe; liveness should be more lenient", cname)
            sc = {**pod_sc, **(c.get("securityContext") or {})}
            if sc.get("privileged"):
                add("CRITICAL", obj, "privileged container", cname)
            if not sc.get("runAsNonRoot") and not (isinstance(sc.get("runAsUser"), int) and sc["runAsUser"] > 0):
                add("HIGH", obj, "may run as root (set runAsNonRoot: true and a non-zero runAsUser)", cname)
            if sc.get("allowPrivilegeEscalation") is not False:
                add("MEDIUM", obj, "allowPrivilegeEscalation not false", cname)
            if not sc.get("readOnlyRootFilesystem"):
                add("LOW", obj, "readOnlyRootFilesystem not true (mount emptyDir for writable paths)", cname)
            caps = (sc.get("capabilities") or {}).get("drop") or []
            if "ALL" not in caps:
                add("MEDIUM", obj, "capabilities.drop does not include ALL", cname)
            if ((sc.get("seccompProfile") or {}).get("type")) not in ("RuntimeDefault", "Localhost"):
                add("LOW", obj, "seccompProfile not RuntimeDefault", cname)
            for e in c.get("env") or []:
                n = (e.get("name") or "").lower()
                if "value" in e and any(s in n for s in ("password", "secret", "token", "api_key", "apikey")):
                    add("HIGH", obj, f"env '{e.get('name')}' has a literal value; use secretKeyRef", cname)

    for ns in sorted(workload_namespaces - namespaces_with_netpol):
        findings.append({"severity": "MEDIUM", "object": f"Namespace/{ns}", "namespace": ns, "container": "",
                         "issue": "No NetworkPolicy found in this input for the namespace (add default-deny + explicit allows)"})
    return sorted(findings, key=lambda f: (SEV_ORDER[f["severity"]], f["object"]))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    docs = []
    for path in a.files:
        with open(path, encoding="utf-8") as fh:
            for d in yaml.safe_load_all(fh):
                if not isinstance(d, dict):
                    continue
                if d.get("kind") == "List":
                    docs.extend(i for i in d.get("items") or [] if isinstance(i, dict))
                else:
                    docs.append(d)
    findings = review(docs)
    if a.json:
        print(json.dumps(findings, indent=2))
    else:
        for f in findings:
            c = f" [{f['container']}]" if f["container"] else ""
            print(f"{f['severity']:<8} {f['namespace']}/{f['object']}{c}: {f['issue']}")
        counts = {s: sum(f["severity"] == s for f in findings) for s in SEV_ORDER}
        print(f"\\n{len(docs)} objects, " + ", ".join(f"{k}: {v}" for k, v in counts.items()))
    sys.exit(1 if any(f["severity"] in ("CRITICAL", "HIGH") for f in findings) else 0)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "opentelemetry-observability-setup",
    title: "OpenTelemetry Observability Setup",
    category: "backend-devops",
    tagline: "Traces, metrics and logs that answer 'why is it slow?' in minutes — OpenTelemetry, SLOs and alerts that matter.",
    description: "Instruments services with OpenTelemetry for vendor-neutral observability: auto and manual tracing, RED metrics, structured logs correlated with trace IDs, context propagation, sampling, an OpenTelemetry Collector pipeline, plus SLO definitions, dashboards and symptom-based alerts. Includes a Node.js SDK bootstrap and Collector config. Use when the user wants observability, distributed tracing, OpenTelemetry setup, monitoring dashboards, SLOs or better alerting for a backend.",
    tools: ["OpenTelemetry","Grafana","Prometheus","Jaeger","Datadog","Honeycomb"],
    tags: ["observability","opentelemetry","tracing","monitoring","slo","alerting"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Instrumentation plan per service (auto vs manual spans, attributes)",
      "Node.js OpenTelemetry bootstrap file",
      "Collector configuration with batching, sampling and redaction",
      "SLOs with error budgets and burn-rate alerts",
      "Dashboard layout for RED metrics per service",
    ],
    examplePrompts: [
      "Add OpenTelemetry tracing to our Node.js API and send it to Grafana Cloud",
      "Define SLOs and alerts for our checkout service",
      "We can't tell why requests are slow across 6 microservices — set up distributed tracing",
    ],
    publishedAt: "2026-07-15",
    body: `# OpenTelemetry Observability Setup

Instrument once with OpenTelemetry, send anywhere. The goal is not more dashboards; it is being able to go from "users are unhappy" (SLO burn alert) to "this query in this service for this tenant" in a few clicks.

## When to use
- Adding tracing/metrics/logs to services, or migrating from vendor-specific agents.
- Debugging latency or errors across distributed services.
- Defining SLOs and replacing noisy alerts.

## Inputs to gather
1. Services, languages and frameworks; how they communicate (HTTP, gRPC, queues).
2. Backend(s): Grafana stack (Tempo/Mimir/Loki), Jaeger + Prometheus, Datadog, Honeycomb, New Relic, Elastic, cloud-native (X-Ray, Cloud Trace).
3. Traffic volume (drives sampling and cost).
4. Critical user journeys and current pain (unknown latency source, alert fatigue).
5. Data sensitivity: PII in URLs, headers, payloads; compliance constraints.

## Signals and conventions
- **Traces:** one span per meaningful unit of work. Auto-instrumentation covers HTTP servers/clients, databases, Redis, queues. Add manual spans for business operations (\`checkout.calculate_tax\`) and attributes that slice problems: \`tenant.id\`, \`plan\`, \`feature_flag\`, \`order.items_count\` (avoid high-cardinality free text and PII).
- **Metrics:** RED per endpoint/operation — Rate, Errors, Duration (histograms, not averages). USE for resources — Utilization, Saturation, Errors. Business metrics (orders/min).
- **Logs:** structured JSON with \`trace_id\` and \`span_id\` for correlation; log levels meaningful; no secrets or PII.
- **Semantic conventions:** use standard attribute names (\`http.request.method\`, \`http.response.status_code\`, \`db.system\`, \`service.name\`, \`deployment.environment.name\`) so backends understand them; check the semantic conventions version used by your SDK.
- **Resource attributes:** \`service.name\`, \`service.version\`, \`deployment.environment.name\`, cloud/k8s metadata (via Collector processors).

## Workflow
1. **Bootstrap SDK.** For Node.js copy \`src/instrumentation.ts\`; load it before the app (\`node --import ./dist/instrumentation.js dist/server.js\` for ESM, or \`--require\` for CJS). In Next.js, use the framework's \`instrumentation.ts\` hook (\`register()\`), e.g. with \`@vercel/otel\` or the NodeSDK in the Node runtime. Configure via standard env vars: \`OTEL_SERVICE_NAME\`, \`OTEL_EXPORTER_OTLP_ENDPOINT\`, \`OTEL_EXPORTER_OTLP_HEADERS\`, \`OTEL_RESOURCE_ATTRIBUTES\`, \`OTEL_TRACES_SAMPLER\`.
2. **Propagation.** W3C Trace Context (\`traceparent\`) is the default; ensure every outbound call carries it (auto-instrumented clients do) and that message producers inject context into message headers, consumers extract it and create linked spans.
3. **Manual spans** for key business operations:
\`\`\`ts
const tracer = trace.getTracer("checkout");
await tracer.startActiveSpan("checkout.place_order", async (span) => {
  try {
    span.setAttribute("order.items_count", items.length);
    // ...
  } catch (err) {
    span.recordException(err as Error);
    span.setStatus({ code: SpanStatusCode.ERROR });
    throw err;
  } finally {
    span.end();
  }
});
\`\`\`
4. **Collector.** Deploy an OpenTelemetry Collector (agent/sidecar or gateway) using \`collector/otel-collector.yaml\`: OTLP receivers, \`memory_limiter\` first, \`batch\`, attribute redaction (drop \`http.request.header.authorization\`, mask emails), optional tail sampling (keep all errors and slow traces, sample a fraction of the rest), and exporters to your backend. Apps send to the Collector, not directly to vendors — easier to switch and to scrub data.
5. **Sampling.** Low traffic: keep 100%. High traffic: head sampling (\`parentbased_traceidratio\` at e.g. 10%) in SDKs, or tail sampling in a gateway Collector to retain errors and latency outliers. Metrics are not sampled — derive RED metrics from spans before sampling (Collector \`spanmetrics\` connector) or from SDK metrics.
6. **SLOs.** Per critical journey define SLIs: availability (good requests / valid requests, excluding 4xx client errors as appropriate) and latency (proportion of requests faster than threshold, e.g. 300 ms at the API edge). Choose targets from user expectations and current baseline (e.g. 99.9% availability over 28 days = about 40 minutes of error budget). Document in a table.
7. **Alerts.** Page on symptoms, not causes: multi-window burn-rate alerts (e.g. fast burn: 2% of a 30-day budget in 1 hour; slow burn: 5% in 6 hours, each confirmed by a shorter window). Cause-based signals (CPU high, disk 80%) become tickets or dashboard panels unless they predict imminent outage (disk full in < 4h). Every page links to a runbook.
8. **Dashboards.** Per service: RED panels by endpoint, error breakdown by type, latency heatmap/p50/p95/p99, saturation (CPU, memory, pool usage, queue depth), dependency latency, deploy markers. One overview dashboard of SLO status for all journeys.
9. **Verify.** Generate traffic; confirm a single request shows a complete trace across services, logs link to the trace, metrics populate, redaction works, and an injected failure fires the expected alert.

## Output format
\`\`\`
## Instrumentation plan (Service | Auto | Manual spans | Key attributes)
## SDK bootstrap code + env vars
## Collector config
## SLO table (Journey | SLI | Target | Window | Error budget)
## Alert rules (burn-rate) + runbook links
## Dashboard layout
## Verification checklist results
\`\`\`

## Quality checklist
- \`service.name\`, version and environment set on every signal.
- Context propagates across HTTP and async messaging.
- No PII/secrets in span attributes or logs (redaction in Collector as a safety net).
- Latency as histograms; alerts on SLO burn rate, each with a runbook.
- Sampling strategy documented with expected cost.

## Pitfalls to avoid
- High-cardinality attributes in metrics (user IDs, full URLs) — cost and performance explosion; keep them on spans.
- Alerting on averages or on every CPU spike.
- Loading instrumentation after the libraries it patches (auto-instrumentation silently does nothing).
- Sending directly from apps to a vendor with API keys in every service.
- Instrumenting everything with manual spans; start with auto + 5–10 business spans.

## Example
Input: "Checkout API (Node) + payment worker (queue consumer). Grafana stack. Alerts fire on CPU and nobody trusts them."

Start of output:
> | Journey | SLI | Target | Window | Error budget |
> |---|---|---|---|---|
> | Place order | Share of \`POST /orders\` returning non-5xx | 99.9% | 28 days | 0.1% ≈ 40 min of full outage (0.001 × 28 × 24 × 60 = 40.3) |
> | Place order latency | Share of \`POST /orders\` under 800 ms at the edge | 99% | 28 days | 1% of requests may be slower |
>
> **Alerts:** page when the 1-hour burn rate exceeds 14.4 (that rate spends 2% of a 30-day budget in an hour) *and* the 5-minute burn rate confirms it; ticket when the 6-hour burn rate exceeds 6 (5% in 6 hours). CPU > 80% becomes a dashboard panel, not a page.
>
> **Manual spans:** \`checkout.place_order\` (attrs: \`tenant.id\`, \`order.items_count\`, \`payment.provider\`), \`payment.authorize\` in the worker as a span **linked** to the producer's context extracted from the message headers.
`,
    files: [
      {
        path: "collector/otel-collector.yaml",
        content: `# OpenTelemetry Collector (contrib distribution: otel/opentelemetry-collector-contrib)
# Gateway config: receives OTLP from apps, scrubs sensitive data, tail-samples, exports.
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: 0.0.0.0:4317
      http:
        endpoint: 0.0.0.0:4318

processors:
  memory_limiter:
    check_interval: 1s
    limit_percentage: 80
    spike_limit_percentage: 20
  batch:
    send_batch_size: 8192
    timeout: 5s
  attributes/redact:
    actions:
      - key: http.request.header.authorization
        action: delete
      - key: http.request.header.cookie
        action: delete
      - key: user.email
        action: hash
  resource/env:
    attributes:
      - key: deployment.environment.name
        value: production
        action: upsert
  tail_sampling:
    decision_wait: 10s
    num_traces: 50000
    policies:
      - name: keep-errors
        type: status_code
        status_code:
          status_codes: [ERROR]
      - name: keep-slow
        type: latency
        latency:
          threshold_ms: 1000
      - name: sample-rest
        type: probabilistic
        probabilistic:
          sampling_percentage: 10

connectors:
  # Hands spans from the unsampled pipeline to the sampled one
  forward: {}
  # RED metrics computed from ALL spans before sampling
  spanmetrics:
    histogram:
      explicit:
        buckets: [5ms, 10ms, 25ms, 50ms, 100ms, 250ms, 500ms, 1s, 2.5s, 5s]
    dimensions:
      - name: http.request.method
      - name: http.response.status_code

exporters:
  otlphttp/backend:
    endpoint: \${env:OTLP_BACKEND_ENDPOINT}
    headers:
      authorization: \${env:OTLP_BACKEND_AUTH}
  debug:
    verbosity: basic

extensions:
  health_check:
    endpoint: 0.0.0.0:13133

service:
  extensions: [health_check]
  pipelines:
    # 1) All spans: scrub, enrich, compute RED metrics, forward for sampling
    traces/in:
      receivers: [otlp]
      processors: [memory_limiter, attributes/redact, resource/env]
      exporters: [spanmetrics, forward]
    # 2) Tail-sample (keep errors + slow traces + 10% of the rest) and export
    traces/sampled:
      receivers: [forward]
      processors: [tail_sampling, batch]
      exporters: [otlphttp/backend]
    metrics:
      receivers: [otlp, spanmetrics]
      processors: [memory_limiter, resource/env, batch]
      exporters: [otlphttp/backend]
    logs:
      receivers: [otlp]
      processors: [memory_limiter, attributes/redact, resource/env, batch]
      exporters: [otlphttp/backend]
`,
      },
      {
        path: "src/instrumentation.ts",
        content: `/**
 * OpenTelemetry bootstrap for Node.js services (traces + metrics over OTLP/HTTP).
 * npm i @opentelemetry/api @opentelemetry/sdk-node @opentelemetry/auto-instrumentations-node \\
 *   @opentelemetry/exporter-trace-otlp-http @opentelemetry/exporter-metrics-otlp-http \\
 *   @opentelemetry/sdk-metrics @opentelemetry/resources @opentelemetry/semantic-conventions
 *
 * Load BEFORE your app code:
 *   node --import ./dist/instrumentation.js ./dist/server.js     (ESM)
 *   node --require ./dist/instrumentation.js ./dist/server.js    (CommonJS)
 *
 * Configure with standard env vars, e.g.:
 *   OTEL_SERVICE_NAME=checkout-api
 *   OTEL_EXPORTER_OTLP_ENDPOINT=http://otel-collector:4318
 *   OTEL_RESOURCE_ATTRIBUTES=deployment.environment.name=production
 *   OTEL_TRACES_SAMPLER=parentbased_traceidratio OTEL_TRACES_SAMPLER_ARG=0.2
 */
import { NodeSDK } from "@opentelemetry/sdk-node";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { OTLPMetricExporter } from "@opentelemetry/exporter-metrics-otlp-http";
import { PeriodicExportingMetricReader } from "@opentelemetry/sdk-metrics";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { ATTR_SERVICE_NAME, ATTR_SERVICE_VERSION } from "@opentelemetry/semantic-conventions";

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: process.env.OTEL_SERVICE_NAME ?? "unknown-service",
    [ATTR_SERVICE_VERSION]: process.env.APP_VERSION ?? process.env.GIT_SHA ?? "dev",
  }),
  // Exporters read OTEL_EXPORTER_OTLP_ENDPOINT / _HEADERS from the environment.
  traceExporter: new OTLPTraceExporter(),
  metricReaders: [
    new PeriodicExportingMetricReader({
      exporter: new OTLPMetricExporter(),
      exportIntervalMillis: 30_000,
    }),
  ],
  instrumentations: [
    getNodeAutoInstrumentations({
      // fs spans are extremely noisy and rarely useful
      "@opentelemetry/instrumentation-fs": { enabled: false },
      "@opentelemetry/instrumentation-http": {
        // Don't trace health checks
        ignoreIncomingRequestHook: (req) => req.url === "/health" || req.url === "/api/health",
      },
    }),
  ],
});

sdk.start();

const shutdown = () => {
  sdk
    .shutdown()
    .catch((err: unknown) => console.error("OpenTelemetry shutdown error", err))
    .finally(() => process.exit(0));
};
process.once("SIGTERM", shutdown);
process.once("SIGINT", shutdown);
`,
      },
    ],
  },
  {
    slug: "owasp-security-code-reviewer",
    title: "OWASP Security Code Reviewer",
    category: "backend-devops",
    tagline: "Review code like an application security engineer: real exploitable risks, proof of impact, precise fixes.",
    description: "Performs security code reviews mapped to the OWASP Top 10 and ASVS: broken access control, injection, authentication and session flaws, SSRF, insecure deserialization, secrets exposure, misconfiguration and vulnerable dependencies. Traces untrusted input to dangerous sinks, rates findings by exploitability and impact, and gives exact code fixes, with a bundled pattern scanner to triage large codebases. Use when the user asks for a security review, OWASP audit, vulnerability check of a PR, or wants to harden an API before launch.",
    tools: ["Semgrep","CodeQL","OWASP ZAP","npm audit","pip-audit","gitleaks"],
    tags: ["security","owasp","code review","appsec","vulnerabilities","secure coding"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Attack surface map (entry points, trust boundaries, sensitive data)",
      "Findings with severity, exploit scenario and OWASP/CWE mapping",
      "Exact code fixes and regression test suggestions",
      "Dependency and secrets scan summary",
      "Hardening checklist results (headers, cookies, CORS, rate limits)",
    ],
    examplePrompts: [
      "Do a security review of our Express API before launch",
      "Check this PR for IDOR and injection vulnerabilities",
      "Audit our Next.js server actions and auth for OWASP Top 10 issues",
    ],
    publishedAt: "2026-08-26",
    body: `# OWASP Security Code Reviewer

Find vulnerabilities an attacker could actually exploit, prove the path from input to impact, and fix them precisely. Prioritize access control and injection — they cause most real breaches in web apps — over theoretical nitpicks.

## When to use
- Pre-launch or periodic security review of a web app or API.
- Reviewing a PR that touches auth, payments, file handling, admin features or external calls.
- After a pentest or incident, to find similar bugs.

Only review code the user owns or is authorized to assess. Findings are a professional aid, not a guarantee of security; recommend independent penetration testing for high-risk systems.

## Inputs to gather
1. Code (repo or files), language/framework, and deployment (cloud, containers, serverless).
2. Auth model: sessions/JWT/OAuth, roles, multi-tenancy rules ("users can only see their organization's data").
3. Sensitive data handled (PII, payments, health, credentials).
4. Entry points: routes, GraphQL resolvers, server actions, webhooks, queue consumers, file uploads, cron jobs.
5. Existing tooling results (Semgrep, CodeQL, Dependabot, ZAP).

## Workflow
1. **Map the attack surface.** List every entry point with: auth required? role? input sources (path, query, body, headers, cookies, files)? data touched? Draw trust boundaries (browser ↔ API, API ↔ DB, API ↔ third parties, internal network).
2. **Triage with patterns.** Run \`python scripts/security_patterns.py <src-dir>\` to list dangerous sinks and smells (raw SQL concatenation, \`eval\`, shell execution, unsafe deserialization, disabled TLS verification, hard-coded secrets, permissive CORS, \`dangerouslySetInnerHTML\`, weak hashing). Treat hits as leads, not findings — confirm each by tracing data flow.
3. **Review by category** (see \`references/review-checklist.md\` for the full list):
   - **A01 Broken Access Control:** every handler checks authentication *and* authorization on the specific object (IDOR: \`GET /invoices/:id\` must verify the invoice belongs to the caller's tenant). Server-side enforcement only; hidden UI isn't access control. Check mass assignment (binding \`role\`, \`isAdmin\`, \`tenantId\` from request bodies).
   - **A02 Cryptographic failures:** TLS everywhere; passwords with Argon2id/bcrypt/scrypt; no MD5/SHA1 for security; secrets not in code; sensitive data encrypted at rest where required.
   - **A03 Injection:** parameterized queries/ORM bindings; no string-built SQL, shell commands, LDAP, NoSQL operators from user input (\`{ "$gt": "" }\`); output encoding for XSS; template injection.
   - **A04 Insecure design:** missing rate limits on login/OTP/password reset, business logic abuse (negative quantities, coupon reuse, race conditions on balances — use transactions/row locks/idempotency).
   - **A05 Misconfiguration:** debug mode, verbose errors with stack traces, default credentials, permissive CORS with credentials, missing security headers (CSP, HSTS, X-Content-Type-Options, frame-ancestors), cookies without \`Secure\`, \`HttpOnly\`, \`SameSite\`.
   - **A06 Vulnerable components:** \`npm audit --omit=dev\`, \`pip-audit\`, \`govulncheck\`, \`osv-scanner\`; prioritize reachable vulnerabilities.
   - **A07 Auth failures:** session fixation, JWT \`alg: none\`/unsigned acceptance, missing expiry, tokens in localStorage for high-risk apps, no MFA option for admins, user enumeration via different error messages, weak reset tokens.
   - **A08 Integrity failures:** unsigned webhooks (verify HMAC + timestamp), unsafe deserialization (\`pickle\`, Java native serialization, YAML \`load\`), unpinned CI actions.
   - **A09 Logging failures:** security events not logged (login failures, permission denials), or secrets/PII logged.
   - **A10 SSRF:** user-supplied URLs fetched server-side → allowlist hosts, block private/link-local ranges (including cloud metadata \`169.254.169.254\`) after DNS resolution, disable redirects or re-validate.
   - **Files:** upload type validation by content, size limits, storage outside webroot, randomized names, path traversal (\`../\`) in downloads, zip slip.
4. **Secrets.** Run \`gitleaks detect\` (history included). Any committed secret is compromised: rotate first, then purge.
5. **Rate each finding.** Severity = exploitability (unauthenticated? needs user interaction? complexity) × impact (data exposure scope, integrity, availability). Use Critical/High/Medium/Low, optionally CVSS v3.1/v4 vector. Include a concrete exploit scenario (request example) but no weaponized payloads beyond what's needed to demonstrate.
6. **Fix.** Exact code change in the project's idiom, plus a regression test (e.g. "user B cannot read user A's invoice → 404").
7. **Hardening extras:** security headers, CSP with nonces, cookie flags, rate limiting, dependency update automation, SAST (Semgrep/CodeQL) in CI.

## Output format
\`\`\`
## Scope & assumptions
## Attack surface map (Entry point | Auth | Inputs | Data | Notes)
## Findings
### [SEV] Title — OWASP A0x / CWE-xxx
Location: file:line
Exploit scenario:
Impact:
Fix (code):
Regression test:
## Dependency & secrets results
## Hardening checklist (pass/fail)
## Prioritized remediation plan
\`\`\`

## Quality checklist
- Every finding has a verified data flow from source to sink, or is labeled "needs confirmation".
- Access control checked per object and per role on every state-changing and data-returning endpoint.
- Fixes are specific and don't break functionality; tests suggested.
- No false sense of completeness: scope and unreviewed areas stated.

## Pitfalls to avoid
- Dumping scanner output without triage (false positives destroy trust).
- Ignoring business logic and authorization because no "dangerous function" is involved.
- Recommending client-side validation as a security control.
- Rolling custom crypto or sanitizers when a vetted library exists.
- Rating everything Critical.

## Example
Input: Express + Prisma invoicing API, multi-tenant ("users only see their organization's invoices").

Start of output:
> ### [HIGH] IDOR on invoice download — OWASP A01 / CWE-639
> **Location:** \`src/routes/invoices.ts:88\`
> \`\`\`ts
> const invoice = await prisma.invoice.findUnique({ where: { id: req.params.id } });
> \`\`\`
> **Exploit scenario:** an authenticated user of org A requests \`GET /invoices/inv_7Q…/pdf\` with an ID from org B (IDs leak in emailed links) and receives org B's PDF.
> **Impact:** cross-tenant disclosure of customer names, amounts and addresses.
> **Fix:** scope every lookup by tenant — \`findFirst({ where: { id: req.params.id, orgId: req.user.orgId } })\` and return 404 (not 403) when absent; better, route all invoice reads through \`getInvoiceForOrg(orgId, id)\` in the data layer.
> **Regression test:** user from org B requesting org A's invoice ID gets 404; same request from org A gets 200.
`,
    files: [
      {
        path: "references/review-checklist.md",
        content: `# Security review checklist (OWASP Top 10 2021 + ASVS-inspired)

## Access control (A01)
- [ ] Every route/action/resolver requires authentication unless explicitly public
- [ ] Object-level authorization: resource ownership/tenant checked in the query (\`WHERE id = ? AND tenant_id = ?\`)
- [ ] Function-level authorization: admin endpoints check role server-side
- [ ] No mass assignment of privileged fields (role, tenantId, isAdmin, price)
- [ ] IDs not guessable where enumeration matters; 404 (not 403) for other tenants' objects
- [ ] CORS does not allow credentials from arbitrary origins

## Crypto & data (A02)
- [ ] Passwords hashed with Argon2id / bcrypt / scrypt
- [ ] Secrets from env/secret manager; none in repo or images
- [ ] TLS enforced; HSTS set
- [ ] Sensitive fields excluded from API responses and logs

## Injection (A03)
- [ ] All SQL parameterized; ORM raw queries reviewed
- [ ] No shell execution with user input; if unavoidable, argument arrays + allowlists
- [ ] NoSQL queries reject operator objects from user input
- [ ] Output encoding by default; any raw HTML sanitized (DOMPurify) and CSP present

## Design (A04)
- [ ] Rate limits: login, signup, password reset, OTP, expensive endpoints
- [ ] Race conditions on money/stock/credits handled with transactions, locks or idempotency keys
- [ ] Business rules validated server-side (quantities, prices, discounts)

## Configuration (A05)
- [ ] Production: debug off, generic error pages, no stack traces to clients
- [ ] Security headers: CSP, HSTS, X-Content-Type-Options: nosniff, frame-ancestors / X-Frame-Options, Referrer-Policy
- [ ] Cookies: Secure, HttpOnly, SameSite=Lax/Strict
- [ ] Cloud storage buckets private; least-privilege IAM

## Components (A06)
- [ ] Dependency audit run; reachable critical/high fixed
- [ ] Automated updates (Dependabot/Renovate)

## Authentication (A07)
- [ ] Session rotation on login; logout invalidates server-side session
- [ ] JWT: signature verified, algorithm pinned, exp/aud/iss checked, short lifetime + refresh rotation
- [ ] Uniform error for wrong user vs wrong password
- [ ] Reset tokens random (>= 128 bits), single-use, short expiry
- [ ] MFA available (required for admins)

## Integrity (A08)
- [ ] Webhooks verified (HMAC + timestamp tolerance + replay protection)
- [ ] No unsafe deserialization of untrusted data
- [ ] CI/CD: pinned actions, protected branches, least-privilege tokens

## Logging (A09)
- [ ] Auth events, permission denials and admin actions logged with user/tenant IDs
- [ ] No secrets/tokens/passwords/full card numbers in logs
- [ ] Alerts on suspicious patterns (credential stuffing)

## SSRF (A10)
- [ ] Outbound URL fetches allowlisted; private, loopback and link-local IPs blocked after DNS resolution
- [ ] Redirects disabled or re-validated; response size and timeout limits

## Files
- [ ] Upload size limits, content-type sniffing, no execution from upload dir
- [ ] Path traversal prevented (resolve + prefix check); zip extraction validated
`,
      },
      {
        path: "scripts/security_patterns.py",
        content: `#!/usr/bin/env python3
"""Fast security triage: flags dangerous sinks and smells for manual review.

Usage: python security_patterns.py <dir> [--json] [--max 300]
Hits are LEADS, not confirmed vulnerabilities. Trace each to untrusted input before reporting.
Standard library only.
"""
import argparse
import json
import os
import re
import sys

EXTS = {".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".py", ".rb", ".php", ".go", ".java", ".kt", ".cs", ".yml", ".yaml", ".env", ".json", ".tf"}
SKIP_DIRS = {"node_modules", ".git", "dist", "build", ".next", "vendor", "__pycache__", ".venv", "venv", "coverage", ".terraform"}

RULES = [
    ("injection", "HIGH", "SQL built with string concatenation/interpolation",
     r"""(?i)\\b(select|insert|update|delete)\\b[^;\\n]{0,80}(\\+\\s*\\w|\\$\\{|%s|\\{\\w+\\}|f["'])"""),
    ("injection", "HIGH", "Raw SQL helpers with interpolation",
     r"""(\\$queryRawUnsafe|\\$executeRawUnsafe|\\.raw\\(\\s*\`[^\`]*\\$\\{|sequelize\\.query\\(\\s*\`[^\`]*\\$\\{|cursor\\.execute\\(\\s*f["'])"""),
    ("injection", "HIGH", "Shell execution", r"""(child_process|\\bexecSync\\(|\\bexec\\(|spawn\\([^)]*shell:\\s*true|os\\.system\\(|subprocess\\.[a-z_]+\\([^)]*shell\\s*=\\s*True|Runtime\\.getRuntime\\(\\)\\.exec)"""),
    ("injection", "HIGH", "Dynamic code evaluation", r"""(\\beval\\(|new Function\\(|vm\\.runIn|setTimeout\\(\\s*["'\`]|\\bexec\\(\\s*compile)"""),
    ("xss", "MEDIUM", "Unescaped HTML rendering", r"""(dangerouslySetInnerHTML|\\.innerHTML\\s*=|v-html=|\\|\\s*safe\\b|mark_safe\\(|html_safe|\\{\\{\\{)"""),
    ("deserialization", "HIGH", "Unsafe deserialization", r"""(pickle\\.loads?\\(|yaml\\.load\\((?![^)]*SafeLoader)|marshal\\.loads|ObjectInputStream|unserialize\\()"""),
    ("crypto", "MEDIUM", "Weak hash / cipher", r"""(createHash\\(\\s*["'](?i:md5|sha1)["']|hashlib\\.(md5|sha1)\\(|\\b(DES|3DES|RC4)\\b|\\bECB\\b)"""),
    ("crypto", "MEDIUM", "Insecure randomness for tokens", r"""(Math\\.random\\(\\)|random\\.random\\(\\)|rand\\(\\))"""),
    ("tls", "HIGH", "TLS verification disabled", r"""(rejectUnauthorized:\\s*false|verify\\s*=\\s*False|NODE_TLS_REJECT_UNAUTHORIZED|InsecureSkipVerify:\\s*true)"""),
    ("secrets", "CRITICAL", "Hard-coded secret or key",
     r"""(AKIA[0-9A-Z]{16}|-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----|sk_live_[0-9a-zA-Z]{20,}|ghp_[0-9A-Za-z]{36}|xox[baprs]-[0-9A-Za-z-]{10,}|(?i:api[_-]?key|secret|password|passwd|token)\\s*[:=]\\s*["'][^"'\\s]{12,}["'])"""),
    ("config", "MEDIUM", "Permissive CORS", r"""(origin:\\s*["']\\*["']|Access-Control-Allow-Origin["']?\\s*[:,]\\s*["']\\*|origin:\\s*true|allow_origins=\\[\\s*["']\\*)"""),
    ("config", "LOW", "Debug mode enabled", r"""(?i)(DEBUG\\s*=\\s*True|app\\.debug\\s*=\\s*True|debug:\\s*true)"""),
    ("ssrf", "MEDIUM", "Server-side fetch of possibly user-controlled URL",
     r"""(fetch\\(\\s*(req|request|body|params|query|input|url)\\b|axios\\.(get|post)\\(\\s*(req|request|body|params|query|url)\\b|requests\\.(get|post)\\(\\s*(url|request)|urlopen\\()"""),
    ("path", "MEDIUM", "File path built from request data", r"""((readFile|createReadStream|sendFile|open)\\([^)]*(req\\.|request\\.|params|query))"""),
    ("authz", "MEDIUM", "Mass assignment candidate", r"""(\\.(create|update|updateMany|upsert)\\(\\s*\\{?\\s*(data:\\s*)?(req\\.body|request\\.json\\(\\)|body)\\s*\\}?\\s*\\)|\\*\\*request\\.(POST|data|json))"""),
    ("jwt", "HIGH", "JWT decode without verification / none alg", r"""(jwt\\.decode\\(|algorithms["']?\\s*[:=]\\s*\\[\\s*["']none|verify_signature["']?\\s*:\\s*False|ignoreExpiration:\\s*true)"""),
    ("cookies", "LOW", "Cookie flags to verify", r"""(httpOnly:\\s*false|secure:\\s*false|sameSite:\\s*["']none["'])"""),
]
COMPILED = [(cat, sev, desc, re.compile(rx)) for cat, sev, desc, rx in RULES]
SEV = {"CRITICAL": 0, "HIGH": 1, "MEDIUM": 2, "LOW": 3}


def scan(root):
    hits = []
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for fn in filenames:
            ext = os.path.splitext(fn)[1] or fn
            if ext not in EXTS and not fn.startswith(".env"):
                continue
            path = os.path.join(dirpath, fn)
            try:
                with open(path, encoding="utf-8", errors="ignore") as fh:
                    lines = fh.readlines()
            except OSError:
                continue
            is_test = bool(re.search(r"(test|spec|fixture|mock)", path, re.I))
            for i, line in enumerate(lines, 1):
                if len(line) > 2000:
                    continue
                for cat, sev, desc, rx in COMPILED:
                    if rx.search(line):
                        hits.append({"severity": "LOW" if is_test else sev, "category": cat, "rule": desc,
                                     "file": path, "line": i, "code": line.strip()[:200]})
    return sorted(hits, key=lambda h: (SEV[h["severity"]], h["file"], h["line"]))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("root")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--max", type=int, default=300)
    a = ap.parse_args()
    if not os.path.isdir(a.root):
        print(f"not a directory: {a.root}", file=sys.stderr)
        sys.exit(2)
    hits = scan(a.root)
    if a.json:
        print(json.dumps(hits[: a.max], indent=2))
        return
    for h in hits[: a.max]:
        print(f"{h['severity']:<8} {h['category']:<15} {h['file']}:{h['line']}  {h['rule']}\\n         {h['code']}")
    counts = {s: sum(h["severity"] == s for h in hits) for s in SEV}
    print(f"\\n{len(hits)} leads: " + ", ".join(f"{k} {v}" for k, v in counts.items()))
    if len(hits) > a.max:
        print(f"(showing first {a.max}; use --max to see more)")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "incident-postmortem-writer",
    title: "Blameless Incident Postmortem Writer",
    category: "backend-devops",
    tagline: "Turn chaotic incident notes into a blameless postmortem with a precise timeline, real root causes and actions that stick.",
    description: "Writes blameless incident postmortems from Slack threads, alerts, logs and notes: reconstructs a UTC timeline, quantifies customer impact, separates trigger, root causes and contributing factors with 5 Whys or causal analysis, evaluates detection and response, and produces owned, prioritized action items. Also drafts customer-facing incident summaries. Use when the user asks for a postmortem, incident report, RCA, post-incident review, or status page write-up after an outage.",
    tools: ["Slack","PagerDuty","Statuspage","Datadog","Jira","Google Docs","Python"],
    tags: ["incident response","postmortem","sre","rca","reliability","devops"],
    level: "intermediate",
    compatibility: ["claude-ai","claude-api","claude-code"],
    outcomes: [
      "Executive summary with impact numbers",
      "Minute-level UTC timeline with TTD/TTA/TTM/TTR computed by the bundled script",
      "Root cause and contributing factor analysis",
      "Prioritized action items with owners, due dates and type",
      "Customer-facing incident summary",
    ],
    examplePrompts: [
      "Here's the Slack export from last night's outage — write the postmortem",
      "Draft an RCA for the 47-minute checkout failure caused by a bad config deploy",
      "Write the public status page summary for this database incident",
    ],
    publishedAt: "2026-10-21",
    body: `# Blameless Incident Postmortem Writer

A postmortem exists to make the system safer, not to find who to blame. Reconstruct what happened precisely, explain why it made sense to the people involved at the time, and leave with a small number of actions that change the system.

## When to use
- After any incident meeting the team's postmortem criteria (customer-visible impact, data loss, on-call page, SLO budget burn, near miss worth learning from).
- When raw material exists (chat logs, alert history, deploy logs, graphs) and someone needs a coherent document.
- To produce a customer-facing summary or status page post.

## Inputs to gather
1. Incident channel export / chat log, alert and paging history, deploy and config change log.
2. Graphs or numbers: error rates, latency, affected requests/users/tenants, revenue or orders impact if known.
3. Severity definition used by the organization.
4. Who participated (roles, not needed for blame — needed for timeline clarity).
5. What has already been fixed or mitigated.

## Principles
- **Blameless:** describe actions and decisions in context ("The on-call engineer restarted the primary because the runbook listed restart as the first step"). Never "human error" as a root cause — ask why the system allowed or encouraged the error.
- **Facts over memory:** timestamps from logs and tools, in UTC, with sources.
- **Multiple causes:** complex systems fail from combinations of latent conditions plus a trigger. Expect several contributing factors.
- **Actionable, few, owned:** 3–7 action items that will actually be done beat 25 wishes.

## Workflow
1. **Build the timeline.** Put raw events in a CSV (\`time,event,source,milestone\`) and run \`python scripts/timeline_metrics.py timeline.csv --md timeline.md\`. It normalizes every timestamp to UTC (rejecting times without an offset rather than guessing), sorts events, computes TTD/TTA/TTM/TTR from the \`impact_start\`, \`detected\`, \`acknowledged\`, \`mitigated\` and \`resolved\` milestones, and flags events without a source, milestones out of order and silent gaps over 30 minutes during impact. Extract every event with UTC timestamp: change that triggered it, first symptom, first alert, acknowledgment, key hypotheses (including wrong ones and why they were reasonable), escalations, mitigations attempted, mitigation that worked, full recovery, all-clear. Mark the key milestones and compute durations:
   - Time to detect (TTD): first impact → first alert or human detection.
   - Time to acknowledge: alert → human response.
   - Time to mitigate (TTM): first impact → customer impact stopped.
   - Time to resolve: → root issue fixed / systems normal.
2. **Quantify impact.** Duration, % of requests failing, users/tenants affected, failed transactions, data loss (yes/no and scope), SLO budget consumed, support tickets. If unknown, state how to obtain the number — don't invent it.
3. **Analyze causes.**
   - *Trigger:* the immediate event (deploy, config change, traffic spike, dependency failure, certificate expiry).
   - *Root causes / contributing factors:* use 5 Whys on several branches or a causal tree: why could the change cause this? why wasn't it caught in testing/review/canary? why did detection take N minutes? why was mitigation slow (no rollback button, unclear runbook, missing access)?
   - *What went well:* things that limited impact — they deserve reinforcement.
   - *Where we got lucky:* conditions that could have made it worse.
4. **Action items.** Each: description, type (prevent / detect / mitigate / process), priority (P0 within a week, P1 within a sprint/month, P2 backlog), owner (a person or team), due date, tracking ticket. Prefer actions that change the system (automated guardrails, tests, alerts, safer defaults) over "be more careful" or "add a checklist item".
5. **Review draft.** Check blameless language, verify every timestamp has a source, ensure each contributing factor has at least one action or an explicit decision to accept the risk.
6. **Customer-facing version** (if requested): plain language, what happened, impact window with timezone, what was affected, what was not (e.g. "no data was lost"), what we're doing to prevent recurrence, apology without excessive technical detail or blame of vendors. Have legal/comms review where contractual SLAs or regulated data are involved.

## Output format
Use \`templates/postmortem.md\`:
\`\`\`
# Postmortem: [title] — [date]
Status | Severity | Authors | Reviewers
## Summary (3–5 sentences: what, impact, cause, fix)
## Impact (numbers)
## Timeline (UTC table: time | event | source)
## Detection, response and recovery analysis (TTD, TTM, what helped/hurt)
## Root causes & contributing factors
## What went well / where we got lucky
## Action items (table)
## Lessons learned
## Appendix: graphs, queries, links
\`\`\`

## Quality checklist
- Summary understandable by a non-engineer executive in 30 seconds.
- All times UTC, sourced; durations computed correctly.
- No individual blamed; no "human error" root cause.
- Every action item has owner, due date, priority and ticket.
- At least one action addresses detection, not only prevention.
- Numbers either sourced or explicitly marked unknown with a plan to measure.

## Pitfalls to avoid
- Stopping at the first "why" ("bad deploy").
- Action items that are too big to ever finish ("rewrite the billing system") — split into concrete first steps.
- Writing the postmortem weeks later from memory; draft within a few business days.
- Hiding embarrassing details — they're usually the most instructive.
- Mixing the internal postmortem with the public statement.

## Example
Input: Slack export of #inc-4411, PagerDuty log, deploy log. Timeline CSV built from them; \`timeline_metrics.py\` output (excerpt):
\`\`\`
| Metric | Duration |
| TTD (impact → detected) | 17m |
| TTA (detected → acknowledged) | 5m |
| TTM (impact → mitigated) | 1h 05m |
- gap of 38m between 14:31 and 15:09 UTC during impact — what happened?
\`\`\`
Start of the postmortem:
> **Summary:** On 3 Nov 2026 from 14:04 to 15:09 UTC, checkout requests were slow or failing after deploy v2.31 reduced the database connection pool from 50 to 5 through a config typo. Customers could not complete orders for 65 minutes. Rolling back restored service. No data was lost.
>
> **Contributing factors:** (1) pool size is free text in config with no validation or bounds; (2) canary traffic was too low to saturate a pool of 5; (3) responders spent 38 minutes on a database-overload hypothesis because the dashboard shows DB CPU but not pool wait time.
>
> | Action | Type | Priority | Owner | Due |
> |---|---|---|---|---|
> | Schema-validate pool config (min 10) in CI | Prevent | P0 | Platform team | 2026-11-10 |
> | Add pool wait-time panel + alert on checkout dashboard | Detect | P1 | Checkout team | 2026-11-24 |
`,
    files: [
      {
        path: "scripts/timeline_metrics.py",
        content: `#!/usr/bin/env python3
"""Turn a raw incident timeline into a sorted UTC table plus TTD / TTA / TTM / TTR. Standard library only.

Usage:
    python timeline_metrics.py timeline.csv [--md timeline.md]

CSV columns: time,event,source[,milestone]
  time       ISO 8601 with offset or Z (e.g. 2026-11-03T14:07:00Z or 2026-11-03 15:07:00+01:00).
             Times without an offset are rejected — guessing time zones corrupts the timeline.
  milestone  optional, one of: impact_start, detected, acknowledged, mitigated, resolved, trigger
             (the first row carrying each milestone is used).

Durations reported:
  TTD  impact_start -> detected       (time to detect)
  TTA  detected     -> acknowledged   (time to acknowledge)
  TTM  impact_start -> mitigated      (time to mitigate = customer impact duration)
  TTR  impact_start -> resolved       (time to resolve)
Also flags rows without a source, milestones out of order, and gaps over 30 minutes during the
impact window (often a missing chunk of the story).
"""
import argparse
import csv
import datetime as dt
import sys

ORDER = ["trigger", "impact_start", "detected", "acknowledged", "mitigated", "resolved"]


def parse(ts: str) -> dt.datetime:
    t = dt.datetime.fromisoformat(ts.strip().replace("Z", "+00:00"))
    if t.tzinfo is None:
        raise ValueError(f"timestamp without UTC offset: {ts!r}")
    return t.astimezone(dt.timezone.utc)


def fmt(delta) -> str:
    if delta is None:
        return "unknown"
    mins = int(delta.total_seconds() // 60)
    return f"{mins // 60}h {mins % 60:02d}m" if mins >= 60 else f"{mins}m"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--md", help="Write the Markdown timeline + metrics to this file")
    a = ap.parse_args()
    rows, problems = [], []
    with open(a.csv, newline="", encoding="utf-8") as fh:
        for i, r in enumerate(csv.DictReader(fh), 2):
            try:
                t = parse(r["time"])
            except (ValueError, KeyError) as e:
                problems.append(f"line {i}: {e}")
                continue
            ms = (r.get("milestone") or "").strip().lower()
            if ms and ms not in ORDER:
                problems.append(f"line {i}: unknown milestone {ms!r}")
                ms = ""
            if not (r.get("source") or "").strip():
                problems.append(f"line {i}: no source for '{r.get('event', '')[:50]}' — cite a log, alert or message link")
            rows.append({"t": t, "event": (r.get("event") or "").strip(), "source": (r.get("source") or "").strip(), "ms": ms})
    if not rows:
        print("No valid rows.", file=sys.stderr)
        return 1
    rows.sort(key=lambda r: r["t"])
    first = {}
    for r in rows:
        if r["ms"] and r["ms"] not in first:
            first[r["ms"]] = r["t"]
    present = [m for m in ORDER if m in first]
    for x, y in zip(present, present[1:]):
        if first[y] < first[x]:
            problems.append(f"milestone order: {y} ({first[y]:%H:%M}) is before {x} ({first[x]:%H:%M})")

    def d(x, y):
        return first[y] - first[x] if x in first and y in first else None

    metrics = [("TTD (impact → detected)", d("impact_start", "detected")),
               ("TTA (detected → acknowledged)", d("detected", "acknowledged")),
               ("TTM (impact → mitigated)", d("impact_start", "mitigated")),
               ("TTR (impact → resolved)", d("impact_start", "resolved"))]
    start, end = first.get("impact_start"), first.get("mitigated") or first.get("resolved")
    if start and end:
        window = [r for r in rows if start <= r["t"] <= end]
        for x, y in zip(window, window[1:]):
            if (y["t"] - x["t"]).total_seconds() > 1800:
                problems.append(f"gap of {fmt(y['t'] - x['t'])} between {x['t']:%H:%M} and {y['t']:%H:%M} UTC during impact — what happened?")

    out = ["| Time (UTC) | Event | Source | Milestone |", "|---|---|---|---|"]
    for r in rows:
        out.append(f"| {r['t']:%Y-%m-%d %H:%M} | {r['event']} | {r['source'] or 'MISSING'} | {r['ms']} |")
    out += ["", "| Metric | Duration |", "|---|---|"] + [f"| {k} | {fmt(v)} |" for k, v in metrics]
    if problems:
        out += ["", "**Checks to resolve before review:**"] + [f"- {p}" for p in problems]
    text = "\\n".join(out)
    print(text)
    if a.md:
        with open(a.md, "w", encoding="utf-8") as fh:
            fh.write(text + "\\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
`,
      },
      {
        path: "templates/postmortem.md",
        content: `# Postmortem: [Short descriptive title] — [YYYY-MM-DD]

| Field | Value |
|---|---|
| Status | Draft / In review / Final |
| Severity | SEV1 / SEV2 / SEV3 |
| Incident window (UTC) | start – end (duration) |
| Authors | |
| Reviewers | |
| Related tickets | |

## Summary
_3–5 sentences: what happened, who was affected and how much, the trigger and main causes, how it was resolved._

## Impact
| Metric | Value | Source |
|---|---|---|
| Customer-visible duration | | |
| Error rate peak | | |
| Users / tenants affected | | |
| Failed transactions / orders | | |
| Data loss | None / scope | |
| SLO error budget consumed | | |
| Support tickets | | |

## Timeline (UTC)
| Time | Event | Source |
|---|---|---|
| | Trigger: | deploy log |
| | First customer impact | metrics |
| | First alert fired | PagerDuty |
| | Acknowledged | PagerDuty |
| | Hypothesis: ... (ruled out because ...) | Slack |
| | Mitigation applied | |
| | Impact ended | metrics |
| | Resolved / all-clear | |

**Durations:** TTD __ min · TTA __ min · TTM __ min · TTR __ min

## Detection, response and recovery
- What helped:
- What slowed us down:

## Root causes and contributing factors
1. **Trigger:**
2. **Contributing factor:** — why it existed
3. **Contributing factor:**

## What went well
-

## Where we got lucky
-

## Action items
| # | Action | Type (prevent/detect/mitigate/process) | Priority | Owner | Due | Ticket |
|---|---|---|---|---|---|---|
| 1 | | | P0 | | | |

## Lessons learned
-

## Appendix
- Graphs, queries, dashboards, related incidents

---

# Customer-facing summary (draft)
**What happened:** On [date], between [time] and [time] [timezone], some customers experienced ...
**Impact:** ...
**What was not affected:** ...
**Root cause (plain language):** ...
**What we are doing:** ...
We apologize for the disruption. [Contact/support line]
`,
      },
    ],
  },
  {
    slug: "cloud-cost-reduction-analyst",
    title: "Cloud Cost Reduction Analyst",
    category: "backend-devops",
    tagline: "Find the waste in your AWS, GCP or Azure bill and ship a ranked savings plan — without hurting reliability.",
    description: "Analyzes cloud spend exports (AWS Cost and Usage Report or Cost Explorer CSV, GCP billing export, Azure cost exports) with a bundled pandas script to find top cost drivers, month-over-month spikes and untagged spend, then applies a FinOps playbook: rightsizing, idle resources, storage tiering, data transfer, commitments (Savings Plans, reserved and committed use discounts), spot capacity and architecture changes, delivering a ranked savings plan. Use when the user wants to cut cloud costs, review a cloud bill, or set up FinOps practices.",
    tools: ["AWS Cost Explorer","AWS Compute Optimizer","GCP Billing","Azure Cost Management","pandas","Python"],
    tags: ["finops","cloud cost","aws","gcp","azure","cost optimization"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Spend breakdown by service, account and tag with month-over-month deltas",
      "Anomaly and untagged-spend report",
      "Ranked savings opportunities with estimated monthly impact ranges and risk",
      "Commitment purchase recommendation framework",
      "Tagging policy and budget alert setup",
    ],
    examplePrompts: [
      "Here's our AWS Cost Explorer export — where can we save 30%?",
      "Our GCP bill jumped 40% this month, find out why",
      "Set up a FinOps process for a 10-person startup on AWS",
    ],
    publishedAt: "2026-11-10",
    body: `# Cloud Cost Reduction Analyst

Cut cloud spend with data, in the order that maximizes savings per hour of engineering effort, and never at the expense of availability targets. Start with visibility (where does money go?), remove waste, rightsize, then commit.

## When to use
- Cloud bill is growing faster than usage or revenue, or spiked unexpectedly.
- Preparing a cost review, budget or FinOps practice.
- Choosing between Savings Plans/Reserved Instances/committed use discounts and on-demand.

## Inputs to gather
1. Billing export: AWS Cost Explorer CSV or Cost and Usage Report (CUR 2.0/Data Exports), GCP BigQuery billing export (as CSV), or Azure cost export — ideally 3+ months, daily granularity, with service, account/project, region, usage type and tags.
2. Architecture overview: main workloads, environments (prod/staging/dev), traffic patterns (steady, spiky, business hours).
3. Reliability requirements (SLOs) and constraints (compliance, data residency).
4. Existing commitments and their expiry dates.
5. Who owns which accounts/projects/tags.

All savings figures are estimates; validate with the provider's pricing calculator and recommendation tools before acting. Commitment purchases are financial decisions — have the finance owner approve.

## Workflow
1. **Profile the bill.** Run \`python scripts/cost_breakdown.py export.csv\` (auto-detects common column names; or pass \`--date-col --cost-col --service-col --account-col --tag-col\`). It outputs: total by month with per-day run-rates, top services and accounts with cumulative share (your Pareto), service deltas normalized to 30 days (so a partial month is not mistaken for savings), daily anomalies (z-score vs trailing 14 days) with the service that drove each spike, and untagged share (tag column auto-detected from \`resource_tags_*\`, \`tag_*\`, \`labels.*\`). Ask for the export format if columns can't be detected.
2. **Pareto.** Typically a handful of services make up most of the bill. Focus on the top 5 lines; ignore anything under ~1% of spend until later.
3. **Waste (fast, low risk):**
   - Idle/unattached: unattached volumes (EBS), old snapshots, unused Elastic IPs/static IPs, idle load balancers, stopped instances with attached storage, orphaned NAT gateways.
   - Non-prod running 24/7: schedule dev/staging off nights and weekends (a business-hours-only schedule cuts those hours by roughly two thirds).
   - Over-retention: logs (CloudWatch/Cloud Logging) without retention policies, unlimited object versioning, debug logging in prod.
4. **Rightsizing (medium effort):** use AWS Compute Optimizer / GCP Recommender / Azure Advisor plus observed p95 CPU and memory. Candidates: average CPU well under ~20% and memory under ~40% over 2+ weeks. Move to newer generations (e.g. Graviton/ARM on AWS, often cheaper per performance — test compatibility). Kubernetes: compare requests to actual usage; overprovisioned requests waste node capacity (Kubecost/OpenCost help).
5. **Storage tiering:** S3 Intelligent-Tiering or lifecycle rules to infrequent access/archive; GCS Autoclass; delete incomplete multipart uploads; gp2 → gp3 volumes on AWS (usually cheaper with configurable IOPS).
6. **Data transfer:** often hidden in "EC2-Other" or networking lines. Check NAT gateway processing (use VPC endpoints/Private Service Connect for S3/storage and other provider services), cross-AZ chatter, egress to the internet (CDN caching), cross-region replication necessity.
7. **Managed services & architecture:** database instance sizing and storage, read replicas actually used, serverless vs always-on for spiky workloads, caching to cut expensive downstream calls, queue batch sizes. These are bigger efforts — estimate payback period.
8. **Commitments (after waste and rightsizing):** cover the steady baseline (the minimum hourly usage over recent months), not peaks. Prefer flexible instruments (Compute Savings Plans, flexible CUDs) unless usage is very stable. Start at a conservative coverage level (for example 60–80% of baseline), review quarterly, stagger terms. Spot/preemptible for fault-tolerant batch, CI runners and stateless workers with interruption handling.
9. **Governance:** mandatory tags (\`team\`, \`service\`, \`env\`, \`cost-center\`) enforced via policy (AWS Tag Policies/SCPs, GCP org policy labels, Azure Policy); budgets with alerts at 80/100/120% per team; cost anomaly detection enabled; monthly cost review with owners; unit economics (cost per customer, per 1k requests).
10. **Plan.** Rank opportunities by estimated monthly savings (range), effort (S/M/L), risk (low/med/high), owner. Quick wins first, then rightsizing, then commitments and architecture.

## Output format
\`\`\`
## Bill profile (monthly totals, top services/accounts, MoM changes, untagged %)
## Anomalies & likely causes
## Savings opportunities (ranked table: Opportunity | Evidence | Est. monthly savings range | Effort | Risk | Owner)
## Commitment strategy
## Governance setup (tags, budgets, alerts, review cadence)
## 30/60/90-day plan
\`\`\`

## Quality checklist
- Every opportunity references evidence from the data or a provider recommendation.
- Savings shown as ranges with assumptions; no guaranteed figures.
- Reliability risk assessed for each change (no single-AZ prod to save money without explicit sign-off).
- Commitments sized on post-optimization baseline.
- Ownership and tagging addressed so savings persist.

## Pitfalls to avoid
- Buying commitments before removing waste (you lock in the waste).
- Rightsizing on average CPU alone without memory and peak data.
- Deleting snapshots/backups needed for compliance or recovery.
- Chasing tiny line items while the top three services are untouched.
- Optimizing once and never reviewing — costs drift back within months.

## Example
Input: 100 days of AWS daily cost by service and account (CSV). Script output (excerpt):
\`\`\`
| Day | Cost | Trailing mean | z | Top driver (excess vs trailing mean) |
| 2026-10-10 | 333.05 | 220.53 | 18.3 | AWS NAT Gateway (+113.65) |
Untagged spend: 14,907.67 (67.4% of total)
\`\`\`
Start of output:
> | Opportunity | Evidence | Est. monthly savings | Effort | Risk | Owner |
> |---|---|---|---|---|---|
> | Gateway VPC endpoint for S3 so S3 traffic stops flowing through NAT | NAT is 11.8% of spend; 10 Oct spike driven by NAT data processing | depends on the S3 share of NAT bytes — measure with VPC Flow Logs before estimating | S | Low | Platform |
> | Schedule dev instances off nights and weekends | \`dev\` account is 54% of spend and runs 24/7 | roughly two thirds of dev compute hours, if nothing must run overnight | S | Low | Each team |
> | Tag policy for \`team\` + monthly report | 67% untagged — savings cannot be attributed | none directly; makes the rest stick | M | Low | FinOps owner |
>
> Commitments wait until after these two changes, sized on the new baseline.
`,
    files: [
      {
        path: "scripts/cost_breakdown.py",
        content: `#!/usr/bin/env python3
"""Cloud cost breakdown and anomaly report from a billing CSV export.

Works with AWS Cost Explorer / CUR exports, GCP billing exports and Azure cost exports
saved as CSV. Column names are auto-detected; override them if needed.

Usage:
    python cost_breakdown.py export.csv
    python cost_breakdown.py export.csv --date-col usage_date --cost-col cost --service-col service \\
        --account-col project --tag-col "labels.team" --top 15 --out report.md
Requires: pip install pandas
"""
import argparse
import sys

import pandas as pd

CANDIDATES = {
    "date": ["line_item_usage_start_date", "lineItem/UsageStartDate", "usage_start_time", "UsageDate",
             "Date", "date", "usage_date", "Usage start date", "TimePeriod.Start", "BillingPeriodStartDate"],
    "cost": ["line_item_unblended_cost", "lineItem/UnblendedCost", "UnblendedCost", "cost", "Cost",
             "CostInBillingCurrency", "PreTaxCost", "Cost ($)", "BlendedCost", "Amount"],
    "service": ["line_item_product_code", "product/ProductName", "lineItem/ProductCode", "product_product_name",
                "service.description", "Service", "service", "ServiceName", "MeterCategory", "ConsumedService"],
    "account": ["line_item_usage_account_id", "lineItem/UsageAccountId", "project.id", "project.name",
                "LinkedAccount", "Linked account", "linked_account", "usage_account_id", "account_id", "account_name",
                "SubscriptionName", "SubscriptionId", "subscription", "project", "account", "ResourceGroup"],
}
TAG_PREFIXES = ("resource_tags_user_", "resource_tags_", "tag_", "tags.", "tags/", "labels.", "user:", "tag:")


def detect_tag(df):
    """Best-effort ownership tag column: prefer team/owner/cost-center style tags."""
    tagged = [c for c in df.columns if c.lower().startswith(TAG_PREFIXES)]
    for hint in ("team", "owner", "cost_center", "costcenter", "cost-center", "service", "env"):
        for c in tagged:
            if hint in c.lower():
                return c
    return tagged[0] if tagged else None


def detect(df, key, override):
    if override:
        if override not in df.columns:
            sys.exit(f"Column '{override}' not found. Available: {list(df.columns)[:40]}")
        return override
    lower = {c.lower(): c for c in df.columns}
    for cand in CANDIDATES[key]:
        if cand in df.columns:
            return cand
        if cand.lower() in lower:
            return lower[cand.lower()]
    return None


def money(x):
    return f"{x:,.2f}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("csv")
    ap.add_argument("--date-col")
    ap.add_argument("--cost-col")
    ap.add_argument("--service-col")
    ap.add_argument("--account-col")
    ap.add_argument("--tag-col", help="Column holding the ownership tag (e.g. resource_tags_user_team)")
    ap.add_argument("--top", type=int, default=10)
    ap.add_argument("--z", type=float, default=3.0, help="Z-score threshold for daily anomalies")
    ap.add_argument("--out", help="Write the report as Markdown to this file")
    a = ap.parse_args()

    df = pd.read_csv(a.csv, low_memory=False)
    date_c = detect(df, "date", a.date_col)
    cost_c = detect(df, "cost", a.cost_col)
    svc_c = detect(df, "service", a.service_col)
    acct_c = detect(df, "account", a.account_col)
    tag_c = a.tag_col or detect_tag(df)
    if not date_c or not cost_c:
        sys.exit(f"Could not detect date/cost columns. Pass --date-col and --cost-col. Columns: {list(df.columns)[:40]}")

    df[cost_c] = pd.to_numeric(df[cost_c].astype(str).str.replace(r"[^0-9.\\-eE]", "", regex=True), errors="coerce").fillna(0.0)
    df[date_c] = pd.to_datetime(df[date_c], errors="coerce", utc=True)
    df = df.dropna(subset=[date_c])
    df["day"] = df[date_c].dt.tz_convert(None).dt.normalize()
    df["month"] = df["day"].dt.to_period("M").astype(str)

    out = []
    p = out.append
    total = df[cost_c].sum()
    p(f"# Cloud cost report\\n\\nSource: \`{a.csv}\` | Rows: {len(df):,} | Period: {df['day'].min().date()} to {df['day'].max().date()} | Total: {money(total)}\\n")
    p(f"Detected columns: date=\`{date_c}\`, cost=\`{cost_c}\`, service=\`{svc_c}\`, account=\`{acct_c}\`, tag=\`{tag_c}\`\\n")

    monthly = df.groupby("month")[cost_c].sum()
    days_per_month = df.groupby("month")["day"].nunique()
    p("## Monthly totals\\n\\n| Month | Cost | Days with data | Avg per day | MoM change (per day) |\\n|---|---|---|---|---|")
    prev = None
    for m, v in monthly.items():
        per_day = v / max(1, days_per_month[m])
        chg = "" if prev in (None, 0) else f"{(per_day - prev) / prev * 100:+.1f}%"
        p(f"| {m} | {money(v)} | {days_per_month[m]} | {money(per_day)} | {chg} |")
        prev = per_day
    p("")

    def top_table(col, title):
        if not col:
            return
        g = df.groupby(col)[cost_c].sum().sort_values(ascending=False)
        p(f"## {title}\\n\\n| {col} | Cost | Share | Cumulative |\\n|---|---|---|---|")
        cum = 0.0
        for k, v in g.head(a.top).items():
            cum += v
            p(f"| {k} | {money(v)} | {v / total * 100:.1f}% | {cum / total * 100:.1f}% |")
        p("")

    top_table(svc_c, "Top services")
    top_table(acct_c, "Top accounts / projects")

    if svc_c and monthly.size >= 2:
        last, before = monthly.index[-1], monthly.index[-2]
        pv = df.pivot_table(index=svc_c, columns="month", values=cost_c, aggfunc="sum", fill_value=0.0)
        # Compare per-day run-rates so a partial current month does not look like a drop.
        rate_last = pv[last] / max(1, days_per_month[last])
        rate_before = pv[before] / max(1, days_per_month[before])
        delta = ((rate_last - rate_before) * 30).sort_values(ascending=False)
        p(f"## Biggest service changes {before} → {last} (normalized to 30 days)\\n\\n"
          f"| Service | {before} per day | {last} per day | Delta per 30 days |\\n|---|---|---|---|")
        keys = list(dict.fromkeys(list(delta.head(a.top // 2 + 1).index) + list(delta.tail(3).index)))
        for k in keys:
            p(f"| {k} | {money(rate_before[k])} | {money(rate_last[k])} | {money(delta[k])} |")
        if days_per_month[last] < 25:
            p(f"\\n_{last} has only {days_per_month[last]} days of data; treat these deltas as early signals._\\n")
        else:
            p("")

    daily = df.groupby("day")[cost_c].sum()
    if len(daily) >= 14:
        roll_mean = daily.rolling(14, min_periods=7).mean().shift(1)
        roll_std = daily.rolling(14, min_periods=7).std().shift(1)
        z = (daily - roll_mean) / roll_std
        anomalies = daily[(z > a.z) & roll_std.gt(0)]
        p(f"## Daily anomalies (z > {a.z} vs trailing 14 days)\\n")
        if anomalies.empty:
            p("None detected.\\n")
        else:
            drivers = {}
            if svc_c:
                sd = df.pivot_table(index="day", columns=svc_c, values=cost_c, aggfunc="sum", fill_value=0.0)
                excess = sd - sd.rolling(14, min_periods=7).mean().shift(1)
                for d in anomalies.index:
                    row = excess.loc[d].dropna()
                    if not row.empty:
                        drivers[d] = f"{row.idxmax()} (+{money(row.max())})"
            p("| Day | Cost | Trailing mean | z | Top driver (excess vs trailing mean) |\\n|---|---|---|---|---|")
            for d, v in anomalies.items():
                p(f"| {d.date()} | {money(v)} | {money(roll_mean[d])} | {z[d]:.1f} | {drivers.get(d, 'n/a')} |")
            p("")
        last7 = daily.tail(7).mean()
        p(f"Current daily run-rate (last 7 days): {money(last7)} → ~{money(last7 * 30)} per 30 days\\n")

    if tag_c:
        if tag_c not in df.columns:
            p(f"Tag column \`{tag_c}\` not found.\\n")
        else:
            tagged = df[tag_c].notna() & (df[tag_c].astype(str).str.strip() != "")
            untagged = df.loc[~tagged, cost_c].sum()
            p(f"## Tag coverage\\n\\nUntagged spend: {money(untagged)} ({untagged / total * 100:.1f}% of total)\\n")
            top_table(tag_c, f"Spend by {tag_c}")
    else:
        p("## Tag coverage\\n\\nNo tag/label column detected — pass --tag-col, or treat 100% of spend as unallocated.\\n")

    report = "\\n".join(out)
    print(report)
    if a.out:
        with open(a.out, "w", encoding="utf-8") as fh:
            fh.write(report)
        print(f"\\nWrote {a.out}", file=sys.stderr)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "api-rate-limiting-caching",
    title: "API Rate Limiting & Caching Engineer",
    category: "backend-devops",
    tagline: "Protect and accelerate your API: fair rate limits, HTTP caching, Redis cache patterns and stampede protection.",
    description: "Designs and implements API rate limiting and caching: choosing algorithms (token bucket, sliding window, GCRA), limit keys and tiers, standard 429 responses and headers, an atomic Redis token-bucket implementation, plus layered caching with HTTP Cache-Control and ETags, CDN rules, Redis cache-aside with TTL jitter, stampede protection and invalidation strategy. Use when the user needs rate limiting, throttling, API abuse protection, response caching, Redis caching, or wants to reduce database load and latency.",
    tools: ["Redis","Cloudflare","Nginx","Node.js","ioredis","Varnish"],
    tags: ["rate limiting","caching","redis","api","performance","cdn"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Rate limit policy table (keys, tiers, limits, burst, scope)",
      "Atomic Redis token-bucket limiter with 429 handling",
      "Caching layer map (browser, CDN, app, database) per endpoint",
      "Cache-aside implementation with jitter and stampede protection",
      "Invalidation and observability plan (hit ratio, 429 rate)",
    ],
    examplePrompts: [
      "Add per-user and per-IP rate limiting to our Node API using Redis",
      "Our product endpoint hits the database 2,000 times a second — design a caching strategy",
      "What Cache-Control headers should our public API and Next.js pages send?",
    ],
    publishedAt: "2026-12-08",
    body: `# API Rate Limiting & Caching Engineer

Rate limiting protects availability and fairness; caching protects latency and cost. Design both from the same traffic analysis: who calls what, how often, and how fresh the answer must be.

## When to use
- Abuse, scraping, credential stuffing, or one tenant starving others.
- Database or upstream overload from repeated reads.
- Slow endpoints that return the same data to many callers.
- Defining public API limits and plans.

## Inputs to gather
1. Endpoint list with traffic (requests/s p50/peak), latency, cost per call (DB queries, third-party fees).
2. Caller identity options: API key, user ID, tenant, IP, session.
3. Plans/tiers and contractual limits.
4. Infrastructure: CDN (Cloudflare, Fastly, CloudFront), gateway (Nginx, Envoy, Kong, API Gateway), Redis availability, number of app instances.
5. Data freshness requirements per endpoint and how data changes (writes, events, webhooks).

## Rate limiting

**Algorithms**
- *Token bucket:* capacity B (burst) refilled at rate R/s. Allows short bursts, smooth average. Default choice for APIs.
- *Sliding window (log or counter approximation):* precise "N per window"; log variant costs memory per request.
- *Fixed window:* simplest; allows up to 2× bursts at window edges — acceptable for coarse limits (daily quotas).
- *GCRA:* token-bucket equivalent with a single timestamp per key; very memory-efficient.

**Policy design**
- Layer limits: edge/IP limits at CDN/WAF for floods; authenticated per-key/per-user limits in the app/gateway; per-tenant aggregate limits; expensive-endpoint specific limits (search, exports, AI calls); strict limits on auth endpoints (login, OTP, password reset) keyed on account *and* IP.
- Key on the most specific trusted identity. IP alone punishes NAT'd offices and mobile carriers; behind proxies read the client IP only from trusted proxy headers.
- Express limits as sustained rate + burst (e.g. 10 req/s, burst 30) and quotas (e.g. 100k/day) separately.
- Respond \`429 Too Many Requests\` with \`Retry-After\` (seconds) and rate-limit headers. The IETF draft \`RateLimit\`/\`RateLimit-Policy\` header fields are emerging; many APIs still use \`X-RateLimit-Limit/Remaining/Reset\`. Pick one convention and document it.
- Failure mode: if Redis is down, fail open for general endpoints (log + alert) and fail closed for auth/abuse-sensitive endpoints — decide explicitly.

**Implementation:** \`src/rate-limit.ts\` contains an atomic Redis token bucket (Lua script via ioredis \`defineCommand\`) shared across instances, with an Express-style middleware returning 429 and headers. Atomicity matters: a read-then-write in application code races under concurrency.

## Caching

**Layers (closest to user first)**
1. *Browser:* \`Cache-Control: private, max-age=...\` for user-specific; \`no-store\` for sensitive data.
2. *CDN/shared:* \`Cache-Control: public, s-maxage=60, stale-while-revalidate=300\` for public responses; \`Vary\` only on headers that truly change the response; cache keys exclude tracking query params.
3. *Conditional requests:* \`ETag\`/\`Last-Modified\` + \`If-None-Match\` → \`304 Not Modified\` saves bandwidth even when content must be revalidated.
4. *Application cache (Redis/in-memory):* cache-aside for expensive computations/queries; in-process LRU for tiny hot data with short TTLs.
5. *Database:* proper indexes and materialized views before caching broken queries.

**Patterns and rules**
- Cache-aside: read cache → miss → load from source → set with TTL. Add ±10–20% TTL jitter to avoid synchronized expiry.
- Stampede protection: single-flight per key (in-process promise map plus a short Redis lock \`SET key NX PX\`), or stale-while-revalidate (serve stale, refresh in background), or probabilistic early refresh.
- Negative caching for "not found" with a short TTL to absorb enumeration.
- Keys: namespaced and versioned (\`v3:product:{id}:{locale}\`); bump the version to invalidate a whole shape after deploys.
- Invalidation: on writes, delete keys (not update) after the DB commit; for event-driven systems, invalidate from change events (outbox/CDC). Use tag-based purge at the CDN where supported.
- Never cache personalized responses in shared caches; include tenant/user in the key for private app caches.
- Size and eviction: set \`maxmemory\` and an eviction policy (\`allkeys-lru\` or \`allkeys-lfu\` for pure caches); don't mix cache and durable data in the same Redis without care.

## Workflow
1. Inventory endpoints with traffic, cost and freshness; classify each as public-cacheable, private-cacheable, or uncacheable.
2. Define the rate-limit policy table and the caching layer per endpoint.
3. Implement limiter middleware and cache helpers; add response headers.
4. Load test (k6, Gatling, autocannon): verify limits trigger at the right threshold across multiple instances; measure hit ratio and p95 latency before/after.
5. Observe: metrics for 429 count by key/tier/endpoint, cache hit ratio by key prefix, Redis latency and memory, origin request rate. Alert on hit ratio collapse and on unusual 429 spikes for paying tenants.
6. Document limits publicly (for public APIs) with headers, retry guidance (exponential backoff with jitter), and how to request higher limits.

## Output format
\`\`\`
## Endpoint inventory (Endpoint | RPS | Cost | Freshness | Cache class)
## Rate-limit policy (Scope | Key | Rate | Burst | Quota | Failure mode)
## Caching map (Endpoint | Browser | CDN | App cache | TTL | Invalidation)
## Code (limiter, cache helpers, headers)
## Test plan & observability
\`\`\`

## Quality checklist
- Limits enforced atomically and shared across instances.
- 429 responses include \`Retry-After\` and documented headers.
- Auth endpoints rate-limited per account and per IP.
- No personalized data in shared caches; \`Vary\` and cache keys correct.
- TTL jitter and stampede protection on hot keys.
- Invalidation path defined for every cached entity.

## Pitfalls to avoid
- In-memory counters on multi-instance deployments (each instance has its own limit).
- Trusting \`X-Forwarded-For\` from untrusted sources.
- Caching errors or partial responses with long TTLs.
- \`Cache-Control: public\` on responses that set cookies or contain user data.
- Treating the cache as the source of truth.

## Example
Input: "Public REST API on 4 Node instances behind Cloudflare, Redis available. Scrapers hit \`/v1/products\` and someone is brute-forcing \`/v1/auth/login\`."

Start of output:
> | Scope | Key | Rate | Burst | Quota | Failure mode |
> |---|---|---|---|---|---|
> | Edge (Cloudflare rule) | client IP | 50 req/s | — | — | n/a |
> | Authenticated API | API key | 10 req/s | 30 | 100k/day (free), 1M/day (pro) | fail open + alert |
> | \`POST /v1/auth/login\` | account email **and** IP, separately | 5/min per account, 20/min per IP | 5 | — | fail closed |
> | \`GET /v1/search\` | API key | 2 req/s | 5 | — | fail open |
>
> | Endpoint | Browser | CDN | App cache | Invalidation |
> |---|---|---|---|---|
> | \`GET /v1/products/{id}\` | \`max-age=0\` + \`ETag\` | \`s-maxage=60, stale-while-revalidate=300\` | Redis \`v2:product:{id}:{locale}\`, TTL 300 s ±15% | delete key + CDN tag purge on product update (after commit) |
> | \`GET /v1/me\` | \`private, no-store\` | bypass | none | — |
>
> Verified the bundled token bucket against a local Redis: 15 concurrent requests on a bucket of 10 → exactly 10 allowed; after 1 s at 5 req/s → 5 more allowed.
`,
    files: [
      {
        path: "src/rate-limit.ts",
        content: `/**
 * Distributed token-bucket rate limiter + cache-aside helper on Redis (ioredis).
 * npm i ioredis
 *
 * Usage with Express-style handlers:
 *   const redis = new Redis(process.env.REDIS_URL!);
 *   const limiter = createRateLimiter(redis, { ratePerSec: 10, burst: 30, prefix: "rl:api" });
 *   app.use(limiter.middleware((req) => req.user?.id ?? \`ip:\${req.ip}\`));
 */
import Redis from "ioredis";

// KEYS[1] = bucket key; ARGV = rate per ms, capacity, now (ms), cost, ttl (ms)
// Returns { allowed (0/1), remaining tokens (floor), ms until 1 token available }
const TOKEN_BUCKET_LUA = \`
local key      = KEYS[1]
local rate     = tonumber(ARGV[1])
local capacity = tonumber(ARGV[2])
local now      = tonumber(ARGV[3])
local cost     = tonumber(ARGV[4])
local ttl      = tonumber(ARGV[5])

local data   = redis.call("HMGET", key, "tokens", "ts")
local tokens = tonumber(data[1])
local ts     = tonumber(data[2])
if tokens == nil then
  tokens = capacity
  ts = now
end

local elapsed = math.max(0, now - ts)
tokens = math.min(capacity, tokens + elapsed * rate)

local allowed = 0
local wait = 0
if tokens >= cost then
  tokens = tokens - cost
  allowed = 1
else
  wait = math.ceil((cost - tokens) / rate)
end

redis.call("HSET", key, "tokens", tokens, "ts", now)
redis.call("PEXPIRE", key, ttl)
return { allowed, math.floor(tokens), wait }
\`;

type Bucket = (key: string, rate: number, capacity: number, now: number, cost: number, ttl: number) => Promise<[number, number, number]>;

export interface RateLimitOptions {
  ratePerSec: number; // sustained rate
  burst: number; // bucket capacity
  prefix?: string;
  failOpen?: boolean; // allow requests if Redis is unavailable (default true)
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

interface MinimalReq { ip?: string }
interface MinimalRes {
  setHeader(name: string, value: string | number): unknown;
  status(code: number): MinimalRes;
  json(body: unknown): unknown;
}

export function createRateLimiter(redis: Redis, opts: RateLimitOptions) {
  const prefix = opts.prefix ?? "rl";
  const ratePerMs = opts.ratePerSec / 1000;
  const ttlMs = Math.ceil((opts.burst / opts.ratePerSec) * 1000) + 1000;
  redis.defineCommand("tokenBucket", { numberOfKeys: 1, lua: TOKEN_BUCKET_LUA });
  const bucket = (redis as unknown as { tokenBucket: Bucket }).tokenBucket.bind(redis);

  async function consume(id: string, cost = 1): Promise<RateLimitResult> {
    try {
      // Use Redis server time? Client time is fine if app hosts are NTP-synced.
      const [allowed, remaining, waitMs] = await bucket(\`\${prefix}:\${id}\`, ratePerMs, opts.burst, Date.now(), cost, ttlMs);
      return { allowed: allowed === 1, remaining, retryAfterSec: Math.max(1, Math.ceil(waitMs / 1000)) };
    } catch (err) {
      console.error("rate limiter unavailable", err);
      return { allowed: opts.failOpen ?? true, remaining: 0, retryAfterSec: 1 };
    }
  }

  function middleware<Req extends MinimalReq, Res extends MinimalRes>(keyFn: (req: Req) => string, cost = 1) {
    return async (req: Req, res: Res, next: () => void) => {
      const r = await consume(keyFn(req), cost);
      res.setHeader("X-RateLimit-Limit", opts.burst);
      res.setHeader("X-RateLimit-Remaining", Math.max(0, r.remaining));
      if (!r.allowed) {
        res.setHeader("Retry-After", r.retryAfterSec);
        res
          .status(429)
          .json({ type: "about:blank", title: "Too Many Requests", status: 429, detail: \`Retry in \${r.retryAfterSec}s\` });
        return;
      }
      next();
    };
  }

  return { consume, middleware };
}

/**
 * Cache-aside with TTL jitter and single-flight (per process) + short Redis lock (cross-process)
 * to prevent stampedes on hot keys.
 */
const inflight = new Map<string, Promise<unknown>>();

export async function cached<T>(
  redis: Redis,
  key: string,
  ttlSec: number,
  load: () => Promise<T>,
  { jitter = 0.15, lockMs = 5000 }: { jitter?: number; lockMs?: number } = {},
): Promise<T> {
  const hit = await redis.get(key);
  if (hit !== null) return JSON.parse(hit) as T;

  const existing = inflight.get(key);
  if (existing) return existing as Promise<T>;

  const p = (async () => {
    const lockKey = \`lock:\${key}\`;
    const gotLock = (await redis.set(lockKey, "1", "PX", lockMs, "NX")) === "OK";
    if (!gotLock) {
      // Another instance is loading: wait briefly for its result, then fall back to loading ourselves.
      for (let i = 0; i < 10; i++) {
        await new Promise((r) => setTimeout(r, 100));
        const v = await redis.get(key);
        if (v !== null) return JSON.parse(v) as T;
      }
    }
    try {
      const value = await load();
      const ttl = Math.max(1, Math.round(ttlSec * (1 + (Math.random() * 2 - 1) * jitter)));
      await redis.set(key, JSON.stringify(value), "EX", ttl);
      return value;
    } finally {
      if (gotLock) await redis.del(lockKey);
    }
  })();

  inflight.set(key, p);
  try {
    return await p;
  } finally {
    inflight.delete(key);
  }
}

/** Invalidate after the database transaction commits. */
export async function invalidate(redis: Redis, ...keys: string[]): Promise<void> {
  if (keys.length) await redis.del(...keys);
}
`,
      },
    ],
  },
];

export default skills;
