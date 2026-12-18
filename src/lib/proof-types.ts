/**
 * "Proof" = a real, reproducible run of a skill on sample input, stored in public/proof/<slug>/proof.json.
 * Everything shown is captured from an actual run (bundled script output, files the run produced,
 * renders/screenshots), or — for instruction-only skills — the deliverable Claude produced while following
 * the SKILL.md on the stated input. Nothing is mocked up by hand.
 */
export type ProofRole = "input" | "run" | "output";

export type ProofItem =
  | { kind: "terminal"; role: "run"; title: string; caption?: string; command: string; output: string; durationMs?: number }
  | { kind: "file"; role: "input" | "output"; title: string; caption?: string; filename: string; lang: string; content: string; elided?: boolean }
  | { kind: "image"; role: "input" | "output"; title: string; caption?: string; src: string; width: number; height: number; alt: string }
  | { kind: "compare"; role: "output"; title: string; caption?: string; lang: string; before: { label: string; content: string }; after: { label: string; content: string } };

export interface ProofDoc {
  slug: string;
  /** YYYY-MM-DD of the run. */
  verifiedAt: string;
  /** One claim the exhibits prove, past tense, concrete, ≤ 90 chars. */
  headline: string;
  /** 1–2 sentences: what was run and what came out. ≤ 280 chars. */
  summary: string;
  /** script = bundled scripts ran; claude = Claude followed the SKILL.md; script+claude = both. */
  method: "script" | "claude" | "script+claude";
  /** e.g. "Python 3.13 · pandas 3.0 · headless Blender 5.3 (bpy)". */
  environment: string;
  /** The sample input, ≤ 200 chars. Must say it is synthetic/demo when it is. */
  input: string;
  /** Numbers measured in this run (0–4). */
  stats: { label: string; value: string }[];
  items: ProofItem[];
  /** Index into items of the exhibit to feature first (defaults to the first image, else the last output). */
  cover?: number;
  limitations?: string;
}

/** Compact per-skill entry bundled for cards & the home page (src/content/generated/proof-index.json). */
export interface ProofSummary {
  headline: string;
  method: ProofDoc["method"];
  verifiedAt: string;
  exhibits: number;
  stat?: { label: string; value: string };
  /** Filename of the main deliverable shown in the proof (e.g. "audit-report.md"). */
  output?: string;
  /** A few real lines of the main text deliverable (or run log), for text-based covers. */
  excerpt?: { kind: "file" | "terminal"; label: string; lines: string[] };
  /** Lightweight 720×450 card preview generated from the cover image (public/proof-cards/<slug>.webp). */
  card?: string;
  /** 5 s muted preview loop rendered from the same proof (public/covers/<slug>.mp4). */
  video?: string;
  /** Cover image exhibit (proof.cover if it is an image, else the first image), if any. */
  thumb?: { src: string; width: number; height: number; alt: string };
}
