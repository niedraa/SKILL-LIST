import { expect, test } from "@playwright/test";
import { signUp, uid } from "./helpers";

test("creator builds, submits; admin approves; skill goes live", async ({ browser }) => {
  const creator = await browser.newPage();
  await signUp(creator, `creator-${uid()}@e2e.test`, "Creator Jane");
  await creator.goto("/workshop/new");
  const title = `Notion CRM Architect ${uid()}`;
  await creator.getByLabel("Skill title").fill(title);
  await creator.getByLabel("Category").selectOption("productivity");
  await creator.getByTestId("create-draft").click();
  await expect(creator.getByTestId("workshop-editor")).toBeVisible();

  // Too short description → cannot submit
  await expect(creator.getByTestId("submit-review")).toBeDisabled();
  await creator.getByLabel("Tagline").fill("Design a complete CRM in Notion in minutes.");
  await creator
    .getByLabel("Description (frontmatter)")
    .fill("Designs a complete CRM workspace in Notion with databases, relations, rollups and views. Use when the user asks to build or improve a CRM or sales pipeline in Notion.");
  for (const t of ["notion", "crm", "sales"]) {
    await creator.getByRole("textbox", { name: "Tags" }).fill(t);
    await creator.keyboard.press("Enter");
  }
  await creator.getByLabel("Example prompts 1").fill("Build me a CRM in Notion for my agency");
  await creator.getByRole("button", { name: "+ Add another" }).first().click();
  await creator.getByLabel("Example prompts 2").fill("Add a deal pipeline to my Notion");
  const body = "\n## Workflow\n1. Map the pipeline stages.\n2. Create the Companies and Deals databases.\n\n## Output format\n" + "Detailed, specific guidance for every step of the CRM build. ".repeat(50);
  await creator.getByTestId("body-editor").fill(`# ${title}\n` + body);
  await expect(creator.getByTestId("save-state")).toHaveText("All changes saved", { timeout: 15_000 });
  await expect(creator.getByTestId("submit-review")).toBeEnabled();
  await creator.getByTestId("submit-review").click();
  await expect(creator.getByText("In review").first()).toBeVisible();

  // Admin approves
  const admin = await browser.newPage();
  await signUp(admin, "admin@e2e.test", "Admin");
  await admin.goto("/admin");
  const item = admin.getByTestId("moderation-item").filter({ hasText: title });
  await expect(item).toBeVisible();
  await item.getByTestId("approve").click();
  await expect(item).toHaveCount(0);

  // Live on the marketplace
  await admin.goto(`/skills?q=${encodeURIComponent(title)}`);
  await expect(admin.getByTestId("skill-card").first()).toContainText(title, { timeout: 15_000 });
  await admin.getByTestId("skill-card").first().getByRole("link").first().click();
  await expect(admin.getByRole("heading", { level: 1 })).toHaveText(title);
  await expect(admin.getByText("by Creator Jane")).toBeVisible();

  // Creator owns it and sees it in workshop
  await creator.goto("/workshop");
  await expect(creator.getByTestId("my-skills")).toContainText("Live");
});

test("import a SKILL.md", async ({ page }) => {
  await signUp(page, `imp-${uid()}@e2e.test`);
  await page.goto("/workshop/new");
  await page.locator('textarea[name="skillmd"]').fill("---\nname: invoice-chaser\ndescription: Writes polite invoice reminders. Use when the user asks to chase an unpaid invoice.\n---\n\n# Invoice chaser\n\nBody");
  await page.getByRole("button", { name: "Import & edit" }).click();
  await expect(page.getByLabel("Title")).toHaveValue("Invoice Chaser");
  await expect(page.getByLabel("Description (frontmatter)")).toHaveValue(/Writes polite invoice reminders/);
});

test("non-admin cannot access admin", async ({ page }) => {
  await signUp(page, `nope-${uid()}@e2e.test`);
  const res = await page.goto("/admin");
  await expect(page.getByText("This page wandered off")).toBeVisible();
  void res;
});
