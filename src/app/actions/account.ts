"use server";

import { refresh } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { createApiToken } from "@/lib/api-auth";

export async function createToken(name: string): Promise<{ token?: string; error?: string }> {
  const user = await requireUser();
  const parsed = z.string().trim().min(1).max(60).safeParse(name || "CLI");
  if (!parsed.success) return { error: "Give your token a name (max 60 characters)." };
  const db = await getDb();
  const existing = await db.select({ id: schema.apiToken.id }).from(schema.apiToken).where(eq(schema.apiToken.userId, user.id));
  if (existing.length >= 10) return { error: "You can have at most 10 tokens. Revoke one first." };
  const { token } = await createApiToken(user.id, parsed.data);
  refresh();
  return { token };
}

export async function revokeToken(id: string) {
  const user = await requireUser();
  const db = await getDb();
  await db.delete(schema.apiToken).where(and(eq(schema.apiToken.id, id), eq(schema.apiToken.userId, user.id)));
  refresh();
}

export async function updateProfile(_: { ok?: boolean; error?: string }, form: FormData): Promise<{ ok?: boolean; error?: string }> {
  const user = await requireUser();
  const parsed = z
    .object({ name: z.string().trim().min(1).max(80), bio: z.string().trim().max(280).optional().default("") })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  const db = await getDb();
  await db.update(schema.user).set({ name: parsed.data.name, bio: parsed.data.bio || null, updatedAt: new Date() }).where(eq(schema.user.id, user.id));
  refresh();
  return { ok: true };
}
