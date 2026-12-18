import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3100);
/** Set E2E_BASE_URL to test an already-running server (e.g. `wrangler dev`) instead of `next start`. */
const EXTERNAL = process.env.E2E_BASE_URL;

const BASE = EXTERNAL ?? `http://localhost:${PORT}`;
/** Tests run as an English-speaking visitor paying in euros (detection itself is covered by i18n.spec.ts). */
const visitor = {
  locale: "en-IE",
  storageState: { cookies: [{ name: "sl_cur", value: "EUR", domain: new URL(BASE).hostname, path: "/", expires: -1, httpOnly: false, secure: false, sameSite: "Lax" as const }], origins: [] },
};

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { baseURL: BASE, trace: "off", screenshot: "only-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], ...visitor }, testIgnore: /mobile\.spec\.ts/ },
    { name: "mobile", use: { ...devices["Pixel 7"], ...visitor }, testMatch: /mobile\.spec\.ts/ },
  ],
  webServer: EXTERNAL
    ? undefined
    : {
    command: `rm -rf .data/e2e && npx next start -p ${PORT}`,
    port: PORT,
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      DATABASE_URL: process.env.E2E_DATABASE_URL ?? "file:.data/e2e",
      ADMIN_EMAILS: "admin@e2e.test",
      ENABLE_DEMO_CHECKOUT: "true",
      DISABLE_RATE_LIMIT: "true",
      BETTER_AUTH_SECRET: "e2e-secret-e2e-secret-e2e-secret-e2e-secret",
      NEXT_PUBLIC_SITE_URL: `http://localhost:${PORT}`,
      BETTER_AUTH_URL: `http://localhost:${PORT}`,
    },
      },
});
