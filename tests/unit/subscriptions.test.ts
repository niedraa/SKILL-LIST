import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import { strFromU8, unzipSync } from "fflate";
import { getDb, schema } from "@/lib/db";
import { getOfficialSkills, getSkill, getSkillContent } from "@/lib/catalog";
import { getOwnedSlugs, ownsSkill } from "@/lib/purchases";
import { createCheckout, CheckoutError, handlePolarEvent } from "@/lib/payments";
import { hasAllAccess, isEntitled, startSubscription, SubscriptionError, cancelDemoSubscription } from "@/lib/subscriptions";
import { buildExport, EXPORT_FORMATS, type ExportFormat } from "@/lib/ai-exports";
import { callTool, handleRpc } from "@/lib/mcp/server";

const subscriber = { id: "u_sub", email: "sub@example.com", name: "Sub" };
const free = { id: "u_free", email: "free@example.com", name: "Free" };

beforeAll(async () => {
  const db = await getDb();
  for (const u of [subscriber, free]) await db.insert(schema.user).values(u).onConflictDoNothing();
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("entitlement rules", () => {
  it("active/trialing within period (plus grace) is entitled; others are not", () => {
    const now = Date.now();
    expect(isEntitled({ status: "active", currentPeriodEnd: new Date(now + 86_400_000) })).toBe(true);
    expect(isEntitled({ status: "trialing", currentPeriodEnd: null })).toBe(true);
    expect(isEntitled({ status: "active", currentPeriodEnd: new Date(now - 3 * 86_400_000) })).toBe(false);
    for (const status of ["pending", "past_due", "canceled", "revoked"] as const) expect(isEntitled({ status, currentPeriodEnd: new Date(now + 86_400_000) })).toBe(false);
    expect(isEntitled(null)).toBe(false);
  });
});

describe("All-access subscription (demo mode)", () => {
  it("unlocks every official skill, blocks double subscriptions and one-off purchases of included skills", async () => {
    const [a, b] = getOfficialSkills();
    expect(await ownsSkill(subscriber.id, a.slug)).toBe(false);
    const { url } = await startSubscription(subscriber, "monthly");
    expect(url).toBe("/account?subscribed=1");
    expect(await hasAllAccess(subscriber.id)).toBe(true);
    expect(await ownsSkill(subscriber.id, b.slug)).toBe(true);
    expect((await getOwnedSlugs(subscriber.id)).length).toBeGreaterThanOrEqual(getOfficialSkills().length);
    await expect(startSubscription(subscriber, "yearly")).rejects.toBeInstanceOf(SubscriptionError);
    await expect(createCheckout(subscriber, [a.slug])).rejects.toBeInstanceOf(CheckoutError);
  });

  it("canceling ends access", async () => {
    await cancelDemoSubscription(subscriber.id);
    expect(await hasAllAccess(subscriber.id)).toBe(false);
  });
});

describe("Polar subscription webhooks", () => {
  it("creates, renews and revokes access from subscription.* events", async () => {
    vi.stubEnv("POLAR_PRODUCT_MONTHLY", "prod-monthly");
    vi.stubEnv("POLAR_PRODUCT_YEARLY", "prod-yearly");
    const base = { id: "polar-sub-1", product_id: "prod-yearly", customer_id: "cus_1", customer: { external_id: free.id }, cancel_at_period_end: false, checkout_id: null };
    const future = new Date(Date.now() + 30 * 86_400_000).toISOString();
    await handlePolarEvent({ type: "subscription.created", data: { ...base, status: "incomplete", current_period_end: future } as never });
    expect(await hasAllAccess(free.id)).toBe(false);
    await handlePolarEvent({ type: "subscription.active", data: { ...base, status: "active", current_period_end: future } as never });
    expect(await hasAllAccess(free.id)).toBe(true);
    const db = await getDb();
    const [row] = await db.select().from(schema.subscription).where(eq(schema.subscription.providerSubscriptionId, "polar-sub-1"));
    expect(row.plan).toBe("yearly");
    await handlePolarEvent({ type: "subscription.updated", data: { ...base, status: "active", cancel_at_period_end: true, current_period_end: future } as never });
    expect(await hasAllAccess(free.id)).toBe(true); // keeps access until period end
    await handlePolarEvent({ type: "subscription.revoked", data: { ...base, status: "canceled", current_period_end: future } as never });
    expect(await hasAllAccess(free.id)).toBe(false);
  });

  it("ignores subscriptions that are not Yoda Skills's", async () => {
    await handlePolarEvent({ type: "subscription.active", data: { id: "other", product_id: "someone-elses-product", status: "active", current_period_end: null, cancel_at_period_end: false, customer: { external_id: free.id } } as never });
    const db = await getDb();
    expect((await db.select().from(schema.subscription).where(eq(schema.subscription.providerSubscriptionId, "other"))).length).toBe(0);
  });
});

describe("exports for other AIs", () => {
  it("builds every format with the skill's instructions inside", async () => {
    const meta = (await getSkill("technical-seo-audit-pro"))!;
    const full = { ...meta, ...(await getSkillContent(meta)) };
    for (const f of Object.keys(EXPORT_FORMATS).filter((k) => k !== "claude") as ExportFormat[]) {
      const out = buildExport(full, f, "https://yodaskills.test");
      if (typeof out.body === "string") {
        expect(out.body, f).toContain("Workflow");
        continue;
      }
      const files = unzipSync(out.body);
      const names = Object.keys(files);
      expect(names.length, f).toBeGreaterThan(1);
      const all = names.map((n) => strFromU8(files[n])).join("\n");
      expect(all, f).toContain(full.body.slice(0, 80));
      if (f === "cursor") expect(names).toContain(".cursor/rules/technical-seo-audit-pro.mdc");
      if (f === "copilot") expect(names).toContain(".github/prompts/technical-seo-audit-pro.prompt.md");
      if (f === "agents") expect(names).toContain("AGENTS.md");
      if (f === "gemini") expect(names.filter((n) => n.startsWith("knowledge/")).length).toBeLessThanOrEqual(10);
      expect(names.every((n) => !n.includes(".."))).toBe(true);
    }
  });
});

describe("MCP server", () => {
  it("initializes, lists tools and answers ping", async () => {
    const init = await handleRpc(free, { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-03-26" } });
    expect((init!.result as { protocolVersion: string }).protocolVersion).toBe("2025-03-26");
    const list = await handleRpc(free, { jsonrpc: "2.0", id: 2, method: "tools/list" });
    expect((list!.result as { tools: { name: string }[] }).tools.map((t) => t.name)).toEqual(["search_skills", "list_my_skills", "get_skill", "get_skill_file"]);
    expect(await handleRpc(free, { jsonrpc: "2.0", method: "notifications/initialized" })).toBeNull();
    expect((await handleRpc(free, { jsonrpc: "2.0", id: 3, method: "nope" }))!.error!.code).toBe(-32601);
  });

  it("search is free; loading skills is paywalled; owners can read SKILL.md and files", async () => {
    const res = await callTool({ id: "u_nobody_mcp", email: "n@example.com", name: "N" }, "search_skills", { query: "seo audit", limit: 3 });
    expect(res!.content[0].text).toContain("slug:");
    const db = await getDb();
    await db.insert(schema.user).values({ id: "u_nobody_mcp", email: "n@example.com", name: "N" }).onConflictDoNothing();
    const denied = await callTool({ id: "u_nobody_mcp", email: "n@example.com", name: "N" }, "get_skill", { slug: "technical-seo-audit-pro" });
    expect(denied!.isError).toBe(true);
    expect(denied!.content[0].text).toMatch(/pricing|Buy/);
    // Owner via All-access (demo)
    await startSubscription({ id: "u_nobody_mcp", email: "n@example.com" }, "yearly");
    const ok = await callTool({ id: "u_nobody_mcp", email: "n@example.com", name: "N" }, "get_skill", { slug: "technical-seo-audit-pro" });
    expect(ok!.isError).toBeUndefined();
    expect(ok!.content[0].text).toContain("name: technical-seo-audit-pro");
    const file = await callTool({ id: "u_nobody_mcp", email: "n@example.com", name: "N" }, "get_skill_file", { slug: "technical-seo-audit-pro", path: "scripts/crawl_audit.py" });
    expect(file!.content[0].text).toContain("import");
    const bad = await callTool({ id: "u_nobody_mcp", email: "n@example.com", name: "N" }, "get_skill_file", { slug: "../etc", path: "x" });
    expect(bad!.isError).toBe(true);
  });
});
