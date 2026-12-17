import type { CategorySlug } from "@/content/types";
import toolIcons from "@/content/generated/tool-icons.json";
import { cn } from "@/lib/utils";
import type { ProofSummary } from "@/lib/proof-types";
import { H, W, hash, motifFor, motifs, rng, type R } from "./skill-cover";

/**
 * Illustrated plate: a scene showing what the skill produces (a SERP, a 3D viewport, a timeline…)
 * drawn over the craft's generative motif, with the main tool's logo in a badge.
 * Everything is seeded by the slug, so each of the 180 plates is unique and stable.
 */

const icons = toolIcons as Record<string, string>;

/** Logos that best represent each craft, in order of preference. */
const PREFERRED: Partial<Record<CategorySlug, string[]>> = {
  seo: ["googlesearchconsole", "semrush", "googleanalytics", "google", "lighthouse"],
  "aeo-geo": ["perplexity", "googlegemini", "google", "wikidata"],
  marketing: ["webflow", "hubspot", "googleads", "meta", "mailchimp", "producthunt"],
  "social-media": ["x", "linkedin", "tiktok", "instagram", "youtube", "buffer"],
  "blender-3d": ["blender"],
  "figma-design": ["figma"],
  "writing-books": ["scrivener", "googledocs", "grammarly"],
  frontend: ["nextdotjs", "react", "tailwindcss", "threedotjs", "typescript"],
  "backend-devops": ["docker", "kubernetes", "postgresql", "githubactions", "opentelemetry", "redis", "nginx"],
  "data-analytics": ["pandas", "googlebigquery", "postgresql", "googleanalytics", "jupyter", "python"],
  "ai-agents": ["python", "typescript", "nodedotjs"],
  "video-audio": ["davinciresolve", "ffmpeg", "youtube", "obsstudio"],
  "business-finance": ["stripe", "googlesheets", "googleslides", "notion"],
  "legal-compliance": ["googledocs"],
  productivity: ["notion", "googlesheets", "obsidian", "gmail", "googlecalendar", "todoist"],
  "education-research": ["anki", "zotero", "overleaf", "moodle", "googledocs"],
  ecommerce: ["shopify", "stripe", "googleanalytics"],
  "game-dev": ["unity", "godotengine", "unrealengine", "steam", "blender"],
  "career-life": ["linkedin", "googlesheets", "googledocs", "notion", "googlemaps"],
};
const isAnthropic = (t: string) => /claude|anthropic/i.test(t);

export function primaryTool(tools: string[], category?: CategorySlug, title?: string): { name: string; icon?: string } {
  const candidates = tools.filter((t) => !isAnthropic(t));
  // A tool named in the skill's own title wins ("GitHub Actions CI/CD Architect" → GitHub Actions).
  const named = title && candidates.find((t) => icons[t] && title.toLowerCase().includes(t.toLowerCase()));
  if (named) return { name: named, icon: icons[named] };
  for (const slug of (category && PREFERRED[category]) || []) {
    const hit = candidates.find((t) => icons[t] === slug);
    if (hit) return { name: hit, icon: slug };
  }
  const hit = candidates.find((t) => icons[t]);
  return hit ? { name: hit, icon: icons[hit] } : { name: candidates[0] ?? "" };
}

/** Monochrome brand logo rendered through a CSS mask, so it follows the theme's ink colour. */
export function ToolLogo({ icon, name, className }: { icon?: string; name: string; className?: string }) {
  if (!icon)
    return (
      <span className={cn("grid place-items-center font-display text-[0.8em] leading-none", className)} aria-label={name}>
        {name
          .split(/[\s.-]+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0]?.toUpperCase())
          .join("")}
      </span>
    );
  return (
    <span
      role="img"
      aria-label={`${name} logo`}
      className={cn("inline-block bg-current", className)}
      style={{ maskImage: `url(/tools/${icon}.svg)`, WebkitMaskImage: `url(/tools/${icon}.svg)`, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}
    />
  );
}

/* ───────────── drawing helpers ───────────── */

const r1 = (n: number) => Math.round(n * 10) / 10;
const INK = "currentColor";
const PAPER = "var(--cover-bg)";
/** Shared print textures, defined once in <ArtDefs /> (root layout). */
const HATCH = "url(#sl-hatch)";
const DOTS = "url(#sl-dots)";

function Lines({ x, y, w, n, s, gap = 7, h = 2.6, last = 0.55, o = 0.85 }: { x: number; y: number; w: number; n: number; s: number; gap?: number; h?: number; last?: number; o?: number }) {
  const r = rng(Math.floor(s * 4294967296) || 1);
  return (
    <g fill={INK} opacity={o}>
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={x} y={r1(y + i * gap)} width={r1(w * (i === n - 1 ? last : 0.78 + r() * 0.22))} height={h} rx={h / 2} />
      ))}
    </g>
  );
}

function Win({ x, y, w, h, bar = 14, children }: { x: number; y: number; w: number; h: number; bar?: number; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x + 7} y={y + 7} width={w} height={h} fill={HATCH} />
      <rect x={x} y={y} width={w} height={h} fill={PAPER} stroke={INK} strokeWidth={1.4} />
      <line x1={x} y1={y + bar} x2={x + w} y2={y + bar} stroke={INK} strokeWidth={1} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 8 + i * 7} cy={y + bar / 2} r={2.1} fill={i === 0 ? INK : "none"} stroke={INK} strokeWidth={0.8} />
      ))}
      {children}
    </g>
  );
}

function Pill({ x, y, w, h = 14, fill = true, label }: { x: number; y: number; w: number; h?: number; fill?: boolean; label?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill ? INK : PAPER} stroke={INK} strokeWidth={1.2} />
      {label && <rect x={x + w * 0.22} y={y + h / 2 - 1.3} width={w * 0.56} height={2.6} rx={1.3} fill={fill ? PAPER : INK} />}
    </g>
  );
}

/* ───────────── scenes: one per craft, showing the deliverable ───────────── */

type Scene = (r: R) => React.ReactNode;

