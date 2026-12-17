import { ImageResponse } from "next/og";
import { site, PRICE_LABEL } from "./config";

export const ogSize = { width: 1200, height: 630 };

export function ogImage({ eyebrow, title, subtitle, colors = ["#a78bfa", "#22d3ee"] }: { eyebrow: string; title: string; subtitle: string; colors?: [string, string] }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#050507", color: "#f2f2f7", padding: 72, fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 620, height: 620, borderRadius: 9999, background: `radial-gradient(circle, ${colors[0]}88, ${colors[1]}22 55%, transparent 70%)`, display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`, display: "flex" }} />
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ fontSize: 26, color: colors[0], textTransform: "uppercase", letterSpacing: 4 }}>{eyebrow}</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, marginTop: 16, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 30, color: "#a1a1b5", marginTop: 24, lineHeight: 1.35 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#a1a1b5" }}>
          <span>Claude Skill · SKILL.md package</span>
          <span style={{ color: "#fff", fontWeight: 700 }}>{PRICE_LABEL}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
