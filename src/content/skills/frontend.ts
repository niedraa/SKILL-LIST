import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "nextjs-app-router-architect",
    title: "Next.js App Router Architect",
    category: "frontend",
    tagline: "Design Next.js App Router apps right the first time: server/client boundaries, caching, data fetching and routing.",
    description: "Architects and reviews Next.js App Router projects: route and layout tree, Server vs Client Component boundaries, data fetching and caching strategy, Server Actions, streaming with Suspense, metadata and SEO, error and loading states, and a bundled script that audits 'use client' sprawl. Use when the user starts a Next.js app, migrates from Pages Router, asks where to fetch data, why a page is dynamic or slow, or wants an App Router code review.",
    tools: ["Next.js","React","Vercel","TypeScript","Node.js"],
    tags: ["nextjs","app router","react server components","caching","architecture","typescript"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Route tree with layouts, route groups and segment config",
      "Server/Client component boundary map",
      "Data fetching and caching plan per route",
      "Client-boundary audit report from bundled script",
      "Prioritized refactor list with code examples",
    ],
    examplePrompts: [
      "Plan the App Router structure for a SaaS with marketing pages, dashboard and admin",
      "Why is my Next.js page rendering dynamically on every request?",
      "Audit my app directory for unnecessary 'use client' components",
    ],
    publishedAt: "2026-01-08",
    featured: true,
    body: `# Next.js App Router Architect

Design App Router applications where the server does the heavy lifting, the client ships only what is interactive, and caching is a deliberate decision per route rather than an accident.

## When to use
- Starting a new Next.js project or a major section of one.
- Migrating from the Pages Router.
- Diagnosing "why is this page dynamic / slow / showing stale data / shipping huge JS".
- Reviewing an \`app/\` directory.

## Inputs to gather
1. Next.js and React versions (\`package.json\`). Behavior changed significantly across 13 → 14 → 15 → 16 (async request APIs, caching defaults, \`proxy.ts\` replacing \`middleware.ts\` in 16). Always check the installed version's docs before asserting defaults.
2. Hosting target (Vercel, self-hosted Node, Docker, static export).
3. Data sources (database via ORM, internal APIs, CMS, third-party APIs) and freshness needs per page.
4. Auth provider and which routes are protected.
5. Product surface: marketing, app/dashboard, admin, docs, API.

## Core principles
- **Server Components by default.** Add \`"use client"\` only to leaves that need state, effects, event handlers, browser APIs or client-only libraries. Pass Server Components as \`children\` into client wrappers instead of converting whole trees.
- **Fetch where the data is used**, on the server; deduplicate with React \`cache()\` for non-fetch data access (ORM calls).
- **Mutations via Server Actions** with validation (Zod) and authorization *inside* the action — actions are public HTTP endpoints.
- **Every async boundary gets a fallback:** \`loading.tsx\` or \`<Suspense>\` around slow parts so the shell streams immediately.
- **Request APIs are async** in Next.js 15+: \`await params\`, \`await searchParams\`, \`await cookies()\`, \`await headers()\`.

## Workflow
1. **Map the route tree.** Use route groups \`(marketing)\`, \`(app)\`, \`(admin)\` to give each surface its own root layout or shared layout without affecting URLs. Put auth gating in the group's layout or in \`proxy.ts\`/\`middleware.ts\` for redirects (but still authorize in data access — middleware alone is not authorization).
2. **Classify every route** in a table: static (build time), ISR (time or tag revalidation), dynamic (per request), or partial prerendering/cache components where the version supports it. Decision rules:
   - Content identical for all users, changes rarely → static + \`revalidateTag\`/\`revalidatePath\` on CMS webhook.
   - Personalized (reads cookies/headers/session) → dynamic, but cache the shared data underneath.
   - Mostly static with a personalized island → static shell + Suspense'd dynamic island.
3. **Draw component boundaries.** For each page list Server Components, Client Components and why each client component is client. Typical client leaves: forms with local state, dropdowns, modals, charts, editor widgets. Run \`node scripts/audit-client-boundaries.mjs app\` (also \`src/app\`/\`components\`) to list files with \`"use client"\`, their imports of heavy libraries, and client files that do not use any client-only feature.
4. **Data layer.** Create \`lib/data/*.ts\` with \`import "server-only"\` at top; every function checks authorization, returns DTOs (never full ORM rows with secrets), and is wrapped in \`cache()\` when called by several components in one request.
5. **Caching plan.** For each data function: cache key/tag, revalidation trigger, max staleness acceptable. Note the version-specific API (\`fetch\` options, \`unstable_cache\`, or \`"use cache"\` + \`cacheTag\`/\`cacheLife\` with cache components enabled). Invalidate in Server Actions after writes with \`revalidateTag\` or \`revalidatePath\`.
6. **Mutations.** Pattern:
\`\`\`tsx
"use server";
export async function updateProfile(_prev: State, formData: FormData): Promise<State> {
  const session = await auth();
  if (!session) return { error: "Unauthorized" };
  const parsed = ProfileSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };
  await db.user.update({ where: { id: session.userId }, data: parsed.data });
  revalidatePath("/settings");
  return { ok: true };
}
\`\`\`
   Use \`useActionState\` on the client for pending/errors and \`useOptimistic\` for instant feedback.
7. **States.** Each segment that fetches gets \`loading.tsx\` (skeleton matching the final layout to avoid CLS), \`error.tsx\` (client component with reset), and \`not-found.tsx\` where \`notFound()\` is called. Add \`global-error.tsx\` at the root.
8. **Metadata & SEO.** Static \`metadata\` export or \`generateMetadata\` for dynamic routes; \`sitemap.ts\`, \`robots.ts\`, \`opengraph-image.tsx\` per key route; canonical URLs.
9. **Performance guardrails.** \`next/image\` with explicit \`sizes\`, \`next/font\` (self-hosted, no layout shift), dynamic import for heavy client widgets, \`<Link prefetch>\` defaults, avoid barrel files that pull client code into server bundles.
10. **Review output** using the format below.

## Output format
\`\`\`
## Route tree (indented tree with layouts, groups, special files)
## Route rendering table: Route | Mode | Data | Cache/revalidate | Auth
## Component boundary map per page
## Data layer & caching plan
## Findings (severity: critical/high/medium/low, file, problem, fix with code)
## Next steps
\`\`\`
See \`references/rendering-decisions.md\` for the quick decision table.

## Quality checklist
- No secrets or server-only modules imported into client files (\`server-only\` guard present).
- Authorization enforced in data access and Server Actions, not only middleware/proxy.
- Every dynamic API usage is intentional; no accidental \`cookies()\` in a shared layout making the whole app dynamic.
- Client components receive serializable props only.
- Loading and error states exist for every data-fetching segment.
- Version-specific claims checked against the installed Next.js version.

## Pitfalls to avoid
- \`"use client"\` at the top of a layout or page "to make it work" — converts the subtree's imports to client code.
- Fetching from your own Route Handlers inside Server Components (extra network hop); call the data function directly.
- Using Context providers at the root for server data; pass data as props or fetch where needed.
- Forgetting \`revalidate*\` after mutations, then blaming caching.
- Waterfalls: sequential \`await\`s that could run with \`Promise.all\` or be split into parallel Suspense boundaries.

## Example
Input: "Every page in our SaaS shows as ƒ (Dynamic) in the build output and TTFB is ~900 ms."

Start of output:
> **Finding 1 — high — \`app/layout.tsx\`:** the root layout calls \`await cookies()\` to read the theme, so every route below it opts into dynamic rendering. *Fix:* read the theme on the client (class set by an inline script before paint) or move the cookie read into a small Suspense-wrapped client island; keep the layout free of request APIs.
>
> **Finding 2 — medium — \`app/(marketing)/pricing/page.tsx\`:** fetches \`/api/plans\` from a Server Component (extra network hop through your own Route Handler). *Fix:* call \`getPlans()\` from \`lib/data/plans.ts\` directly and tag it \`plans\`; revalidate with \`revalidateTag("plans")\` from the admin action that edits plans.
>
> | Route | Mode (after fix) | Data | Cache / revalidate | Auth |
> |---|---|---|---|---|
> | / , /pricing | Static | CMS, plans | tag \`plans\`, CMS webhook | public |
> | /dashboard | Dynamic | session + usage | shared reference data cached; usage streamed in Suspense | layout + data layer |
>
> Verify with \`next build\`: the route list marks static vs dynamic per route — re-run it after each fix.
`,
    files: [
      {
        path: "references/rendering-decisions.md",
        content: `# Rendering & caching quick decisions (App Router)

| Situation | Choose | Notes |
|---|---|---|
| Marketing page, CMS content | Static + tag revalidation from CMS webhook | \`revalidateTag("posts")\` in a Route Handler secured with a secret |
| Blog post by slug | Static params via \`generateStaticParams\` + revalidation | \`dynamicParams\` true to allow new slugs |
| Dashboard with user data | Dynamic (reads session) | Cache shared reference data separately; stream slow widgets with Suspense |
| Product page with stock/price | Static shell + dynamic island or short revalidation | Never cache user-specific prices in a shared cache |
| Search results page | Dynamic (searchParams) | Debounce client input, use \`router.replace\` with query |
| Admin tables | Dynamic, client-side pagination optional | Server Actions for mutations + revalidatePath |
| Webhook receiver | Route Handler (\`route.ts\`) | Verify signature, idempotency key |
| Public JSON API for third parties | Route Handler | Version it; rate limit |

## Client component justification (must be one of)
- Local interactive state (open/closed, input value, tabs)
- Event handlers on DOM elements
- Effects / subscriptions / browser APIs
- Client-only libraries (charts, maps, WebGL, editors)
- Hooks from next/navigation (useRouter, usePathname, useSearchParams)

## Smells
- \`cookies()\`/\`headers()\` in root layout → entire app dynamic
- Context provider wrapping \`<html>\` with server data
- \`fetch("/api/...")\` from a Server Component
- Server Action without auth check or input validation
- Missing \`loading.tsx\` on slow segments → blank screen until data resolves
`,
      },
      {
        path: "scripts/audit-client-boundaries.mjs",
        content: `#!/usr/bin/env node
// Audit "use client" files in a Next.js project.
// Usage: node audit-client-boundaries.mjs [dir ...]   (default: app src/app components src/components)
// Reports: client files, whether they actually use client-only features, heavy imports, and
// client files that are layouts/pages (which pull whole subtrees to the client).
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, extname, basename } from "node:path";

const roots = process.argv.slice(2);
const dirs = (roots.length ? roots : ["app", "src/app", "components", "src/components"]).filter((d) => existsSync(d));
if (!dirs.length) {
  console.error("No directories found. Pass the path to your app/ or components/ folder.");
  process.exit(1);
}

const EXT = new Set([".tsx", ".ts", ".jsx", ".js"]);
const CLIENT_SIGNALS = [
  /\\buse(State|Effect|LayoutEffect|Reducer|Ref|Context|Transition|Optimistic|ActionState|SyncExternalStore|ImperativeHandle)\\b/,
  /\\bon[A-Z][a-zA-Z]+=\\{/,
  /\\b(window|document|localStorage|sessionStorage|navigator)\\./,
  /\\buse(Router|Pathname|SearchParams|Params|SelectedLayoutSegment)\\b/,
  /\\bcreateContext\\b/,
];
const HEAVY = ["three", "@react-three/fiber", "@react-three/drei", "chart.js", "recharts", "d3", "moment", "lodash", "@tiptap", "monaco-editor", "framer-motion", "motion", "mapbox-gl", "leaflet", "xlsx", "pdfjs-dist"];

function walk(d) {
  const out = [];
  for (const n of readdirSync(d)) {
    if (n === "node_modules" || n.startsWith(".")) continue;
    const p = join(d, n);
    const s = statSync(p);
    if (s.isDirectory()) out.push(...walk(p));
    else if (EXT.has(extname(n))) out.push(p);
  }
  return out;
}

const files = [...new Set(dirs.flatMap(walk))];
let clientCount = 0;
const rows = [];
for (const f of files) {
  const src = readFileSync(f, "utf8");
  const head = src.replace(/^\\s*(\\/\\/.*\\n|\\/\\*[\\s\\S]*?\\*\\/\\s*)*/, "").slice(0, 40);
  if (!/^["']use client["']/.test(head)) continue;
  clientCount++;
  const signals = CLIENT_SIGNALS.filter((r) => r.test(src)).length;
  const imports = [...src.matchAll(/from\\s+["']([^"']+)["']/g)].map((m) => m[1]);
  const heavy = imports.filter((i) => HEAVY.some((h) => i === h || i.startsWith(h + "/")));
  const name = basename(f);
  const issues = [];
  if (/^(layout|page|template)\\.(t|j)sx?$/.test(name)) issues.push("route file is client: whole subtree ships to client");
  if (signals === 0) issues.push("no client-only feature detected: may not need 'use client'");
  if (heavy.length) issues.push(\`heavy imports: \${heavy.join(", ")} (consider next/dynamic)\`);
  if (/process\\.env\\.(?!NEXT_PUBLIC_)/.test(src)) issues.push("reads non-public env var on client (will be undefined)");
  if (/from\\s+["'](@\\/)?(lib\\/)?(db|prisma|server)/.test(src)) issues.push("imports server-looking module");
  const lines = src.split("\\n").length;
  rows.push({ f, lines, issues });
}

rows.sort((a, b) => b.issues.length - a.issues.length || b.lines - a.lines);
console.log(\`Scanned \${files.length} files, \${clientCount} client components (\${((clientCount / Math.max(1, files.length)) * 100).toFixed(0)}%)\\n\`);
for (const r of rows) {
  console.log(\`\${r.issues.length ? "!" : " "} \${r.f} (\${r.lines} lines)\`);
  for (const i of r.issues) console.log(\`    - \${i}\`);
}
const flagged = rows.filter((r) => r.issues.length).length;
console.log(\`\\n\${flagged} client file(s) flagged for review.\`);
`,
      },
    ],
  },
  {
    slug: "react-component-refactorer",
    title: "React Component Refactorer",
    category: "frontend",
    tagline: "Break up 800-line components into clean, typed, testable pieces without changing behavior.",
    description: "Refactors bloated or legacy React components into small, typed, composable units: extracts custom hooks, removes unnecessary effects and derived state, fixes prop drilling, applies compound and headless patterns, prepares code for the React Compiler and adds characterization tests first so behavior is preserved. Use when the user asks to refactor, clean up, split or modernize a React component, remove useEffect misuse, or convert class components to hooks.",
    tools: ["React","TypeScript","Vitest","React Testing Library","ESLint","Node.js"],
    tags: ["react","refactoring","hooks","typescript","clean code","react compiler"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Smell inventory with line references (bundled scanner)",
      "Characterization tests that lock current behavior",
      "Refactored component tree with extracted hooks",
      "Typed props API with discriminated unions where needed",
      "Before/after diff summary and risk notes",
    ],
    examplePrompts: [
      "Refactor this 900-line CheckoutPage.tsx into smaller components",
      "Remove the useEffect chains in this form — they cause double renders",
      "Convert our class components to hooks and TypeScript",
    ],
    publishedAt: "2026-02-11",
    body: `# React Component Refactorer

Refactor React code in small, verifiable steps. Behavior is locked by tests before anything moves; every step leaves the app working.

## When to use
- Components over ~250 lines, with many \`useState\`/\`useEffect\`, or that "nobody wants to touch".
- Bugs from stale state, effect loops, or double fetching.
- Converting class components, removing prop drilling, preparing for the React Compiler.

## Inputs to gather
1. The component file(s) plus direct children and hooks it uses.
2. React version (18 vs 19 changes \`ref\` as prop, \`use\`, Actions), framework (Next.js, Vite, Remix/React Router).
3. Test setup available (Vitest/Jest + React Testing Library, Playwright).
4. Constraints: public API that must not change, deadline, risk tolerance.

## Smell inventory (find these first, cite line numbers)
- **Derived state in state:** \`useState\` + \`useEffect\` to compute a value from props/state → compute during render (\`const total = items.reduce(...)\`), \`useMemo\` only if measurably expensive.
- **Effect chains:** effect sets state that triggers another effect. Usually belongs in the event handler that caused the change.
- **Fetching in effects** without cancellation/race handling → move to the framework loader/Server Component or a data library (TanStack Query, SWR).
- **Resetting state on prop change via effect** → use a \`key\` on the component.
- **Boolean soup:** \`isLoading\`, \`isError\`, \`isSuccess\` flags that can contradict → single status union or reducer.
- **Prop drilling** through 3+ levels of components that do not use the prop → composition (\`children\`, slots) first, context second.
- **God component:** mixes data, business rules, layout and presentation.
- **Unstable identities:** inline objects/functions passed to memoized children (less relevant once the React Compiler is enabled).
- **Index as key** in reorderable lists; **direct DOM manipulation**; **impure render** (mutating props, Math.random in render).

## Workflow
0. **Scan for evidence.** Run \`node scripts/component_smells.mjs src/features/checkout --min-lines 150\` (file or directory). It lists god components, \`useState\` sprawl, boolean soup, effects that only set state, fetches in effects without cancellation, effects without dependency arrays, index keys, direct DOM writes, \`Math.random()\`/\`Date.now()\` in render output, \`any\`, wide props and unstable Context values — each with a line number. Confirm every lead by reading the code; paste confirmed ones into the smell inventory.
1. **Characterize.** Before changing code, write tests describing current user-visible behavior with React Testing Library: render, interact via \`userEvent\`, assert on roles and text. Cover the happy path, empty state, error state and 1–2 edge cases. If a behavior looks buggy, test the current behavior and note it; fix it in a separate step.
2. **Plan the target tree.** Sketch: container (data + wiring) → feature sections → presentational leaves. Name each new unit and its props. Target: components under ~150 lines, hooks under ~80 lines, one reason to change each.
3. **Refactor in safe steps** (run tests after each):
   1. Delete dead code and unused props.
   2. Replace derived state and effect chains (see smells).
   3. Extract pure helpers (formatting, calculations) into plain functions with unit tests.
   4. Extract custom hooks for stateful logic (\`useCart\`, \`useDebouncedValue\`), returning a small, named API object.
   5. Extract presentational components with typed props.
   6. Replace boolean soup with \`useReducer\` + discriminated union state:
\`\`\`tsx
type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string }
  | { status: "success"; data: Order[] };
\`\`\`
   7. Fix drilling with composition; introduce context only for truly global, low-frequency values (theme, current user), and split contexts by update frequency.
4. **Type the API.** Props interfaces exported; variants as unions (\`variant: "primary" | "ghost"\`); mutually exclusive props as discriminated unions; extend native element props with \`ComponentPropsWithoutRef<"button">\` and forward \`ref\` (React 19 accepts \`ref\` as a regular prop for function components).
5. **Patterns when warranted:** compound components (\`<Tabs><Tabs.List/>...\`) for related UI sharing implicit state; headless hooks for reusable behavior with custom markup; render props only when a child needs parent data at render time.
6. **React Compiler readiness:** follow the Rules of React (pure render, no mutation of props/state, hooks at top level). Remove manual \`useMemo\`/\`useCallback\` only after the compiler is enabled and verified; keep them otherwise.
7. **Verify.** Tests green, type-check clean, lint clean (\`eslint-plugin-react-hooks\` latest), manual smoke test of the screen. Compare bundle size if relevant.

## Output format
\`\`\`
## Smell inventory (table: Smell | Lines | Impact | Fix)
## Characterization tests (file)
## Target structure (tree)
## Refactor steps (each with diff or full new file)
## Behavior changes (should be "none" unless explicitly agreed)
## Risks & follow-ups
\`\`\`

## Quality checklist
- Tests written before refactor and passing after, unchanged (except imports).
- No \`useEffect\` remains that only syncs state from other state/props.
- Each new file has a single responsibility and a clear name.
- No \`any\`; exported prop types; accessible markup preserved (roles, labels, focus).
- Public API of the original component unchanged, or migration documented.

## Pitfalls to avoid
- Big-bang rewrites. Each step must be shippable.
- Testing implementation details (internal state, hook calls) — tests break on every refactor.
- Over-abstracting: a hook or component used once with 12 config options is worse than inline code.
- Context for frequently changing values (causes broad re-renders).
- Silently "fixing" behavior during refactor; separate behavior changes into their own commit.

## Example
Input: \`CheckoutPage.tsx\`, 880 lines, React 19, Vitest + RTL available.

Start of output:
> | Smell | Lines | Impact | Fix |
> |---|---|---|---|
> | Derived state: \`total\` kept in \`useState\` and synced by an effect | 41–44 | extra render, stale total for one frame | \`const total = items.reduce(...)\` during render |
> | Boolean soup: \`isLoading\`, \`isError\`, \`isSubmitting\` | 18–22 | impossible states (error + loading) shown together | \`useReducer\` with \`status: "idle" | "submitting" | "error" | "success"\` |
> | Fetch in effect without abort | 52–60 | out-of-order responses overwrite newer data | move to the route loader / TanStack Query |
> | Index key in line items | 702 | quantity input keeps the wrong value after removing an item | \`key={item.id}\` |
>
> **Characterization tests first** (\`CheckoutPage.test.tsx\`): renders the empty cart message; changing a quantity updates the total; a failed payment shows the alert text "Payment declined"; removing the first item keeps the second item's quantity (currently FAILS because of the index key → noted as a bug, fixed in its own commit after the refactor).
`,
    files: [
      {
        path: "scripts/component_smells.mjs",
        content: `#!/usr/bin/env node
// React component smell scanner (heuristic, regex-based; no dependencies).
// Usage: node component_smells.mjs <file-or-dir> [...] [--min-lines 150] [--json]
// Prints, per file, the smells from the skill's inventory with line numbers so the refactor plan can
// cite evidence. Heuristics produce leads: confirm each by reading the code before acting.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const args = process.argv.slice(2);
const json = args.includes("--json");
const minIdx = args.indexOf("--min-lines");
const MIN_LINES = minIdx >= 0 ? Number(args[minIdx + 1]) : 150;
const targets = args.filter((a, i) => !a.startsWith("--") && !(minIdx >= 0 && i === minIdx + 1));
if (!targets.length) {
  console.error("Usage: node component_smells.mjs <file-or-dir> [...] [--min-lines 150] [--json]");
  process.exit(1);
}
const EXT = new Set([".tsx", ".jsx", ".ts", ".js"]);
const walk = (p) => {
  const s = statSync(p);
  if (s.isFile()) return EXT.has(extname(p)) ? [p] : [];
  return readdirSync(p)
    .filter((n) => n !== "node_modules" && !n.startsWith("."))
    .flatMap((n) => walk(join(p, n)));
};

const lineOf = (src, idx) => src.slice(0, idx).split("\\n").length;

/** Return the body text of each useEffect call (balanced braces from the callback's first "{"). */
function effects(src) {
  const out = [];
  const re = /useEffect\\s*\\(\\s*(?:async\\s*)?\\([^)]*\\)\\s*=>\\s*\\{/g;
  let m;
  while ((m = re.exec(src))) {
    let depth = 1;
    let i = m.index + m[0].length;
    while (i < src.length && depth > 0) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}") depth--;
      i++;
    }
    const body = src.slice(m.index + m[0].length, i - 1);
    const deps = src.slice(i, i + 200).match(/^\\s*,\\s*\\[([^\\]]*)\\]/);
    out.push({ line: lineOf(src, m.index), body, deps: deps ? deps[1].trim() : null });
  }
  return out;
}

function scan(file) {
  const src = readFileSync(file, "utf8");
  const lines = src.split("\\n").length;
  const smells = [];
  const add = (kind, line, detail) => smells.push({ kind, line, detail });

  if (lines > MIN_LINES) add("god-component", 1, \`\${lines} lines (> \${MIN_LINES})\`);
  const states = [...src.matchAll(/const\\s*\\[\\s*(\\w+)\\s*,\\s*(set\\w+)\\s*\\]\\s*=\\s*useState/g)];
  if (states.length > 6) add("state-sprawl", lineOf(src, states[6].index), \`\${states.length} useState calls — consider a reducer or extracting hooks\`);

  const flags = states.map((s) => s[1]).filter((n) => /^(is|has)(Loading|Error|Success|Fetching|Submitting|Done)/.test(n));
  if (flags.length >= 2) add("boolean-soup", lineOf(src, src.indexOf(flags[0])), \`\${flags.join(", ")} can contradict — use a status union\`);

  for (const e of effects(src)) {
    const stmts = e.body.split(/;|\\n/).map((s) => s.trim()).filter(Boolean);
    const onlySetters = stmts.length > 0 && stmts.every((s) => /^set[A-Z]\\w*\\(/.test(s) || /^(if|else|return|\\/\\/|\\})/.test(s));
    if (onlySetters && /set[A-Z]\\w*\\(/.test(e.body) && !/fetch|await|subscribe|addEventListener|setTimeout|setInterval/.test(e.body))
      add("derived-state-effect", e.line, "effect only sets state from props/state — compute during render or use a key");
    if (/\\bfetch\\(|axios\\.|\\.get\\(/.test(e.body) && !/AbortController|ignore\\s*=|cancelled|signal/.test(e.body))
      add("fetch-in-effect", e.line, "fetch without cancellation/race guard — use the framework loader, RSC or TanStack Query");
    if (e.deps === null) add("effect-no-deps", e.line, "effect without dependency array runs after every render");
    else if (e.deps === "" && /props\\.|\\b[a-z]\\w*Id\\b/.test(e.body)) add("stale-closure-risk", e.line, "empty deps but reads props/ids — check for stale values");
  }

  for (const m of src.matchAll(/key=\\{\\s*(i|idx|index)\\s*\\}/g)) add("index-key", lineOf(src, m.index), "index as key — breaks state on reorder/insert");
  for (const m of src.matchAll(/document\\.(getElementById|querySelector)|\\.style\\.\\w+\\s*=/g)) add("dom-manipulation", lineOf(src, m.index), m[0]);
  const lastIdx = (re, end) => {
    let idx = -1;
    for (const m of src.slice(0, end).matchAll(re)) idx = m.index;
    return idx;
  };
  for (const m of src.matchAll(/\\b(Math\\.random|Date\\.now)\\(\\)/g)) {
    const inReturn = lastIdx(/return\\s*[(<]/g, m.index);
    const inSafe = lastIdx(/use(Effect|Callback|Memo|State)\\s*\\(|on[A-Z]\\w*=\\{|(const|function)\\s+handle\\w*/g, m.index);
    if (inReturn > inSafe) add("impure-render", lineOf(src, m.index), \`\${m[0]} in render output — move to state init, effect or handler\`);
  }
  for (const m of src.matchAll(/:\\s*any\\b|as any\\b|<any\\b/g)) add("any-type", lineOf(src, m.index), "untyped value");
  const propsMatch = src.match(/(?:interface|type)\\s+\\w*Props\\w*\\s*=?\\s*\\{([^}]*)\\}/);
  if (propsMatch) {
    const n = propsMatch[1].split(/[;\\n]/).filter((l) => /\\w\\??:/.test(l)).length;
    if (n > 10) add("wide-props", lineOf(src, propsMatch.index), \`\${n} props — split component or group props\`);
  }
  if (/class \\w+ extends (React\\.)?(Component|PureComponent)/.test(src)) add("class-component", 1, "convert to function + hooks after tests are in place");
  const ctx = [...src.matchAll(/<(\\w+)\\.Provider\\s+value=\\{\\{/g)];
  for (const m of ctx) add("unstable-context-value", lineOf(src, m.index), \`\${m[1]} value is a new object every render\`);
  return { file, lines, smells };
}

const results = targets.flatMap(walk).map(scan);
if (json) {
  console.log(JSON.stringify(results, null, 2));
} else {
  for (const r of results.sort((a, b) => b.smells.length - a.smells.length)) {
    if (!r.smells.length) continue;
    console.log(\`\\n\${r.file} (\${r.lines} lines, \${r.smells.length} smells)\`);
    for (const s of r.smells.sort((a, b) => a.line - b.line)) console.log(\`  L\${String(s.line).padEnd(5)} \${s.kind.padEnd(22)} \${s.detail}\`);
  }
  const total = results.reduce((n, r) => n + r.smells.length, 0);
  console.log(\`\\nScanned \${results.length} file(s), \${total} smell lead(s).\`);
}
`,
      },
    ],
  },
  {
    slug: "tailwind-design-system-builder",
    title: "Tailwind CSS v4 Design System Builder",
    category: "frontend",
    tagline: "Ship a token-based Tailwind v4 design system with dark mode, accessible color scales and typed component variants.",
    description: "Builds a production design system on Tailwind CSS v4: semantic design tokens in @theme (OKLCH color scales, type scale, spacing, radii, shadows, motion), light and dark themes via CSS variables, contrast-checked color pairs, and typed component variants with class-variance-authority and tailwind-merge. Use when the user wants a design system, theme, tokens, dark mode, consistent button/input/card components, or to migrate a Tailwind v3 config to v4.",
    tools: ["Tailwind CSS","class-variance-authority","tailwind-merge","React","TypeScript"],
    tags: ["tailwind","design system","design tokens","dark mode","css","components"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "globals.css with @theme tokens and light/dark semantic variables",
      "Contrast matrix for text/background pairs (bundled OKLCH-aware checker)",
      "Typed Button, Input and Card components with cva variants",
      "cn() utility with tailwind-merge",
      "Token documentation page outline",
    ],
    examplePrompts: [
      "Create a Tailwind v4 design system for my SaaS with a violet brand color and dark mode",
      "Migrate my tailwind.config.js theme to v4 @theme tokens",
      "Build consistent button and input variants with cva",
    ],
    publishedAt: "2026-03-03",
    body: `# Tailwind CSS v4 Design System Builder

Build a small, strict design system: primitive tokens → semantic tokens → components. Developers should reach for \`bg-surface\` and \`text-muted\`, never \`bg-[#1e1e2e]\`.

## When to use
- New product UI needing consistent tokens, dark mode and component variants.
- A Tailwind codebase full of arbitrary values and inconsistent spacing/colors.
- Migrating from Tailwind v3 \`tailwind.config.js\` themes to v4 CSS-first configuration.

## Inputs to gather
1. Brand color(s) (hex), neutral preference (cool/warm), and mood (playful, enterprise, editorial).
2. Fonts (or let you pick: a sans for UI, optional display font), loaded via \`next/font\` or \`@font-face\`.
3. Theme needs: light, dark, system preference, user toggle.
4. Framework and component approach (shadcn/ui-style copy-in components, own library).
5. Tailwind version currently installed.

## Tailwind v4 essentials
- CSS-first config: \`@import "tailwindcss";\` then \`@theme { ... }\`. Variables in \`@theme\` generate utilities (\`--color-brand-500\` → \`bg-brand-500\`, \`--font-display\` → \`font-display\`, \`--radius-card\` → \`rounded-card\`).
- \`@theme inline\` lets utilities reference other CSS variables (useful for semantic tokens that swap per theme).
- Class-based dark mode: \`@custom-variant dark (&:where(.dark, .dark *));\`.
- Automatic content detection; use \`@source\` to add paths outside the default scan.
- Colors in OKLCH give perceptually even scales.

## Workflow
1. **Primitive scales.** Generate 11-step scales (50–950) for brand, neutral, and status colors (success, warning, danger, info) in OKLCH: keep hue nearly constant, vary lightness from ~0.97 (50) to ~0.25 (950), reduce chroma at the extremes. Put primitives in \`@theme\`. Expert move: tint the neutrals with the brand hue at very low chroma (0.002–0.015) so grays feel related to the brand instead of dead; and for yellow/lime brands (hue roughly 85–130), white text almost never passes on the 500 step — plan dark foreground text on those buttons from the start.
2. **Semantic tokens.** Define role-based variables that change per theme: \`background\`, \`surface\`, \`surface-raised\`, \`border\`, \`foreground\`, \`muted\`, \`primary\`, \`primary-foreground\`, \`ring\`, \`danger\`, etc. Light values on \`:root\`, dark values on \`.dark\`. Expose them with \`@theme inline\` so \`bg-surface\` works. Template: \`templates/globals.css\`.
3. **Contrast check.** Run \`node scripts/contrast_check.mjs app/globals.css\` — it resolves the semantic tokens for \`:root\` and \`.dark\`, converts OKLCH/hex to sRGB and prints the WCAG ratio per pair and theme (custom pairs: \`--pairs "muted/surface-raised/4.5"\`). For each foreground/background pair compute WCAG contrast: body text ≥ 4.5:1, large text (≥ 24px regular or ≥ 18.66px bold) and UI component boundaries/icons ≥ 3:1. Produce a matrix; adjust lightness steps until every intended pair passes in both themes.
4. **Typography.** Modular scale (1.125–1.25 ratio for apps, up to 1.333 for marketing). Define \`--text-*\` with line-height pairs, and \`--font-sans\`, \`--font-display\`, \`--font-mono\`. Use \`clamp()\` for fluid display sizes only.
5. **Spacing, radii, shadows, motion.** Tailwind's default 4px-based spacing is fine; add only semantic extras (e.g. \`--spacing-section\`). Pick 3 radii (\`sm\`, \`md\`, \`card\`) and 3 elevations. Motion tokens: \`--ease-out-expo\`, durations 150/250/400ms; honor \`prefers-reduced-motion\`.
6. **Components with variants.** Use \`class-variance-authority\` for variants and \`tailwind-merge\` (via a \`cn()\` helper with \`clsx\`) so consumers can override classes safely:
\`\`\`tsx
const button = cva(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-surface-raised text-foreground border border-border hover:bg-surface",
        ghost: "hover:bg-surface-raised",
        danger: "bg-danger text-white hover:bg-danger/90",
      },
      size: { sm: "h-8 px-3", md: "h-10 px-4", lg: "h-12 px-6 text-base" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
\`\`\`
   Build Button, Input, Textarea, Select trigger, Card, Badge, Dialog surface. Every interactive element gets a visible \`focus-visible\` style and a min target size of 24×24 CSS px (44×44 recommended on touch).
7. **Dark mode toggle.** Respect \`prefers-color-scheme\` by default; store explicit choice in \`localStorage\`; set the \`.dark\` class before paint (inline script in \`<head>\` or a library like next-themes) to avoid a flash.
8. **Migration from v3** (if needed): run the official upgrade tool (\`npx @tailwindcss/upgrade\`) on a branch, then move remaining \`theme.extend\` values into \`@theme\`, and fix renamed utilities flagged by the tool.
9. **Lint the system.** Search for arbitrary values (\`\\[#\`, \`\\[\\d+px\\]\`) and raw palette classes in feature code; replace with tokens.

## Output format
\`\`\`
## Token map (primitive → semantic, light/dark)
## globals.css (complete)
## Contrast matrix (pair | light ratio | dark ratio | pass)
## lib/cn.ts + components (Button, Input, Card ...)
## Usage rules (do / don't)
## Migration notes (if applicable)
\`\`\`

## Quality checklist
- All intended text pairs pass WCAG AA in both themes.
- No hard-coded hex values in components; only semantic utilities.
- Focus styles visible on every interactive element in both themes.
- Variants are typed (\`VariantProps<typeof button>\`) and documented.
- Dark mode has no flash on load.

## Pitfalls to avoid
- Making semantic tokens per component (\`--button-bg\`) too early; start with roles.
- Pure black backgrounds with pure white text in dark mode — harsh; use a near-black surface and off-white text.
- Using opacity utilities on text for muted colors (contrast becomes unpredictable over varied backgrounds) — use a dedicated \`muted\` token.
- Forgetting \`@theme inline\` when a token references another variable, which can produce wrong values in nested scopes.
- Copying v3 \`tailwind.config.js\` plugins blindly into v4 without checking compatibility.

## Example
Input: "Violet brand (#7c3aed), cool neutrals, light + dark, shadcn-style components."

Start of output (contrast numbers from \`contrast_check.mjs\` run on the bundled \`templates/globals.css\`):
> | Pair | Min | Light | Dark | Result |
> |---|---|---|---|---|
> | foreground on background | 4.5:1 | 18.84:1 | 18.84:1 | pass |
> | muted on surface | 4.5:1 | 7.45:1 | 6.88:1 | pass |
> | primary-foreground on primary | 4.5:1 | 5.85:1 | 6.98:1 | pass |
> | ring on background | 3:1 | 4.11:1 | 6.98:1 | pass |
>
> **Token map (excerpt):** \`--primary\`: light → \`brand-600\`, dark → \`brand-400\` (lighter in dark mode so it keeps contrast on near-black surfaces); \`--primary-foreground\`: light → white, dark → \`gray-950\` (dark text on the lighter violet).
>
> **Usage rule:** never \`text-gray-500\` in feature code — use \`text-muted\`, which is re-checked for both themes whenever tokens change.
`,
    files: [
      {
        path: "scripts/contrast_check.mjs",
        content: `#!/usr/bin/env node
// WCAG 2.x contrast matrix for Tailwind v4 semantic tokens. No dependencies.
// Usage: node contrast_check.mjs app/globals.css [--pairs "foreground/background,muted/surface"]
// Reads primitives from @theme (--color-*), semantic tokens from :root and .dark (var() references
// resolved), converts oklch()/hex/rgb() to sRGB, and prints the ratio for each pair in both themes.
// Thresholds: text 4.5:1 (AA), large text and UI components/focus rings 3:1.
// Colors outside the sRGB gamut are clipped, as browsers do on sRGB displays; alpha is ignored.
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error('Usage: node contrast_check.mjs globals.css [--pairs "a/b,c/d"]');
  process.exit(1);
}
const css = readFileSync(file, "utf8").replace(/\\/\\*[\\s\\S]*?\\*\\//g, "");
const pIdx = process.argv.indexOf("--pairs");
const DEFAULT_PAIRS = [
  ["foreground", "background", 4.5], ["foreground", "surface", 4.5], ["foreground", "surface-raised", 4.5],
  ["muted", "background", 4.5], ["muted", "surface", 4.5], ["primary-foreground", "primary", 4.5],
  ["primary", "background", 3], ["danger", "background", 4.5], ["ring", "background", 3],
];
const pairs = pIdx > 0
  ? process.argv[pIdx + 1].split(",").map((p) => { const [f, b, t] = p.split("/"); return [f, b, Number(t ?? 4.5)]; })
  : DEFAULT_PAIRS;

function block(selectorRe) {
  const vars = {};
  for (const m of css.matchAll(selectorRe)) {
    let i = m.index + m[0].length, depth = 1, start = i;
    while (i < css.length && depth) { if (css[i] === "{") depth++; else if (css[i] === "}") depth--; i++; }
    for (const d of css.slice(start, i - 1).matchAll(/(--[\\w-]+)\\s*:\\s*([^;]+);/g)) vars[d[1]] = d[2].trim();
  }
  return vars;
}
const theme = { ...block(/@theme\\s*\\{/g) };
const light = block(/(^|\\n)\\s*:root\\s*\\{/g);
const dark = block(/(^|\\n)\\s*\\.dark\\s*\\{/g);

function resolve(value, scope, depth = 0) {
  const m = value.match(/^var\\(\\s*(--[\\w-]+)\\s*(?:,\\s*([^)]+))?\\)$/);
  if (!m || depth > 10) return value;
  const next = scope[m[1]] ?? theme[m[1]] ?? m[2];
  return next ? resolve(next.trim(), scope, depth + 1) : value;
}

const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function toLinearRGB(str) {
  let m;
  if ((m = str.match(/^oklch\\(\\s*([\\d.]+)(%?)\\s+([\\d.]+)\\s+([\\d.]+)(?:deg)?\\s*(?:\\/\\s*[\\d.%]+\\s*)?\\)$/i))) {
    const L = m[2] ? Number(m[1]) / 100 : Number(m[1]);
    const C = Number(m[3]), h = (Number(m[4]) * Math.PI) / 180;
    const a = C * Math.cos(h), b = C * Math.sin(h);
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.291485548 * b;
    const l = l_ ** 3, mm = m_ ** 3, s = s_ ** 3;
    return [
      4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s,
    ].map((v) => Math.min(1, Math.max(0, v)));
  }
  if ((m = str.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i))) {
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    return [0, 2, 4].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255));
  }
  if ((m = str.match(/^rgba?\\(\\s*(\\d+)[\\s,]+(\\d+)[\\s,]+(\\d+)/i))) return [m[1], m[2], m[3]].map((v) => lin(Number(v) / 255));
  if (/^(white)$/i.test(str)) return [1, 1, 1];
  if (/^(black)$/i.test(str)) return [0, 0, 0];
  return null;
}
const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const ratio = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

let failures = 0;
console.log("| Pair | Min | Light | Dark | Result |\\n|---|---|---|---|---|");
for (const [fg, bg, min] of pairs) {
  const cells = [];
  let ok = true;
  for (const scope of [light, { ...light, ...dark }]) {
    const f = toLinearRGB(resolve(\`var(--\${fg})\`, scope)), b = toLinearRGB(resolve(\`var(--\${bg})\`, scope));
    if (!f || !b) { cells.push("unresolved"); ok = false; continue; }
    const r = ratio(f, b);
    if (r < min) ok = false;
    cells.push(\`\${r.toFixed(2)}:1\`);
  }
  if (!ok) failures++;
  console.log(\`| \${fg} on \${bg} | \${min}:1 | \${cells[0]} | \${cells[1]} | \${ok ? "pass" : "FAIL"} |\`);
}
console.log(\`\\n\${failures} failing or unresolved pair(s). Adjust lightness steps (not opacity) until every intended pair passes.\`);
console.log("Borders: decorative borders need no ratio, but if a border is the only thing that identifies a control");
console.log('(text input outline, checkbox), check it at 3:1 with --pairs "input-border/background/3".');
process.exitCode = failures ? 1 : 0;
`,
      },
      {
        path: "templates/cn.ts",
        content: `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names and resolve Tailwind conflicts (last one wins). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
`,
      },
      {
        path: "templates/globals.css",
        content: `@import "tailwindcss";

/* Class-based dark mode: add .dark on <html> */
@custom-variant dark (&:where(.dark, .dark *));

/* ---------- Primitive tokens ---------- */
@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Cal Sans", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  --color-brand-50: oklch(0.97 0.02 290);
  --color-brand-100: oklch(0.94 0.04 290);
  --color-brand-200: oklch(0.88 0.08 290);
  --color-brand-300: oklch(0.80 0.12 290);
  --color-brand-400: oklch(0.70 0.17 290);
  --color-brand-500: oklch(0.60 0.21 290);
  --color-brand-600: oklch(0.53 0.22 290);
  --color-brand-700: oklch(0.46 0.20 290);
  --color-brand-800: oklch(0.39 0.16 290);
  --color-brand-900: oklch(0.32 0.12 290);
  --color-brand-950: oklch(0.24 0.08 290);

  --color-gray-50: oklch(0.985 0.002 270);
  --color-gray-100: oklch(0.965 0.004 270);
  --color-gray-200: oklch(0.92 0.006 270);
  --color-gray-300: oklch(0.87 0.008 270);
  --color-gray-400: oklch(0.71 0.012 270);
  --color-gray-500: oklch(0.55 0.014 270);
  --color-gray-600: oklch(0.45 0.014 270);
  --color-gray-700: oklch(0.37 0.012 270);
  --color-gray-800: oklch(0.27 0.010 270);
  --color-gray-900: oklch(0.21 0.008 270);
  --color-gray-950: oklch(0.15 0.006 270);

  --radius-sm: 0.375rem;
  --radius-md: 0.625rem;
  --radius-card: 1rem;

  --shadow-raised: 0 1px 2px oklch(0 0 0 / 0.06), 0 2px 8px oklch(0 0 0 / 0.06);
  --shadow-overlay: 0 8px 32px oklch(0 0 0 / 0.18);

  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --animate-fade-in: fade-in 250ms var(--ease-out-expo);

  @keyframes fade-in {
    from { opacity: 0; transform: translateY(4px); }
    to { opacity: 1; transform: none; }
  }
}

/* ---------- Semantic tokens (swap per theme) ---------- */
:root {
  --background: var(--color-gray-50);
  --surface: oklch(1 0 0);
  --surface-raised: var(--color-gray-100);
  --border: var(--color-gray-200);
  --foreground: var(--color-gray-950);
  --muted: var(--color-gray-600);
  --primary: var(--color-brand-600);
  --primary-foreground: oklch(1 0 0);
  --danger: oklch(0.55 0.22 27);
  --ring: var(--color-brand-500);
}

.dark {
  --background: var(--color-gray-950);
  --surface: var(--color-gray-900);
  --surface-raised: var(--color-gray-800);
  --border: var(--color-gray-700);
  --foreground: var(--color-gray-50);
  --muted: var(--color-gray-400);
  --primary: var(--color-brand-400);
  --primary-foreground: var(--color-gray-950);
  --danger: oklch(0.68 0.19 25);
  --ring: var(--color-brand-400);
}

@theme inline {
  --color-background: var(--background);
  --color-surface: var(--surface);
  --color-surface-raised: var(--surface-raised);
  --color-border: var(--border);
  --color-foreground: var(--foreground);
  --color-muted: var(--muted);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-danger: var(--danger);
  --color-ring: var(--ring);
}

@layer base {
  html { color-scheme: light; }
  html.dark { color-scheme: dark; }
  body {
    @apply bg-background text-foreground font-sans antialiased;
  }
  *:focus-visible { outline-color: var(--ring); }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
`,
      },
    ],
  },
  {
    slug: "wcag-accessibility-auditor",
    title: "WCAG 2.2 Accessibility Auditor",
    category: "frontend",
    tagline: "Find and fix accessibility barriers with automated axe scans plus the manual checks tools miss.",
    description: "Audits web pages and components against WCAG 2.2 AA: runs automated axe-core scans with Playwright across key pages and states, then walks through manual checks (keyboard, focus order, screen reader names, target size, motion, forms, contrast), and produces a prioritized remediation report with code fixes. Use when the user asks for an accessibility audit, WCAG or ADA or European Accessibility Act compliance, a11y review of a component, or fixing screen reader and keyboard issues.",
    tools: ["axe-core","Playwright","NVDA","VoiceOver","Chrome DevTools"],
    tags: ["accessibility","wcag","a11y","audit","playwright","screen reader"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Automated axe scan across pages via Playwright test",
      "Manual checklist results per WCAG 2.2 success criterion",
      "Prioritized issue log with severity, criterion and code fix",
      "Regression test that fails CI on new violations",
      "Accessibility statement draft",
    ],
    examplePrompts: [
      "Audit our signup flow for WCAG 2.2 AA and give me fixes",
      "Is this modal component accessible? Here's the code",
      "Set up automated accessibility tests in our Playwright suite",
    ],
    publishedAt: "2026-03-24",
    featured: true,
    body: `# WCAG 2.2 Accessibility Auditor

Automated tools catch only a portion of accessibility issues. Combine an axe-core scan (fast, repeatable, CI-friendly) with a structured manual pass, and report every issue with the WCAG criterion, who is affected, and the exact fix.

## When to use
- Pre-launch audits, compliance requests (WCAG 2.2 AA, ADA, Section 508, European Accessibility Act / EN 301 549).
- Component reviews (modals, menus, comboboxes, tabs, carousels, forms).
- Setting up accessibility regression tests in CI.

## Inputs to gather
1. URLs or routes for key flows (home, navigation, search, signup/login, checkout, account) and how to authenticate.
2. Component code if reviewing at component level.
3. Target standard (default WCAG 2.2 AA).
4. Tech stack and whether Playwright is installed.
5. Design tokens/colors for contrast checks.

Note: an audit report is not a legal certification. For legal compliance claims, recommend review by an accessibility specialist and testing with disabled users.

## Workflow
1. **Automated scan.** Install \`@playwright/test\` and \`@axe-core/playwright\`, copy \`tests/a11y.spec.ts\`, set \`PAGES\`, run \`npx playwright test tests/a11y.spec.ts\`. It scans each page with the WCAG 2.0/2.1/2.2 A and AA tags, including states like open menus/modals when you add them to \`STATES\`, and writes JSON results to \`a11y-results/\`. Triage: violations are real issues; "incomplete" items need manual review.
2. **Keyboard pass** (every page):
   - Tab through everything: all interactive elements reachable, order matches visual order (2.4.3), no keyboard traps (2.1.2).
   - Focus indicator always visible (2.4.7) and not hidden behind sticky headers/footers (2.4.11 Focus Not Obscured, new in 2.2).
   - Skip link to main content (2.4.1). Escape closes dialogs; focus returns to the trigger.
   - Custom widgets follow WAI-ARIA Authoring Practices keyboard patterns (arrow keys in menus, tabs, radio groups, listboxes).
3. **Screen reader pass** (NVDA + Firefox/Chrome on Windows, VoiceOver + Safari on macOS/iOS):
   - Landmarks (header, nav, main, footer), one \`h1\`, logical heading levels (1.3.1).
   - Every control has an accessible name that includes its visible label (4.1.2, 2.5.3).
   - Images: meaningful alt; decorative \`alt=""\` (1.1.1). Icon-only buttons have \`aria-label\`.
   - Dynamic updates announced via live regions (toasts, form errors, cart count) (4.1.3).
4. **Forms:** visible labels bound to inputs, required fields indicated in text, errors identified in text and linked via \`aria-describedby\`, focus moved to the first error or an error summary on submit (3.3.1, 3.3.3). Autocomplete attributes on personal data fields (1.3.5). Don't make users re-enter info already provided in the same process (3.3.7 Redundant Entry, 2.2). Authentication must not rely on cognitive tests such as memorizing or transcribing without an alternative; allow paste and password managers (3.3.8 Accessible Authentication, 2.2).
5. **Visual:** text contrast 4.5:1 (3:1 large) (1.4.3); non-text contrast 3:1 for UI boundaries, icons, focus rings (1.4.11); content reflows at 320 CSS px without horizontal scroll (1.4.10); text spacing overrides don't break layout (1.4.12); 200% zoom usable (1.4.4); information not conveyed by color alone (1.4.1).
6. **Pointer & motion:** target size at least 24×24 CSS px or sufficient spacing (2.5.8, new in 2.2); dragging actions have a single-pointer alternative (2.5.7, new in 2.2); respect \`prefers-reduced-motion\`; no auto-playing motion over 5s without pause (2.2.2); no flashing more than 3 times per second (2.3.1).
7. **Help & consistency:** help mechanisms (contact, chat) in a consistent location across pages (3.2.6 Consistent Help, 2.2).
8. **Prioritize.** Severity: *Critical* (blocks a task for some users: keyboard trap, unlabeled submit button, inaccessible CAPTCHA), *Serious* (major difficulty), *Moderate*, *Minor*. Order fixes by severity × traffic of the page.
9. **Fix with code.** Prefer native HTML (\`<button>\`, \`<dialog>\`, \`<details>\`, \`<label>\`) over ARIA. The first rule of ARIA: don't use it when a native element works.
10. **Prevent regressions.** Keep the axe test in CI, failing on new violations; add component-level checks in Storybook (addon-a11y) if used.

## Output format
Use \`templates/issue-log.md\`:
\`\`\`
## Summary (pages tested, AT used, counts by severity, top 3 themes)
## Issue log: ID | Page/component | WCAG SC | Severity | Users affected | Problem | Fix (code) | Status
## Passed criteria / not applicable
## CI setup
## Accessibility statement draft (with known limitations + contact)
\`\`\`

## Quality checklist
- Every issue cites a success criterion number and level.
- Every fix is concrete code or a design change, not "improve accessibility".
- Manual checks done for keyboard and at least one screen reader; state which.
- New WCAG 2.2 criteria explicitly checked: 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8.
- No claim of "fully compliant" based on automated results alone.

## Pitfalls to avoid
- \`aria-label\` on non-interactive divs, or ARIA roles without the required keyboard behavior.
- \`outline: none\` without a replacement focus style.
- Placeholder used as the label.
- Hiding content with \`display:none\` that should be available to screen readers (use a visually-hidden class).
- Overlay widgets ("accessibility toolbars") presented as a fix — they don't remediate the underlying code.

## Example
Input: a React \`Modal\` component (div-based overlay, close icon button, opened from "Edit profile").

Start of output:
> | ID | Component | WCAG SC | Severity | Users affected | Problem | Fix |
> |---|---|---|---|---|---|---|
> | A11Y-001 | Modal | 2.1.2 No Keyboard Trap / 2.4.3 Focus Order | Critical | Keyboard, screen reader | Focus stays on the page behind; Tab reaches background links | Use native \`<dialog>\` with \`showModal()\` (inert background, Esc to close) or trap focus; return focus to the trigger on close |
> | A11Y-002 | Modal close | 4.1.2 Name, Role, Value | Serious | Screen reader | Icon-only \`<div onClick>\` announced as nothing | \`<button type="button" aria-label="Close">\` |
> | A11Y-003 | Modal title | 1.3.1 Info and Relationships | Moderate | Screen reader | Dialog has no accessible name | \`aria-labelledby\` pointing at the \`<h2>\` |
> | A11Y-004 | Save button | 2.5.8 Target Size (Minimum) | Minor | Motor, touch | 20×20 px icon button with no spacing | Min 24×24 CSS px hit area |
>
> Verified with NVDA + Firefox and keyboard only; axe flagged A11Y-002 and A11Y-003, the trap (A11Y-001) was found manually.
`,
    files: [
      {
        path: "templates/issue-log.md",
        content: `# Accessibility Audit — [Site / Product]

**Standard:** WCAG 2.2 AA | **Date:** | **Pages/flows:** | **Browsers + AT:** NVDA x Chrome, VoiceOver x Safari | **Auditor:**

> This audit reports findings against WCAG 2.2 AA. It is not a legal certification of compliance.

## Summary
| Severity | Count |
|---|---|
| Critical | |
| Serious | |
| Moderate | |
| Minor | |

Top themes:
1.
2.
3.

## Issue log
| ID | Page / component | WCAG SC | Severity | Users affected | Problem | Fix | Status |
|---|---|---|---|---|---|---|---|
| A11Y-001 | | 2.4.7 Focus Visible (AA) | Serious | Keyboard users | | | Open |

## New in WCAG 2.2 — explicit results
| SC | Result | Notes |
|---|---|---|
| 2.4.11 Focus Not Obscured (Minimum) | | |
| 2.5.7 Dragging Movements | | |
| 2.5.8 Target Size (Minimum) | | |
| 3.2.6 Consistent Help | | |
| 3.3.7 Redundant Entry | | |
| 3.3.8 Accessible Authentication (Minimum) | | |

## CI regression setup

## Accessibility statement (draft)
- Commitment and standard
- Known limitations and workarounds
- Contact for accessibility feedback and expected response time
- Date of last review
`,
      },
      {
        path: "tests/a11y.spec.ts",
        content: `import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdirSync, writeFileSync } from "node:fs";

/**
 * Automated WCAG scan. Run: npx playwright test tests/a11y.spec.ts
 * Requires: npm i -D @playwright/test @axe-core/playwright && npx playwright install
 * Set baseURL in playwright.config.ts (or BASE_URL env var).
 */
const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";

const PAGES: { name: string; path: string }[] = [
  { name: "home", path: "/" },
  { name: "pricing", path: "/pricing" },
  { name: "login", path: "/login" },
];

/** Interactive states to scan in addition to the default page state. */
const STATES: { name: string; path: string; setup: (page: Page) => Promise<void> }[] = [
  {
    name: "mobile-menu-open",
    path: "/",
    setup: async (page) => {
      await page.setViewportSize({ width: 375, height: 800 });
      const toggle = page.getByRole("button", { name: /menu/i });
      if (await toggle.count()) await toggle.first().click();
    },
  },
];

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function scan(page: Page, name: string) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  mkdirSync("a11y-results", { recursive: true });
  writeFileSync(\`a11y-results/\${name}.json\`, JSON.stringify(results, null, 2));
  const summary = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.length,
    targets: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
  }));
  if (summary.length) console.table(summary);
  console.log(\`\${name}: \${results.violations.length} violations, \${results.incomplete.length} need manual review\`);
  return results;
}

for (const p of PAGES) {
  test(\`a11y: \${p.name}\`, async ({ page }) => {
    await page.goto(BASE_URL + p.path);
    await page.waitForLoadState("networkidle");
    const results = await scan(page, p.name);
    expect(results.violations, "axe violations").toEqual([]);
  });
}

for (const s of STATES) {
  test(\`a11y state: \${s.name}\`, async ({ page }) => {
    await page.goto(BASE_URL + s.path);
    await s.setup(page);
    const results = await scan(page, s.name);
    expect(results.violations, "axe violations").toEqual([]);
  });
}

test("keyboard: first Tab reaches a skip link or main navigation", async ({ page }) => {
  await page.goto(BASE_URL + "/");
  await page.keyboard.press("Tab");
  const focused = page.locator(":focus");
  await expect(focused).toBeVisible();
  const text = (await focused.textContent())?.trim() ?? "";
  console.log(\`First focused element: "\${text}"\`);
});
`,
      },
    ],
  },
  {
    slug: "core-web-vitals-optimizer",
    title: "Core Web Vitals Performance Optimizer",
    category: "frontend",
    tagline: "Get LCP, INP and CLS into the green with field data, root-cause attribution and targeted fixes.",
    description: "Diagnoses and fixes web performance using Core Web Vitals: reads field data (CrUX, RUM) vs lab data, attributes slow LCP, INP and CLS to concrete causes with the web-vitals attribution build, and applies fixes for images, fonts, JavaScript, hydration, third parties and layout shifts, plus Lighthouse CI budgets to prevent regressions. Use when the user asks to speed up a site, fix Core Web Vitals, improve a Lighthouse or PageSpeed score, or reduce bundle size.",
    tools: ["Lighthouse","PageSpeed Insights","Chrome DevTools","web-vitals","Lighthouse CI"],
    tags: ["performance","core web vitals","lcp","inp","cls","lighthouse"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Field vs lab baseline per template (p75 LCP, INP, CLS)",
      "RUM snippet with attribution sent to your analytics endpoint",
      "Root-cause list per metric with evidence",
      "Ranked fix plan with expected impact and effort",
      "Lighthouse CI config with performance budgets",
    ],
    examplePrompts: [
      "Our product pages fail LCP on mobile — find out why and fix it",
      "INP is 400ms on our dashboard, help me find the slow interactions",
      "Set up performance budgets in CI so bundles stop growing",
    ],
    publishedAt: "2026-04-14",
    body: `# Core Web Vitals Performance Optimizer

Optimize for real users, not for a lab score. Start from field data at the 75th percentile, attribute each slow metric to a cause, fix the biggest cause first, and lock the gains with budgets.

## Targets (good thresholds at p75)
- **LCP** (Largest Contentful Paint) ≤ 2.5 s
- **INP** (Interaction to Next Paint) ≤ 200 ms
- **CLS** (Cumulative Layout Shift) ≤ 0.1

## When to use
- Search Console's Core Web Vitals report or PageSpeed Insights shows "Poor"/"Needs improvement".
- The site feels slow, janky or jumps while loading.
- Bundle sizes are growing and nobody notices until users complain.

## Inputs to gather
1. URLs for each page template (home, listing, product/article, dashboard).
2. Field data access: Search Console, CrUX (via PageSpeed Insights or the CrUX API/BigQuery), or an existing RUM tool.
3. Framework and rendering mode (Next.js SSR/SSG, SPA, WordPress...), CDN, image pipeline.
4. Third-party scripts list (analytics, tag manager, chat, A/B testing, ads).

## Workflow
1. **Baseline field vs lab.** For each template record p75 LCP/INP/CLS from field data and a Lighthouse mobile run (throttled). Field data decides priorities; lab data reproduces problems. If field data is missing (low traffic), add RUM first.
2. **Add RUM with attribution.** Install \`web-vitals\` and use \`scripts/rum-vitals.ts\`: it reports each metric with its attribution (LCP element and sub-parts, INP interaction target and phases, CLS largest shift source) to your endpoint via \`navigator.sendBeacon\`. Collect at least a few days of data.
3. **LCP diagnosis** — split into 4 sub-parts (attribution provides them): TTFB, resource load delay, resource load duration, element render delay.
   - High TTFB (> ~800 ms): CDN caching, static generation/ISR, edge rendering, database query time, avoid redirect chains.
   - Load delay: LCP image not discoverable in initial HTML (CSS background, JS-inserted, lazy-loaded) → use an \`<img>\` in HTML with \`fetchpriority="high"\`, never \`loading="lazy"\` on the LCP image; preload if discovered late.
   - Load duration: serve AVIF/WebP, correct \`srcset\`/\`sizes\`, compress hero images (aim ≤ ~100–200 KB on mobile).
   - Render delay: render-blocking CSS/JS, web fonts hiding text (\`font-display: swap\` or optional + preload with fallback metric overrides), client-side rendering of the hero (render it on the server).
4. **INP diagnosis** — attribution gives input delay, processing duration, presentation delay and the interaction target.
   - Input delay: long tasks during load (hydration, third parties) → code-split, defer non-critical JS, \`requestIdleCallback\` for analytics.
   - Processing: heavy event handlers → do the minimum to update UI, then yield (\`await scheduler.yield()\` where supported, or \`setTimeout(0)\` fallback); move work to Web Workers; debounce input-driven work; use React \`useTransition\`/\`useDeferredValue\` for expensive re-renders; virtualize long lists.
   - Presentation delay: huge DOM (> ~1,500 nodes is a warning sign), layout thrashing, expensive CSS; use \`content-visibility: auto\` for off-screen sections.
5. **CLS diagnosis.** Attribution gives the shifting element.
   - Images/iframes/ads without dimensions → \`width\`/\`height\` or \`aspect-ratio\`; reserve ad slots.
   - Web font swaps → \`size-adjust\`/\`ascent-override\` fallback metrics (Next.js \`next/font\` does this automatically).
   - Content injected above existing content (banners, cookie bars) → overlay or reserve space.
   - Animations of \`top/left/height\` → use \`transform\`.
6. **JavaScript diet.** Analyze bundles (\`@next/bundle-analyzer\`, \`vite-bundle-visualizer\`, source-map-explorer). Common wins: replace moment/lodash full imports, dynamic-import heavy widgets (charts, editors, maps, 3D), remove unused polyfills, push work to the server (React Server Components), audit third parties — load via \`async\`/\`defer\`, after interaction, or through a facade (e.g. click-to-load video embeds).
7. **Prioritize** with a table: Fix | Metric | Templates affected | Expected impact (high/med/low, with reasoning) | Effort. Fix the top 3, measure, iterate. Do not promise specific score gains.
8. **Lock it in.** Add Lighthouse CI with \`config/lighthouserc.json\` budgets (performance score, LCP, TBT as INP lab proxy, CLS, total JS bytes). Fail PRs that regress.

## Output format
\`\`\`
## Baseline (Template | Field p75 LCP/INP/CLS | Lab LCP/TBT/CLS | Source)
## Root causes per metric (evidence: attribution data, trace screenshots/notes)
## Fix plan (ranked table)
## Code changes (diffs)
## Monitoring: RUM + Lighthouse CI budgets
## Expected vs measured (fill after deploy)
\`\`\`

## Quality checklist
- Decisions are based on p75 field data where available, not a single Lighthouse run.
- Each fix links to a measured cause (attribution or trace), not a generic best-practice list.
- LCP image is in initial HTML, not lazy-loaded, has \`fetchpriority="high"\` and correct \`sizes\`.
- No layout shift from fonts, images or injected banners.
- Budgets in CI; RUM running in production.

## Pitfalls to avoid
- Chasing a 100 Lighthouse score while field INP is poor (Lighthouse cannot measure INP; TBT is only a proxy).
- Preloading too many resources — each preload competes with the LCP resource.
- Lazy-loading everything, including above-the-fold images.
- Testing only on a fast desktop; use mobile throttling and a mid-range Android device if possible.
- Optimizing a template that gets 1% of traffic first.

## Example
Input: "Product pages fail LCP on mobile in Search Console." RUM (via \`rum-vitals.ts\`) for 5 days on \`/products/[slug]\`.

Start of output:
> | Template | Field p75 LCP / INP / CLS | Lab (Lighthouse mobile) | Source |
> |---|---|---|---|
> | Product | 3.9 s / 180 ms / 0.04 | LCP 5.1 s, TBT 420 ms | CrUX via PSI + RUM |
>
> **Root cause (LCP):** attribution shows the LCP element is \`img.hero\` with *resource load delay* as the largest sub-part at p75 — the image URL is only discovered after the gallery script hydrates (it sets \`src\` from JSON). TTFB is fine.
> **Fix 1:** render the first gallery image as a plain \`<img>\` in server HTML with \`fetchpriority="high"\`, correct \`sizes="(max-width: 768px) 100vw, 50vw"\` and AVIF/WebP \`srcset\`; keep \`loading="lazy"\` only for thumbnails 2+.
> **Expected impact:** high on this template (it removes the largest sub-part), measured after deploy against the same RUM p75 — no promised score.
`,
    files: [
      {
        path: "config/lighthouserc.json",
        content: `{
  "ci": {
    "collect": {
      "url": ["http://localhost:3000/", "http://localhost:3000/pricing"],
      "numberOfRuns": 3,
      "startServerCommand": "npm run start",
      "settings": { "preset": "perf" }
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }],
        "total-blocking-time": ["warn", { "maxNumericValue": 200 }],
        "resource-summary:script:size": ["warn", { "maxNumericValue": 300000 }],
        "unused-javascript": ["warn", { "maxLength": 0 }]
      }
    },
    "upload": { "target": "filesystem", "outputDir": ".lighthouseci/reports" }
  }
}
`,
      },
      {
        path: "scripts/rum-vitals.ts",
        content: `/**
 * Real-user Core Web Vitals reporting with attribution.
 * npm i web-vitals
 * Import once on the client (e.g. in a root client component or entry file):
 *   import { initVitals } from "./rum-vitals";
 *   initVitals("/api/vitals");
 */
import { onCLS, onINP, onLCP, onFCP, onTTFB, type Metric } from "web-vitals/attribution";

type Payload = Record<string, string | number | null | undefined>;

function attributionFor(metric: Metric): Payload {
  switch (metric.name) {
    case "LCP": {
      const a = (metric as import("web-vitals/attribution").LCPMetricWithAttribution).attribution;
      return {
        target: a.target ?? null,
        url: a.url ?? null,
        ttfb: Math.round(a.timeToFirstByte),
        loadDelay: Math.round(a.resourceLoadDelay),
        loadDuration: Math.round(a.resourceLoadDuration),
        renderDelay: Math.round(a.elementRenderDelay),
      };
    }
    case "INP": {
      const a = (metric as import("web-vitals/attribution").INPMetricWithAttribution).attribution;
      return {
        target: a.interactionTarget,
        type: a.interactionType,
        inputDelay: Math.round(a.inputDelay),
        processing: Math.round(a.processingDuration),
        presentation: Math.round(a.presentationDelay),
        loadState: a.loadState,
      };
    }
    case "CLS": {
      const a = (metric as import("web-vitals/attribution").CLSMetricWithAttribution).attribution;
      return { target: a.largestShiftTarget ?? null, shiftValue: a.largestShiftValue ?? null, loadState: a.loadState ?? null };
    }
    default:
      return {};
  }
}

export function initVitals(endpoint: string): void {
  const send = (metric: Metric) => {
    const body = JSON.stringify({
      name: metric.name,
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      rating: metric.rating,
      id: metric.id,
      navigationType: metric.navigationType,
      page: location.pathname,
      connection: (navigator as Navigator & { connection?: { effectiveType?: string } }).connection?.effectiveType ?? null,
      ...attributionFor(metric),
    });
    if (!(navigator.sendBeacon && navigator.sendBeacon(endpoint, body))) {
      fetch(endpoint, { body, method: "POST", keepalive: true, headers: { "content-type": "application/json" } });
    }
  };
  onLCP(send);
  onINP(send);
  onCLS(send);
  onFCP(send);
  onTTFB(send);
}
`,
      },
    ],
  },
  {
    slug: "threejs-r3f-scene-builder",
    title: "Three.js & React Three Fiber Scene Builder",
    category: "frontend",
    tagline: "Build fast, beautiful 3D web scenes in React — hero canvases, product viewers and scroll stories at 60 fps.",
    description: "Designs and implements 3D web experiences with Three.js and React Three Fiber plus drei: hero scenes, GLB product viewers, scroll-driven camera stories and shader backgrounds, with asset optimization (gltf-transform, Draco/Meshopt, KTX2), adaptive performance, accessibility fallbacks and SSR-safe loading in Next.js. Use when the user wants a Three.js or R3F scene, 3D hero section, interactive product viewer, WebGL background, or needs to fix a slow or janky 3D page.",
    tools: ["Three.js","React Three Fiber","drei","gltf-transform","Blender","Next.js"],
    tags: ["threejs","react three fiber","webgl","3d","drei","creative coding"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Scene architecture (camera, lights, materials, interaction) for the brief",
      "Production R3F component with adaptive DPR and Suspense loading",
      "Asset optimization commands for GLB models and textures",
      "Performance budget (draw calls, triangles, texture memory) and checks",
      "Reduced-motion and no-WebGL fallbacks",
    ],
    examplePrompts: [
      "Build a 3D hero with floating glass shapes that react to the mouse for my Next.js landing page",
      "Make a product viewer for this sneaker GLB with orbit, hotspots and AR-ready export",
      "My R3F scene drops to 20 fps on mobile — optimize it",
    ],
    publishedAt: "2026-05-06",
    body: `# Three.js & React Three Fiber Scene Builder

Ship 3D that feels premium and stays fast: a clear art direction, a tight performance budget, optimized assets, and graceful fallbacks. A beautiful scene that stutters on a mid-range phone is a failed scene.

## When to use
- 3D hero sections, animated backgrounds, product configurators/viewers, data or scroll-driven 3D stories.
- Integrating GLB/GLTF models from Blender into a React/Next.js app.
- Fixing low frame rates, long load times or memory crashes in WebGL pages.

## Inputs to gather
1. Purpose and placement (full-screen hero, section, modal viewer) and the desired feeling (calm, playful, technical, luxurious).
2. Assets: GLB models (poly count, texture sizes), brand colors, HDRI preference.
3. Interaction: mouse parallax, orbit, scroll-linked, click hotspots, configurator options.
4. Stack versions: React (R3F v9 pairs with React 19; v8 with React 18), Next.js, drei.
5. Target devices; mobile share of traffic.

## Performance budget (defaults for a hero on mid-range mobile)
- Draw calls < 100 (check \`gl.info.render.calls\`), triangles < ~300k on screen.
- Texture memory: prefer 1K–2K textures, KTX2/Basis compressed; avoid 4K unless it is the product itself.
- GLB download < ~2–3 MB for the hero (Draco or Meshopt compressed).
- Device pixel ratio clamped \`dpr={[1, 2]}\` and lowered adaptively.
- 60 fps target on desktop; stable 30+ fps on mid-range mobile; pause rendering when off-screen.

## Workflow
1. **Art direction in 5 lines:** camera (focal length, framing), lighting (HDRI environment + 1 key light), materials (physical, glass/transmission, toon, matcap), motion (idle float, response to pointer), post-processing (bloom, vignette — use sparingly; each pass costs a full-screen render).
2. **Asset pipeline.**
   - From Blender: apply transforms, merge meshes that share a material, bake lighting/AO for static scenes, export GLB.
   - Optimize: \`npx @gltf-transform/cli optimize in.glb out.glb --compress draco --texture-compress webp\` (or \`--compress meshopt\`; KTX2 via \`--texture-compress ktx2\` requires the KTX-Software toolkit installed). Check the result with \`npx @gltf-transform/cli inspect out.glb\`.
   - Generate a typed component with \`npx gltfjsx out.glb --types --transform\` when you need per-node control.
3. **Scene structure** (see \`components/HeroScene.tsx\`):
   - \`<Canvas>\` with \`dpr\`, \`camera\`, \`gl={{ antialias: true, powerPreference: "high-performance" }}\`, \`frameloop="demand"\` for static viewers (call \`invalidate()\` on change) or \`"always"\` for continuous animation.
   - \`<Suspense>\` with a lightweight fallback; \`useGLTF.preload(url)\` at module level.
   - \`<Environment preset="city" />\` or a custom small HDRI for reflections; \`<ContactShadows>\` or baked shadows instead of real-time shadow maps when possible.
   - \`<PerformanceMonitor>\` + \`<AdaptiveDpr pixelated={false} />\` to degrade gracefully.
4. **Animation.** Use \`useFrame((state, delta) => ...)\` and multiply by \`delta\` (frame-rate independent). Never call \`setState\` in \`useFrame\`; mutate refs. Damp values for smooth pointer follow (\`THREE.MathUtils.damp\` or \`maath/easing\`). For scroll stories use drei's \`<ScrollControls>\` + \`useScroll()\`.
5. **Interaction.** Pointer events on meshes (\`onPointerOver\`, \`onClick\`) with cursor changes; for hotspots use drei \`<Html>\` with real focusable buttons and labels.
6. **Next.js integration.** The canvas is a client component; load it with \`next/dynamic(() => import("./HeroScene"), { ssr: false })\` from a client wrapper, render a static poster image (same framing) as the SSR fallback so LCP is not blocked by WebGL.
7. **Lifecycle.** Pause when off-screen (IntersectionObserver toggling \`frameloop\`), dispose custom geometries/materials/textures on unmount (R3F disposes objects it creates declaratively; manual \`new THREE.*\` objects are yours).
8. **Accessibility & fallbacks.** Respect \`prefers-reduced-motion\` (stop idle animation, keep a static composition). Provide a text alternative for meaningful 3D content. Detect missing WebGL and show the poster. The canvas must not trap scroll or focus.
9. **Profile.** Use \`r3f-perf\` or \`stats-gl\` in development; check draw calls, triangles, and GPU frame time. Typical fixes: instancing (\`<Instances>\`/\`InstancedMesh\`) for repeated objects, merging geometries, lowering shadow map size, removing post-processing, reducing transmission samples, LOD with drei \`<Detailed>\`.

## Output format
\`\`\`
## Art direction (5 lines)
## Asset plan + optimization commands
## Component code (scene + wrapper + fallback)
## Performance budget & measured numbers
## Accessibility / fallback behavior
## Next steps (polish ideas ranked by cost)
\`\`\`

## Quality checklist
- No React state updates inside \`useFrame\`; all animation delta-based.
- Canvas lazy-loaded; LCP element is HTML (poster or headline), not the canvas.
- DPR clamped, adaptive performance enabled, rendering paused off-screen.
- Models compressed; no texture over 2K without reason.
- Reduced-motion respected; no-WebGL fallback exists.
- Draw calls and triangles measured against budget.

## Pitfalls to avoid
- Real-time shadows from multiple lights on mobile — bake or fake them.
- Creating geometries/materials inside the render function without \`useMemo\` (recreated every render).
- Huge uncompressed GLBs straight from a marketplace.
- Bloom on everything; it flattens contrast and costs a full-screen pass.
- Letting the canvas capture wheel events so the page cannot scroll.

## Example
Input: "3D hero with floating glass shapes reacting to the mouse, Next.js 16, 60% mobile traffic."

Start of output:
> **Art direction:** 40° FOV, camera at z 4.2, shapes framed in the right 55% so the headline (the LCP element) stays clear · \`Environment preset="city"\` + one key light · transmission glass on desktop, \`meshPhysicalMaterial\` clearcoat fallback when \`PerformanceMonitor\` declines · slow float, damped pointer parallax · no post-processing.
>
> **Budget (computed, then confirm with \`r3f-perf\`):** 2 meshes ≈ 7.8k triangles (TorusKnot 160×24 segments ≈ 7.7k + icosahedron detail 1 = 80) — far under the 300k budget; the cost driver is \`MeshTransmissionMaterial\`, which re-renders the scene into a buffer each frame → samples 8 → 4 and resolution 512 → 256 when \`PerformanceMonitor\` declines; DPR [1, 2] adaptive.
>
> **Wrapper:** \`const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => <Image src="/hero-poster.avif" priority alt="" ... /> })\` inside a client component; the poster is the same framing so the swap is invisible.
>
> **Reduced motion:** \`Float\` speed 0 and parallax target 0; composition unchanged.
`,
    files: [
      {
        path: "components/HeroScene.tsx",
        content: `"use client";

/**
 * Floating glass shapes hero for React Three Fiber v9 + drei v10 (React 19).
 * npm i three @react-three/fiber @react-three/drei
 * In Next.js, import this file with next/dynamic and { ssr: false } from a client component,
 * and render a static poster image as the loading fallback.
 */
import { Suspense, useMemo, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  AdaptiveDpr,
  ContactShadows,
  Environment,
  Float,
  MeshTransmissionMaterial,
  PerformanceMonitor,
} from "@react-three/drei";

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function Shapes({ reduced, quality }: { reduced: boolean; quality: number }) {
  const group = useRef<THREE.Group>(null);
  const torus = useMemo(() => new THREE.TorusKnotGeometry(0.7, 0.24, 160, 24), []);
  const ico = useMemo(() => new THREE.IcosahedronGeometry(0.6, 1), []);

  useEffect(() => () => { torus.dispose(); ico.dispose(); }, [torus, ico]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    // Pointer parallax, frame-rate independent damping
    const targetY = reduced ? 0 : state.pointer.x * 0.4;
    const targetX = reduced ? 0 : -state.pointer.y * 0.25;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, delta);
  });

  const samples = quality > 0.7 ? 8 : 4;

  return (
    <group ref={group}>
      <Float speed={reduced ? 0 : 1.4} rotationIntensity={reduced ? 0 : 0.6} floatIntensity={reduced ? 0 : 0.8}>
        <mesh geometry={torus} position={[-1.1, 0.2, 0]}>
          <MeshTransmissionMaterial
            samples={samples}
            resolution={quality > 0.7 ? 512 : 256}
            thickness={0.6}
            roughness={0.08}
            chromaticAberration={0.04}
            anisotropy={0.2}
            color="#c4b5fd"
          />
        </mesh>
      </Float>
      <Float speed={reduced ? 0 : 1.1} rotationIntensity={reduced ? 0 : 0.4} floatIntensity={reduced ? 0 : 0.6}>
        <mesh geometry={ico} position={[1.2, -0.1, -0.3]}>
          <meshPhysicalMaterial color="#22d3ee" roughness={0.15} metalness={0.1} clearcoat={1} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  const [quality, setQuality] = useState(1);
  const [visible, setVisible] = useState(true);
  const wrapper = useRef<HTMLDivElement>(null);

  // Pause rendering when the canvas is off-screen
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapper} className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 4.2], fov: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      >
        <PerformanceMonitor onIncline={() => setQuality(1)} onDecline={() => setQuality(0.5)} />
        <AdaptiveDpr pixelated={false} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} />
        <Suspense fallback={null}>
          <Shapes reduced={reduced} quality={quality} />
          <Environment preset="city" />
        </Suspense>
        <ContactShadows position={[0, -1.3, 0]} opacity={0.35} scale={8} blur={2.5} far={3} />
      </Canvas>
    </div>
  );
}
`,
      },
    ],
  },
  {
    slug: "motion-animation-designer",
    title: "Motion UI Animation Designer",
    category: "frontend",
    tagline: "Purposeful, buttery micro-interactions and page transitions with Motion for React — accessible and 60 fps.",
    description: "Designs and implements UI animation with Motion for React (formerly Framer Motion) and modern CSS: motion tokens, enter/exit and layout animations, shared-element transitions, scroll-linked effects, gestures, stagger choreography and View Transitions, all GPU-friendly and respecting reduced-motion. Use when the user asks to animate a React UI, add micro-interactions, page or route transitions, scroll animations, or make an interface feel more polished and alive.",
    tools: ["Motion","React","CSS","View Transitions API","Chrome DevTools"],
    tags: ["animation","motion","framer motion","micro-interactions","react","ux"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Motion token set (durations, easings, springs)",
      "Reusable variants and components (fade-up, stagger, modal, toast)",
      "Layout and shared-element transitions for lists and cards",
      "Scroll-linked reveal and progress effects",
      "Reduced-motion and performance verification notes",
    ],
    examplePrompts: [
      "Add tasteful animations to my pricing page and card grid with Motion",
      "Animate this modal and toast system in React",
      "Make my tabs underline slide between items like Linear's UI",
    ],
    publishedAt: "2026-06-02",
    body: `# Motion UI Animation Designer

Animation should explain, not decorate: show where something came from, where it went, and what changed. Every motion in this skill has a purpose, a token, and a reduced-motion alternative.

## When to use
- Adding micro-interactions (buttons, toggles, tabs, hover cards) or enter/exit animations.
- Page/route transitions, shared-element transitions (card → detail).
- Scroll-linked reveals, progress bars, parallax.
- An interface feels static or "cheap" and the user wants polish.

## Inputs to gather
1. Stack: React version, framework (Next.js App Router, Vite), and whether \`motion\` is installed (\`npm i motion\`; import from \`"motion/react"\`; older code imports \`framer-motion\`).
2. Brand personality: calm/precise (short, ease-out), playful (springs with slight bounce), luxurious (slower, long ease-out).
3. Components/pages to animate and any reference sites.
4. Performance constraints (low-end devices, long lists).

## Motion tokens (defaults)
- Durations: micro 120–150 ms (hover, press), small 200–250 ms (dropdowns, toasts), medium 300–400 ms (modals, page sections), large 500–700 ms (hero choreography only).
- Easing: enter with ease-out \`[0.16, 1, 0.3, 1]\`; exit faster with ease-in \`[0.4, 0, 1, 1]\`, about 20–30% shorter than enter.
- Springs: UI default \`{ type: "spring", stiffness: 400, damping: 30 }\`; gentle \`{ stiffness: 200, damping: 26 }\`; avoid visible bounce on functional UI.
- Distance: translate 4–16 px for reveals, not 100 px.
See \`lib/motion-presets.tsx\` for ready tokens, variants and components.

## Workflow
1. **Inventory moments.** List interactions and classify: feedback (press, toggle), state change (tabs, accordions), entrance/exit (modals, toasts, list items), navigation (routes), and storytelling (hero, scroll). Only storytelling gets long or elaborate motion.
2. **Animate only cheap properties:** \`transform\` (x, y, scale, rotate) and \`opacity\`; \`filter: blur\` sparingly. Avoid animating \`width/height/top/left/box-shadow\` directly — use \`layout\` animations or scale/opacity tricks.
3. **Enter/exit.** Wrap conditionally rendered elements in \`<AnimatePresence>\`; give children stable \`key\`s; use \`mode="wait"\` for swaps, \`mode="popLayout"\` for list removals. Exit animations need the element to be a direct child of \`AnimatePresence\`.
4. **Layout animations.** Add \`layout\` to elements that change size/position (expanding cards, reordering lists, filtering grids). For a sliding tab indicator, render one \`motion.span\` with the same \`layoutId\` under the active tab. Wrap independent groups in \`<LayoutGroup>\`. Use \`layout="position"\` when only position should animate (prevents text distortion).
5. **Stagger.** Parent variant with \`transition: { staggerChildren: 0.04–0.06, delayChildren: 0.05 }\`; cap total stagger under ~400 ms — beyond 8–10 items, stagger only the first visible ones.
6. **Gestures.** \`whileHover={{ y: -2 }}\`, \`whileTap={{ scale: 0.97 }}\` for buttons/cards; \`drag\` with \`dragConstraints\` and \`dragElastic\` for sheets/carousels; ensure keyboard alternatives exist for drag-only interactions.
7. **Scroll.** Reveal with \`whileInView\` + \`viewport={{ once: true, amount: 0.3 }}\`; linked effects with \`useScroll\` + \`useTransform\` (e.g. progress bar \`scaleX\`). Prefer CSS scroll-driven animations (\`animation-timeline: view()\`) for simple reveals where browser support is acceptable for the audience, with a non-animated fallback.
8. **Route transitions.** For same-document transitions, the View Transitions API (\`document.startViewTransition\`) is the native option; in React frameworks, check current support (React's \`<ViewTransition>\` component and Next.js integration have been evolving — verify against installed versions). Otherwise animate the page content with \`AnimatePresence\` keyed by pathname in a client template.
9. **Reduced motion.** Wrap the app in \`<MotionConfig reducedMotion="user">\` so transform animations are disabled for users who prefer reduced motion while opacity fades remain. For bespoke effects check \`useReducedMotion()\` and swap to a crossfade or no animation. Never autoplay large parallax for these users.
10. **Verify performance.** DevTools Performance panel: no long tasks during animation, no layout/paint storms; use the Rendering tab "Paint flashing". Test at 4x CPU throttle. Ensure animations don't delay interaction (buttons respond instantly; animation runs alongside).

## Output format
\`\`\`
## Motion inventory (moment | purpose | token | technique)
## Tokens & presets (code)
## Component changes (diffs)
## Reduced-motion behavior per moment
## Performance check notes
\`\`\`

## Quality checklist
- Every animation has a functional purpose stated in the inventory.
- Only transform/opacity animated, or layout animations used deliberately.
- Exits are faster than entrances; nothing blocks input.
- \`MotionConfig reducedMotion="user"\` (or equivalent) in place.
- Stagger totals under ~400 ms; no animation over 700 ms in functional UI.
- No layout shift introduced (reserve space for elements that animate in).

## Pitfalls to avoid
- Animating everything on page load — users wait for content to stop moving.
- Bouncy springs on serious UI (finance dashboards, forms).
- \`AnimatePresence\` exits not firing because the key changes on a parent or the child isn't a direct descendant.
- Scroll-jacking (overriding native scroll speed).
- Using JS animation for simple hover color transitions — CSS \`transition\` is cheaper.

## Example
Input: "Pricing page + feature card grid + a plan toggle (monthly/yearly). Brand: calm, precise."

Start of output:
> | Moment | Purpose | Token | Technique |
> |---|---|---|---|
> | Monthly/yearly toggle | Show which option is active | \`spring.snappy\` | Shared \`layoutId\` pill behind the active label |
> | Price change on toggle | Explain the value changed | \`duration.small\`, ease-out | \`AnimatePresence mode="popLayout"\`, old price exits up (y -8), new enters from below |
> | Feature cards on scroll | Reveal content in reading order | stagger 0.05, max 6 cards staggered | \`Stagger\` / \`StaggerItem\` with \`viewport={{ once: true, amount: 0.2 }}\` |
> | Card hover | Affordance | \`duration.micro\` | \`whileHover={{ y: -2 }}\` — no scale on text-heavy cards |
>
> Reduced motion: toggle pill and prices crossfade only; cards appear without translate (handled by \`MotionConfig reducedMotion="user"\`).
`,
    files: [
      {
        path: "lib/motion-presets.tsx",
        content: `"use client";

/**
 * Motion tokens, variants and small components for Motion for React.
 * npm i motion
 */
import { motion, AnimatePresence, MotionConfig, type Transition, type Variants } from "motion/react";
import type { ReactNode } from "react";

export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  in: [0.4, 0, 1, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const duration = { micro: 0.14, small: 0.22, medium: 0.34, large: 0.6 };

export const spring: Record<"ui" | "gentle" | "snappy", Transition> = {
  ui: { type: "spring", stiffness: 400, damping: 30 },
  gentle: { type: "spring", stiffness: 200, damping: 26 },
  snappy: { type: "spring", stiffness: 600, damping: 35 },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: duration.medium, ease: ease.out } },
  exit: { opacity: 0, y: 8, transition: { duration: duration.small, ease: ease.in } },
};

export const staggerParent = (stagger = 0.05, delay = 0.05): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: spring.ui },
  exit: { opacity: 0, scale: 0.98, transition: { duration: duration.small, ease: ease.in } },
};

/** Wrap your app once: disables transform animations for reduced-motion users. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Reveal a section when it scrolls into view (once). */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

/** Staggered grid/list: children should be <StaggerItem>. */
export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.ul className={className} variants={staggerParent()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      {children}
    </motion.ul>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.li className={className} variants={fadeUp} whileHover={{ y: -2 }} transition={spring.ui}>
      {children}
    </motion.li>
  );
}

/** Tabs with a sliding indicator using a shared layoutId. */
export function AnimatedTabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div role="tablist" className="relative flex gap-1">
      {tabs.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={active === t.id}
          onClick={() => onChange(t.id)}
          className="relative px-3 py-1.5 text-sm"
        >
          {active === t.id && (
            <motion.span layoutId="tab-indicator" className="absolute inset-0 -z-10 rounded-md bg-black/5 dark:bg-white/10" transition={spring.snappy} />
          )}
          {t.label}
        </button>
      ))}
    </div>
  );
}

/** Animated presence for a modal panel. Render inside a portal/dialog with focus management. */
export function ModalMotion({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div key="backdrop" className="fixed inset-0 z-50 grid place-items-center bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: duration.small }}>
          <motion.div key="panel" variants={scaleIn} initial="hidden" animate="show" exit="exit">
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
`,
      },
    ],
  },
  {
    slug: "react-form-ux-validation",
    title: "React Form UX & Validation",
    category: "frontend",
    tagline: "Forms people finish: smart validation timing, accessible errors, server actions and zero lost input.",
    description: "Designs and builds high-converting, accessible React forms: field reduction, layout and microcopy, validation timing rules, a single Zod schema shared by client and server, React 19 Server Actions with useActionState or React Hook Form, accessible error messaging, autofill attributes, multi-step flows and draft persistence. Use when the user builds a signup, checkout, onboarding or settings form, asks about form validation, or wants to raise form completion rates.",
    tools: ["React","Zod","React Hook Form","Next.js","TypeScript"],
    tags: ["forms","validation","zod","ux","accessibility","server actions"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Field audit with removals and merges",
      "Shared Zod schema for client and server",
      "Accessible form component with inline and summary errors",
      "Server Action with validation, auth and typed state",
      "Completion and error analytics events plan",
    ],
    examplePrompts: [
      "Build a signup form with Zod validation and a Next.js server action",
      "Our checkout form has a 60% drop-off — audit the UX",
      "Convert this multi-step onboarding into an accessible wizard that saves progress",
    ],
    publishedAt: "2026-06-29",
    body: `# React Form UX & Validation

The best form is the shortest one that still gets the job done, tells people what is wrong at the right moment, and never loses what they typed. Build validation once (a schema), run it on both sides, and make every error reachable by keyboard and screen reader.

## When to use
- Building signup, login, checkout, onboarding, contact or settings forms.
- Forms with high abandonment, confusing errors, or duplicated validation logic.
- Migrating forms to React 19 Actions / Next.js Server Actions.

## Inputs to gather
1. The form's goal and the fields currently required (and why each is needed).
2. Stack: React version, framework, existing form library (React Hook Form, Conform, TanStack Form, none).
3. Server constraints: uniqueness checks (email taken), rate limiting, auth.
4. Locale needs: names, addresses, phone formats, date formats.

## Workflow
1. **Field audit.** For each field ask: needed now, or can it be collected later/derived? Remove, defer or merge (one "Full name" instead of first/last unless required; infer city from postal code where reliable). Mark the few optional fields "(optional)" rather than asterisking everything required.
2. **Layout & microcopy.**
   - Single column; labels above inputs; group related fields with \`<fieldset>\`/\`<legend>\`.
   - Input width hints expected length (postal code narrow, address wide).
   - Correct input types and attributes: \`type="email"\`, \`inputMode="numeric"\`, \`autoComplete="email" | "given-name" | "postal-code" | "one-time-code" | "new-password" | "current-password"\`, \`enterKeyHint\`.
   - Hints under labels for format requirements before the user errs ("At least 12 characters").
   - Primary button names the action ("Create account"), not "Submit". Do not disable the submit button to signal invalid state — let users submit and show what's missing.
3. **Validation timing rules.**
   - Validate a field **on blur** the first time (don't scold while typing).
   - After a field has shown an error, re-validate **on change** so the error clears as soon as it is fixed.
   - Validate **everything on submit**; move focus to an error summary (or the first invalid field) and announce it.
   - Async checks (username/email availability) debounced 300–500 ms, and always re-checked on the server.
4. **One schema.** Define a Zod schema in a shared module; infer TypeScript types from it; use it on the client for instant feedback and in the server action as the source of truth. Normalize inputs (\`trim\`, lowercasing emails) in the schema.
5. **Server side** (see \`examples/signup-form.tsx\`): Server Action validates with \`safeParse\`, checks authorization/rate limits, performs the mutation, and returns a typed state \`{ ok, fieldErrors, formError, values }\`. On error, return submitted values so the form re-renders with input intact (never clear the form on error, and never echo passwords back).
6. **Client side.** \`useActionState(action, initialState)\` gives \`state\`, \`formAction\`, \`isPending\`. Show a pending label on the button ("Creating account…"), keep it enabled-but-guarded against double submit. For complex dynamic forms (field arrays, dependent fields, heavy client logic) use React Hook Form with \`zodResolver\` and still validate on the server.
7. **Accessible errors.**
   - Each input: \`aria-invalid="true"\` when invalid, \`aria-describedby\` pointing to hint and error IDs.
   - Error text specific and actionable ("Enter an email like name@example.com"), not "Invalid input".
   - Summary at the top with \`role="alert"\` (or focus it programmatically with \`tabIndex={-1}\`), linking to each field.
   - Don't rely on red color alone; include an icon/text.
8. **Multi-step forms.** Show progress ("Step 2 of 3"), validate per step, allow going back without losing data, persist drafts (sessionStorage or server draft) for long forms; put the hardest/most sensitive step last when possible.
9. **Security.** Rate-limit, CSRF protection is built into Server Actions' origin checks in Next.js but verify for custom endpoints; never trust client validation; generic error messages for login ("Email or password is incorrect").
10. **Measure.** Track \`form_start\`, \`field_error\` (field name + error type), \`form_submit\`, \`form_success\`, abandonment by last field touched. Fix the field with the most errors first.

## Output format
\`\`\`
## Field audit (Field | Keep/Remove/Defer/Merge | Reason)
## Schema (shared module)
## Server action
## Form component
## Error and hint copy table
## Analytics events
\`\`\`

## Quality checklist
- Every input has a visible \`<label>\`; placeholder is not the label.
- Errors appear on blur/submit, clear on fix, and are announced to screen readers.
- Server validates with the same schema; client validation is a convenience.
- Values survive server errors; passwords are not echoed.
- Correct \`autoComplete\` on all personal fields; paste allowed everywhere (including passwords and codes).
- Works without JavaScript for the basic path when using Server Actions with \`<form action>\`.

## Pitfalls to avoid
- Validating on every keystroke from the first character.
- Disabling submit until valid — users can't discover what's wrong.
- Splitting phone or date into multiple inputs without need.
- Error messages that blame ("You entered an invalid...") or are vague.
- Client-only validation for anything security-relevant.

## Example
Input: "Checkout form: first name, last name, email, confirm email, phone, company, address line 1/2, city, postcode, country, newsletter checkbox."

Start of output:
> | Field | Decision | Reason |
> |---|---|---|
> | First + last name | Merge → "Full name" (\`autocomplete="name"\`) | Only used for the shipping label |
> | Confirm email | Remove | Show the email back on the review step instead; re-typing hurts completion and blocks paste users |
> | Phone | Keep, optional — "(optional, for delivery issues)" | Carrier can use it; say why you ask |
> | Company | Defer (collapsed "Add company details") | Needed by under a tenth of buyers — check your own data |
> | City | Keep; prefill from postcode where your address API is reliable | Fewer keystrokes; user can still edit |
>
> Error copy: postcode → "Enter a postcode like SW1A 1AA" (not "Invalid format"); email → "Enter an email like name@example.com".
`,
    files: [
      {
        path: "examples/signup-form.tsx",
        content: `/**
 * Accessible signup form: shared Zod schema + Server Action + useActionState (React 19 / Next.js).
 * Split into three files in a real project:
 *   lib/schemas/signup.ts   (schema)
 *   app/signup/actions.ts   ("use server")
 *   app/signup/form.tsx     ("use client")
 * Shown together here for reference; adapt imports accordingly.
 */
import { useActionState, useId, useRef, useEffect, useState } from "react";
import { z } from "zod";

// ---------- lib/schemas/signup.ts ----------
export const SignupSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100, "Name must be 100 characters or fewer"),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter an email like name@example.com")),
  password: z.string().min(12, "Use at least 12 characters"),
});
export type SignupInput = z.infer<typeof SignupSchema>;
type FieldName = keyof SignupInput;

export type SignupState = {
  ok: boolean;
  fieldErrors: Partial<Record<FieldName, string[]>>;
  formError?: string;
  values: Partial<Pick<SignupInput, "name" | "email">>;
};
export const initialSignupState: SignupState = { ok: false, fieldErrors: {}, values: {} };

// ---------- app/signup/actions.ts ("use server") ----------
export async function signupAction(_prev: SignupState, formData: FormData): Promise<SignupState> {
  // "use server" goes at the top of the real actions file.
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  };
  const parsed = SignupSchema.safeParse(raw);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    return { ok: false, fieldErrors, values: { name: raw.name, email: raw.email } };
  }
  // Replace with your rate limiter, uniqueness check and user creation.
  const emailTaken = false;
  if (emailTaken) {
    return { ok: false, fieldErrors: { email: ["An account with this email already exists. Try signing in."] }, values: { name: raw.name, email: raw.email } };
  }
  return { ok: true, fieldErrors: {}, values: {} };
}

// ---------- app/signup/form.tsx ("use client") ----------
function Field({
  name, label, type = "text", autoComplete, hint, error, defaultValue, onBlur,
}: {
  name: FieldName; label: string; type?: string; autoComplete: string; hint?: string;
  error?: string; defaultValue?: string; onBlur?: (name: FieldName, value: string) => void;
}) {
  const id = useId();
  const hintId = hint ? \`\${id}-hint\` : undefined;
  const errorId = error ? \`\${id}-error\` : undefined;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {hint && <p id={hintId} className="text-sm text-muted">{hint}</p>}
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        onBlur={(e) => onBlur?.(name, e.currentTarget.value)}
        onChange={(e) => error && onBlur?.(name, e.currentTarget.value)}
        className="h-10 rounded-md border border-border bg-surface px-3 aria-[invalid=true]:border-danger"
      />
      {/* Always rendered so an error appearing on blur doesn't push the submit button away from the pointer. */}
      <p id={errorId ?? \`\${id}-error\`} className="min-h-5 text-sm text-danger">{error ? \`⚠ \${error}\` : ""}</p>
    </div>
  );
}

export function SignupForm() {
  const [state, formAction, isPending] = useActionState(signupAction, initialSignupState);
  const [clientErrors, setClientErrors] = useState<Partial<Record<FieldName, string>>>({});
  const summaryRef = useRef<HTMLDivElement>(null);

  const serverErrors = Object.fromEntries(
    Object.entries(state.fieldErrors).map(([k, v]) => [k, v?.[0]]),
  ) as Partial<Record<FieldName, string>>;
  const errors = { ...serverErrors, ...clientErrors };
  const errorEntries = Object.entries(errors).filter(([, v]) => v) as [FieldName, string][];

  const submittedWithErrors = !state.ok && Object.keys(state.fieldErrors).length > 0;
  useEffect(() => {
    // A new server verdict replaces stale blur results (a field validated as "ok" on the client
    // must not hide a server-only error such as "email already exists").
    setClientErrors({});
    if (submittedWithErrors) summaryRef.current?.focus();
  }, [state, submittedWithErrors]);

  // Validate a single field on blur, then live once it has an error.
  const validateField = (name: FieldName, value: string) => {
    const result = SignupSchema.shape[name].safeParse(value);
    setClientErrors((prev) => ({ ...prev, [name]: result.success ? undefined : result.error.issues[0]?.message }));
  };

  if (state.ok) return <p role="status">Account created — check your inbox to confirm your email.</p>;

  return (
    <form action={formAction} noValidate className="grid max-w-sm gap-4">
      {submittedWithErrors && errorEntries.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-md border border-danger p-3 text-sm">
          <p className="font-medium">Please fix {errorEntries.length === 1 ? "1 field" : \`\${errorEntries.length} fields\`}:</p>
          <ul className="list-disc pl-5">
            {errorEntries.map(([field, msg]) => <li key={field}>{msg}</li>)}
          </ul>
        </div>
      )}
      {state.formError && <p role="alert">{state.formError}</p>}
      <Field name="name" label="Full name" autoComplete="name" error={errors.name} defaultValue={state.values.name} onBlur={validateField} />
      <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} defaultValue={state.values.email} onBlur={validateField} />
      <Field name="password" label="Password" type="password" autoComplete="new-password" hint="At least 12 characters. Paste from your password manager is fine." error={errors.password} onBlur={validateField} />
      <button type="submit" aria-disabled={isPending} onClick={(e) => isPending && e.preventDefault()} className="h-10 rounded-md bg-primary px-4 font-medium text-primary-foreground">
        {isPending ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}
`,
      },
    ],
  },
  {
    slug: "playwright-e2e-test-engineer",
    title: "Playwright E2E Test Engineer",
    category: "frontend",
    tagline: "Reliable end-to-end tests that catch real regressions — no flaky sleeps, fast in CI, readable by humans.",
    description: "Plans and writes Playwright end-to-end test suites: picks critical user journeys, sets up config with projects, auth state reuse and web server, writes resilient tests with role-based locators and web-first assertions, mocks third-party network calls, adds visual and accessibility checks, and fixes flaky tests with a diagnostic playbook. Use when the user wants E2E tests, Playwright setup, CI test pipelines, or to fix flaky or slow browser tests.",
    tools: ["Playwright","GitHub Actions","TypeScript","Node.js"],
    tags: ["playwright","e2e testing","testing","ci","qa","flaky tests"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "Risk-ranked list of critical journeys to cover",
      "playwright.config.ts with projects, auth setup and web server",
      "Page-object-light test files using role locators",
      "Network mocking and test data strategy",
      "Flaky-test diagnosis with root cause and fix",
    ],
    examplePrompts: [
      "Set up Playwright for our Next.js app and cover signup, login and checkout",
      "This Playwright test fails 1 in 10 runs in CI — help me fix it",
      "Write E2E tests for our admin dashboard filters and CSV export",
    ],
    publishedAt: "2026-08-12",
    body: `# Playwright E2E Test Engineer

E2E tests are the most expensive tests you own: cover the journeys that make money or lose trust, make every test independent and deterministic, and treat a flaky test as a bug.

## When to use
- Setting up Playwright in a web project or CI pipeline.
- Covering critical flows (signup, login, checkout, onboarding, core CRUD).
- Debugging flaky or slow tests.

## Inputs to gather
1. App type and how to run it locally (command, port), framework.
2. Critical journeys and business risk; existing unit/integration tests (avoid duplicating them at E2E level).
3. Auth mechanism (cookie session, OAuth, magic link) and test accounts.
4. Test data strategy: seeded database, API fixtures, or production-like staging.
5. CI provider and browsers/devices that matter.

## Workflow
1. **Pick journeys by risk.** Score each candidate: business impact × likelihood of breaking × not covered elsewhere. Start with 5–10 journeys; one test per journey happy path plus the 1–2 most important failure paths (e.g. declined card, expired session).
2. **Configure** (\`playwright.config.ts\` at the project root; tests and \`auth.setup.ts\` in \`e2e/\`):
   - \`webServer\` to start the app; \`baseURL\`; \`fullyParallel: true\`; \`retries: 2\` only on CI (to surface flakiness in reports, not hide it).
   - \`trace: "on-first-retry"\`, \`screenshot: "only-on-failure"\`, \`video: "retain-on-failure"\`.
   - A \`setup\` project that logs in once and saves \`storageState\`; dependent projects reuse it.
   - Projects for Chromium plus Firefox/WebKit/mobile only if the audience needs them.
3. **Locators.** Prefer user-facing locators in this order: \`getByRole\` (with \`name\`), \`getByLabel\`, \`getByPlaceholder\`, \`getByText\`, \`getByTestId\` (for things with no accessible handle). Avoid CSS/XPath tied to layout or class names. If an element can't be found by role, that's often an accessibility bug — fix the markup.
4. **Assertions.** Use web-first assertions that auto-wait: \`await expect(locator).toBeVisible()\`, \`toHaveText\`, \`toHaveURL\`, \`toHaveCount\`. Never \`page.waitForTimeout()\` (fixed sleeps) except while debugging. Avoid \`expect(await locator.isVisible()).toBe(true)\` — it doesn't retry.
5. **Independence.** Each test creates its own data (via API or fixtures) with unique identifiers (e.g. \`test-\${Date.now()}-\${workerIndex}\` style), and doesn't depend on test order. Clean up via API or use disposable environments.
6. **Network control.** Mock third parties (payments in test mode, analytics, maps) with \`page.route()\`; keep your own backend real for true E2E, or mock it only for edge cases hard to reproduce (500 errors, slow responses). Use \`page.waitForResponse\` when an assertion depends on a specific request.
7. **Structure.** Small helpers or fixtures over deep page-object hierarchies: custom fixtures (\`test.extend\`) for authenticated pages, seeded users, and API clients. Use \`test.step()\` to label phases for readable reports.
8. **Extras where valuable.** Accessibility scans with \`@axe-core/playwright\` on key pages; visual snapshots (\`toHaveScreenshot\`) only for stable components, run in a single consistent environment (Docker/CI) to avoid font rendering diffs.
9. **CI.** Install browsers with \`npx playwright install --with-deps\`, shard large suites (\`--shard=1/4\`), upload the HTML report and traces as artifacts. Fail fast on \`test.only\` with \`forbidOnly: !!process.env.CI\`.
10. **Flaky test playbook.** Reproduce with \`--repeat-each=20\` and \`--workers\` matching CI. Open the trace. Typical causes and fixes:
    - Race with navigation/data load → assert on the resulting UI or \`toHaveURL\` instead of acting immediately.
    - Shared test data mutated by parallel tests → unique data per test.
    - Animations or toasts covering elements → wait for them to disappear or disable animations in test env.
    - Time/locale dependent code → set \`timezoneId\`/\`locale\` in config, use \`page.clock\` for time.
    - Third-party latency → mock it.
    Quarantine with \`test.fixme\` plus an issue link only as a last resort, with an owner.

## Output format
\`\`\`
## Journey coverage plan (Journey | Risk score | Tests | Data needs)
## Config (playwright.config.ts) + auth setup
## Test files
## Fixtures/helpers
## CI workflow snippet
## Flakiness notes (if debugging)
\`\`\`

## Quality checklist
- No fixed sleeps; all waits are web-first assertions or explicit response/URL waits.
- Locators are role/label based; test IDs only where justified.
- Tests pass with \`--repeat-each=10\` and in parallel.
- Auth via saved storage state, not UI login in every test.
- Failures produce traces and are diagnosable from the CI artifact alone.

## Pitfalls to avoid
- Testing everything E2E; push logic tests down to unit/integration level.
- Long tests covering five features — one failure hides the rest.
- Asserting on implementation details (class names, exact pixel positions).
- Using production third-party services in tests (real emails, real charges).
- Retries masking real bugs; review "flaky" reports weekly.

## Example
Input: "\`checkout.spec.ts\` fails about 1 run in 10 on CI with \`expect(locator).toContainText('1')\` timing out on the cart badge."

Start of output:
> **Reproduce:** \`npx playwright test e2e/checkout.spec.ts --repeat-each=20 --workers=2\` → 2/20 failures locally.
> **Trace:** the click on "Add to cart" happens while the product page is still hydrating; the button exists in server HTML but has no handler yet, so the click is lost and the badge stays at 0.
> **Fix:** wait for a signal that the page is interactive before acting — assert the add-to-cart button is enabled (render it with \`disabled\` until hydration), or wait for the product API response with \`page.waitForResponse("**/api/products/*")\` before clicking. Do not add \`waitForTimeout\`.
> **Done when:** \`--repeat-each=50\` passes locally with CI's worker count, and the test shows no retries in the CI flaky report for a week.
`,
    files: [
      {
        path: "e2e/auth.setup.ts",
        content: `import { test as setup, expect } from "@playwright/test";

const authFile = "e2e/.auth/user.json";

setup("authenticate", async ({ page }) => {
  const email = process.env.E2E_USER_EMAIL;
  const password = process.env.E2E_USER_PASSWORD;
  if (!email || !password) throw new Error("Set E2E_USER_EMAIL and E2E_USER_PASSWORD for the test account");

  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: /sign in|log in/i }).click();
  await expect(page).toHaveURL(/dashboard|account/);
  await page.context().storageState({ path: authFile });
});
`,
      },
      {
        path: "e2e/checkout.spec.ts",
        content: `import { test, expect } from "@playwright/test";

test.describe("checkout", () => {
  test.beforeEach(async ({ page }) => {
    // Keep third parties out of E2E: stub analytics and the payment provider's script.
    await page.route(/(google-analytics|googletagmanager|plausible)\\./, (route) => route.fulfill({ status: 204, body: "" }));
  });

  test("buyer can add an item and reach the payment step", async ({ page }) => {
    await test.step("open product", async () => {
      await page.goto("/products");
      await page.getByRole("link", { name: /starter kit/i }).first().click();
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });

    await test.step("add to cart", async () => {
      await page.getByRole("button", { name: /add to cart/i }).click();
      await expect(page.getByRole("status")).toContainText(/added/i);
      await expect(page.getByRole("link", { name: /cart/i })).toContainText("1");
    });

    await test.step("go to checkout", async () => {
      await page.getByRole("link", { name: /cart/i }).click();
      await page.getByRole("button", { name: /checkout/i }).click();
      await expect(page).toHaveURL(/checkout/);
      await expect(page.getByRole("heading", { name: /payment/i })).toBeVisible();
    });
  });

  test("shows a clear error when the order API fails", async ({ page }) => {
    await page.route("**/api/orders", (route) => route.fulfill({ status: 500, json: { error: "Internal error" } }));
    await page.goto("/cart");
    await page.getByRole("button", { name: /checkout/i }).click();
    await expect(page.getByRole("alert")).toContainText(/something went wrong|try again/i);
  });
});
`,
      },
      {
        path: "playwright.config.ts",
        content: `import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3000);
const baseURL = process.env.BASE_URL ?? \`http://localhost:\${PORT}\`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [["html", { open: "never" }], ["github"]] : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    locale: "en-US",
    timezoneId: "Europe/Paris",
  },
  projects: [
    { name: "setup", testMatch: /auth\\.setup\\.ts/ },
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], storageState: "e2e/.auth/user.json" },
      dependencies: ["setup"],
    },
    {
      name: "mobile-safari",
      use: { ...devices["iPhone 14"], storageState: "e2e/.auth/user.json" },
      dependencies: ["setup"],
    },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npm run build && npm run start",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
      },
});
`,
      },
    ],
  },
  {
    slug: "react-state-management-strategist",
    title: "React State Management Strategist",
    category: "frontend",
    tagline: "Put every piece of state in the right place: server cache, URL, form, local or global — and delete the rest.",
    description: "Designs the state architecture of React apps by classifying state (server cache, URL, form, local UI, global client, derived) and choosing the right tool for each: Server Components, TanStack Query, URL search params, useState/useReducer, Zustand or Context. Produces a migration plan off overgrown Redux or Context setups, with optimistic updates and cache invalidation patterns. Use when the user asks which state library to use, has prop drilling or re-render problems, or wants to simplify Redux.",
    tools: ["React","TanStack Query","Zustand","Next.js","nuqs"],
    tags: ["react","state management","tanstack query","zustand","redux","architecture"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: [
      "State inventory classified by kind and owner",
      "Tool decision per state kind with rationale",
      "Store and query key design with invalidation map",
      "Migration plan from Redux/Context in safe steps",
      "Re-render audit with fixes",
    ],
    examplePrompts: [
      "Our Redux store has 40 slices, mostly API data — how do we simplify?",
      "Should I use Zustand, Context or TanStack Query for this dashboard?",
      "Filters in our product list reset on refresh — fix the state design",
    ],
    publishedAt: "2026-10-07",
    body: `# React State Management Strategist

Most "state management" problems are classification problems. Server data treated as client state, URL state hidden in memory, and derived values stored separately create the bugs. Classify first; the tool choice follows.

## When to use
- Choosing a state approach for a new app or feature.
- A Redux/Context store that grew into a cache of API responses.
- Bugs: stale data, filters lost on refresh, back button not working, excessive re-renders, prop drilling.

## Inputs to gather
1. Framework (Next.js App Router, Remix/React Router, Vite SPA, React Native).
2. Current state tools and the main pain points.
3. Data sources, realtime needs (websockets, polling), offline requirements.
4. Team size and familiarity (affects how much structure is worth it).

## The six kinds of state (and their default homes)
| Kind | Examples | Default home |
|---|---|---|
| Server cache | users, products, orders | Server Components (RSC) for reads; TanStack Query/SWR for client-side fetching, polling, mutations |
| URL state | filters, sort, page, selected tab, search query | Search params (\`useSearchParams\`, or \`nuqs\` for typed params) |
| Form state | input values, validation, dirty flags | Native forms + Actions, or React Hook Form |
| Local UI state | open/closed, hover, step | \`useState\`/\`useReducer\` in the nearest component |
| Global client state | auth session snapshot, theme, cart (pre-checkout), editor document, feature-wide UI | Zustand (or Context for rarely changing values) |
| Derived | totals, filtered lists, permissions | Computed during render — never stored |

Decision rules:
- If it comes from the server and another user could change it, it is **server cache**, not global state.
- If a user would expect a shared link or the back button to restore it, it belongs in the **URL**.
- If it can be computed from other state, **compute it**.
- Lift state only to the lowest common ancestor; reach for global stores only when distant, unrelated components need it.
- Context is a dependency-injection tool, not a high-frequency store: every consumer re-renders when the value changes. Use it for theme, locale, current user, and for passing store instances.

## Workflow
1. **Inventory.** List every piece of state in the feature/app: name, kind, where it lives today, who reads/writes it, persistence needs. Flag mismatches (server data in Redux, URL-worthy state in useState, stored derived values).
2. **Server cache design** (if using TanStack Query):
   - Query key factory per resource: \`["products", "list", filters]\`, \`["products", "detail", id]\` — keys contain every input to the fetch.
   - \`staleTime\` per resource (static lists: minutes; live dashboards: seconds; default 0 refetches often). 
   - Mutations: \`onSuccess\` invalidates affected keys (\`queryClient.invalidateQueries({ queryKey: ["products"] })\`); optimistic updates with \`onMutate\` snapshot + rollback in \`onError\`, or the simpler variables-based optimistic UI.
   - In Next.js App Router: prefer RSC reads + Server Actions + \`revalidatePath/Tag\`; add TanStack Query only for client-heavy interactive areas (infinite scroll, polling, offline).
3. **URL state.** Move filters/sort/pagination to search params; parse and validate them (Zod or \`nuqs\` parsers) with defaults; update with \`router.replace\` (no history spam) for typing, \`push\` for deliberate navigation.
4. **Global client store** (see \`examples/cart-store.ts\`): small, domain-focused Zustand stores; components subscribe with selectors (\`useCart((s) => s.count)\`) to avoid unnecessary re-renders; actions live in the store; persistence via \`persist\` middleware only for what should survive reloads. In Next.js with SSR, avoid module-level singletons holding per-user data on the server — create the store per request/provider or keep it client-only.
5. **Re-render audit.** Use React DevTools Profiler ("Highlight updates"). Fixes: selectors instead of whole-store subscriptions, split contexts by update frequency, move state down, pass children to avoid re-rendering static subtrees, \`useDeferredValue\` for expensive filtered lists. The React Compiler (if enabled) removes much manual memoization but does not fix bad state placement.
6. **Migration plan** (from Redux or mega-Context): one slice at a time — (a) move server data slices to TanStack Query/RSC behind the same component API, (b) move URL-worthy state to params, (c) delete derived state, (d) the remaining small client state goes to Zustand or stays in Redux Toolkit if the team prefers. Each step ships independently with tests.

## Output format
\`\`\`
## State inventory (table with kind, current home, proposed home, issue)
## Architecture decision (tools + why, what we will NOT use)
## Query keys & invalidation map (if applicable)
## Store designs (code)
## URL param schema
## Migration steps (ordered, each shippable)
## Re-render findings
\`\`\`

## Quality checklist
- No server data duplicated in a client store.
- Every shareable view state is in the URL and survives refresh/back.
- No stored derived values.
- Global stores are small, selector-based, and SSR-safe.
- Invalidation defined for every mutation.

## Pitfalls to avoid
- Picking a library before classifying state.
- One giant global store for everything.
- Syncing server data into local state with \`useEffect\` (stale copies, double sources of truth).
- Putting high-frequency values (mouse position, input text) in Context.
- Over-engineering small apps: \`useState\` + RSC + URL params is enough for many products.

## Example
Input: "Redux store with 40 slices; product list filters reset on refresh; dashboard re-renders on every keystroke in the search box."

Start of output:
> | State | Kind | Current home | Proposed home | Issue |
> |---|---|---|---|---|
> | \`products.items\`, \`products.loading\` | Server cache | Redux slice + thunk | RSC read or \`useQuery(["products","list",filters])\` | Manual loading flags, no invalidation |
> | \`filters.category\`, \`filters.sort\`, \`page\` | URL | Redux | \`nuqs\` search params with defaults | Lost on refresh, back button broken |
> | \`searchText\` | Local UI | Redux (global) | \`useState\` in \`SearchBox\`, debounced into the URL | Every keystroke re-renders all \`useSelector\` subscribers of the slice |
> | \`cart.total\` | Derived | stored in Redux | computed with a selector | Drifts from \`cart.items\` after edits |
>
> **Migration step 1 (ships alone):** move \`filters\` to URL params behind the same \`useFilters()\` hook API, so components don't change.
`,
    files: [
      {
        path: "examples/cart-store.ts",
        content: `/**
 * Domain-focused Zustand store with selectors and persistence.
 * npm i zustand
 * Usage in components:
 *   const count = useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
 *   const add = useCart((s) => s.add);
 */
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type CartItem = { id: string; name: string; priceCents: number; qty: number };

type CartState = {
  items: CartItem[];
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (item, qty = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.id === item.id);
          if (existing) {
            return { items: s.items.map((i) => (i.id === item.id ? { ...i, qty: Math.min(99, i.qty + qty) } : i)) };
          }
          return { items: [...s.items, { ...item, qty }] };
        }),
      setQty: (id, qty) =>
        set((s) => ({
          items: qty <= 0 ? s.items.filter((i) => i.id !== id) : s.items.map((i) => (i.id === id ? { ...i, qty: Math.min(99, qty) } : i)),
        })),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "cart-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
      version: 1,
    },
  ),
);

// Derived values are computed with selectors, never stored.
export const selectCount = (s: CartState) => s.items.reduce((n, i) => n + i.qty, 0);
export const selectSubtotalCents = (s: CartState) => s.items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);
`,
      },
    ],
  },
];

export default skills;
