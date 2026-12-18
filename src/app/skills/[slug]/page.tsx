import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOfficialSkills, getRelated, getSkill, getSkillContent, getSkillsByCategory, summarize } from "@/lib/catalog";
import { previewBody } from "@/lib/skill-package";
import { categoryBySlug } from "@/content/categories";
import { PurchasePanel } from "@/components/skills/purchase-panel";
import { InstallTabs } from "@/components/skills/install-tabs";
import { Reviews } from "@/components/skills/reviews";
import { SkillCard, SkillGrid } from "@/components/skills/skill-card";
import { HeroVideo } from "@/components/skills/hero-video";
import { CopyButton } from "@/components/ui/copy-button";
import { renderMarkdown } from "@/lib/markdown";
import { PRICE_CENTS, PRICE_LABEL, site } from "@/lib/config";
import { compatLabel, formatDate } from "@/lib/utils";
import { catNo } from "@/lib/format";
import { SkillArt, ToolLogo, primaryTool } from "@/components/skill-art";
import { getProofSummary, loadProof } from "@/lib/proof";
import { ProofSection } from "@/components/proof/proof-section";
import { StickyBuyBar } from "@/components/skills/sticky-buy-bar";
import { AddAllButton } from "@/components/skills/add-all-button";
import { AiStrip } from "@/components/ai-logos";
import { TrustList } from "@/components/skills/trust-list";
import { TPrice } from "@/components/skills/t-price";
import { Price, T } from "@/i18n/locale";

