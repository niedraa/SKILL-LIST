import type { Category } from "./types";

export const categories: Category[] = [
  { slug: "seo", name: "SEO", short: "Rank higher on Google", description: "Technical audits, keyword research, content briefs, schema markup and internal linking — skills that turn Claude into a senior SEO consultant.", icon: "Search", colors: ["#22d3ee", "#3b82f6"] },
  { slug: "aeo-geo", name: "AEO & GEO", short: "Get cited by AI answers", description: "Answer Engine & Generative Engine Optimization: be the source ChatGPT, Perplexity, Gemini and Claude quote.", icon: "Sparkles", colors: ["#a78bfa", "#ec4899"] },
  { slug: "marketing", name: "Marketing & Copy", short: "Copy that converts", description: "Landing pages, email sequences, ads, positioning and launch playbooks written with proven frameworks.", icon: "Megaphone", colors: ["#f97316", "#facc15"] },
  { slug: "social-media", name: "Social Media", short: "X, LinkedIn, TikTok & more", description: "Threads, carousels, short-form scripts, content calendars and growth systems for every network.", icon: "AtSign", colors: ["#38bdf8", "#818cf8"] },
  { slug: "blender-3d", name: "Blender & 3D", short: "Model, shade, render", description: "Python-powered Blender automation: procedural modeling, materials, rigging, lighting and export pipelines.", icon: "Box", colors: ["#fb923c", "#f43f5e"] },
  { slug: "figma-design", name: "Figma & Design", short: "Pixel-perfect systems", description: "Design systems, tokens, UX audits, wireframes and Figma plugin automation.", icon: "PenTool", colors: ["#f472b6", "#a855f7"] },
  { slug: "writing-books", name: "Writing & Books", short: "From idea to published", description: "Novels, non-fiction, KDP publishing, editing, ghostwriting and storytelling frameworks.", icon: "BookOpen", colors: ["#fbbf24", "#f97316"] },
  { slug: "frontend", name: "Frontend Dev", short: "Ship modern UIs", description: "React, Next.js, Tailwind, accessibility, performance and animation skills for production frontends.", icon: "Code2", colors: ["#34d399", "#06b6d4"] },
  { slug: "backend-devops", name: "Backend & DevOps", short: "APIs, infra, CI/CD", description: "API design, databases, Docker, Kubernetes, observability, security reviews and cloud cost control.", icon: "Server", colors: ["#60a5fa", "#6366f1"] },
  { slug: "data-analytics", name: "Data & Analytics", short: "Insights, not noise", description: "SQL, dashboards, cohort analysis, forecasting, A/B testing and data cleaning workflows.", icon: "BarChart3", colors: ["#2dd4bf", "#22c55e"] },
  { slug: "ai-agents", name: "AI & Agents", short: "Build with LLMs", description: "Prompt engineering, RAG, evals, MCP servers and multi-agent architectures.", icon: "Bot", colors: ["#c084fc", "#6366f1"] },
  { slug: "video-audio", name: "Video & Audio", short: "Create & edit media", description: "YouTube scripting, editing workflows for DaVinci & Premiere, podcasts, subtitles and sound design.", icon: "Clapperboard", colors: ["#f87171", "#fb7185"] },
  { slug: "business-finance", name: "Business & Finance", short: "Plan, pitch, profit", description: "Pitch decks, financial models, pricing strategy, market sizing and investor updates.", icon: "TrendingUp", colors: ["#4ade80", "#14b8a6"] },
  { slug: "legal-compliance", name: "Legal & Compliance", short: "Draft & review safely", description: "Contract review checklists, GDPR, privacy policies and terms drafting — with lawyer-review guardrails.", icon: "Scale", colors: ["#94a3b8", "#64748b"] },
  { slug: "productivity", name: "Productivity & Office", short: "Excel, Notion, docs", description: "Spreadsheets, Notion systems, meeting notes, SOPs and personal knowledge management.", icon: "Zap", colors: ["#facc15", "#84cc16"] },
  { slug: "education-research", name: "Education & Research", short: "Learn & teach faster", description: "Course design, literature reviews, study plans, quizzes and academic writing.", icon: "GraduationCap", colors: ["#38bdf8", "#0ea5e9"] },
  { slug: "ecommerce", name: "E-commerce", short: "Sell more online", description: "Shopify, product pages, Amazon listings, CRO audits and retention flows.", icon: "ShoppingBag", colors: ["#e879f9", "#f43f5e"] },
  { slug: "career-life", name: "Career & Life", short: "Jobs, money, everyday life", description: "Land the job, manage your money and plan your life: ATS-proof CVs, interview prep, LinkedIn, budgets, trips and weekly meal plans.", icon: "Briefcase", colors: ["#0ea5e9", "#22c55e"] },
  { slug: "game-dev", name: "Game Dev", short: "Unity, Godot, Unreal", description: "Game design docs, gameplay programming, level design, shaders and balancing.", icon: "Gamepad2", colors: ["#a3e635", "#22d3ee"] },
];

export const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c])) as Record<
  Category["slug"],
  Category
>;
