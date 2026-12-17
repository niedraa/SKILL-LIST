import { connection } from "next/server";
import { sql } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { paymentsMode } from "@/lib/payments";

/** Liveness/readiness probe for load balancers and uptime monitors. */
export async function GET() {
  await connection();
  const started = Date.now();
  try {
    const db = await getDb();
    await db.execute(sql`select 1`);
    return Response.json(
      { status: "ok", db: "ok", dbLatencyMs: Date.now() - started, payments: paymentsMode() },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json({ status: "error", db: "unreachable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
