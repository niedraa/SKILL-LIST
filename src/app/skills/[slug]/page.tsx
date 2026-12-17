import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOfficialSkills, getRelated, getSkill, getSkillContent } from "@/lib/catalog";
import { previewBody } from "@/lib/skill-package";
import { categoryBySlug } from "@/content/categories";
import { PurchasePanel } from "@/components/skills/purchase-panel";
import { InstallTabs } from "@/components/skills/install-tabs";
import { Reviews } from "@/components/skills/reviews";
import { SkillCard, SkillGrid } from "@/components/skills/skill-card";
import { CopyButton } from "@/components/ui/copy-button";
import { headings, renderMarkdown } from "@/lib/markdown";
import { toSummary } from "@/lib/skill-types";
import { PRICE_CENTS, PRICE_LABEL, site } from "@/lib/config";
import { compatLabel, formatDate, levelLabel } from "@/lib/utils";
import { catNo, categoryCode, figNo } from "@/lib/format";
import { SkillArt } from "@/components/skill-art";

export async function generateStaticParams() {
  return getOfficialSkills().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/skills/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const skill = await getSkill(slug);
  if (!skill) return { title: "Skill not found" };
  const title = `${skill.title} — Claude Skill`;
  return {
    title,
    description: `${skill.tagline} ${PRICE_LABEL}. ${skill.description}`.slice(0, 300),
    alternates: { canonical: `/skills/${skill.slug}` },
    keywords: [...skill.tags, ...skill.tools, "Claude skill", "SKILL.md"],
    openGraph: { title, description: skill.tagline, url: `/skills/${skill.slug}`, type: "website", images: [{ url: "/og.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description: skill.tagline, images: ["/og.png"] },
  };
}

export default async function SkillPage({ params }: PageProps<"/skills/[slug]">) {
  const { slug } = await params;
  const skill = await getSkill(slug);
  if (!skill) notFound();
  // Official-only so the page stays fully static (no runtime data dependency).
  const related = getRelated(getOfficialSkills(), skill, 4);
  const cat = categoryBySlug[skill.category];
  // Runs at build time for official skills (pages are prerendered), so the full text never ships in the server bundle.
  const { body } = await getSkillContent(skill);
  const { preview, truncated } = previewBody(body, Math.min(0.35, 2400 / Math.max(1, body.length)));
  const toc = headings(body);
  const words = skill.words;
  const files = ["SKILL.md", "README.md", ...skill.filePaths];
  const locked = Math.max(0, 100 - Math.round((preview.length / Math.max(1, skill.bodyLength)) * 100));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: skill.title,
        description: skill.description,
        sku: skill.slug,
        category: cat.name,
        brand: { "@type": "Brand", name: site.name },
        url: `${site.url}/skills/${skill.slug}`,
        image: `${site.url}/og.png`,
        offers: { "@type": "Offer", price: (PRICE_CENTS / 100).toFixed(2), priceCurrency: "EUR", availability: "https://schema.org/InStock", url: `${site.url}/skills/${skill.slug}` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Catalog", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: cat.name, item: `${site.url}/categories/${cat.slug}` },
          { "@type": "ListItem", position: 3, name: skill.title, item: `${site.url}/skills/${skill.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="container-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label="Breadcrumb" className="meta flex gap-2 border-b border-border py-3">
        <Link href="/" className="hover:text-fg">
          Catalogue
        </Link>
        <span>/</span>
        <Link href={`/categories/${cat.slug}`} className="hover:text-fg">
          {cat.name}
        </Link>
        <span>/</span>
        <span className="text-fg">{catNo(skill.no)}</span>
      </nav>

      {/* ── Specimen sheet ── */}
      <div className="grid gap-10 pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <figure className="reveal">
          <div className="crop border border-border">
            <SkillArt slug={skill.slug} category={skill.category} tools={skill.tools} title={skill.title} size="hero" />
          </div>
          <figcaption className="mt-3 flex justify-between gap-4 font-mono text-[10.5px] text-muted">
            <span>
              {figNo(skill.no)} — {skill.title}
            </span>
            <span>
              {categoryCode[skill.category]} / plate {skill.slug.length.toString().padStart(2, "0")}
            </span>
          </figcaption>
        </figure>

        <div className="lg:pt-1">
          <div className="meta flex flex-wrap gap-x-3 gap-y-1">
            <span className="text-fg">{catNo(skill.no)}</span>
            <span>{cat.name}</span>
            <span>{levelLabel[skill.level]}</span>
            <span>{skill.source === "official" ? "SkillList Studio" : `By ${skill.author.name}`}</span>
          </div>
          <h1 className="mt-4 text-[clamp(1.9rem,3.3vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em]">{skill.title}</h1>
          <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-muted">{skill.tagline}</p>

          <div className="mt-7 border border-fg bg-bg-elev p-5 shadow-[6px_6px_0_0_var(--fg)]">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="font-display text-2xl">{PRICE_LABEL}</span>
              <span className="meta">One-time · VAT incl. · lifetime updates</span>
            </div>
            <PurchasePanel slug={skill.slug} title={skill.title} />
          </div>

          <dl className="mt-6 text-[12.5px]">
            {[
              ["Package", `${files.length} files`],
              ["Instructions", `${words.toLocaleString("en")} words`],
              ["Level", levelLabel[skill.level]],
              ["Works with", skill.compatibility.map((c) => compatLabel[c]).join(", ")],
              ["Updated", formatDate(skill.publishedAt)],
              ["Refund", "14 days, no questions"],
            ].map(([k, v]) => (
              <div key={String(k)} className="flex items-baseline gap-2 py-1">
                <dt className="text-muted">{k}</dt>
                <span className="leader" aria-hidden />
                <dd className="text-right">{v}</dd>
              </div>
            ))}
            <div className="flex items-baseline gap-2 py-1">
              <dt className="text-muted">Tools</dt>
              <span className="leader" aria-hidden />
              <dd className="flex flex-wrap justify-end gap-x-2 text-right">
                {skill.tools.map((t) => (
                  <Link key={t} href={`/?tool=${encodeURIComponent(t)}`} className="underline decoration-border underline-offset-[3px] hover:decoration-fg">
                    {t}
                  </Link>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* ── Sections ── */}
      <div className="mt-16 border-t border-fg">
        <Section n="01" title="What you get">
          <ol className="grid gap-3 sm:grid-cols-2">
            {skill.outcomes.map((o, i) => (
              <li key={o} className="lift reveal border border-border bg-bg-elev p-4 text-[14px] leading-snug" style={{ ["--i" as string]: i }}>
                <span className="font-display mb-2 block text-[13px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                {o}
              </li>
            ))}
          </ol>
        </Section>

        <Section n="02" title="Ask Claude">
          <ul className="divide-y divide-border border-y border-border">
            {skill.examplePrompts.map((p) => (
              <li key={p} className="group flex items-center gap-4 py-2.5 text-[14px]">
                <span className="font-mono text-[11px] text-muted">&gt;</span>
                <span className={`flex-1 ${p === skill.examplePrompts[0] ? "caret" : ""}`}>{p}</span>
                <CopyButton value={p} className="opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100" />
              </li>
            ))}
          </ul>
        </Section>

        <Section n="03" title="When Claude uses it">
          <p className="max-w-2xl text-[14px] leading-relaxed">{skill.description}</p>
          {toc.length > 0 && (
            <ol className="mt-4 grid max-w-2xl gap-x-6 font-mono text-[11px] text-muted sm:grid-cols-2">
              {toc.map((h, i) => (
                <li key={h} className="flex gap-2 py-0.5">
                  <span>§{i + 1}</span>
                  <span className="truncate">{h}</span>
                </li>
              ))}
            </ol>
          )}
        </Section>

        <Section n="04" title="SKILL.md" aside={truncated ? `Preview · ${locked}% locked` : "Full skill"}>
          <div id="preview" className="relative border border-border bg-bg-elev">
            <div className="flex justify-between border-b border-border px-4 py-2 font-mono text-[10.5px] text-muted">
              <span>{skill.slug}/SKILL.md</span>
              <span>{words.toLocaleString("en")} words</span>
            </div>
            <pre className="overflow-x-auto border-b border-border bg-bg-sunken px-4 py-3 font-mono text-[11px] leading-relaxed text-muted">{`---\nname: ${skill.slug}\ndescription: ${skill.description.slice(0, 110)}…\n---`}</pre>
            <div className="prose prose-sm prose-skill max-w-none px-5 py-5 text-[13.5px] md:px-7" dangerouslySetInnerHTML={{ __html: renderMarkdown(preview, { demote: true }) }} />
            {truncated && (
              <div className="absolute inset-x-0 bottom-0 flex h-44 items-end justify-center bg-gradient-to-t from-bg-elev via-bg-elev/95 to-transparent pb-6">
                <span className="border border-fg bg-bg-elev px-3 py-1.5 font-mono text-[11px]">Remaining {locked}% unlocks with purchase — {PRICE_LABEL}</span>
              </div>
            )}
          </div>
          <div className="mt-4 font-mono text-[10.5px] leading-5 text-muted">
            <span className="text-fg">{skill.slug}/</span>
            {files.map((f) => (
              <span key={f} className="ml-3 inline-block">
                {f}
              </span>
            ))}
          </div>
        </Section>

        <Section n="05" title="Install">
          <InstallTabs slug={skill.slug} />
        </Section>

        <Section n="06" title="Reviews" id="reviews">
          <Reviews slug={skill.slug} />
        </Section>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <div className="mb-5 flex items-baseline justify-between border-b border-fg pb-2">
            <h2 className="meta text-fg">Pairs well with</h2>
            <Link href={`/categories/${cat.slug}`} className="meta underline underline-offset-4 hover:text-fg">
              All {cat.name}
            </Link>
          </div>
          <SkillGrid className="lg:grid-cols-4 2xl:grid-cols-4">
            {related.map((r) => (
              <SkillCard key={r.slug} skill={toSummary(r)} />
            ))}
          </SkillGrid>
        </section>
      )}
    </div>
  );
}

function Section({ n, title, aside, id, children }: { n: string; title: string; aside?: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="reveal grid gap-4 border-b border-border py-12 md:grid-cols-[14rem_1fr] md:gap-10">
      <div>
        <div className="font-display text-[22px] leading-none">{n}</div>
        <h2 className="mt-2 text-[13.5px] font-medium tracking-tight">{title}</h2>
        {aside && <div className="meta mt-1.5">{aside}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
