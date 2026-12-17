import { ImageResponse } from "next/og";
import { site, PRICE_LABEL } from "./config";

export const ogSize = { width: 1200, height: 630 };

export function ogImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f4f3ee", color: "#0c0c0b", padding: 72, fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          {site.name}.
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ fontSize: 24, color: "#6e6e6e", textTransform: "uppercase", letterSpacing: 3 }}>{eyebrow}</div>
          <div style={{ fontSize: 84, fontWeight: 600, lineHeight: 1, marginTop: 20, letterSpacing: -4 }}>{title}</div>
          <div style={{ fontSize: 32, color: "#6e6e6e", marginTop: 28, lineHeight: 1.3 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#6e6e6e", borderTop: "2px solid #0c0c0b", paddingTop: 20 }}>
          <span>Claude Skill · SKILL.md package</span>
          <span style={{ color: "#000", fontWeight: 600 }}>{PRICE_LABEL}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
