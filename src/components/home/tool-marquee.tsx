import Link from "next/link";
import toolIcons from "@/content/generated/tool-icons.json";
import { ToolLogo } from "@/components/skill-art";

/** Infinite ribbon of the tools the catalogue covers — each one filters the catalogue. */
export function ToolMarquee({ tools }: { tools: { name: string; count: number }[] }) {
  const icons = toolIcons as Record<string, string>;
  const seen = new Set<string>();
  const list = tools.filter((t) => icons[t.name] && !seen.has(icons[t.name]) && seen.add(icons[t.name])).slice(0, 36);
  const row = (hidden: boolean) =>
    list.map((t) => (
      <Link
        key={`${t.name}-${hidden}`}
        href={`/?tool=${encodeURIComponent(t.name)}`}
        tabIndex={hidden ? -1 : undefined}
        aria-hidden={hidden || undefined}
        className="group flex shrink-0 items-center gap-2.5 border-r border-border px-6 py-4 text-[13px] text-fg-soft transition-colors hover:bg-fg hover:text-bg"
      >
        <ToolLogo icon={icons[t.name]} name={t.name} className="size-5" />
        <span className="whitespace-nowrap">{t.name}</span>
        <sup className="font-mono text-[9px] text-muted group-hover:text-bg/60">{t.count}</sup>
      </Link>
    ));
  return (
    <div className="marquee relative overflow-hidden border-y border-fg bg-bg-elev [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]" aria-label="Tools covered by the catalogue">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
