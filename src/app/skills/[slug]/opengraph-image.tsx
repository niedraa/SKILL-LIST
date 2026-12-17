import { ogImage, ogSize } from "@/lib/og";
import { getOfficialSkills, getSkill } from "@/lib/catalog";
import { categoryBySlug } from "@/content/categories";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Claude Skill on SkillList";

export function generateStaticParams() {
  return getOfficialSkills().map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = await getSkill(slug);
  if (!s) return ogImage({ eyebrow: "SkillList", title: "Skill not found", subtitle: "" });
  const c = categoryBySlug[s.category];
  return ogImage({ eyebrow: `${c.name} · No. ${String(s.no).padStart(3, "0")}`, title: s.title, subtitle: s.tagline });
}
