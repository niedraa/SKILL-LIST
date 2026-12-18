import { getSkill, getSkillContent } from "@/lib/catalog";
import { resolveCaller } from "@/lib/api-auth";
import { ownsSkill } from "@/lib/purchases";
import { buildSkillMd, buildSkillZip } from "@/lib/skill-package";
import { getDb, schema } from "@/lib/db";
import { newId } from "@/lib/ids";
import { site } from "@/lib/config";
import { rateLimit } from "@/lib/rate-limit";
import { buildExport, isExportFormat } from "@/lib/ai-exports";

/**
 * GET /api/v1/skills/:slug/download            → .zip package
 * GET /api/v1/skills/:slug/download?format=md  → raw SKILL.md
 * GET /api/v1/skills/:slug/download?format=chatgpt|gemini|cursor|copilot|agents|prompt → package for that AI
 * Auth: session cookie, or `Authorization: Bearer skl_…` (Account → API tokens).
 */
export async function GET(req: Request, ctx: RouteContext<"/api/v1/skills/[slug]/download">) {
  const { slug } = await ctx.params;
  const caller = await resolveCaller(req);
  if (!caller) return Response.json({ error: "unauthorized", message: "Sign in or pass a valid API token." }, { status: 401 });

  const limited = rateLimit(`dl:${caller.user.id}`, 60, 60_000);
  if (!limited.ok) return Response.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(limited.retryAfter) } });

  const skill = await getSkill(slug);
  if (!skill) return Response.json({ error: "not_found" }, { status: 404 });
  if (!(await ownsSkill(caller.user.id, slug)))
    return Response.json({ error: "payment_required", message: "Buy this skill or get All-access first.", url: `${site.url}/skills/${slug}`, pricing: `${site.url}/pricing` }, { status: 402 });

  const db = await getDb();
  await db.insert(schema.download).values({ id: newId("dl_"), userId: caller.user.id, skillSlug: slug, via: caller.via });

  const full = { ...skill, ...(await getSkillContent(skill)) };
  const format = new URL(req.url).searchParams.get("format");
  if (isExportFormat(format) && format !== "claude") {
    const out = buildExport(full, format, site.url);
    const bytes = typeof out.body === "string" ? new TextEncoder().encode(out.body) : out.body;
    return new Response(bytes as unknown as BodyInit, {
      headers: { "Content-Type": out.type, "Content-Disposition": `attachment; filename="${out.filename}"`, "Content-Length": String(bytes.byteLength), "Cache-Control": "private, no-store" },
    });
  }
  if (format === "md") {
    return new Response(buildSkillMd(full), {
      headers: { "Content-Type": "text/markdown; charset=utf-8", "Content-Disposition": `attachment; filename="SKILL.md"`, "Cache-Control": "private, no-store" },
    });
  }
  const zip = buildSkillZip(full, site.url);
  return new Response(zip as unknown as BodyInit, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${slug}.zip"`,
      "Content-Length": String(zip.byteLength),
      "Cache-Control": "private, no-store",
    },
  });
}
