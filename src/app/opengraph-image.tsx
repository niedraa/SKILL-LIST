import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/lib/config";

export const alt = `${site.name} — ${site.tagline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "The workshop for Claude Skills", title: "Teach Claude any craft.", subtitle: "SEO, AEO, Blender, Figma, books, code and more — expert skills for every task." });
}
