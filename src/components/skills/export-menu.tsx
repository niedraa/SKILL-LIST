import { EXPORT_FORMATS } from "@/lib/ai-exports";
import { AiLogo } from "@/components/ai-logos";
import { T } from "@/i18n/locale";

const ICON: Record<string, string> = { claude: "claude", chatgpt: "chatgpt", gemini: "googlegemini", cursor: "cursor", copilot: "githubcopilot", agents: "agents", prompt: "any" };

/** Download menu: the same skill packaged for each AI assistant. Pure HTML (<details>), no client JS. */
export function ExportMenu({ slug, align = "right" }: { slug: string; align?: "left" | "right" }) {
  return (
    <details className="group relative" data-testid="export-menu">
      <summary className="flex h-9 cursor-pointer list-none items-center justify-center gap-1.5 rounded-full border border-border bg-bg-elev px-4 text-[13px] font-medium shadow-sm transition-colors hover:border-fg/30 [&::-webkit-details-marker]:hidden">
        <T k="export.trigger" />
        <svg viewBox="0 0 12 12" className="size-2.5 text-muted transition-transform group-open:rotate-180" aria-hidden>
          <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </summary>
      <ul className={`absolute z-30 mt-2 w-72 overflow-hidden rounded-2xl border border-border bg-bg-elev p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] ${align === "right" ? "right-0" : "left-0"}`}>
        {Object.keys(EXPORT_FORMATS).map((k) => (
          <li key={k}>
            <a
              href={k === "claude" ? `/api/v1/skills/${slug}/download` : `/api/v1/skills/${slug}/download?format=${k}`}
              download
              className="flex items-start gap-2.5 rounded-xl px-2.5 py-2 transition-colors hover:bg-bg-sunken"
              data-testid={`export-${k}`}
            >
              <AiLogo id={ICON[k]} className="mt-0.5 size-4 shrink-0" />
              <span>
                <span className="block text-[13px] font-medium">
                  <T k={`export.${k}.label`} />
                </span>
                <span className="block text-[11.5px] leading-snug text-muted">
                  <T k={`export.${k}.note`} />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
