import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllTools, getOfficialSkills, summarize } from "@/lib/catalog";
import { faqItems } from "@/content/faq";
import { Marketplace } from "@/components/skills/marketplace";
import { StaticGrid } from "@/components/skills/static-grid";
import { RecentlyViewed } from "@/components/skills/recently-viewed";
import { PRICE_LABEL, site } from "@/lib/config";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} — Claude Skills catalog, ${PRICE_LABEL} each`,
  },
  description: site.description,
  alternates: { canonical: "/" },
};

/** The catalog is the home page. */
export default async function Home() {
  // Official catalogue only: the page is a static file; Workshop skills are merged client-side.
  const skills = getOfficialSkills().map(summarize);
  const tools = getAllTools(skills);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: site.name,
        url: site.url,
        potentialAction: {
          "@type": "SearchAction",
          target: `${site.url}/?q={query}`,
          "query-input": "required name=query",
        },
      },
      {
        "@type": "Organization",
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: String(f.a) },
        })),
      },
    ],
  };
  return (
    <>
      <div className="container-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <section className="reveal max-w-3xl pb-10 pt-12 md:pb-14 md:pt-16">
          <h1 className="text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[0.96] tracking-[-0.05em]">
            Claude Skills that <span className="ink-mark">show their work</span>.
          </h1>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">
            {skills.length} expert skills, each tested on a real task before you buy. {PRICE_LABEL} once, yours forever.
          </p>
        </section>
        <div id="catalogue" className="scroll-mt-16" />
        <RecentlyViewed />
        <Suspense fallback={<StaticGrid skills={skills} />}>
          <Marketplace skills={skills} tools={tools} />
        </Suspense>
      </div>
    </>
  );
}
