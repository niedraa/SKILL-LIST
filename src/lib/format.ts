/** "№ 007" style catalogue number. */
export function catNo(n: number) {
  return `№ ${String(n).padStart(3, "0")}`;
}

/** Short index codes printed on covers and in the sidebar. */
export const categoryCode: Record<string, string> = {
  seo: "SEO",
  "aeo-geo": "AEO",
  marketing: "MKT",
  "social-media": "SOC",
  "blender-3d": "3D",
  "figma-design": "DES",
  "writing-books": "BKS",
  frontend: "FE",
  "backend-devops": "OPS",
  "data-analytics": "DAT",
  "ai-agents": "AI",
  "video-audio": "A/V",
  "business-finance": "BIZ",
  "legal-compliance": "LAW",
  productivity: "PRD",
  "education-research": "EDU",
  ecommerce: "SHP",
  "game-dev": "GME",
  "career-life": "LIF",
};

/** "FIG. 042" style figure caption. */
export function figNo(n: number) {
  return `Fig. ${String(n).padStart(3, "0")}`;
}
