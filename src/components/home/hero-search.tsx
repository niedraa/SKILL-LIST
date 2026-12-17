"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useCommandPalette } from "@/components/layout/command-palette";

const examples = ["technical SEO audit", "Blender product render", "get cited by ChatGPT", "KDP book launch", "Figma design tokens", "Godot platformer", "cold email sequence", "3-statement model"];

export function HeroSearch() {
  const { open } = useCommandPalette();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % examples.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <button
      onClick={open}
      className="group flex h-14 w-full max-w-xl items-center gap-3 rounded-full border border-border-strong bg-bg-elev/70 pl-5 pr-2 text-left shadow-soft backdrop-blur-xl transition hover:border-fg/25"
      aria-label="Search skills"
    >
      <Search className="size-5 text-muted" />
      <span className="flex-1 truncate text-[15px] text-muted">
        Try “<span key={i} className="inline-block animate-fade-up text-fg">{examples[i]}</span>”
      </span>
      <span className="hidden h-10 items-center rounded-full bg-fg px-4 text-sm font-medium text-bg sm:flex">Search</span>
    </button>
  );
}
