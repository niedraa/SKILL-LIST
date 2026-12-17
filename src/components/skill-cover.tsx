import type { CategorySlug } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Generative monochrome covers. Every skill gets a deterministic plate drawn from a motif family
 * tied to its craft, so the catalogue reads like a printed specimen book — no icons, no photos.
 * Pure (no hooks): renders identically on server and client.
 */

type Motif = "rings" | "halftone" | "iso" | "frames" | "lines" | "bars" | "graph" | "waves" | "contour";

export const motifFor: Record<CategorySlug, Motif> = {
  seo: "rings",
  "aeo-geo": "rings",
  marketing: "halftone",
  ecommerce: "halftone",
  "blender-3d": "iso",
  "game-dev": "iso",
  "career-life": "lines",
  "figma-design": "frames",
  frontend: "frames",
  "writing-books": "lines",
  "education-research": "lines",
  "legal-compliance": "lines",
  "data-analytics": "bars",
  "business-finance": "bars",
  "ai-agents": "graph",
  "backend-devops": "graph",
  "video-audio": "waves",
  "social-media": "waves",
  productivity: "contour",
};

export const W = 400;
export const H = 300;

export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function rng(seed: number) {
  let a = seed || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

export type R = () => number;
export type Draw = (r: R, id: string, cat: CategorySlug) => React.ReactNode;

const rings: Draw = (r, _id, cat) => {
  const cx = 120 + r() * 160;
  const cy = 90 + r() * 120;
  const n = 16 + Math.floor(r() * 10);
  const step = 9 + r() * 5;
  const cx2 = cx + (r() - 0.5) * 70;
  const cy2 = cy + (r() - 0.5) * 50;
  return (
    <g fill="none" stroke="currentColor">
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={r1(cx)} cy={r1(cy)} r={r1(6 + i * step)} strokeWidth={i % 5 === 0 ? 1.6 : 0.7} strokeDasharray={i % 4 === 3 ? "2 3" : undefined} />
      ))}
      {Array.from({ length: Math.floor(n / 2) }, (_, i) => (
        <circle key={`b${i}`} cx={r1(cx2)} cy={r1(cy2)} r={r1(10 + i * step * 1.7)} strokeWidth={0.5} opacity={0.6} />
      ))}
      {cat === "aeo-geo" &&
        Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <line key={`s${i}`} x1={r1(cx)} y1={r1(cy)} x2={r1(cx + Math.cos(a) * 420)} y2={r1(cy + Math.sin(a) * 420)} strokeWidth={i % 6 === 0 ? 1.2 : 0.4} />;
        })}
      <circle cx={r1(cx)} cy={r1(cy)} r={5} fill="currentColor" />
      <line x1={0} y1={r1(cy)} x2={W} y2={r1(cy)} strokeWidth={0.6} strokeDasharray="1 4" />
      <line x1={r1(cx)} y1={0} x2={r1(cx)} y2={H} strokeWidth={0.6} strokeDasharray="1 4" />
    </g>
  );
};

const halftone: Draw = (r, _id, cat) => {
  const step = 13;
  const fx = r() * W;
  const fy = r() * H;
  const reach = 180 + r() * 140;
  const angle = r() * Math.PI;
  const dots: React.ReactNode[] = [];
  for (let y = step / 2; y < H; y += step)
    for (let x = step / 2; x < W; x += step) {
      const d = Math.hypot(x - fx, y - fy);
      const wave = 0.5 + 0.5 * Math.sin((x * Math.cos(angle) + y * Math.sin(angle)) / 38);
      const k = Math.max(0, 1 - d / reach) * 0.75 + wave * 0.25;
      const rad = r1(k * step * 0.48);
      if (rad > 0.4)
        dots.push(
          cat === "ecommerce" ? <rect key={`${x}-${y}`} x={r1(x - rad)} y={r1(y - rad)} width={r1(rad * 2)} height={r1(rad * 2)} transform={`rotate(45 ${x} ${y})`} /> : <circle key={`${x}-${y}`} cx={x} cy={y} r={rad} />,
        );
    }
  return <g fill="currentColor">{dots}</g>;
};

