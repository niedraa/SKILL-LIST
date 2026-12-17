import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(iso: string | Date, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) {
  const d = typeof iso === "string" ? new Date(iso + (iso.length === 10 ? "T00:00:00Z" : "")) : iso;
  return new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(d);
}

export function pluralize(n: number, one: string, many = one + "s") {
  return `${n.toLocaleString("en")} ${n === 1 ? one : many}`;
}

export const levelLabel = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" } as const;

export const compatLabel = {
  "claude-code": "Claude Code",
  "claude-ai": "Claude.ai",
  "claude-api": "Claude API",
  "agent-sdk": "Agent SDK",
} as const;
