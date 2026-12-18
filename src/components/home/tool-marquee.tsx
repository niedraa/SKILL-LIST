"use client";

import Link from "next/link";
import toolIcons from "@/content/generated/tool-icons.json";
import { ToolLogo } from "@/components/skill-art";
import { useLocale } from "@/i18n/locale";

/** Infinite ribbon of the tools the catalogue covers — each one filters the catalogue. */
export function ToolMarquee({ tools }: { tools: { name: string; count: number }[] }) {
  const icons = toolIcons as Record<string, string>;
  const { t } = useLocale();
  const seen = new Set<string>();
  const list = tools.filter((x) => icons[x.name] && !seen.has(icons[x.name]) && seen.add(icons[x.name])).slice(0, 36);
  const row = (hidden: boolean) =>
    list.map((tl) => (
      <Link
        key={`${tl.name}-${hidden}`}
        href={`/?tool=${encodeURIComponent(tl.name)}`}
        tabIndex={hidden ? -1 : undefined}
        aria-hidden={hidden || undefined}
        className="group mx-1 flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-bg-elev px-4 py-2 text-[13px] font-medium text-fg-soft shadow-sm transition-colors hover:border-fg/30 hover:text-fg"
      >
        <ToolLogo icon={icons[tl.name]} name={tl.name} className="size-5" />
        <span className="whitespace-nowrap">{tl.name}</span>
        <sup className="text-[9.5px] text-muted">{tl.count}</sup>
      </Link>
    ));
  return (
    <div className="marquee relative overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]" aria-label={t("ui.toolsCovered")}>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