const serp: Scene = (r) => {
  const score = 72 + Math.floor(r() * 25);
  return (
    <g>
      <Win x={44} y={36} w={250} h={226}>
        <rect x={56} y={60} width={150} height={16} rx={8} fill={PAPER} stroke={INK} />
        <circle cx={196} cy={68} r={4} fill="none" stroke={INK} strokeWidth={1.2} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(56 ${92 + i * 54})`}>
            <rect width={i === 0 ? 3 : 0} height={42} fill={INK} x={-6} />
            <rect width={60 + r() * 50} height={2.4} fill={INK} opacity={0.5} />
            <rect y={8} width={120 + r() * 60} height={5} fill={INK} />
            <Lines x={0} y={19} w={200} n={3} s={r()} gap={6} h={2.2} o={0.55} />
          </g>
        ))}
      </Win>
      <g transform="translate(268 150)">
        <circle r={46} fill={PAPER} stroke={INK} strokeWidth={1.4} />
        <circle r={36} fill="none" stroke={INK} strokeWidth={6} opacity={0.15} />
        <circle r={36} fill="none" stroke={INK} strokeWidth={6} strokeDasharray={`${(score / 100) * 226} 226`} transform="rotate(-90)" />
        <text textAnchor="middle" y={8} fontSize={24} fontWeight={700} fill={INK} fontFamily="var(--font-display), sans-serif">
          {score}
        </text>
      </g>
    </g>
  );
};

const aiAnswer: Scene = (r) => (
  <g>
    <rect x={92} y={34} width={210} height={30} rx={15} fill={INK} />
    <rect x={110} y={47} width={150} height={3} rx={1.5} fill={PAPER} />
    <g transform="translate(56 80)">
      <rect x={7} y={7} width={288} height={170} fill={HATCH} />
      <rect width={288} height={170} fill={PAPER} stroke={INK} strokeWidth={1.4} />
      <path d="M14 18 l5 -9 l5 9 l-5 -3z" fill={INK} />
      <Lines x={32} y={12} w={120} n={1} s={r()} h={3} />
      <Lines x={14} y={34} w={260} n={5} s={r()} gap={9} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${14 + i * 84} 92)`}>
          <rect width={76} height={46} fill={i === 0 ? INK : PAPER} stroke={INK} />
          <text x={8} y={16} fontSize={10} fontFamily="monospace" fill={i === 0 ? PAPER : INK}>
            [{i + 1}]
          </text>
          <rect x={8} y={26} width={50} height={2.4} fill={i === 0 ? PAPER : INK} opacity={0.8} />
          <rect x={8} y={33} width={36} height={2.4} fill={i === 0 ? PAPER : INK} opacity={0.6} />
        </g>
      ))}
      <Lines x={14} y={150} w={200} n={1} s={r()} o={0.5} />
    </g>
  </g>
);

const landing: Scene = (r) => (
  <Win x={46} y={30} w={308} h={240}>
    <rect x={62} y={58} width={22} height={6} fill={INK} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={240 + i * 26} y={60} width={18} height={2.4} fill={INK} opacity={0.6} />
    ))}
    <rect x={62} y={88} width={180} height={12} fill={INK} />
    <rect x={62} y={106} width={130} height={12} fill={INK} />
    <Lines x={62} y={130} w={150} n={3} s={r()} gap={7} o={0.55} />
    <Pill x={62} y={160} w={78} h={18} label />
    <Pill x={148} y={160} w={64} h={18} fill={false} label />
    <rect x={232} y={86} width={106} height={92} fill="none" stroke={INK} />
    <path d={`M232 178 L${262 + r() * 20} 130 L300 160 L318 140 L338 178`} fill={INK} opacity={0.85} />
    <circle cx={310} cy={106} r={8} fill="none" stroke={INK} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${62 + i * 96} 200)`}>
        <rect width={84} height={52} fill="none" stroke={INK} />
        <rect x={8} y={9} width={10} height={10} fill={INK} />
        <Lines x={8} y={28} w={66} n={2} s={r()} gap={7} o={0.6} />
      </g>
    ))}
  </Win>
);

const post: Scene = (r) => {
  const likes = Math.floor(1 + r() * 9);
  return (
    <g>
      {[1, 0].map((k) => (
        <g key={k} transform={`translate(${70 + k * 30} ${34 + k * 22})`}>
          <rect x={4} y={4} width={236} height={196} fill={INK} opacity={k ? 0 : 0.12} />
          <rect width={236} height={196} fill={PAPER} stroke={INK} strokeWidth={1.4} opacity={k ? 0.55 : 1} />
          {!k && (
            <g>
              <circle cx={22} cy={22} r={10} fill={INK} />
              <rect x={40} y={14} width={70} height={4} fill={INK} />
              <rect x={40} y={24} width={46} height={3} fill={INK} opacity={0.5} />
              <Lines x={14} y={46} w={200} n={4} s={r()} gap={9} />
              <rect x={14} y={88} width={208} height={66} fill="none" stroke={INK} />
              <path d="M14 154 L70 112 L104 136 L150 100 L222 154" fill={INK} opacity={0.85} />
              <g transform="translate(14 172)" fill={INK} fontFamily="monospace" fontSize={10}>
                <path d="M6 4 a3 3 0 0 1 6 0 a3 3 0 0 1 6 0 q0 5 -6 9 q-6 -4 -6 -9z" transform="translate(-3 -3) scale(0.8)" />
                <text x={16} y={7}>{likes}.{Math.floor(r() * 9)}k</text>
                <path d="M70 0 l8 4 l-8 4z M70 8 l8 4 l-8 4z" transform="scale(0.8) translate(10 -4)" />
                <text x={84} y={7}>{Math.floor(likes * 210 + r() * 90)}</text>
                <rect x={140} y={0} width={14} height={8} fill="none" stroke={INK} />
                <text x={160} y={7}>{Math.floor(r() * 90 + 10)}</text>
              </g>
            </g>
          )}
        </g>
      ))}
    </g>
  );
};

const viewport: Scene = (r) => {
  const s = 30;
  const dx = s * Math.cos(Math.PI / 6);
  const cx = 200;
  const cy = 190;
  const h = 40 + Math.floor(r() * 50);
  const top = `${cx},${cy - h} ${cx + dx},${cy - h - s / 2} ${cx},${cy - h - s} ${cx - dx},${cy - h - s / 2}`;
  const left = `${cx - dx},${cy - h - s / 2} ${cx},${cy - h} ${cx},${cy} ${cx - dx},${cy - s / 2}`;
  const right = `${cx},${cy - h} ${cx + dx},${cy - h - s / 2} ${cx + dx},${cy - s / 2} ${cx},${cy}`;
  return (
    <Win x={40} y={30} w={320} h={240}>
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={40} y1={r1(200 + i * 8)} x2={360} y2={r1(200 + i * 8)} stroke={INK} strokeWidth={0.4} opacity={0.35} />
      ))}
      {Array.from({ length: 11 }, (_, i) => (
        <line key={`v${i}`} x1={r1(200 + (i - 5) * 18)} y1={200} x2={r1(200 + (i - 5) * 60)} y2={270} stroke={INK} strokeWidth={0.4} opacity={0.35} />
      ))}
      <ellipse cx={cx} cy={cy + 4} rx={58} ry={13} fill={DOTS} />
      <polygon points={top} fill={PAPER} stroke={INK} strokeWidth={1.2} />
      <polygon points={left} fill={INK} stroke={INK} strokeWidth={1.2} />
      <polygon points={right} fill={PAPER} stroke={INK} strokeWidth={1.2} />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={`h${i}`} x1={cx + 3} y1={r1(cy - h + 6 + i * ((h - 6) / 6))} x2={cx + dx - 3} y2={r1(cy - h - s / 2 + 6 + i * ((h - 6) / 6))} stroke={INK} strokeWidth={0.7} />
      ))}
      <g transform="translate(316 62)" stroke={INK} strokeWidth={1.4}>
        <line x1={0} y1={0} x2={18} y2={8} />
        <line x1={0} y1={0} x2={-14} y2={10} />
        <line x1={0} y1={0} x2={0} y2={-18} />
        <circle cx={18} cy={8} r={3} fill={INK} />
        <circle cx={-14} cy={10} r={3} fill={PAPER} />
        <circle cx={0} cy={-18} r={3} fill={INK} />
      </g>
      <g stroke={INK} strokeWidth={1.4} fill="none">
        <path d="M70 64 h12 M70 64 v12 M330 240 h-12 M330 240 v-12" />
      </g>
      <rect x={52} y={52} width={56} height={4} fill={INK} opacity={0.5} />
    </Win>
  );
};

const canvas: Scene = (r) => {
  const sx = 120 + r() * 30;
  return (
    <g>
      <rect x={30} y={30} width={340} height={240} fill="none" stroke={INK} strokeWidth={0.6} strokeDasharray="2 4" opacity={0.6} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${52 + i * 104} ${70 + (i % 2) * 16})`}>
          <rect x={0} y={-10} width={36} height={3} fill={INK} opacity={0.5} />
          <rect width={88} height={150} fill={PAPER} stroke={INK} strokeWidth={1.2} />
          <rect x={8} y={10} width={72} height={40} fill={i === 1 ? INK : "none"} stroke={INK} />
          <Lines x={8} y={60} w={70} n={4} s={r()} gap={8} o={0.6} />
          <Pill x={8} y={120} w={48} h={12} label />
        </g>
      ))}
      <g stroke={INK} strokeWidth={1.2}>
        <rect x={sx} y={66} width={104} height={174} fill="none" />
        {[
          [sx, 66],
          [sx + 104, 66],
          [sx, 240],
          [sx + 104, 240],
        ].map(([x, y], i) => (
          <rect key={i} x={x - 3.5} y={y - 3.5} width={7} height={7} fill={PAPER} />
        ))}
      </g>
      <rect x={sx + 30} y={246} width={44} height={13} fill={INK} />
      <text x={sx + 52} y={256} textAnchor="middle" fontSize={8} fontFamily="monospace" fill={PAPER}>
        {Math.round(104 * 3.6)}×{Math.round(174 * 3.6)}
      </text>
      <path d={`M${sx + 90} 180 l0 22 l6 -6 l5 11 l4 -2 l-5 -11 l8 0z`} fill={INK} stroke={PAPER} strokeWidth={1} />
    </g>
  );
};

