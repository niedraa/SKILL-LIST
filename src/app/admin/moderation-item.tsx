"use client";

import { useState, useTransition } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { toast } from "sonner";
import { moderate } from "@/app/actions/workshop";
import { renderMarkdown } from "@/lib/markdown";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/field";

export function ModerationItem(p: { id: string; title: string; slug: string; author: string; description: string; body: string; files: string[]; submitted: string }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [pending, start] = useTransition();
  const act = (d: "approve" | "reject") =>
    start(async () => {
      if (d === "reject" && !note.trim()) return void toast.error("Add a note so the creator knows what to fix.");
      const res = await moderate(p.id, d, note);
      if (res.ok) toast.success(d === "approve" ? "Published" : "Sent back to creator");
      else toast.error(res.error ?? "Failed");
    });
  return (
    <article className="surface p-5" data-testid="moderation-item">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="font-medium">{p.title}</div>
          <div className="text-xs text-muted">
            /{p.slug} · {p.author} · submitted {p.submitted}
          </div>
        </div>
        <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-1 text-sm text-muted hover:text-fg">
          Inspect <ChevronDown className={`size-4 transition ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      <p className="mt-3 text-sm text-fg-soft">{p.description}</p>
      {open && (
        <div className="mt-4 rounded-2xl border border-border p-4">
          <div className="mb-3 font-mono text-xs text-muted">files: SKILL.md{p.files.map((f) => `, ${f}`)}</div>
          <div className="prose prose-sm prose-skill max-h-[480px] max-w-none overflow-y-auto" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.body, { demote: true }) }} />
        </div>
      )}
      <Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Note to creator (required to request changes)" className="mt-4" />
      <div className="mt-3 flex gap-2">
        <Button size="sm" onClick={() => act("approve")} loading={pending} data-testid="approve">
          <Check /> Approve & publish
        </Button>
        <Button size="sm" variant="secondary" onClick={() => act("reject")} loading={pending}>
          <X /> Request changes
        </Button>
      </div>
    </article>
  );
}
