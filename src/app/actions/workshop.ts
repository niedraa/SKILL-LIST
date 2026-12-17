"use server";

import { redirect } from "next/navigation";
import { refresh, revalidateTag } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { requireUser, isAdmin, getCurrentUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { newId } from "@/lib/ids";
import { canSubmit, lintSkill, parseSkillMd, slugify, type DraftInput, type LintIssue } from "@/lib/skill-lint";
import { getOwnDraft, rowToDraft, slugTaken } from "@/lib/workshop";
import { workshopTemplates } from "@/content/workshop-templates";
import { COMMUNITY_TAG } from "@/lib/catalog";
import { sendEmail, layout, escapeHtml } from "@/lib/email";
import { site } from "@/lib/config";

const str = (max: number) => z.string().max(max);
const Draft = z.object({
  slug: str(64),
  title: str(60),
  category: str(40),
  tagline: str(140),
  description: str(1024),
  tools: z.array(str(40)).max(12),
  tags: z.array(str(30)).max(10),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  examplePrompts: z.array(str(300)).max(6),
  outcomes: z.array(str(200)).max(8),
  body: str(60_000),
  files: z.array(z.object({ path: str(120), content: str(100_000) })).max(20),
});

async function uniqueSlug(base: string, exceptId?: string) {
  const root = slugify(base) || "my-skill";
  let slug = root;
  for (let i = 2; await slugTaken(slug, exceptId); i++) slug = `${root.slice(0, 60)}-${i}`;
  return slug;
}

export async function createDraft(form: FormData) {
  const user = await requireUser();
  const templateId = String(form.get("template") ?? "workflow");
  const imported = String(form.get("skillmd") ?? "").slice(0, 80_000);
  const tpl = workshopTemplates.find((t) => t.id === templateId) ?? workshopTemplates[0];
  let title = String(form.get("title") ?? "").trim().slice(0, 60) || "Untitled skill";
  let description = "";
  let body = tpl.body.replaceAll("{{title}}", title);
  let files = tpl.files ?? [];
  if (imported.trim()) {
    const parsed = parseSkillMd(imported);
    if (parsed.name) title = parsed.name.split("-").map((w) => w[0]?.toUpperCase() + w.slice(1)).join(" ").slice(0, 60);
    description = (parsed.description ?? "").slice(0, 1024);
    body = parsed.body;
    files = [];
  }
  const db = await getDb();
  const id = newId("wsk_");
  await db.insert(schema.workshopSkill).values({
    id,
    authorId: user.id,
    slug: await uniqueSlug(title),
    title,
    category: String(form.get("category") ?? "productivity"),
    description,
    body,
    files,
  });
  redirect(`/workshop/${id}`);
}

export type SaveResult = { ok: boolean; issues: LintIssue[]; savedAt?: string; error?: string; status?: string };

export async function saveDraft(id: string, input: DraftInput): Promise<SaveResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, issues: [], error: "Your session expired — please sign in again." };
  const row = await getOwnDraft(user.id, id);
  if (!row) return { ok: false, issues: [], error: "Draft not found." };
  if (row.status === "approved" || row.status === "pending")
    return { ok: false, issues: [], error: row.status === "pending" ? "This skill is in review. Withdraw it to edit." : "This skill is live. Unpublish it to edit.", status: row.status };
  const parsed = Draft.safeParse(input);
  if (!parsed.success) return { ok: false, issues: [], error: parsed.error.issues[0]?.message ?? "Invalid draft" };
  const d = parsed.data;
  const issues = lintSkill(d);
  if (d.slug && (await slugTaken(d.slug, id))) issues.unshift({ field: "slug", severity: "error", message: "This name is already taken. Pick another one." });
  const db = await getDb();
  await db
    .update(schema.workshopSkill)
    .set({
      ...d,
      tools: d.tools.map((t) => t.trim()).filter(Boolean),
      tags: d.tags.map((t) => t.trim().toLowerCase()).filter(Boolean),
      status: row.status === "rejected" ? "draft" : row.status,
      updatedAt: new Date(),
    })
    .where(eq(schema.workshopSkill.id, id));
  return { ok: true, issues, savedAt: new Date().toISOString(), status: row.status === "rejected" ? "draft" : row.status };
}

export async function submitDraft(id: string): Promise<{ ok: boolean; error?: string; issues?: LintIssue[] }> {
  const user = await requireUser();
  const row = await getOwnDraft(user.id, id);
  if (!row) return { ok: false, error: "Draft not found." };
  if (row.status !== "draft" && row.status !== "rejected") return { ok: false, error: "Already submitted." };
  const draft = rowToDraft(row);
  const issues = lintSkill(draft);
  if (await slugTaken(draft.slug, id)) issues.unshift({ field: "slug", severity: "error", message: "This name is already taken." });
  if (!canSubmit(issues)) return { ok: false, error: "Fix the errors before submitting.", issues };
  const db = await getDb();
  await db.update(schema.workshopSkill).set({ status: "pending", submittedAt: new Date(), reviewNote: null }).where(eq(schema.workshopSkill.id, id));
  refresh();
  return { ok: true };
}