const book: Scene = (r) => (
  <g>
    <path d="M200 60 Q140 46 60 56 L60 250 Q140 240 200 254 Q260 240 340 250 L340 56 Q260 46 200 60Z" fill={HATCH} transform="translate(7 7)" />
    <path d="M200 60 Q140 46 60 56 L60 250 Q140 240 200 254 Z" fill={PAPER} stroke={INK} strokeWidth={1.4} />
    <path d="M200 60 Q260 46 340 56 L340 250 Q260 240 200 254 Z" fill={PAPER} stroke={INK} strokeWidth={1.4} />
    <line x1={200} y1={60} x2={200} y2={254} stroke={INK} strokeWidth={1.4} />
    <text x={130} y={96} textAnchor="middle" fontSize={11} fontFamily="var(--font-display), sans-serif" fontWeight={800} fill={INK}>
      CHAPTER {1 + Math.floor(r() * 12)}
    </text>
    <rect x={98} y={104} width={64} height={1} fill={INK} />
    <Lines x={80} y={120} w={100} n={11} s={r()} gap={9} h={2.4} o={0.7} />
    <rect x={222} y={84} width={34} height={34} fill={INK} />
    <Lines x={264} y={86} w={56} n={3} s={r()} gap={11} h={2.4} o={0.7} />
    <Lines x={222} y={130} w={100} n={11} s={r()} gap={9} h={2.4} o={0.7} />
  </g>
);

const browser: Scene = (r) => (
  <g>
    <Win x={40} y={30} w={230} h={190}>
      <rect x={52} y={56} width={60} height={150} fill={INK} opacity={0.9} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={60} y={66 + i * 14} width={i === 1 ? 44 : 34} height={3} fill={PAPER} />
      ))}
      <rect x={122} y={56} width={136} height={50} fill="none" stroke={INK} />
      <Lines x={130} y={66} w={110} n={3} s={r()} gap={9} />
      {[0, 1].map((i) => (
        <rect key={i} x={122 + i * 70} y={116} width={64} height={90} fill="none" stroke={INK} />
      ))}
    </Win>
    <g transform="translate(184 128)">
      <rect x={7} y={7} width={176} height={136} fill={HATCH} />
      <rect width={176} height={136} fill={INK} />
      <g fontFamily="monospace" fontSize={9} fill={PAPER}>
        <text x={12} y={22}>{"<Card>"}</text>
        <text x={24} y={40} opacity={0.75}>{"<Title />"}</text>
        <text x={24} y={58} opacity={0.75}>{"<Body variant"}</text>
        <text x={36} y={76} opacity={0.55}>{`="${["lg", "md", "sm"][Math.floor(r() * 3)]}" />`}</text>
        <text x={24} y={94} opacity={0.75}>{"<Button />"}</text>
        <text x={12} y={112}>{"</Card>"}</text>
      </g>
    </g>
  </g>
);