export async function generateStaticParams() {
  return getOfficialSkills().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/skills/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const skill = await getSkill(slug);
  if (!skill) return { title: "Skill not found" };
  const title = `${skill.title} — Claude Skill`;
  const shot = getProofSummary(skill.slug)?.thumb;
  const image = shot ? { url: shot.src, width: shot.width, height: shot.height, alt: shot.alt } : { url: "/og.png", width: 1200, height: 630 };
  return {
    title,
    description: `${skill.tagline} ${PRICE_LABEL}. ${skill.description}`.slice(0, 300),
    alternates: { canonical: `/skills/${skill.slug}` },
    keywords: [...skill.tags, ...skill.tools, "Claude skill", "SKILL.md"],
    openGraph: { title, description: getProofSummary(skill.slug)?.headline ?? skill.tagline, url: `/skills/${skill.slug}`, type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description: getProofSummary(skill.slug)?.headline ?? skill.tagline, images: [image.url] },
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
  const words = skill.words;
  const files = ["SKILL.md", "README.md", ...skill.filePaths];
  const locked = Math.max(0, 100 - Math.round((preview.length / Math.max(1, skill.bodyLength)) * 100));
  const proof = skill.source === "official" ? await loadProof(skill.slug) : null;
  const summary = getProofSummary(skill.slug);
  const cover = summary?.thumb;
  const tool = primaryTool(skill.tools, skill.category, skill.title);
  const siblings = getSkillsByCategory(getOfficialSkills(), skill.category);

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
        image: `${site.url}${getProofSummary(skill.slug)?.thumb?.src ?? "/og.png"}`,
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

      <nav aria-label="Breadcrumb" className="meta flex gap-2 py-4">
        <Link href="/" className="hover:text-fg">
          <T k="nav.catalogue" />
        </Link>
        <span aria-hidden>/</span>
        <Link href={`/categories/${cat.slug}`} className="hover:text-fg">
          <T k={`cat.${cat.slug}`} />
        </Link>
        <span aria-hidden>/</span>
        <span className="text-fg">{catNo(skill.no)}</span>
      </nav>

      {/* ── Product layout: media | sticky buy card | details ── */}
      <div className="grid grid-cols-1 gap-6 pt-2 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-x-10">
        {/* Media */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          {summary?.card && summary.video ? (
            <a href="#proof" className="group relative block aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-bg-elev shadow-sm" aria-label={summary.headline}>
              <HeroVideo poster={summary.card} video={summary.video} alt={cover?.alt ?? skill.title} />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-emerald-700 shadow-sm ring-1 ring-black/5 backdrop-blur">
                <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                  <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
                <T k="skill.realOutput" />
              </span>
            </a>
          ) : cover ? (
            <a href="#proof" className="group relative block overflow-hidden rounded-3xl border border-border bg-bg-elev shadow-sm" aria-label="See the verified run">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static proof asset */}
              <img src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} className="mx-auto block h-auto max-h-[34rem] w-auto max-w-full transition-transform duration-500 group-hover:scale-[1.01]" />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-emerald-700 shadow-sm ring-1 ring-black/5 backdrop-blur">
                <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                  <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
                <T k="skill.realOutput" />
              </span>
            </a>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
              <SkillArt slug={skill.slug} category={skill.category} tools={skill.tools} title={skill.title} size="hero" proof={summary ?? null} />
            </div>
          )}
        </div>

        {/* Buy card */}
        <aside className="lg:sticky lg:top-20 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <div id="buy-box" className="card-soft p-6 md:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-bg-sunken p-2">
                <ToolLogo icon={tool.icon} name={tool.name || cat.name} className="size-full" />
              </span>
              <div className="min-w-0 text-[12.5px] leading-tight text-muted">
                <Link href={`/categories/${cat.slug}`} className="font-medium text-fg-soft hover:text-fg">
                  <T k={`cat.${cat.slug}`} />
                </Link>
                <div className="mt-0.5">
                  <T k={`market.level.${skill.level}`} />
                  {skill.source === "community" && (
                    <>
                      {" · "}
                      <span>
                        <T k="skill.byAuthor" vars={{ name: skill.author.name }} />
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <h1 className="mt-5 text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[1.08] tracking-[-0.035em]">{skill.title}</h1>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{skill.tagline}</p>
            {proof && (
              <a href="#proof" className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[12px] font-medium text-emerald-700 ring-1 ring-emerald-100 transition-colors hover:bg-emerald-100">
                <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                  <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
                <T k="skill.testedSeeRun" vars={{ date: formatDate(proof.verifiedAt) }} />
              </a>
            )}
            <div className="mt-6 flex items-baseline gap-2 border-t border-border pt-5">
              <Price kind="skill" className="text-[2rem] font-semibold leading-none tracking-[-0.03em]" testId="skill-price" />
              <span className="text-[12.5px] text-muted">
                <T k="skill.oneTime" />
              </span>
            </div>
            <div className="mt-4">
              <PurchasePanel slug={skill.slug} title={skill.title} />
            </div>
            {skill.source === "official" && (
              <Link href="/pricing" className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-bg-sunken px-4 py-3 text-[13px] transition-colors hover:bg-border/60" data-testid="all-access-upsell">
                <span className="text-fg-soft">
                  <span className="font-semibold text-fg">
                    <T k="skill.allAccess" />
                  </span>{" "}
                  · <T k="skill.allAccessBody" />
                </span>
                <TPrice k="skill.perMonthArrow" kind="monthly" className="shrink-0 font-semibold text-indigo-600" />
              </Link>
            )}
            <TrustList compact className="mt-5 border-t border-border pt-5" />
            <dl className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-bg-sunken p-3 text-center">
              {(
                [
                  ["skill.files", String(files.length), null],
                  ["skill.words", words.toLocaleString("en"), null],
                  ["skill.level", null, `market.level.${skill.level}`],
                ] as const
              ).map(([k, v, vk]) => (
                <div key={k}>
                  <dt className="text-[11px] text-muted">
                    <T k={k} />
                  </dt>
                  <dd className="text-[13.5px] font-medium">{vk ? <T k={vk} /> : v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 border-t border-border pt-5">
              <div className="eyebrow mb-3 text-center !text-[11px]">
                <T k="home.worksWith" />
              </div>
              <AiStrip className="justify-center gap-1.5" max={8} />
            </div>
          </div>
        </aside>

        {/* Details */}
        <div className="min-w-0 space-y-6 lg:col-start-1 lg:row-start-2">
          {proof && proof.stats.length > 0 && (
            <a href="#proof" className="grid grid-cols-2 gap-3 sm:grid-cols-4" data-testid="proof-claim">
              {proof.stats.slice(0, 4).map((s) => (
                <span key={s.label} className="rounded-2xl border border-border bg-bg-elev px-4 py-3.5 shadow-sm transition-shadow hover:shadow-soft">
                  <span className="block text-[11.5px] text-muted">{s.label}</span>
                  <span className="mt-0.5 block text-[17px] font-semibold tracking-[-0.01em]">{s.value}</span>
                </span>
              ))}
            </a>
          )}
          {proof && <ProofSection proof={proof} title={skill.title} />}

          <Section title={<T k="skill.whatYouGet" />} aside={<T k="skill.deliverables" vars={{ n: skill.outcomes.length }} />}>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {skill.outcomes.map((o) => (
                <li key={o} className="flex gap-2.5 rounded-2xl bg-bg-sunken px-4 py-3 text-[14px] leading-snug">
                  <svg viewBox="0 0 12 12" className="mt-1 size-3 shrink-0 text-emerald-600" aria-hidden>
                    <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  {o}
                </li>
              ))}
            </ul>
          </Section>

          <Section title={<T k="skill.zip" />} aside={<T k="skill.fileCount" vars={{ n: files.length }} />}>
            <ul className="rounded-2xl bg-bg-sunken px-4 py-3 font-mono text-[12.5px] leading-7" data-testid="package-tree">
              <li className="text-fg">{skill.slug}/</li>
              {files.map((f, i) => (
                <li key={f} className="flex items-baseline gap-2 pl-3">
                  <span className="text-muted">{i === files.length - 1 ? "└─" : "├─"}</span>
                  <span className="truncate">{f}</span>
                  <span className="leader" aria-hidden />
                  <span className="shrink-0 font-sans text-[11.5px] text-muted">
                    <T k={`skill.role.${fileRole(f)}`} vars={{ words: words.toLocaleString("en") }} />
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title={<T k="skill.prompts" />} aside={<T k="skill.promptsAside" />}>
            <ul className="grid gap-2">
              {skill.examplePrompts.map((p) => (
                <li key={p} className="group flex items-center gap-3 rounded-2xl border border-border bg-bg-elev px-4 py-3 text-[14px] transition-colors hover:bg-bg-sunken">
                  <span className="text-muted">›</span>
                  <span className="flex-1">{p}</span>
                  <CopyButton value={p} className="opacity-60 transition-opacity group-hover:opacity-100 focus:opacity-100" />
                </li>
              ))}
            </ul>
          </Section>

          <Section
            title={<T k="skill.preview" />}
            aside={truncated ? <T k="skill.freePreview" vars={{ n: 100 - locked }} /> : <T k="skill.fullSkill" />}
          >
            <div id="preview" className="relative overflow-hidden rounded-2xl border border-border bg-bg">
              <div className="flex justify-between border-b border-border px-4 py-2.5 text-[11.5px] text-muted">
                <span className="font-mono">{skill.slug}/SKILL.md</span>
                <span>
                  <T k="skill.wordCount" vars={{ n: words, count: words.toLocaleString("en") }} />
                </span>
              </div>
              <div className="prose prose-sm prose-skill max-h-[36rem] max-w-none overflow-hidden px-5 py-5 text-[13.5px] md:px-7" dangerouslySetInnerHTML={{ __html: renderMarkdown(preview, { demote: true }) }} />
              {truncated && (
                <div className="absolute inset-x-0 bottom-0 flex h-44 items-end justify-center bg-gradient-to-t from-bg via-bg/95 to-transparent pb-6">
                  <a href="#buy-box" className="rounded-full bg-fg px-5 py-2.5 text-[13px] font-medium text-bg shadow-sm hover:opacity-90">
                    <TPrice k="skill.unlock" />
                  </a>
                </div>
              )}
            </div>
          </Section>

          <Section title={<T k="skill.anyAi" />} aside={<T k="skill.anyAiAside" />}>
            <InstallTabs slug={skill.slug} />
          </Section>

          <Section title={<T k="skill.reviews" />} id="reviews">
            <Reviews slug={skill.slug} />
          </Section>

          <Section title={<T k="skill.beforeBuy" />}>
            <div className="divide-y divide-border">
              {[
                {
                  q: "skill.faqDownloadQ",
                  a: skill.filePaths.length ? (
                    <T k="skill.faqDownloadFilesA" vars={{ words: words.toLocaleString("en"), n: skill.filePaths.length }} />
                  ) : (
                    <T k="skill.faqDownloadA" vars={{ words: words.toLocaleString("en") }} />
                  ),
                },
                { q: "skill.faqWhereQ", a: <T k="skill.faqWhereA" vars={{ list: skill.compatibility.map((c) => compatLabel[c]).join(", ") }} /> },
                { q: "skill.faqRefundQ", a: <T k="skill.faqRefundA" /> },
                { q: "skill.faqUpdatesQ", a: <TPrice k="skill.faqUpdatesA" /> },
              ].map(({ q, a }) => (
                <details key={q} className="faq-item group py-4 first:pt-0 last:pb-0 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14.5px] font-medium">
                    <T k={q} />
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-bg-sunken text-muted transition-transform duration-300 group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-2 max-w-2xl pr-10 text-[13.5px] leading-relaxed text-muted">{a}</p>
                </details>
              ))}
            </div>
          </Section>
        </div>
      </div>

      {/* ── Category set ── */}
      {siblings.length > 2 && (
        <section className="reveal card-soft mt-14 grid items-center gap-6 p-7 md:grid-cols-[1fr_auto] md:p-10">
          <div>
            <div className="eyebrow">
              <TPrice k="skill.setEyebrow" cat={cat.slug} />
            </div>
            <p className="mt-2 max-w-2xl text-[clamp(1.2rem,2vw,1.6rem)] font-semibold leading-tight tracking-[-0.025em]">
              <TPrice k="skill.setBody" vars={{ n: siblings.length }} cat={cat.slug} />
            </p>
          </div>
          <AddAllButton slugs={siblings.map((s) => s.slug)} count={siblings.length} />
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-20">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-[clamp(1.3rem,2vw,1.6rem)] font-semibold tracking-[-0.025em]">
              <T k="skill.pairs" />
            </h2>
            <Link href={`/categories/${cat.slug}`} className="text-[13px] font-medium text-muted hover:text-fg">
              <TPrice k="skill.allCat" cat={cat.slug} /> →
            </Link>
          </div>
          <SkillGrid className="lg:grid-cols-4 2xl:grid-cols-4">
            {related.map((r) => (
              <SkillCard key={r.slug} skill={summarize(r)} />
            ))}
          </SkillGrid>
        </section>
      )}

      <StickyBuyBar slug={skill.slug} title={skill.title} claim={proof?.headline} />
    </div>
  );
}

function fileRole(path: string) {
  if (path === "SKILL.md") return "instructions";
  if (path === "README.md") return "readme";
  if (/^scripts\//.test(path)) return /\.py$/.test(path) ? "python" : /\.(m?js|ts)$/.test(path) ? "node" : /\.sh$/.test(path) ? "shell" : "script";
  if (/^templates\//.test(path)) return "template";
  if (/^references\//.test(path)) return "reference";
  if (/^assets\//.test(path)) return "asset";
  return "file";
}


function Section({ title, aside, id, children }: { title: React.ReactNode; aside?: React.ReactNode; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="reveal card-soft scroll-mt-20 p-6 md:p-7">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h2 className="text-[18px] font-semibold tracking-[-0.02em]">{title}</h2>
        {aside && <span className="text-[12.5px] text-muted">{aside}</span>}
      </div>
      {children}
    </section>
  );
}
