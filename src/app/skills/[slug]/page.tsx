import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getAllSkills, getOfficialSkills, getRelated, getSkill } from "@/lib/catalog";
import { categoryBySlug } from "@/content/categories";
import { PurchasePanel } from "@/components/skills/purchase-panel";
import { InstallTabs } from "@/components/skills/install-tabs";
import { Reviews } from "@/components/skills/reviews";
import { SkillCard, SkillGrid } from "@/components/skills/skill-card";
import { CopyButton } from "@/components/ui/copy-button";
import { previewBody } from "@/lib/skill-package";
import { headings, renderMarkdown } from "@/lib/markdown";
import { toSummary } from "@/lib/skill-types";
import { PRICE_CENTS, PRICE_LABEL, site } from "@/lib/config";
import { compatLabel, formatDate, levelLabel } from "@/lib/utils";
import { catNo } from "@/lib/format";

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
    openGraph: { title, description: skill.tagline, url: `/skills/${skill.slug}`, type: "website" },
    twitter: { card: "summary_large_image", title, description: skill.tagline },
  };
}

export default async function SkillPage({ params }: PageProps<"/skills/[slug]">) {
  const { slug } = await params;
  const skill = await getSkill(slug);
  if (!skill) notFound();
  const all = await getAllSkills();
  const related = getRelated(all, skill, 4);
  const cat = categoryBySlug[skill.category];
  const { preview, truncated } = previewBody(skill.body);
  const toc = headings(skill.body);
  const files = ["SKILL.md", "README.md", ...(skill.files ?? []).map((f) => f.path)];
  const words = skill.body.split(/\s+/).length;
  const locked = Math.max(0, 100 - Math.round((preview.length / skill.body.length) * 100));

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
        image: `${site.url}/skills/${skill.slug}/opengraph-image`,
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

      <nav aria-label="Breadcrumb" className="meta flex gap-2 pt-8">
        <Link href="/" className="hover:text-fg">
          Catalog
        </Link>
        <span>/</span>
        <Link href={`/categories/${cat.slug}`} className="hover:text-fg">
          {cat.name}
        </Link>
        <span>/</span>
        <span className="text-fg">{catNo(skill.no)}</span>
      </nav>

      <header className="border-b border-fg pb-10 pt-10">
        <div className="meta flex flex-wrap gap-x-4 gap-y-1">
          <span>{catNo(skill.no)}</span>
          <span>{cat.name}</span>
          <span>{levelLabel[skill.level]}</span>
          <span>{skill.source === "official" ? "SkillList Studio" : `By ${skill.author.name}`}</span>
        </div>
        <h1 className="mt-6 max-w-5xl text-[clamp(2.4rem,6vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.045em]">{skill.title}</h1>
        <p className="mt-6 max-w-3xl text-xl leading-snug tracking-[-0.015em] text-muted md:text-2xl">{skill.tagline}</p>
      </header>

      <div className="grid gap-12 pt-4 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          <Section n="01" title="What you get">
            <ol className="divide-y divide-border border-y border-border">
              {skill.outcomes.map((o, i) => (
                <li key={o} className="grid grid-cols-[2.5rem_1fr] gap-2 py-3 text-[15px]">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  {o}
                </li>
              ))}
            </ol>
          </Section>

          <Section n="02" title="Ask Claude">
            <ul className="divide-y divide-border border-y border-border">
              {skill.examplePrompts.map((p) => (
                <li key={p} className="group flex items-center gap-4 py-3 text-[15px]">
                  <span className="flex-1">“{p}”</span>
                  <CopyButton value={p} className="opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100" />
                </li>
              ))}
            </ul>
          </Section>

          <Section n="03" title="When Claude uses it">
            <p className="max-w-2xl text-[15px] leading-relaxed">{skill.description}</p>
            {toc.length > 0 && <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted">Contents — {toc.join(" / ")}</p>}
          </Section>

          <Section n="04" title="SKILL.md" aside={truncated ? `Preview · ${locked}% locked` : "Full skill"}>
            <div id="preview" className="relative border border-border">
              <div className="flex justify-between border-b border-border px-5 py-2.5 font-mono text-[11px] text-muted">
                <span>{skill.slug}/SKILL.md</span>
                <span>{words.toLocaleString("en")} words</span>
              </div>
              <pre className="overflow-x-auto border-b border-border bg-bg-sunken px-5 py-4 font-mono text-[11px] leading-relaxed text-muted">{`---\nname: ${skill.slug}\ndescription: ${skill.description.slice(0, 110)}…\n---`}</pre>
              <div className="prose prose-sm prose-skill max-w-none px-5 py-6 md:px-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(preview, { demote: true }) }} />
              {truncated && (
                <div className="absolute inset-x-0 bottom-0 flex h-48 items-end justify-center bg-gradient-to-t from-bg via-bg/95 to-transparent pb-8">
                  <span className="border border-fg bg-bg px-4 py-2 font-mono text-xs">The remaining {locked}% unlocks with purchase — {PRICE_LABEL}</span>
                </div>
              )}
            </div>
          </Section>

          <Section n="05" title="Install">
            <InstallTabs slug={skill.slug} />
          </Section>

          <Section n="06" title="Reviews" id="reviews">
            <Suspense fallback={<div className="skeleton h-32" />}>
              <Reviews slug={skill.slug} />
            </Suspense>
          </Section>
        </div>

        <aside className="lg:sticky lg:top-20 lg:self-start lg:pt-10">
          <div className="border border-fg p-5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-3xl tracking-tight">{PRICE_LABEL}</span>
              <span className="meta">One-time · VAT incl.</span>
            </div>
            <div className="mt-5">
              <PurchasePanel slug={skill.slug} title={skill.title} />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">Lifetime access and updates. Refund within 14 days if it doesn’t work for you.</p>
          </div>
          <dl className="mt-6 divide-y divide-border border-y border-border text-[13px]">
            {[
              ["Files", files.length],
              ["Instructions", `${words.toLocaleString("en")} words`],
              ["Updated", formatDate(skill.publishedAt)],
              ["Level", levelLabel[skill.level]],
              ["Works with", skill.compatibility.map((c) => compatLabel[c]).join(", ")],
            ].map(([k, v]) => (
              <div key={String(k)} className="flex justify-between gap-4 py-2.5">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
            <div className="py-2.5">
              <dt className="text-muted">Tools</dt>
              <dd className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                {skill.tools.map((t) => (
                  <Link key={t} href={`/?tool=${encodeURIComponent(t)}`} className="underline decoration-border underline-offset-4 hover:decoration-fg">
                    {t}
                  </Link>
                ))}
              </dd>
            </div>
          </dl>
          <div className="mt-6 font-mono text-[11px] leading-6 text-muted">
            <div className="text-fg">{skill.slug}/</div>
            {files.map((f) => (
              <div key={f} className="truncate pl-3">
                {f}
              </div>
            ))}
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <div className="mb-6 flex items-baseline justify-between border-b border-fg pb-3">
            <h2 className="text-2xl font-medium tracking-[-0.03em]">Pairs well with</h2>
            <Link href={`/categories/${cat.slug}`} className="text-[13px] underline underline-offset-4">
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
    <section id={id} className="grid gap-4 border-b border-border py-10 md:grid-cols-[11rem_1fr] md:gap-8">
      <div>
        <div className="meta">{n}</div>
        <h2 className="mt-1 text-[15px] font-medium tracking-tight">{title}</h2>
        {aside && <div className="meta mt-2">{aside}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
