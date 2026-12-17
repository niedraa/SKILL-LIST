import "server-only";
import type { ProofDoc, ProofSummary } from "./proof-types";
import { isWorkers } from "./runtime";
import proofIndex from "@/content/generated/proof-index.json";

const SAFE_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const index = proofIndex as Record<string, ProofSummary>;

export function getProofSummary(slug: string): ProofSummary | undefined {
  return index[slug];
}

export function getProofIndex(): Record<string, ProofSummary> {
  return index;
}

/**
 * Full proof (exhibits) of an official skill, from public/proof/<slug>/proof.json.
 * Skill pages are prerendered, so on Node this runs at build time; on Workers it reads through ASSETS.
 */
export async function loadProof(slug: string): Promise<ProofDoc | null> {
  if (!SAFE_SLUG.test(slug) || !index[slug]) return null;
  const path = `proof/${slug}/proof.json`;
  try {
    if (isWorkers) {
      const { getCloudflareContext } = await import("@opennextjs/cloudflare");
      const { env } = await getCloudflareContext({ async: true });
      const assets = (env as unknown as { ASSETS: { fetch: (r: Request) => Promise<Response> } }).ASSETS;
      const res = await assets.fetch(new Request(`https://assets.local/${path}`));
      return res.ok ? ((await res.json()) as ProofDoc) : null;
    }
    const { readFile } = await import("node:fs/promises");
    const { join } = await import("node:path");
    return JSON.parse(await readFile(join(process.cwd(), "public", path), "utf8")) as ProofDoc;
  } catch {
    return null;
  }
}
