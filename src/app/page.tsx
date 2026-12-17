import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllTools, getOfficialSkills, summarize } from "@/lib/catalog";
import { categories } from "@/content/categories";
import { faqItems } from "@/content/faq";
import { Marketplace } from "@/components/skills/marketplace";
import { StaticGrid } from "@/components/skills/static-grid";
import { RecentlyViewed } from "@/components/skills/recently-viewed";
import { CountUp } from "@/components/home/count-up";
import { ToolMarquee } from "@/components/home/tool-marquee";
import { ProofReel, type ReelItem } from "@/components/home/proof-reel";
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
  const official = getOfficialSkills();
  const verified = skills.filter((s) => s.proof).length;
  const scripts = official.reduce((n, s) => n + s.filePaths.filter((f) => /^scripts\//.test(f)).length, 0);
  // One verified run with a visual per craft, in catalogue order.
  const reel: ReelItem[] = [];
  for (const c of categories) {
    const hit = skills.find((s) => s.category === c.slug && s.proof?.thumb);
    if (hit) reel.push({ slug: hit.slug, title: hit.title, craft: c.name, headline: hit.proof!.headline, stat: hit.proof!.stat, thumb: hit.proof!.thumb! });
    if (reel.length === 10) break;
  }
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
        <section className="grid gap-12 pb-12 pt-10 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
          <div className="reveal">
            <div className="meta flex items-center gap-2">
              <span className="inline-block size-1.5 animate-pulse bg-fg" /> Catalogue — Vol. 01 · Winter 2026
            </div>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.3rem,4.9vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.05em]">
              Claude Skills that <span className="ink-mark">show their work</span>.
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted">
              {skills.length} expert skills for SEO, Blender, Figma, books, code, data and more. Every page shows a <span className="text-fg">real run on sample input</span> — the
              command, the files it produced, the renders — so you see exactly what you get. {PRICE_LABEL} once, yours forever.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#catalogue" className="group inline-flex h-12 items-center gap-3 bg-fg px-6 text-[14.5px] text-bg transition-opacity hover:opacity-90" data-testid="hero-browse">
                Browse {skills.length} skills <span className="arrow">↓</span>
              </a>
              {reel[0] && (
                <a href={`/skills/${reel[0].slug}#proof`} className="group inline-flex h-12 items-center gap-3 border border-fg px-6 text-[14.5px] transition-colors hover:bg-bg-sunken">
                  See a verified run <span className="arrow">→</span>
                </a>
              )}
            </div>
            <ul className="mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-2.5 text-[13px] sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {["Verified run per skill", "Instant download", "14-day refund", "Lifetime updates"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <svg viewBox="0 0 12 12" className="size-3 shrink-0" aria-hidden>
                    <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal lg:pl-4">
            <ProofReel items={reel} />
          </div>
        </section>
        <dl className="reveal grid grid-cols-2 border-y border-fg sm:grid-cols-5">
          {[
            { k: "Skills", v: <CountUp to={skills.length} /> },
            { k: "Crafts", v: <CountUp to={categories.length} /> },
            { k: "Verified runs", v: <CountUp to={verified} /> },
            { k: "Bundled scripts", v: <CountUp to={scripts} /> },
            { k: "Per skill", v: PRICE_LABEL },
          ].map(({ k, v }) => (
            <div key={k} className="border-border px-4 py-5 sm:border-r sm:last:border-r-0 [&:nth-child(odd)]:border-r sm:[&:nth-child(odd)]:border-r">
              <dt className="meta">{k}</dt>
              <dd className="font-display mt-2 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-none">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ToolMarquee tools={tools} />
      <div className="container-page">
        <ol className="grid border-x border-b border-border md:grid-cols-3">
          {[
            [
              "Find",
              "Search by task, tool or outcome. Every page shows a verified run, the deliverables and a free preview of the SKILL.md.",
            ],
            [
              "Buy once",
              `${PRICE_LABEL} per skill — no subscription. Lifetime re-downloads and updates.`,
            ],
            [
              "Drop into Claude",
              "Unzip into ~/.claude/skills or upload in Claude.ai. Claude loads it whenever it is relevant.",
            ],
          ].map(([t, d], i) => (
            <li
              key={t}
              className="reveal flex gap-4 border-border p-5 md:border-r md:last:border-r-0"
              style={{ ["--i" as string]: i }}
            >
              <span className="font-display text-[1.6rem] leading-none text-muted">
                0{i + 1}
              </span>
              <div>
                <div className="text-[15px] font-medium">{t}</div>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  {d}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div id="catalogue" className="scroll-mt-16 pt-12" />
        <RecentlyViewed />
        <Suspense fallback={<StaticGrid skills={skills} />}>
          <Marketplace skills={skills} tools={tools} />
        </Suspense>
      </div>
    </>
  );
}
