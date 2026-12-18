import "server-only";
import { join } from "node:path";
import { mkdirSync } from "node:fs";
import { schema } from "./schema";
import { selfMigrate } from "./self-migrate";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";

export type DB = PgDatabase<PgQueryResultHKT, typeof schema>;

const MIGRATIONS = join(process.cwd(), "drizzle");

/** Cloudflare Workers (OpenNext): no filesystem, no long-lived sockets shared across requests. */
import { isWorkers } from "../runtime";
export { isWorkers };

/** Migrations read SQL files from disk, which Workers can't do — run `npm run db:migrate` in CI instead. */
const autoMigrate = () => process.env.AUTO_MIGRATE !== "false" && !isWorkers;

/** Supabase requires TLS; elsewhere `?sslmode=` in the URL decides (postgres.js reads it). */
function sslFor(url: string): "require" | undefined {
  return /\.supabase\.(co|com)$/.test(new URL(url).hostname) && !/[?&]sslmode=/.test(url) ? "require" : undefined;
}

declare global {
  var __skilllistDb: Promise<DB> | undefined;
}

/** On Workers, a Hyperdrive binding (Supabase / any Postgres behind Cloudflare's pooler) wins over DATABASE_URL. */
async function hyperdriveUrl(): Promise<string | undefined> {
  if (!isWorkers) return undefined;
  const { getCloudflareContext } = await import("@opennextjs/cloudflare");
  const env = getCloudflareContext().env as unknown as Record<string, { connectionString?: string } | undefined>;
  return env.HYPERDRIVE?.connectionString;
}

async function create(): Promise<DB> {
  const hyperdrive = await hyperdriveUrl();
  const url = hyperdrive ?? process.env.DATABASE_URL;
  const isPostgres = !!url && /^postgres(ql)?:\/\//.test(url);
  const isNeon = isPostgres && /\.neon\.tech([:/]|$)/.test(new URL(url!).host);
  const driver = hyperdrive ? "postgres" : (process.env.DATABASE_DRIVER ?? (isNeon ? "neon-http" : "postgres"));

  if (!isPostgres && isWorkers) throw new Error("DATABASE_URL (postgres://…) is required on Cloudflare Workers");

  if (isPostgres && driver === "neon-http") {
    // Neon over HTTPS: stateless per query — safe on Workers and serverless, no pool to manage.
    const { neon } = await import("@neondatabase/serverless");
    const { drizzle } = await import("drizzle-orm/neon-http");
    const client = neon(url!);
    const db = drizzle(client, { schema });
    if (isWorkers && process.env.DB_SELF_MIGRATE !== "false") await selfMigrate(async (q) => (await client.query(q)) as Record<string, unknown>[]);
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

  if (isPostgres && isWorkers) {
    // Postgres over TCP (Supabase, any host) on Workers: a socket belongs to the request that opened it,
    // so each request gets its own small client; callers keep one DB object that routes to it.
    const { default: postgres } = await import("postgres");
    const { drizzle } = await import("drizzle-orm/postgres-js");
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const open = () => postgres(url!, { max: 2, prepare: false, fetch_types: false, idle_timeout: 5, connect_timeout: 10, ssl: sslFor(url!) });
    const perRequest = new WeakMap<object, DB>();
    const current = (): DB => {
      const { ctx } = getCloudflareContext();
      let db = perRequest.get(ctx);
      if (!db) {
        db = drizzle(open(), { schema }) as unknown as DB;
        perRequest.set(ctx, db);
      }
      return db;
    };
    const sql = open();
    const exec = async (q: string) => [...(await sql.unsafe(q))] as Record<string, unknown>[];
    const applied = await selfMigrate(exec, (fn) =>
      sql.begin(async (tx) => {
        await tx.unsafe("SELECT pg_advisory_xact_lock(724617)");
        await fn(async (q) => [...(await tx.unsafe(q))] as Record<string, unknown>[]);
      }).then(() => undefined),
    );
    if (applied) console.log(`[db] applied ${applied} migration(s)`);
    await sql.end({ timeout: 1 });
    return new Proxy({} as DB, {
      get(_, prop) {
        const db = current() as unknown as Record<string | symbol, unknown>;
        const v = db[prop];
        return typeof v === "function" ? (v as (...a: unknown[]) => unknown).bind(db) : v;
      },
    });
  }

  if (isPostgres) {
    const { default: postgres } = await import("postgres");
    const { drizzle } = await import("drizzle-orm/postgres-js");
    const client = postgres(url, { max: Number(process.env.DATABASE_POOL_SIZE ?? 5), prepare: false, ssl: sslFor(url) });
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
