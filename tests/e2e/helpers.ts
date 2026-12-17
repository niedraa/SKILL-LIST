import { expect, type Page } from "@playwright/test";

export async function signUp(page: Page, email: string, name = "Test User", password = "correct-horse-42") {
  await page.goto("/sign-up");
  await page.getByRole("textbox", { name: "Name" }).fill(name);
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.locator('input[name="password"]:visible').fill(password);
  await page.locator("[data-testid=auth-submit]:visible").click();
  await expect(page).not.toHaveURL(/\/sign-(up|in)/);
  await expect(page.getByTestId("user-menu")).toBeVisible();
}

export async function signIn(page: Page, email: string, password = "correct-horse-42") {
  await page.goto("/sign-in");
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.locator('input[name="password"]:visible').fill(password);
  await page.locator("[data-testid=auth-submit]:visible").click();
  await expect(page).not.toHaveURL(/\/sign-(up|in)/);
  await expect(page.getByTestId("user-menu")).toBeVisible();
}

export const uid = () => Math.random().toString(36).slice(2, 8);
