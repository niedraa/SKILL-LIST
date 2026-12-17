import {
  AtSign, BarChart3, BookOpen, Bot, Box, Clapperboard, Code2, PenTool, Gamepad2, GraduationCap, Megaphone, Scale, Search, Server,
  ShoppingBag, Sparkles, TrendingUp, Zap, type LucideIcon,
} from "lucide-react";
import { categoryBySlug } from "@/content/categories";
import type { CategorySlug } from "@/content/types";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  AtSign, BarChart3, BookOpen, Bot, Box, Clapperboard, Code2, PenTool, Gamepad2, GraduationCap, Megaphone, Scale, Search, Server,
  ShoppingBag, Sparkles, TrendingUp, Zap,
};

export function CategoryIcon({ slug, className, boxed = false }: { slug: CategorySlug; className?: string; boxed?: boolean }) {
  const cat = categoryBySlug[slug];
  const Icon = icons[cat?.icon] ?? Sparkles;
  if (!boxed) return <Icon className={className} aria-hidden />;
  const [a, b] = cat?.colors ?? ["#a78bfa", "#22d3ee"];
  return (
    <span
      className={cn("relative inline-grid size-10 place-items-center rounded-xl text-white shadow-lg", className)}
      style={{ background: `linear-gradient(135deg, ${a}, ${b})`, boxShadow: `0 8px 24px -10px ${a}` }}
      aria-hidden
    >
      <Icon className="size-[18px]" strokeWidth={2.2} />
    </span>
  );
}
