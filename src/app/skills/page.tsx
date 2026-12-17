import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllSummaries, getAllTools } from "@/lib/catalog";
import { Marketplace } from "@/components/skills/marketplace";
import { StaticGrid } from "@/components/skills/static-grid";
import { RecentlyViewed } from "@/components/skills/recently-viewed";
import { PageHeader } from "@/components/page-header";
import { PRICE_LABEL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Marketplace — every Claude Skill you need",
  description: `Browse expert-built Claude Agent Skills for SEO, AEO, Blender, Figma, writing, code, data and more. Instant search, ${PRICE_LABEL} each.`,
  alternates: { canonical: "/skills" },
};

export default async function SkillsPage() {
  const skills = await getAllSummaries();
  const tools = getAllTools(skills);
  return (
    <div className="container-page">
      <PageHeader
        eyebrow="Marketplace"
        title={
          <>
            {skills.length} skills. <span className="text-gradient">One flat price.</span>
          </>
        }
        description={`Every skill is a production-ready SKILL.md package with workflows, templates and scripts. ${PRICE_LABEL} each — no subscription, lifetime updates.`}
      />
      <RecentlyViewed />
      <Suspense fallback={<StaticGrid skills={skills} />}>
        <Marketplace skills={skills} tools={tools} />
      </Suspense>
    </div>
  );
}