export async function withdrawDraft(id: string) {
  const user = await requireUser();
  const db = await getDb();
  const row = await getOwnDraft(user.id, id);
  if (!row) return;
  await db
    .update(schema.workshopSkill)
    .set({ status: "draft", publishedAt: row.status === "approved" ? null : row.publishedAt })
    .where(and(eq(schema.workshopSkill.id, id), eq(schema.workshopSkill.authorId, user.id)));
  if (row.status === "approved") revalidateTag(COMMUNITY_TAG, { expire: 0 });
  refresh();
}

export async function deleteDraft(id: string) {
  const user = await requireUser();
  const db = await getDb();
  const row = await getOwnDraft(user.id, id);
  if (!row) return;
  // Published skills that were sold cannot be deleted (buyers keep access) — unpublish instead.
  if (row.status === "approved") return;
  await db.delete(schema.workshopSkill).where(and(eq(schema.workshopSkill.id, id), eq(schema.workshopSkill.authorId, user.id)));
  redirect("/workshop");
}

/* ───────────── Moderation ───────────── */

async function requireAdmin() {
  const user = await requireUser();
  if (!isAdmin(user)) throw new Error("Forbidden");
  return user;
}

export async function moderate(id: string, decision: "approve" | "reject", note?: string) {
  await requireAdmin();
  const db = await getDb();
  const [row] = await db.select().from(schema.workshopSkill).where(eq(schema.workshopSkill.id, id));
  if (!row || row.status !== "pending") return { ok: false };
  if (decision === "approve") {
    if (await slugTaken(row.slug, id)) return { ok: false, error: "Slug collision" };
    await db.update(schema.workshopSkill).set({ status: "approved", publishedAt: new Date(), reviewNote: note?.slice(0, 1000) || null }).where(eq(schema.workshopSkill.id, id));
    revalidateTag(COMMUNITY_TAG, { expire: 0 });
  } else {
    await db.update(schema.workshopSkill).set({ status: "rejected", reviewNote: note?.slice(0, 1000) || "Please improve your skill and resubmit." }).where(eq(schema.workshopSkill.id, id));
  }
  const [author] = await db.select().from(schema.user).where(eq(schema.user.id, row.authorId));
  if (author)
    void sendEmail({
      to: author.email,
      subject: decision === "approve" ? `🎉 “${row.title}” is live on ${site.name}` : `Changes requested for “${row.title}”`,
      text: decision === "approve" ? `Your skill is live: ${site.url}/skills/${row.slug}` : `Reviewer note: ${note ?? ""}\nEdit: ${site.url}/workshop/${row.id}`,
      html: layout(
        decision === "approve" ? "Your skill is live" : "Changes requested",
        decision === "approve"
          ? `<p style="color:#b4b4c4">“${escapeHtml(row.title)}” is now listed. You earn on every sale.</p><a href="${site.url}/skills/${row.slug}" style="color:#a78bfa">View listing →</a>`
          : `<p style="color:#b4b4c4">${escapeHtml(note ?? "")}</p><a href="${site.url}/workshop/${row.id}" style="color:#a78bfa">Edit your skill →</a>`,
      ),
    }).catch(() => {});
  refresh();
  return { ok: true };
}

/* ───────────── AI drafting ───────────── */

export async function aiDraft(id: string, brief: string): Promise<{ draft?: DraftInput; error?: string }> {
  const user = await requireUser();
  const { aiDraftEnabled, draftSkillWithClaude } = await import("@/lib/ai-draft");
  const { rateLimit } = await import("@/lib/rate-limit");
  if (!aiDraftEnabled()) return { error: "AI drafting isn’t configured on this server." };
  const text = brief.trim();
  if (text.length < 20) return { error: "Describe your skill in at least 20 characters." };
  if (text.length > 4000) return { error: "Keep the brief under 4,000 characters." };
  if (!rateLimit(`ai:${user.id}`, 5, 60 * 60_000).ok) return { error: "You’ve used 5 AI drafts this hour. Try again later." };
  const row = await getOwnDraft(user.id, id);
  if (!row) return { error: "Draft not found." };
  try {
    const d = await draftSkillWithClaude(text, { title: row.title, category: row.category });
    return {
      draft: {
        ...d,
        slug: await uniqueSlug(d.slug || d.title, id),
        title: d.title.slice(0, 60),
        tagline: d.tagline.slice(0, 140),
        description: d.description.replace(/[<>]/g, "").slice(0, 1024),
        tools: d.tools.slice(0, 12),
        tags: d.tags.map((t) => t.toLowerCase()).slice(0, 10),
        examplePrompts: d.examplePrompts.slice(0, 6),
        outcomes: d.outcomes.slice(0, 8),
        files: row.files,
      },
    };
  } catch (e) {
    console.error("[ai-draft]", e);
    return { error: e instanceof Error && !/api key|auth/i.test(e.message) ? e.message : "AI drafting failed. Please try again." };
  }
}
