import { getCommunitySkills } from "@/lib/catalog";
import { toSummary } from "@/lib/skill-types";

export const dynamic = "force-dynamic";

/** Approved Workshop skills, merged client-side into the static catalogue. */
export async function GET() {
  const skills = (await getCommunitySkills()).map((s) => toSummary(s));
  return Response.json({ skills }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=600" } });
}
