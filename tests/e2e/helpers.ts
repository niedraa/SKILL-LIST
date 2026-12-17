import { expect, type Page } from "@playwright/test";

export async function signUp(page: Page, email: string, name = "Test User", password = "correct-horse-42") {
  await page.goto("/sign-up");
  await page.getByLabel("Name").fill(name);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByTestId("auth-submit").click();
  await expect(page.getByTestId("user-menu")).toBeVisible();
}

export async function signIn(page: Page, email: string, password = "correct-horse-42") {
  await page.goto("/sign-in");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByTestId("auth-submit").click();
  await expect(page.getByTestId("user-menu")).toBeVisible();
}

export const uid = () => Math.random().toString(36).slice(2, 8);
