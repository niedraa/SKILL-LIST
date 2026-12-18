import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllTools, getOfficialSkills, summarize } from "@/lib/catalog";
import { faqItems } from "@/content/faq";
import { Marketplace } from "@/components/skills/marketplace";
import { StaticGrid } from "@/components/skills/static-grid";
import { RecentlyViewed } from "@/components/skills/recently-viewed";
import { PRICE_LABEL, site } from "@/lib/config";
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
        <section className="reveal flex flex-wrap items-end justify-between gap-x-10 gap-y-3 pb-6 pt-10 md:pt-12">
          <div>
            <h1 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              AI skills that <span className="ink-mark">show their work</span>.
            </h1>
            <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-muted">
              {skills.length} expert skills for Claude, ChatGPT, Gemini, Cursor & every AI — each tested on a real task, so you see the result before you buy.
            </p>
            <AiStrip className="mt-4" max={9} />
          </div>
          <div className="flex items-center gap-2 text-[13px]">
            <span className="rounded-full bg-fg px-3 py-1.5 font-semibold text-bg">{PRICE_LABEL} each</span>
            <a href="/pricing" className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-1.5 font-semibold text-white hover:opacity-90" data-testid="hero-all-access">
              or all of them — €20/mo
            </a>
            <span className="hidden rounded-full border border-border px-3 py-1.5 text-fg-soft sm:inline">14-day refund</span>
          </div>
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
