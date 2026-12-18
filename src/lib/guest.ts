import "server-only";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { and, eq, isNull } from "drizzle-orm";
import { z } from "zod";
import { getDb, schema } from "./db";
import { newId, sha256 } from "./ids";

/**
 * Pay without an account.
 *  1. The buyer gives an email in the cart widget (prefilled on the payment page).
 *  2. We find the account with that email, or create a passwordless one.
 *  3. The checkout is tied to this browser by a one-time token in an httpOnly cookie.
 *  4. Once the payment is confirmed, the success page redeems the token: a freshly created account is
 *     signed in right there; an existing account is never signed in this way (anyone can type an email),
 *     its owner signs in normally and finds the purchase in their library.
 */

const COOKIE = "ys_claim";
const MAX_AGE = 60 * 60 * 24;

export const Email = z.string().trim().toLowerCase().email().max(254);

export type GuestUser = { id: string; email: string; name: string; created: boolean };

export async function findOrCreateGuest(rawEmail: string): Promise<GuestUser> {
  const email = Email.parse(rawEmail);
  const db = await getDb();
  const [existing] = await db.select().from(schema.user).where(eq(schema.user.email, email));
  if (existing) return { id: existing.id, email, name: existing.name, created: false };
  const name = email.split("@")[0].replace(/[._+-]+/g, " ").trim().slice(0, 60) || "Buyer";
  const id = newId("usr_");
  const [row] = await db.insert(schema.user).values({ id, email, name }).onConflictDoNothing().returning();
  if (row) return { id, email, name, created: true };
  // Lost a race with another request for the same email.
  const [again] = await db.select().from(schema.user).where(eq(schema.user.email, email));
  return { id: again.id, email, name: again.name, created: false };
}

/** Ties this checkout to the current browser. Call from a server action (sets a cookie). */
export async function issueClaim(user: GuestUser, kind: "order" | "subscription", refId: string) {
  const token = randomBytes(32).toString("base64url");
  const id = newId("gc_");
  const db = await getDb();
  await db.insert(schema.guestClaim).values({ id, userId: user.id, tokenHash: sha256(token), kind, refId, autoLogin: user.created });
  (await cookies()).set(COOKIE, `${id}.${token}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && !/^http:\/\/localhost/.test(process.env.NEXT_PUBLIC_SITE_URL ?? ""),
    path: "/",
    maxAge: MAX_AGE,
  });
}

export type Claim = typeof schema.guestClaim.$inferSelect & { email: string };

/** The unused claim this browser holds, if its token checks out. Read-only (safe in server components). */
export async function currentClaim(): Promise<Claim | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  const m = raw && /^(gc_[A-Za-z0-9_-]{8,40})\.([A-Za-z0-9_-]{20,})$/.exec(raw);
  if (!m) return null;
  const db = await getDb();
  const [row] = await db
    .select({ claim: schema.guestClaim, email: schema.user.email })
    .from(schema.guestClaim)
    .innerJoin(schema.user, eq(schema.user.id, schema.guestClaim.userId))
    .where(and(eq(schema.guestClaim.id, m[1]), isNull(schema.guestClaim.usedAt)));
  if (!row) return null;
  const a = Buffer.from(row.claim.tokenHash);
  const b = Buffer.from(sha256(m[2]));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  if (Date.now() - row.claim.createdAt.getTime() > MAX_AGE * 1000) return null;
  return { ...row.claim, email: row.email };
}

/** Marks the claim used; true only for the first caller. */
export async function consumeClaim(id: string): Promise<boolean> {
  const db = await getDb();
  const done = await db
    .update(schema.guestClaim)
    .set({ usedAt: new Date() })
    .where(and(eq(schema.guestClaim.id, id), isNull(schema.guestClaim.usedAt)))
    .returning({ id: schema.guestClaim.id });
  return done.length === 1;
}

/** True when the account has no password and no social login (created by a guest checkout). */
export async function isPasswordless(userId: string) {
  const db = await getDb();
  const rows = await db.select({ id: schema.account.id }).from(schema.account).where(eq(schema.account.userId, userId)).limit(1);
  return rows.length === 0;
}
