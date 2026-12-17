import "server-only";
import { unstable_cache } from "next/cache";
import { isWorkers } from "./runtime";
import { sql } from "drizzle-orm";
import type { SkillStats } from "./search";

export const STATS_TAG = "skill-stats";

/** Aggregated sales / downloads / ratings per skill. Runtime only (never at build). */
export const getAllStats = isWorkers ? loadAllStats : unstable_cache(loadAllStats, [STATS_TAG], { tags: [STATS_TAG], revalidate: 60 });

async function loadAllStats(): Promise<Record<string, SkillStats>> {
  if (process.env.NEXT_PHASE === "phase-production-build") return {};
  const { getDb } = await import("./db");
  const db = await getDb();
  const res = await db.execute<{ slug: string; sales: number; downloads: number; rating: number | null; reviews: number }>(sql`
    with s as (select skill_slug as slug, count(*)::int as sales from purchase group by 1),
         d as (select skill_slug as slug, count(*)::int as downloads from download group by 1),
         r as (select skill_slug as slug, avg(rating)::float as rating, count(*)::int as reviews from review group by 1),
         k as (select slug from s union select slug from d union select slug from r)
    select k.slug, coalesce(s.sales,0) as sales, coalesce(d.downloads,0) as downloads, r.rating, coalesce(r.reviews,0) as reviews
    from k left join s on s.slug=k.slug left join d on d.slug=k.slug left join r on r.slug=k.slug`);
  const rows = (Array.isArray(res) ? res : (res as { rows: unknown[] }).rows) as {
    slug: string;
    sales: number;
    downloads: number;
    rating: number | null;
    reviews: number;
  }[];
  const out: Record<string, SkillStats> = {};
  for (const r of rows)
    out[r.slug] = {
      sales: Number(r.sales),
      downloads: Number(r.downloads),
      rating: r.rating == null ? 0 : Math.round(Number(r.rating) * 10) / 10,
      reviews: Number(r.reviews),
    };
  return out;
}

export async function getStatsSafe(): Promise<Record<string, SkillStats>> {
  try {
    return await getAllStats();
  } catch (e) {
    console.error("[stats] unavailable", e);
    return {};
  }
}
