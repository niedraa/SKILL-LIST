import type { MetadataRoute } from "next";
import { getAllSkills, getOfficialSkills } from "@/lib/catalog";
import { categories } from "@/content/categories";
import { collections } from "@/content/collections";
import { site } from "@/lib/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const skills = await getAllSkills().catch(() => getOfficialSkills());
  const statics = ["", "/pricing", "/categories", "/collections", "/workshop", "/docs", "/faq", "/terms", "/privacy"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  return [
    ...statics,
    ...categories.map((c) => ({ url: `${site.url}/categories/${c.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...collections.map((c) => ({ url: `${site.url}/collections/${c.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...skills.map((s) => ({ url: `${site.url}/skills/${s.slug}`, lastModified: s.publishedAt, changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
}
