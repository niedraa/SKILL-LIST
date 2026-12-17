import { expect, test } from "@playwright/test";

test("mobile navigation and filters drawer", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Marketplace" }).click();
  await expect(page).toHaveURL(/\/skills/);
  await page.getByRole("button", { name: "Open filters" }).click();
  const dialog = page.getByRole("dialog", { name: "Filters" });
  await dialog.getByRole("checkbox", { name: "Blender & 3D" }).click();
  await dialog.getByRole("button", { name: /Show 10 skills/ }).click();
  await expect(page.getByTestId("result-count")).toContainText("10 skills");
  // no horizontal overflow
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
