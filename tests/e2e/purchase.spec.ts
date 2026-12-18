import { expect, test } from "@playwright/test";
import { signUp, signIn, uid } from "./helpers";

test("guest cart → pay with just an email → signed in → library → download → review → API token", async ({ page, request }) => {
  await page.goto("/?category=seo");
  const firstCard = page.getByTestId("skill-card").first();
  const title = ((await firstCard.getByRole("heading").textContent()) ?? "").trim();
  await firstCard.getByRole("button", { name: /Add .* to cart/ }).click();
  await expect(page.getByTestId("cart-count")).toHaveText("1");
  // Adding opens the cart drawer with the item in it
  const drawer = page.getByTestId("cart-drawer");
  await expect(drawer).toBeVisible();
  await expect(drawer.getByText(title).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();

  // Wishlist (from a skill page)
  await page.getByTestId("skill-card").nth(1).getByRole("link").first().click();
  await page.getByRole("button", { name: "Save to wishlist" }).click();
  await page.goto("/wishlist");
  await expect(page.getByTestId("skill-card")).toHaveCount(1);

  // Pay without an account: the cart widget only asks for an email.
  await page.goto("/");
  await page.getByTestId("cart-button").click();
  await expect(drawer).toBeVisible();
  await expect(drawer.getByTestId("drawer-checkout")).toContainText("€2.99");
  await drawer.getByTestId("drawer-checkout").click();
  await expect(drawer.getByRole("alert")).toBeVisible(); // email required
  const email = `buyer-${uid()}@e2e.test`;
  await drawer.getByTestId("cart-email").fill(email);
  await drawer.getByTestId("drawer-checkout").click();

  // Paid → this browser is signed in to the new account and lands on its order.
  await expect(page.getByTestId("checkout-success").first()).toContainText("Your skills are ready");
  await expect(page.getByTestId("checkout-success").first()).toContainText(title);
  await expect(page.getByTestId("user-menu")).toBeVisible();
  await expect(page.getByTestId("cart-count")).toHaveCount(0);

  // Library + download
  await page.goto("/library");
  await expect(page.getByTestId("library-list")).toContainText(title);
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByTestId("library-download").first().click()]);
  expect(download.suggestedFilename()).toMatch(/\.zip$/);

  // Skill page shows owned state and allows review
  await page.getByTestId("library-list").getByRole("link", { name: title }).click();
  await expect(page.getByTestId("owned-panel")).toBeVisible();
  const form = page.getByTestId("review-form");
  await form.getByRole("radio", { name: "4 stars" }).click();
  await form.getByPlaceholder("What did this skill help you achieve?").fill("Saved me hours on my site audit.");
  await form.getByRole("button", { name: "Publish review" }).click();
  await expect(page.getByTestId("review").first()).toContainText("Saved me hours");

  // API token download
  await page.goto("/account");
  await page.getByLabel("Token name").fill("ci");
  await page.getByRole("button", { name: "Create" }).click();
  const token = (await page.getByTestId("new-token").locator("code").first().innerText()).trim();
  expect(token).toMatch(/^skl_/);
  const slug = new URL(page.url()).pathname; // unused, keep for debugging
  void slug;
  const api = await (await request.get("/api/skills")).json();
  const owned = api.skills.find((s: { title: string }) => s.title === title);
  const ok = await request.get(`/api/v1/skills/${owned.slug}/download?format=md`, { headers: { Authorization: `Bearer ${token}` } });
  expect(ok.status()).toBe(200);
  expect(await ok.text()).toContain(`name: ${owned.slug}`);
  const notOwned = api.skills.find((s: { slug: string }) => s.slug !== owned.slug);
  expect((await request.get(`/api/v1/skills/${notOwned.slug}/download`, { headers: { Authorization: `Bearer ${token}` } })).status()).toBe(402);
  expect((await request.get(`/api/v1/skills/${owned.slug}/download`, { headers: { Authorization: "Bearer skl_invalidinvalidinvalidinvalid" } })).status()).toBe(401);

  // Sign out / sign in again
  await page.getByTestId("user-menu").click();
  await page.getByRole("menuitem", { name: "Sign out" }).click();
  await expect(page.getByRole("link", { name: "Sign in" })).toBeVisible();
  // A guest buyer has no password: they come back with a one-click email link.
  await page.goto(`/sign-in?email=${encodeURIComponent(email)}`);
  await expect(page.getByRole("textbox", { name: "Email" })).toHaveValue(email);
  await page.getByTestId("magic-link").click();
  await expect(page.getByTestId("magic-link")).toHaveText("Link sent — check your inbox");
});

test("unauthenticated download is rejected", async ({ request }) => {
  const api = await (await request.get("/api/skills")).json();
  expect((await request.get(`/api/v1/skills/${api.skills[0].slug}/download`)).status()).toBe(401);
});

test("protected pages redirect to sign-in", async ({ page }) => {
  for (const path of ["/library", "/account", "/workshop/new"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/sign-in/);
  }
});

test("wrong password shows an error", async ({ page }) => {
  await signUp(page, `pw-${uid()}@e2e.test`);
  await page.getByTestId("user-menu").click();
  await page.getByRole("menuitem", { name: "Sign out" }).click();
  await page.goto("/sign-in");
  await page.getByRole("textbox", { name: "Email" }).fill("nobody@e2e.test");
  await page.locator('input[name="password"]:visible').fill("wrong-password");
  await page.locator("[data-testid=auth-submit]:visible").click();
  await expect(page.getByRole("alert")).toBeVisible();
});

test("paying as a guest with an existing account's email never signs in to that account", async ({ browser, baseURL }) => {
  const owner = await browser.newContext({ baseURL, locale: "en-IE" });
  const op = await owner.newPage();
  const email = `owner-${uid()}@e2e.test`;
  await signUp(op, email, "Owner", "correct-horse-77");
  await owner.close();

  const stranger = await browser.newContext({ baseURL, locale: "en-IE" });
  const page = await stranger.newPage();
  await page.goto("/?category=seo");
  const card = page.getByTestId("skill-card").nth(2);
  const title = ((await card.getByRole("heading").textContent()) ?? "").trim();
  await card.getByRole("button", { name: /Add .* to cart/ }).click();
  await page.getByTestId("cart-email").fill(email);
  await page.getByTestId("drawer-checkout").click();
  await expect(page.getByTestId("guest-paid")).toContainText(email);
  await expect(page.getByTestId("user-menu")).toHaveCount(0);
  expect((await page.request.get("/api/me/state")).status()).toBe(401);
  await stranger.close();

  // The real owner finds it in their library.
  const back = await browser.newContext({ baseURL, locale: "en-IE" });
  const bp = await back.newPage();
  await signIn(bp, email, "correct-horse-77");
  await bp.goto("/library");
  await expect(bp.getByTestId("library-list")).toContainText(title);
  await back.close();
});
