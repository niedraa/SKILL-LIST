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
        <section className="mx-auto flex max-w-4xl flex-col items-center pb-14 pt-16 text-center md:pb-20 md:pt-24">
          <a href="/docs#verification" className="group inline-flex items-center gap-2 rounded-full border border-border bg-bg-elev py-1 pl-1 pr-3 text-[12.5px] text-fg-soft shadow-sm transition-colors hover:border-fg/25">
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
              <T k="home.badgeTag" />
            </span>
            <T k="home.badge" />
            <span className="arrow text-muted">→</span>
          </a>
          <h1 className="mt-7 text-[clamp(2.6rem,7vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            <span className="hero-soft block">
              <T k="home.titleA" />
            </span>{" "}
            <span className="block">
              <T k="home.titleB" />
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted md:text-[18px]">
            <T k="home.lead" vars={{ n: skills.length }} />
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#catalogue" className="inline-flex h-11 items-center rounded-full bg-fg px-6 text-[14.5px] font-medium text-bg transition-opacity hover:opacity-85">
              <T k="home.browse" />
            </a>
            <a href="/pricing" className="inline-flex h-11 items-center gap-1.5 rounded-full border border-border bg-bg-elev px-6 text-[14.5px] font-medium shadow-sm transition-colors hover:border-fg/25" data-testid="hero-all-access">
              <T k="home.allAccess" /> <Price kind="monthly" />
              <span className="text-muted">
                <T k="common.perMonth" />
              </span>
            </a>
          </div>
          <p className="mt-5 text-[13px] text-muted">
            <T k="home.fine" /> <Price kind="skill" className="text-fg-soft" />
          </p>
          <div className="mt-10 flex flex-col items-center gap-3">
            <span className="eyebrow">
              <T k="home.worksWith" />
            </span>
            <AiStrip max={9} />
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
