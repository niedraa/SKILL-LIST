import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getAllSummaries, getAllTools } from "@/lib/catalog";
import { categories } from "@/content/categories";
import { faqItems } from "@/content/faq";
import { Marketplace } from "@/components/skills/marketplace";
import { StaticGrid } from "@/components/skills/static-grid";
import { RecentlyViewed } from "@/components/skills/recently-viewed";
import { PRICE_LABEL, site } from "@/lib/config";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Claude Skills catalog, ${PRICE_LABEL} each` },
  description: site.description,
  alternates: { canonical: "/" },
};

/** The catalog is the home page. */
export default async function Home() {
  const skills = await getAllSummaries();
  const tools = getAllTools(skills);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: site.name, url: site.url, potentialAction: { "@type": "SearchAction", target: `${site.url}/?q={query}`, "query-input": "required name=query" } },
      { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/icon.svg` },
      { "@type": "FAQPage", mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: String(f.a) } })) },
    ],
  };
  return (
    <div className="container-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="grid gap-4 pb-6 pt-8 md:grid-cols-[1fr_auto] md:items-end md:pt-10">
        <h1 className="text-[clamp(2rem,4.2vw,3.6rem)] font-medium leading-[0.95] tracking-[-0.045em]">
          {skills.length} Claude Skills. <span className="text-muted">{PRICE_LABEL} each.</span>
        </h1>
        <div className="max-w-xs text-[13px] leading-relaxed text-muted md:text-right">
          Expert playbooks across {categories.length} crafts — from SEO to Blender. Drop one into Claude Code, Claude.ai or the API.
          <div className="mt-3 flex gap-4 text-fg md:justify-end">
            <Link href="/docs" className="underline underline-offset-4">
              How it works
            </Link>
            <Link href="/workshop" className="underline underline-offset-4">
              Sell a skill
            </Link>
          </div>
        </div>
      </section>
      <RecentlyViewed />
      <Suspense fallback={<StaticGrid skills={skills} />}>
        <Marketplace skills={skills} tools={tools} />
      </Suspense>
    </div>
  );
}
