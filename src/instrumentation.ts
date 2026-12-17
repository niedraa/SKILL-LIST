/**
 * Runs once when a server instance boots and reports configuration problems in the logs.
 * It never throws: a missing secret must not take the whole catalogue offline. Features that
 * need the value (sign-in, checkout, e-mail) fail on their own, everything else keeps serving.
 */
export function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.NODE_ENV !== "production") return;
  if (process.env.NEXT_PHASE === "phase-production-build") return;

  const required = ["BETTER_AUTH_SECRET", "NEXT_PUBLIC_SITE_URL"];
  const missing = required.filter((k) => !process.env[k]);
  const fail = (msg: string) => console.error(`[config] ${msg}`);
  if (missing.length) fail(`Missing required environment variables: ${missing.join(", ")} — sign-in and absolute URLs will not work until they are set.`);
  else if ((process.env.BETTER_AUTH_SECRET ?? "").length < 32) fail("BETTER_AUTH_SECRET must be at least 32 characters — sign-in will refuse to start.");

  const warn = (msg: string) => console.warn(`[config] ${msg}`);
  if (!process.env.DATABASE_URL) warn("DATABASE_URL is not set — using an embedded PGlite database on local disk. Do not use this in production.");
  if (!process.env.STRIPE_SECRET_KEY) warn(process.env.ENABLE_DEMO_CHECKOUT === "true" ? "Stripe not configured — DEMO checkout is ON (skills are free!)." : "Stripe not configured — checkout is disabled.");
  else if (!process.env.STRIPE_WEBHOOK_SECRET) warn("STRIPE_WEBHOOK_SECRET is missing — orders will only be fulfilled via the success-page fallback.");
  if (process.env.STRIPE_SECRET_KEY?.startsWith("sk_test_")) warn("Stripe is in TEST mode.");
  if (!process.env.RESEND_API_KEY) warn("RESEND_API_KEY is missing — emails (receipts, password resets) are only logged.");
  if (!process.env.ADMIN_EMAILS) warn("ADMIN_EMAILS is empty — nobody can moderate Workshop submissions.");
}
