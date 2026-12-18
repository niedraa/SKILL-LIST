import { getAllSkills } from "@/lib/catalog";
import { categories } from "@/content/categories";
import { PLANS, PRICE_LABEL, site } from "@/lib/config";

/** llms.txt — a concise, LLM-friendly map of the site (AEO / GEO). */
export async function GET() {
  const skills = await getAllSkills();
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} sells Claude Agent Skills (SKILL.md packages with scripts and templates). Every skill costs ${PRICE_LABEL} one-time (local prices: $2.99, £2.49, ¥450…), or ${PLANS.monthly.label}/month (${PLANS.yearly.label}/year) for All-access to every skill, every AI export format and the paid MCP server. The site is available in 17 languages. Skills work in Claude Code, Claude.ai/Desktop and the Claude API. Creators can build and sell skills in the Workshop.`,
    "",
    "## Key pages",
    `- [Catalog](${site.url}/): search and filter all skills`,
    `- [Install guide](${site.url}/docs): how to install skills everywhere Claude runs`,
    `- [Workshop](${site.url}/workshop): build and sell your own skills`,
    `- [FAQ](${site.url}/faq)`,
    `- [Catalog JSON](${site.url}/api/skills): machine-readable list of every skill`,
    "",
    ...categories.flatMap((c) => {
      const list = skills.filter((s) => s.category === c.slug);
      return [`## ${c.name}`, "", c.description, "", ...list.map((s) => `- [${s.title}](${site.url}/skills/${s.slug}): ${s.tagline}`), ""];
    }),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, s-maxage=3600" } });
}
