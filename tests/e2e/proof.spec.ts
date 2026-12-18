import { expect, test } from "@playwright/test";

const SLUG = "blender-procedural-buildings";

test("skill page shows a verified run with switchable exhibits", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`/skills/${SLUG}`);
  await expect(page.getByTestId("proof-claim")).toBeVisible();
  const proof = page.getByTestId("proof");
  await proof.scrollIntoViewIfNeeded();
  await expect(proof.getByText("Verified run")).toBeVisible();
  const tabs = proof.getByTestId("exhibit-tab");
  expect(await tabs.count()).toBeGreaterThanOrEqual(3);
  // Exactly one panel visible; switching tabs swaps it
  await expect(proof.locator("[role=tabpanel]:visible")).toHaveCount(1);
  await tabs.first().click();
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");
  await expect(proof.locator("[role=tabpanel]:visible .terminal")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  // Image exhibits open full-size
  const enlarge = proof.locator("[role=tabpanel]:visible").getByRole("button", { name: /Enlarge/ });
  if (await enlarge.count()) {
    await enlarge.click();
    await expect(page.locator("dialog[open] img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  }
  // Proof images are served
  const src = await proof.locator("img").first().getAttribute("src");
  expect((await page.request.get(src!)).status()).toBe(200);
  // Desktop buy card stays in view while reading the proof
  await expect(page.locator("#buy-box")).toBeInViewport();
  // What's in the zip + trust
  await expect(page.getByTestId("package-tree")).toContainText("SKILL.md");
  await expect(page.getByTestId("trust-list").first()).toContainText("14-day refund");
  expect(errors).toEqual([]);
});

test("sticky buy bar appears after the buy box and buys (mobile)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/skills/${SLUG}`);
  const bar = page.getByTestId("sticky-buy");
  await expect(bar).toHaveAttribute("aria-hidden", "true");
  await page.getByTestId("proof").scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 600);
  await expect(bar).toHaveAttribute("aria-hidden", "false");
  await bar.getByRole("button", { name: /Buy now/ }).click();
  await expect(page.getByTestId("cart-drawer")).toBeVisible();
  await expect(page.getByTestId("cart-items")).toContainText("Blender Procedural Building Generator");
});

test("home is a short intro then the marketplace grid of tested skills", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const first = page.getByTestId("skill-card").first();
  await expect(first).toBeVisible();
  // Cards: real output preview, "Tested" badge, measured result and price
  await expect(first.locator("img").first()).toBeVisible();
  await expect(first).toContainText("Tested");
  await expect(first).toContainText("€2.99");
  await expect(page.getByTestId("proof-reel")).toHaveCount(0);
});

test("browsing a craft offers its complete kit", async ({ page }) => {
  await page.goto("/?category=figma-design");
  const banner = page.getByTestId("kit-banner");
  await expect(banner).toContainText("All 10 skills");
  await banner.getByTestId("add-kit").click();
  await expect(page.getByTestId("cart-count")).toHaveText("10");
});

test("proof assets are public but paid content stays private", async ({ request }) => {
  expect((await request.get(`/proof/${SLUG}/proof.json`)).status()).toBe(200);
  const res = await request.get(`/_skill-content/${SLUG}.json`, { maxRedirects: 0 });
  expect([301, 302, 307, 308, 404]).toContain(res.status());
});

test("every official skill page renders their proof and every proof image is served", async ({ request }) => {
  test.setTimeout(180_000);
  const { skills } = (await (await request.get("/api/skills")).json()) as { skills: { slug: string; source: string }[] };
  const official = skills.filter((s) => s.source === "official");
  expect(official.length).toBeGreaterThanOrEqual(180);
  const images = new Set<string>();
  for (let i = 0; i < official.length; i += 12) {
    await Promise.all(
      official.slice(i, i + 12).map(async ({ slug }) => {
        const res = await request.get(`/skills/${slug}`);
        expect(res.status(), slug).toBe(200);
        const html = await res.text();
        expect(html, slug).toContain('data-testid="proof"');
        expect(html, slug).toMatch(/Exhibit (<!-- -->)?A</);
        for (const m of html.matchAll(/\/proof\/[a-z0-9-]+\/[a-z0-9._-]+\.(?:webp|png|jpe?g)/g)) images.add(m[0]);
      }),
    );
  }
  expect(images.size).toBeGreaterThan(150);
  const list = [...images];
  for (let i = 0; i < list.length; i += 20)
    await Promise.all(
      list.slice(i, i + 20).map(async (src) => {
        const r = await request.get(src);
        expect(r.status(), src).toBe(200);
        expect(r.headers()["content-type"], src).toMatch(/^image\//);
      }),
    );
});
