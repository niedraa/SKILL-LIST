import "server-only";
import { randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";
import { getDb, schema } from "./db";
import { newId, sha256 } from "./ids";
import { getCurrentUser, type SessionUser } from "./auth";

export const TOKEN_PREFIX = "skl_";

export async function createApiToken(userId: string, name: string) {
  const secret = TOKEN_PREFIX + randomBytes(24).toString("base64url");
  const db = await getDb();
  const id = newId("tok_");
  await db.insert(schema.apiToken).values({ id, userId, name: name.slice(0, 60) || "CLI", prefix: secret.slice(0, 10), tokenHash: sha256(secret) });
  return { id, token: secret };
}

/** Resolves the caller from a `Bearer skl_…` token or, failing that, the session cookie. */
export async function resolveCaller(req: Request): Promise<{ user: Pick<SessionUser, "id" | "email" | "name">; via: "api" | "web" } | null> {
  const header = req.headers.get("authorization");
  const m = header?.match(/^Bearer\s+(skl_[A-Za-z0-9_-]{20,})$/);
  if (m) {
    const db = await getDb();
    const [row] = await db
      .select({ id: schema.user.id, email: schema.user.email, name: schema.user.name, tokenId: schema.apiToken.id })
      .from(schema.apiToken)
      .innerJoin(schema.user, eq(schema.user.id, schema.apiToken.userId))
      .where(eq(schema.apiToken.tokenHash, sha256(m[1])));
    if (!row) return null;
    await db.update(schema.apiToken).set({ lastUsedAt: new Date() }).where(eq(schema.apiToken.id, row.tokenId));
    return { user: { id: row.id, email: row.email, name: row.name }, via: "api" };
  }
  if (header) return null;
  const u = await getCurrentUser();
  return u ? { user: u, via: "web" } : null;
}
