import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllTools, getOfficialSkills, summarize } from "@/lib/catalog";
import { faqItems } from "@/content/faq";
import { Marketplace } from "@/components/skills/marketplace";
import { StaticGrid } from "@/components/skills/static-grid";
import { RecentlyViewed } from "@/components/skills/recently-viewed";
import { PRICE_LABEL, site } from "@/lib/config";
import { Price, T } from "@/i18n/locale";
import { AiStrip } from "@/components/ai-logos";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} — AI skills for Claude, ChatGPT, Gemini & more · ${PRICE_LABEL} each`,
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
        <section className="mx-auto flex max-w-3xl flex-col items-center pb-8 pt-9 text-center md:pb-10 md:pt-12">
          <h1 className="text-[clamp(1.9rem,4.2vw,3.1rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
            <span className="hero-soft">
              <T k="home.titleA" />
            </span>{" "}
            <span>
              <T k="home.titleB" />
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            <T k="home.lead" vars={{ n: skills.length }} />
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <a href="/pricing" className="inline-flex h-9 items-center gap-1.5 rounded-full bg-fg px-4 text-[13.5px] font-medium text-bg transition-opacity hover:opacity-85" data-testid="hero-all-access">
              <T k="home.allAccess" /> <Price kind="monthly" />
              <span className="opacity-60">
                <T k="common.perMonth" />
              </span>
            </a>
            <span className="text-[13px] text-muted">
              <T k="home.fine" /> <Price kind="skill" className="text-fg-soft" />
            </span>
            <AiStrip max={9} className="w-full justify-center md:w-auto" />
          </div>
        </section>
        <div id="catalogue" className="scroll-mt-20" />
        <RecentlyViewed />
        <Suspense fallback={<StaticGrid skills={skills} />}>
          <Marketplace skills={skills} tools={tools} />
        </Suspense>
      </div>
    </>
  );
}
