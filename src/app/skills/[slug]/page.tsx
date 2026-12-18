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
import { CopyButton } from "@/components/ui/copy-button";
import { renderMarkdown } from "@/lib/markdown";
import { PRICE_CENTS, PRICE_LABEL, site } from "@/lib/config";
import { compatLabel, formatDate, levelLabel } from "@/lib/utils";
import { catNo } from "@/lib/format";
import { SkillArt, ToolLogo, primaryTool } from "@/components/skill-art";
import { getProofSummary, loadProof } from "@/lib/proof";
import { ProofSection } from "@/components/proof/proof-section";
import { StickyBuyBar } from "@/components/skills/sticky-buy-bar";
import { AddAllButton } from "@/components/skills/add-all-button";
import { AiStrip } from "@/components/ai-logos";
import { TrustList } from "@/components/skills/trust-list";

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

      {/* ── Product layout: media | sticky buy card | details ── */}
      <div className="grid grid-cols-1 gap-6 pt-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-x-10">
        {/* Media */}
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          {cover ? (
            <a href="#proof" className="group relative block overflow-hidden rounded-2xl border border-border bg-bg-sunken" aria-label="See the verified run">
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static proof asset */}
              <img src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} className="mx-auto block h-auto max-h-[34rem] w-auto max-w-full transition-transform duration-500 group-hover:scale-[1.01]" />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[12px] font-semibold text-emerald-700 shadow-sm ring-1 ring-emerald-200">
                <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                  <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
                Real output from the test run
              </span>
            </a>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-border">
              <SkillArt slug={skill.slug} category={skill.category} tools={skill.tools} title={skill.title} size="hero" proof={summary ?? null} />
            </div>
          )}
        </div>

        {/* Buy card */}
        <aside className="lg:sticky lg:top-16 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          <div id="buy-box" className="rounded-2xl border border-border bg-bg-elev p-5 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.35)] md:p-6">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-lg border border-border bg-bg p-1.5">
                <ToolLogo icon={tool.icon} name={tool.name || cat.name} className="size-full" />
              </span>
              <div className="min-w-0 text-[12.5px] leading-tight text-muted">
                <Link href={`/categories/${cat.slug}`} className="hover:text-fg">
                  {cat.name}
                </Link>
                <div>
                  {levelLabel[skill.level]}
                  {skill.source === "community" && (
                    <>
                      {" · "}
                      <span>By {skill.author.name}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <h1 className="mt-4 text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold leading-[1.08] tracking-[-0.035em]">{skill.title}</h1>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{skill.tagline}</p>
            {proof && (
              <a href="#proof" className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-bg-sunken px-2.5 py-1 text-[12px] font-medium hover:bg-border">
                <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                  <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
                Tested {formatDate(proof.verifiedAt)} · see the run
              </a>
            )}
            <div className="mt-5 flex items-baseline gap-2 border-t border-border pt-5">
              <span className="text-[2rem] font-semibold leading-none tracking-[-0.03em]">{PRICE_LABEL}</span>
              <span className="text-[12.5px] text-muted">one-time · lifetime updates</span>
            </div>
            <div className="mt-4">
              <PurchasePanel slug={skill.slug} title={skill.title} />
            </div>
            {skill.source === "official" && (
              <Link href="/pricing" className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-indigo-50 px-3.5 py-2.5 text-[13px] ring-1 ring-indigo-200 hover:ring-indigo-400" data-testid="all-access-upsell">
                <span>
                  <span className="font-semibold text-indigo-700">All-access</span> · every skill + MCP
                </span>
                <span className="font-semibold text-indigo-700">€20/mo →</span>
              </Link>
            )}
            <TrustList compact className="mt-4 border-t border-border pt-4" />
            <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
              {[
                ["Files", String(files.length)],
                ["Words", words.toLocaleString("en")],
                ["Level", levelLabel[skill.level]],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[11px] text-muted">{k}</dt>
                  <dd className="text-[13.5px] font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 border-t border-border pt-4">
              <div className="mb-2 text-center text-[11.5px] text-muted">Works with</div>
              <AiStrip className="justify-center gap-1.5" max={8} />
            </div>
          </div>
        </aside>

        {/* Details */}
        <div className="min-w-0 space-y-6 lg:col-start-1 lg:row-start-2">
          {proof && proof.stats.length > 0 && (
            <a href="#proof" className="grid grid-cols-2 gap-3 sm:grid-cols-4" data-testid="proof-claim">
              {proof.stats.slice(0, 4).map((s) => (
                <span key={s.label} className="rounded-xl border border-border bg-bg-elev px-4 py-3 transition-colors hover:border-fg/40">
                  <span className="block text-[11.5px] text-muted">{s.label}</span>
                  <span className="mt-0.5 block text-[17px] font-semibold tracking-[-0.01em]">{s.value}</span>
                </span>
              ))}
            </a>
          )}
          {proof && <ProofSection proof={proof} title={skill.title} />}

          <Section title="What you get" aside={`${skill.outcomes.length} deliverables`}>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {skill.outcomes.map((o) => (
                <li key={o} className="flex gap-2.5 rounded-xl bg-bg-sunken px-3.5 py-3 text-[14px] leading-snug">
                  <svg viewBox="0 0 12 12" className="mt-1 size-3 shrink-0" aria-hidden>
                    <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  {o}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="What’s in the .zip" aside={`${files.length} files`}>
            <ul className="font-mono text-[12.5px] leading-7" data-testid="package-tree">
              <li className="text-fg">{skill.slug}/</li>
              {files.map((f, i) => (
                <li key={f} className="flex items-baseline gap-2 pl-3">
                  <span className="text-muted">{i === files.length - 1 ? "└─" : "├─"}</span>
                  <span className="truncate">{f}</span>
                  <span className="leader" aria-hidden />
                  <span className="shrink-0 text-[11px] text-muted">{fileRole(f, words)}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Try these prompts" aside="Copy and paste into Claude">
            <ul className="grid gap-2">
              {skill.examplePrompts.map((p) => (
                <li key={p} className="group flex items-center gap-3 rounded-xl border border-border px-3.5 py-2.5 text-[14px]">
                  <span className="text-muted">›</span>
                  <span className="flex-1">{p}</span>
                  <CopyButton value={p} className="opacity-60 transition-opacity group-hover:opacity-100 focus:opacity-100" />
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Preview the SKILL.md" aside={truncated ? `${100 - locked}% free preview` : "Full skill"}>
            <div id="preview" className="relative overflow-hidden rounded-xl border border-border bg-bg">
              <div className="flex justify-between border-b border-border px-4 py-2 font-mono text-[11px] text-muted">
                <span>{skill.slug}/SKILL.md</span>
                <span>{words.toLocaleString("en")} words</span>
              </div>
              <div className="prose prose-sm prose-skill max-h-[36rem] max-w-none overflow-hidden px-5 py-5 text-[13.5px] md:px-7" dangerouslySetInnerHTML={{ __html: renderMarkdown(preview, { demote: true }) }} />
              {truncated && (
                <div className="absolute inset-x-0 bottom-0 flex h-44 items-end justify-center bg-gradient-to-t from-bg via-bg/95 to-transparent pb-6">
                  <a href="#buy-box" className="rounded-full bg-fg px-4 py-2 text-[13px] font-medium text-bg hover:opacity-90">
                    Unlock the full skill — {PRICE_LABEL} or All-access
                  </a>
                </div>
              )}
            </div>
          </Section>

          <Section title="Use it in any AI" aside="Claude, ChatGPT, Gemini, Cursor, Copilot, MCP…">
            <InstallTabs slug={skill.slug} />
          </Section>

          <Section title="Reviews" id="reviews">
            <Reviews slug={skill.slug} />
          </Section>

          <Section title="Before you buy">
            <div className="divide-y divide-border">
              {[
                ["What exactly do I download?", `A .zip with SKILL.md (${words.toLocaleString("en")} words of instructions)${skill.filePaths.length ? ` plus ${skill.filePaths.length} bundled file${skill.filePaths.length > 1 ? "s" : ""}` : ""}. It is a standard Agent Skill folder.`],
                ["Where does it work?", `${skill.compatibility.map((c) => compatLabel[c]).join(", ")}. Install takes under a minute.`],
                ["What if it doesn’t fit my work?", "If it doesn’t work as described, contact support with your order ID within 14 days for a full refund."],
                ["Do I pay again for updates?", `No. ${PRICE_LABEL} once — every future version is in your library.`],
              ].map(([q, a]) => (
                <details key={q} className="faq-item group py-3.5 first:pt-0 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 text-[14.5px] font-medium">
                    {q}
                    <span className="inline-block text-muted transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">{a}</p>
                </details>
              ))}
            </div>
          </Section>
        </div>
      </div>

      {/* ── Category set ── */}
      {siblings.length > 2 && (
        <section className="reveal mt-12 grid items-center gap-6 rounded-2xl bg-fg p-6 text-bg md:grid-cols-[1fr_auto] md:p-8">
          <div>
            <div className="text-[12px] font-medium text-bg/60">The complete {cat.name} set</div>
            <p className="mt-2 max-w-2xl text-[clamp(1.2rem,2vw,1.6rem)] font-medium leading-tight tracking-[-0.02em]">
              All {siblings.length} {cat.name} skills, each with its own verified run. Add them in one click.
            </p>
          </div>
          <div className="[&_button]:border-bg [&_button]:bg-bg [&_button]:text-fg">
            <AddAllButton slugs={siblings.map((s) => s.slug)} label={`Add all ${siblings.length} — €${((PRICE_CENTS * siblings.length) / 100).toFixed(2)}`} />
          </div>
        </section>
      )}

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
              <SkillCard key={r.slug} skill={summarize(r)} />
            ))}
          </SkillGrid>
        </section>
      )}

      <StickyBuyBar slug={skill.slug} title={skill.title} claim={proof?.headline} />
    </div>
  );
}

function fileRole(path: string, words: number) {
  if (path === "SKILL.md") return `instructions · ${words.toLocaleString("en")} words`;
  if (path === "README.md") return "install & prompts";
  if (/^scripts\//.test(path)) return /\.py$/.test(path) ? "Python script" : /\.(m?js|ts)$/.test(path) ? "Node script" : /\.sh$/.test(path) ? "shell script" : "script";
  if (/^templates\//.test(path)) return "template";
  if (/^references\//.test(path)) return "reference";
  if (/^assets\//.test(path)) return "asset";
  return "file";
}


function Section({ title, aside, id, children }: { title: string; aside?: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="reveal scroll-mt-20 rounded-2xl border border-border bg-bg-elev p-5 md:p-6">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-[17px] font-semibold tracking-[-0.015em]">{title}</h2>
        {aside && <span className="text-[12.5px] text-muted">{aside}</span>}
      </div>
      {children}
    </section>
  );
}
