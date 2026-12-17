import { connection } from "next/server";
import { getStatsSafe } from "@/lib/stats";

export async function GET() {
  await connection();
  const stats = await getStatsSafe();
  return Response.json({ stats }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
}
