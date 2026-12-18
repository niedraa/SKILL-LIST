# Deploying Yoda Skills

The app is a standard Next.js 16 server. Supported targets: **Cloudflare Workers (OpenNext)**, **Vercel (fra1)** or any **Docker** host — with Neon Postgres (eu-central-1), Stripe and Resend.

## 1. Database — Neon (done)

A dedicated Neon project **`skilllist`** (Postgres 17, AWS eu-central-1 / Frankfurt) was created, with two branches:

| Branch | Use |
|---|---|
| `main` | **Production.** Migrations applied (11 tables), empty. |
| `e2e` | Testing / preview deployments. The full E2E suite passed against it. |

Get the connection string: Neon Console → project `skilllist` → **Connect** → branch `main`, pooled connection → copy. Use it as `DATABASE_URL`.

The app detects `*.neon.tech` URLs and uses Neon's HTTP driver (`@neondatabase/serverless`): stateless queries that work on Workers and serverless platforms. Order fulfilment uses an atomic conditional `UPDATE … RETURNING`, so no interactive transactions are needed. Set `DATABASE_DRIVER=neon-ws` to use WebSockets on a long-running Node server. Migrations run automatically on boot; to run them yourself set `AUTO_MIGRATE=false` and run `npm run db:migrate` in your pipeline.

## 2. Environment variables

| Variable | Required | Value |
|---|---|---|
| `DATABASE_URL` | ✅ | Neon `main` connection string |
| `BETTER_AUTH_SECRET` | ✅ | `openssl rand -base64 32` (≥ 32 chars, keep it stable) |
| `NEXT_PUBLIC_SITE_URL` | ✅ | `https://your-domain.com` (no trailing slash) |
| `ADMIN_EMAILS` | ✅ | Your email — sign up with it to become admin |
| `STRIPE_SECRET_KEY` | ✅ to sell | `sk_live_…` (or `sk_test_…` to rehearse) |
| `STRIPE_WEBHOOK_SECRET` | ✅ to sell | Printed by `scripts/stripe-setup.ts` (step 4) |
| `RESEND_API_KEY`, `EMAIL_FROM` | recommended | Receipts, password resets, moderation emails |
| `GITHUB_CLIENT_ID/SECRET`, `GOOGLE_CLIENT_ID/SECRET` | optional | Social sign-in (callback: `https://your-domain.com/api/auth/callback/github` / `…/google`) |
| `ANTHROPIC_API_KEY` | optional | Enables "Draft with Claude" in the Workshop |
| `STRIPE_AUTOMATIC_TAX` | optional | `true` once Stripe Tax is configured (EU VAT) |

Never set `ENABLE_DEMO_CHECKOUT=true` in production — it makes every skill free.

At boot the server refuses to start without the required variables and logs a warning for each optional one that is missing.

## 3. Hosting

### Option A — Vercel (recommended)
1. vercel.com → **Add New Project** → import `niedraa/SKILL-LIST` (framework auto-detected).
2. Paste the environment variables above (Production + Preview; use the Neon `e2e` branch for Preview).
3. Deploy. `vercel.json` pins functions to **fra1** (Frankfurt), next to the database.
4. Add your domain, then update `NEXT_PUBLIC_SITE_URL` and redeploy.

### Option B — Cloudflare Workers (OpenNext)

The repo ships a ready `wrangler.jsonc` (Worker **`skill-list`**) and `open-next.config.ts`, tuned for the **Workers Free plan** — no R2, KV or Durable Objects:

- **Static catalogue.** Home, categories, collections and all official skill pages are prerendered at build time and served from Workers static assets through OpenNext's cache interception (≈ 0 ms CPU).
- **Dynamic data via small API routes** backed by Neon: Workshop skills (`/api/community`, merged into the catalogue client-side), reviews, stats, accounts, checkout and downloads.
- **Small worker.** ~2.6 MB gzipped (Free limit: 3 MB). The paid SKILL.md bodies are exported at build (`npm run build` → `prebuild` → `scripts/export-content.ts`) to `public/_skill-content/`, which is never publicly reachable (`run_worker_first` + a redirect in `next.config.ts`); only the download route reads it, after checking ownership.
- The full E2E suite passes on the Workers runtime (with the populated cache) against Neon.

