import type { ProofDoc, ProofItem } from "@/lib/proof-types";
import { renderMarkdown } from "@/lib/markdown";
import { formatDate } from "@/lib/utils";
import { ExhibitTabs } from "./exhibit-tabs";
import { ZoomImage } from "./zoom-image";

const roleLabel = { input: "Input", run: "Run", output: "Output" } as const;
const methodLabel = {
  script: "Bundled scripts, run headless",
  claude: "Claude following this SKILL.md",
  "script+claude": "Bundled scripts + Claude following the SKILL.md",
} as const;

export const exhibitLetter = (i: number) => String.fromCharCode(65 + i);

export function kindLabel(it: ProofItem) {
  if (it.kind === "terminal") return "Terminal";
  if (it.kind === "image") return "Image";
  if (it.kind === "compare") return "Before / after";
  return it.filename.split("/").pop() ?? "File";
}

/** Full proof block for a skill page: claim, measured stats, then the exhibits (input → run → output). */
export function ProofSection({ proof, title }: { proof: ProofDoc; title: string }) {
  const cover = proof.cover ?? Math.max(0, proof.items.findIndex((i) => i.kind === "image"));
  return (
    <section id="proof" className="reveal mt-16 scroll-mt-20 border border-fg bg-bg-elev" aria-labelledby="proof-title" data-testid="proof">
      {/* Masthead */}
      <div className="grid gap-8 border-b border-fg p-6 md:p-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
        <div>
          <div className="meta flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 bg-fg px-1.5 py-0.5 text-bg">
              <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              Verified run
            </span>
            <span>{formatDate(proof.verifiedAt)}</span>
            <span>{methodLabel[proof.method]}</span>
          </div>
          <h2 id="proof-title" className="mt-4 max-w-2xl text-[clamp(1.35rem,2.3vw,2rem)] font-medium leading-[1.12] tracking-[-0.03em]">
            {proof.headline}
          </h2>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted">{proof.summary}</p>
        </div>
        {proof.stats.length > 0 && (
          <dl className="grid grid-cols-2 self-end border-l border-t border-border">
            {proof.stats.map((s) => (
              <div key={s.label} className="border-b border-r border-border p-4">
                <dt className="meta">{s.label}</dt>
                <dd className="font-display mt-1.5 text-[clamp(1.2rem,2vw,1.6rem)] leading-none">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <ExhibitTabs
        initial={cover}
        tabs={proof.items.map((it, i) => ({ id: `ex-${i}`, letter: exhibitLetter(i), role: roleLabel[it.role], title: it.title, kind: kindLabel(it) }))}
      >
        {proof.items.map((it, i) => (
          <Exhibit key={i} item={it} letter={exhibitLetter(i)} skillTitle={title} />
        ))}
      </ExhibitTabs>

      <dl className="grid gap-px border-t border-fg bg-border text-[12.5px] md:grid-cols-3">
        {[
          ["Sample input", proof.input],
          ["Environment", proof.environment],
          ["Limits", proof.limitations ?? "None noted for this run."],
        ].map(([k, v]) => (
          <div key={k} className="bg-bg-elev p-4 md:p-5">
            <dt className="meta">{k}</dt>
            <dd className="mt-1.5 leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Exhibit({ item, letter, skillTitle }: { item: ProofItem; letter: string; skillTitle: string }) {
  return (
    <figure className="grid gap-3">
      <div className="min-w-0">{body(item, skillTitle)}</div>
      <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13px]">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted">Exhibit {letter}</span>
        <span className="font-medium">{item.title}</span>
        {item.caption && <span className="basis-full text-muted md:basis-auto">{item.caption}</span>}
      </figcaption>
    </figure>
  );
}

function body(it: ProofItem, skillTitle: string) {
  switch (it.kind) {
    case "terminal":
      return <Terminal command={it.command} output={it.output} durationMs={it.durationMs} />;
    case "image":
      return <ZoomImage src={it.src} width={it.width} height={it.height} alt={it.alt} label={`${skillTitle} — ${it.title}`} />;
    case "compare":
      return (
        <div className="grid gap-3 md:grid-cols-2">
          {[it.before, it.after].map((side, i) => (
            <div key={i} className={`border ${i ? "border-fg" : "border-border"} bg-bg`}>
              <div className={`flex items-center justify-between px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] ${i ? "bg-fg text-bg" : "border-b border-border text-muted"}`}>
                <span>{side.label}</span>
                <span>{i ? "After" : "Before"}</span>
              </div>
              <Content lang={it.lang} content={side.content} />
            </div>
          ))}
        </div>
      );
    case "file":
      return (
        <div className="border border-border bg-bg">
          <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-1.5 font-mono text-[10.5px] text-muted">
            <span className="flex min-w-0 items-center gap-2">
              <span className={`shrink-0 px-1 uppercase tracking-[0.08em] ${it.role === "input" ? "border border-border" : "bg-fg text-bg"}`}>{roleLabel[it.role]}</span>
              <span className="truncate text-fg">{it.filename}</span>
            </span>
            <span className="shrink-0 uppercase">{it.elided ? `${it.lang} · excerpt` : it.lang}</span>
          </div>
          <Content lang={it.lang} content={it.content} />
        </div>
      );
  }
}

function Content({ lang, content }: { lang: string; content: string }) {
  const l = lang.toLowerCase();
  if (l === "markdown" || l === "md")
    return <div className="prose prose-sm prose-skill max-h-[34rem] max-w-none overflow-auto px-5 py-4 text-[13px]" dangerouslySetInnerHTML={{ __html: renderMarkdown(content, { demote: true }) }} />;
  if (l === "csv" || l === "tsv") {
    const rows = parseDelimited(content, l === "tsv" ? "\t" : ",");
    if (rows.length > 1)
      return (
        <div className="max-h-[34rem] overflow-auto">
          <table className="w-full border-collapse font-mono text-[11.5px]">
            <thead className="sticky top-0 bg-bg-sunken">
              <tr>
                {rows[0].map((h, i) => (
                  <th key={i} className="whitespace-nowrap border-b border-fg px-3 py-2 text-left font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(1).map((r, i) => (
                <tr key={i} className="odd:bg-bg-elev/60">
                  {r.map((c, j) => (
                    <td key={j} className={`border-b border-border px-3 py-1.5 align-top ${/^-?[\d.,%€$£]+[a-zA-Z%]*$/.test(c.trim()) ? "text-right tabular-nums" : ""}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
  const lines = content.replace(/\n$/, "").split("\n");
  return (
    <pre className="max-h-[34rem] overflow-auto py-3 font-mono text-[11.5px] leading-[1.65]">
      {lines.map((ln, i) => (
        <span key={i} className="grid grid-cols-[3rem_1fr]">
          <span className="select-none pr-3 text-right text-muted/60">{i + 1}</span>
          <span className={`whitespace-pre pr-4 ${/^\s*(…|\.\.\.)\s*\(\d+ lines? omitted\)/.test(ln) ? "italic text-muted" : ""}`}>{ln || " "}</span>
        </span>
      ))}
    </pre>
  );
}

export function Terminal({ command, output, durationMs, compact }: { command: string; output: string; durationMs?: number; compact?: boolean }) {
  const lines = output.replace(/\n$/, "").split("\n");
  return (
    <div className="terminal overflow-hidden border border-fg bg-[#0e0e0c] text-[#e8e6dd] shadow-[6px_6px_0_0_var(--fg)]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="size-2 rounded-full border border-white/40" />
        <span className="size-2 rounded-full border border-white/40" />
        <span className="size-2 rounded-full bg-white/70" />
        <span className="ml-3 font-mono text-[10.5px] text-white/45">bash</span>
      </div>
      <pre className={`overflow-auto px-4 py-3 font-mono text-[11.5px] leading-[1.7] ${compact ? "max-h-64" : "max-h-[34rem]"}`}>
        <span className="block whitespace-pre-wrap break-all text-white">
          <span className="select-none text-white/45">$ </span>
          {command}
        </span>
        {lines.map((ln, i) => (
          <span key={i} className={`term-line block whitespace-pre ${lineTone(ln)}`} style={{ ["--i" as string]: Math.min(i, 40) }}>
            {ln || " "}
          </span>
        ))}
        <span className="mt-1 block select-none text-white/40">
          {durationMs ? `took ${durationMs >= 1000 ? `${(durationMs / 1000).toFixed(1)} s` : `${durationMs} ms`}` : ""} <span className="caret" />
        </span>
      </pre>
    </div>
  );
}

function lineTone(ln: string) {
  if (/(✗|\bFAIL|\bERROR\b|\bCRITICAL\b|\bHIGH\b|✖)/.test(ln)) return "bg-white/[0.07] text-white";
  if (/^\s*(…|\.\.\.)\s*\(\d+ lines? omitted\)/.test(ln)) return "italic text-white/40";
  if (/(✓|\bPASS\b|\bOK\b|saved|Saved|wrote|Wrote)/.test(ln)) return "text-white";
  return "text-white/75";
}

function parseDelimited(text: string, sep: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === sep) {
      row.push(cell);
      cell = "";
    } else if (c === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (c !== "\r") cell += c;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim()));
}
