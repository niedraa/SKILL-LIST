import "server-only";
import { and, eq, ne } from "drizzle-orm";
import { getDb, schema } from "./db";
import { isOfficialSlug } from "./catalog";
import type { DraftInput } from "./skill-lint";

export type WorkshopRow = typeof schema.workshopSkill.$inferSelect;

export async function getOwnDraft(userId: string, id: string): Promise<WorkshopRow | null> {
  const db = await getDb();
  const [row] = await db
    .select()
    .from(schema.workshopSkill)
    .where(and(eq(schema.workshopSkill.id, id), eq(schema.workshopSkill.authorId, userId)));
  return row ?? null;
}

export async function slugTaken(slug: string, exceptId?: string) {
  if (isOfficialSlug(slug)) return true;
  const db = await getDb();
  const rows = await db
    .select({ id: schema.workshopSkill.id })
    .from(schema.workshopSkill)
    .where(exceptId ? and(eq(schema.workshopSkill.slug, slug), ne(schema.workshopSkill.id, exceptId)) : eq(schema.workshopSkill.slug, slug))
    .limit(1);
  return rows.length > 0;
}

export function rowToDraft(r: WorkshopRow): DraftInput {
  return {
    slug: r.slug,
    title: r.title,
    category: r.category,
    tagline: r.tagline,
    description: r.description,
    tools: r.tools,
    tags: r.tags,
    level: r.level,
    examplePrompts: r.examplePrompts,
    outcomes: r.outcomes,
    body: r.body,
    files: r.files,
  };
}
