import "server-only";
import { eq, sql } from "drizzle-orm";
import { getDb, schema } from "./db";
import { isLang } from "@/i18n/languages";
import { isCurrency, normCurrency } from "./pricing";

export type UserState = { cart: string[]; wishlist: string[]; recent: string[]; lang: string | null; currency: string | null; version: number };
export type StatePatch = Partial<Omit<UserState, "version">>;

const EMPTY: UserState = { cart: [], wishlist: [], recent: [], lang: null, currency: null, version: 0 };
const LIMITS = { cart: 100, wishlist: 200, recent: 12 } as const;

const slugs = (v: unknown, max: number) =>
  Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && /^[a-z0-9-]{1,80}$/.test(x)))].slice(0, max) : undefined;

/** Validates untrusted input; unknown or invalid fields are dropped. */
export function parsePatch(input: unknown): StatePatch {
  const o = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const p: StatePatch = {};
  for (const k of ["cart", "wishlist", "recent"] as const) {
    const v = slugs(o[k], LIMITS[k]);
    if (v) p[k] = v;
  }
  if (o.lang === null || (typeof o.lang === "string" && isLang(o.lang))) p.lang = o.lang as string | null;
  if (o.currency === null || (typeof o.currency === "string" && isCurrency(o.currency))) p.currency = o.currency === null ? null : normCurrency(o.currency as string);
  return p;
}

export async function getUserState(userId: string): Promise<UserState> {
  const db = await getDb();
  const [row] = await db.select().from(schema.userState).where(eq(schema.userState.userId, userId));
  return row ? { cart: row.cart, wishlist: row.wishlist, recent: row.recent, lang: row.lang, currency: row.currency, version: row.version } : EMPTY;
}

/** Last-writer-wins per field; bumps the version so other devices know to pull. */
export async function saveUserState(userId: string, patch: StatePatch): Promise<UserState> {
  const db = await getDb();
  const [row] = await db
    .insert(schema.userState)
    .values({ userId, ...patch, version: 1 })
    .onConflictDoUpdate({ target: schema.userState.userId, set: { ...patch, version: sql`${schema.userState.version} + 1`, updatedAt: new Date() } })
    .returning();
  return { cart: row.cart, wishlist: row.wishlist, recent: row.recent, lang: row.lang, currency: row.currency, version: row.version };
}