const terminal: Scene = (r) => (
  <g>
    <g transform="translate(40 40)">
      <rect x={7} y={7} width={260} height={180} fill={HATCH} />
      <rect width={260} height={180} fill={INK} />
      <g fontFamily="monospace" fontSize={9} fill={PAPER}>
        {["$ deploy --prod", "✓ build    12.4s", "✓ tests   148 passed", "✓ migrate  3 applied", `▸ p95 ${Math.floor(80 + r() * 90)}ms`, "▸ error rate 0.02%"].map((l, i) => (
          <text key={i} x={14} y={26 + i * 22} opacity={i === 0 ? 1 : 0.8}>
            {l}
          </text>
        ))}
        <rect x={14} y={152} width={7} height={11} />
      </g>
    </g>
    <g transform="translate(250 136)">
      <rect x={7} y={7} width={110} height={130} fill={HATCH} />
      <rect width={110} height={130} fill={PAPER} stroke={INK} strokeWidth={1.4} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(12 ${18 + i * 27})`}>
          <circle cx={5} cy={4} r={5} fill={i === 2 && r() > 0.5 ? "none" : INK} stroke={INK} />
          <rect x={18} y={2} width={60 + r() * 14} height={3.5} fill={INK} />
          <rect x={18} y={11} width={40} height={2.4} fill={INK} opacity={0.5} />
        </g>
      ))}
    </g>
  </g>
);

const dashboard: Scene = (r) => {
  let v = 0.4;
  const pts = Array.from({ length: 14 }, (_, i) => `${r1(66 + i * 19)},${r1(220 - (v = Math.min(0.95, Math.max(0.1, v + (r() - 0.4) * 0.25))) * 90)}`).join(" ");
  return (
    <Win x={40} y={28} w={320} h={244}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${54 + i * 100} 54)`}>
          <rect width={90} height={50} fill={i === 0 ? INK : PAPER} stroke={INK} />
          <rect x={10} y={10} width={34} height={2.4} fill={i === 0 ? PAPER : INK} opacity={0.6} />
          <text x={10} y={38} fontSize={16} fontWeight={700} fontFamily="var(--font-display), sans-serif" fill={i === 0 ? PAPER : INK}>
            {i === 0 ? `${Math.floor(r() * 90 + 10)}%` : i === 1 ? `${(r() * 9 + 1).toFixed(1)}k` : `+${Math.floor(r() * 40)}`}
          </text>
        </g>
      ))}
      <rect x={54} y={116} width={290} height={142} fill="none" stroke={INK} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={60} x2={338} y1={150 + i * 30} y2={150 + i * 30} stroke={INK} strokeWidth={0.6} strokeDasharray="1 3" />
      ))}
      <polyline points={`66,240 ${pts} 313,240`} fill={DOTS} />
      <polyline points={pts} fill="none" stroke={INK} strokeWidth={2} />
      {pts
        .split(" ")
        .filter((_, i) => i % 4 === 3)
        .map((p) => {
          const [x, y] = p.split(",").map(Number);
          return <circle key={p} cx={x} cy={y} r={3.5} fill={PAPER} stroke={INK} strokeWidth={1.5} />;
        })}
    </Win>
  );
};

const chat: Scene = (r) => (
  <g>
    <g transform="translate(150 34)">
      <rect width={200} height={34} rx={17} fill={INK} />
      <rect x={18} y={11} width={150 + r() * 20} height={2.6} rx={1.3} fill={PAPER} />
      <rect x={18} y={19} width={90 + r() * 30} height={2.6} rx={1.3} fill={PAPER} opacity={0.7} />
    </g>
    <g transform="translate(50 84)">
      <rect x={7} y={7} width={250} height={170} fill={HATCH} />
      <rect width={250} height={170} fill={PAPER} stroke={INK} strokeWidth={1.4} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(14 ${16 + i * 34})`}>
          <rect width={120 + r() * 70} height={24} fill="none" stroke={INK} strokeDasharray={i === 1 ? "3 2" : undefined} />
          <text x={8} y={16} fontSize={9} fontFamily="monospace" fill={INK}>
            {["▸ search_docs()", "▸ run_eval(n=50)", "▸ write_report()"][i]}
          </text>
          <text x={110 + r() * 60} y={16} fontSize={9} fontFamily="monospace" fill={INK}>
            ✓
          </text>
        </g>
      ))}
      <Lines x={14} y={124} w={220} n={4} s={r()} gap={9} />
    </g>
    <g transform="translate(300 150)" stroke={INK} strokeWidth={1.2}>
      {[
        [0, 0],
        [34, -30],
        [40, 26],
        [8, 60],
      ].map(([x, y], i, a) => (
        <g key={i}>
          {i > 0 && <line x1={a[0][0]} y1={a[0][1]} x2={x} y2={y} />}
          <circle cx={x} cy={y} r={i ? 7 : 11} fill={i % 2 ? PAPER : INK} />
        </g>
      ))}
    </g>
  </g>
);

const timeline: Scene = (r) => (
  <g>
    <g transform="translate(40 32)">
      <rect width={320} height={120} fill={INK} />
      <path d={`M0 120 L${80 + r() * 40} 50 L170 96 L230 40 L320 120Z`} fill={PAPER} opacity={0.18} />
      <circle cx={260} cy={36} r={12} fill={PAPER} opacity={0.3} />
      <path d="M150 48 l26 14 l-26 14z" fill={PAPER} />
      <rect x={0} y={108} width={320} height={12} fill={INK} />
      <rect x={10} y={113} width={120 + r() * 100} height={2} fill={PAPER} />
    </g>
    <g transform="translate(40 166)">
      <rect width={320} height={104} fill={PAPER} stroke={INK} strokeWidth={1.4} />
      {[0, 1, 2].map((t) => {
        let x = 30;
        const clips: React.ReactNode[] = [];
        while (x < 310) {
          const w = 30 + r() * 70;
          clips.push(<rect key={x} x={r1(x)} y={10 + t * 22} width={r1(Math.min(w, 312 - x))} height={16} fill={t === 1 ? PAPER : INK} stroke={INK} opacity={t === 2 ? 0.55 : 1} />);
          x += w + 4;
        }
        return <g key={t}>{clips}</g>;
      })}
      <g transform="translate(30 82)">
        {Array.from({ length: 70 }, (_, i) => {
          const h = 2 + Math.abs(Math.sin(i * 0.7 + r() * 2)) * 14;
          return <rect key={i} x={i * 4} y={r1(8 - h / 2)} width={2} height={r1(h)} fill={INK} />;
        })}
      </g>
      <line x1={150} y1={0} x2={150} y2={104} stroke={INK} strokeWidth={2} />
      <path d="M144 0 h12 l-6 8z" fill={INK} />
      {[0, 1, 2].map((t) => (
        <rect key={t} x={8} y={14 + t * 22} width={14} height={8} fill={INK} opacity={0.5} />
      ))}
    </g>
  </g>
);

const deck: Scene = (r) => (
  <g>
    {[2, 1].map((k) => (
      <rect key={k} x={60 + k * 10} y={42 - k * 8} width={280} height={170} fill={PAPER} stroke={INK} opacity={0.5} />
    ))}
    <g transform="translate(60 42)">
      <rect x={7} y={7} width={280} height={170} fill={HATCH} />
      <rect width={280} height={170} fill={PAPER} stroke={INK} strokeWidth={1.4} />
      <rect x={18} y={18} width={140} height={10} fill={INK} />
      <Lines x={18} y={36} w={110} n={2} s={r()} gap={8} o={0.5} />
      {Array.from({ length: 6 }, (_, i) => {
        const h = 20 + i * 14 + r() * 12;
        return <rect key={i} x={30 + i * 26} y={r1(150 - h)} width={18} height={r1(h)} fill={i === 5 ? INK : PAPER} stroke={INK} />;
      })}
      <line x1={24} y1={150} x2={196} y2={150} stroke={INK} strokeWidth={1.2} />
      <g transform="translate(206 66)" fontFamily="monospace" fontSize={9} fill={INK}>
        {["ARR", "NRR", "CAC", "LTV"].map((k, i) => (
          <g key={k} transform={`translate(0 ${i * 20})`}>
            <text>{k}</text>
            <text x={60} textAnchor="end" fontWeight={700}>
              {i === 1 ? `${Math.floor(100 + r() * 30)}%` : `${(r() * 9 + 1).toFixed(1)}${i === 0 ? "M" : "k"}`}
            </text>
          </g>
        ))}
      </g>
    </g>
    <g transform="translate(276 222)">
      <rect width={74} height={34} fill={INK} />
      <text x={37} y={22} textAnchor="middle" fontSize={13} fontWeight={800} fontFamily="var(--font-display), sans-serif" fill={PAPER}>
        +{Math.floor(r() * 60 + 20)}%
      </text>
    </g>
  </g>
);

const contract: Scene = (r) => (
  <g>
    <g transform="translate(70 26)">
      <rect x={7} y={7} width={200} height={250} fill={HATCH} />
      <rect width={200} height={250} fill={PAPER} stroke={INK} strokeWidth={1.4} />
      <rect x={60} y={16} width={80} height={6} fill={INK} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(16 ${40 + i * 36})`}>
          <text fontSize={8} fontFamily="monospace" fill={INK} y={4}>
            §{i + 1}
          </text>
          <Lines x={18} y={0} w={150} n={3} s={r()} gap={7} h={2.2} o={0.7} />
          {i === 2 && <rect x={14} y={-4} width={160} height={24} fill="none" stroke={INK} strokeWidth={1.4} strokeDasharray="3 2" />}
        </g>
      ))}
      <path d="M20 232 q14 -16 26 -4 t26 -6 t20 2" fill="none" stroke={INK} strokeWidth={1.4} />
      <line x1={16} y1={238} x2={110} y2={238} stroke={INK} />
    </g>
    <g transform="translate(232 70)">
      <rect x={7} y={7} width={110} height={150} fill={HATCH} />
      <rect width={110} height={150} fill={INK} />
      {[0, 1, 2, 3, 4].map((i) => {
        const ok = i !== 2;
        return (
          <g key={i} transform={`translate(12 ${18 + i * 26})`}>
            <rect width={12} height={12} fill="none" stroke={PAPER} />
            {ok ? <path d="M2.5 6 l3 3 l5 -6" fill="none" stroke={PAPER} strokeWidth={1.8} /> : <path d="M3 3 l6 6 M9 3 l-6 6" stroke={PAPER} strokeWidth={1.6} />}
            <rect x={20} y={4} width={50 + r() * 20} height={3} fill={PAPER} opacity={0.8} />
          </g>
        );
      })}
    </g>
  </g>
);

