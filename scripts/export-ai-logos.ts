/**
 * Writes brand-coloured AI assistant logos to public/ai/<id>.svg from Simple Icons, plus neutral
 * glyphs for assistants Simple Icons does not ship (ChatGPT) and for generic targets.
 *   tsx scripts/export-ai-logos.ts
 * Logos identify compatibility only; Yoda Skills is not affiliated with these companies.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import * as si from "simple-icons";

const out = join(process.cwd(), "public", "ai");
mkdirSync(out, { recursive: true });

const brands: Record<string, string> = {
  claude: "siClaude",
  googlegemini: "siGooglegemini",
  mistralai: "siMistralai",
  perplexity: "siPerplexity",
  deepseek: "siDeepseek",
  githubcopilot: "siGithubcopilot",
  cursor: "siCursor",
  windsurf: "siWindsurf",
  meta: "siMeta",
  qwen: "siQwen",
  ollama: "siOllama",
};
const icons = si as unknown as Record<string, { path: string; hex: string; title: string }>;
for (const [id, key] of Object.entries(brands)) {
  const icon = icons[key];
  if (!icon) throw new Error(`missing ${key}`);
  const fill = /^(000000|191919|0B100F)$/i.test(icon.hex) ? "#111111" : `#${icon.hex}`;
  writeFileSync(join(out, `${id}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>${icon.title}</title><path fill="${fill}" d="${icon.path}"/></svg>\n`);
}
// Neutral glyphs (not company logos).
const glyph = (title: string, fill: string, d: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img"><title>${title}</title><path fill="${fill}" d="${d}"/></svg>\n`;
writeFileSync(join(out, "chatgpt.svg"), glyph("ChatGPT", "#10a37f", "M12 2C6.48 2 2 5.94 2 10.8c0 2.62 1.3 4.97 3.37 6.58L4.5 22l4.62-2.62c.9.2 1.86.32 2.88.32 5.52 0 10-3.94 10-8.9S17.52 2 12 2Zm-4 10.3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm4 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm4 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"));
writeFileSync(join(out, "agents.svg"), glyph("Coding agents", "#4f46e5", "M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm2.3 4.3L8.6 12l-3.3 3.7 1.4 1.3L11.2 12 6.7 7l-1.4 1.3ZM12 16h6v-2h-6v2Z"));
writeFileSync(join(out, "any.svg"), glyph("Any AI", "#ea580c", "M12 2l1.9 5.6L19.5 9l-5.6 1.9L12 16.5l-1.9-5.6L4.5 9l5.6-1.4L12 2Zm7 12l.95 2.55L22.5 17.5l-2.55.95L19 21l-.95-2.55L15.5 17.5l2.55-.95L19 14ZM5 15l.7 1.8 1.8.7-1.8.7L5 20l-.7-1.8-1.8-.7 1.8-.7L5 15Z"));
console.log(`✓ ${Object.keys(brands).length + 3} AI logos → public/ai`);