Trade-offs: an approved Workshop skill shows up in the catalogue immediately (client-side) but its own page is rendered on request, and `sitemap.xml` lists official skills until the next deploy. With R2 enabled you can switch to `r2IncrementalCache` for full ISR.

**Workers Builds settings** (Worker → Settings → Build):

| Setting | Value |
|---|---|
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |
| Non-production branch deploy command | `npx opennextjs-cloudflare upload` |
| Build variables | `NEXT_PUBLIC_SITE_URL=https://your-domain` (inlined at build time) |

**Runtime secrets** (Worker → Settings → Variables and Secrets, type *Secret*): `DATABASE_URL`, `BETTER_AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`, `ADMIN_EMAILS` (plain text is fine), and when ready `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`.
`wrangler.jsonc` sets `AUTO_MIGRATE=false` (Workers have no filesystem) and `keep_vars: true` so dashboard variables survive deploys — run `npm run db:migrate` against Neon whenever `drizzle/` changes.

Local preview of the Worker: copy `.dev.vars.example` to `.dev.vars`, then `npm run cf:preview`.

> The worker name in `wrangler.jsonc` and in the `WORKER_SELF_REFERENCE` service binding must both match the Worker's name in the dashboard.

### Option C — Docker
```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain.com -t skilllist .
docker run -p 3000:3000 --env-file .env.production skilllist
```
The image is a multi-stage, non-root, standalone build with a `/api/health` health check.

## 4. Stripe
1. Activate your Stripe account (business details, bank account), enable the payment methods you want, and optionally Stripe Tax.
2. Create the webhook automatically:
   ```bash
   STRIPE_SECRET_KEY=sk_live_... npx tsx scripts/stripe-setup.ts https://your-domain.com
   ```
   Copy the printed `STRIPE_WEBHOOK_SECRET` to your host and redeploy.
3. Rehearse first with `sk_test_…` keys and the card `4242 4242 4242 4242`.

## 5. Email (Resend)
Add and verify your domain in Resend (SPF/DKIM DNS records), create an API key, set `RESEND_API_KEY` and `EMAIL_FROM="Yoda Skills <noreply@your-domain.com>"`.

## 6. Go-live checklist
- [ ] `https://your-domain.com/api/health` returns `{"status":"ok","db":"ok","payments":"stripe"}`
- [ ] Sign up with the admin email → the **Admin** entry appears in the user menu
- [ ] Test purchase in Stripe test mode → skill appears in the library, receipt email arrives
- [ ] Webhook shows `200` deliveries in the Stripe dashboard
- [ ] Password reset email arrives
- [ ] Terms, Privacy and the 14-day refund promise reviewed by a lawyer
- [ ] Submit `https://your-domain.com/sitemap.xml` to Google Search Console
- [ ] Uptime monitor on `/api/health`

## CI
`.github/workflows/ci.yml` runs content validation, typecheck, lint, unit tests, a production build and the Playwright E2E suite on every push and pull request.

## Payments with Polar

Polar is used automatically when `POLAR_ACCESS_TOKEN` and `POLAR_PRODUCT_ID` are set (Stripe stays as a fallback).

- **Product:** one one-time product, "Yoda Skills — Claude Skills". Each checkout uses an ad-hoc fixed price (number of skills × €2.99), and the order id travels in the checkout metadata.
- **Webhook:** `https://<site>/api/polar/webhook`, Raw format, with the events `order.paid`, `order.refunded` and `checkout.updated`. Put its secret in `POLAR_WEBHOOK_SECRET`.
- **Without the webhook:** `/checkout/success?checkout_id=…` asks Polar for the checkout status, so purchases are granted even before the webhook is configured.
- **Refunds:** a full refund in Polar revokes the skills of that order.