const board: Scene = (r) => (
  <g>
    {[0, 1, 2].map((c) => (
      <g key={c} transform={`translate(${44 + c * 108} 40)`}>
        <rect width={96} height={220} fill={c === 2 ? INK : PAPER} opacity={c === 2 ? 0.06 : 1} stroke={INK} strokeWidth={1.2} />
        <rect x={10} y={12} width={40} height={4} fill={INK} />
        <text x={86} y={18} fontSize={8} fontFamily="monospace" fill={INK} textAnchor="end">
          {3 - c + Math.floor(r() * 3)}
        </text>
        {Array.from({ length: 3 - (c === 1 ? 1 : 0) }, (_, i) => (
          <g key={i} transform={`translate(8 ${30 + i * 62})`}>
            <rect x={7} y={7} width={80} height={52} fill={HATCH} />
            <rect width={80} height={52} fill={PAPER} stroke={INK} />
            <rect x={8} y={8} width={14} height={4} fill={INK} opacity={c === 2 ? 1 : 0.4} />
            <Lines x={8} y={20} w={62} n={2} s={r()} gap={7} o={0.7} />
            {c === 2 && <path d="M58 40 l4 4 l8 -9" fill="none" stroke={INK} strokeWidth={1.8} />}
            <circle cx={68} cy={42} r={5} fill={c === 2 ? "none" : INK} stroke={c === 2 ? "none" : INK} />
          </g>
        ))}
      </g>
    ))}
  </g>
);

const flashcards: Scene = (r) => (
  <g>
    <g transform="rotate(-6 140 160)">
      <rect x={60} y={70} width={170} height={120} fill={PAPER} stroke={INK} opacity={0.6} />
    </g>
    <g transform="translate(70 64)">
      <rect x={7} y={7} width={170} height={120} fill={HATCH} />
      <rect width={170} height={120} fill={INK} />
      <text x={85} y={52} textAnchor="middle" fontSize={22} fontWeight={800} fill={PAPER} fontFamily="var(--font-display), sans-serif">
        Q.{Math.floor(r() * 40 + 1)}
      </text>
      <rect x={35} y={68} width={100} height={3} fill={PAPER} opacity={0.7} />
      <rect x={50} y={78} width={70} height={3} fill={PAPER} opacity={0.5} />
    </g>
    <g transform="translate(220 96)">
      <rect x={7} y={7} width={136} height={160} fill={HATCH} />
      <rect width={136} height={160} fill={PAPER} stroke={INK} strokeWidth={1.4} />
      {["A", "B", "C", "D"].map((k, i) => {
        const right = i === Math.floor(r() * 4);
        return (
          <g key={k} transform={`translate(12 ${16 + i * 34})`}>
            <rect width={112} height={24} fill={right ? INK : "none"} stroke={INK} />
            <text x={8} y={16} fontSize={9} fontFamily="monospace" fill={right ? PAPER : INK}>
              {k}
            </text>
            <rect x={24} y={10} width={50 + r() * 30} height={3} fill={right ? PAPER : INK} opacity={0.75} />
          </g>
        );
      })}
    </g>
    <g transform="translate(70 206)" fontFamily="monospace" fontSize={9} fill={INK}>
      <text>Next review</text>
      <rect y={8} width={130} height={6} fill="none" stroke={INK} />
      <rect y={8} width={r1(40 + r() * 80)} height={6} fill={INK} />
    </g>
  </g>
);

const product: Scene = (r) => {
  const stars = 4 + (r() > 0.5 ? 1 : 0);
  return (
    <Win x={40} y={30} w={320} h={240}>
      <rect x={56} y={58} width={136} height={196} fill={INK} opacity={0.08} stroke={INK} />
      <ellipse cx={124} cy={210} rx={44} ry={8} fill={INK} opacity={0.2} />
      <path d={`M92 206 q2 -60 32 -${80 + r() * 30} q30 ${80 + r() * 30} 32 ${80 + r() * 30} z`} fill={INK} />
      <rect x={112} y={120} width={24} height={5} fill={PAPER} />
      <rect x={208} y={62} width={130} height={10} fill={INK} />
      <rect x={208} y={78} width={90} height={10} fill={INK} />
      <text x={208} y={104} fontSize={10} fontFamily="monospace" fill={INK} letterSpacing={1}>
        {"★".repeat(stars)}
        {"☆".repeat(5 - stars)} ({Math.floor(r() * 900 + 100)})
      </text>
      <text x={208} y={136} fontSize={22} fontWeight={800} fontFamily="var(--font-display), sans-serif" fill={INK}>
        €{Math.floor(r() * 80 + 19)}
      </text>
      <Lines x={208} y={150} w={120} n={3} s={r()} gap={8} o={0.55} />
      <g transform="translate(208 190)">
        {[0, 1, 2].map((i) => (
          <rect key={i} x={i * 28} width={22} height={16} fill={i === 1 ? INK : "none"} stroke={INK} />
        ))}
      </g>
      <Pill x={208} y={220} w={130} h={22} label />
    </Win>
  );
};

