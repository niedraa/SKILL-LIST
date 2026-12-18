import { sql } from "drizzle-orm";
import { boolean, index, integer, jsonb, pgTable, primaryKey, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

/* ───────────────────────── Auth (Better Auth) ───────────────────────── */

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: text("role").notNull().default("user"),
  bio: text("bio"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("session_user_idx").on(t.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => [index("account_user_idx").on(t.userId)],
);

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/* ───────────────────────── Commerce ───────────────────────── */

export const order = pgTable(
  "order",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    status: text("status", { enum: ["pending", "paid", "failed", "refunded"] }).notNull().default("pending"),
    items: jsonb("items").$type<string[]>().notNull(),
    totalCents: integer("total_cents").notNull(),
    currency: text("currency").notNull().default("eur"),
    provider: text("provider", { enum: ["stripe", "polar", "demo"] }).notNull(),
    providerSessionId: text("provider_session_id"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    paidAt: timestamp("paid_at"),
  },
  (t) => [index("order_user_idx").on(t.userId), uniqueIndex("order_provider_session_idx").on(t.providerSessionId)],
);

export const purchase = pgTable(
  "purchase",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    skillSlug: text("skill_slug").notNull(),
    orderId: text("order_id")
      .notNull()
      .references(() => order.id, { onDelete: "cascade" }),
    priceCents: integer("price_cents").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.skillSlug] }), index("purchase_skill_idx").on(t.skillSlug)],
);

export const download = pgTable(
  "download",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    skillSlug: text("skill_slug").notNull(),
    via: text("via", { enum: ["web", "api"] }).notNull().default("web"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("download_skill_idx").on(t.skillSlug)],
);

export const review = pgTable(
  "review",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    skillSlug: text("skill_slug").notNull(),
    rating: integer("rating").notNull(),
    title: text("title"),
    body: text("body").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => [uniqueIndex("review_user_skill_idx").on(t.userId, t.skillSlug), index("review_skill_idx").on(t.skillSlug)],
);

export const favorite = pgTable(
  "favorite",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    skillSlug: text("skill_slug").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.skillSlug] })],
);

/* ───────────────────────── Workshop (community skills) ───────────────────────── */

export type WorkshopFile = { path: string; content: string };

export const workshopSkill = pgTable(
  "workshop_skill",
  {
    id: text("id").primaryKey(),
    authorId: text("author_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    category: text("category").notNull(),
    tagline: text("tagline").notNull().default(""),
    description: text("description").notNull().default(""),
    tools: jsonb("tools").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
    tags: jsonb("tags").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
    level: text("level", { enum: ["beginner", "intermediate", "advanced"] }).notNull().default("intermediate"),
    examplePrompts: jsonb("example_prompts").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
    outcomes: jsonb("outcomes").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
    body: text("body").notNull().default(""),
    files: jsonb("files").$type<WorkshopFile[]>().notNull().default(sql`'[]'::jsonb`),
    status: text("status", { enum: ["draft", "pending", "approved", "rejected"] }).notNull().default("draft"),
    reviewNote: text("review_note"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
    submittedAt: timestamp("submitted_at"),
    publishedAt: timestamp("published_at"),
  },
  (t) => [uniqueIndex("workshop_slug_idx").on(t.slug), index("workshop_author_idx").on(t.authorId), index("workshop_status_idx").on(t.status)],
);

/* ───────────────────────── API tokens (CLI / automation) ───────────────────────── */

export const apiToken = pgTable(
  "api_token",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    prefix: text("prefix").notNull(),
    tokenHash: text("token_hash").notNull().unique(),
    lastUsedAt: timestamp("last_used_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("api_token_user_idx").on(t.userId)],
);

/* ───────────────────────── All-access subscription ───────────────────────── */

export const subscription = pgTable(
  "subscription",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    provider: text("provider", { enum: ["polar", "demo"] }).notNull(),
    /** Polar subscription id (null for demo). */
    providerSubscriptionId: text("provider_subscription_id"),
    /** Polar checkout id that created it, to attach the subscription before the webhook arrives. */
    providerCheckoutId: text("provider_checkout_id"),
    providerCustomerId: text("provider_customer_id"),
    plan: text("plan", { enum: ["monthly", "yearly"] }).notNull(),
    status: text("status", { enum: ["pending", "trialing", "active", "past_due", "canceled", "revoked"] }).notNull().default("pending"),
    currentPeriodEnd: timestamp("current_period_end"),
    cancelAtPeriodEnd: boolean("cancel_at_period_end").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => [
    index("subscription_user_idx").on(t.userId),
    uniqueIndex("subscription_provider_sub_idx").on(t.providerSubscriptionId),
    uniqueIndex("subscription_provider_checkout_idx").on(t.providerCheckoutId),
  ],
);

/* ───────────────────────── Synced per-user state ───────────────────────── */

/** Everything a signed-in visitor keeps between devices: cart, wishlist, recently viewed, language, currency. */
export const userState = pgTable("user_state", {
  userId: text("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  cart: jsonb("cart").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  wishlist: jsonb("wishlist").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  recent: jsonb("recent").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  lang: text("lang"),
  currency: text("currency"),
  /** Bumped on every write; clients compare it to know whether to pull. */
  version: integer("version").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/* ───────────────────────── Guest checkout ───────────────────────── */

/**
 * Pay-without-an-account: the checkout is tied to the buyer's browser by a one-time token (cookie, only
 * its hash is stored). Once the payment is confirmed the token signs that browser in — only when the
 * account was created by this checkout (autoLogin); an existing account must sign in itself.
 */
export const guestClaim = pgTable(
  "guest_claim",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    tokenHash: text("token_hash").notNull(),
    kind: text("kind", { enum: ["order", "subscription"] }).notNull(),
    /** order.id, or subscription.id */
    refId: text("ref_id").notNull(),
    autoLogin: boolean("auto_login").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    usedAt: timestamp("used_at"),
  },
  (t) => [index("guest_claim_user_idx").on(t.userId)],
);

export const schema = { user, session, account, verification, order, purchase, download, review, favorite, workshopSkill, apiToken, subscription, userState, guestClaim };
