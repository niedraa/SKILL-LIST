/**
 * Exports monochrome brand logos (Simple Icons, CC0 data — trademarks belong to their owners and are
 * used only to indicate which tool a skill works with) for the tools referenced by the catalogue:
 *  - public/tools/<slug>.svg
 *  - src/content/generated/tool-icons.json  ({ "Tool name": "slug" })
 * Claude/Anthropic marks are deliberately excluded (Yoda Skills is not affiliated with Anthropic).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import * as si from "simple-icons";
import { officialSkills } from "../src/content/skills";

type Icon = { title: string; slug: string; path: string };
const icons = Object.values(si as unknown as Record<string, Icon>).filter((i) => i && typeof i === "object" && "path" in i);
const bySlug = new Map(icons.map((i) => [i.slug, i]));
const byTitle = new Map(icons.map((i) => [i.title.toLowerCase(), i]));

/** Tool names used in skills that don't match a Simple Icons title exactly. */
const ALIASES: Record<string, string> = {
  bpy: "blender", cycles: "blender", eevee: "blender", "geometry nodes": "blender", rigify: "blender", bmesh: "blender",
  figjam: "figma", "figma plugin api": "figma", "figma dev mode": "figma", "figma variables": "figma", "code connect": "figma",
  godot: "godotengine", "godot 4": "godotengine", "x (twitter)": "x", "x analytics": "x", twitter: "x",
  "google analytics 4": "googleanalytics", ga4: "googleanalytics", "google ads": "googleads", "looker studio": "looker",
  bigquery: "googlebigquery", "google business profile": "google", "google search": "google", "google ai overviews": "google",
  "google rich results test": "google", "google merchant center": "google", "google knowledge graph search api": "google",
  gemini: "googlegemini", "youtube studio": "youtube", "youtube shorts": "youtube", "instagram reels": "instagram",
  "meta business suite": "meta", "meta ads manager": "meta", "react three fiber": "threedotjs", drei: "threedotjs",
  "three.js": "threedotjs", "react testing library": "testinglibrary", "chrome devtools": "googlechrome", "web-vitals": "googlechrome",
  "lighthouse ci": "lighthouse", openapi: "openapiinitiative", "github actions": "githubactions", kubectl: "kubernetes", kustomize: "kubernetes",
  "docker scout": "docker", buildkit: "docker", "pg_stat_statements": "postgresql", explain: "postgresql", "davinci resolve": "davinciresolve",
  fairlight: "davinciresolve", "unity c#": "unity", "c#": "dotnet", "tanstack query": "reactquery", "next.js app router": "nextdotjs",
};
const BLOCKED = new Set(["claude", "anthropic", "claudecode"]);

const toolNames = [...new Set(officialSkills.flatMap((s) => s.tools))];
const map: Record<string, string> = {};
for (const name of toolNames) {
  const key = name.toLowerCase();
  const icon = byTitle.get(key) ?? bySlug.get(ALIASES[key] ?? "") ?? bySlug.get(key.replace(/[^a-z0-9]/g, ""));
  if (icon && !BLOCKED.has(icon.slug)) map[name] = icon.slug;
}

const dir = join(process.cwd(), "public/tools");
mkdirSync(dir, { recursive: true });
for (const slug of new Set(Object.values(map))) {
  const icon = bySlug.get(slug)!;
  writeFileSync(join(dir, `${slug}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>${icon.title}</title><path d="${icon.path}"/></svg>\n`);
}
writeFileSync(join(process.cwd(), "src/content/generated/tool-icons.json"), JSON.stringify(map, Object.keys(map).sort(), 0) + "\n");
const withLogo = officialSkills.filter((s) => s.tools.some((t) => map[t])).length;
console.log(`✓ ${Object.keys(map).length}/${toolNames.length} tools mapped to ${new Set(Object.values(map)).size} logos · ${withLogo}/${officialSkills.length} skills have a logo`);
