import { expect, test } from "@playwright/test";
import { signUp, uid } from "./helpers";

test("pricing → All-access → every skill unlocked, exports for other AIs, MCP works", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // Anonymous visitor subscribes with just an email: no account to create first.
  await page.goto("/pricing");
  await expect(page.getByTestId("pricing-plans")).toContainText("€9.99");
  await expect(page.getByTestId("pricing-plans")).toContainText("€89.99");
  await page.getByTestId("subscribe-monthly").click();
  const email = `sub-${uid()}@e2e.test`;
  await page.getByTestId("subscribe-email-monthly").fill(email);
  await page.getByTestId("subscribe-monthly").click();
  await expect(page).toHaveURL(/\/account\?subscribed=1/);
  await expect(page.getByTestId("user-menu")).toBeVisible();
  await expect(page.getByTestId("subscription-active")).toContainText("Monthly");

  // Library holds the whole official catalogue
  await page.goto("/library");
  await expect(page.getByTestId("all-access-banner")).toBeVisible();
  expect(await page.getByTestId("library-download").count()).toBeGreaterThanOrEqual(190);

  // Any skill downloads, in every AI format
  for (const [format, type] of [
    ["", "application/zip"],
    ["chatgpt", "application/zip"],
    ["gemini", "application/zip"],
    ["cursor", "application/zip"],
    ["copilot", "application/zip"],
    ["agents", "application/zip"],
    ["prompt", "text/markdown"],
  ] as const) {
    const r = await page.request.get(`/api/v1/skills/blender-procedural-buildings/download${format ? `?format=${format}` : ""}`);
    expect(r.status(), format || "zip").toBe(200);
    expect(r.headers()["content-type"], format).toContain(type);
  }

  // One-off purchase of an included skill is refused (no double charge)
  await page.goto("/skills/technical-seo-audit-pro");
  await expect(page.getByTestId("owned-panel")).toBeVisible();
  await expect(page.getByTestId("export-menu")).toBeVisible();

  // MCP: token → initialize → tools/list → get_skill
  await page.goto("/account");
  await expect(page.getByTestId("mcp-setup")).toContainText("/api/mcp");
  await page.getByLabel("Token name").fill("mcp");
  await page.getByRole("button", { name: "Create" }).click();
  const token = (await page.getByTestId("new-token").locator("code").first().innerText()).trim();
  const rpc = (body: unknown, auth = true) => request.post("/api/mcp", { data: body, headers: auth ? { Authorization: `Bearer ${token}` } : {} });
  expect((await rpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } }, false)).status()).toBe(401);
  const init = await (await rpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "e2e", version: "1" } } })).json();
  expect(init.result.serverInfo.name).toBe("yoda-skills");
  expect((await rpc({ jsonrpc: "2.0", method: "notifications/initialized" })).status()).toBe(202);
  const tools = await (await rpc({ jsonrpc: "2.0", id: 2, method: "tools/list" })).json();
  expect(tools.result.tools.map((t: { name: string }) => t.name)).toContain("get_skill");
  const got = await (await rpc({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "get_skill", arguments: { slug: "sql-query-optimizer" } } })).json();
  expect(got.result.isError).toBeUndefined();
  expect(got.result.content[0].text).toContain("name: sql-query-optimizer");

  // Cancel (demo) → access ends
  await page.goto("/account");
  await page.getByTestId("manage-subscription").click();
  await expect(page.getByTestId("upgrade-cta")).toBeVisible();
  expect((await page.request.get(`/api/v1/skills/blender-procedural-buildings/download`)).status()).toBe(402);
  expect(errors).toEqual([]);
});

test("MCP: search is free, loading a skill needs a purchase or All-access", async ({ page, request }) => {
  await signUp(page, `free-${uid()}@e2e.test`, "Free");
  await page.goto("/account");
  await page.getByLabel("Token name").fill("mcp");
  await page.getByRole("button", { name: "Create" }).click();
  const token = (await page.getByTestId("new-token").locator("code").first().innerText()).trim();
  const call = (name: string, args: unknown) =>
    request.post("/api/mcp", { data: { jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }, headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
  const search = await call("search_skills", { query: "resume ats" });
  expect(search.result.content[0].text).toContain("ats-resume-optimizer");
  const denied = await call("get_skill", { slug: "ats-resume-optimizer" });
  expect(denied.result.isError).toBe(true);
  expect(denied.result.content[0].text).toContain("/pricing");
  expect((await request.get("/api/mcp")).status()).toBe(405);
});

test("home and skill pages show the AI compatibility strip", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("ai-strip").first()).toBeVisible();
  await expect(page.getByTestId("hero-all-access")).toBeVisible();
  await page.goto("/skills/n8n-workflow-builder");
  await expect(page.getByTestId("all-access-upsell")).toBeVisible();
  await expect(page.getByTestId("install-tabs").getByRole("tab", { name: /ChatGPT/ })).toBeVisible();
  await page.getByTestId("install-tabs").getByRole("tab", { name: /ChatGPT/ }).click();
  await expect(page.getByTestId("install-tabs")).toContainText("Custom GPT");
});
