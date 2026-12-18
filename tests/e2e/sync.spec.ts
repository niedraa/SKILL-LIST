import { expect, test } from "@playwright/test";

/** A signed-in visitor's cart, wishlist and language live in the database and follow them across devices. */
test("cart, wishlist and language sync between two devices", async ({ browser, baseURL }) => {
  const email = `sync-${Date.now()}@e2e.test`;
  const password = "correct-horse-battery";

  // Device A: build a cart as a guest, then create the account — the guest cart is kept and saved.
  const a = await browser.newContext({ baseURL, locale: "en-IE" });
  const pa = await a.newPage();
  await pa.goto("/");
  const card = pa.getByTestId("skill-card").first();
  const title = ((await card.getByRole("heading").textContent()) ?? "").trim();
  await card.getByRole("button", { name: /Add .* to cart/ }).click();
  await expect(pa.getByTestId("cart-count")).toHaveText("1");
  await pa.goto("/sign-up");
  await pa.getByLabel("Name").fill("Sync Tester");
  await pa.getByLabel("Email").fill(email);
  await pa.getByLabel("Password").fill(password);
  await pa.getByTestId("auth-submit").click();
  await expect(pa.getByTestId("user-menu")).toBeVisible();
  await expect.poll(async () => (await pa.request.get("/api/me/state")).json(), { timeout: 15_000 }).toMatchObject({ cart: [expect.any(String)] });

  // Device B: a fresh browser signs in and finds the same cart.
  const b = await browser.newContext({ baseURL, locale: "en-IE" });
  const pb = await b.newPage();
  await pb.goto("/sign-in");
  await pb.getByLabel("Email").fill(email);
  await pb.getByLabel("Password").fill(password);
  await pb.getByTestId("auth-submit").click();
  await expect(pb.getByTestId("user-menu")).toBeVisible();
  await expect(pb.getByTestId("cart-count")).toHaveText("1", { timeout: 15_000 });
  await pb.goto("/cart");
  await expect(pb.getByTestId("cart-items")).toContainText(title);

  // Device B saves to the wishlist and switches to French; device A picks both up when it regains focus.
  await pb.goto("/");
  await pb.getByTestId("skill-card").nth(1).getByRole("link").first().click();
  await pb.getByRole("button", { name: "Save to wishlist" }).first().click();
  await pb.getByTestId("locale-picker").first().click();
  await pb.getByTestId("lang-fr").click();
  await expect(pb.locator("html")).toHaveAttribute("lang", "fr");
  await expect.poll(async () => (await pb.request.get("/api/me/state")).json(), { timeout: 15_000 }).toMatchObject({ lang: "fr", wishlist: [expect.any(String)] });

  await pa.goto("/wishlist");
  await expect(pa.locator("html")).toHaveAttribute("lang", "fr", { timeout: 20_000 });
  await expect(pa.getByTestId("skill-card")).toHaveCount(1, { timeout: 20_000 });

  // Signed-out requests can't read or write anyone's state.
  const anon = await browser.newContext({ baseURL });
  expect((await anon.request.get("/api/me/state")).status()).toBe(401);
  expect((await anon.request.put("/api/me/state", { data: { cart: ["x"] } })).status()).toBe(401);
  await Promise.all([a.close(), b.close(), anon.close()]);
});
