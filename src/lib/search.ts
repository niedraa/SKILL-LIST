import type { SkillSummary, SkillLevel, CategorySlug } from "./skill-types";

export type SortKey = "relevance" | "popular" | "newest" | "az" | "rating";

export interface SkillStats {
  sales: number;
  downloads: number;
  rating: number;
  reviews: number;
}

export interface Filters {
  q: string;
  categories: CategorySlug[];
  tools: string[];
  levels: SkillLevel[];
  source: "all" | "official" | "community";
  sort: SortKey;
}

export const defaultFilters: Filters = { q: "", categories: [], tools: [], levels: [], source: "all", sort: "relevance" };

export function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .trim();
}

/** Small synonym map so "twitter" finds X skills, "3d" finds Blender, etc. */
const SYNONYMS: Record<string, string[]> = {
  twitter: ["x"],
  x: ["twitter"],
  "3d": ["blender", "modeling", "render"],
  ai: ["llm", "agents", "claude", "gpt"],
  llm: ["ai", "prompt"],
  geo: ["aeo", "ai search", "generative engine"],
  aeo: ["geo", "answer engine", "ai search"],
  book: ["books", "novel", "kdp", "writing"],
  ebook: ["kdp", "book"],
  ux: ["ui", "design", "figma"],
  ui: ["ux", "design", "frontend"],
  excel: ["spreadsheet", "sheets"],
  sheets: ["spreadsheet", "excel"],
  shop: ["ecommerce", "shopify"],
  video: ["youtube", "editing"],
  yt: ["youtube"],
  ads: ["advertising", "ppc", "meta", "google ads"],
  db: ["database", "postgres", "sql"],
  k8s: ["kubernetes"],
  js: ["javascript", "typescript", "react"],
  game: ["unity", "godot", "gamedev"],
};

function levenshteinWithin1(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0,
    j = 0,
    edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

/** Field-weighted relevance score. 0 = no match. */
export function scoreSkill(skill: SkillSummary, query: string): number {
  const q = normalize(query);
  if (!q) return 1;
  const tokens = q.split(/\s+/).filter(Boolean);
  const title = normalize(skill.title);
  const fields: [string, number][] = [
    [title, 10],
    [normalize(skill.tags.join(" ")), 6],
    [normalize(skill.tools.join(" ")), 6],
    [normalize(skill.category.replace(/-/g, " ")), 4],
    [normalize(skill.tagline), 3],
    [normalize(skill.slug.replace(/-/g, " ")), 2],
  ];
  let total = 0;
  for (const token of tokens) {
    const variants = [token, ...(SYNONYMS[token] ?? [])];
    let best = 0;
    for (const [text, weight] of fields) {
      const words = text.split(/\s+/);
      for (const v of variants) {
        const isSyn = v !== token;
        const factor = isSyn ? 0.6 : 1;
        if (words.includes(v)) best = Math.max(best, weight * 1.5 * factor);
        else if (words.some((w) => w.startsWith(v))) best = Math.max(best, weight * 1.2 * factor);
        else if (v.length > 3 && text.includes(v)) best = Math.max(best, weight * factor);
        else if (v.length > 4 && words.some((w) => levenshteinWithin1(w, v))) best = Math.max(best, weight * 0.7 * factor);
      }
    }
    if (best === 0) return 0; // every token must match somewhere
    total += best;
  }
  if (title.startsWith(q)) total += 8;
  else if (title.includes(q)) total += 4;
  return total;
}

export function popularity(stats?: SkillStats) {
  if (!stats) return 0;
  return stats.sales * 3 + stats.downloads + stats.reviews * 2 + stats.rating;
}

export function filterSkills(skills: SkillSummary[], f: Filters, stats: Record<string, SkillStats> = {}) {
  const scored: { s: SkillSummary; score: number }[] = [];
  for (const s of skills) {
    if (f.categories.length && !f.categories.includes(s.category)) continue;
    if (f.levels.length && !f.levels.includes(s.level)) continue;
    if (f.tools.length && !f.tools.some((t) => s.tools.includes(t))) continue;
    if (f.source !== "all" && s.source !== f.source) continue;
    const score = scoreSkill(s, f.q);
    if (score === 0) continue;
    scored.push({ s, score });
  }
  const sort = f.sort === "relevance" && !f.q.trim() ? "featured" : f.sort;
  scored.sort((a, b) => {
    switch (sort) {
      case "relevance":
        return b.score - a.score;
      case "popular":
        return popularity(stats[b.s.slug]) - popularity(stats[a.s.slug]) || Number(b.s.featured) - Number(a.s.featured);
      case "rating":
        return (stats[b.s.slug]?.rating ?? 0) - (stats[a.s.slug]?.rating ?? 0) || (stats[b.s.slug]?.reviews ?? 0) - (stats[a.s.slug]?.reviews ?? 0);
      case "newest":
        return b.s.publishedAt.localeCompare(a.s.publishedAt);
      case "az":
        return a.s.title.localeCompare(b.s.title);
      default:
        // Recommended: trending (broad-appeal) skills first, then editor picks, then newest.
        return Number(!!b.s.trending) - Number(!!a.s.trending) || Number(b.s.featured) - Number(a.s.featured) || b.s.publishedAt.localeCompare(a.s.publishedAt);
    }
  });
  return scored.map((x) => x.s);
}

const LIST_KEYS = ["categories", "tools", "levels"] as const;

export function filtersToParams(f: Filters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  for (const k of LIST_KEYS) if (f[k].length) p.set(k === "categories" ? "category" : k === "tools" ? "tool" : "level", f[k].join(","));
  if (f.source !== "all") p.set("source", f.source);
  if (f.sort !== "relevance") p.set("sort", f.sort);
  return p;
}

export function paramsToFilters(p: URLSearchParams | Record<string, string | string[] | undefined>): Filters {
  const get = (k: string) => {
    if (p instanceof URLSearchParams) return p.get(k) ?? "";
    const v = p[k];
    return (Array.isArray(v) ? v[0] : v) ?? "";
  };
  const list = (k: string) => get(k).split(",").map((s) => s.trim()).filter(Boolean);
  const sort = get("sort") as SortKey;
  const source = get("source");
  return {
    q: get("q").slice(0, 100),
    categories: list("category") as CategorySlug[],
    tools: list("tool"),
    levels: list("level").filter((l): l is SkillLevel => ["beginner", "intermediate", "advanced"].includes(l)),
    source: source === "official" || source === "community" ? source : "all",
    sort: ["relevance", "popular", "newest", "az", "rating"].includes(sort) ? sort : "relevance",
  };
}
