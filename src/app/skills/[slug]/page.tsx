import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BadgeCheck, ChevronRight, FileCode2, FolderTree, Lock, MessageSquareQuote, Infinity as InfinityIcon, RefreshCw, ShieldCheck, Sparkles, Target } from "lucide-react";
import { getAllSkills, getOfficialSkills, getRelated, getSkill } from "@/lib/catalog";
import { categoryBySlug } from "@/content/categories";
import { CategoryIcon } from "@/components/category-icon";
import { LazyScene } from "@/components/three/lazy-scene";
import { PurchasePanel } from "@/components/skills/purchase-panel";
import { InstallTabs } from "@/components/skills/install-tabs";
import { Reviews } from "@/components/skills/reviews";
import { SkillCard } from "@/components/skills/skill-card";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "@/components/ui/copy-button";
import { previewBody } from "@/lib/skill-package";
import { headings, renderMarkdown } from "@/lib/markdown";
import { toSummary } from "@/lib/skill-types";
import { PRICE_CENTS, PRICE_LABEL, site } from "@/lib/config";
import { compatLabel, formatDate, levelLabel } from "@/lib/utils";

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
        offers: {
          "@type": "Offer",
          price: (PRICE_CENTS / 100).toFixed(2),
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url: `${site.url}/skills/${skill.slug}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Marketplace", item: `${site.url}/skills` },
          { "@type": "ListItem", position: 2, name: cat.name, item: `${site.url}/categories/${cat.slug}` },
          { "@type": "ListItem", position: 3, name: skill.title, item: `${site.url}/skills/${skill.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="container-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 pt-8 text-sm text-muted">
        <Link href="/skills" className="hover:text-fg">
          Marketplace
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href={`/categories/${cat.slug}`} className="hover:text-fg">
          {cat.name}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="truncate text-fg-soft">{skill.title}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0">
          {/* Hero */}
          <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-10">
            <LazyScene variant="crystal" colors={[cat.colors[0], cat.colors[1], "#ffffff"]} className="pointer-events-none absolute -right-40 -top-24 h-[400px] w-[400px] opacity-60 md:-right-28 md:opacity-80" />
            <div className="relative max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <CategoryIcon slug={skill.category} boxed />
                <Badge>{levelLabel[skill.level]}</Badge>
                {skill.source === "official" ? (
                  <Badge tone="accent">
                    <BadgeCheck className="size-3" /> SkillList Studio
                  </Badge>
                ) : (
                  <Badge tone="cyan">
                    <BadgeCheck className="size-3" /> by {skill.author.name}
                  </Badge>
                )}
              </div>
              <h1 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.03em] md:text-[2.75rem] md:leading-[1.08]">{skill.title}</h1>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-fg-soft">{skill.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                <span className="flex items-center gap-1.5">
                  <FileCode2 className="size-4" /> {files.length} files
                </span>
                <span>{words.toLocaleString("en")} words of instructions</span>
                <span>Updated {formatDate(skill.publishedAt)}</span>
              </div>
            </div>
          </section>

          {/* Outcomes */}
          <section className="mt-12">
            <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
              <Target className="size-5 text-accent-1" /> What you get
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {skill.outcomes.map((o) => (
                <li key={o} className="flex gap-3 rounded-2xl border border-border bg-card p-4 text-sm text-fg-soft">
                  <Sparkles className="mt-0.5 size-4 shrink-0 text-accent-2" /> {o}
                </li>
              ))}
            </ul>
          </section>

          {/* Prompts */}
          <section className="mt-12">
            <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
              <MessageSquareQuote className="size-5 text-accent-1" /> Try it with prompts like
            </h2>
            <ul className="mt-5 space-y-2.5">
              {skill.examplePrompts.map((p) => (
                <li key={p} className="group flex items-center gap-3 rounded-2xl border border-border bg-bg-sunken/60 px-4 py-3 text-sm">
                  <span className="text-muted">›</span>
                  <span className="flex-1 text-fg-soft">{p}</span>
                  <CopyButton value={p} className="opacity-0 transition group-hover:opacity-100 focus:opacity-100" />
                </li>
              ))}
            </ul>
          </section>

          {/* About */}
          <section className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight">When Claude uses it</h2>
            <p className="mt-4 leading-relaxed text-fg-soft">{skill.description}</p>
            {toc.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {toc.map((h) => (
                  <span key={h} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                    {h}
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* Preview */}
          <section className="mt-12" id="preview">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-xl font-semibold tracking-tight">SKILL.md preview</h2>
              <span className="text-xs text-muted">{truncated ? "Free preview — the full skill unlocks after purchase" : "Full skill"}</span>
            </div>
            <div className="relative mt-5 overflow-hidden rounded-3xl border border-border bg-bg-elev">
              <div className="flex items-center gap-2 border-b border-border px-5 py-3 font-mono text-xs text-muted">
                <span className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="ml-2">{skill.slug}/SKILL.md</span>
              </div>
              <pre className="overflow-x-auto border-b border-border bg-bg-sunken/70 px-6 py-4 font-mono text-xs leading-relaxed text-fg-soft">
                {`---\nname: ${skill.slug}\ndescription: ${skill.description.slice(0, 120)}…\n---`}
              </pre>
              <div className="prose prose-sm prose-skill max-w-none px-6 py-6 md:px-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(preview, { demote: true }) }} />
              {truncated && (
                <div className="absolute inset-x-0 bottom-0 flex h-56 flex-col items-center justify-end bg-gradient-to-t from-bg-elev via-bg-elev/95 to-transparent pb-8">
                  <span className="flex items-center gap-2 rounded-full border border-border-strong bg-bg-elev px-4 py-2 text-sm font-medium shadow-xl">
                    <Lock className="size-4" /> {Math.max(0, 100 - Math.round((preview.length / skill.body.length) * 100))}% more inside · {PRICE_LABEL}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* Install */}
          <section className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight">Install in 30 seconds</h2>
            <div className="mt-5">
              <InstallTabs slug={skill.slug} />
            </div>
          </section>

          {/* Reviews */}
          <section className="mt-12" id="reviews">
            <h2 className="text-xl font-semibold tracking-tight">Reviews</h2>
            <div className="mt-6">
              <Suspense fallback={<div className="skeleton h-40 w-full" />}>
                <Reviews slug={skill.slug} />
              </Suspense>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="surface p-6">
            <div className="flex items-baseline justify-between">
              <span className="text-4xl font-semibold tracking-tight">{PRICE_LABEL}</span>
              <span className="text-xs text-muted">one-time · VAT incl.</span>
            </div>
            <div className="mt-5">
              <PurchasePanel slug={skill.slug} title={skill.title} />
            </div>
            <ul className="mt-6 space-y-2.5 text-sm text-fg-soft">
              <li className="flex items-center gap-2.5">
                <InfinityIcon className="size-4 text-accent-2" /> Lifetime access & re-downloads
              </li>
              <li className="flex items-center gap-2.5">
                <RefreshCw className="size-4 text-accent-2" /> Free updates when the skill improves
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="size-4 text-accent-2" /> Secure checkout · 14-day refund if it doesn’t work
              </li>
            </ul>
            <div className="mt-6 border-t border-border pt-5">
              <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted">
                <FolderTree className="size-3.5" /> Package contents
              </div>
              <ul className="space-y-1 font-mono text-xs text-fg-soft">
                <li className="text-muted">{skill.slug}/</li>
                {files.map((f) => (
                  <li key={f} className="truncate pl-4">
                    └ {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 border-t border-border pt-5">
              <div className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">Works with</div>
              <div className="flex flex-wrap gap-1.5">
                {skill.compatibility.map((c) => (
                  <Badge key={c}>{compatLabel[c]}</Badge>
                ))}
              </div>
              <div className="mb-3 mt-5 text-xs font-medium uppercase tracking-wider text-muted">Tools</div>
              <div className="flex flex-wrap gap-1.5">
                {skill.tools.map((t) => (
                  <Link key={t} href={`/skills?tool=${encodeURIComponent(t)}`} className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-fg-soft hover:border-border-strong hover:text-fg">
                    {t}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">Pairs well with</h2>
            <Link href={`/categories/${cat.slug}`} className="text-sm text-muted hover:text-fg">
              More in {cat.name} →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <SkillCard key={r.slug} skill={toSummary(r)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
