import type { ProofDoc, ProofItem } from "@/lib/proof-types";
import { renderMarkdown } from "@/lib/markdown";
import { formatDate } from "@/lib/utils";
import { ExhibitTabs } from "./exhibit-tabs";
import { ZoomImage } from "./zoom-image";
import { T } from "@/i18n/locale";


export const exhibitLetter = (i: number) => String.fromCharCode(65 + i);

/** i18n key of the exhibit kind, or the file name for file exhibits. */
export function kindLabel(it: ProofItem) {
  if (it.kind === "file") return it.filename.split("/").pop() ?? "File";
  return `proof.kind.${it.kind}`;
}

/** Full proof block for a skill page: claim, measured stats, then the exhibits (input → run → output). */
export function ProofSection({ proof, title }: { proof: ProofDoc; title: string }) {
  const cover = proof.cover ?? Math.max(0, proof.items.findIndex((i) => i.kind === "image"));
  return (
    <section id="proof" className="reveal card-soft scroll-mt-20 overflow-hidden" aria-labelledby="proof-title" data-testid="proof">
      {/* Masthead */}
      <div className="border-b border-border p-6 md:p-7">
        <div>
          <div className="meta flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-700 ring-1 ring-emerald-100">
              <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <T k="proof.verifiedRun" />
            </span>
            <span>{formatDate(proof.verifiedAt)}</span>
            <span>
              <T k={`proof.method.${proof.method}`} />
            </span>
          </div>
          <h2 id="proof-title" className="mt-3 max-w-2xl text-[clamp(1.2rem,1.9vw,1.6rem)] font-semibold leading-[1.15] tracking-[-0.025em]">
            {proof.headline}
          </h2>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted">{proof.summary}</p>
        </div>
      </div>

      <ExhibitTabs
        initial={cover}
        tabs={proof.items.map((it, i) => ({ id: `ex-${i}`, letter: exhibitLetter(i), role: `proof.role.${it.role}`, title: it.title, kind: kindLabel(it) }))}
      >
        {proof.items.map((it, i) => (
          <Exhibit key={i} item={it} letter={exhibitLetter(i)} skillTitle={title} />
        ))}
      </ExhibitTabs>

      <dl className="grid gap-px border-t border-border bg-border text-[12.5px] md:grid-cols-3">
        {(
          [
            ["proof.sampleInput", proof.input],
            ["proof.environment", proof.environment],
            ["proof.limits", proof.limitations ?? null],
          ] as const
        ).map(([k, v]) => (
          <div key={k} className="bg-bg-elev p-5 md:p-6">
            <dt className="eyebrow !text-[11px]">
              <T k={k} />
            </dt>
            <dd className="mt-2 leading-relaxed text-fg-soft">{v ?? <T k="proof.noLimits" />}</dd>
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
        <span className="text-[12px] font-medium text-muted">
          <T k="proof.exhibit" vars={{ letter }} />
        </span>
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
            <div key={i} className={`overflow-hidden rounded-2xl border bg-bg ${i ? "border-emerald-200 shadow-sm" : "border-border"}`}>
              <div className={`flex items-center justify-between border-b px-4 py-2 text-[12px] font-medium ${i ? "border-emerald-100 bg-emerald-50 text-emerald-800" : "border-border bg-bg-sunken text-muted"}`}>
                <span>{side.label}</span>
                <span>
                  <T k={i ? "proof.after" : "proof.before"} />
                </span>
              </div>
              <Content lang={it.lang} content={side.content} />
            </div>
          ))}
        </div>
      );
    case "file":
      return (
        <div className="overflow-hidden rounded-2xl border border-border bg-bg">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-bg-sunken px-4 py-2 text-[11.5px] text-muted">
            <span className="flex min-w-0 items-center gap-2">
              <span className={`shrink-0 rounded-full px-2 py-px text-[11px] font-medium ${it.role === "input" ? "bg-bg-elev ring-1 ring-border" : "bg-fg text-bg"}`}>
                <T k={`proof.role.${it.role}`} />
              </span>
              <span className="truncate font-mono text-fg">{it.filename}</span>
            </span>
            <span className="shrink-0 uppercase">
              {it.lang}
              {it.elided && (
                <>
                  {" · "}
                  <T k="proof.excerpt" />
                </>
              )}
            </span>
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
                  <th key={i} className="whitespace-nowrap border-b border-border px-3 py-2 text-left font-medium">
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
    <div className="terminal overflow-hidden rounded-2xl bg-[#111113] text-[#e8e6dd] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.45)] ring-1 ring-black/10">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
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
          {durationMs ? <T k="proof.took" vars={{ time: durationMs >= 1000 ? `${(durationMs / 1000).toFixed(1)} s` : `${durationMs} ms` }} /> : ""} <span className="caret" />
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