const iso: Draw = (r, id, cat) => {
  const s = cat === "game-dev" ? 18 : 26;
  const dx = s * Math.cos(Math.PI / 6);
  const lines: React.ReactNode[] = [];
  for (let i = -12; i < 24; i++) {
    lines.push(<line key={`a${i}`} x1={r1(i * dx * 2)} y1={0} x2={r1(i * dx * 2 + H * Math.tan(Math.PI / 3))} y2={H} />);
    lines.push(<line key={`b${i}`} x1={r1(i * dx * 2)} y1={0} x2={r1(i * dx * 2 - H * Math.tan(Math.PI / 3))} y2={H} />);
  }
  const cube = (x: number, y: number, h: number, k: number) => {
    const top = `${x},${y - h} ${x + dx},${y - h - s / 2} ${x},${y - h - s} ${x - dx},${y - h - s / 2}`;
    const left = `${x - dx},${y - h - s / 2} ${x},${y - h} ${x},${y} ${x - dx},${y - s / 2}`;
    const right = `${x},${y - h} ${x + dx},${y - h - s / 2} ${x + dx},${y - s / 2} ${x},${y}`;
    return (
      <g key={k} stroke="currentColor" strokeWidth={0.9} strokeLinejoin="round">
        <polygon points={top} fill="var(--cover-bg)" />
        <polygon points={left} fill="currentColor" />
        <polygon points={right} fill={`url(#${id}-hatch)`} />
      </g>
    );
  };
  const n = cat === "game-dev" ? 7 + Math.floor(r() * 5) : 3 + Math.floor(r() * 4);
  const cubes = Array.from({ length: n }, (_, k) => {
    const col = Math.floor(r() * 7) - 3;
    const row = Math.floor(r() * 5);
    return { x: W / 2 + col * dx + (row % 2) * dx, y: 150 + row * (s / 2) + 40, h: 10 + Math.floor(r() * 5) * 16, k };
  }).sort((a, b) => a.y - b.y);
  return (
    <>
      <defs>
        <pattern id={`${id}-hatch`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" strokeWidth="1.2" />
        </pattern>
      </defs>
      <g stroke="currentColor" strokeWidth={0.4} opacity={0.35}>
        {lines}
      </g>
      {cubes.map((c) => cube(r1(c.x), r1(c.y), c.h, c.k))}
    </>
  );
};

const frames: Draw = (r, _id, cat) => {
  const rects: { x: number; y: number; w: number; h: number }[] = [];
  const split = (x: number, y: number, w: number, h: number, depth: number) => {
    if (depth > 3 || (depth > 1 && r() < 0.3) || w < 50 || h < 40) {
      rects.push({ x, y, w, h });
      return;
    }
    if (w > h) {
      const k = 0.3 + r() * 0.4;
      split(x, y, w * k, h, depth + 1);
      split(x + w * k, y, w * (1 - k), h, depth + 1);
    } else {
      const k = 0.3 + r() * 0.4;
      split(x, y, w, h * k, depth + 1);
      split(x, y + h * k, w, h * (1 - k), depth + 1);
    }
  };
  const chrome = cat === "frontend";
  split(24, chrome ? 46 : 24, W - 48, H - (chrome ? 70 : 48), 0);
  return (
    <g fill="none" stroke="currentColor" strokeWidth={0.9}>
      {chrome && (
        <g>
          <rect x={18} y={18} width={W - 36} height={H - 36} />
          <line x1={18} y1={38} x2={W - 18} y2={38} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={30 + i * 10} cy={28} r={2.6} fill={i === 0 ? "currentColor" : "none"} />
          ))}
          <rect x={70} y={23} width={160} height={10} strokeWidth={0.6} />
        </g>
      )}
      {rects.map((q, i) => {
        const p = 5;
        const kind = Math.floor(r() * 5);
        const x = q.x + p;
        const y = q.y + p;
        const w = q.w - p * 2;
        const h = q.h - p * 2;
        return (
          <g key={i}>
            <rect x={r1(x)} y={r1(y)} width={r1(w)} height={r1(h)} fill={kind === 0 ? "currentColor" : "none"} />
            {kind === 1 && (
              <>
                <line x1={r1(x)} y1={r1(y)} x2={r1(x + w)} y2={r1(y + h)} strokeWidth={0.5} />
                <line x1={r1(x + w)} y1={r1(y)} x2={r1(x)} y2={r1(y + h)} strokeWidth={0.5} />
              </>
            )}
            {kind >= 2 &&
              Array.from({ length: Math.max(1, Math.floor(h / 9) - 1) }, (_, j) => (
                <line key={j} x1={r1(x + 6)} y1={r1(y + 9 + j * 8)} x2={r1(x + 6 + (w - 12) * (j === 0 ? 0.5 : 0.65 + r() * 0.35))} y2={r1(y + 9 + j * 8)} strokeWidth={j === 0 ? 2.4 : 1.2} />
              ))}
          </g>
        );
      })}
    </g>
  );
};

