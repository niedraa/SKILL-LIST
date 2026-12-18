import { describe, expect, it } from "vitest";
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { readMigrationFiles } from "drizzle-orm/migrator";
import { selfMigrate } from "@/lib/db/self-migrate";
import { MIGRATIONS } from "@/lib/db/migrations.generated";
import { getDb, schema } from "@/lib/db";
import { getUserState, parsePatch, saveUserState } from "@/lib/user-state";

describe("self-migration (Workers)", () => {
  it("embeds exactly the drizzle migrations on disk", () => {
    const disk = readMigrationFiles({ migrationsFolder: join(process.cwd(), "drizzle") });
    expect(MIGRATIONS.map((m) => m.hash)).toEqual(disk.map((m) => m.hash));
    expect(readFileSync(join(process.cwd(), "drizzle/0003_lock_public_api.sql"), "utf8")).toContain("ENABLE ROW LEVEL SECURITY");
  });

  it("migrates an empty database once, locks every table behind RLS, and is idempotent", async () => {
    const pg = new PGlite();
    const exec = async (q: string) => (await pg.query(q)).rows as Record<string, unknown>[];
    expect(await selfMigrate(exec)).toBe(MIGRATIONS.length);
    expect(await selfMigrate(exec)).toBe(0);
    const tables = (await exec(`SELECT relname, relrowsecurity FROM pg_class WHERE relnamespace = 'public'::regnamespace AND relkind = 'r'`)) as { relname: string; relrowsecurity: boolean }[];
    expect(tables.map((t) => t.relname).sort()).toEqual(
      ["account", "api_token", "download", "favorite", "guest_claim", "order", "purchase", "review", "session", "subscription", "user", "user_state", "verification", "workshop_skill"].sort(),
    );
    expect(tables.every((t) => t.relrowsecurity)).toBe(true);
    await pg.close();
  });

  it("only applies what an already-migrated database is missing", async () => {
    const pg = new PGlite();
    const exec = async (q: string) => (await pg.query(q)).rows as Record<string, unknown>[];
    await exec(`CREATE SCHEMA "drizzle"`);
    await exec(`CREATE TABLE "drizzle"."__drizzle_migrations" (id SERIAL PRIMARY KEY, hash text NOT NULL, created_at bigint)`);
    for (const m of MIGRATIONS.slice(0, 2)) {
      for (const s of m.statements) await exec(s);
      await exec(`INSERT INTO "drizzle"."__drizzle_migrations" (hash, created_at) VALUES ('${m.hash}', ${m.createdAt})`);
    }
    expect(await selfMigrate(exec)).toBe(MIGRATIONS.length - 2);
    await pg.close();
  });
});

describe("synced user state", () => {
  it("validates input", () => {
    expect(parsePatch({ cart: ["ok-slug", "BAD SLUG", "ok-slug"], lang: "fr", currency: "jpy", evil: 1 })).toEqual({ cart: ["ok-slug"], lang: "fr", currency: "JPY" });
    expect(parsePatch({ lang: "xx", currency: "zzz" })).toEqual({});
    expect(parsePatch(null)).toEqual({});
    expect(parsePatch({ recent: Array.from({ length: 30 }, (_, i) => `s-${i}`) }).recent).toHaveLength(12);
  });

  it("saves per field and bumps the version on every write", async () => {
    const db = await getDb();
    await db.insert(schema.user).values({ id: "u_state", email: "state@test.dev", name: "State" }).onConflictDoNothing();
    expect((await getUserState("u_state")).version).toBe(0);
    const a = await saveUserState("u_state", { cart: ["a-skill"], lang: "ja" });
    expect(a).toMatchObject({ cart: ["a-skill"], wishlist: [], lang: "ja", version: 1 });
    const b = await saveUserState("u_state", { wishlist: ["w-skill"], currency: "JPY" });
    expect(b).toMatchObject({ cart: ["a-skill"], wishlist: ["w-skill"], lang: "ja", currency: "JPY", version: 2 });
    expect(await getUserState("u_state")).toEqual(b);
  });
});
