"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function CopyButton({ value, className, label = "Copy" }: { value: string; className?: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {}
      }}
      className={cn("shrink-0 text-[12px] font-medium text-muted hover:text-fg", className)}
      aria-label={done ? "Copied" : label}
    >
      {done ? "Copied" : label}
    </button>
  );
}
