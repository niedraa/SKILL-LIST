import type { Metadata } from "next";
import { Suspense } from "react";
import { requireUser } from "@/lib/auth";
import { createDraft } from "@/app/actions/workshop";
import { workshopTemplates } from "@/content/workshop-templates";
import { categories } from "@/content/categories";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/field";

export const metadata: Metadata = { title: "New skill", robots: { index: false } };

export default function NewSkillPage(props: PageProps<"/workshop/new">) {
  return (
    <div className="container-page max-w-4xl">
      <PageHeader eyebrow="Workshop" title="Create a new skill" description="Pick a starting point. You can change everything in the editor." />
      <Suspense fallback={<div className="skeleton h-96" />}>
        <NewSkillForm searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

async function NewSkillForm({ searchParams }: { searchParams: PageProps<"/workshop/new">["searchParams"] }) {
  await requireUser();
  const sp = await searchParams;
  const title = typeof sp.title === "string" ? sp.title.slice(0, 60) : "";
  return (
    <div className="space-y-6">
      <form action={createDraft} className="space-y-8 pt-10" data-testid="new-skill-form">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="title">Skill title</Label>
            <Input id="title" name="title" defaultValue={title} required maxLength={60} placeholder="e.g. Shopify Product Page Auditor" />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Select id="category" name="category" defaultValue="productivity">
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </Select>
          </div>
        </div>
        <fieldset>
          <legend className="meta mb-3">Start from a template</legend>
          <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
            {workshopTemplates.map((t, i) => (
              <label key={t.id} className="relative flex cursor-pointer gap-3 bg-bg p-4 transition-colors has-[:checked]:bg-fg has-[:checked]:text-bg">
                <input type="radio" name="template" value={t.id} defaultChecked={i === 0} className="mt-1 accent-current" />
                <span>
                  <span className="block text-sm font-medium">{t.name}</span>
                  <span className="mt-1 block text-xs leading-relaxed opacity-60">{t.description}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <Button type="submit" size="lg" data-testid="create-draft">
          Open the editor →
        </Button>
      </form>

      <form action={createDraft} className="space-y-4 border-t border-fg pt-8" id="import">
        <div className="text-2xl font-medium tracking-[-0.03em]">Import an existing SKILL.md</div>
        <p className="text-sm text-muted">Paste the full file including its frontmatter. We’ll extract the name, description and instructions.</p>
        <input type="hidden" name="template" value="blank" />
        <Textarea name="skillmd" rows={8} required className="font-mono text-xs" placeholder={"---\nname: my-skill\ndescription: What it does. Use when…\n---\n\n# My skill\n…"} />
        <Button type="submit" variant="secondary">
          Import & edit
        </Button>
      </form>
    </div>
  );
}
