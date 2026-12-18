"use client";
/* eslint-disable @next/next/no-img-element -- tiny static SVG logos */
import { cn } from "@/lib/utils";
import { useLocale } from "@/i18n/locale";

/** Assistants Yoda Skills exports to, in display order. Logos are used to show compatibility only. */
export const AI_TARGETS = [
  { id: "claude", name: "Claude" },
  { id: "chatgpt", name: "ChatGPT" },
  { id: "googlegemini", name: "Gemini" },
  { id: "githubcopilot", name: "Copilot" },
  { id: "cursor", name: "Cursor" },
  { id: "mistralai", name: "Mistral" },
  { id: "perplexity", name: "Perplexity" },
  { id: "deepseek", name: "DeepSeek" },
  { id: "windsurf", name: "Windsurf" },
  { id: "meta", name: "Meta AI" },
  { id: "qwen", name: "Qwen" },
  { id: "ollama", name: "Ollama" },
] as const;

export function AiLogo({ id, className }: { id: string; className?: string }) {
  return <img src={`/ai/${id}.svg`} alt="" width={16} height={16} className={cn("inline-block", className)} loading="lazy" decoding="async" />;
}

/** "Works with" strip of AI logos (optionally labelled). */
export function AiStrip({ className, labels = false, max = AI_TARGETS.length }: { className?: string; labels?: boolean; max?: number }) {
  const { t } = useLocale();
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)} aria-label={t("ui.worksWith")} data-testid="ai-strip">
      {AI_TARGETS.slice(0, max).map((a) => (
        <li key={a.id} className={cn("flex items-center gap-1.5 rounded-full border border-border bg-bg-elev text-[12.5px] font-medium shadow-sm", labels ? "py-1 pl-1.5 pr-2.5" : "p-1.5")} title={a.name}>
          <AiLogo id={a.id} className="size-4" />
          {labels ? a.name : <span className="sr-only">{a.name}</span>}
        </li>
      ))}
    </ul>
  );
}
