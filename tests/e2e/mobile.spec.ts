import { expect, test } from "@playwright/test";

test("mobile navigation and category tabs", async ({ page }) => {
  await page.goto("/docs");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Catalog" }).click();
  await expect(page).toHaveURL(/\/$/);
  await page.getByRole("button", { name: /^Blender & 3D \(\d+\)$/ }).click();
  await expect(page.getByTestId("result-count")).toContainText("10 skills");
  await expect(page).toHaveURL(/category=blender-3d/);
  // no horizontal overflow
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