const game: Scene = (r) => {
  const tiles: React.ReactNode[] = [];
  let x = 40;
  while (x < 360) {
    const w = 40 + Math.floor(r() * 4) * 20;
    const y = 220 - Math.floor(r() * 3) * 20;
    tiles.push(
      <g key={x}>
        <rect x={x} y={y} width={w} height={270 - y} fill={INK} />
        {Array.from({ length: Math.floor(w / 20) }, (_, i) => (
          <rect key={i} x={x + i * 20 + 2} y={y + 2} width={16} height={6} fill={PAPER} opacity={0.35} />
        ))}
      </g>,
    );
    x += w + (r() < 0.3 ? 30 : 0);
  }
  return (
    <g>
      <rect x={40} y={30} width={320} height={240} fill={PAPER} stroke={INK} strokeWidth={1.4} />
      <circle cx={300} cy={80} r={18} fill="none" stroke={INK} strokeDasharray="3 3" />
      {[0, 1].map((i) => (
        <path key={i} d={`M${90 + i * 120} ${90 + i * 20} q12 -14 24 0 q10 -10 20 0 h-44z`} fill="none" stroke={INK} />
      ))}
      {tiles}
      <g transform="translate(120 162)">
        <rect width={18} height={22} fill={PAPER} stroke={INK} strokeWidth={1.6} />
        <rect x={10} y={6} width={4} height={4} fill={INK} />
        <path d="M-6 30 q12 -20 30 0" fill="none" stroke={INK} strokeDasharray="2 2" />
      </g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={200 + i * 16} y={150 - (i % 2) * 8} width={9} height={9} transform={`rotate(45 ${204 + i * 16} ${154 - (i % 2) * 8})`} fill="none" stroke={INK} strokeWidth={1.4} />
      ))}
      <g transform="translate(52 42)" fontFamily="monospace" fontSize={10} fill={INK}>
        {[0, 1, 2].map((i) => (
          <path key={i} d="M6 4 a3 3 0 0 1 6 0 a3 3 0 0 1 6 0 q0 5 -6 9 q-6 -4 -6 -9z" transform={`translate(${i * 16} 0)`} fill={i < 2 ? INK : "none"} stroke={INK} />
        ))}
        <text x={268} y={12} textAnchor="end">
          {String(Math.floor(r() * 99999)).padStart(5, "0")}
        </text>
      </g>
    </g>
  );
};

const sceneFor: Record<CategorySlug, Scene> = {
  seo: serp,
  "aeo-geo": aiAnswer,
  marketing: landing,
  "social-media": post,
  "blender-3d": viewport,
  "figma-design": canvas,
  "writing-books": book,
  frontend: browser,
  "backend-devops": terminal,
  "data-analytics": dashboard,
  "ai-agents": chat,
  "video-audio": timeline,
  "business-finance": deck,
  "legal-compliance": contract,
  productivity: board,
  "education-research": flashcards,
  ecommerce: product,
  "game-dev": game,
  "career-life": board,
};

