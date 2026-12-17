import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllTools, getOfficialSkills } from "@/lib/catalog";
import { toSummary } from "@/lib/skill-types";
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
  // Official catalogue only: the page is a static file; Workshop skills are merged client-side.
  const skills = getOfficialSkills().map(toSummary);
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
      <section className="grid gap-6 border-b border-fg pb-6 pt-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <div className="meta">Catalogue — Vol. 01 · Winter 2026</div>
          <h1 className="mt-3 max-w-2xl text-[clamp(1.6rem,2.6vw,2.35rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            Claude Skills, written by specialists. <span className="text-muted">One price, {PRICE_LABEL}.</span>
          </h1>
        </div>
        <dl className="grid grid-cols-3 border border-border bg-bg-elev text-[12px] md:w-[26rem]">
          {[
            ["Skills", String(skills.length)],
            ["Crafts", String(categories.length)],
            ["Each", PRICE_LABEL],
          ].map(([k, v]) => (
            <div key={k} className="border-r border-border px-3 py-2.5 last:border-0">
              <dt className="meta">{k}</dt>
              <dd className="font-display mt-1 text-xl">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <div className="mt-5" />
      <RecentlyViewed />
      <Suspense fallback={<StaticGrid skills={skills} />}>
        <Marketplace skills={skills} tools={tools} />
      </Suspense>
    </div>
  );
}
