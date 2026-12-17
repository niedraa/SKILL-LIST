import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { officialSkills } from "@/content/skills";
import proofIndex from "@/content/generated/proof-index.json";
import type { ProofDoc, ProofSummary } from "@/lib/proof-types";
import { getAllSummaries } from "@/lib/catalog";

const index = proofIndex as Record<string, ProofSummary>;
const read = (slug: string) => JSON.parse(readFileSync(join(process.cwd(), "public/proof", slug, "proof.json"), "utf8")) as ProofDoc;

describe("verified-run proofs", () => {
  it("every official skill has a proof in the bundled index", () => {
    const missing = officialSkills.filter((s) => !index[s.slug]).map((s) => s.slug);
    expect(missing).toEqual([]);
  });

  it("every proof tells input → run → output with 3–6 exhibits", () => {
    for (const s of officialSkills) {
      const doc = read(s.slug);
      expect(doc.slug, s.slug).toBe(s.slug);
      expect(doc.items.length, s.slug).toBeGreaterThanOrEqual(3);
      expect(doc.items.length, s.slug).toBeLessThanOrEqual(6);
      expect(doc.items.some((i) => i.role === "output"), s.slug).toBe(true);
      if (doc.method !== "claude") expect(doc.items.some((i) => i.kind === "terminal"), `${s.slug} runs scripts`).toBe(true);
    }
  });

  it("every referenced image exists and matches the index thumb", () => {
    for (const [slug, p] of Object.entries(index)) {
      if (p.thumb) expect(existsSync(join(process.cwd(), "public", p.thumb.src)), slug).toBe(true);
      const doc = read(slug);
      for (const it of doc.items) if (it.kind === "image") expect(existsSync(join(process.cwd(), "public", it.src)), `${slug} ${it.src}`).toBe(true);
    }
  });

  it("card summaries carry the proof digest", async () => {
    const summaries = await getAllSummaries();
    const withProof = summaries.filter((s) => s.source === "official" && s.proof);
    expect(withProof.length).toBe(officialSkills.length);
    expect(withProof.every((s) => s.proof!.headline.length > 10)).toBe(true);
  });
});
