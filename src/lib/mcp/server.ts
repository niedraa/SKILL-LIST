import "server-only";
import { getAllSummaries, getSkill, getSkillContent } from "@/lib/catalog";
import { scoreSkill } from "@/lib/search";
import { getOwnedSlugs, ownsSkill } from "@/lib/purchases";
import { hasAllAccess } from "@/lib/subscriptions";
import { buildSkillMd } from "@/lib/skill-package";
import { getDb, schema } from "@/lib/db";
import { newId } from "@/lib/ids";
import { site } from "@/lib/config";
import { categories } from "@/content/categories";

/**
 * Yoda Skills MCP server (Streamable HTTP, stateless JSON responses).
 * Free: search the catalogue. Paid: read the skills you own (or every official skill with All-access).
 */

export const SERVER_INFO = { name: "yoda-skills", title: "Yoda Skills", version: "1.0.0" };
export const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
export type RpcRequest = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, unknown> };
export type RpcResponse = { jsonrpc: "2.0"; id: string | number | null; result?: unknown; error?: { code: number; message: string; data?: Json } };
export type McpUser = { id: string; email: string; name: string };

export const TOOLS = [
  {
    name: "search_skills",
    title: "Search Yoda Skills skills",
    description: "Search the Yoda Skills catalogue of expert AI skills by task, tool or outcome. Returns slugs, titles, what each skill does and whether you already own it.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "What you need, e.g. 'technical SEO audit' or 'Blender product renders'." },
        category: { type: "string", enum: categories.map((c) => c.slug), description: "Optional category filter." },
        limit: { type: "integer", minimum: 1, maximum: 25, default: 8 },
      },
      required: ["query"],
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "list_my_skills",
    title: "List my skills",
    description: "List the skills this account can use (purchased, authored, or every official skill with All-access).",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_skill",
    title: "Load a skill",
    description: "Load a skill's full SKILL.md instructions and the list of its bundled files. Follow the returned instructions to perform the task. Requires owning the skill or All-access.",
    inputSchema: { type: "object", properties: { slug: { type: "string", description: "Skill slug from search_skills or list_my_skills." } }, required: ["slug"] },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_skill_file",
    title: "Read a bundled file",
    description: "Read one bundled file (script, template or reference) of a skill you own, e.g. scripts/audit.py.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string" }, path: { type: "string", description: "Relative path as listed by get_skill." } },
      required: ["slug", "path"],
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
] as const;

const text = (t: string, isError = false) => ({ content: [{ type: "text", text: t }], ...(isError ? { isError: true } : {}) });

async function hasPaidAccess(userId: string) {
  if (await hasAllAccess(userId)) return true;
  return (await getOwnedSlugs(userId)).length > 0;
}

const PAYWALL = `MCP access is a paid feature. Get All-access (every skill + MCP) at ${site.url}/pricing, or buy any skill at ${site.url} to use the skills you own here.`;

export async function callTool(user: McpUser, name: string, args: Record<string, unknown>) {
  switch (name) {
    case "search_skills": {
      const q = String(args.query ?? "").slice(0, 200);
      const cat = typeof args.category === "string" ? args.category : null;
      const limit = Math.min(25, Math.max(1, Number(args.limit ?? 8) || 8));
      const all = await getAllSummaries();
      const owned = new Set(await getOwnedSlugs(user.id));
      const hits = all
        .filter((s) => !cat || s.category === cat)
        .map((s) => ({ s, score: scoreSkill(s, q) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
      if (!hits.length) return text(`No skill matches "${q}". Browse ${site.url}`);
      return text(
        hits
          .map(({ s }) => `- ${s.title} (slug: ${s.slug})${owned.has(s.slug) ? " [owned]" : ""}\n  ${s.tagline}${s.proof ? `\n  Tested: ${s.proof.headline}` : ""}\n  ${site.url}/skills/${s.slug}`)
          .join("\n"),
      );
    }
    case "list_my_skills": {
      if (!(await hasPaidAccess(user.id))) return text(PAYWALL, true);
      const owned = new Set(await getOwnedSlugs(user.id));
      const all = await getAllSummaries();
      const mine = all.filter((s) => owned.has(s.slug));
      return text(`${mine.length} skills available${(await hasAllAccess(user.id)) ? " (All-access)" : ""}:\n` + mine.map((s) => `- ${s.title} (slug: ${s.slug}) — ${s.tagline}`).join("\n"));
    }
    case "get_skill":
    case "get_skill_file": {
      const slug = String(args.slug ?? "");
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return text("Invalid slug.", true);
      const skill = await getSkill(slug);
      if (!skill) return text(`Unknown skill "${slug}". Use search_skills first.`, true);
      if (!(await ownsSkill(user.id, slug))) return text(`You don't own "${skill.title}" yet. Buy it (from €2.99) at ${site.url}/skills/${slug} or get every skill with All-access (from €9.99/month) at ${site.url}/pricing.`, true);
      const full = { ...skill, ...(await getSkillContent(skill)) };
      const db = await getDb();
      await db.insert(schema.download).values({ id: newId("dl_"), userId: user.id, skillSlug: slug, via: "api" });
      if (name === "get_skill") {
        const files = (full.files ?? []).map((f) => `- ${f.path} (${f.content.length} chars)`).join("\n") || "- (no bundled files)";
        return text(`${buildSkillMd(full)}\n\n---\nBundled files (read with get_skill_file):\n${files}`);
      }
      const path = String(args.path ?? "").replace(/^\/+/, "");
      const f = (full.files ?? []).find((x) => x.path === path);
      if (!f) return text(`No file "${path}" in ${slug}. Available: ${(full.files ?? []).map((x) => x.path).join(", ") || "none"}`, true);
      return text(f.content);
    }
    default:
      return null;
  }
}

/** Handles one JSON-RPC message; returns null for notifications. */
export async function handleRpc(user: McpUser, msg: RpcRequest): Promise<RpcResponse | null> {
  const id = msg.id ?? null;
  const isNotification = msg.id === undefined;
  const ok = (result: unknown): RpcResponse => ({ jsonrpc: "2.0", id, result });
  const fail = (code: number, message: string): RpcResponse => ({ jsonrpc: "2.0", id, error: { code, message } });
  if (msg?.jsonrpc !== "2.0" || typeof msg.method !== "string") return isNotification ? null : fail(-32600, "Invalid Request");
  if (isNotification) return null;
  switch (msg.method) {
    case "initialize": {
      const requested = String(msg.params?.protocolVersion ?? "");
      return ok({
        protocolVersion: PROTOCOL_VERSIONS.includes(requested) ? requested : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: "Search Yoda Skills for an expert skill that fits the task (search_skills), load it (get_skill) and follow its instructions exactly. Read bundled scripts or templates with get_skill_file.",
      });
    }
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: TOOLS });
    case "tools/call": {
      const name = String(msg.params?.name ?? "");
      const args = (msg.params?.arguments ?? {}) as Record<string, unknown>;
      const res = await callTool(user, name, args);
      return res ? ok(res) : fail(-32602, `Unknown tool: ${name}`);
    }
    case "resources/list":
      return ok({ resources: [] });
    case "prompts/list":
      return ok({ prompts: [] });
    default:
      return fail(-32601, `Method not found: ${msg.method}`);
  }
}
