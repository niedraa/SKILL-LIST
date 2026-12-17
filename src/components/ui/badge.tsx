import { cn } from "@/lib/utils";

const tones = {
  neutral: "border-border text-muted",
  accent: "border-fg text-fg",
  success: "border-fg bg-fg text-bg",
  warning: "border-fg text-fg",
  danger: "border-fg text-fg line-through decoration-1",
  cyan: "border-fg text-fg",
} as const;

/** Mono, square label. Monochrome: state is told by fill/outline, never colour. */
export function Badge({ tone = "neutral", className, children }: { tone?: keyof typeof tones; className?: string; children: React.ReactNode }) {
  return <span className={cn("inline-flex items-center gap-1 border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em]", tones[tone], className)}>{children}</span>;
}
