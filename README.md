# SkillList — the workshop for Claude Skills

A production-ready marketplace and creator workshop for **Claude Agent Skills**. It ships with 180 expert skills across 18 crafts (SEO, AEO/GEO, marketing, social media, Blender, Figma, books, frontend, backend, data, AI agents, video, business, legal, productivity, education, e-commerce, game dev). Every skill costs **€2.99**.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.5 (App Router, Cache Components / PPR, Partial Prefetching, Turbopack), React 19.3 |
| Styling | Tailwind CSS 4, Geist fonts, light/dark themes with view transitions |
| 3D | three.js + React Three Fiber + drei (lazy-loaded, paused offscreen, honors `prefers-reduced-motion`) |
| Data | Drizzle ORM on Postgres. Local dev and tests use embedded **PGlite**, so there is nothing to install |
| Auth | Better Auth (email + password, optional GitHub / Google OAuth, password reset) |
| Payments | Stripe Checkout + webhooks (instant demo mode in development) |
| Email | Resend (logged to the console when no key is set) |
| Tests | Vitest (unit + DB integration) and Playwright (end-to-end, desktop + mobile) |

## Features

**Marketplace**
- Instant fuzzy search with synonyms and typo tolerance. Filters (category, level, tool, source), sorting (recommended, best selling, top rated, newest, A–Z), all synced to the URL. Grid/list toggle, infinite scroll, mobile filter drawer.
- ⌘K command palette available everywhere.
- Skill pages: outcomes, copyable example prompts, a free SKILL.md preview, package file tree, compatibility, install tabs, verified reviews, related skills, JSON-LD for Product + Breadcrumb, and a dynamic OG image.
- 18 category pages, 12 curated collections ("add all to cart"), a wishlist and recently viewed skills.

**Commerce**
- Persistent cart that syncs across tabs. Owned skills are detected and never charged twice.
- Stripe Checkout with idempotent fulfillment (webhook, plus a fallback sync on the success page), refund handling and email receipts.
- Library with `.zip` and `SKILL.md` downloads, and order history.
- Personal API tokens (`skl_…`, stored as hashes) for `curl` installs, with rate limiting.

**Workshop (creators)**
- Templates (workflow, script-powered, reviewer, blank) or import of an existing SKILL.md.
- Full editor: autosave, live linter, 0–100 quality score, secret-leak detection, markdown toolbar, supporting files, live preview (rendered / raw SKILL.md / marketplace card), and a local test `.zip`.
- Submission → admin moderation queue (approve or request changes with a note) → listing goes live. Authors are emailed at each step.
- Creator dashboard showing skills, sales and earnings (70% revenue share).

**SEO / AEO**
- Metadata on every page, `sitemap.xml`, `robots.txt`, `llms.txt`, a public catalog API (`/api/skills`), JSON-LD (WebSite + SearchAction, Organization, FAQPage, Product, CollectionPage), OG images and a web manifest.

**Security**
- Strict CSP and security headers, HTML-escaping markdown renderer that blocks `javascript:` links, zod validation on every server action, a server-side authorization check on every mutation, path-traversal-safe zips, and same-origin redirect guards.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — everything works with defaults
npm run dev
```

Open http://localhost:3000. The embedded database is created in `.data/pglite`. Checkout runs in **demo mode** (instant, free) until you add a Stripe key.

To become admin, put your email in `ADMIN_EMAILS` **before** signing up.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Next.js |
| `npm run check` | content validation + typecheck + lint + unit tests |
| `npm test` | Vitest unit & integration tests (in-memory Postgres) |
| `npm run test:e2e` | Playwright end-to-end tests (run `npm run build` first) |
| `npm run validate:content` | Validates every skill in `src/content/skills` |
| `npm run db:generate` / `db:migrate` / `db:studio` | Drizzle migrations |

## Deploying to production

1. Provision Postgres (Neon, Supabase, RDS…) and set `DATABASE_URL`. Migrations run on boot; set `AUTO_MIGRATE=false` to run `npm run db:migrate` in CI instead.
2. Set `BETTER_AUTH_SECRET` (`openssl rand -base64 32`), `NEXT_PUBLIC_SITE_URL` and `ADMIN_EMAILS`.
3. Stripe: set `STRIPE_SECRET_KEY`, then add a webhook to `https://<domain>/api/stripe/webhook` for `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired` and `charge.refunded`, and set `STRIPE_WEBHOOK_SECRET`. Optionally enable Stripe Tax (`STRIPE_AUTOMATIC_TAX=true`). Prices are VAT-inclusive.
4. Resend: set `RESEND_API_KEY` and `EMAIL_FROM` with a verified domain.
5. Before launch, have a lawyer review the Terms/Privacy templates and the refund policy.

**Scaling notes:** the rate limiter and the `use cache` store are per instance. For multi-region deployments, add Redis/Upstash and a remote cache handler. Creator payouts are computed (70%) but not yet automated; Stripe Connect is the natural next step.

## Project layout

```
src/
  app/                 routes (marketplace, skills, categories, collections, workshop, admin, auth, api)
  components/          UI, layout, 3D scenes, skill components
  content/
    skills/*.ts        the 180 official skills (SKILL.md bodies + bundled files)
    categories.ts, collections.ts, workshop-templates.ts, faq.tsx
  lib/                 catalog, search, lint, packaging, payments, auth, db (Drizzle schema)
drizzle/               SQL migrations
tests/unit, tests/e2e  Vitest & Playwright
```

## Adding official skills

Add an entry to the right `src/content/skills/<category>.ts` (see `scripts/CONTENT_BRIEF.md` for the quality bar), then run `npm run validate:content && npm test`.

---

SkillList is an independent marketplace and is not affiliated with Anthropic. Claude is a trademark of Anthropic, PBC.
