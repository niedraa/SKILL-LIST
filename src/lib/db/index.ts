import "server-only";
import { join } from "node:path";
import { mkdirSync } from "node:fs";
import { schema } from "./schema";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";

export type DB = PgDatabase<PgQueryResultHKT, typeof schema>;

const MIGRATIONS = join(process.cwd(), "drizzle");

/** Cloudflare Workers (OpenNext): no filesystem, no long-lived sockets shared across requests. */
import { isWorkers } from "../runtime";
export { isWorkers };

/** Migrations read SQL files from disk, which Workers can't do — run `npm run db:migrate` in CI instead. */
const autoMigrate = () => process.env.AUTO_MIGRATE !== "false" && !isWorkers;

declare global {
  var __skilllistDb: Promise<DB> | undefined;
}

async function create(): Promise<DB> {
  const url = process.env.DATABASE_URL;
  const isPostgres = !!url && /^postgres(ql)?:\/\//.test(url);
  const isNeon = isPostgres && /\.neon\.tech([:/]|$)/.test(new URL(url!).host);
  const driver = process.env.DATABASE_DRIVER ?? (isNeon ? "neon-http" : "postgres");

  if (!isPostgres && isWorkers) throw new Error("DATABASE_URL (postgres://…) is required on Cloudflare Workers");

  if (isPostgres && driver === "neon-http") {
    // Neon over HTTPS: stateless per query — safe on Workers and serverless, no pool to manage.
    const { neon } = await import("@neondatabase/serverless");
    const { drizzle } = await import("drizzle-orm/neon-http");
    const db = drizzle(neon(url!), { schema });
    if (autoMigrate()) {
      const { migrate } = await import("drizzle-orm/neon-http/migrator");
      await migrate(db, { migrationsFolder: MIGRATIONS });
    }
    return db as unknown as DB;
  }

  if (isPostgres && driver === "neon-ws") {
    // Neon over WebSockets (long-running Node servers only).
    const { Pool, neonConfig } = await import("@neondatabase/serverless");
    const { drizzle } = await import("drizzle-orm/neon-serverless");
    const { default: ws } = await import("ws");
    neonConfig.webSocketConstructor = ws;
    const pool = new Pool({ connectionString: url, max: Number(process.env.DATABASE_POOL_SIZE ?? 5) });
    const db = drizzle(pool, { schema });
    if (autoMigrate()) {
      const { migrate } = await import("drizzle-orm/neon-serverless/migrator");
      await migrate(db, { migrationsFolder: MIGRATIONS });
    }
    return db as unknown as DB;
  }

  if (isPostgres) {
    const { default: postgres } = await import("postgres");
    const { drizzle } = await import("drizzle-orm/postgres-js");
    const client = postgres(url, { max: Number(process.env.DATABASE_POOL_SIZE ?? 5), prepare: false });
    const db = drizzle(client, { schema });
    if (autoMigrate()) {
      const { migrate } = await import("drizzle-orm/postgres-js/migrator");
      await migrate(db, { migrationsFolder: MIGRATIONS });
    }
    return db as unknown as DB;
  }

  // Zero-config local database: embedded Postgres (PGlite), persisted on disk. Imported through a
  // non-literal specifier so bundlers (OpenNext / Workers) leave the ~0.5 MB WASM engine out.
  const load = (m: string) => import(/* webpackIgnore: true */ /* turbopackIgnore: true */ m);
  const { PGlite } = (await load(["@electric-sql", "pglite"].join("/"))) as typeof import("@electric-sql/pglite");
  const { drizzle } = (await load(["drizzle-orm", "pglite"].join("/"))) as typeof import("drizzle-orm/pglite");
  const { migrate } = (await load(["drizzle-orm", "pglite", "migrator"].join("/"))) as typeof import("drizzle-orm/pglite/migrator");
  const dir = url?.startsWith("memory://") ? undefined : (url?.replace(/^file:/, "") || join(process.cwd(), ".data", "pglite"));
  if (dir) mkdirSync(dir, { recursive: true });
  const client = new PGlite(dir);
  const db = drizzle(client, { schema });
  await migrate(db, { migrationsFolder: MIGRATIONS });
  return db as unknown as DB;
}

/** Lazily-initialised singleton (survives HMR in dev). */
export function getDb(): Promise<DB> {
  globalThis.__skilllistDb ??= create().catch((err) => {
    globalThis.__skilllistDb = undefined;
    throw err;
  });
  return globalThis.__skilllistDb;
}

export { schema };