const lines: Draw = (r, _id, cat) => {
  const out: React.ReactNode[] = [];
  let y = 34;
  const legal = cat === "legal-compliance";
  const left = legal ? 64 : 36;
  const right = W - 36;
  if (legal) out.push(<line key="m" x1={50} y1={20} x2={50} y2={H - 20} stroke="currentColor" strokeWidth={0.8} />);
  out.push(<rect key="h" x={left} y={y - 12} width={r1(120 + r() * 120)} height={14} fill="currentColor" />);
  y += 20;
  let k = 0;
  while (y < H - 24) {
    const para = 3 + Math.floor(r() * 5);
    if (legal) out.push(<rect key={`n${k++}`} x={30} y={y - 1} width={10} height={6} fill="currentColor" />);
    for (let i = 0; i < para && y < H - 24; i++) {
      let x = left + (i === 0 ? 18 : 0);
      const end = i === para - 1 ? left + (right - left) * (0.3 + r() * 0.5) : right;
      while (x < end - 8) {
        const w = Math.min(end - x, 10 + r() * 46);
        const hi = cat === "education-research" && r() < 0.07;
        out.push(<rect key={k++} x={r1(x)} y={hi ? y - 2 : y} width={r1(w)} height={hi ? 7 : 3.2} fill="currentColor" opacity={hi ? 1 : 0.85} />);
        x += w + 5;
      }
      y += 9;
    }
    y += 9;
  }
  return <g>{out}</g>;
};

const bars: Draw = (r, id, cat) => {
  const n = 22 + Math.floor(r() * 12);
  const left = 30;
  const bottom = H - 34;
  const bw = (W - 60) / n;
  let v = 0.3 + r() * 0.3;
  const vals = Array.from({ length: n }, () => (v = Math.min(0.95, Math.max(0.06, v + (r() - 0.45) * 0.18))));
  const pts = vals.map((val, i) => `${r1(left + i * bw + bw / 2)},${r1(bottom - val * (bottom - 40) * 0.8 - 18)}`).join(" ");
  if (cat === "business-finance") {
    const area = `M${left},${bottom} L${pts.replace(/ /g, " L")} L${W - 30},${bottom} Z`;
    return (
      <g>
        <defs>
          <pattern id={`${id}-h`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        {[0.25, 0.5, 0.75].map((t) => (
          <line key={t} x1={left} x2={W - 30} y1={r1(bottom - t * (bottom - 40))} y2={r1(bottom - t * (bottom - 40))} stroke="currentColor" strokeWidth={0.6} strokeDasharray="1 3" />
        ))}
        <path d={area} fill={`url(#${id}-h)`} />
        <polyline points={pts} fill="none" stroke="currentColor" strokeWidth={2} />
        <line x1={left} x2={W - 30} y1={bottom} y2={bottom} stroke="currentColor" strokeWidth={1.4} />
      </g>
    );
  }
  return (
    <g>
      {[0.25, 0.5, 0.75].map((t) => (
        <line key={t} x1={left} x2={W - 30} y1={r1(bottom - t * (bottom - 40))} y2={r1(bottom - t * (bottom - 40))} stroke="currentColor" strokeWidth={0.6} strokeDasharray="1 3" />
      ))}
      {vals.map((val, i) => (
        <rect
          key={i}
          x={r1(left + i * bw + 1.5)}
          y={r1(bottom - val * (bottom - 40))}
          width={r1(bw - 3)}
          height={r1(val * (bottom - 40))}
          fill={i % 7 === 3 ? "none" : "currentColor"}
          stroke="currentColor"
          strokeWidth={0.8}
          opacity={i % 7 === 3 ? 1 : 0.9}
        />
      ))}
      <line x1={left} x2={W - 30} y1={bottom} y2={bottom} stroke="currentColor" strokeWidth={1.4} />
      <polyline points={pts} fill="none" stroke="var(--cover-bg)" strokeWidth={4} />
      <polyline points={pts} fill="none" stroke="currentColor" strokeWidth={1.2} />
    </g>
  );
};

const graph: Draw = (r, _id, cat) => {
  const n = 14 + Math.floor(r() * 10);
  const nodes = Array.from({ length: n }, () => ({ x: 30 + r() * (W - 60), y: 30 + r() * (H - 60), big: r() < 0.15 }));
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    const near = nodes
      .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
      .filter((e) => e.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2 + Math.floor(r() * 2));
    near.forEach((e) => i < e.j && edges.push([i, e.j]));
  });
  return (
    <g stroke="currentColor">
      {cat === "backend-devops"
        ? edges.map(([a, b], k) => (
            <polyline key={k} points={`${r1(nodes[a].x)},${r1(nodes[a].y)} ${r1(nodes[b].x)},${r1(nodes[a].y)} ${r1(nodes[b].x)},${r1(nodes[b].y)}`} fill="none" strokeWidth={0.8} />
          ))
        : edges.map(([a, b], k) => (
        <line key={k} x1={r1(nodes[a].x)} y1={r1(nodes[a].y)} x2={r1(nodes[b].x)} y2={r1(nodes[b].y)} strokeWidth={0.8} strokeDasharray={k % 5 === 0 ? "3 3" : undefined} />
      ))}
      {nodes.map((p, k) => (
        <circle key={k} cx={r1(p.x)} cy={r1(p.y)} r={p.big ? 11 : 4.5} fill={p.big || k % 3 === 0 ? "currentColor" : "var(--cover-bg)"} strokeWidth={1.2} />
      ))}
    </g>
  );
};

