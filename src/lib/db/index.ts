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
  if (url && /^postgres(ql)?:\/\//.test(url)) {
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
