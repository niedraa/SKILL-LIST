import { expect, test } from "@playwright/test";

test("home page is the catalog", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Claude Skills that show their work");
  await expect(page.getByTestId("marketplace-search")).toBeVisible();
  await expect(page.getByTestId("skill-card").first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("/skills redirects to the catalog and keeps filters", async ({ page }) => {
  await page.goto("/skills?category=seo");
  await expect(page).toHaveURL(/\/\?category=seo$/);
  await expect(page.getByTestId("result-count")).toContainText("10 skills");
});

test("marketplace search, filters, sort and URL sync", async ({ page }) => {
  const total = (await (await page.request.get("/api/skills")).json()).count as number;
  expect(total).toBeGreaterThanOrEqual(180);
  await page.goto("/");
  const readCount = async () => Number((await page.getByTestId("result-count").innerText()).match(/\d+/)![0]);
  // The listing may also include Workshop skills approved by other tests (cached page), never fewer than the API.
  await expect.poll(readCount).toBeGreaterThanOrEqual(total);
  const listed = await readCount();
  await page.getByTestId("marketplace-search").fill("blender");
  await expect(page).toHaveURL(/q=blender/);
  await expect.poll(readCount).toBeLessThan(listed);
  expect(await readCount()).toBeGreaterThan(3);
  await page.getByTestId("marketplace-search").fill("");
  await page.getByRole("button", { name: /^SEO \(\d+\)$/ }).click();
  await expect(page.getByTestId("result-count")).toContainText("10 skills");
  await expect(page).toHaveURL(/category=seo/);
  await page.getByTestId("sort").selectOption("az");
  await expect(page).toHaveURL(/sort=az/);
  // Reload keeps state
  await page.reload();
  await expect(page.getByTestId("result-count")).toContainText("10 skills");
});

test("empty search offers to build the skill in the Workshop", async ({ page }) => {
  await page.goto("/?q=zzzqqq");
  await expect(page.getByText("Nothing yet for")).toBeVisible();
  await expect(page.getByRole("link", { name: "Create this skill" })).toBeVisible();
});

test("command palette opens with ⌘K and navigates", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("ControlOrMeta+k");
  const input = page.getByPlaceholder(/Search skills, tools/);
  await expect(input).toBeVisible();
  await input.fill("figma tokens");
  await expect(page.locator("[cmdk-item]").first()).toHaveAttribute("data-value", /^skill-/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/skills\/[a-z0-9-]+/);
});

test("skill page shows preview, install guide and JSON-LD", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("skill-card").first().getByRole("link").first().click();
  await expect(page.getByRole("heading", { name: "Preview the SKILL.md", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Install in under a minute", exact: true })).toBeVisible();
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(JSON.parse(ld!)["@graph"][0]["@type"]).toBe("Product");
});

test("categories and collections", async ({ page }) => {
  await page.goto("/categories");
  await page.getByRole("link", { name: /Blender & 3D/ }).first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Blender & 3D");
  await expect(page.getByTestId("result-count")).toContainText("10 skills");
  await page.goto("/collections");
  await page.getByRole("link", { name: /AI Search Domination/ }).click();
  await page.getByTestId("add-all").click();
  await expect(page).toHaveURL(/\/cart/);
  await expect(page.getByTestId("cart-items").locator("li")).toHaveCount(8);
});

test("SEO endpoints", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect((await sitemap.text()).match(/<url>/g)!.length).toBeGreaterThan(200);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap:");
  const llms = await (await request.get("/llms.txt")).text();
  expect(llms).toContain("# SkillList");
  const api = await (await request.get("/api/skills")).json();
  expect(api.count).toBeGreaterThanOrEqual(180);
  expect(api.price).toEqual({ amount: 299, currency: "eur" });
  const og = await request.get("/og.png");
  expect(og.headers()["content-type"]).toContain("image/png");
});

test("paid SKILL.md content is never publicly reachable", async ({ request }) => {
  const api = await (await request.get("/api/skills")).json();
  const res = await request.get(`/_skill-content/${api.skills[0].slug}.json`, { maxRedirects: 0 });
  expect(res.status()).not.toBe(200);
  expect(await res.text()).not.toContain('"body"');
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  expect(res.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(res.headers()["x-content-type-options"]).toBe("nosniff");
});

test("404 page", async ({ page }) => {
  const res = await page.goto("/skills/this-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByText("This page wandered off")).toBeVisible();
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);
});
