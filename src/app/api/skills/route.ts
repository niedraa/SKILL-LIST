import { getAllSummaries } from "@/lib/catalog";
import { PRICE_CENTS, CURRENCY, site } from "@/lib/config";

/** Public catalog API: GET /api/skills */
export async function GET() {
  const skills = await getAllSummaries();
  return Response.json(
    {
      count: skills.length,
      price: { amount: PRICE_CENTS, currency: CURRENCY },
      skills: skills.map((s) => ({ ...s, url: `${site.url}/skills/${s.slug}` })),
    },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600", "Access-Control-Allow-Origin": "*" } },
  );
}

/** ISR: picks up newly approved Workshop skills within a minute. */
export const revalidate = 60;