const waves: Draw = (r, _id, cat) => {
  const rows = 22;
  const top = 40;
  const gap = (H - top - 20) / rows;
  const peak = 0.3 + r() * 0.4;
  const freq = 0.03 + r() * 0.04;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < rows; i++) {
    const y0 = top + i * gap;
    const seed = r() * 100;
    const pts: string[] = [];
    for (let x = 20; x <= W - 20; x += 6) {
      const t = (x - 20) / (W - 40);
      const env = Math.exp(-Math.pow((t - peak) / 0.16, 2));
      const y = y0 - env * (18 + 14 * Math.sin(seed + x * freq) + 8 * Math.sin(seed * 2 + x * freq * 3.1)) - Math.sin(x * 0.05 + seed) * 1.2;
      pts.push(`${x},${r1(y)}`);
    }
    const d = `M${pts.join(" L")}`;
    out.push(<path key={`f${i}`} d={`${d} L${W - 20},${H} L20,${H} Z`} fill="var(--cover-bg)" stroke="none" />);
    out.push(<path key={`s${i}`} d={d} fill="none" stroke="currentColor" strokeWidth={cat === "social-media" ? 1.8 : 1} strokeDasharray={cat === "social-media" ? "0.1 5" : undefined} strokeLinecap="round" />);
  }
  return <g>{out}</g>;
};

const contour: Draw = (r) => {
  const centers = [
    { x: 110 + r() * 80, y: 110 + r() * 80 },
    { x: 230 + r() * 100, y: 120 + r() * 100 },
  ];
  const out: React.ReactNode[] = [];
  centers.forEach((c, ci) => {
    const ph = r() * 6;
    for (let k = 1; k <= 11; k++) {
      const pts: string[] = [];
      for (let a = 0; a <= Math.PI * 2 + 0.01; a += Math.PI / 36) {
        const rad = k * 12 * (1 + 0.18 * Math.sin(3 * a + ph + k * 0.2) + 0.08 * Math.sin(5 * a - ph));
        pts.push(`${r1(c.x + Math.cos(a) * rad * 1.3)},${r1(c.y + Math.sin(a) * rad)}`);
      }
      out.push(<path key={`${ci}-${k}`} d={`M${pts.join(" L")}Z`} fill="none" stroke="currentColor" strokeWidth={k % 4 === 0 ? 1.4 : 0.7} />);
    }
  });
  return <g>{out}</g>;
};

export const motifs: Record<Motif, Draw> = { rings, halftone, iso, frames, lines, bars, graph, waves, contour };

export function SkillCover({ slug, category, className, label }: { slug: string; category: CategorySlug; className?: string; label?: string }) {
  const seed = hash(slug);
  const id = `c${seed.toString(36)}`;
  const draw = motifs[motifFor[category] ?? "rings"];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={cn("block h-auto w-full text-fg", className)}
      style={{ ["--cover-bg" as string]: "var(--card, #fbfaf6)" }} role="img" aria-label={label ?? "Generated cover"} preserveAspectRatio="xMidYMid slice">
      <rect width={W} height={H} fill="var(--cover-bg)" />
      <clipPath id={`${id}-clip`}>
        <rect width={W} height={H} />
      </clipPath>
      <g clipPath={`url(#${id}-clip)`}>{draw(rng(seed), id, category)}</g>
    </svg>
  );
}
