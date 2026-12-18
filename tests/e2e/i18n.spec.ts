import { expect, test, type Browser } from "@playwright/test";

/** A browser context whose edge country (as /api/geo reports it) is fixed, like a real visitor's IP. */
async function visitor(browser: Browser, baseURL: string | undefined, locale: string, country: string) {
  const ctx = await browser.newContext({ baseURL, locale });
  await ctx.route("**/api/geo", (r) => r.fulfill({ json: { country } }));
  return ctx;
}

/** A visitor's browser language and country decide the interface language and the currency. */
test.describe("localisation", () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test("a French visitor sees French and euros", async ({ browser, baseURL }) => {
    const ctx = await visitor(browser, baseURL, "fr-FR", "FR");
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.getByTestId("header-all-access")).toContainText("9,99 €");
    await expect(page.getByRole("navigation", { name: "Main" })).not.toContainText("Pricing");
    await expect(page.locator("h1")).not.toContainText("show their work");
    await ctx.close();
  });

  test("a Japanese visitor sees Japanese and yen; an American sees dollars", async ({ browser, baseURL }) => {
    const ja = await visitor(browser, baseURL, "ja-JP", "JP");
    const p1 = await ja.newPage();
    await p1.goto("/pricing");
    await expect(p1.locator("html")).toHaveAttribute("lang", "ja");
    await expect(p1.getByTestId("header-all-access")).toContainText("1,500");
    await ja.close();

    const us = await visitor(browser, baseURL, "en-US", "US");
    const p2 = await us.newPage();
    await p2.goto("/");
    await expect(p2.getByTestId("header-all-access")).toContainText("$9.99");
    await us.close();
  });

  test("Arabic is right-to-left, and the picker switches language and currency", async ({ browser, baseURL }) => {
    const ctx = await visitor(browser, baseURL, "ar-SA", "SA");
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await page.getByTestId("locale-picker").first().click();
    await page.getByTestId("lang-zh").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "zh");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await page.getByTestId("currency-select").selectOption("CNY");
    await expect(page.getByTestId("header-all-access")).toContainText("72");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "zh");
    await expect(page.getByTestId("header-all-access")).toContainText("72");
    await ctx.close();
  });
});
