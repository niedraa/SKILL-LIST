import { EXPORT_FORMATS } from "@/lib/ai-exports";
import { AiLogo } from "@/components/ai-logos";

const ICON: Record<string, string> = { claude: "claude", chatgpt: "chatgpt", gemini: "googlegemini", cursor: "cursor", copilot: "githubcopilot", agents: "agents", prompt: "any" };

/** Download menu: the same skill packaged for each AI assistant. Pure HTML (<details>), no client JS. */
export function ExportMenu({ slug, align = "right" }: { slug: string; align?: "left" | "right" }) {
  return (
    <details className="group relative" data-testid="export-menu">
      <summary className="flex h-8 cursor-pointer list-none items-center gap-1.5 rounded-xl border border-border bg-bg-elev px-3 text-xs font-medium hover:border-fg [&::-webkit-details-marker]:hidden">
        Use in other AIs <span className="transition-transform group-open:rotate-180">▾</span>
      </summary>
      <ul className={`absolute z-30 mt-1.5 w-72 overflow-hidden rounded-xl border border-border bg-bg-elev p-1 shadow-xl ${align === "right" ? "right-0" : "left-0"}`}>
        {Object.entries(EXPORT_FORMATS).map(([k, f]) => (
          <li key={k}>
            <a
              href={k === "claude" ? `/api/v1/skills/${slug}/download` : `/api/v1/skills/${slug}/download?format=${k}`}
              download
              className="flex items-start gap-2.5 rounded-lg px-2.5 py-2 hover:bg-bg-sunken"
              data-testid={`export-${k}`}
            >
              <AiLogo id={ICON[k]} className="mt-0.5 size-4 shrink-0" />
              <span>
                <span className="block text-[13px] font-medium">{f.label}</span>
                <span className="block text-[11.5px] leading-snug text-muted">{f.note}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
