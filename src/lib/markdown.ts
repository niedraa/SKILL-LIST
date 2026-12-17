import { Marked, type Tokens } from "marked";

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function safeUrl(href: string, images = false) {
  const h = href.trim();
  if (images) return /^https:\/\//i.test(h) ? h : null;
  if (/^(https?:|mailto:)/i.test(h) || h.startsWith("/") || h.startsWith("#")) return h;
  if (!/^[a-z][a-z0-9+.-]*:/i.test(h)) return h; // relative path (e.g. templates/x.md)
  return null;
}

/**
 * Safe markdown → HTML. Raw HTML is escaped and only http(s)/mailto/relative links survive,
 * so user-generated Workshop content cannot inject scripts.
 */
const marked = new Marked({
  gfm: true,
  breaks: false,
  renderer: {
    html({ text }: Tokens.HTML | Tokens.Tag) {
      return escape(text);
    },
    link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, { href, title, tokens }: Tokens.Link) {
      const text = this.parser.parseInline(tokens);
      const url = safeUrl(href);
      if (!url) return text;
      const external = /^https?:/i.test(url);
      return `<a href="${escape(url)}"${title ? ` title="${escape(title)}"` : ""}${external ? ' rel="nofollow noopener noreferrer" target="_blank"' : ""}>${text}</a>`;
    },
    image({ href, title, text }: Tokens.Image) {
      const url = safeUrl(href, true);
      if (!url) return escape(text);
      return `<img src="${escape(url)}" alt="${escape(text)}"${title ? ` title="${escape(title)}"` : ""} loading="lazy" />`;
    },
  },
});

export function renderMarkdown(md: string, opts: { demote?: boolean } = {}): string {
  return marked.parse(opts.demote ? demoteHeadings(md) : md, { async: false }) as string;
}

/** Shifts every ATX heading one level down (h1 → h2…) so embedded documents never add a second <h1>. */
export function demoteHeadings(md: string): string {
  let fence = false;
  return md
    .split("\n")
    .map((line) => {
      if (line.trim().startsWith("```")) fence = !fence;
      return !fence && /^#{1,5}\s/.test(line) ? "#" + line : line;
    })
    .join("\n");
}

/** Extracts h2 headings for a table of contents. */
export function headings(md: string): string[] {
  const out: string[] = [];
  let fence = false;
  for (const line of md.split("\n")) {
    if (line.trim().startsWith("```")) fence = !fence;
    if (!fence) {
      const m = line.match(/^##\s+(.+)$/);
      if (m) out.push(m[1].replace(/[`*_]/g, "").trim());
    }
  }
  return out;
}
