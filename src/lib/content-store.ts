import "server-only";
import type { SkillContent } from "./skill-types";
import { isWorkers } from "./runtime";

const SAFE_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/**
 * Loads the paid SKILL.md body + files of an official skill, exported at build time by
 * scripts/export-content.ts into public/_skill-content (never publicly reachable).
 *  - Cloudflare Workers: read through the ASSETS binding (the path is `run_worker_first`, so the
 *    public can't fetch it directly).
 *  - Node (dev, Docker, Vercel): read from disk.
 */
export async function loadOfficialContent(slug: string): Promise<SkillContent> {
  if (!SAFE_SLUG.test(slug)) throw new Error("invalid slug");
  const path = `_skill-content/${slug}.json`;
  if (isWorkers) {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const assets = (env as unknown as { ASSETS: { fetch: (r: Request) => Promise<Response> } }).ASSETS;
    const res = await assets.fetch(new Request(`https://assets.local/${path}`));
    if (!res.ok) throw new Error(`skill content missing for ${slug} (${res.status})`);
    return (await res.json()) as SkillContent;
  }
  const { readFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  return JSON.parse(await readFile(join(process.cwd(), "public", path), "utf8")) as SkillContent;
}
