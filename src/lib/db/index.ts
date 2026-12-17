import "server-only";
import { join } from "node:path";
import { mkdirSync } from "node:fs";
import { schema } from "./schema";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";

export type DB = PgDatabase<PgQueryResultHKT, typeof schema>;

const MIGRATIONS = join(process.cwd(), "drizzle");

declare global {
  var __skilllistDb: Promise<DB> | undefined;
}

async function create(): Promise<DB> {
  const url = process.env.DATABASE_URL;
  const isPostgres = !!url && /^postgres(ql)?:\/\//.test(url);
  const driver = process.env.DATABASE_DRIVER ?? (isPostgres && /\.neon\.tech([:/]|$)/.test(new URL(url!).host) ? "neon" : "postgres");

  if (isPostgres && driver === "neon") {
    // Neon over WebSockets: works on serverless platforms and supports interactive transactions.
    const { Pool, neonConfig } = await import("@neondatabase/serverless");
    const { drizzle } = await import("drizzle-orm/neon-serverless");
    const { default: ws } = await import("ws");
    neonConfig.webSocketConstructor = ws;
    const pool = new Pool({ connectionString: url, max: Number(process.env.DATABASE_POOL_SIZE ?? 5) });
    const db = drizzle(pool, { schema });
    if (process.env.AUTO_MIGRATE !== "false") {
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
    if (process.env.AUTO_MIGRATE !== "false") {
      const { migrate } = await import("drizzle-orm/postgres-js/migrator");
      await migrate(db, { migrationsFolder: MIGRATIONS });
    }
    return db as unknown as DB;
  }

  // Zero-config local database: embedded Postgres (PGlite), persisted on disk.
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");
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
