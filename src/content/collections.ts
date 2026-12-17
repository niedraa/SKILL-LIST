import type { CategorySlug, SkillDefinition } from "./types";

export interface Collection {
  slug: string;
  title: string;
  description: string;
  colors: [string, string];
  categories: CategorySlug[];
  /** Optional tag/tool keywords that boost matching skills */
  keywords?: string[];
  size: number;
}

export const collections: Collection[] = [
  { slug: "ai-search-domination", title: "AI Search Domination", description: "Rank on Google and get cited by ChatGPT, Perplexity and Gemini. The complete SEO + AEO/GEO stack.", colors: ["#22d3ee", "#a78bfa"], categories: ["seo", "aeo-geo"], size: 8 },
  { slug: "indie-hacker-launch-kit", title: "Indie Hacker Launch Kit", description: "Positioning, landing page, pricing, launch plan and metrics — everything to ship and sell a product this month.", colors: ["#f97316", "#ec4899"], categories: ["marketing", "business-finance", "seo"], keywords: ["launch", "landing", "pricing", "saas", "positioning"], size: 8 },
  { slug: "3d-artist-toolkit", title: "3D Artist Toolkit", description: "Procedural modeling, materials, lighting, renders and game-ready exports, automated with Blender Python.", colors: ["#fb923c", "#f43f5e"], categories: ["blender-3d", "game-dev"], keywords: ["blender", "3d", "render", "shader"], size: 8 },
  { slug: "content-machine", title: "Content Machine", description: "Turn one idea into threads, carousels, shorts, newsletters and videos — on every network, every week.", colors: ["#38bdf8", "#f472b6"], categories: ["social-media", "video-audio", "marketing"], keywords: ["repurpose", "content", "calendar", "newsletter", "youtube"], size: 8 },
  { slug: "authors-studio", title: "Author’s Studio", description: "Outline, draft, edit and publish your book — from story structure to KDP metadata and launch.", colors: ["#fbbf24", "#f97316"], categories: ["writing-books"], size: 8 },
  { slug: "full-stack-shipper", title: "Full-Stack Shipper", description: "Modern frontend, robust APIs, CI/CD, security and observability — production-grade engineering playbooks.", colors: ["#34d399", "#6366f1"], categories: ["frontend", "backend-devops"], size: 8 },
  { slug: "design-system-pro", title: "Design System Pro", description: "Tokens, components, accessibility and handoff — the Figma-to-code pipeline done right.", colors: ["#f472b6", "#a855f7"], categories: ["figma-design", "frontend"], keywords: ["design", "tokens", "accessibility", "figma", "tailwind"], size: 7 },
  { slug: "agent-builder", title: "Agent Builder", description: "Prompting, RAG, evals, MCP servers and multi-agent architectures to build reliable AI products.", colors: ["#c084fc", "#6366f1"], categories: ["ai-agents", "data-analytics"], keywords: ["agent", "rag", "eval", "mcp", "prompt"], size: 8 },
  { slug: "ecommerce-growth", title: "E-commerce Growth Engine", description: "Product pages, CRO, email flows, marketplaces and analytics to grow revenue per visitor.", colors: ["#e879f9", "#22c55e"], categories: ["ecommerce", "data-analytics", "marketing"], keywords: ["shopify", "conversion", "cro", "email", "amazon"], size: 8 },
  { slug: "founder-back-office", title: "Founder Back Office", description: "Financial models, legal checklists, GDPR and productivity systems so you can focus on building.", colors: ["#4ade80", "#94a3b8"], categories: ["business-finance", "legal-compliance", "productivity"], size: 8 },
  { slug: "game-studio-in-a-box", title: "Game Studio in a Box", description: "Design docs, Unity & Godot gameplay code, level design, balancing and your Steam page.", colors: ["#a3e635", "#22d3ee"], categories: ["game-dev", "blender-3d"], keywords: ["unity", "godot", "game", "level", "steam"], size: 8 },
  { slug: "teacher-and-researcher", title: "Teacher & Researcher", description: "Course design, literature reviews, flashcards and academic writing for educators and students.", colors: ["#38bdf8", "#0ea5e9"], categories: ["education-research", "productivity"], size: 7 },
];

/** Resolves the skills in a collection: keyword matches first, featured next, then newest. */
export function resolveCollection<T extends Pick<SkillDefinition, "slug" | "category" | "tags" | "tools" | "featured" | "publishedAt">>(c: Collection, skills: T[]): T[] {
  const kw = (c.keywords ?? []).map((k) => k.toLowerCase());
  const score = (s: T) => {
    const hay = [...s.tags, ...s.tools].join(" ").toLowerCase();
    return kw.filter((k) => hay.includes(k)).length * 3 + (s.featured ? 2 : 0) + c.categories.length - c.categories.indexOf(s.category);
  };
  const pool = skills.filter((s) => c.categories.includes(s.category));
  // Round-robin across categories to keep collections diverse.
  const ranked = [...pool].sort((a, b) => score(b) - score(a) || b.publishedAt.localeCompare(a.publishedAt));
  const byCat = new Map<string, T[]>();
  for (const s of ranked) byCat.set(s.category, [...(byCat.get(s.category) ?? []), s]);
  const out: T[] = [];
  while (out.length < c.size && [...byCat.values()].some((l) => l.length)) {
    for (const cat of c.categories) {
      const next = byCat.get(cat)?.shift();
      if (next && out.length < c.size) out.push(next);
    }
  }
  return out;
}
