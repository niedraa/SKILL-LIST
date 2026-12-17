import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllTools, getOfficialSkills } from "@/lib/catalog";
import { toSummary } from "@/lib/skill-types";
import { categories } from "@/content/categories";
import { faqItems } from "@/content/faq";
import { Marketplace } from "@/components/skills/marketplace";
import { StaticGrid } from "@/components/skills/static-grid";
import { RecentlyViewed } from "@/components/skills/recently-viewed";
import { CountUp } from "@/components/home/count-up";
import { ToolMarquee } from "@/components/home/tool-marquee";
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
  const skills = getOfficialSkills().map(toSummary);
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
        <section className="grid gap-10 pb-10 pt-12 md:grid-cols-[1fr_auto] md:items-end md:pt-16">
          <div className="reveal">
            <div className="meta flex items-center gap-2">
              <span className="inline-block size-1.5 animate-pulse bg-fg" />{" "}
              Catalogue — Vol. 01 · Winter 2026
            </div>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.1rem,4.4vw,3.9rem)] font-medium leading-[0.98] tracking-[-0.045em]">
              Claude Skills, written by specialists.{" "}
              <span className="text-muted">One price, {PRICE_LABEL}.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
              Expert playbooks with scripts and templates — SEO audits, Blender
              pipelines, Figma systems, books, code, data and more. Drop one
              into Claude Code, Claude.ai or the API and it works like a
              specialist.
            </p>
          </div>
          <dl className="reveal grid grid-cols-3 border border-fg bg-bg-elev text-[12px] shadow-[6px_6px_0_0_var(--fg)] md:w-[28rem]">
            {[
              { k: "Skills", v: <CountUp to={skills.length} /> },
              { k: "Crafts", v: <CountUp to={categories.length} /> },
              { k: "Each", v: PRICE_LABEL },
            ].map(({ k, v }) => (
              <div
                key={k}
                className="border-r border-border px-4 py-4 last:border-0"
              >
                <dt className="meta">{k}</dt>
                <dd className="font-display mt-1.5 text-[1.7rem] leading-none">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <ToolMarquee tools={tools} />
      <div className="container-page">
        <ol className="grid border-x border-b border-border md:grid-cols-3">
          {[
            [
              "Find",
              "Search 180 skills by task, tool or outcome. Every page shows the plate, the deliverables and a free preview.",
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
        <div className="mt-12" />
        <RecentlyViewed />
        <Suspense fallback={<StaticGrid skills={skills} />}>
          <Marketplace skills={skills} tools={tools} />
        </Suspense>
      </div>
    </>
  );
}