export function SkillArt({
  slug,
  category,
  tools,
  title,
  className,
  size = "card",
  proof,
}: {
  slug: string;
  category: CategorySlug;
  tools: string[];
  title: string;
  className?: string;
  size?: "card" | "hero" | "thumb";
  /** Verified-run digest. When present, the plate is built from the real output (render, screenshot or document). */
  proof?: ProofSummary | null;
}) {
  if (proof && size !== "thumb") {
    // 3D renders read well at card size; everywhere else the run's headline number does.
    if (proof.stat && !(category === "blender-3d" && proof.thumb)) return <StatCover slug={slug} category={category} tools={tools} title={title} className={className} size={size} proof={proof} />;
    if (proof.thumb || proof.excerpt) return <ProofPlate slug={slug} category={category} tools={tools} title={title} className={className} size={size} proof={proof} />;
  }
  const seed = hash(slug);
  const id = `a${seed.toString(36)}`;
  const tool = primaryTool(tools, category, title);
  const motif = motifs[motifFor[category] ?? "rings"];
  const scene = sceneFor[category] ?? serp;
  const extras = size === "hero" ? secondaryTools(tools, tool.name, 2) : [];
  return (
    <div className={cn("group/art art-grain relative isolate overflow-hidden", className)} style={{ ["--cover-bg" as string]: "var(--card, #fbfaf6)" }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full text-fg" role="img" aria-label={`${title} — illustration${tool.name ? ` (${tool.name})` : ""}`}>
        <rect width={W} height={H} fill="var(--cover-bg)" />
        <clipPath id={`${id}-clip`}>
          <rect width={W} height={H} />
        </clipPath>
        <g clipPath={`url(#${id}-clip)`}>
          <g opacity={0.16} className="origin-center transition-transform duration-[1.2s] ease-out group-hover/art:scale-[1.06]">
            {motif(rng(seed), id, category)}
          </g>
          {size !== "thumb" && <g className="art-scene">{scene(rng(seed ^ 0x9e3779b9))}</g>}
        </g>
      </svg>
      {tool.name && size !== "thumb" && (
        <span
          className={cn(
            "absolute grid place-items-center border border-fg bg-bg-elev text-fg shadow-[3px_3px_0_0_var(--fg)] transition-transform duration-300 group-hover/art:-translate-y-0.5",
            size === "hero" ? "right-4 top-4 size-16 p-3.5" : "right-2.5 top-2.5 size-10 p-2.5",
          )}
          title={`Works with ${tool.name}`}
        >
          <ToolLogo icon={tool.icon} name={tool.name} className="size-full" />
        </span>
      )}
      {extras.length > 0 && (
        <span className="absolute right-[5.4rem] top-4 flex gap-2">
          {extras.map((t) => (
            <span key={t.name} className="grid size-10 place-items-center border border-fg bg-bg-elev p-2 text-fg shadow-[2px_2px_0_0_var(--fg)]" title={`Works with ${t.name}`}>
              <ToolLogo icon={t.icon} name={t.name} className="size-full" />
            </span>
          ))}
        </span>
      )}
      {proof && size !== "thumb" && (
        <>
          <VerifiedSeal id={`${id}-seal`} className={size === "hero" ? "absolute left-4 top-4 size-[5.5rem]" : "absolute bottom-2.5 right-2.5 size-12"} />
          {size === "hero" && proof.output && (
            <span className="absolute bottom-4 left-4 flex items-center gap-2 border border-fg bg-bg-elev px-2 py-1 font-mono text-[10.5px] shadow-[2px_2px_0_0_var(--fg)]">
              <span className="text-muted">output →</span>
              {proof.output}
            </span>
          )}
        </>
      )}
      {size === "thumb" && tool.icon && (
        <span className="absolute inset-0 grid place-items-center">
          <ToolLogo icon={tool.icon} name={tool.name} className="size-1/2" />
        </span>
      )}
    </div>
  );
}

function secondaryTools(tools: string[], primary: string, n: number) {
  const out: { name: string; icon: string }[] = [];
  for (const t of tools) {
    if (t === primary || isAnthropic(t) || !icons[t] || icons[t] === icons[primary] || out.some((o) => o.icon === icons[t])) continue;
    out.push({ name: t, icon: icons[t] });
    if (out.length === n) break;
  }
  return out;
}

/** Rubber-stamp seal: the skill has a verified run on its page. Text runs around the rim. */
export function VerifiedSeal({ id, className }: { id: string; className?: string }) {
  return (
    <span className={cn("seal pointer-events-none text-fg", className)} title="Verified run — see the proof on the skill page">
      <svg viewBox="0 0 100 100" className="size-full" aria-label="Verified run">
        <circle cx="50" cy="50" r="48" fill="var(--bg-elev)" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1.5 2.5" />
        <path id={id} d="M50 50 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" fill="none" />
        <g className="seal-ring">
          <text fontFamily="var(--font-mono), monospace" fontSize="9.6" letterSpacing="2.2" fill="currentColor">
            <textPath href={`#${id}`}>VERIFIED RUN · REAL OUTPUT · </textPath>
          </text>
        </g>
        <path d="M37 51 46 60 64 40" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="square" />
      </svg>
    </span>
  );
}

/** Up to `max` tools as logo chips (primary tool first); names without a logo are shown as text. */
export function ToolChips({ tools, category, max = 3, className }: { tools: string[]; category?: CategorySlug; max?: number; className?: string }) {
  const first = primaryTool(tools, category).name;
  const ordered = [first, ...tools.filter((t) => t !== first)].filter((t) => t && !/claude|anthropic/i.test(t));
  const shown = ordered.slice(0, max);
  return (
    <ul className={cn("flex min-w-0 items-center gap-1.5", className)} aria-label="Works with">
      {shown.map((t) => (
        <li key={t} className="flex min-w-0 items-center gap-1 border border-border px-1.5 py-0.5 text-[10.5px] text-fg-soft" title={t}>
          {icons[t] && <ToolLogo icon={icons[t]} name={t} className="size-3 shrink-0" />}
          <span className="truncate">{t}</span>
        </li>
      ))}
      {ordered.length > max && <li className="shrink-0 font-mono text-[10px] text-muted">+{ordered.length - max}</li>}
    </ul>
  );
}

/* ───────────── proof plates: covers made from the skill's real verified output ───────────── */

function PlateBadges({ tools, category, size, sealId, title }: { tools: string[]; category: CategorySlug; size: "card" | "hero"; sealId: string; title: string }) {
  const tool = primaryTool(tools, category, title);
  const extras = size === "hero" ? secondaryTools(tools, tool.name, 2) : [];
  return (
    <>
      {tool.name && (
        <span className={cn("absolute z-[2] flex gap-2", size === "hero" ? "right-4 top-4" : "right-2.5 top-2.5")}>
          {extras.map((t) => (
            <span key={t.name} className="hidden size-10 place-items-center self-start border border-fg bg-bg-elev p-2 text-fg shadow-[2px_2px_0_0_var(--fg)] md:grid" title={`Works with ${t.name}`}>
              <ToolLogo icon={t.icon} name={t.name} className="size-full" />
            </span>
          ))}
          <span
            className={cn("grid place-items-center border border-fg bg-bg-elev text-fg shadow-[3px_3px_0_0_var(--fg)] transition-transform duration-300 group-hover/art:-translate-y-0.5", size === "hero" ? "size-16 p-3.5" : "size-10 p-2.5")}
            title={`Works with ${tool.name}`}
          >
            <ToolLogo icon={tool.icon} name={tool.name} className="size-full" />
          </span>
        </span>
      )}
      {size === "hero" && <VerifiedSeal id={sealId} className="absolute bottom-4 right-4 z-[2] size-[5.5rem]" />}
    </>
  );
}

/** Cover built from the proof: the real render/screenshot as a printed photo, or the real output as a document sheet. */
export function ProofPlate({
  slug,
  category,
  tools,
  title,
  className,
  size,
  proof,
}: {
  slug: string;
  category: CategorySlug;
  tools: string[];
  title: string;
  className?: string;
  size: "card" | "hero";
  proof: ProofSummary;
}) {
  const seed = hash(slug);
  const id = `p${seed.toString(36)}`;
  const motif = motifs[motifFor[category] ?? "rings"];
  const tilt = ((seed % 7) - 3) * 0.35;
  return (
    <div
      className={cn("group/art art-grain relative isolate aspect-[4/3] overflow-hidden", className)}
      style={{ ["--cover-bg" as string]: "var(--card, #fbfaf6)", background: "var(--cover-bg)" }}
      data-plate={proof.thumb ? "photo" : "document"}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full text-fg" aria-hidden preserveAspectRatio="xMidYMid slice">
        <g opacity={0.13} className="origin-center transition-transform duration-[1.2s] ease-out group-hover/art:scale-[1.06]">
          {motif(rng(seed), id, category)}
        </g>
      </svg>
      {proof.thumb ? (
        <div className={cn("absolute transition-transform duration-500 ease-out group-hover/art:rotate-0", size === "hero" ? "inset-x-[9%] inset-y-[11%]" : "inset-x-[8%] inset-y-[12%]")} style={{ transform: `rotate(${tilt}deg)` }}>
          <span className="plate-hatch absolute inset-0 translate-x-[7px] translate-y-[7px]" aria-hidden />
          <span className="relative block size-full overflow-hidden border border-fg bg-bg">
            {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static proof asset */}
            <img
              src={proof.thumb.src}
              width={proof.thumb.width}
              height={proof.thumb.height}
              alt={`${title}: ${proof.thumb.alt}`}
              loading={size === "hero" ? "eager" : "lazy"}
              decoding="async"
              className={cn("plate-photo size-full", size === "hero" ? "object-contain" : "object-cover object-top")}
            />
            <span className="plate-halftone absolute inset-0" aria-hidden />
          </span>
          <span className="absolute -bottom-px left-0 translate-y-full border border-t-0 border-fg bg-bg-elev px-1.5 py-0.5 text-[12px] font-medium">Real output</span>
        </div>
      ) : (
        proof.excerpt && <DocumentSheet id={id} excerpt={proof.excerpt} title={title} tilt={tilt} />
      )}
      <PlateBadges tools={tools} category={category} size={size} sealId={`${id}-seal`} title={title} />
      {size === "hero" && proof.output && !proof.thumb && (
        <span className="absolute bottom-4 left-4 z-[2] flex items-center gap-2 border border-fg bg-bg-elev px-2 py-1 font-mono text-[10.5px] shadow-[2px_2px_0_0_var(--fg)]">
          <span className="text-muted">output →</span>
          {proof.output}
        </span>
      )}
    </div>
  );
}

function DocumentSheet({ id, excerpt, title, tilt }: { id: string; excerpt: NonNullable<ProofSummary["excerpt"]>; title: string; tilt: number }) {
  const dark = excerpt.kind === "terminal";
  const lines = excerpt.lines.slice(0, 7);
  const hi = lines.findIndex((l, i) => i > 0 && /\d/.test(l));
  const x = 52;
  const y = 44;
  const w = 290;
  const h = 214;
  const fg = dark ? PAPER : INK;
  const label = excerpt.label.length > 40 ? excerpt.label.slice(0, 39) + "…" : excerpt.label;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="art-scene absolute inset-0 size-full text-fg" role="img" aria-label={`${title}: excerpt of the real output (${excerpt.label})`}>
      {/* input sheet peeking behind */}
      <g transform={`rotate(${4 - tilt} ${W / 2} ${H / 2})`}>
        <rect x={x + 26} y={y - 14} width={w - 30} height={h} fill={HATCH} transform="translate(6 6)" />
        <rect x={x + 26} y={y - 14} width={w - 30} height={h} fill={PAPER} stroke={INK} strokeWidth={1.1} />
        <text x={x + 36} y={y - 2} fontFamily="var(--font-mono), monospace" fontSize={8} fill={INK} opacity={0.55}>
          input
        </text>
      </g>
      <g transform={`rotate(${tilt - 1.2} ${W / 2} ${H / 2})`}>
        <rect x={x} y={y} width={w} height={h} fill={HATCH} transform="translate(8 8)" />
        <rect x={x} y={y} width={w} height={h} fill={dark ? INK : PAPER} stroke={INK} strokeWidth={1.4} />
        <line x1={x} y1={y + 22} x2={x + w} y2={y + 22} stroke={dark ? PAPER : INK} strokeOpacity={dark ? 0.25 : 1} />
        {dark ? (
          [0, 1, 2].map((i) => <circle key={i} cx={x + 11 + i * 9} cy={y + 11} r={2.6} fill={i === 2 ? PAPER : "none"} stroke={PAPER} strokeOpacity={0.6} />)
        ) : (
          <rect x={x + 8} y={y + 6} width={44} height={11} fill={INK} />
        )}
        {!dark && (
          <text x={x + 30} y={y + 14.5} textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize={7.4} letterSpacing={0.8} fill={PAPER}>
            OUTPUT
          </text>
        )}
        <text x={dark ? x + 42 : x + 60} y={y + 15} fontFamily="var(--font-mono), monospace" fontSize={8.6} fill={fg} opacity={dark ? 0.6 : 0.75}>
          {dark ? `$ ${label}` : label}
        </text>
        <clipPath id={`${id}-doc`}>
          <rect x={x + 10} y={y + 26} width={w - 20} height={h - 32} />
        </clipPath>
        <g clipPath={`url(#${id}-doc)`} fontFamily="var(--font-mono), monospace" fontSize={9.4}>
          {lines.map((l, i) => {
            const ly = y + 44 + i * 23;
            const on = i === hi;
            return (
              <g key={i}>
                {on && <rect x={x + 8} y={ly - 13} width={Math.min(w - 16, l.length * 5.75 + 12)} height={18} fill={dark ? PAPER : INK} />}
                <text x={x + 14} y={ly} fill={on ? (dark ? INK : PAPER) : fg} opacity={on || i === 0 ? 1 : dark ? 0.78 : 0.82} style={{ whiteSpace: "pre" }} fontWeight={i === 0 && !dark ? 600 : 400}>
                  {l}
                </text>
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
}

/**
 * Typographic cover: the one number the verified run produced ("123 → 0.15 ms"), big enough to read
 * in a grid, with the tool it works in. Says what the skill does at a glance, no squinting at charts.
 */
export function StatCover({
  slug,
  category,
  tools,
  title,
  className,
  size,
  proof,
}: {
  slug: string;
  category: CategorySlug;
  tools: string[];
  title: string;
  className?: string;
  size: "card" | "hero";
  proof: ProofSummary;
}) {
  const seed = hash(slug);
  const id = `s${seed.toString(36)}`;
  const motif = motifs[motifFor[category] ?? "rings"];
  const tool = primaryTool(tools, category, title);
  const stat = proof.stat!;
  const n = stat.value.length;
  const big = size === "hero" ? (n <= 6 ? "text-[5.5rem]" : n <= 10 ? "text-[4.2rem]" : n <= 14 ? "text-[3.3rem]" : "text-[2.6rem]") : n <= 6 ? "text-[3.4rem]" : n <= 10 ? "text-[2.6rem]" : n <= 14 ? "text-[2.05rem]" : "text-[1.6rem]";
  return (
    <div
      className={cn("group/art art-grain relative isolate flex aspect-[4/3] flex-col overflow-hidden", className)}
      style={{ ["--cover-bg" as string]: "var(--card, #fbfaf6)", background: "var(--cover-bg)" }}
      data-plate="stat"
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full text-fg" aria-hidden preserveAspectRatio="xMidYMid slice">
        <g opacity={0.055} className="origin-center transition-transform duration-[1.2s] ease-out group-hover/art:scale-[1.06]">
          {motif(rng(seed), id, category)}
        </g>
      </svg>
      <div className={cn("relative z-[2] flex items-center gap-2", size === "hero" ? "p-6" : "p-4")}>
        {tool.name && (
          <span className={cn("grid place-items-center border border-fg bg-bg-elev text-fg", size === "hero" ? "size-12 p-2.5" : "size-9 p-2")} title={`Works with ${tool.name}`}>
            <ToolLogo icon={tool.icon} name={tool.name} className="size-full" />
          </span>
        )}
        <span className="text-[12px] font-medium text-muted">{tool.name}</span>
      </div>
      <div className={cn("relative z-[2] mt-auto", size === "hero" ? "p-6 pt-0" : "p-4 pt-0")}>
        <div className="text-[12px] font-medium text-muted">{stat.label}</div>
        <div className={cn("font-display mt-1 leading-[0.95] tracking-[-0.02em]", big)}>{stat.value}</div>
        <div className="mt-3 flex items-center gap-1.5 text-[12px] font-medium">
          <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
            <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
          Measured in a real run
        </div>
      </div>
    </div>
  );
}
