import { cn } from "@/lib/utils";

const tones = {
  neutral: "bg-bg-sunken text-muted ring-border",
  accent: "bg-indigo-50 text-indigo-700 ring-indigo-100",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  warning: "bg-amber-50 text-amber-700 ring-amber-100",
  danger: "bg-red-50 text-red-700 ring-red-100",
  cyan: "bg-sky-50 text-sky-700 ring-sky-100",
} as const;

/** Small rounded status pill. Colour is soft and only used to tell state apart. */
export function Badge({ tone = "neutral", className, children }: { tone?: keyof typeof tones; className?: string; children: React.ReactNode }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-medium ring-1 ring-inset", tones[tone], className)}>{children}</span>;
}
