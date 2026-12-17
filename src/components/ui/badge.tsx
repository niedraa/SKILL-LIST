import { cn } from "@/lib/utils";

const tones = {
  neutral: "bg-fg/5 text-fg-soft border-border",
  accent: "bg-accent-1/10 text-accent-1 border-accent-1/20",
  success: "bg-success/10 text-success border-success/20",
  warning: "bg-warning/10 text-warning border-warning/25",
  danger: "bg-danger/10 text-danger border-danger/20",
  cyan: "bg-accent-2/10 text-accent-2 border-accent-2/20",
} as const;

export function Badge({ tone = "neutral", className, children }: { tone?: keyof typeof tones; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}
