"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { categories } from "@/content/categories";
import { canSubmit, lintSkill, qualityScore, slugify, type DraftInput, type LintIssue } from "@/lib/skill-lint";
import { buildSkillMd, buildSkillZip } from "@/lib/skill-package";
import { renderMarkdown } from "@/lib/markdown";
import { aiDraft, deleteDraft, saveDraft, submitDraft, withdrawDraft } from "@/app/actions/workshop";
import { SkillCard } from "@/components/skills/skill-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Label, Select, Textarea } from "@/components/ui/field";
import type { CategorySlug, SkillLevel } from "@/content/types";
import { cn } from "@/lib/utils";

type Status = "draft" | "pending" | "approved" | "rejected";

export function Editor({ id, initial, initialStatus, reviewNote, authorName, aiEnabled = false }: { id: string; initial: DraftInput; initialStatus: Status; reviewNote: string | null; authorName: string; aiEnabled?: boolean }) {
  const [d, setD] = useState<DraftInput>(initial);
  const [status, setStatus] = useState<Status>(initialStatus);
  const [saveState, setSaveState] = useState<"idle" | "dirty" | "saving" | "saved" | "error">("idle");
  const [serverIssues, setServerIssues] = useState<LintIssue[]>([]);
  const [autoSlug, setAutoSlug] = useState(initial.slug === slugify(initial.title));
  const [tab, setTab] = useState<"checks" | "preview" | "raw" | "card">("checks");
  const [pending, start] = useTransition();
  const first = useRef(true);
  const locked = status === "pending" || status === "approved";

  const localIssues = useMemo(() => lintSkill(d), [d]);
  const issues = useMemo(() => [...serverIssues.filter((i) => i.field === "slug" && i.message.includes("taken")), ...localIssues], [serverIssues, localIssues]);
  const score = qualityScore(d, issues);
  const submittable = canSubmit(issues);

  const set = <K extends keyof DraftInput>(k: K, v: DraftInput[K]) => {
    setSaveState("dirty");
    setD((p) => {
      const next = { ...p, [k]: v };
      if (k === "title" && autoSlug) next.slug = slugify(String(v));
      return next;
    });
  };

  // Debounced autosave
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (locked) return;
    const t = setTimeout(async () => {
      setSaveState("saving");
      const res = await saveDraft(id, d);
      if (!res.ok) {
        setSaveState("error");
        if (res.error) toast.error(res.error);
        return;
      }
      setServerIssues(res.issues);
      if (res.status) setStatus(res.status as Status);
      setSaveState("saved");
    }, 900);
    return () => clearTimeout(t);
  }, [d, id, locked]);

  // Warn before leaving with unsaved changes
  useEffect(() => {
    const on = (e: BeforeUnloadEvent) => {
      if (saveState === "dirty" || saveState === "saving") e.preventDefault();
    };
    window.addEventListener("beforeunload", on);
    return () => window.removeEventListener("beforeunload", on);
  }, [saveState]);

  const skillMd = buildSkillMd({ slug: d.slug || "my-skill", description: d.description, body: d.body });

  function downloadZip() {
    const zip = buildSkillZip(
      { ...d, slug: d.slug || "my-skill", category: d.category as CategorySlug, level: d.level as SkillLevel, compatibility: ["claude-code"], publishedAt: "2026-01-01" },
      window.location.origin,
    );
    const url = URL.createObjectURL(new Blob([zip as BlobPart], { type: "application/zip" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `${d.slug || "skill"}.zip` });
    a.click();
    URL.revokeObjectURL(url);
  }

  function submit() {
    start(async () => {
      const save = await saveDraft(id, d);
      if (!save.ok) return void toast.error(save.error ?? "Could not save");
      const res = await submitDraft(id);
      if (!res.ok) {
        toast.error(res.error ?? "Could not submit");
        setTab("checks");
        return;
      }
      setStatus("pending");
      toast("Submitted! Our reviewers will get back to you within 48h.");
    });
  }

  const err = (f: keyof DraftInput) => issues.find((i) => i.field === f && i.severity === "error")?.message;

  return (
    <div className="container-page pb-20 pt-6" data-testid="workshop-editor">
      {/* Top bar */}
      <div className="sticky top-14 z-30 -mx-5 mb-8 flex flex-wrap items-center gap-4 border-b border-fg bg-bg px-5 py-3 md:-mx-10 md:px-10">
        <Link href="/workshop" className="text-lg text-muted hover:text-fg" aria-label="Back to workshop">
          ←
        </Link>
        <div className="min-w-0 flex-1">
          <div className="truncate text-lg font-medium tracking-tight">{d.title || "Untitled skill"}</div>
          <div className="text-xs text-muted" aria-live="polite" data-testid="save-state">
            {locked ? "Read-only" : saveState === "saving" ? "Saving…" : saveState === "dirty" ? "Unsaved changes" : saveState === "error" ? "Save failed" : saveState === "saved" ? "All changes saved" : "Autosave on"}
          </div>
        </div>
        <Badge tone={status === "approved" ? "success" : status === "pending" ? "warning" : status === "rejected" ? "danger" : "neutral"}>
          {status === "approved" ? "Live" : status === "pending" ? "In review" : status === "rejected" ? "Changes requested" : "Draft"}
        </Badge>
        <ScoreRing score={score} />
        <Button variant="ghost" size="sm" onClick={downloadZip} title="Download a local copy to test in Claude Code">
          Test .zip
        </Button>
        {status === "draft" || status === "rejected" ? (
          <Button size="sm" onClick={submit} loading={pending} disabled={!submittable} data-testid="submit-review" title={submittable ? "Submit for review" : "Fix errors first"}>
            Submit for review
          </Button>
        ) : (
          <Button size="sm" variant="secondary" onClick={() =>
              start(async () => {
                await withdrawDraft(id);
                setStatus("draft");
                toast("Back to draft — you can edit again.");
              })
            } loading={pending}>
            {status === "approved" ? "Unpublish & edit" : "Withdraw"}
          </Button>
        )}
      </div>

      {status === "rejected" && reviewNote && (
        <div className="mb-6 flex gap-3 border border-fg p-4 text-sm">
          <div>
            <div className="font-medium">Reviewer feedback</div>
            <p className="mt-1 text-fg-soft">{reviewNote}</p>
          </div>
        </div>
      )}
      {locked && (
        <div className="mb-6 flex gap-3 border border-border p-4 text-sm">
          <p className="text-fg-soft">{status === "pending" ? "Your skill is being reviewed. Withdraw it if you need to make changes." : "This skill is live. Unpublishing hides it from the marketplace while you edit; buyers keep access."}</p>
        </div>
      )}

      <div className="grid gap-8 xl:grid-cols-[1fr_460px]">
        <fieldset disabled={locked} className="min-w-0 space-y-6 disabled:opacity-70">
          {aiEnabled && (
            <AiPanel
              onDraft={async (brief) => {
                const res = await aiDraft(id, brief);
                if (res.error || !res.draft) return void toast.error(res.error ?? "AI drafting failed");
                setAutoSlug(false);
                setSaveState("dirty");
                setD(res.draft);
                toast("Draft ready — review and refine every section before submitting.");
              }}
            />
          )}
          <Card title="Basics">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="title" hint={`${d.title.length}/60`}>
                  Title
                </Label>
                <Input id="title" value={d.title} maxLength={60} onChange={(e) => set("title", e.target.value)} aria-invalid={!!err("title")} />
                <FieldError msg={err("title")} />
              </div>
              <div>
                <Label htmlFor="slug" hint={<label className="flex items-center gap-1.5"><input type="checkbox" checked={autoSlug} onChange={(e) => setAutoSlug(e.target.checked)} /> auto</label>}>
                  Name (slug)
                </Label>
                <Input id="slug" value={d.slug} maxLength={64} className="font-mono" onChange={(e) => (setAutoSlug(false), set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-")))} aria-invalid={!!err("slug")} />
                <FieldError msg={err("slug")} />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select id="category" value={d.category} onChange={(e) => set("category", e.target.value)}>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <Label htmlFor="level">Level</Label>
                <Select id="level" value={d.level} onChange={(e) => set("level", e.target.value)}>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </Select>
              </div>
            </div>
          </Card>

          <Card title="Listing">
            <div className="space-y-4">
              <div>
                <Label htmlFor="tagline" hint={`${d.tagline.length}/140`}>
                  Tagline
                </Label>
                <Input id="tagline" value={d.tagline} maxLength={140} placeholder="One benefit-driven sentence shown on cards" onChange={(e) => set("tagline", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="description" hint={`${d.description.length}/1024`}>
                  Description (frontmatter)
                </Label>
                <Textarea
                  id="description"
                  rows={4}
                  value={d.description}
                  maxLength={1024}
                  placeholder="What it does + when Claude should use it. e.g. “Audits Shopify product pages for conversion… Use when the user asks to review or improve a product page.”"
                  onChange={(e) => set("description", e.target.value)}
                  aria-invalid={!!err("description")}
                />
                <FieldError msg={err("description")} />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <ChipInput label="Tools" values={d.tools} onChange={(v) => set("tools", v)} placeholder="Blender, Figma…" max={12} />
                <ChipInput label="Tags" values={d.tags} onChange={(v) => set("tags", v.map((t) => t.toLowerCase()))} placeholder="seo, audit…" max={10} />
              </div>
              <ListInput label="Example prompts" values={d.examplePrompts} onChange={(v) => set("examplePrompts", v)} placeholder="“Audit my product page at …”" max={6} />
              <ListInput label="Outcomes buyers get" values={d.outcomes} onChange={(v) => set("outcomes", v)} placeholder="Prioritized fix list with estimated impact" max={8} />
            </div>
          </Card>

          <Card title="Instructions (SKILL.md body)" right={<span className="text-xs text-muted">{d.body.length.toLocaleString("en")} chars</span>}>
            <MarkdownToolbar onInsert={(snippet) => set("body", d.body + (d.body.endsWith("\n") ? "" : "\n") + snippet)} />
            <Textarea
              value={d.body}
              onChange={(e) => set("body", e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Tab") {
                  e.preventDefault();
                  const el = e.currentTarget;
                  const { selectionStart: s, selectionEnd: en } = el;
                  const v = el.value.slice(0, s) + "  " + el.value.slice(en);
                  set("body", v);
                  requestAnimationFrame(() => el.setSelectionRange(s + 2, s + 2));
                }
              }}
              rows={26}
              spellCheck
              className="mt-3 font-mono text-[13px] leading-6"
              aria-label="Skill instructions in markdown"
              data-testid="body-editor"
            />
            <FieldError msg={err("body")} />
          </Card>

          <Card
            title="Supporting files"
            right={
              <Button type="button" size="sm" variant="secondary" onClick={() => set("files", [...d.files, { path: `templates/file-${d.files.length + 1}.md`, content: "" }])} disabled={d.files.length >= 20}>
                + Add file
              </Button>
            }
          >
            {d.files.length === 0 && <p className="text-sm text-muted">Add scripts (scripts/*.py), templates or reference docs. Reference them from your instructions by relative path.</p>}
            <div className="space-y-4">
              {d.files.map((f, i) => (
                <div key={i} className="border border-border p-3">
                  <div className="flex gap-2">
                    <Input
                      value={f.path}
                      className="h-9 font-mono text-xs"
                      aria-label="File path"
                      onChange={(e) => set("files", d.files.map((x, j) => (j === i ? { ...x, path: e.target.value } : x)))}
                    />
                    <button type="button" onClick={() => set("files", d.files.filter((_, j) => j !== i))} className="grid size-9 shrink-0 place-items-center text-muted hover:text-fg" aria-label={`Remove ${f.path}`}>
                      ×
                    </button>
                  </div>
                  <Textarea
                    value={f.content}
                    rows={8}
                    className="mt-2 font-mono text-xs"
                    aria-label={`Content of ${f.path}`}
                    onChange={(e) => set("files", d.files.map((x, j) => (j === i ? { ...x, content: e.target.value } : x)))}
                  />
                </div>
              ))}
            </div>
          </Card>

          {status !== "approved" && (
            <div className="flex justify-end">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                
                onClick={() => {
                  if (confirm("Delete this draft permanently?")) start(() => deleteDraft(id));
                }}
              >
                Delete draft
              </Button>
            </div>
          )}
        </fieldset>

        {/* Right panel */}
        <aside className="xl:sticky xl:top-36 xl:self-start">
          <div className="border border-fg">
            <div role="tablist" className="flex gap-1 border-b border-border p-1.5">
              {(
                [
                  ["checks", `Checks (${issues.length})`],
                  ["preview", "Preview"],
                  ["raw", "SKILL.md"],
                  ["card", "Card"],
                ] as const
              ).map(([k, l]) => (
                <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("flex-1 px-2 py-1.5 text-xs transition-colors", tab === k ? "bg-fg text-bg" : "text-muted hover:text-fg")}>
                  {l}
                </button>
              ))}
            </div>
            <div className="max-h-[calc(100dvh-14rem)] overflow-y-auto p-5">
              {tab === "checks" && <Checks issues={issues} submittable={submittable} />}
              {tab === "preview" && <div className="prose prose-sm prose-skill max-w-none" dangerouslySetInnerHTML={{ __html: renderMarkdown(d.body || "_Nothing yet_", { demote: true }) }} />}
              {tab === "raw" && <pre className="whitespace-pre-wrap break-words font-mono text-[11px] leading-5 text-fg-soft">{skillMd}</pre>}
              {tab === "card" && (
                <SkillCard
                  skill={{
                    no: 0,
                    slug: d.slug || "preview",
                    title: d.title || "Untitled skill",
                    category: (categories.some((c) => c.slug === d.category) ? d.category : "productivity") as CategorySlug,
                    tagline: d.tagline || "Your tagline appears here",
                    tools: d.tools,
                    tags: d.tags,
                    level: d.level as SkillLevel,
                    compatibility: ["claude-code"],
                    publishedAt: "2026-01-01",
                    featured: false,
                    source: "community",
                    author: authorName,
                    fileCount: 1 + d.files.length,
                    wordCount: 0,
                  }}
                />
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function AiPanel({ onDraft }: { onDraft: (brief: string) => Promise<void> }) {
  const [brief, setBrief] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <section className="relative overflow-hidden border border-fg p-5 md:p-6">
      <div className="flex items-center gap-2 font-semibold">
        Draft with Claude
      </div>
      <p className="mt-1 text-sm text-muted">Describe the expertise you want to package. Claude writes a full first draft (fields + instructions) that you then refine. Replaces current fields.</p>
      <Textarea value={brief} onChange={(e) => setBrief(e.target.value)} rows={3} maxLength={4000} className="mt-3" placeholder="e.g. A skill that audits Shopify product pages for conversion: checks images, copy, reviews, shipping info, trust badges and mobile UX, then outputs a prioritized fix list." aria-label="Skill brief for Claude" />
      <Button
        type="button"
        size="sm"
        className="mt-3"
        loading={busy}
        disabled={brief.trim().length < 20}
        onClick={async () => {
          setBusy(true);
          try {
            await onDraft(brief);
          } finally {
            setBusy(false);
          }
        }}
      >
        {busy ? "Claude is writing… (up to a minute)" : "Generate draft →"}
      </Button>
    </section>
  );
}

function Card({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="border-t border-fg pt-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-medium tracking-tight">{title}</h2>
        {right}
      </div>
      {children}
    </section>
  );
}

function FieldError({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1.5 text-xs underline underline-offset-4">{msg}</p> : null;
}

function ScoreRing({ score }: { score: number }) {
  const r = 15;
  const c = 2 * Math.PI * r;
  const color = "var(--fg)";
  return (
    <div className="relative grid size-10 place-items-center" title={`Quality score ${score}/100`} data-testid="quality-score">
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
        <circle cx="18" cy="18" r={r} fill="none" stroke="var(--border)" strokeWidth="2" />
        <circle cx="18" cy="18" r={r} fill="none" stroke={color} strokeWidth="2" strokeDasharray={c} strokeDashoffset={c - (score / 100) * c} className="transition-all duration-500" />
      </svg>
      <span className="font-mono text-[11px]">{score}</span>
    </div>
  );
}

const fieldLabel: Record<string, string> = { slug: "Name", examplePrompts: "Example prompts", outcomes: "Outcomes", body: "Instructions", files: "Files", general: "Security", description: "Description", tagline: "Tagline", title: "Title", tags: "Tags", tools: "Tools", category: "Category", level: "Level" };

function Checks({ issues, submittable }: { issues: LintIssue[]; submittable: boolean }) {
  const mark = { error: "Error", warning: "Improve", tip: "Tip" } as const;
  return (
    <div className="space-y-3" data-testid="lint-panel">
      <div className={cn("px-3 py-2.5 text-sm", submittable ? "bg-fg text-bg" : "border border-fg")}>
        {submittable ? "Ready to submit ✓" : "Fix the errors below to submit"}
      </div>
      {issues.length === 0 && <p className="text-sm text-muted">Perfect — no issues found.</p>}
      {issues.map((i, k) => {
        return (
          <div key={k} className="grid grid-cols-[4.5rem_1fr] gap-2 border-b border-border pb-3 text-sm last:border-0">
            <span className={cn("font-mono text-[10px] uppercase tracking-[0.06em]", i.severity === "error" ? "text-fg underline underline-offset-4" : "text-muted")}>{mark[i.severity]}</span>
            <div>
              <span className="text-xs uppercase tracking-wider text-muted">{fieldLabel[i.field] ?? i.field}</span>
              <p className="text-fg-soft">{i.message}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ChipInput({ label, values, onChange, placeholder, max }: { label: string; values: string[]; onChange: (v: string[]) => void; placeholder: string; max: number }) {
  const [v, setV] = useState("");
  const add = () => {
    const items = v.split(",").map((s) => s.trim()).filter(Boolean);
    if (items.length) onChange([...new Set([...values, ...items])].slice(0, max));
    setV("");
  };
  return (
    <div>
      <Label hint={`${values.length}/${max}`}>{label}</Label>
      <div className="flex min-h-11 flex-wrap items-center gap-1.5 border border-border bg-bg px-2 py-1.5 focus-within:border-fg">
        {values.map((t) => (
          <span key={t} className="flex items-center gap-1 border border-border px-2 py-0.5 font-mono text-xs">
            {t}
            <button type="button" onClick={() => onChange(values.filter((x) => x !== t))} aria-label={`Remove ${t}`}>
              ×
            </button>
          </span>
        ))}
        <input
          value={v}
          onChange={(e) => setV(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            } else if (e.key === "Backspace" && !v && values.length) onChange(values.slice(0, -1));
          }}
          onBlur={add}
          placeholder={values.length ? "" : placeholder}
          className="h-7 min-w-24 flex-1 bg-transparent px-1 text-sm outline-none"
          aria-label={label}
        />
      </div>
    </div>
  );
}

function ListInput({ label, values, onChange, placeholder, max }: { label: string; values: string[]; onChange: (v: string[]) => void; placeholder: string; max: number }) {
  const rows = values.length ? values : [""];
  return (
    <div>
      <Label hint={`${values.filter(Boolean).length}/${max}`}>{label}</Label>
      <div className="space-y-2">
        {rows.map((val, i) => (
          <div key={i} className="flex gap-2">
            <Input value={val} placeholder={placeholder} className="h-10" aria-label={`${label} ${i + 1}`} onChange={(e) => onChange(rows.map((x, j) => (j === i ? e.target.value : x)))} />
            {rows.length > 1 && (
              <button type="button" className="grid size-10 shrink-0 place-items-center text-muted hover:text-fg" onClick={() => onChange(rows.filter((_, j) => j !== i))} aria-label="Remove">
                ×
              </button>
            )}
          </div>
        ))}
        {rows.length < max && (
          <button type="button" className="text-xs underline underline-offset-4" onClick={() => onChange([...rows, ""])}>
            + Add another
          </button>
        )}
      </div>
    </div>
  );
}

function MarkdownToolbar({ onInsert }: { onInsert: (s: string) => void }) {
  const snippets: [string, string][] = [
    ["## Section", "\n## Section\n"],
    ["Steps", "\n1. First step\n2. Second step\n3. Third step\n"],
    ["Checklist", "\n- [ ] Check one\n- [ ] Check two\n"],
    ["Table", "\n| Column | Column |\n|---|---|\n| Value | Value |\n"],
    ["Code", "\n```bash\ncommand --flag\n```\n"],
    ["Output format", "\n## Output format\n```\n## Summary\n…\n```\n"],
  ];
  return (
    <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
      {snippets.map(([l, s]) => (
        <button key={l} type="button" onClick={() => onInsert(s)} className="shrink-0 border border-border px-2.5 py-1 font-mono text-[11px] text-muted hover:border-fg hover:text-fg">
          {l}
        </button>
      ))}
    </div>
  );
}
