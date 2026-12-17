import Link from "next/link";
import { ArrowRight, Check, Coins, FileCode2, Hammer, MousePointerClick, PackageOpen, Rocket, ShieldCheck, Sparkles, Wand2, X } from "lucide-react";
import { categories } from "@/content/categories";
import { faqItems } from "@/content/faq";
import { categoryCounts, getAllSkills, getAllTools } from "@/lib/catalog";
import { toSummary } from "@/lib/skill-types";
import { CREATOR_SHARE, PRICE_LABEL, site } from "@/lib/config";
import { LazyScene } from "@/components/three/lazy-scene";
import { HeroSearch } from "@/components/home/hero-search";
import { Faq } from "@/components/home/faq";
import { CategoryIcon } from "@/components/category-icon";
import { SkillCard } from "@/components/skills/skill-card";
import { ButtonLink } from "@/components/ui/button";

export default async function Home() {
  const skills = await getAllSkills();
  const counts = categoryCounts(skills);
  const featured = skills.filter((s) => s.featured).slice(0, 9);
  const newest = [...skills].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 4);
  const tools = getAllTools(skills).slice(0, 28);
  const files = skills.reduce((n, s) => n + 1 + (s.files?.length ?? 0), 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: site.name, url: site.url, potentialAction: { "@type": "SearchAction", target: `${site.url}/skills?q={query}`, "query-input": "required name=query" } },
      { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/icon.svg` },
      { "@type": "FAQPage", mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: String(f.a) } })) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* ───────────── Hero ───────────── */}
      <section className="relative -mt-16 overflow-hidden pt-16">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[700px] bg-[radial-gradient(60%_50%_at_70%_30%,color-mix(in_oklab,var(--accent-1)_22%,transparent),transparent_70%)]" aria-hidden />
        <div className="container-page relative grid min-h-[calc(100dvh-4rem)] items-center gap-10 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-10">
          <div className="relative z-10">
            <Link
              href="/skills?sort=newest"
              className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-border-strong bg-bg-elev/60 py-1 pl-1 pr-3 text-xs text-fg-soft backdrop-blur hover:border-fg/25"
            >
              <span className="rounded-full bg-[linear-gradient(110deg,var(--accent-1),var(--accent-3))] px-2 py-0.5 font-semibold text-white">New</span>
              {skills.length} skills across {categories.length} crafts <ArrowRight className="size-3" />
            </Link>
            <h1 className="mt-6 animate-fade-up text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.045em] [animation-delay:80ms] sm:text-6xl lg:text-[5.2rem]">
              Teach Claude <span className="text-gradient">any craft.</span>
            </h1>
            <p className="mt-6 max-w-xl animate-fade-up text-pretty text-lg leading-relaxed text-muted [animation-delay:160ms]">
              The marketplace and workshop for Claude Skills. Expert playbooks for SEO, AEO, Blender, Figma, books, code and more — drop one into Claude and it works like a specialist. <span className="text-fg">{PRICE_LABEL} each.</span>
            </p>
            <div className="mt-8 animate-fade-up [animation-delay:240ms]">
              <HeroSearch />
            </div>
            <div className="mt-6 flex animate-fade-up flex-wrap gap-3 [animation-delay:320ms]">
              <ButtonLink href="/skills" size="lg" variant="primary">
                Explore the marketplace <ArrowRight />
              </ButtonLink>
              <ButtonLink href="/workshop" size="lg" variant="secondary">
                <Hammer /> Build & sell a skill
              </ButtonLink>
            </div>
            <dl className="mt-12 grid max-w-lg animate-fade-up grid-cols-3 gap-6 [animation-delay:400ms]">
              {[
                { k: "Skills", v: `${skills.length}+` },
                { k: "Files & scripts", v: files.toLocaleString("en") },
                { k: "Flat price", v: PRICE_LABEL },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="text-xs uppercase tracking-wider text-muted">{s.k}</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative h-[420px] sm:h-[520px] lg:h-[680px]">
            <LazyScene variant="hero" className="absolute inset-0 lg:-right-24" />
            <FloatingCards skills={featured.slice(0, 3).map((s) => ({ title: s.title, category: s.category, slug: s.slug }))} />
          </div>
        </div>
      </section>

      {/* ───────────── Tool marquee ───────────── */}
      <section className="border-y border-border bg-bg-sunken/50 py-6" aria-label="Supported tools">
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max animate-[marquee_60s_linear_infinite] gap-3 hover:[animation-play-state:paused]">
            {[...tools, ...tools].map((t, i) => (
              <Link key={`${t.name}-${i}`} href={`/skills?tool=${encodeURIComponent(t.name)}`} tabIndex={i >= tools.length ? -1 : 0} className="whitespace-nowrap rounded-full border border-border px-4 py-1.5 text-sm text-fg-soft transition hover:border-border-strong hover:text-fg">
                {t.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Categories bento ───────────── */}
      <section className="container-page mt-28">
        <SectionTitle eyebrow="Every craft" title="Skills for absolutely everything" description="From ranking on Google to rigging in Blender — pick a craft and give Claude a senior specialist's playbook." />
        <div className="mt-12 grid grid-flow-row-dense grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition duration-300 hover:-translate-y-0.5 hover:border-border-strong ${i === 0 || i === 4 ? "md:col-span-2 lg:row-span-2" : ""}`}
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-50"
                style={{ background: `linear-gradient(135deg, ${c.colors[0]}, ${c.colors[1]})` }}
                aria-hidden
              />
              <CategoryIcon slug={c.slug} boxed />
              <div className={`mt-6 font-semibold tracking-tight ${i === 0 || i === 4 ? "text-xl" : ""}`}>{c.name}</div>
              <div className="mt-1 text-sm text-muted">{c.short}</div>
              {(i === 0 || i === 4) && <p className="mt-4 hidden text-sm leading-relaxed text-fg-soft lg:block">{c.description}</p>}
              <div className="mt-4 text-xs text-muted">{counts[c.slug]} skills →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────────── Featured ───────────── */}
      <section className="container-page mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Staff picks" title="Featured skills" align="left" />
          <ButtonLink href="/skills" variant="ghost">
            View all {skills.length} <ArrowRight />
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((s, i) => (
            <SkillCard key={s.slug} skill={toSummary(s)} priority={i < 3} />
          ))}
        </div>
      </section>

      {/* ───────────── How it works ───────────── */}
      <section className="container-page mt-32">
        <SectionTitle eyebrow="How it works" title="From checkout to specialist in 30 seconds" />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            { icon: MousePointerClick, t: "Pick a skill", d: "Search by task, tool or outcome. Read the free SKILL.md preview, outcomes and example prompts." },
            { icon: Coins, t: `Pay ${PRICE_LABEL}`, d: "One flat price, secure checkout, instant access. Lifetime re-downloads and free updates." },
            { icon: PackageOpen, t: "Drop it into Claude", d: "Unzip into ~/.claude/skills or upload in Claude.ai. Claude loads it automatically when relevant." },
          ].map((s, i) => (
            <div key={s.t} className="surface relative p-7">
              <span className="absolute right-6 top-6 font-mono text-xs text-muted">0{i + 1}</span>
              <s.icon className="size-6 text-accent-1" />
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 overflow-hidden rounded-3xl border border-border bg-bg-elev">
          <div className="flex items-center gap-2 border-b border-border px-5 py-3 font-mono text-xs text-muted">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2">terminal</span>
          </div>
          <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-7 text-fg-soft">
            <span className="text-muted">$</span> unzip blender-product-render.zip -d ~/.claude/skills/{"\n"}
            <span className="text-muted">$</span> claude{"\n"}
            <span className="text-accent-2">›</span> Render my sneaker.glb as a studio packshot, 3 angles, transparent background{"\n"}
            <span className="text-accent-1">⏺ Skill(blender-product-render)</span> loaded — building studio, lighting, cameras…{"\n"}
            <span className="text-success">✓</span> renders/sneaker_front.png · sneaker_34.png · sneaker_side.png
          </pre>
        </div>
      </section>

      {/* ───────────── Workshop ───────────── */}
      <section className="container-page mt-32">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 md:p-14">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_100%_0%,color-mix(in_oklab,var(--accent-3)_18%,transparent),transparent)]" aria-hidden />
          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="text-xs font-medium uppercase tracking-[0.18em] text-accent-3">The Workshop</div>
              <h2 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.035em] md:text-5xl">Turn your expertise into a skill. Earn on every sale.</h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
                A full studio to write, lint, preview and publish Claude Skills. Import an existing SKILL.md, attach scripts and templates, get a live quality score — and keep {Math.round(CREATOR_SHARE * 100)}% of every sale.
              </p>
              <ul className="mt-8 grid gap-3 text-sm text-fg-soft sm:grid-cols-2">
                {["Live SKILL.md preview", "Quality score & linter", "Secret-leak detection", "Scripts & templates", "Human review in 48h", `${Math.round(CREATOR_SHARE * 100)}% revenue share`].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="size-4 text-success" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href="/workshop/new" size="lg" variant="gradient">
                  <Wand2 /> Start building
                </ButtonLink>
                <ButtonLink href="/workshop" size="lg" variant="secondary">
                  How it works
                </ButtonLink>
              </div>
            </div>
            <div className="surface overflow-hidden p-0" aria-hidden>
              <div className="flex items-center justify-between border-b border-border px-4 py-3 text-xs text-muted">
                <span className="font-mono">workshop / notion-crm-architect</span>
                <span className="rounded-full bg-success/10 px-2 py-0.5 font-medium text-success">Quality 94</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-border text-xs">
                <pre className="h-64 overflow-hidden p-4 font-mono leading-6 text-fg-soft">
                  {"# Notion CRM Architect\n\n## When to use\nUse when the user asks to\nbuild a CRM in Notion…\n\n## Workflow\n1. Map pipeline stages\n2. Create databases:\n   - Companies\n   - Deals (relation)\n3. Add rollups for MRR\n"}
                </pre>
                <div className="space-y-2 p-4">
                  {[
                    { ok: true, t: "Name is valid kebab-case" },
                    { ok: true, t: "Description says when to use" },
                    { ok: true, t: "Structured with headings" },
                    { ok: true, t: "No secrets detected" },
                    { ok: false, t: "Add 1 more example prompt" },
                  ].map((l) => (
                    <div key={l.t} className="flex items-center gap-2 rounded-lg bg-bg-sunken/70 px-2.5 py-2">
                      {l.ok ? <Check className="size-3.5 text-success" /> : <Sparkles className="size-3.5 text-warning" />}
                      <span className="text-fg-soft">{l.t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Why skills ───────────── */}
      <section className="container-page mt-32">
        <SectionTitle eyebrow="Why skills" title="Prompts are wishes. Skills are playbooks." />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-border p-7">
            <div className="text-sm font-medium text-muted">A copied prompt</div>
            <ul className="mt-5 space-y-3 text-sm text-fg-soft">
              {["Generic output, different every time", "Lost in a notes app", "No scripts, templates or checklists", "You re-explain context each chat"].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <X className="size-4 shrink-0 text-danger" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-3xl border border-accent-1/30 bg-accent-1/[0.04] p-7">
            <div className="text-sm font-medium text-accent-1">A SkillList skill</div>
            <ul className="mt-5 space-y-3 text-sm text-fg-soft">
              {["Expert workflow with thresholds & decision rules", "Loads automatically when relevant", "Bundled scripts, templates and references", "Consistent, reviewable deliverables"].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="size-4 shrink-0 text-success" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Fresh drops ───────────── */}
      <section className="container-page mt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Fresh drops" title="Just released" align="left" />
          <ButtonLink href="/skills?sort=newest" variant="ghost">
            All new skills <ArrowRight />
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {newest.map((s) => (
            <SkillCard key={s.slug} skill={toSummary(s)} />
          ))}
        </div>
      </section>

      {/* ───────────── Pricing ───────────── */}
      <section className="container-page mt-32" id="pricing">
        <SectionTitle eyebrow="Pricing" title="One price. No subscription. Ever." />
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-border-strong bg-bg-elev p-10 text-center shadow-soft">
            <div className="pointer-events-none absolute inset-x-0 -top-32 h-64 bg-[radial-gradient(50%_60%_at_50%_100%,color-mix(in_oklab,var(--accent-1)_30%,transparent),transparent)]" aria-hidden />
            <div className="relative">
              <div className="text-sm text-muted">Every skill</div>
              <div className="mt-2 text-7xl font-semibold tracking-[-0.05em]">{PRICE_LABEL}</div>
              <div className="mt-2 text-sm text-muted">one-time · VAT included · yours forever</div>
              <div className="mx-auto mt-8 grid max-w-xl gap-3 text-left text-sm text-fg-soft sm:grid-cols-2">
                {["Full SKILL.md + scripts & templates", "Works in Claude Code, Claude.ai & API", "Lifetime re-downloads", "Free updates", "API token for automation", "14-day no-questions refund"].map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <Check className="size-4 text-success" /> {f}
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/skills" size="lg" variant="gradient">
                  <Rocket /> Find your first skill
                </ButtonLink>
                <ButtonLink href="/collections" size="lg" variant="secondary">
                  Browse collections
                </ButtonLink>
              </div>
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted">
                <ShieldCheck className="size-3.5" /> Payments secured by Stripe · <FileCode2 className="size-3.5" /> Open SKILL.md format
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="container-page mt-32">
        <SectionTitle eyebrow="FAQ" title="Questions, answered" />
        <div className="mx-auto mt-12 max-w-3xl">
          <Faq items={faqItems} />
        </div>
      </section>

      {/* ───────────── Final CTA ───────────── */}
      <section className="container-page mt-32">
        <div className="relative overflow-hidden rounded-[2rem] border border-border px-8 py-20 text-center">
          <LazyScene variant="crystal" className="pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance text-4xl font-semibold tracking-[-0.035em] md:text-6xl">Your next specialist costs {PRICE_LABEL}.</h2>
            <p className="mx-auto mt-5 max-w-md text-muted">Join builders, marketers, artists and authors who made Claude an expert in their craft.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/skills" size="lg">
                Explore skills <ArrowRight />
              </ButtonLink>
              <ButtonLink href="/sign-up" size="lg" variant="secondary">
                Create free account
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionTitle({ eyebrow, title, description, align = "center" }: { eyebrow: string; title: string; description?: string; align?: "center" | "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div className="text-xs font-medium uppercase tracking-[0.18em] text-accent-1">{eyebrow}</div>
      <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.035em] md:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">{description}</p>}
    </div>
  );
}

function FloatingCards({ skills }: { skills: { title: string; category: (typeof categories)[number]["slug"]; slug: string }[] }) {
  const pos = ["left-0 top-[12%]", "right-0 top-[44%] [animation-delay:1.5s]", "left-[12%] bottom-[8%] [animation-delay:3s]"];
  return (
    <div className="pointer-events-none absolute inset-0 hidden sm:block">
      {skills.map((s, i) => (
        <Link
          key={s.slug}
          href={`/skills/${s.slug}`}
          className={`pointer-events-auto absolute flex animate-float items-center gap-3 rounded-2xl border border-border-strong bg-bg-elev/70 py-2.5 pl-2.5 pr-4 shadow-2xl backdrop-blur-xl transition hover:scale-[1.03] ${pos[i]}`}
        >
          <CategoryIcon slug={s.category} boxed className="size-9" />
          <div>
            <div className="text-[13px] font-medium">{s.title}</div>
            <div className="text-[11px] text-muted">{PRICE_LABEL} · instant download</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
