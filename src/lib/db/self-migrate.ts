import { MIGRATIONS } from "./migrations.generated";

/** Runs one SQL string; returns rows. */
export type Exec = (sql: string) => Promise<Record<string, unknown>[]>;

/**
 * Applies the embedded drizzle migrations that the database hasn't seen yet, keeping drizzle-kit's
 * own bookkeeping (drizzle.__drizzle_migrations), so `npm run db:migrate` and this stay interchangeable.
 * `withLock` should run its callback inside a transaction holding an advisory lock when the driver can.
 */
export async function selfMigrate(exec: Exec, withLock: (fn: (exec: Exec) => Promise<void>) => Promise<void> = (fn) => fn(exec)) {
  const pending = async (run: Exec) => {
    await run(`CREATE SCHEMA IF NOT EXISTS "drizzle"`);
    await run(`CREATE TABLE IF NOT EXISTS "drizzle"."__drizzle_migrations" (id SERIAL PRIMARY KEY, hash text NOT NULL, created_at bigint)`);
    const [last] = await run(`SELECT created_at FROM "drizzle"."__drizzle_migrations" ORDER BY created_at DESC LIMIT 1`);
    const lastAt = last ? Number(last.created_at) : -1;
    return MIGRATIONS.filter((m) => m.createdAt > lastAt);
  };
  // Cheap path: nothing to do (one round-trip per isolate in the common case).
  if (!(await pending(exec)).length) return 0;
  let applied = 0;
  await withLock(async (run) => {
    for (const m of await pending(run)) {
      for (const stmt of m.statements) await run(stmt);
      await run(`INSERT INTO "drizzle"."__drizzle_migrations" (hash, created_at) VALUES ('${m.hash}', ${m.createdAt})`);
      applied++;
    }
  });
  return applied;
}
