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
import { headings, renderMarkdown } from "@/lib/markdown";
import { PRICE_CENTS, PRICE_LABEL, site } from "@/lib/config";
import { compatLabel, formatDate, levelLabel } from "@/lib/utils";
import { catNo, categoryCode, figNo } from "@/lib/format";
import { SkillArt, ToolChips } from "@/components/skill-art";
import { getProofSummary, loadProof } from "@/lib/proof";
import { ProofSection, Terminal } from "@/components/proof/proof-section";
import { StickyBuyBar } from "@/components/skills/sticky-buy-bar";
import { AddAllButton } from "@/components/skills/add-all-button";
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
  const toc = headings(body);
  const words = skill.words;
  const files = ["SKILL.md", "README.md", ...skill.filePaths];
  const locked = Math.max(0, 100 - Math.round((preview.length / Math.max(1, skill.bodyLength)) * 100));
  const proof = skill.source === "official" ? await loadProof(skill.slug) : null;
  const firstRun = proof?.items.find((i) => i.kind === "terminal");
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

      {/* ── Specimen sheet ── */}
      <div className="grid gap-10 pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <figure className="reveal relative">
          <div className="crop border border-border">
            <SkillArt slug={skill.slug} category={skill.category} tools={skill.tools} title={skill.title} size="hero" proof={proof ? getProofSummary(skill.slug) : null} />
          </div>
          <figcaption className="mt-3 flex justify-between gap-4 font-mono text-[10.5px] text-muted">
            <span>
              {figNo(skill.no)} — {skill.title}
            </span>
            <span className={firstRun ? "md:hidden" : undefined}>
              {categoryCode[skill.category]} / plate {skill.slug.length.toString().padStart(2, "0")}
            </span>
          </figcaption>
          {firstRun && firstRun.kind === "terminal" && (
            <a href="#proof" className="group absolute -bottom-6 right-4 hidden w-[min(26rem,70%)] md:block" aria-label="Jump to the verified run">
              <div className="transition-transform duration-300 group-hover:-translate-y-1">
                <Terminal command={firstRun.command.length > 90 ? firstRun.command.slice(0, 88) + "…" : firstRun.command} output={firstRun.output.split("\n").slice(0, 5).join("\n")} durationMs={firstRun.durationMs} compact />
              </div>
            </a>
          )}
        </figure>

        <div className="lg:pt-1">
          <div className="meta flex flex-wrap gap-x-3 gap-y-1">
            <span className="text-fg">{catNo(skill.no)}</span>
            <Link href={`/categories/${cat.slug}`} className="hover:text-fg">
              {cat.name}
            </Link>
            <span>{levelLabel[skill.level]}</span>
            <span>{skill.source === "official" ? "SkillList Studio" : `By ${skill.author.name}`}</span>
          </div>
          <h1 className="mt-4 text-[clamp(1.9rem,3.3vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em]">{skill.title}</h1>
          <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-muted">{skill.tagline}</p>

          {proof && (
            <a href="#proof" className="group mt-5 flex items-start gap-3 border-l-2 border-fg py-1 pl-3 text-[13.5px] leading-snug" data-testid="proof-claim">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">Proof</span>
              <span className="flex-1">
                {proof.headline} <span className="arrow inline-block text-muted">→</span>
              </span>
            </a>
          )}

          <div id="buy-box" className="mt-6 border border-fg bg-bg-elev p-5 shadow-[6px_6px_0_0_var(--fg)]">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <span className="font-display text-2xl">{PRICE_LABEL}</span>
              <span className="meta text-right">One-time · VAT incl. · lifetime updates</span>
            </div>
            <PurchasePanel slug={skill.slug} title={skill.title} />
            <TrustList className="mt-4 border-t border-border pt-4" />
          </div>

          <dl className="mt-6 text-[12.5px]">
            {[
              ["Package", `${files.length} files`],
              ["Instructions", `${words.toLocaleString("en")} words`],
              ["Level", levelLabel[skill.level]],
              ["Works with", skill.compatibility.map((c) => compatLabel[c]).join(", ")],
              ["Updated", formatDate(skill.publishedAt)],
              ...(proof ? [["Last verified", formatDate(proof.verifiedAt)]] : []),
            ].map(([k, v]) => (
              <div key={String(k)} className="flex items-baseline gap-2 py-1">
                <dt className="text-muted">{k}</dt>
                <span className="leader" aria-hidden />
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4">
            <ToolChips tools={skill.tools} category={skill.category} max={6} />
          </div>
        </div>
      </div>

      {/* ── Proof ── */}
      {proof && <ProofSection proof={proof} title={skill.title} />}

      {/* ── Sections ── */}
      <div className="mt-16 border-t border-fg">
        <Section n="01" title="What you get" aside={`${skill.outcomes.length} deliverables`}>
          <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
            <ol className="grid gap-3 sm:grid-cols-2">
              {skill.outcomes.map((o, i) => (
                <li key={o} className="lift reveal border border-border bg-bg-elev p-4 text-[14px] leading-snug" style={{ ["--i" as string]: i }}>
                  <span className="font-display mb-2 block text-[13px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  {o}
                </li>
              ))}
            </ol>
            <div className="border border-border bg-bg-sunken p-4" data-testid="package-tree">
              <div className="meta mb-3 flex justify-between">
                <span>What’s in the .zip</span>
                <span>{files.length} files</span>
              </div>
              <ul className="font-mono text-[12px] leading-7">
                <li className="text-fg">{skill.slug}/</li>
                {files.map((f, i) => (
                  <li key={f} className="flex items-baseline gap-2 pl-3">
                    <span className="text-muted">{i === files.length - 1 ? "└─" : "├─"}</span>
                    <span className="truncate">{f}</span>
                    <span className="leader" aria-hidden />
                    <span className="shrink-0 text-[10.5px] text-muted">{fileRole(f, words)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section n="02" title="Ask Claude" aside="Copy a prompt">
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

        <Section n="03" title="Skill vs. a plain prompt">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-[13.5px]" data-testid="vs-table">
              <thead>
                <tr className="border-b border-fg text-left">
                  <th className="py-2 pr-4 font-normal text-muted" />
                  <th className="py-2 pr-4 font-medium">This skill</th>
                  <th className="py-2 font-normal text-muted">A prompt you write</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Method", `Written expert workflow · ${words.toLocaleString("en")} words`, "Whatever you remember to ask"],
                  ["Tools", skill.filePaths.length ? `${skill.filePaths.length} bundled file${skill.filePaths.length > 1 ? "s" : ""} (scripts, templates)` : "Templates & checklists inside SKILL.md", "None"],
                  ["Consistency", "Same output format every run", "Varies from chat to chat"],
                  ["Quality gate", "Built-in checklist before Claude answers", "You check it yourself"],
                  ["Evidence", proof ? `Verified run, ${formatDate(proof.verifiedAt)}` : "Reviewed by the SkillList team", "—"],
                ].map(([k, a, b]) => (
                  <tr key={k} className="border-b border-border">
                    <td className="py-2.5 pr-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{k}</td>
                    <td className="py-2.5 pr-4">
                      <span className="mr-2 font-mono">✓</span>
                      {a}
                    </td>
                    <td className="py-2.5 text-muted">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section n="04" title="When Claude uses it">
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

        <Section n="05" title="SKILL.md" aside={truncated ? `Preview · ${locked}% locked` : "Full skill"}>
          <div id="preview" className="relative border border-border bg-bg-elev">
            <div className="flex justify-between border-b border-border px-4 py-2 font-mono text-[10.5px] text-muted">
              <span>{skill.slug}/SKILL.md</span>
              <span>{words.toLocaleString("en")} words</span>
            </div>
            <pre className="overflow-x-auto border-b border-border bg-bg-sunken px-4 py-3 font-mono text-[11px] leading-relaxed text-muted">{`---\nname: ${skill.slug}\ndescription: ${skill.description.slice(0, 110)}…\n---`}</pre>
            <div className="prose prose-sm prose-skill max-w-none px-5 py-5 text-[13.5px] md:px-7" dangerouslySetInnerHTML={{ __html: renderMarkdown(preview, { demote: true }) }} />
            {truncated && (
              <div className="absolute inset-x-0 bottom-0 flex h-44 items-end justify-center bg-gradient-to-t from-bg-elev via-bg-elev/95 to-transparent pb-6">
                <a href="#buy-box" className="border border-fg bg-bg-elev px-3 py-1.5 font-mono text-[11px] hover:bg-fg hover:text-bg">
                  Remaining {locked}% unlocks with purchase — {PRICE_LABEL}
                </a>
              </div>
            )}
          </div>
        </Section>

        <Section n="06" title="Install">
          <InstallTabs slug={skill.slug} />
        </Section>

        <Section n="07" title="Reviews" id="reviews">
          <Reviews slug={skill.slug} />
        </Section>

        <Section n="08" title="Before you buy">
          <div className="divide-y divide-border border-y border-border">
            {[
              ["What exactly do I download?", `A .zip with SKILL.md (${words.toLocaleString("en")} words of instructions)${skill.filePaths.length ? ` plus ${skill.filePaths.length} bundled file${skill.filePaths.length > 1 ? "s" : ""}` : ""}. It is a standard Agent Skill folder.`],
              ["Where does it work?", `${skill.compatibility.map((c) => compatLabel[c]).join(", ")}. Install takes under a minute — see Install above.`],
              ["What if it doesn’t fit my work?", "If it doesn’t work as described, contact support with your order ID within 14 days for a full refund."],
              ["Do I pay again for updates?", `No. ${PRICE_LABEL} once — every future version is in your library.`],
            ].map(([q, a]) => (
              <details key={q} className="faq-item group py-3.5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 text-[14.5px] tracking-tight">
                  {q}
                  <span className="inline-block font-mono text-muted transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">{a}</p>
              </details>
            ))}
          </div>
        </Section>
      </div>

      {/* ── Category set ── */}
      {siblings.length > 2 && (
        <section className="reveal mt-20 grid items-center gap-6 border border-fg bg-fg p-6 text-bg md:grid-cols-[1fr_auto] md:p-10">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-bg/60">The complete {cat.name} set</div>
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
