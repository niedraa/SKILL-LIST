/**
 * Applies SQL migrations from ./drizzle to DATABASE_URL using the same driver as the app
 * (Neon WebSockets for *.neon.tech, postgres-js otherwise). Usage: npm run db:migrate
 */
import { join } from "node:path";

const url = process.env.DATABASE_URL;
if (!url || !/^postgres(ql)?:\/\//.test(url)) {
  console.error("DATABASE_URL must be a postgres:// URL");
  process.exit(1);
}
const folder = join(process.cwd(), "drizzle");

async function main() {
  if (/\.neon\.tech([:/]|$)/.test(new URL(url!).host) && process.env.DATABASE_DRIVER !== "postgres") {
    const { Pool, neonConfig } = await import("@neondatabase/serverless");
    const { drizzle } = await import("drizzle-orm/neon-serverless");
    const { migrate } = await import("drizzle-orm/neon-serverless/migrator");
    const { default: ws } = await import("ws");
    neonConfig.webSocketConstructor = ws;
    const pool = new Pool({ connectionString: url });
    await migrate(drizzle(pool), { migrationsFolder: folder });
    await pool.end();
  } else {
    const { default: postgres } = await import("postgres");
    const { drizzle } = await import("drizzle-orm/postgres-js");
    const { migrate } = await import("drizzle-orm/postgres-js/migrator");
    const client = postgres(url!, { max: 1 });
    await migrate(drizzle(client), { migrationsFolder: folder });
    await client.end();
  }
  console.log("✓ migrations applied");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
