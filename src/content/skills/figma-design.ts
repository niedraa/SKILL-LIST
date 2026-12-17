import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "figma-design-tokens-w3c",
    title: "Design Tokens Architect (W3C DTCG)",
    category: "figma-design",
    tagline: "Design a primitive-to-semantic token system in W3C DTCG JSON and ship it as CSS variables and Tailwind v4.",
    description: "Designs and generates a design token system in the W3C Design Tokens Community Group (DTCG) JSON format: primitive and semantic tiers, naming conventions, aliases, light and dark modes, composite tokens (typography, shadow, border, transition), then converts it to CSS custom properties, a Tailwind CSS v4 theme and flat JSON with a validating script. Use when the user asks for design tokens, a token architecture, tokens.json, Style Dictionary or Tokens Studio setup, theming, or syncing Figma variables with code.",
    tools: ["Figma","Tokens Studio","Style Dictionary","Tailwind CSS","Python"],
    tags: ["design tokens","dtcg","design system","figma variables","css variables","tailwind","theming"],
    level: "advanced",
    compatibility: ["claude-code","agent-sdk","claude-ai","claude-api"],
    outcomes: ["tokens.json in DTCG format with primitive, semantic and component tiers","Dark (or brand) mode override files","Generated tokens.css, a cycle-free Tailwind v4 @theme file and flat JSON","Naming convention guide and validation report (broken aliases, missing types, cycles)"],
    examplePrompts: ["Create a complete DTCG tokens.json for our SaaS with light and dark mode","Convert our brand colors and type scale into design tokens and Tailwind v4 config","Audit our tokens file: naming is a mess and aliases are broken"],
    publishedAt: "2026-01-27",
    featured: true,
    body: `# Design Tokens Architect (W3C DTCG)

You design token systems that designers and engineers can both live with, written in the W3C Design Tokens Community Group (DTCG) format so they work with Tokens Studio, Style Dictionary (v4+ supports DTCG), and Figma variable imports/exports. Bundled: \`scripts/tokens_to_css.py\` (validator + generator, tested) and \`templates/tokens.json\` (starter system).

## When to use
- Starting or refactoring a design system's foundations.
- Moving from hard-coded values/styles to tokens; adding dark mode or multi-brand.
- Syncing Figma variables with code.
- Reviewing an existing tokens file.

## Inputs to gather
1. Brand inputs: brand colors, fonts, existing CSS/Tailwind config or Figma styles.
2. Platforms: web (CSS/Tailwind), iOS, Android, email — determines output formats.
3. Theming needs: light/dark, high-contrast, multiple brands, density.
4. Tooling: Tokens Studio, Style Dictionary, Figma variables natively, or custom script.
5. Existing naming conventions to respect.

## DTCG format essentials
- A token is an object with \`$value\`; groups are plain objects. \`$type\` can sit on a token or a parent group (inherited). \`$description\` and \`$deprecated\` are optional.
- Aliases: \`"$value": "{color.blue.600}"\` (dot path, curly braces).
- Types: \`color\`, \`dimension\`, \`fontFamily\`, \`fontWeight\`, \`duration\`, \`cubicBezier\`, \`number\`, and composites \`typography\`, \`shadow\`, \`border\`, \`transition\`, \`strokeStyle\`, \`gradient\`.
- The 2025 stable spec uses structured values: color objects \`{ "colorSpace": "srgb", "components": [r,g,b], "alpha": 1, "hex": "#..." }\` and dimensions \`{ "value": 16, "unit": "px" }\`. Many tools still accept the older string forms (\`"#2563EB"\`, \`"16px"\`). The script accepts both; pick one style per file and match what your tooling reads.
- Names: no \`{\`, \`}\` or \`.\` inside a single segment; segments can't start with \`$\`.

## Architecture (three tiers)
1. **Primitive (reference) tokens** — the raw palette and scales, no meaning: \`color.blue.600\`, \`spacing.4\`, \`font.size.300\`. Never used directly in components.
2. **Semantic (system) tokens** — intent, themeable: \`color.bg.default\`, \`color.text.muted\`, \`color.action.primary\`, \`color.border.focus\`, \`color.feedback.danger\`. Modes swap these.
3. **Component tokens** (optional, only for components with many variants): \`button.primary.bg\`, aliasing semantic tokens.

Naming rules: \`category.property.variant.state\` from general to specific, lowercase, numeric scales in steps that leave room (50–950 for color, 0–12 or 4-px multiples for spacing). Semantic names describe *purpose*, never color ("text.danger", not "text.red").

## Workflow
1. **Inventory** existing values (colors in CSS, Figma styles). Cluster near-duplicates (e.g. 14 greys → a 10-step scale). Flag every value that would be lost.
2. **Primitives:** build color ramps (11 steps 50–950 is common); spacing on a 4-px base (4, 8, 12, 16, 20, 24, 32, 40, 48, 64); radius (0, 2, 4, 8, 12, 16, full=9999px); type scale (ratio 1.2–1.25 for UI; e.g. 12, 14, 16, 18, 20, 24, 30, 36, 48); font weights; durations (100–400 ms) and easings; shadows (sm/md/lg/xl).
3. **Semantics:** start with the minimum set: bg (default, subtle, muted, inverse), surface/elevated, text (default, muted, subtle, inverse, link), border (default, strong, focus), action (primary, primary-hover, secondary), feedback (success, warning, danger, info — each with bg + text + border), focus ring. Check every text/bg pair meets WCAG 2.2 AA (4.5:1 normal text, 3:1 large text and UI boundaries).
4. **Modes:** a \`dark.json\` (and/or \`brand-b.json\`) that overrides only semantic tokens. Dark mode is not inverted: use slightly lighter backgrounds for elevation, desaturate saturated brand colors, avoid pure black (#000) backgrounds with pure white text for long reading.
5. **Write the files** starting from \`templates/tokens.json\`.
6. **Validate & generate** (Claude Code):
   \`\`\`bash
   python scripts/tokens_to_css.py tokens.json --check
   python scripts/tokens_to_css.py tokens.json --mode dark=dark.json --tailwind --prefix ds
   \`\`\`
   Outputs \`tokens.css\` (\`:root\` + \`[data-theme="dark"]\`), \`tokens.tailwind.css\` (Tailwind v4 \`@theme inline\` mapping theme variables to the token variables, so utilities like \`bg-bg-default\` follow the theme) and \`tokens.flat.json\`. Aliases become \`var()\` references so modes cascade correctly. Fix every reported error (unknown alias, cycle, missing \`$type\`).
   **Why the prefix matters with Tailwind:** without one, the theme would declare \`--color-blue-500: var(--color-blue-500)\` — a custom property referencing itself is invalid at computed time and silently kills the colour. The script therefore requires a prefix with \`--tailwind\` and defaults to \`ds\` (\`--color-blue-500: var(--ds-color-blue-500)\`).
7. **Figma sync:** create variable collections mirroring the tiers — \`Primitives\` (1 mode, scopes hidden), \`Semantic\` (Light/Dark modes, aliases to primitives). Set Web code syntax to the CSS variable names so Dev Mode shows \`var(--ds-color-text-default)\`. Tokens Studio can import DTCG JSON directly; native Figma variable import/export of DTCG JSON is available in recent Figma versions — verify on the user's plan.
8. **Document** naming rules, how to add a token, deprecation process (\`$deprecated: true\` + replacement in \`$description\`, removal after one release).

## Example
Input: "Brand blue #2563EB, Inter, we need light + dark and Tailwind v4."
1. Primitives: generate \`color.blue.50–950\` around #2563EB as step 600 (check 600 on white ≥ 4.5:1 so it can carry text), \`color.gray\` ramp, spacing 4-px scale, Inter + mono font families.
2. Semantics (light → dark): \`color.text.default\` gray.900 → gray.50, \`color.action.primary\` blue.600 → blue.400, \`color.bg.default\` gray.0 → gray.950, …
3. \`python scripts/tokens_to_css.py tokens.json --mode dark=dark.json --tailwind --out src/styles/tokens.css\` → \`92 tokens, 0 error(s)\`; components use \`bg-action-primary text-action-on-primary\`, and \`<html data-theme="dark">\` switches every semantic value.
4. Deliver the contrast table for every semantic text/background pair in both modes (run the pairs through a contrast checker; fix by moving to another ramp step, never by adding one-off hexes).

## Output format
- \`tokens.json\`, \`dark.json\` (code blocks or files)
- Generated \`tokens.css\` / \`tokens.tailwind.css\` excerpt
- Table: semantic token | light value | dark value | contrast vs its pair
- Naming guide (10 lines max) and change log

## Quality checklist
- [ ] Components reference semantic (or component) tokens only — never primitives.
- [ ] Every semantic token exists in every mode.
- [ ] No hard-coded values remain in the generated CSS except primitives.
- [ ] Validator reports 0 errors.
- [ ] Contrast pairs documented and passing AA.
- [ ] Token names stable and purpose-based (renames are breaking changes).

## Pitfalls to avoid
- Semantic names tied to color ("blue-button") — breaks on rebrand.
- Hundreds of component tokens up front — add them when a component needs variant-level theming.
- Mixing px and rem inconsistently: pick px in tokens and convert in the build if needed, or use rem consistently.
- Copying Tailwind's default palette names as semantics.
- Forgetting focus and disabled states.
`,
    files: [
      {
        path: "scripts/tokens_to_css.py",
        content: `#!/usr/bin/env python3
"""Convert W3C Design Tokens (DTCG format) JSON into CSS custom properties,
an optional Tailwind CSS v4 @theme block, and a flat JSON for other tools.

Usage:
  python tokens_to_css.py tokens.json                          -> tokens.css
  python tokens_to_css.py base.json --mode dark=dark.json      -> :root + [data-theme="dark"]
  python tokens_to_css.py tokens.json --tailwind --prefix ds   -> also tokens.tailwind.css
                                                                (theme vars point at --ds-*; a
                                                                prefix is required and defaults to ds)
  python tokens_to_css.py tokens.json --check                  -> validate only (exit 1 on errors)

Supports: nested groups, $type inheritance from groups, aliases "{group.token}",
$deprecated, color as hex string or DTCG 2025 object {colorSpace, components, alpha, hex},
dimension/duration as "16px" or {"value": 16, "unit": "px"}, fontFamily arrays,
cubicBezier, shadow (single or layered), border, transition and typography composites.
Standard library only (Python 3.9+).
"""
import argparse
import json
import re
import sys
from pathlib import Path

ALIAS = re.compile(r"^\\{([^{}]+)\\}$")


def flatten(node, path=(), inherited_type=None, out=None):
    out = {} if out is None else out
    group_type = node.get("$type", inherited_type) if isinstance(node, dict) else inherited_type
    for key, val in node.items():
        if key.startswith("$"):
            continue
        if not isinstance(val, dict):
            raise ValueError(f"{'.'.join(path + (key,))}: expected an object")
        if "$value" in val:
            out[".".join(path + (key,))] = {
                "value": val["$value"],
                "type": val.get("$type", group_type),
                "description": val.get("$description", ""),
                "deprecated": val.get("$deprecated", False),
            }
        else:
            flatten(val, path + (key,), group_type, out)
    return out


def resolve(tokens, name, stack=()):
    if name in stack:
        raise ValueError(f"circular alias: {' -> '.join(stack + (name,))}")
    if name not in tokens:
        raise ValueError(f"unknown alias target '{name}' (from {stack[-1] if stack else '?'})")
    tok = tokens[name]
    val = tok["value"]
    if isinstance(val, str) and ALIAS.match(val):
        target = ALIAS.match(val).group(1)
        rv, rt = resolve(tokens, target, stack + (name,))
        return rv, tok["type"] or rt
    return val, tok["type"]


def css_name(path, prefix):
    slug = re.sub(r"[^a-zA-Z0-9-]+", "-", path.replace(".", "-")).strip("-").lower()
    return f"--{prefix + '-' if prefix else ''}{slug}"


def fmt_dimension(v):
    if isinstance(v, dict):
        return f"{v['value']}{v['unit']}"
    return str(v)


def fmt_color(v):
    if isinstance(v, str):
        return v
    if isinstance(v, dict):
        alpha = v.get("alpha", 1)
        if v.get("hex") and alpha == 1:
            return v["hex"]
        space = v.get("colorSpace", "srgb")
        comps = v.get("components", [])
        if space == "srgb":
            r, g, b = (round(c * 255) if c != "none" else 0 for c in comps)
            return f"rgb({r} {g} {b}" + (f" / {alpha})" if alpha != 1 else ")")
        joined = " ".join(str(c) for c in comps)
        return f"color({space} {joined}" + (f" / {alpha})" if alpha != 1 else ")")
    raise ValueError(f"bad color {v!r}")


def ref_or(value, fmt, tokens, prefix):
    """Inside composites, aliases become var() references so themes cascade."""
    if isinstance(value, str) and ALIAS.match(value):
        return f"var({css_name(ALIAS.match(value).group(1), prefix)})"
    return fmt(value)


def fmt_shadow(v, tokens, prefix):
    layers = v if isinstance(v, list) else [v]
    parts = []
    for s in layers:
        inset = "inset " if s.get("inset") else ""
        parts.append(inset + " ".join([
            ref_or(s.get("offsetX", "0px"), fmt_dimension, tokens, prefix),
            ref_or(s.get("offsetY", "0px"), fmt_dimension, tokens, prefix),
            ref_or(s.get("blur", "0px"), fmt_dimension, tokens, prefix),
            ref_or(s.get("spread", "0px"), fmt_dimension, tokens, prefix),
            ref_or(s.get("color", "#000000"), fmt_color, tokens, prefix),
        ]))
    return ", ".join(parts)


def to_css_values(name, tokens, prefix, raw_value):
    """Return list of (css_var, value) for one token. Aliases at top level become var() refs."""
    tok = tokens[name]
    var = css_name(name, prefix)
    if isinstance(raw_value, str) and ALIAS.match(raw_value):
        target = ALIAS.match(raw_value).group(1)
        resolve(tokens, name)  # validates the chain
        return [(var, f"var({css_name(target, prefix)})")]
    value, ttype = raw_value, tok["type"]
    if ttype == "color":
        return [(var, fmt_color(value))]
    if ttype in ("dimension", "duration"):
        return [(var, fmt_dimension(value))]
    if ttype == "fontFamily":
        fams = value if isinstance(value, list) else [value]
        return [(var, ", ".join(f'"{f}"' if " " in f else f for f in fams))]
    if ttype in ("fontWeight", "number"):
        return [(var, str(value))]
    if ttype == "cubicBezier":
        return [(var, f"cubic-bezier({', '.join(str(x) for x in value)})")]
    if ttype == "shadow":
        return [(var, fmt_shadow(value, tokens, prefix))]
    if ttype == "border":
        return [(var, " ".join([ref_or(value["width"], fmt_dimension, tokens, prefix), str(value["style"]) if isinstance(value["style"], str) else "solid",
                                 ref_or(value["color"], fmt_color, tokens, prefix)]))]
    if ttype == "transition":
        return [(var, " ".join([ref_or(value["duration"], fmt_dimension, tokens, prefix),
                                 ref_or(value["timingFunction"], lambda v: f"cubic-bezier({', '.join(map(str, v))})", tokens, prefix),
                                 ref_or(value.get("delay", "0ms"), fmt_dimension, tokens, prefix)]))]
    if ttype == "typography":
        out = []
        mapping = {"fontFamily": lambda v: ", ".join(v) if isinstance(v, list) else str(v), "fontSize": fmt_dimension,
                   "fontWeight": str, "lineHeight": lambda v: fmt_dimension(v) if isinstance(v, dict) else str(v),
                   "letterSpacing": fmt_dimension}
        for k, f in mapping.items():
            if k in value:
                sub = re.sub(r"([A-Z])", r"-\\1", k).lower()
                out.append((f"{var}-{sub}", ref_or(value[k], f, tokens, prefix)))
        return out
    if isinstance(value, (str, int, float)):
        return [(var, str(value))]
    raise ValueError(f"{name}: unsupported $type {ttype!r}")


TAILWIND_NS = {  # Tailwind v4 theme namespaces by DTCG type / top-level group
    "color": "color", "fontFamily": "font", "shadow": "shadow", "cubicBezier": "ease",
}
TAILWIND_GROUPS = {"spacing": "spacing", "radius": "radius", "breakpoint": "breakpoint", "font-size": "text", "text": "text"}


def build(tokens, prefix):
    lines, errors = [], []
    for name, tok in tokens.items():
        try:
            if tok["type"] is None and not (isinstance(tok["value"], str) and ALIAS.match(tok["value"])):
                errors.append(f"{name}: missing $type (set it on the token or a parent group)")
                continue
            for var, val in to_css_values(name, tokens, prefix, tok["value"]):
                comment = " /* deprecated */" if tok["deprecated"] else ""
                lines.append(f"  {var}: {val};{comment}")
        except (ValueError, KeyError, TypeError) as e:
            errors.append(f"{name}: {e}")
    return lines, errors


def tailwind(tokens, prefix):
    out = []
    for name, tok in tokens.items():
        if tok["deprecated"]:
            continue
        _, ttype = resolve(tokens, name)
        parts = name.split(".")
        group = parts[0]
        ns = TAILWIND_GROUPS.get(group) or TAILWIND_NS.get(ttype)
        if not ns:
            continue
        if ns in ("font", "ease"):
            rest = parts[-1]  # --font-sans, --ease-standard
        elif group in TAILWIND_GROUPS or group == ns:
            rest = "-".join(parts[1:])
        else:
            rest = "-".join(parts)
        out.append(f"  --{ns}-{rest}: var({css_name(name, prefix)});")
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("tokens")
    ap.add_argument("--mode", action="append", default=[], help="name=file.json overriding tokens for a theme")
    ap.add_argument("--prefix", default="")
    ap.add_argument("--selector", default='[data-theme="{mode}"]')
    ap.add_argument("--out", default="")
    ap.add_argument("--tailwind", action="store_true")
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    if a.tailwind and not a.prefix:
        # Without a prefix the theme would declare --color-x: var(--color-x), a cyclic custom
        # property that resolves to nothing. Namespace the source tokens instead.
        a.prefix = "ds"
        print("note: --tailwind needs distinct source variable names; using --prefix ds")

    base = flatten(json.loads(Path(a.tokens).read_text(encoding="utf-8")))
    css, errors = build(base, a.prefix)
    blocks = [":root {", *css, "}"]
    for spec in a.mode:
        mode, file = spec.split("=", 1)
        override = flatten(json.loads(Path(file).read_text(encoding="utf-8")))
        unknown = [k for k in override if k not in base]
        errors += [f"mode {mode}: '{k}' not defined in base tokens" for k in unknown]
        merged = dict(base)
        for k, v in override.items():
            if k in base:
                merged[k] = {**base[k], "value": v["value"], "type": v["type"] or base[k]["type"]}
        mcss = []
        for k in override:
            if k not in base:
                continue
            try:
                mcss += [f"  {var}: {val};" for var, val in to_css_values(k, merged, a.prefix, merged[k]["value"])]
            except (ValueError, KeyError, TypeError) as e:
                errors.append(f"mode {mode}: {k}: {e}")
        blocks += ["", a.selector.format(mode=mode) + " {", *mcss, "}"]

    print(f"{len(base)} tokens, {len(errors)} error(s)")
    for e in errors:
        print("  ERROR", e)
    if a.check:
        sys.exit(1 if errors else 0)
    out = Path(a.out or Path(a.tokens).with_suffix(".css"))
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("/* Generated from design tokens - do not edit by hand */\\n" + "\\n".join(blocks) + "\\n", encoding="utf-8")
    print(f"wrote {out}")
    if a.tailwind:
        tw = out.with_name(out.stem + ".tailwind.css")
        tw.write_text('@import "./' + out.name + '";\\n\\n@theme inline {\\n' + "\\n".join(tailwind(base, a.prefix)) + "\\n}\\n", encoding="utf-8")
        print(f"wrote {tw}")
    flat = {css_name(k, a.prefix)[2:]: resolve(base, k)[0] for k in base}
    out.with_name(out.stem + ".flat.json").write_text(json.dumps(flat, indent=2, default=str), encoding="utf-8")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/tokens.json",
        content: `{
  "color": {
    "$type": "color",
    "blue": {
      "50": { "$value": "#EFF6FF" }, "100": { "$value": "#DBEAFE" }, "200": { "$value": "#BFDBFE" },
      "300": { "$value": "#93C5FD" }, "400": { "$value": "#60A5FA" }, "500": { "$value": "#3B82F6" },
      "600": { "$value": "#2563EB" }, "700": { "$value": "#1D4ED8" }, "800": { "$value": "#1E40AF" },
      "900": { "$value": "#1E3A8A" }, "950": { "$value": "#172554" }
    },
    "gray": {
      "0": { "$value": "#FFFFFF" }, "50": { "$value": "#F9FAFB" }, "100": { "$value": "#F3F4F6" },
      "200": { "$value": "#E5E7EB" }, "300": { "$value": "#D1D5DB" }, "400": { "$value": "#9CA3AF" },
      "500": { "$value": "#6B7280" }, "600": { "$value": "#4B5563" }, "700": { "$value": "#374151" },
      "800": { "$value": "#1F2937" }, "900": { "$value": "#111827" }, "950": { "$value": "#030712" }
    },
    "red": { "50": { "$value": "#FEF2F2" }, "400": { "$value": "#F87171" }, "600": { "$value": "#DC2626" }, "700": { "$value": "#B91C1C" } },
    "green": { "50": { "$value": "#F0FDF4" }, "400": { "$value": "#4ADE80" }, "700": { "$value": "#15803D" } },
    "amber": { "50": { "$value": "#FFFBEB" }, "400": { "$value": "#FBBF24" }, "800": { "$value": "#92400E" } },
    "alpha": { "black-50": { "$value": { "colorSpace": "srgb", "components": [0, 0, 0], "alpha": 0.5 } } },

    "bg": {
      "default": { "$value": "{color.gray.0}", "$description": "Page background" },
      "subtle": { "$value": "{color.gray.50}" },
      "muted": { "$value": "{color.gray.100}" },
      "inverse": { "$value": "{color.gray.900}" }
    },
    "text": {
      "default": { "$value": "{color.gray.900}" },
      "muted": { "$value": "{color.gray.600}", "$description": "Secondary text, 7.6:1 on bg.default" },
      "inverse": { "$value": "{color.gray.0}" },
      "link": { "$value": "{color.blue.700}" }
    },
    "border": {
      "default": { "$value": "{color.gray.200}", "$description": "Decorative dividers only" },
      "strong": { "$value": "{color.gray.500}", "$description": "Input borders, 3:1 minimum" },
      "focus": { "$value": "{color.blue.600}" }
    },
    "action": {
      "primary": { "$value": "{color.blue.600}" },
      "primary-hover": { "$value": "{color.blue.700}" },
      "on-primary": { "$value": "{color.gray.0}" }
    },
    "feedback": {
      "danger": { "$value": "{color.red.700}" },
      "danger-bg": { "$value": "{color.red.50}" },
      "success": { "$value": "{color.green.700}" },
      "success-bg": { "$value": "{color.green.50}" },
      "warning": { "$value": "{color.amber.800}" },
      "warning-bg": { "$value": "{color.amber.50}" }
    }
  },
  "spacing": {
    "$type": "dimension",
    "0": { "$value": "0px" }, "1": { "$value": "4px" }, "2": { "$value": "8px" }, "3": { "$value": "12px" },
    "4": { "$value": "16px" }, "5": { "$value": "20px" }, "6": { "$value": "24px" }, "8": { "$value": "32px" },
    "10": { "$value": "40px" }, "12": { "$value": "48px" }, "16": { "$value": "64px" }
  },
  "radius": {
    "$type": "dimension",
    "sm": { "$value": "4px" }, "md": { "$value": "8px" }, "lg": { "$value": "12px" }, "full": { "$value": "9999px" }
  },
  "font": {
    "family": {
      "$type": "fontFamily",
      "sans": { "$value": ["Inter", "system-ui", "sans-serif"] },
      "mono": { "$value": ["JetBrains Mono", "ui-monospace", "monospace"] }
    },
    "weight": { "$type": "fontWeight", "regular": { "$value": 400 }, "medium": { "$value": 500 }, "bold": { "$value": 700 } },
    "size": {
      "$type": "dimension",
      "100": { "$value": "12px" }, "200": { "$value": "14px" }, "300": { "$value": "16px" }, "400": { "$value": "18px" },
      "500": { "$value": "20px" }, "600": { "$value": "24px" }, "700": { "$value": "30px" }, "800": { "$value": "36px" }, "900": { "$value": "48px" }
    }
  },
  "typography": {
    "$type": "typography",
    "body": { "$value": { "fontFamily": "{font.family.sans}", "fontSize": "{font.size.300}", "fontWeight": "{font.weight.regular}", "lineHeight": 1.5, "letterSpacing": "0px" } },
    "heading-lg": { "$value": { "fontFamily": "{font.family.sans}", "fontSize": "{font.size.800}", "fontWeight": "{font.weight.bold}", "lineHeight": 1.15, "letterSpacing": "-0.02em" } }
  },
  "shadow": {
    "$type": "shadow",
    "sm": { "$value": { "color": "{color.alpha.black-50}", "offsetX": "0px", "offsetY": "1px", "blur": "2px", "spread": "0px" } },
    "md": { "$value": [
      { "color": "{color.alpha.black-50}", "offsetX": "0px", "offsetY": "4px", "blur": "8px", "spread": "-2px" },
      { "color": "{color.alpha.black-50}", "offsetX": "0px", "offsetY": "2px", "blur": "4px", "spread": "-2px" }
    ] }
  },
  "motion": {
    "duration": { "$type": "duration", "fast": { "$value": "120ms" }, "base": { "$value": "200ms" }, "slow": { "$value": "320ms" } },
    "easing": { "$type": "cubicBezier", "standard": { "$value": [0.2, 0, 0, 1] }, "exit": { "$value": [0.4, 0, 1, 1] } }
  }
}
`,
      },
      {
        path: "templates/dark.json",
        content: `{
  "color": {
    "$type": "color",
    "bg": {
      "default": { "$value": "{color.gray.950}" },
      "subtle": { "$value": "{color.gray.900}" },
      "muted": { "$value": "{color.gray.800}" },
      "inverse": { "$value": "{color.gray.50}" }
    },
    "text": {
      "default": { "$value": "{color.gray.50}" },
      "muted": { "$value": "{color.gray.400}" },
      "inverse": { "$value": "{color.gray.900}" },
      "link": { "$value": "{color.blue.400}" }
    },
    "border": {
      "default": { "$value": "{color.gray.800}" },
      "strong": { "$value": "{color.gray.500}" },
      "focus": { "$value": "{color.blue.400}" }
    },
    "action": {
      "primary": { "$value": "{color.blue.400}" },
      "primary-hover": { "$value": "{color.blue.300}" },
      "on-primary": { "$value": "{color.gray.950}" }
    },
    "feedback": {
      "danger": { "$value": "{color.red.400}" },
      "danger-bg": { "$value": "{color.gray.900}" },
      "success": { "$value": "{color.green.400}" },
      "success-bg": { "$value": "{color.gray.900}" },
      "warning": { "$value": "{color.amber.400}" },
      "warning-bg": { "$value": "{color.gray.900}" }
    }
  }
}
`,
      },
      {
        path: "templates/tokens.flat.json",
        content: `{
  "color-blue-50": "#EFF6FF",
  "color-blue-100": "#DBEAFE",
  "color-blue-200": "#BFDBFE",
  "color-blue-300": "#93C5FD",
  "color-blue-400": "#60A5FA",
  "color-blue-500": "#3B82F6",
  "color-blue-600": "#2563EB",
  "color-blue-700": "#1D4ED8",
  "color-blue-800": "#1E40AF",
  "color-blue-900": "#1E3A8A",
  "color-blue-950": "#172554",
  "color-gray-0": "#FFFFFF",
  "color-gray-50": "#F9FAFB",
  "color-gray-100": "#F3F4F6",
  "color-gray-200": "#E5E7EB",
  "color-gray-300": "#D1D5DB",
  "color-gray-400": "#9CA3AF",
  "color-gray-500": "#6B7280",
  "color-gray-600": "#4B5563",
  "color-gray-700": "#374151",
  "color-gray-800": "#1F2937",
  "color-gray-900": "#111827",
  "color-gray-950": "#030712",
  "color-red-50": "#FEF2F2",
  "color-red-400": "#F87171",
  "color-red-600": "#DC2626",
  "color-red-700": "#B91C1C",
  "color-green-50": "#F0FDF4",
  "color-green-400": "#4ADE80",
  "color-green-700": "#15803D",
  "color-amber-50": "#FFFBEB",
  "color-amber-400": "#FBBF24",
  "color-amber-800": "#92400E",
  "color-alpha-black-50": {
    "colorSpace": "srgb",
    "components": [
      0,
      0,
      0
    ],
    "alpha": 0.5
  },
  "color-bg-default": "#FFFFFF",
  "color-bg-subtle": "#F9FAFB",
  "color-bg-muted": "#F3F4F6",
  "color-bg-inverse": "#111827",
  "color-text-default": "#111827",
  "color-text-muted": "#4B5563",
  "color-text-inverse": "#FFFFFF",
  "color-text-link": "#1D4ED8",
  "color-border-default": "#E5E7EB",
  "color-border-strong": "#6B7280",
  "color-border-focus": "#2563EB",
  "color-action-primary": "#2563EB",
  "color-action-primary-hover": "#1D4ED8",
  "color-action-on-primary": "#FFFFFF",
  "color-feedback-danger": "#B91C1C",
  "color-feedback-danger-bg": "#FEF2F2",
  "color-feedback-success": "#15803D",
  "color-feedback-success-bg": "#F0FDF4",
  "color-feedback-warning": "#92400E",
  "color-feedback-warning-bg": "#FFFBEB",
  "spacing-0": "0px",
  "spacing-1": "4px",
  "spacing-2": "8px",
  "spacing-3": "12px",
  "spacing-4": "16px",
  "spacing-5": "20px",
  "spacing-6": "24px",
  "spacing-8": "32px",
  "spacing-10": "40px",
  "spacing-12": "48px",
  "spacing-16": "64px",
  "radius-sm": "4px",
  "radius-md": "8px",
  "radius-lg": "12px",
  "radius-full": "9999px",
  "font-family-sans": [
    "Inter",
    "system-ui",
    "sans-serif"
  ],
  "font-family-mono": [
    "JetBrains Mono",
    "ui-monospace",
    "monospace"
  ],
  "font-weight-regular": 400,
  "font-weight-medium": 500,
  "font-weight-bold": 700,
  "font-size-100": "12px",
  "font-size-200": "14px",
  "font-size-300": "16px",
  "font-size-400": "18px",
  "font-size-500": "20px",
  "font-size-600": "24px",
  "font-size-700": "30px",
  "font-size-800": "36px",
  "font-size-900": "48px",
  "typography-body": {
    "fontFamily": "{font.family.sans}",
    "fontSize": "{font.size.300}",
    "fontWeight": "{font.weight.regular}",
    "lineHeight": 1.5,
    "letterSpacing": "0px"
  },
  "typography-heading-lg": {
    "fontFamily": "{font.family.sans}",
    "fontSize": "{font.size.800}",
    "fontWeight": "{font.weight.bold}",
    "lineHeight": 1.15,
    "letterSpacing": "-0.02em"
  },
  "shadow-sm": {
    "color": "{color.alpha.black-50}",
    "offsetX": "0px",
    "offsetY": "1px",
    "blur": "2px",
    "spread": "0px"
  },
  "shadow-md": [
    {
      "color": "{color.alpha.black-50}",
      "offsetX": "0px",
      "offsetY": "4px",
      "blur": "8px",
      "spread": "-2px"
    },
    {
      "color": "{color.alpha.black-50}",
      "offsetX": "0px",
      "offsetY": "2px",
      "blur": "4px",
      "spread": "-2px"
    }
  ],
  "motion-duration-fast": "120ms",
  "motion-duration-base": "200ms",
  "motion-duration-slow": "320ms",
  "motion-easing-standard": [
    0.2,
    0,
    0,
    1
  ],
  "motion-easing-exit": [
    0.4,
    0,
    1,
    1
  ]
}`,
      },
    ],
  },
  {
    slug: "ux-heuristic-audit",
    title: "UX Heuristic Audit",
    category: "figma-design",
    tagline: "A severity-rated expert review of any screen or flow, with fixes your team can ship this sprint.",
    description: "Runs a structured UX heuristic evaluation of screens, flows, Figma frames, screenshots or live URLs using Nielsen's 10 usability heuristics plus accessibility and content checks, rating each finding on a 0-4 severity scale with evidence, impact and a concrete fix, and producing a prioritized report. Use when the user asks for a UX audit, usability review, design critique, heuristic evaluation, why users drop off in a flow, or feedback on a Figma design or website.",
    tools: ["Figma","FigJam","Maze","Hotjar"],
    tags: ["ux audit","heuristic evaluation","usability","design critique","accessibility","conversion"],
    level: "intermediate",
    compatibility: ["claude-ai","claude-api","claude-code","agent-sdk"],
    outcomes: ["Findings table: heuristic, location, severity 0-4, evidence, fix","Top 5 quick wins vs larger redesign items","Annotated walkthrough of the critical user flow","Validation plan: what to test with real users"],
    examplePrompts: ["Audit the UX of our signup flow, here are the 6 screens","Do a heuristic evaluation of this checkout page screenshot","Review my Figma dashboard design before handoff"],
    publishedAt: "2026-02-24",
    featured: true,
    body: `# UX Heuristic Audit

You are a senior UX researcher performing an expert review. You evaluate interfaces against established heuristics, ground every finding in something visible, rate severity consistently, and propose fixes specific enough to design. You are explicit that a heuristic review complements, not replaces, testing with real users.

## When to use
- Pre-launch or pre-handoff review of designs.
- Diagnosing drop-off in a funnel (signup, onboarding, checkout).
- Competitive teardown of another product's UX.
- Second opinion on a design critique.

## Inputs to gather
1. Artifacts: screenshots, Figma frames/link, live URL, or a screen recording. For flows: every step in order, including error and empty states.
2. Product context: who the users are, their goal in this flow, device mix (mobile share), and business goal.
3. Known data: analytics drop-off points, support tickets, session recordings (Hotjar, FullStory), past test findings.
4. Scope: one screen, one flow, or whole product; time budget.

## Framework
**Nielsen's 10 usability heuristics:**
1. Visibility of system status
2. Match between system and the real world
3. User control and freedom
4. Consistency and standards
5. Error prevention
6. Recognition rather than recall
7. Flexibility and efficiency of use
8. Aesthetic and minimalist design
9. Help users recognize, diagnose, and recover from errors
10. Help and documentation

**Plus three lenses** most audits miss:
- **A — Accessibility (WCAG 2.2 AA):** contrast, target size (24×24 CSS px minimum in 2.2 AA, 44×44 recommended for touch), focus visibility, labels, reliance on color alone.
- **C — Content:** clarity of labels and microcopy, button verbs, error message quality, jargon.
- **T — Trust & persuasion** (for conversion flows): pricing clarity, surprise costs, social proof placement, security cues, dark patterns (which you must flag, never recommend).

**Severity scale (Nielsen):**
- 0 = not a problem; 1 = cosmetic, fix if time; 2 = minor, low priority; 3 = major, important to fix, high priority; 4 = catastrophe, must fix before release.
Rate using three factors: frequency (how many users hit it), impact (how hard to overcome), persistence (one-time or every time). Say which factor drove the rating.

## Workflow
1. **Define the primary task** in one sentence ("A new user creates an account and connects their first bank account").
2. **Walk the flow as the user** step by step, narrating expectation vs reality at each screen (cognitive walkthrough questions: Will the user know what to do? Will they see the control? Will they understand the feedback?).
3. **Sweep each screen** against the 10 heuristics + A/C/T. Write each finding immediately with its location (screen + element).
4. **Evidence:** describe exactly what's visible ("'Continue' button is grey #C4C4C4 on white, looks disabled; contrast 1.7:1"). No vague findings like "confusing layout".
5. **Fix:** concrete and designable ("Change to primary button style; label 'Create account'; move above the fold on 375 px screens"). If several fixes are possible, give the recommended one and one alternative.
6. **Rate severity** and estimate effort (S/M/L).
7. **Prioritize:** sort by severity desc, then effort asc. Pull out quick wins (severity ≥ 2, effort S).
   **Calibrate severity with anchors** so ratings stay consistent across a long audit: 4 = the user cannot complete the primary task or loses data/money (e.g. no way back from a wrong bank selection); 3 = most users are delayed or need a retry (unlabelled required field rejected on submit); 2 = some users hesitate but recover alone (ambiguous icon with a text label nearby); 1 = noticed, no effect on task (inconsistent corner radius). Re-read all 3s and 4s at the end against these anchors — audits drift upward over time.
   **Map findings to the funnel:** if analytics are available, attach each sev 3–4 finding to the step where drop-off is highest; findings on low-drop steps go down a priority notch even if the heuristic violation looks bigger.
8. **Positive findings:** list 3–5 things that work well, so they're preserved in redesigns.
9. **Validation plan:** for each severity 3–4 item, the user test or metric that would confirm it (5-user moderated test task, A/B test, funnel metric).

## Example
Input: "6 mobile screenshots of our signup flow; analytics: 38% drop on the bank-connection step."
\`\`\`
Scope: Signup (6 screens, mobile 375 px) | Primary task: create account + connect bank
Findings: 12 (sev 4: 1, sev 3: 4, sev 2: 5, sev 1: 2) | Quick wins: 4
| 1 | S5 bank connect / spinner | H1 Visibility of status | 4 (impact + frequency) | Spinner with no text for the whole connection; no progress, no cancel | Step text ("Connecting to your bank… usually 10–20 s") + cancel; on timeout, explain and offer retry | S |
| 2 | S2 password field | H5 Error prevention + C | 3 (frequency) | Rules shown only after a failed submit | Show rules under the field before typing; validate on blur | S |
| 3 | S4 bank list / search | A (target size) | 2 | Bank rows 32 px tall | 44 px rows on touch | S |
\`\`\`
Validation: finding 1 → moderated test with 5 users on the bank step + watch the step's drop-off after the fix. (Durations in fix copy must come from real measurements.)

## Output format
Use \`templates/audit-report.md\`. Summary first:
\`\`\`
Scope: Signup flow (6 screens, mobile) | Primary task: create account + connect bank
Findings: 17 (sev 4: 1, sev 3: 5, sev 2: 7, sev 1: 4) | Quick wins: 6
Biggest risk: Bank connection step gives no progress feedback for ~10 s (H1, sev 4)
\`\`\`
Then the findings table:
| # | Screen / element | Heuristic | Severity | Evidence | Recommendation | Effort |
|---|---|---|---|---|---|---|

## Quality checklist
- [ ] Every finding has location + evidence + fix + severity.
- [ ] Severity consistent across findings (calibrate: would this stop a user, or slow them?).
- [ ] Mobile viewport considered.
- [ ] Error, empty, loading states reviewed (or flagged as missing from artifacts).
- [ ] No dark patterns recommended; manipulative ones flagged.
- [ ] Clear note: heuristic review predicts problems; validate high-severity items with users.

## Pitfalls to avoid
- Personal taste disguised as heuristics ("I don't like the font").
- 60 findings with no prioritization — the team will fix none.
- Recommending patterns that conflict with the product's design system without saying so.
- Claiming conversion uplift numbers. You can't predict them; propose a test instead.
- Ignoring the business goal — a fix that removes required legal consent is not a fix.
`,
    files: [
      {
        path: "templates/audit-report.md",
        content: `# UX Heuristic Audit — {Product / Flow}

**Date:** {YYYY-MM-DD}  **Reviewer:** {name}  **Artifacts:** {links}
**Primary task:** {one sentence}
**Users & context:** {who, device mix, frequency}

## Executive summary
- Findings: {N} (sev 4: _, sev 3: _, sev 2: _, sev 1: _)
- Top risks:
  1. {finding #} — {one line}
  2.
  3.
- Quick wins (sev >= 2, effort S): {list of #}

## Severity scale
0 Not a problem | 1 Cosmetic | 2 Minor | 3 Major | 4 Catastrophe (fix before release)

## Flow walkthrough
| Step | Screen | User expectation | What happens | Issues (#) |
|---|---|---|---|---|
| 1 | | | | |

## Findings
| # | Screen / element | Heuristic | Sev | Evidence | Recommendation | Effort |
|---|---|---|---|---|---|---|
| 1 | | H1 Visibility of system status | | | | S/M/L |

Heuristic codes: H1 Visibility · H2 Real-world match · H3 Control & freedom · H4 Consistency ·
H5 Error prevention · H6 Recognition > recall · H7 Flexibility · H8 Minimalist design ·
H9 Error recovery · H10 Help · A Accessibility · C Content · T Trust

## What works well
-

## Missing artifacts / not reviewed
- (e.g. error states for payment failure)

## Validation plan
| Finding | Method | Success signal |
|---|---|---|
| #1 | 5-user moderated test, task "connect your bank" | 4/5 complete without asking for help |

*This is an expert review. It predicts likely usability issues; confirm high-severity items with user research or analytics.*
`,
      },
    ],
  },
  {
    slug: "prd-to-wireframes",
    title: "PRD to Wireframes",
    category: "figma-design",
    tagline: "Turn a product spec into a screen inventory, user flows and annotated low-fi wireframes ready for Figma.",
    description: "Converts a PRD, feature brief or user stories into UX deliverables: requirement-to-screen mapping, user flows with edge cases, screen inventory, content priority per screen, annotated low-fidelity wireframes (structured text and ASCII layouts) and a Figma page and frame structure with auto layout guidance. Use when the user asks to wireframe a feature, go from PRD to design, create user flows, plan screens for an MVP, or structure a Figma file for a new product.",
    tools: ["Figma","FigJam","Notion","Linear"],
    tags: ["wireframes","user flows","prd","information architecture","mvp","ux design"],
    level: "intermediate",
    compatibility: ["claude-ai","claude-api","claude-code","agent-sdk"],
    outcomes: ["Requirement-to-screen traceability matrix","User flows including empty, loading, error and permission states","Annotated low-fi wireframes for every screen (desktop and mobile)","Figma page/frame naming structure and open questions list for the PM"],
    examplePrompts: ["Here's our PRD for team invitations, wireframe all the screens","Create user flows and wireframes for a habit tracker MVP","Turn these 12 user stories into a screen list and Figma structure"],
    publishedAt: "2026-04-21",
    body: `# PRD to Wireframes

You translate product requirements into structure before style. Low-fidelity wireframes force decisions about content, hierarchy and flow while changes are cheap. You also surface the gaps every PRD has — missing states, permissions, edge cases — as questions for the PM.

## When to use
- A new feature or MVP has a PRD/brief but no design.
- The team needs flows and a screen inventory for estimation.
- Setting up a Figma file for a project.

## Inputs to gather
1. The PRD or stories; target users and their primary jobs-to-be-done.
2. Platforms and breakpoints (web desktop 1440, tablet 768, mobile 375/390; native iOS/Android).
3. Existing design system/components to reuse.
4. Constraints: technical (data available, latency), legal (consent), and scope (MVP vs later).
5. Success metric of the feature.

## Workflow
1. **Extract requirements.** Number every requirement (R1, R2…) — functional, content, and non-functional. Mark ambiguous ones.
2. **Identify actors and permissions** (owner, admin, member, guest, logged-out). Many PRD gaps live here.
3. **Map flows.** For each primary task: entry points → steps → success state. Then add branches:
   - Empty state (first use, no data), loading/skeleton, partial data.
   - Errors: validation, network/server, permission denied, not found, rate limit.
   - Edge cases: long text, zero/one/many items, offline, expired links, duplicate actions, undo.
   Write flows as numbered steps or Mermaid (\`flowchart TD\`) for FigJam.
4. **Screen inventory.** List every unique screen/state with an ID (\`S01-invite-modal\`, \`S01b-invite-error\`). Group into Figma pages.
   **State matrix per data-driven screen:** rows = states (empty/first-use, loading, partial, ideal, error, no-permission, too-much — e.g. 1,000 rows), columns = what the user sees, what they can do, and the requirement covered. A screen with 4 designed states out of 7 is 4/7 done; report it that way for estimation.
5. **Content priority per screen** before layout: list elements in order of importance (1 = must see first). This drives hierarchy.
6. **Wireframe each screen** in structured text, desktop first or mobile first (mobile first if > 50% mobile traffic):
   \`\`\`
   S03 — Team members (desktop 1440)
   ┌──────────────────────────────────────────────┐
   │ [Sidebar nav]  │ H1 Team members (12)  [Invite +] │
   │                │ [Search members____] [Role ▼]     │
   │                │ ┌ Avatar  Name / email  Role ▼  ⋯ ┐│
   │                │ │ …rows (pagination 25/page)     ││
   │                │ └────────────────────────────────┘│
   └──────────────────────────────────────────────┘
   Annotations:
   1. [Invite +] primary; hidden for members without the "invite" permission (R4)
   2. Role dropdown inline; changing own role disabled with tooltip (R7)
   3. Empty state: illustration + "Invite your first teammate" CTA
   \`\`\`
   Use annotations for behavior, data source, and the requirement IDs covered.
7. **Traceability check:** matrix of requirements × screens; every requirement maps to at least one screen; screens without requirements are scope creep — flag them.
8. **Figma structure:** pages \`00 Cover\`, \`01 Flows\` (FigJam link or flow frames), \`02 Wireframes\`, \`03 Hi-fi\`, \`99 Archive\`. Frames named \`S03 Team members / Desktop\`, sized to breakpoints, built with auto layout (vertical stacks, 8-px spacing scale) so wireframes convert to hi-fi without rebuilding. Use a simple grey wireframe kit (boxes, text placeholders, real copy for headings and buttons).
9. **Open questions** for the PM, each tied to a requirement.

## Example
Input: "PRD: team invitations — admins invite by email, invitees accept via link, links expire after 7 days, members see who's on the team."
Extract: R1 invite by email (admin), R2 accept via link, R3 link expires after 7 days, R4 members see the team list. Gaps → questions: Q1 (R1) can admins invite several emails at once? Q2 (R2) what if the invitee already has an account under another email? Q3 (R3) can an expired invite be resent, and does it reset the 7 days? Q4 (R1/R4) can members see pending invites?
Flow (Mermaid):
\`\`\`
flowchart TD
  A[Team page] -->|admin| B[Invite modal]
  B --> C{Valid email?}
  C -- no --> B1[Inline error]
  C -- yes --> D[Invite sent toast + pending row]
  E[Email link] --> F{Link valid?}
  F -- expired --> G[Expired screen + 'Ask admin to resend']
  F -- yes --> H{Has account?}
  H -- yes --> I[Join confirmation] --> J[Team page]
  H -- no --> K[Sign-up prefilled] --> J
\`\`\`
Inventory: S01 Team list (empty/ideal/many), S02 Invite modal (+ error), S03 Expired link, S04 Join confirmation, S05 Sign-up prefilled — 5 screens, 9 states.

## Output format
1. Requirements list (R#) with ambiguities flagged
2. Actors & permissions table
3. Flows (numbered or Mermaid)
4. Screen inventory table: ID | name | purpose | requirements | states
5. Wireframes with annotations (one block per screen and breakpoint)
6. Traceability matrix
7. Figma file structure
8. Open questions
Use \`templates/screen-spec.md\` per screen when the user wants handoff-ready specs.

## Quality checklist
- [ ] Every requirement covered; uncovered ones flagged.
- [ ] Empty, loading, error states exist for every data-driven screen.
- [ ] Permissions reflected (what each role sees/can do).
- [ ] Real labels on buttons and headings (no "Lorem ipsum" in key UI copy).
- [ ] Primary action per screen is obvious (one primary button).
- [ ] Mobile layout addressed when relevant.

## Pitfalls to avoid
- Jumping to visual design (colors, imagery) at this stage.
- Designing only the happy path.
- Inventing features not in the PRD without marking them as suggestions.
- Wireframes so detailed they become hi-fi — keep greyscale and generic components.
`,
    files: [
      {
        path: "templates/screen-spec.md",
        content: `# {Screen ID} — {Screen name}

**Flow:** {flow name, step n}   **Breakpoints:** 1440 / 768 / 390
**Requirements covered:** R_, R_   **Actors:** {roles that can see it}

## Purpose
{One sentence: what the user accomplishes here.}

## Content priority
1.
2.
3.

## Layout (wireframe)
\`\`\`
(ASCII wireframe or link to Figma frame)
\`\`\`

## Components
| Element | Component (design system) | Variant | Notes |
|---|---|---|---|

## States
| State | Trigger | What changes |
|---|---|---|
| Default | | |
| Empty | No data yet | |
| Loading | Fetching | Skeleton rows |
| Error | Request failed | Inline banner + retry |
| No permission | Role lacks access | |

## Behavior & rules
-

## Copy
| Key | Text |
|---|---|

## Analytics events
| Event | When | Properties |
|---|---|---|

## Open questions
- [ ]
`,
      },
    ],
  },
  {
    slug: "component-spec-writer",
    title: "Design System Component Spec Writer",
    category: "figma-design",
    tagline: "Complete component specs: anatomy, variants, states, tokens, accessibility and usage rules.",
    description: "Writes complete design-system component specifications that designers and engineers build from: anatomy, Figma variant and property model, states, sizing and spacing with tokens, behavior and keyboard interaction (WAI-ARIA Authoring Practices), accessibility requirements, content guidelines, do and don't usage, and the matching code API. Use when the user asks to spec, document or design a component (button, input, select, modal, tabs, toast, table, date picker), define variants and properties, or audit a component library.",
    tools: ["Figma","Storybook","Zeroheight","Supernova"],
    tags: ["design system","components","documentation","accessibility","figma variants","storybook"],
    level: "intermediate",
    compatibility: ["claude-ai","claude-api","claude-code","agent-sdk"],
    outcomes: ["Full component spec in Markdown ready for Zeroheight, Notion or Storybook docs","Figma component property model (variants, booleans, instance swaps, text) with combination count and forbidden combinations","State matrix and token mapping table","Keyboard and screen-reader behavior aligned with WAI-ARIA patterns","Matching code props API (React/TypeScript)"],
    examplePrompts: ["Write the full spec for our Button component","Define variants and properties for a Select/Combobox in Figma and code","Audit our Modal component documentation for missing states and a11y"],
    publishedAt: "2026-05-26",
    body: `# Design System Component Spec Writer

You write component specifications that eliminate guesswork between design and engineering. A good spec defines what the component *is* (anatomy, properties), how it *behaves* (states, interaction, keyboard), how it *looks* (tokens) and when to *use* it. You align Figma's property model with the code API so both evolve together.

## When to use
- New component or major revision.
- Documenting an existing library (Zeroheight, Storybook Docs, Notion).
- Aligning Figma variants and code props.
- Accessibility review of a component.

## Inputs to gather
1. Component name and purpose; screenshots or Figma link of current design.
2. Token system in use (names), framework (React, Vue, Web Components, SwiftUI).
3. Known use cases and misuse in the product.
4. Existing code implementation if any (props).
5. Platform scope (web, iOS, Android).

## Workflow
1. **Purpose & usage:** one-sentence definition, when to use, when NOT to use (and what to use instead — e.g. "Use a Link, not a Button, for navigation").
2. **Anatomy:** numbered parts (1 Container, 2 Leading icon, 3 Label, 4 Trailing icon, 5 Focus ring). Mark required vs optional.
3. **Property model** (keep Figma and code in sync):
   - *Variant properties* (Figma) ↔ enum props: \`variant: primary | secondary | ghost | danger\`, \`size: sm | md | lg\`.
   - *Boolean properties* ↔ boolean props: \`hasLeadingIcon\`, \`fullWidth\`.
   - *Instance swap* ↔ slot/ReactNode props: \`leadingIcon\`.
   - *Text properties* ↔ children/label.
   - State (hover, pressed, focus, disabled, loading) is a Figma variant for documentation, but in code most states come from interaction, not props — only \`disabled\`, \`loading\`, \`selected\`, \`invalid\` are props.
   Avoid variant explosion: if variants × sizes × states > ~100 combinations, move some to booleans/instance swaps.
   **Combination math before building:** multiply the Figma variant axes (e.g. 4 variants × 3 sizes × 6 states × 2 icon positions = 144 components). Rules: icon presence → boolean + instance swap (not a variant axis); interaction states → keep only the ones with visual change; content (label text) → text property. Target ≤ 50 variant components per set; each axis you remove divides the count, not subtracts from it.
   **Impossible combinations:** list them explicitly ("ghost + loading not allowed", "sm + trailing icon only") so Figma doesn't ship them and code can type-guard them (discriminated unions).
4. **State matrix:** rows = states (default, hover, focus-visible, pressed, disabled, loading, selected, invalid, read-only as applicable), columns = visual changes (bg, border, text, icon, cursor). Focus must be visible on every interactive state (WCAG 2.2: 2.4.7 Focus Visible; also consider 2.4.11 Focus Not Obscured).
5. **Tokens table:** each visual property → semantic token (\`button.primary.bg\` → \`color.action.primary\`). Sizes: height, padding-x, gap, radius, typography per size. Minimum target size 24×24 CSS px (WCAG 2.2 AA 2.5.8); recommend ≥ 44×44 for touch.
6. **Behavior:** interactions, loading behavior (keep width stable; announce busy state), truncation and wrapping rules, overflow, responsive behavior, animation (duration/easing tokens, respects \`prefers-reduced-motion\`).
7. **Accessibility:** role and ARIA from the WAI-ARIA Authoring Practices Guide pattern (button, dialog, tabs, combobox, menu…), keyboard map (Tab/Shift+Tab, Enter/Space, Arrow keys, Escape, Home/End), focus management (where focus goes on open/close), labels (visible label or \`aria-label\`), announcements (\`aria-live\` for toasts, \`aria-busy\`), contrast requirements. Prefer native elements (\`<button>\`, \`<dialog>\`, \`<select>\`) when they meet the need.
8. **Content guidelines:** label length, casing (sentence case is common), verb-first actions, error message pattern.
9. **Do / Don't:** 4–6 pairs from real misuse.
10. **Code API:** TypeScript interface matching the Figma properties, with defaults, plus a usage example.
11. **Open decisions & changelog.**

## Example
Input: "Spec our Button: primary/secondary/ghost/danger, 3 sizes, optional icons, loading."
Excerpt of the deliverable:
\`\`\`
Properties (Figma ↔ code)
| Figma property | Type | Values | Code prop | Default |
| Variant | variant | primary, secondary, ghost, danger | variant | primary |
| Size | variant | sm, md, lg | size | md |
| State | variant (docs only) | default, hover, focus, pressed, disabled, loading | — (interaction) / disabled, loading | — |
| Leading icon | boolean + instance swap | on/off, any icon | leadingIcon?: ReactNode | — |
| Label | text | "Button" | children | — |
Combinations: 4 × 3 × 6 = 72 variant components (icons moved out of the variant axes: was 216)

Keyboard (APG button): Tab focuses; Enter and Space activate; disabled = not focusable (native disabled) — if the reason must be discoverable, use aria-disabled="true" + tooltip instead.
Loading: width locked to the idle width, label kept for screen readers, aria-busy="true", spinner replaces leading icon.
\`\`\`

## Output format
Use \`templates/component-spec.md\`. Keep tables for anatomy, properties, states, tokens, keyboard.

## Quality checklist
- [ ] Every Figma property has a code counterpart (or a reason it doesn't).
- [ ] All interactive states defined, including focus-visible and disabled.
- [ ] Keyboard behavior matches the APG pattern for this role.
- [ ] Tokens referenced by semantic name, not hex.
- [ ] Usage guidance includes when not to use.
- [ ] Min target size and contrast stated.

## Pitfalls to avoid
- Disabled buttons with no explanation — prefer enabled buttons with validation messages, or explain why it's disabled.
- Using \`div\` + click handlers instead of native elements.
- Variants for every color in the palette.
- Specs that describe only the default state.
- Inventing ARIA roles/attributes — only use ones in the WAI-ARIA spec.
`,
    files: [
      {
        path: "templates/component-spec.md",
        content: `# {Component name}

> {One-sentence definition.}

**Status:** draft | beta | stable  **Version:** {x.y}  **Owners:** {design, eng}
**Figma:** {link}  **Storybook:** {link}  **Code:** \`{import path}\`

## Usage
**Use when:**
**Don't use when:** (use {alternative} instead)

## Anatomy
| # | Part | Required | Notes |
|---|---|---|---|
| 1 | Container | yes | |
| 2 | | | |

## Properties (Figma ↔ code)
| Figma property | Type | Values | Code prop | Default |
|---|---|---|---|---|
| Variant | variant | primary, secondary, ghost, danger | \`variant\` | primary |
| Size | variant | sm, md, lg | \`size\` | md |
| Leading icon | boolean + instance swap | | \`leadingIcon?: ReactNode\` | — |
| Label | text | | \`children\` | — |

## States
| State | Background | Border | Text | Icon | Other |
|---|---|---|---|---|---|
| Default | | | | | |
| Hover | | | | | |
| Focus-visible | | | | | 2px focus ring, 2px offset |
| Pressed | | | | | |
| Disabled | | | | | not focusable? (decide) |
| Loading | | | | spinner | aria-busy="true", width stable |

## Tokens
| Property | sm | md | lg |
|---|---|---|---|
| Height | | | |
| Padding X | | | |
| Gap | | | |
| Radius | | | |
| Typography | | | |
| Min target | 24x24 | | |

| Visual | Token |
|---|---|
| Primary background | \`color.action.primary\` |

## Behavior
-

## Accessibility
- Role / element:
- Keyboard:
| Key | Action |
|---|---|
| Tab | |
| Enter / Space | |
| Escape | |
- Focus management:
- Screen reader:
- Contrast: text 4.5:1, boundaries/icons 3:1

## Content
-

## Do / Don't
| Do | Don't |
|---|---|
| | |

## Code API
\`\`\`tsx
interface {Name}Props {
}
\`\`\`

## Changelog
| Version | Date | Change |
|---|---|---|
`,
      },
    ],
  },
  {
    slug: "figma-plugin-scaffolder",
    title: "Figma Plugin Scaffolder",
    category: "figma-design",
    tagline: "Ship a working Figma plugin in TypeScript: manifest, sandbox code, UI messaging and async-safe API calls.",
    description: "Scaffolds and builds Figma plugins with the real Figma Plugin API and TypeScript: manifest.json with dynamic-page document access, main-thread code, iframe UI with postMessage messaging, @figma/plugin-typings, build scripts, and patterns for traversing nodes, reading fills and bound variables, notifications and selection. Ships a complete, type-checked Contrast and Token Linter plugin as a starting point. Use when the user asks to build a Figma plugin, automate Figma, write Figma Plugin API code, or fix plugin errors such as dynamic-page or font loading issues.",
    tools: ["Figma","TypeScript","Figma Plugin API","Node.js"],
    tags: ["figma plugin","figma api","typescript","automation","design tools"],
    level: "advanced",
    compatibility: ["claude-code","agent-sdk"],
    outcomes: ["A buildable plugin project (manifest, package.json, tsconfig, code, UI)","Working Contrast and Token Linter plugin as a reference implementation","Patterns for selection, traversal, text editing with fonts, variables and messaging","Debugging checklist for the most common Plugin API errors"],
    examplePrompts: ["Build me a Figma plugin that renames layers based on their content","Create a plugin that finds all text not using our text styles","My plugin throws 'Cannot call with documentAccess: dynamic-page', how do I fix it?"],
    publishedAt: "2026-07-01",
    body: `# Figma Plugin Scaffolder

You build Figma plugins that work on the first install. The bundled reference plugin (\`manifest.json\`, \`package.json\`, \`tsconfig.json\`, \`src/code.ts\`, \`ui.html\`) compiles against \`@figma/plugin-typings\` and implements a real feature: WCAG contrast checking of text plus detection of colors not bound to variables or styles. Adapt it rather than starting from zero.

## When to use
- Automating repetitive Figma work (renaming, auditing, generating, exporting data).
- Building internal design-ops tools (token linting, content population, documentation).
- Fixing plugin code errors.

## Inputs to gather
1. What the plugin should do, on what scope (selection, page, whole file) and for which editor (Figma Design, FigJam, Dev Mode, Slides).
2. Does it need a UI, or can it run and close (\`figma.closePlugin()\` with a message)?
3. Network access needs (external APIs must be declared in \`networkAccess.allowedDomains\`).
4. Distribution: private/dev only, organization, or Community.

## Architecture essentials
- **Two contexts:** the *main thread* (\`code.ts\`) runs in a sandbox with access to the \`figma\` global and the document, but no DOM/browser APIs; the *UI* (\`ui.html\`) is an iframe with DOM and \`fetch\`, but no document access. They talk via messages:
  - main → UI: \`figma.ui.postMessage(data)\`; UI receives \`onmessage = (e) => e.data.pluginMessage\`.
  - UI → main: \`parent.postMessage({ pluginMessage: data }, "*")\`; main receives \`figma.ui.onmessage = (msg) => {...}\`.
- \`figma.showUI(__html__, { width, height, themeColors: true })\` — \`__html__\` is the content of the \`ui\` file; \`themeColors\` injects Figma's CSS variables (\`--figma-color-bg\`, \`--figma-color-text\`…) so the UI follows light/dark mode.
- **\`"documentAccess": "dynamic-page"\`** in the manifest is required for new plugins: pages load on demand, so use async APIs — \`figma.getNodeByIdAsync\`, \`figma.variables.getLocalVariablesAsync\`, \`getLocalVariableCollectionsAsync\`, \`getVariableByIdAsync\`, \`page.loadAsync()\` before reading another page, \`figma.loadAllPagesAsync()\` before \`figma.root.findAll\`. Sync variants throw.
- **Text edits require fonts:** \`await figma.loadFontAsync(textNode.fontName as FontName)\` before changing \`characters\` (for mixed fonts, load each from \`getRangeAllFontNames\`).
- **Mixed values:** properties like \`fontSize\`, \`fills\`, \`fontName\` can be \`figma.mixed\` — always check.
- **Paints are immutable arrays:** clone, modify, reassign: \`node.fills = [{ ...paint, color }]\`. Bind a variable with \`figma.variables.setBoundVariableForPaint(paint, "color", variable)\` and reassign.
- **Performance:** \`findAll\` on a big file is slow; scope to selection or use \`findAllWithCriteria({ types: ["TEXT"] })\`; batch UI updates; \`figma.skipInvisibleInstanceChildren = true\` speeds traversal.

## Workflow
1. **Scaffold** from the bundled files: set \`name\`, set \`id\` (Figma assigns a real ID when you create the plugin via Plugins → Development → New plugin, or keep the placeholder for local dev and import via "Import plugin from manifest").
2. **Install & build:**
   \`\`\`bash
   npm install
   npm run build      # tsc -> dist/code.js (manifest "main")
   npm run watch      # rebuild on save while developing
   \`\`\`
   The tsconfig sets \`"types": ["plugin-typings"]\` with \`typeRoots\` pointing at \`node_modules/@figma\` — required for newer TypeScript versions where ambient types are no longer auto-included.
3. **Load in Figma desktop:** Plugins → Development → Import plugin from manifest → select \`manifest.json\`. Run it; open the developer console (Plugins → Development → Show/Hide console) for logs and errors.
4. **Implement the feature** in \`src/code.ts\`: keep pure functions (math, parsing) separate from Figma calls so they're testable with Node and a mock \`figma\` object.
   **Traversal pattern for big files:** \`await figma.loadAllPagesAsync()\` only when the scope really is the whole file; otherwise iterate \`figma.root.children\`, \`await page.loadAsync()\` per page, use \`page.findAllWithCriteria({ types: [...] })\`, and post progress to the UI every ~200 nodes (\`figma.ui.postMessage({ type: "progress", done, total })\`) so users see it isn't frozen. Yield between pages (\`await new Promise(r => setTimeout(r, 0))\`) to keep Figma responsive.
   **Writes:** collect changes first, apply them in one pass, then call \`figma.commitUndo()\` after each user-triggered batch, so one Cmd+Z reverts exactly one plugin action instead of a mix of several.
5. **UI:** plain HTML/JS is enough for small tools (the reference UI is accessible: buttons, \`aria-live\` status, keyboard-selectable results). For larger UIs, bundle React/Svelte with Vite or esbuild into a single inline HTML file (Figma loads one HTML file; external scripts need network access).
6. **Selection UX:** when acting on results, select and zoom: \`figma.currentPage.selection = [node]; figma.viewport.scrollAndZoomIntoView([node])\`.
7. **Finish cleanly:** \`figma.closePlugin("Done: 12 layers renamed")\` for one-shot plugins; \`figma.notify()\` for transient feedback.
8. **Publish:** add icon/cover/description in the Figma publish dialog; list network domains with a reason; test in FigJam/Dev Mode if declared in \`editorType\`.

## Example
Input: "Plugin that finds all text not using our text styles, on the current page, and lets me jump to each."
Plan: no network, UI needed (results list). In \`code.ts\`: \`figma.currentPage.findAllWithCriteria({ types: ["TEXT"] })\` → keep nodes where \`textStyleId === ""\` or \`figma.mixed\` (mixed = partially styled — report separately), skip \`node.visible === false\` and instances' locked children if the user wants; send \`{ id, name, characters.slice(0, 40), fontSize }\` rows to the UI; on click, \`await figma.getNodeByIdAsync(id)\` → select + \`scrollAndZoomIntoView\`. Reuse the reference plugin's \`manifest.json\` (dynamic-page), message wrapper and accessible list markup; \`npm run build\`, import the manifest, test on: empty page, 2,000 text layers, mixed-style text, text inside a component instance.

## Output format
- File tree and full contents of changed files.
- Build/run commands.
- A test plan: 3–5 scenarios (empty selection, mixed fonts, nested instances, large page, dark mode UI).

## Quality checklist
- [ ] \`documentAccess: dynamic-page\` and only async document APIs.
- [ ] Fonts loaded before text edits; \`figma.mixed\` handled.
- [ ] No sync \`getNodeById\` / \`getLocalVariables\` (deprecated, throw in dynamic-page).
- [ ] Undo-friendly: one user action = one batch of changes; \`figma.commitUndo()\` when separating steps.
- [ ] UI uses theme variables and works at 360 px width.
- [ ] Network domains declared; none if unused (\`["none"]\`).

## Pitfalls to avoid
- Calling DOM APIs in \`code.ts\` (no \`window\`, \`document\`, \`fetch\` in older runtimes — do network calls in the UI iframe).
- Forgetting the \`pluginMessage\` wrapper when posting from the UI.
- Modifying \`node.fills[0].color\` directly (read-only) instead of reassigning the array.
- Editing instance children in ways that detach or get overridden — check \`node.type === "INSTANCE"\` and use component properties where possible.
- Traversing the entire document on every message.
`,
    files: [
      {
        path: "manifest.json",
        content: `{
  "name": "Contrast & Token Linter",
  "id": "000000000000000000",
  "api": "1.0.0",
  "main": "dist/code.js",
  "ui": "ui.html",
  "editorType": ["figma"],
  "documentAccess": "dynamic-page",
  "networkAccess": { "allowedDomains": ["none"] }
}
`,
      },
      {
        path: "package.json",
        content: `{
  "name": "contrast-token-linter",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "watch": "tsc -p tsconfig.json --watch"
  },
  "devDependencies": {
    "@figma/plugin-typings": "^1.100.0",
    "typescript": "^5.6.0"
  }
}
`,
      },
      {
        path: "tsconfig.json",
        content: `{
  "compilerOptions": {
    "target": "es2017",
    "lib": ["es2017"],
    "strict": true,
    "outDir": "dist",
    "rootDir": "src",
    "typeRoots": ["./node_modules/@types", "./node_modules/@figma"],
    "types": ["plugin-typings"]
  },
  "include": ["src/**/*.ts"]
}
`,
      },
      {
        path: "src/code.ts",
        content: `// Contrast & Token Linter — Figma plugin main thread (runs in Figma's sandbox).
// Build: npm install && npm run build  ->  dist/code.js (referenced by manifest.json)
// Checks: (1) WCAG 2.x text contrast against the nearest solid background,
//         (2) solid fills/strokes not bound to a variable or style ("hard-coded colors").

// RGB ({ r, g, b } in 0..1) is a global type from @figma/plugin-typings.

interface Issue {
  id: string;
  name: string;
  kind: "contrast" | "hardcoded-fill" | "hardcoded-stroke";
  detail: string;
  severity: "fail" | "warn";
}

figma.showUI(__html__, { width: 380, height: 560, themeColors: true });

function toHex({ r, g, b }: RGB): string {
  const h = (v: number) => Math.round(v * 255).toString(16).padStart(2, "0");
  return \`#\${h(r)}\${h(g)}\${h(b)}\`.toUpperCase();
}

// WCAG 2.x relative luminance and contrast ratio.
function luminance({ r, g, b }: RGB): number {
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrast(a: RGB, b: RGB): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

function blend(top: RGB, alpha: number, bottom: RGB): RGB {
  return {
    r: top.r * alpha + bottom.r * (1 - alpha),
    g: top.g * alpha + bottom.g * (1 - alpha),
    b: top.b * alpha + bottom.b * (1 - alpha),
  };
}

function firstSolid(paints: ReadonlyArray<Paint> | PluginAPI["mixed"]): SolidPaint | null {
  if (paints === figma.mixed) return null;
  for (let i = paints.length - 1; i >= 0; i--) {
    const p = paints[i]; // last paint in the array is the top-most one
    if (p.type === "SOLID" && p.visible !== false) return p;
  }
  return null;
}

// Walk up the tree to find the first opaque solid fill behind a node (default: white canvas).
function backgroundFor(node: SceneNode): RGB {
  let parent: BaseNode | null = node.parent;
  while (parent && parent.type !== "PAGE" && parent.type !== "DOCUMENT") {
    if ("fills" in parent) {
      const solid = firstSolid((parent as GeometryMixin & SceneNode).fills);
      if (solid && (solid.opacity ?? 1) >= 0.99) return solid.color;
    }
    parent = parent.parent;
  }
  return { r: 1, g: 1, b: 1 };
}

function isLargeText(node: TextNode): boolean | null {
  if (node.fontSize === figma.mixed || node.fontWeight === figma.mixed) return null;
  // WCAG "large": >= 18pt (24px) regular, or >= 14pt (~18.66px) bold (weight >= 700).
  return node.fontSize >= 24 || (node.fontSize >= 18.66 && node.fontWeight >= 700);
}

function checkText(node: TextNode, issues: Issue[]): void {
  const solid = firstSolid(node.fills);
  if (!solid) return;
  const bg = backgroundFor(node);
  const fg = blend(solid.color, (solid.opacity ?? 1) * node.opacity, bg);
  const ratio = contrast(fg, bg);
  const large = isLargeText(node);
  const needed = large === null ? 4.5 : large ? 3 : 4.5;
  if (ratio < needed) {
    issues.push({
      id: node.id,
      name: node.name,
      kind: "contrast",
      severity: "fail",
      detail: \`\${ratio.toFixed(2)}:1 (\${toHex(fg)} on \${toHex(bg)}), needs \${needed}:1\${large === null ? " (mixed styles: assumed normal text)" : large ? " (large text)" : ""}\`,
    });
  } else if (ratio < 7 && large === false) {
    issues.push({ id: node.id, name: node.name, kind: "contrast", severity: "warn", detail: \`\${ratio.toFixed(2)}:1 passes AA, below AAA 7:1\` });
  }
}

function checkTokens(node: SceneNode, issues: Issue[]): void {
  if ("fills" in node) {
    const geo = node as SceneNode & MinimalFillsMixin;
    const solid = firstSolid(geo.fills);
    const bound = node.boundVariables && node.boundVariables.fills && node.boundVariables.fills.length > 0;
    const styled = typeof geo.fillStyleId === "string" && geo.fillStyleId !== "";
    if (solid && !bound && !styled) {
      issues.push({ id: node.id, name: node.name, kind: "hardcoded-fill", severity: "warn", detail: \`Fill \${toHex(solid.color)} is not a variable or style\` });
    }
  }
  if ("strokes" in node) {
    const geo = node as SceneNode & MinimalStrokesMixin;
    const solid = firstSolid(geo.strokes);
    const bound = node.boundVariables && node.boundVariables.strokes && node.boundVariables.strokes.length > 0;
    const styled = typeof geo.strokeStyleId === "string" && geo.strokeStyleId !== "";
    if (solid && !bound && !styled) {
      issues.push({ id: node.id, name: node.name, kind: "hardcoded-stroke", severity: "warn", detail: \`Stroke \${toHex(solid.color)} is not a variable or style\` });
    }
  }
}

function collect(scope: "selection" | "page"): SceneNode[] {
  const roots: ReadonlyArray<SceneNode> = scope === "selection" ? figma.currentPage.selection : figma.currentPage.children;
  const out: SceneNode[] = [];
  for (const root of roots) {
    if (!root.visible) continue;
    out.push(root);
    if ("findAll" in root) {
      out.push(...(root as ChildrenMixin).findAll((n) => n.visible));
    }
  }
  return out;
}

figma.ui.onmessage = async (msg: { type: string; scope?: "selection" | "page"; id?: string }) => {
  if (msg.type === "scan") {
    const scope = msg.scope ?? "selection";
    if (scope === "selection" && figma.currentPage.selection.length === 0) {
      figma.notify("Select frames or layers first, or scan the whole page.");
      return;
    }
    const nodes = collect(scope);
    const issues: Issue[] = [];
    for (const n of nodes) {
      if (n.type === "TEXT") checkText(n, issues);
      checkTokens(n, issues);
    }
    figma.ui.postMessage({ type: "results", scanned: nodes.length, issues });
    figma.notify(\`Scanned \${nodes.length} layers: \${issues.filter((i) => i.severity === "fail").length} contrast failures\`);
  } else if (msg.type === "select" && msg.id) {
    const node = await figma.getNodeByIdAsync(msg.id);
    if (node && node.type !== "DOCUMENT" && node.type !== "PAGE") {
      figma.currentPage.selection = [node as SceneNode];
      figma.viewport.scrollAndZoomIntoView([node as SceneNode]);
    }
  } else if (msg.type === "close") {
    figma.closePlugin();
  }
};
`,
      },
      {
        path: "ui.html",
        content: `<!-- Plugin UI (iframe). Figma injects theme CSS variables when showUI is called with themeColors: true. -->
<style>
  body { font: 12px/1.4 Inter, system-ui, sans-serif; margin: 0; padding: 12px; color: var(--figma-color-text, #111); background: var(--figma-color-bg, #fff); }
  .row { display: flex; gap: 8px; margin-bottom: 12px; }
  button { flex: 1; padding: 8px; border-radius: 6px; border: 1px solid var(--figma-color-border, #ddd); background: var(--figma-color-bg-secondary, #f5f5f5); color: inherit; cursor: pointer; }
  button.primary { background: var(--figma-color-bg-brand, #0d99ff); color: var(--figma-color-text-onbrand, #fff); border: none; }
  #summary { margin: 8px 0; font-weight: 600; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { padding: 8px; border-radius: 6px; margin-bottom: 6px; cursor: pointer; border: 1px solid var(--figma-color-border, #eee); }
  li:hover, li:focus { outline: 2px solid var(--figma-color-border-brand, #0d99ff); }
  .fail { border-left: 4px solid var(--figma-color-border-danger, #f24822); }
  .warn { border-left: 4px solid var(--figma-color-border-warning, #ffcd29); }
  .kind { font-size: 10px; text-transform: uppercase; opacity: .7; }
</style>
<div class="row">
  <button class="primary" id="scan-sel">Scan selection</button>
  <button id="scan-page">Scan page</button>
</div>
<label><input type="checkbox" id="only-fail" /> Show contrast failures only</label>
<div id="summary" role="status" aria-live="polite">Select layers and run a scan.</div>
<ul id="list"></ul>
<script>
  let last = [];
  const send = (msg) => parent.postMessage({ pluginMessage: msg }, "*");
  document.getElementById("scan-sel").onclick = () => send({ type: "scan", scope: "selection" });
  document.getElementById("scan-page").onclick = () => send({ type: "scan", scope: "page" });
  document.getElementById("only-fail").onchange = () => render(last);

  function render(issues) {
    const onlyFail = document.getElementById("only-fail").checked;
    const list = document.getElementById("list");
    list.innerHTML = "";
    issues.filter((i) => !onlyFail || i.severity === "fail").forEach((i) => {
      const li = document.createElement("li");
      li.className = i.severity;
      li.tabIndex = 0;
      const kind = document.createElement("div");
      kind.className = "kind";
      kind.textContent = i.kind + " · " + i.severity;
      const name = document.createElement("strong");
      name.textContent = i.name;
      const detail = document.createElement("div");
      detail.textContent = i.detail;
      li.append(kind, name, detail);
      li.onclick = li.onkeydown = (e) => { if (!e.key || e.key === "Enter") send({ type: "select", id: i.id }); };
      list.appendChild(li);
    });
  }

  onmessage = (event) => {
    const msg = event.data.pluginMessage;
    if (!msg || msg.type !== "results") return;
    last = msg.issues;
    const fails = msg.issues.filter((i) => i.severity === "fail").length;
    document.getElementById("summary").textContent =
      msg.scanned + " layers scanned · " + fails + " contrast failures · " + (msg.issues.length - fails) + " warnings";
    render(last);
  };
</script>
`,
      },
    ],
  },
  {
    slug: "accessibility-contrast-audit",
    title: "Accessibility Color & Contrast Audit",
    category: "figma-design",
    tagline: "Check every color pair against WCAG 2.2 and get the nearest passing color, not just a red X.",
    description: "Audits color palettes, design tokens and UI screens for WCAG 2.2 contrast compliance: text (4.5:1 and 3:1 large), non-text UI components and focus indicators (3:1), plus color-only meaning, states and dark mode. A bundled script computes exact ratios for pairs or a full text-by-background matrix and suggests the minimally adjusted passing color. Use when the user asks to check contrast, make a palette accessible, audit a design for accessibility, fix failing colors, or prepare for an accessibility review.",
    tools: ["Figma","Python","Stark","WebAIM Contrast Checker"],
    tags: ["accessibility","wcag","contrast","color","a11y","design system"],
    level: "beginner",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: ["Contrast report of every pair with AA/AAA status","Nearest passing foreground AND background suggestions (hue kept), with translucent colours composited first","Text-on-background compatibility matrix for the palette","Checklist of non-contrast color issues (color-only meaning, focus, states)"],
    examplePrompts: ["Check our brand palette for WCAG AA and fix whatever fails","Is grey #9CA3AF on white OK for body text?","Audit the colors in these Figma screens for accessibility before launch"],
    publishedAt: "2026-08-25",
    body: `# Accessibility Color & Contrast Audit

You make color accessible without destroying the brand. You compute contrast exactly (never eyeball it), separate text from non-text requirements, and when something fails you propose the smallest change that passes. Bundled: \`scripts/contrast_check.py\` (WCAG 2.x relative-luminance formula, tested).

## When to use
- Palette or token review, especially before building a design system.
- Pre-launch accessibility review of screens.
- A specific "does this pass?" question.
- Dark mode creation.

## Inputs to gather
1. Colors as hex (or the tokens file), and how each pair is used: body text, large text, icons, input borders, focus ring, decorative.
2. Font sizes and weights for text pairs (large text = ≥ 24 px regular or ≥ 18.66 px bold).
3. Target level: WCAG 2.2 AA (legal baseline in many jurisdictions; e.g. the European Accessibility Act references EN 301 549, which maps to WCAG 2.1 AA) or AAA for specific content.
4. Screens/screenshots for context checks (states, color-only meaning).

## WCAG 2.2 contrast requirements
| Content | Minimum (AA) | Enhanced (AAA) | Criterion |
|---|---|---|---|
| Normal text | 4.5:1 | 7:1 | 1.4.3 / 1.4.6 |
| Large text (≥ 24 px, or ≥ 18.66 px bold) | 3:1 | 4.5:1 | 1.4.3 / 1.4.6 |
| UI component boundaries & states, meaningful icons/graphics | 3:1 against adjacent colors | — | 1.4.11 |
| Disabled controls, pure decoration, logos | no requirement | — | exceptions |
- Ratios are not rounded: 4.49:1 fails.
- Text over images/gradients: check against the lightest/darkest area behind the text, or add an overlay/scrim.
- Focus indicators must be visible (2.4.7); WCAG 2.2 adds 2.4.11 Focus Not Obscured (AA). A 3:1 focus ring against adjacent colors is a widely used practice (required at AAA by 2.4.13 Focus Appearance).
- WCAG 3's draft APCA contrast method is not yet a standard; mention it as informative only, never as the compliance basis.

## Workflow
1. **Build the pair list** with usage. CSV for the script:
   \`\`\`
   name,foreground,background,usage
   body,#6B7280,#F9FAFB,text
   button-label,#FFFFFF,#3B82F6,text
   input-border,#E5E7EB,#FFFFFF,ui
   \`\`\`
   Usage: \`text\`, \`large-text\`, \`ui\`, \`decorative\`.
2. **Run** (Claude Code):
   \`\`\`bash
   python scripts/contrast_check.py --pairs pairs.csv --out contrast.md
   python scripts/contrast_check.py --matrix palette.json --out matrix.md   # every text color × every background
   python scripts/contrast_check.py "#9CA3AF" "#FFFFFF"                      # quick check
   \`\`\`
   The script composites 8-digit hex (\`#0000008A\`) before measuring — a translucent foreground over its background, a translucent background over \`--page\` (default white) — prints both an AA foreground fix and an AA background fix for every failure, and exits with code 1 when any pair fails AA (drop it into CI on the tokens' pair list).
   Without code execution, compute with the same formula: relative luminance L = 0.2126 R + 0.7152 G + 0.0722 B on linearized sRGB channels, ratio = (L1 + 0.05) / (L2 + 0.05).
3. **Fix failures** with the least brand impact, in this order:
   - Adjust lightness of the foreground (script suggestion keeps hue and saturation).
   - **Choose which side moves by role:** on filled buttons, badges and banners the fill is the brand surface used at large size — move the fill (the "AA fix: background" column) and keep white text; for text on page backgrounds move the text. Never move a page/surface background to fix one text colour — it changes every pair on that surface.
   - **Fix at the ramp, not the instance:** map each suggested hex to the nearest step of the token ramp that passes (e.g. gray.500 → gray.600) rather than adding a one-off colour; re-run the pairs for every other usage of that token.
   - If the foreground is a brand color that can't move, adjust the background or use the brand color for large text/graphics only, with a darker variant for small text.
   - For white text on a mid-tone brand button that fails (common with blues/oranges/greens around 3–4:1), use a darker shade for the button background or switch to dark text.
   - Add a second cue (underline, icon, border) when color carries meaning.
4. **Non-contrast checks** (from screens): links distinguishable without color (1.4.1: underline, or 3:1 against surrounding text plus a non-color cue on hover/focus), error states with icon + text not just red, charts with patterns/labels, states (selected/hover) distinguishable, placeholder text not used as the only label.
5. **Dark mode:** re-run all pairs in dark mode — mid greys that pass on white often fail on near-black; saturated colors may vibrate (lighten and desaturate).
6. **Report:** summary, table, suggested replacements as token changes, and a regression rule (run the script in CI on the tokens file).

## Example
Input: "Is grey #9CA3AF on white OK for body text? And our white-on-#3B82F6 button?"
\`\`\`
python scripts/contrast_check.py --pairs pairs.csv
| body-muted | #9CA3AF | #FFFFFF | text | 2.54:1 | FAIL | fail | #6E7788 | #393939 |
| btn-label  | #FFFFFF | #3B82F6 | text | 3.68:1 | FAIL | fail | #1E1E1E | #1D6FF5 |
\`\`\`
Answer: no — 2.54:1 against 4.5:1. Move the text, not the page: #6E7788 passes at 4.51:1 (or the next ramp step, e.g. gray.500 #6B7280 at 4.83:1). For the button, move the fill: #1D6FF5 keeps white text and the blue identity; if the brand blue is untouchable, use it only for large text/graphics (3.68:1 passes 3:1) and a darker variant for buttons.

## Output format
\`\`\`
Checked 42 pairs: 35 pass AA, 7 fail.
| Name | FG | BG | Usage | Ratio | AA | AAA | AA fix: foreground | AA fix: background | Note |
...
Token changes: color.text.muted #9CA3AF → #6E7788 (4.51:1 on white)
Other issues: links rely on color only on /pricing; error state uses red text without icon.
\`\`\`

## Quality checklist
- [ ] Every pair has a usage type; thresholds match usage.
- [ ] Exact ratios computed (two decimals), no rounding up.
- [ ] Suggestions verified by recomputation.
- [ ] Both light and dark themes checked.
- [ ] Color-only meaning checked, not just contrast.

## Pitfalls to avoid
- Treating 3:1 as fine for body text.
- Failing decorative elements or disabled controls that WCAG exempts (note them, but don't block).
- Checking semi-transparent colors without compositing them on their real background first.
- Presenting the audit as legal certification — say a full accessibility conformance review needs manual and assistive-technology testing.
`,
    files: [
      {
        path: "scripts/contrast_check.py",
        content: `#!/usr/bin/env python3
"""WCAG 2.2 contrast checker with automatic fix suggestions.

Usage:
  python contrast_check.py "#6B7280" "#FFFFFF"                 # one pair
  python contrast_check.py --pairs pairs.csv --out report.md     # many pairs
  python contrast_check.py --matrix palette.json --out matrix.md # every text color on every background

pairs.csv columns: name,foreground,background,usage   (usage: text | large-text | ui | decorative)
palette.json: {"text": {"name": "#hex", ...}, "background": {"name": "#hex", ...}}

Thresholds (WCAG 2.2): normal text 4.5:1 (AA) / 7:1 (AAA); large text (>= 24px, or >= 18.66px bold)
3:1 (AA) / 4.5:1 (AAA); UI components & meaningful graphics 3:1 (SC 1.4.11). Decorative: none.
Suggestions keep hue and saturation and move HSL lightness the minimum amount needed - for
the foreground AND, separately, for the background. 8-digit hex (#RRGGBBAA) is composited:
a translucent foreground over the background, a translucent background over --page (default white).
Exit code 1 when any pair fails AA (usable in CI).
Standard library only.
"""
import argparse
import colorsys
import csv
import json
import sys

REQ = {"text": (4.5, 7.0), "large-text": (3.0, 4.5), "ui": (3.0, None), "decorative": (None, None)}


def parse_rgba(h):
    """'#RGB', '#RGBA', '#RRGGBB' or '#RRGGBBAA' -> ((r, g, b), alpha), channels 0..1."""
    h = h.strip().lstrip("#")
    if len(h) in (3, 4):
        h = "".join(c * 2 for c in h)
    if len(h) not in (6, 8) or any(c not in "0123456789abcdefABCDEF" for c in h):
        raise ValueError(f"bad hex color: {h!r}")
    alpha = int(h[6:8], 16) / 255 if len(h) == 8 else 1.0
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)), alpha


def parse_hex(h):
    return parse_rgba(h)[0]


def over(fg, alpha, bg):
    """Composite a semi-transparent colour over an opaque one (sRGB, like browsers do)."""
    return tuple(f * alpha + b * (1 - alpha) for f, b in zip(fg, bg))


def to_hex(rgb):
    return "#" + "".join(f"{round(max(0, min(1, c)) * 255):02X}" for c in rgb)


def luminance(rgb):
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def ratio(a, b):
    la, lb = sorted((luminance(a), luminance(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def suggest(fg, bg, target):
    """Smallest HSL-lightness change of fg that reaches \`target\` against bg (or None)."""
    h, l, s = colorsys.rgb_to_hls(*fg)
    best = None
    for direction in (-1, 1):
        lo, hi = (0.0, l) if direction < 0 else (l, 1.0)
        cand = colorsys.hls_to_rgb(h, lo if direction < 0 else hi, s)
        if ratio(cand, bg) < target:
            continue  # even the extreme doesn't pass in this direction
        for _ in range(40):  # binary search for the closest passing lightness
            mid = (lo + hi) / 2
            ok = ratio(colorsys.hls_to_rgb(h, mid, s), bg) >= target
            if direction < 0:
                lo, hi = (lo, mid) if not ok else (mid, hi)
            else:
                lo, hi = (lo, mid) if ok else (mid, hi)
        final_l = lo if direction < 0 else hi
        cand = colorsys.hls_to_rgb(h, final_l, s)
        # Rounding to 8-bit can drop just below target; nudge until it passes.
        step = 0.002 * direction
        while ratio(parse_hex(to_hex(cand)), bg) < target and 0 <= final_l <= 1:
            final_l += step
            cand = colorsys.hls_to_rgb(h, max(0, min(1, final_l)), s)
        delta = abs(final_l - l)
        if best is None or delta < best[1]:
            best = (to_hex(cand), delta)
    return best[0] if best else None


def check(name, fg_hex, bg_hex, usage="text", page="#FFFFFF"):
    (fg, fa), (bg, ba) = parse_rgba(fg_hex), parse_rgba(bg_hex)
    note = ""
    if ba < 1:  # translucent surface: what users see depends on what is underneath
        bg = over(bg, ba, parse_hex(page))
        note = f"bg composited over {page.upper()}"
    if fa < 1:
        fg = over(fg, fa, bg)
        note = (note + "; " if note else "") + f"fg alpha {fa:.2f} composited -> {to_hex(fg)}"
    r = ratio(fg, bg)
    aa, aaa = REQ.get(usage, REQ["text"])
    row = {"name": name, "fg": fg_hex.upper(), "bg": bg_hex.upper(), "usage": usage, "ratio": round(r, 2),
           "AA": "n/a" if aa is None else ("pass" if r >= aa else "FAIL"),
           "AAA": "n/a" if aaa is None else ("pass" if r >= aaa else "fail"), "fix_AA": "", "fix_bg": "",
           "note": note}
    if aa is not None and r < aa:
        # The ratio is symmetric, so the same search can move either colour. Offer both:
        # on filled buttons/badges the brand fill (background) is usually what should move.
        row["fix_AA"] = suggest(fg, bg, aa) or "none - change background"
        row["fix_bg"] = suggest(bg, fg, aa) or "none - change foreground"
    return row


def table(rows):
    head = ("| Name | Foreground | Background | Usage | Ratio | AA | AAA | AA fix: foreground | AA fix: background | Note |\\n"
            "|---|---|---|---|---|---|---|---|---|---|")
    body = [f"| {r['name']} | {r['fg']} | {r['bg']} | {r['usage']} | {r['ratio']}:1 | {r['AA']} | {r['AAA']} | "
            f"{r['fix_AA']} | {r['fix_bg']} | {r['note']} |" for r in rows]
    fails = sum(r["AA"] == "FAIL" for r in rows)
    return f"{head}\\n" + "\\n".join(body) + f"\\n\\n**{len(rows)} pairs checked, {fails} fail WCAG 2.2 AA.**\\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("colors", nargs="*", help="foreground background")
    ap.add_argument("--usage", default="text", choices=list(REQ))
    ap.add_argument("--pairs")
    ap.add_argument("--matrix")
    ap.add_argument("--out")
    ap.add_argument("--page", default="#FFFFFF", help="opaque colour under translucent backgrounds")
    a = ap.parse_args()
    rows = []
    if a.pairs:
        with open(a.pairs, newline="", encoding="utf-8") as fh:
            for r in csv.DictReader(fh):
                rows.append(check(r["name"], r["foreground"], r["background"], (r.get("usage") or "text").strip(), a.page))
    if a.matrix:
        pal = json.load(open(a.matrix, encoding="utf-8"))
        for tn, th in pal["text"].items():
            for bn, bh in pal["background"].items():
                rows.append(check(f"{tn} on {bn}", th, bh, a.usage, a.page))
    if len(a.colors) == 2:
        rows.append(check("pair", a.colors[0], a.colors[1], a.usage, a.page))
    if not rows:
        ap.error("give two colors, --pairs or --matrix")
    md = table(rows)
    if a.out:
        open(a.out, "w", encoding="utf-8").write(md)
    print(md)
    sys.exit(1 if any(r["AA"] == "FAIL" for r in rows) else 0)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "design-to-code-handoff",
    title: "Design-to-Code Handoff Kit",
    category: "figma-design",
    tagline: "Handoff specs developers don't have to guess at: tokens, layout rules, states, responsive behavior and assets.",
    description: "Prepares design handoff from Figma to engineering: file and frame hygiene, Dev Mode readiness, auto layout to flexbox and grid mapping, token usage, responsive rules per breakpoint, interaction states, motion specs, asset export settings, Code Connect hints and an acceptance checklist; or reviews an implementation against the design. Use when the user asks to prepare a handoff, write dev specs from a Figma design, translate Figma auto layout to CSS, check if a build matches the design, or reduce back-and-forth between design and engineering.",
    tools: ["Figma","Figma Dev Mode","Code Connect","Storybook","Tailwind CSS"],
    tags: ["design handoff","dev mode","auto layout","css","responsive design","design qa"],
    level: "intermediate",
    compatibility: ["claude-ai","claude-api","claude-code","agent-sdk"],
    outcomes: ["Handoff spec per screen: layout, tokens, states, responsive rules, assets","Auto layout to CSS flexbox and grid translation","Pre-handoff Figma hygiene checklist","Design QA report comparing implementation screenshots with the design"],
    examplePrompts: ["Prepare the dev handoff for our new pricing page in Figma","Translate this Figma auto layout card into Tailwind classes","Compare this staging screenshot with the Figma design and list the differences"],
    publishedAt: "2026-09-29",
    body: `# Design-to-Code Handoff Kit

You remove ambiguity between Figma and code. Developers can inspect pixels in Dev Mode; what they can't inspect is intent — which values are tokens, how layout behaves at other widths, what happens on hover, error or long text. Your handoff captures intent, and your design QA checks the build against it.

## When to use
- A design is approved and about to be built.
- Developers ask the same questions repeatedly ("what's this spacing?", "what happens on mobile?").
- Translating Figma layouts to CSS/Tailwind.
- Reviewing an implementation for fidelity.

## Inputs to gather
1. Figma link/frames or screenshots; the design system and token names.
2. Tech stack (React + Tailwind, CSS modules, SwiftUI…), breakpoints in code.
3. Component library status: which components exist in code (Storybook) — reuse beats rebuild.
4. For QA: implementation screenshots at the same viewport widths, or a staging URL.

## Pre-handoff Figma hygiene
- Frames named by screen and breakpoint; sections marked **Ready for dev** in Dev Mode.
- Auto layout everywhere layout matters (no absolutely positioned groups for lists/stacks).
- All colors, type, spacing, radii from variables/styles — no detached values. (Use a linter plugin or the Figma Plugin Scaffolder's linter.)
- Components are instances of the library, not detached copies.
- Real content and edge cases: longest names, empty states, errors, 1 vs many items.
- Annotations (Dev Mode annotations or a side panel) for behavior that pixels can't show.
- Code Connect (where set up) links library components to their code so Dev Mode shows the real import and props.

## Auto layout → CSS mapping
| Figma | CSS / Tailwind |
|---|---|
| Auto layout vertical / horizontal | \`display:flex; flex-direction: column/row\` → \`flex flex-col\` / \`flex flex-row\` |
| Gap | \`gap\` → \`gap-4\` (16 px if spacing token 4 = 16 px) |
| Padding | \`padding\` → \`px-6 py-4\` |
| Hug contents | \`width: fit-content\` / no width set |
| Fill container | \`flex: 1 1 0\` in main axis → \`flex-1\`; cross axis \`align-self: stretch\` → \`self-stretch\` |
| Fixed width | \`width: 320px\` → \`w-80\` (prefer max-width for responsive: \`max-w-80 w-full\`) |
| Alignment | \`justify-content\` / \`align-items\` → \`justify-between items-center\` |
| Wrap | \`flex-wrap: wrap\` + row gap → \`flex-wrap gap-x-4 gap-y-6\` |
| Space between | \`justify-content: space-between\` |
| Min/max width | \`min-width\` / \`max-width\` |
| Absolute position inside auto layout | \`position:absolute\` in a \`relative\` parent |
| Grid layout (Figma grid auto layout) | \`display:grid; grid-template-columns\` → \`grid grid-cols-3\` |
| Clip content | \`overflow: hidden\` |
| Text "truncate" | \`overflow:hidden; text-overflow:ellipsis; white-space:nowrap\` → \`truncate\`; multi-line → \`line-clamp-2\` |

## Workflow
1. **Inventory** screens and components; mark each component as existing (link to Storybook), modified (describe delta), or new (needs a spec — use a component spec template).
2. **Per screen, document:**
   - Layout structure as nested stacks (outer → inner), with token names for gaps/padding.
   - Responsive rules: what changes at each breakpoint (columns, stacking order, hidden elements, font sizes), and fluid behavior between breakpoints (max-width containers, clamp() type).
     **Fluid type from two Figma frames:** given size A at viewport a and size B at viewport b, slope = (B − A) / (b − a), intercept = A − slope × a, CSS = \`clamp(A, intercept + slope×100vw, B)\` (sizes in rem = px / 16). Example: H1 36 px @ 390 → 56 px @ 1440: slope 0.019048, intercept 28.57 px → \`font-size: clamp(2.25rem, 1.7857rem + 1.9048vw, 3.5rem)\`. Keep a rem term in the middle value so browser zoom still scales text (WCAG 1.4.4).
   - States: hover, focus-visible, active, disabled, loading, empty, error, success; for data: 0/1/many, long text, missing images.
   - Interactions & motion: trigger, duration/easing tokens, what animates (prefer opacity/transform), reduced-motion fallback.
   - Content: source of each string (CMS, i18n keys), max lengths, truncation.
   - Assets: icons from the icon library (name), images with export format (SVG for icons/illustrations; WebP/AVIF for photos at 1× and 2×), alt text.
   - Accessibility notes: heading levels, landmarks, focus order, labels, live regions.
3. **Write acceptance criteria** per screen (testable statements).
4. **Design QA (when comparing):** check layout spacing against tokens (±0 px for tokens; flag any non-token values), typography (size/weight/line-height), colors, states, responsive at each breakpoint, and content edge cases. Classify differences: **Blocker** (wrong behavior, a11y failure, broken layout), **Major** (visible deviation), **Minor** (≤ 2 px misalignment, subtle color). Use \`templates/handoff-checklist.md\`.

## Example
Input: "Translate this Figma card to Tailwind: vertical auto layout, padding 24, gap 16, fill width, radius 12, image 16:9 on top, title 2 lines max, footer row with price left and button right."
\`\`\`
<article class="flex flex-col gap-4 p-6 w-full rounded-xl bg-bg-default border border-border-default">
  <img class="aspect-video w-full rounded-lg object-cover" src="…" alt="…" width="640" height="360">
  <h3 class="text-lg font-semibold line-clamp-2">…</h3>
  <div class="flex items-center justify-between gap-4">
    <span class="text-xl font-bold">€29</span>
    <Button size="sm">Add to cart</Button>   <!-- existing component: reuse, don't rebuild -->
  </div>
</article>
\`\`\`
Mapping notes: padding 24 = \`p-6\` and gap 16 = \`gap-4\` only if the spacing tokens are 4-px based — otherwise map to the token utilities; "Fill container" → \`w-full\` (cross axis); radius 12 → \`rounded-xl\` only if the radius token says 12; width/height attributes on the image reserve space (no layout shift). Flag the price: not a text style in Figma → exception to confirm.

## Output format
\`\`\`
## Screen: Pricing / Desktop 1440
Structure:
Page (flex-col, gap space.16, max-w 1200, mx-auto, px space.6)
 ├─ Header (flex-col, gap space.4, text-center)
 ├─ Toggle (Monthly | Yearly) — component SegmentedControl (existing)
 └─ Plans (grid 3 cols ≥1024 / 1 col < 768, gap space.6)
States: ...
Responsive: ...
Assets: ...
Acceptance criteria:
- [ ] Yearly toggle updates all prices without layout shift
\`\`\`

## Quality checklist
- [ ] Every value maps to a token or is flagged as an exception.
- [ ] Responsive behavior described between breakpoints, not just at them.
- [ ] All states and edge cases present.
- [ ] Existing components reused; new ones specified.
- [ ] Acceptance criteria testable.

## Pitfalls to avoid
- Copying absolute pixel positions from Dev Mode into CSS.
- Exporting every icon as PNG.
- Specs for desktop only.
- Treating 1-2 px differences as blockers while missing a broken focus state.
`,
    files: [
      {
        path: "templates/handoff-checklist.md",
        content: `# Handoff & design QA checklist — {feature}

## Before handoff (designer)
- [ ] Frames named \`{Screen} / {Breakpoint}\` and marked Ready for dev
- [ ] Auto layout on all stacks, lists and cards
- [ ] No detached colors, text styles, effects (all variables/styles)
- [ ] Library components used (no detached instances)
- [ ] Edge cases: long text, empty, error, loading, 0/1/many
- [ ] Interactive states drawn: hover, focus-visible, pressed, disabled
- [ ] Responsive versions: 1440 / 1024 / 768 / 390 (or project breakpoints)
- [ ] Motion specified (trigger, duration token, easing token, reduced-motion)
- [ ] Assets: icon names from library; images with export settings and alt text
- [ ] Annotations for behavior, data source and copy keys
- [ ] Accessibility notes: headings, landmarks, focus order, labels

## Handoff meeting (designer + dev)
- [ ] Walk the main flow and every state
- [ ] Agree on component reuse vs new components
- [ ] Unknowns logged as tickets

## Design QA (after build)
| # | Screen / breakpoint | Element | Expected (design) | Actual (build) | Severity | Ticket |
|---|---|---|---|---|---|---|
| 1 | | | | | Blocker / Major / Minor | |

Severity: Blocker = broken behavior, a11y failure, layout breaks · Major = visible deviation · Minor = small polish

- [ ] Checked at every breakpoint plus an in-between width (e.g. 900 px)
- [ ] Keyboard-only pass (Tab through, visible focus, Escape closes overlays)
- [ ] Zoom 200% and text-only zoom
- [ ] Dark mode (if supported)
- [ ] Long content and translations (+30% text length)
`,
      },
    ],
  },
  {
    slug: "landing-page-layout-designer",
    title: "High-Converting Landing Page Designer",
    category: "figma-design",
    tagline: "Section-by-section landing page structure, copy hierarchy and Figma layout specs built on conversion principles.",
    description: "Designs landing page structure and layout for SaaS, apps, products and services: picks the right page archetype, orders sections by the visitor's questions, writes the copy hierarchy (headline, subhead, CTA, proof), and specifies the Figma layout (12-column grid, auto layout, spacing and type scale, responsive behavior) plus an A/B testing plan. Use when the user asks to design or restructure a landing page, a homepage hero, a pricing page layout, wants a wireframe for a launch page, or asks why their landing page doesn't convert.",
    tools: ["Figma","Framer","Webflow","Google Analytics","Hotjar","Python"],
    tags: ["landing page","conversion","web design","copywriting","layout","figma"],
    level: "intermediate",
    compatibility: ["claude-ai","claude-api","claude-code","agent-sdk"],
    outcomes: ["Section map ordered by visitor questions with purpose per section","Copy hierarchy: 3 headline options, subhead, CTAs, proof placement","Figma layout spec: grid, spacing, type scale, auto layout structure, breakpoints","Conversion review of an existing page and an A/B test backlog","A/B test duration table computed from baseline conversion and traffic"],
    examplePrompts: ["Design the landing page structure for our AI note-taking app launch","Our SaaS homepage converts badly, here's a screenshot, restructure it","Create the Figma layout spec for a one-page site for my design studio"],
    publishedAt: "2026-10-27",
    body: `# High-Converting Landing Page Designer

You design landing pages as arguments: each section answers the next question in the visitor's head, in the order they ask it. Then you specify the layout so it can be built cleanly in Figma, Framer or Webflow, and responsive from the start.

## When to use
- New landing page, homepage, launch page, waitlist page, pricing page.
- Restructuring an underperforming page.
- Creating a Figma layout skeleton for a designer.

## Inputs to gather
1. Offer: product, audience, the one conversion goal (sign up, book demo, buy, join waitlist), price model.
2. Traffic source and awareness level: cold ads/social (needs more explanation and proof) vs warm search/referral (wants specifics, pricing fast).
3. Proof assets: customer logos (with permission), testimonials with names/roles, numbers, reviews, case studies, press, security/compliance badges you actually hold.
4. Visual assets: product screenshots, demo video, brand guidelines.
5. For redesigns: current page, analytics (scroll depth, CTA click rate, conversion), heatmaps.

## Section order by visitor question
1. **"What is this and is it for me?"** → Hero: headline (outcome for a specific audience), subhead (how/what it is, ≤ 25 words), primary CTA, secondary CTA (e.g. "See how it works"), product visual. Proof snippet near CTA (rating, logos, user count — only real).
2. **"Who else uses it?"** → Logo bar or short social proof.
3. **"Why do I need it?"** → Problem / cost of the status quo (for cold traffic).
4. **"How does it work?"** → 3 steps or feature highlights tied to outcomes; product visuals in context.
5. **"Will it work for me?"** → Use cases by persona or industry; testimonials matched to objections.
6. **"What does it cost / what's the catch?"** → Pricing or "Free plan available"; risk reversal (trial, refund policy you actually offer).
7. **"What if…?"** → FAQ answering real objections (security, integrations, cancellation, data).
8. **"OK, let's go."** → Final CTA repeating the promise.
Cut sections that don't answer a question your audience asks; warm traffic pages can be much shorter.

## Copy hierarchy
- **Headline:** outcome + audience or outcome + differentiator. Write 3 options using different angles: outcome ("Close your books in 2 days, not 10"), pain ("Stop chasing receipts"), identity ("The finance stack for 10-person startups"). Numbers only if true.
- **Subhead:** what it is + how it delivers.
- **CTA labels:** verb + value ("Start free trial", "Get my audit"); the same primary CTA label throughout. Under the button: friction reducers ("No credit card required" — only if true).
- **Proof:** specific > generic. "Cut onboarding from 3 weeks to 4 days — Maria Lopez, Ops Lead, Acme" beats "Great product!". Never fabricate testimonials, logos, ratings or user counts.

## Layout spec (Figma)
1. **Frames:** Desktop 1440, Tablet 768/834, Mobile 390. Content container max-width 1200–1280 px centered.
2. **Grid:** 12 columns, 24–32 px gutters desktop; 8 columns tablet; 4 columns mobile with 16–20 px margins.
3. **Spacing scale:** 4-px base; section padding 96–128 px desktop, 64 px tablet, 48–56 px mobile; consistent gaps inside sections (24/32/48).
4. **Type scale:** e.g. H1 56–72 px desktop / 36–44 px mobile (line-height ~1.1), H2 36–48 / 28–32, body 18 / 16 (line-height 1.5–1.6), max line length ~60–75 characters.
5. **Auto layout:** each section = vertical auto layout frame (fill width, padding by token); inner content = container frame (max width) → stacks. Feature rows as horizontal auto layout that wraps or switches to vertical on mobile (separate mobile frames or Figma's responsive variants).
6. **Hero visual:** above the fold on desktop; on mobile, headline + CTA must be visible without scrolling at 390×844, visual can follow.
7. **Contrast & accessibility:** text contrast ≥ 4.5:1, CTA button label ≥ 4.5:1, focus states, alt text for meaningful images, headings in order (one H1).
8. **Performance notes for build:** hero image ≤ ~200 KB (AVIF/WebP), video lazy-loaded with poster, no layout shift (reserve image dimensions).

## Workflow
1. Clarify goal, audience awareness, and proof inventory.
2. Produce the section map (purpose, key message, content, visual, CTA per section) using \`templates/section-map.md\`. Match length to awareness: problem-unaware/cold traffic needs sections 1–8; product-aware/warm traffic (brand search, referrals, retargeting) usually needs hero, proof, pricing, FAQ, final CTA — every extra section is another chance to leave.
   **Objection mining:** list the top 5 objections from sales calls, support tickets, reviews (yours and competitors') before writing; each must be answered in a named section next to proof. Copy written without this list answers questions nobody asked.
3. Write copy hierarchy for hero and section headers (3 hero options).
4. Produce the Figma layout spec + ASCII wireframe for desktop and mobile.
5. For redesigns: audit current page against the section order and the checklist; list issues with severity.
6. Propose an A/B test backlog: hypothesis, change, primary metric, and the traffic needed. Compute it, don't guess: \`python scripts/ab_sample_size.py --baseline 0.032 --mde 0.1,0.15,0.25,0.5 --weekly-visitors 6000\` prints visitors per arm and whole weeks needed for each detectable lift (two-proportion formula, alpha 0.05 two-sided, power 0.8, Bonferroni for >2 arms). If only lifts of 25%+ are detectable in ≤ 4 weeks, recommend bold changes (new hero angle, offer, page length) over button colours, or qualitative methods (5-second test, interviews, recordings). Prioritise with ICE but cap Confidence at 5/10 for any idea without user evidence.
7. **5-second test before launch:** show the hero to 5+ people from the audience for 5 s; they should be able to say what it is, who it's for and what to click. Fix the hero until they can.

## Example
Input: "Landing page for our AI note-taking app launch; paid LinkedIn traffic to start; goal = free trial; ~6,000 visitors/week expected; current waitlist page converts 3.2%."
- Traffic is cold → full 8-section argument; hero options: A) outcome "Meeting notes that write themselves — and assign the follow-ups", B) pain "Stop rewatching recordings to find what was decided", C) identity "The note-taker for teams that live in Zoom".
- Objections mined from the waitlist survey: privacy of recordings → FAQ + security section near pricing; "another bot in my meetings" → how-it-works shows the no-bot mode (only if it exists).
- Test math: \`ab_sample_size.py --baseline 0.032 --weekly-visitors 6000\` → a 25% lift needs ~8.5k visitors per arm (3 weeks); a 10% lift needs 17 weeks → first test is hero angle A vs B, not CTA colour.

## Output format
\`\`\`
Goal: Start free trial | Traffic: cold paid social | Archetype: long-form SaaS
| # | Section | Visitor question | Key message | Content | CTA |
Hero options: A) ... B) ... C) ...
Figma spec: frames, grid, spacing, type, auto layout tree
Wireframe (desktop + mobile)
Test backlog: | hypothesis | change | metric | baseline | MDE | weeks needed |
\`\`\`
Use \`templates/section-map.md\` for the deliverable skeleton and \`scripts/ab_sample_size.py\` for every test-duration claim.

## Quality checklist
- [ ] One primary conversion goal; one primary CTA label.
- [ ] Hero answers what/for whom/why in 5 seconds.
- [ ] Proof is real and specific, placed near decisions.
- [ ] Objections answered (FAQ/pricing/risk reversal).
- [ ] Mobile hero shows headline + CTA above the fold.
- [ ] Accessible contrast and heading order.

## Pitfalls to avoid
- Clever headlines that don't say what the product does.
- Feature lists without outcomes.
- Multiple competing CTAs (demo, trial, newsletter, contact) with equal weight.
- Fake scarcity or countdown timers — manipulative and erodes trust; may breach consumer-protection rules.
- Carousels for key messages (most visitors only see the first slide).
`,
    files: [
      {
        path: "scripts/ab_sample_size.py",
        content: `#!/usr/bin/env python3
"""How much traffic does a landing-page A/B test need? Two-proportion sample size + duration.

Usage:
  python ab_sample_size.py --baseline 0.032 --mde 0.15 --weekly-visitors 6000
  python ab_sample_size.py --baseline 0.032 --mde 0.10,0.15,0.25,0.5 --weekly-visitors 6000 --variants 3

--baseline         current conversion rate of the page (0.032 = 3.2%)
--mde              minimum detectable effect, RELATIVE (0.15 = detect a lift from 3.2% to 3.68%);
                   comma-separate several values to see the trade-off table
--weekly-visitors  visitors entering the test per week (all variants combined)
--variants         arms including control (default 2); each extra arm needs the same n
--alpha / --power  defaults 0.05 two-sided and 0.80 (common conventions, not laws)

Formula: n per arm = (z_{1-a/2} * sqrt(2 p_bar (1 - p_bar)) + z_{power} * sqrt(p1(1-p1) + p2(1-p2)))^2 / (p2 - p1)^2
with a Bonferroni-adjusted alpha when comparing several variants to control.
Duration is rounded UP to whole weeks so weekday/weekend cycles are balanced.
Standard library only.
"""
import argparse
import math
from statistics import NormalDist


def n_per_arm(p1, rel_mde, alpha, power, comparisons=1):
    p2 = p1 * (1 + rel_mde)
    if not 0 < p1 < 1 or not 0 < p2 < 1:
        raise ValueError("baseline and baseline*(1+mde) must be between 0 and 1")
    a = alpha / comparisons
    z_a, z_b = NormalDist().inv_cdf(1 - a / 2), NormalDist().inv_cdf(power)
    pbar = (p1 + p2) / 2
    num = (z_a * math.sqrt(2 * pbar * (1 - pbar)) + z_b * math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2
    return math.ceil(num / (p2 - p1) ** 2), p2


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--baseline", type=float, required=True)
    ap.add_argument("--mde", default="0.1,0.2,0.3")
    ap.add_argument("--weekly-visitors", type=float, default=0)
    ap.add_argument("--variants", type=int, default=2)
    ap.add_argument("--alpha", type=float, default=0.05)
    ap.add_argument("--power", type=float, default=0.8)
    a = ap.parse_args()
    comps = max(1, a.variants - 1)
    print(f"Baseline {a.baseline:.2%}, {a.variants} arms, alpha {a.alpha} two-sided"
          f"{' (Bonferroni /' + str(comps) + ')' if comps > 1 else ''}, power {a.power}\\n")
    print("| Relative MDE | Detects | Visitors per arm | Total visitors | Weeks |")
    print("|---|---|---|---|---|")
    verdicts = []
    for m in [float(x) for x in a.mde.split(",") if x.strip()]:
        n, p2 = n_per_arm(a.baseline, m, a.alpha, a.power, comps)
        total = n * a.variants
        weeks = math.ceil(total / a.weekly_visitors) if a.weekly_visitors else None
        print(f"| {m:.0%} | {a.baseline:.2%} -> {p2:.2%} | {n:,} | {total:,} | {weeks if weeks else '-'} |")
        verdicts.append((m, weeks))
    if a.weekly_visitors:
        ok = [m for m, w in verdicts if w and w <= 4]
        print()
        if ok:
            print(f"Testable within 4 weeks: effects of {min(ok):.0%} relative or larger. Run full weeks; "
                  "do not stop early when the dashboard first shows significance.")
        else:
            print("No listed effect is detectable within 4 weeks: make a bigger, bolder change, test a "
                  "higher-traffic page or step (e.g. CTA click instead of purchase), or use qualitative "
                  "methods (5-second tests, user interviews, session recordings) instead of an A/B test.")


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "templates/section-map.md",
        content: `# Landing page section map — [Product] / [Page]

Goal (one): ______  · Primary CTA label (same everywhere): "______"
Traffic: cold / warm / mixed — source: ______ · Awareness: problem-unaware / problem-aware / solution-aware / product-aware
Proof inventory (real only): logos __ · named testimonials __ · numbers __ · reviews __ · badges actually held __

## Section map
| # | Section | Visitor question | Key message (1 line) | Content & proof | Visual | CTA | Keep for warm traffic? |
|---|---|---|---|---|---|---|---|
| 1 | Hero | What is it, is it for me? | | | | primary + secondary | yes |
| 2 | Social proof | Who else uses it? | | | | — | yes |
| 3 | Problem | Why do I need it? | | | | — | cold only |
| 4 | How it works | How does it work? | | | | — | yes |
| 5 | Use cases / testimonials | Will it work for me? | | | | soft | yes |
| 6 | Pricing / risk reversal | What does it cost, what's the catch? | | | | primary | yes |
| 7 | FAQ | What if…? | | | | — | yes |
| 8 | Final CTA | OK, let's go | | | | primary | yes |

## Hero copy options
| | Angle | Headline | Subhead (≤ 25 words) | CTA | Friction reducer (only if true) |
|---|---|---|---|---|---|
| A | Outcome | | | | |
| B | Pain | | | | |
| C | Identity | | | | |

## 5-second test (run before launch with 5+ people from the audience)
Show the hero for 5 s, hide it, ask: 1) What does this product do? 2) Who is it for? 3) What would you click? — Pass = most answers match the key message.

## Objection → answer placement
| Objection (from sales calls, reviews, support) | Answer | Section | Proof attached |
|---|---|---|---|

## Test backlog
| # | Hypothesis | Change | Primary metric | Baseline | MDE | Weeks needed (ab_sample_size.py) | Priority |
|---|---|---|---|---|---|---|---|
`,
      },
    ],
  },
  {
    slug: "icon-system-guidelines",
    title: "Icon System Designer & SVG Linter",
    category: "figma-design",
    tagline: "Define a consistent icon family in Figma and lint every exported SVG before it ships.",
    description: "Creates icon system guidelines and enforces them: grid and keyline shapes, live area and padding, stroke width and caps, corner radius, optical sizing at 16, 20 and 24 px, metaphors and naming, Figma component setup, SVG export and SVGO optimization, plus a Python linter that checks viewBox, currentColor, stroke consistency, forbidden elements and editor cruft. Use when the user asks to design an icon set, create icon guidelines, prepare icons for developers, optimize SVG icons, or check an icon library for consistency.",
    tools: ["Figma","SVGO","Python","Lucide","Material Symbols"],
    tags: ["icons","svg","icon design","design system","svgo","figma components"],
    level: "intermediate",
    compatibility: ["claude-code","claude-ai","claude-api"],
    outcomes: ["Icon guidelines: grid, keylines, stroke, corners, metaphors, naming","Figma component structure for the icon library","SVGO v4 config that keeps viewBox and file-prefixes ids (no dangling clip-path references)","Lint report for every icon with errors and warnings"],
    examplePrompts: ["Write icon guidelines for our product so all 200 icons look like one family","Check these exported SVG icons before we publish the icon package","We mix Material and custom icons, how do we make them consistent?"],
    publishedAt: "2026-11-17",
    body: `# Icon System Designer & SVG Linter

You make icon sets feel like one family and ship clean SVGs. Consistency comes from shared geometry rules (grid, keylines, stroke, corners) and from mechanical checks on export. Bundled: \`scripts/svg_icon_lint.py\` (tested) and \`templates/svgo.config.mjs\`.

## When to use
- Starting a custom icon set or extending one.
- Mixing third-party libraries (Lucide, Heroicons, Material Symbols, Phosphor) with custom icons.
- Preparing icons for a code package (React components, sprite, icon font alternative).
- Auditing an existing library.

## Inputs to gather
1. Style: outline (stroke), filled, duotone; corner character (sharp, rounded); brand personality.
2. Base size(s): 24 px is the most common base; 16/20 px variants for dense UI.
3. Existing library to match (if extending Lucide-style: 24 grid, 2 px stroke, round caps/joins).
4. Delivery: SVG files, React components (e.g. via SVGR), sprite.
5. List of needed icons/metaphors.

## Guidelines to define
1. **Grid & live area (24 px base):** 24×24 artboard, 2 px padding → 20×20 live area. Keyline shapes for optical balance: circle ~20 px diameter, square ~18×18, portrait rectangle ~16×20, landscape ~20×16. Circles look smaller than squares at the same size, so they get slightly larger keylines.
2. **Stroke:** one width for the family at the base size (1.5 or 2 px at 24). Caps and joins: round for friendly UI, square/miter for technical feel — pick one. Strokes centered on the path in the source; outline strokes only if the delivery format requires fills.
3. **Pixel alignment:** with 2 px strokes, put straight line paths on whole pixels; with 1 px or odd strokes, on half pixels — so edges render crisp at 1×.
4. **Corners:** outer corner radius (e.g. 2 px) and inner radius rules; consistent across icons.
5. **Optical sizes:** don't just scale 24→16. Redraw 16 px icons with fewer details and the same visual stroke weight (e.g. 1.5 px at 16).
6. **Metaphors:** one concept = one metaphor everywhere (trash for delete, not sometimes an X); prefer widely understood metaphors; avoid text/letters inside icons (localization); avoid culturally specific gestures.
7. **Naming:** kebab-case, object first then modifier: \`arrow-left\`, \`user-plus\`, \`file-text\`, \`chevron-down\`. Size suffix only if multiple optical sizes exist (\`search-16\`). Keep a synonyms list for search (delete → trash, remove, bin).
8. **Color:** icons use \`currentColor\` so they inherit text color; no hard-coded fills. Duotone: second tone via opacity or a CSS variable, documented.
9. **Accessibility:** decorative icons \`aria-hidden="true"\`; icon-only buttons need an accessible name (\`aria-label\` or visually hidden text); meaningful icons need 3:1 contrast against the background (WCAG 1.4.11).

## Figma setup
- One component per icon, frame 24×24, named with the kebab-case name (slashes for categories in the asset panel: \`navigation/arrow-left\` — export name drops the category).
- Vector layers flattened only at export time (keep editable strokes in the source); boolean groups cleaned.
- Use a shared "keyline grid" component behind icons while drawing (hidden in final components).
- Component description with keywords/synonyms so they're searchable in the assets panel.
- Export: SVG, "Outline text" on, "Include id attribute" off, "Simplify stroke" on.

## Workflow
1. Write the guidelines (sections above) tailored to the style and base size.
2. Audit the requested icon list: metaphors, naming, duplicates.
3. After export, optimize with SVGO v4 using \`templates/svgo.config.mjs\` (\`npx svgo -f icons/ -o dist/icons/ --config svgo.config.mjs\`). The config keeps \`viewBox\`, strips width/height, converts colors to \`currentColor\`, removes classes, \`data-*\` and editor metadata, limits precision, and **prefixes ids with the file name** instead of deleting them. Deleting ids is a classic trap: Figma exports a frame \`<clipPath id="clip0_…">\` referenced by \`clip-path="url(#clip0_…)"\`; strip the id and the reference dangles (renderers may then drop the shape), keep generic ids and two inlined icons fight over \`#a\`. Better still, turn off "Clip content" on icon frames so no clipPath is exported.
4. Lint (Claude Code):
   \`\`\`bash
   python scripts/svg_icon_lint.py icons/ --size 24 --stroke 2 --style outline --json lint.json
   \`\`\`
   Errors: wrong viewBox/size, hard-coded colors, stroke width mismatch (stroke is resolved through parent \`<g>\` elements), filled-style icons with strokes, forbidden elements (\`<text>\`, \`<image>\`, \`<style>\`, \`<script>\`), inline styles, non-kebab file names, **dangling \`url(#id)\`/\`href="#id"\` references**. Warnings: frame \`<clipPath>\` and \`transform\` artifacts from Figma, unused or non-prefixed ids, classes, editor namespaces, > 2 decimals, missing round caps/joins, file > 2 KB. Colours inside \`<clipPath>\` are ignored and black/white inside \`<mask>\` are allowed, so the linter does not cry wolf on legitimate masks. Exit code 1 on any error, so it can gate a CI job.
5. Fix in Figma (source of truth), re-export, re-lint until 0 errors.
6. Package: SVGR for React (\`npx @svgr/cli --icon --typescript -d src/icons icons/\`), or sprite. Each component should accept \`size\`, \`strokeWidth\` and \`aria-label\` props.

## Example
Input: "Check these 40 exported icons before we publish; our system is 24 px, 2 px stroke, outline."
\`\`\`bash
npx svgo -f exported/ -o dist/icons/ --config templates/svgo.config.mjs
python scripts/svg_icon_lint.py dist/icons/ --size 24 --stroke 2 --style outline --json lint.json
\`\`\`
Typical findings and fixes: \`Bad_Icon.svg\` not kebab-case → rename \`bad-icon.svg\`; \`stroke="#1E1E1E"\` → SVGO's convertColors fixes it, but find out why the source had a hex (detached instance?); \`stroke-width 1.5\` → redraw in Figma at 2 px, don't patch the SVG; \`<clipPath> present\` → uncheck Clip content on the frame and re-export. Report: "40 icons, 3 errors in 2 files, 9 warnings — blocking: stroke width on \`filter.svg\`, dangling clip reference on \`map-pin.svg\`."

## Output format
- Guidelines document (sections 1–9), with a spec table: base size, live area, stroke, caps/joins, corner radius, keylines.
- Icon inventory table: name | metaphor | category | status | notes.
- Lint summary and per-file issues.

## Quality checklist
- [ ] Single stroke width and cap/join style across the family at each size.
- [ ] All icons on the same grid with consistent padding.
- [ ] \`currentColor\` everywhere; \`viewBox="0 0 24 24"\` preserved.
- [ ] Names kebab-case and consistent object-modifier order.
- [ ] Lint: 0 errors.

## Pitfalls to avoid
- Mixing libraries with different stroke widths (1.5 vs 2) on the same screen.
- Scaling 24 px icons down to 12 px for dense tables — blurry and too thin.
- SVGO removing \`viewBox\` (older default) — icons stop scaling; the provided config guards against it.
- \`removeAttrs: ["id"]\` in an SVGO config — leaves dangling \`url(#…)\` references from Figma clip paths.
- Icons containing text or numerals that need translation.
`,
    files: [
      {
        path: "templates/svgo.config.mjs",
        content: `// SVGO config for single-colour UI icons.
// Usage: npx svgo -f icons/ -o dist/icons/ --config svgo.config.mjs
// Written for SVGO v4 (removeViewBox is no longer part of preset-default there).
// On SVGO v3 add \`params: { overrides: { removeViewBox: false } }\` to preset-default,
// otherwise SVGO v3 strips viewBox and icons stop scaling.
//
// Do NOT add "id" to removeAttrs: Figma exports reference ids (clip-path="url(#clip0)"),
// and deleting the id leaves a dangling reference that some renderers treat as an error.
// preset-default's cleanupIds minifies ids; prefixIds makes them unique per file so icons
// inlined on the same page never collide.
export default {
  multipass: true,
  floatPrecision: 2,
  plugins: [
    "preset-default",
    "removeDimensions", // drop width/height, keep viewBox so CSS controls size
    { name: "convertColors", params: { currentColor: true } }, // every colour -> currentColor (single-colour icons only!)
    { name: "removeAttrs", params: { attrs: ["class", "data-.*"] } },
    "prefixIds", // prefix = file name, e.g. "arrow-left__a"
    "sortAttrs",
  ],
};
`,
      },
      {
        path: "scripts/svg_icon_lint.py",
        content: `#!/usr/bin/env python3
"""Lint a folder of SVG icons against icon-system rules before publishing.

Usage:
  python svg_icon_lint.py icons/ --size 24 --stroke 2 --style outline
  python svg_icon_lint.py icons/ --size 20 --style filled --json report.json

Checks per file:
  - file name is kebab-case (e.g. arrow-left.svg), optional size suffix allowed (arrow-left-24.svg)
  - root viewBox equals "0 0 SIZE SIZE"; width/height (if present) match SIZE
  - colors use currentColor (or none) so icons inherit text color; no hard-coded hex/rgb
  - outline style: stroke-width equals --stroke everywhere; filled style: no strokes
  - stroke-linecap/linejoin are round (outline) for a consistent family look (warn)
  - forbidden elements: <image>, <text>, <foreignObject>, <style>, <script>; inline style="..." attributes
  - leftover editor cruft: ids, class names, data-*, sodipodi/inkscape/figma namespaces
  - coordinate precision > 2 decimals (bloat), file size > 2 KB (warn)
  - Figma export artifacts: frame <clipPath>, transform attributes (warn)
  - dangling url(#id) / href="#id" references (error)
Colours inside <clipPath> are ignored; black/white inside <mask> are allowed. stroke is
resolved through parent <g> elements.
Exit code 1 if any error. Standard library only.
"""
import argparse
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

SVG_NS = "http://www.w3.org/2000/svg"
FORBIDDEN = {"image", "text", "foreignObject", "style", "script"}
COLOR_ATTRS = ("fill", "stroke", "stop-color", "color")
OK_COLORS = {"currentcolor", "none", "inherit", "transparent"}
KEBAB = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
LONG_DECIMAL = re.compile(r"\\d+\\.\\d{3,}")


def local(tag):
    return tag.split("}", 1)[1] if "}" in tag else tag


def lint(path: Path, size: int, stroke: float, style: str):
    errors, warnings = [], []
    stem = path.stem
    if not KEBAB.match(stem):
        errors.append(f"file name '{path.name}' is not kebab-case")
    raw = path.read_text(encoding="utf-8")
    if len(raw.encode()) > 2048:
        warnings.append(f"{len(raw.encode())} bytes - run SVGO; icons are usually < 1 KB")
    if re.search(r"(sodipodi|inkscape|xmlns:figma|data-name|sketch:)", raw):
        warnings.append("editor metadata/namespaces present - strip with SVGO")
    if LONG_DECIMAL.search(raw):
        warnings.append("coordinates with > 2 decimals - round (SVGO floatPrecision: 2)")
    try:
        root = ET.fromstring(raw)
    except ET.ParseError as e:
        return [f"invalid XML: {e}"], warnings
    if local(root.tag) != "svg":
        return ["root element is not <svg>"], warnings
    vb = (root.get("viewBox") or "").split()
    if vb != ["0", "0", str(size), str(size)]:
        errors.append(f"viewBox is '{root.get('viewBox')}', expected '0 0 {size} {size}'")
    for dim in ("width", "height"):
        v = root.get(dim)
        if v and v.replace("px", "") not in (str(size), "1em", "100%"):
            errors.append(f"{dim}='{v}' does not match {size}")
    strokes_seen = set()
    parent = {c: p for p in root.iter() for c in p}

    def inherited(el, attr, default="none"):
        while el is not None:
            if el.get(attr):
                return el.get(attr)
            el = parent.get(el)
        return default

    def inside(el, names):
        el = parent.get(el)
        while el is not None:
            if local(el.tag) in names:
                return True
            el = parent.get(el)
        return False

    for el in root.iter():
        name = local(el.tag)
        if name == "clipPath":
            warnings.append("<clipPath> present - usually a Figma frame-clip export artifact; remove it "
                            "(uncheck 'Clip content' on the icon frame) unless the icon really needs it")
        if el.get("transform") and name != "svg":
            warnings.append(f"<{name}> transform='{el.get('transform')[:30]}' - flatten transforms into path data")
        if name in FORBIDDEN:
            errors.append(f"forbidden element <{name}>")
        if el.get("style"):
            errors.append(f"<{name}> has inline style='{el.get('style')[:40]}' - use attributes")
        if el.get("class"):
            warnings.append(f"<{name}> class='{el.get('class')}' - editor leftovers")
        for attr in COLOR_ATTRS:
            val = el.get(attr)
            if inside(el, {"clipPath"}) or (inside(el, {"mask"}) and val and val.lower() in ("white", "black", "#fff", "#000", "#ffffff", "#000000")):
                continue  # clip geometry colour is ignored; black/white are meaningful inside masks
            if val and val.strip().lower() not in OK_COLORS and not val.startswith("url("):
                errors.append(f"<{name}> {attr}='{val}' - use currentColor")
        sw = el.get("stroke-width")
        if sw:
            strokes_seen.add(sw)
        if name in {"path", "circle", "rect", "line", "polyline", "polygon", "ellipse"}:
            if inside(el, {"clipPath", "mask", "defs"}):
                continue
            has_stroke = inherited(el, "stroke").lower() != "none"
            if style == "filled" and has_stroke:
                errors.append(f"<{name}> has a stroke but style is 'filled'")
    ids = {el.get("id") for el in root.iter() if el.get("id")}
    refs = set(re.findall(r"url\\(#([^)]+)\\)", raw)) | set(re.findall(r'href="#([^"]+)"', raw))
    for ref in sorted(refs - ids):
        errors.append(f"dangling reference #{ref} - the element it points to was removed (check your SVGO config)")
    for i in sorted(ids - refs):
        warnings.append(f"unused id='{i}' - editor leftover")
    for i in sorted(ids & refs):
        if "__" not in i:
            warnings.append(f"id='{i}' is not file-prefixed - collides when several icons are inlined (SVGO prefixIds)")
    if style == "outline":
        root_sw = root.get("stroke-width")
        widths = strokes_seen | ({root_sw} if root_sw else set())
        if not widths:
            warnings.append(f"no stroke-width set (browser default is 1, expected {stroke})")
        for w in widths:
            try:
                if abs(float(w) - stroke) > 1e-6:
                    errors.append(f"stroke-width {w} differs from system stroke {stroke}")
            except ValueError:
                errors.append(f"stroke-width '{w}' is not a number")
        for attr in ("stroke-linecap", "stroke-linejoin"):
            vals = {el.get(attr) for el in root.iter() if el.get(attr)}
            if vals and vals != {"round"}:
                warnings.append(f"{attr} {sorted(vals)} - family uses round")
            if not vals:
                warnings.append(f"{attr} not set (defaults to butt/miter)")
    return errors, warnings


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("folder")
    ap.add_argument("--size", type=int, default=24)
    ap.add_argument("--stroke", type=float, default=2.0)
    ap.add_argument("--style", choices=["outline", "filled"], default="outline")
    ap.add_argument("--json", default="")
    a = ap.parse_args()
    files = sorted(Path(a.folder).rglob("*.svg"))
    if not files:
        sys.exit(f"No .svg files in {a.folder}")
    report, n_err, n_warn = {}, 0, 0
    for f in files:
        e, w = lint(f, a.size, a.stroke, a.style)
        report[str(f)] = {"errors": e, "warnings": w}
        n_err += len(e)
        n_warn += len(w)
        status = "FAIL" if e else ("warn" if w else "ok")
        print(f"[{status:4}] {f.name}")
        for m in e:
            print(f"        ERROR {m}")
        for m in w:
            print(f"        warn  {m}")
    print(f"\\n{len(files)} icons, {n_err} errors, {n_warn} warnings")
    if a.json:
        Path(a.json).write_text(json.dumps(report, indent=2), encoding="utf-8")
    sys.exit(1 if n_err else 0)


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "figma-variables-theming",
    title: "Figma Variables & Theming Architect",
    category: "figma-design",
    tagline: "Collections, modes, aliases and scopes set up right: light/dark, multi-brand and density themes in Figma.",
    description: "Architects Figma variables for theming: collection structure (primitives, semantic, component), modes for light and dark, brands or density, aliasing, scopes that keep pickers clean, code syntax for Dev Mode, migration from color styles, and plan limits. Includes an idempotent Plugin API script that creates a Primitives and Semantic (Light/Dark) variable system. Use when the user asks to set up Figma variables, build dark mode in Figma, create multi-brand themes, migrate styles to variables, or clean up a messy variables panel.",
    tools: ["Figma","Figma Variables","Figma Plugin API","TypeScript"],
    tags: ["figma variables","theming","dark mode","design system","multi-brand","design tokens"],
    level: "advanced",
    compatibility: ["claude-code","claude-ai","claude-api","agent-sdk"],
    outcomes: ["Variable collection and mode architecture with naming rules","Scope and code-syntax settings so designers pick the right variables","Idempotent plugin script that creates the variable system","Migration plan from color/text styles to variables"],
    examplePrompts: ["Set up Figma variables for light and dark mode for our design system","We have 3 brands sharing components, how should our Figma variable collections work?","Migrate our 140 color styles to variables without breaking files"],
    publishedAt: "2026-12-08",
    body: `# Figma Variables & Theming Architect

You set up Figma variables so themes switch with one click, designers only see the variables they should use, and Dev Mode shows the same names engineers use in code. Bundled: \`scripts/create-variables.ts\`, a type-checked plugin script (Plugin API, dynamic-page safe) that builds a Primitives + Semantic (Light/Dark) system and can be re-run safely.

## When to use
- First-time variables setup, or restructuring a messy one.
- Dark mode, high contrast, multi-brand, density (compact/comfortable) theming.
- Migrating from styles to variables.
- Aligning Figma variables with code tokens.

## Inputs to gather
1. Current state: color styles, existing variables, libraries and how many files consume them.
2. Theming axes: light/dark? brands? density? platform (web/iOS)?
3. Figma plan: the number of modes per collection depends on plan (Free plans are limited to a single mode — check current limits on the user's plan before designing many modes).
4. Code tokens naming (to mirror), and whether tokens are generated from Figma or the other way around.

## Architecture
1. **Primitives collection** — raw values, one mode ("Value"): \`color/blue/600\`, \`space/4\`, \`radius/md\`. **Scopes: none** (hidden from pickers) so designers can't apply raw colors.
2. **Semantic collection** — purpose names with modes per theme axis: \`bg/default\`, \`text/muted\`, \`border/focus\`, \`action/primary\`. Values are **aliases** to primitives. Scopes narrow each variable to where it belongs: \`bg/*\` → Frame fill + Shape fill; \`text/*\` → Text fill; \`border/*\` → Stroke; spacing → Gap + Width/Height; radius → Corner radius.
3. **Multiple axes:** one collection per independent axis. Example: \`Brand\` (Acme, Globex) for brand primitives selection, \`Theme\` (Light, Dark) for semantic color. Modes in different collections combine (a frame can be Globex + Dark). Don't multiply axes into one collection (Acme-Light, Acme-Dark, Globex-Light…) — it explodes maintenance.
4. **Component collection** (optional) — only for components needing independent theming (\`button/primary/bg\`), aliasing semantic variables.
5. **Naming:** slash groups become folders (\`text/muted\`). Mirror code tokens exactly: the bundled script sets Web code syntax to \`var(--color-text-muted)\` for semantic colours and \`var(--color-blue-600)\` / \`var(--space-4)\` for primitives — the same names the DTCG → CSS pipeline produces — so Dev Mode output can be pasted into code. Set iOS/Android syntax too if those platforms consume tokens.
6. **Alias depth ≤ 2:** component → semantic → primitive, never longer. Deep chains make "where does this blue come from?" unanswerable in the Variables panel and break silently when a middle variable is deleted.
7. **Mode names = code theme names:** call modes exactly what the code uses (\`Light\`/\`Dark\` ↔ \`data-theme="light|dark"\`), so an exported JSON maps 1:1 without a translation table.
8. **Number/string/boolean variables** for spacing, radii, type sizes, copy variants and visibility toggles (prototyping).

## Workflow
1. **Audit** existing styles/variables: list, cluster duplicates, map each to a primitive and (if used semantically) a semantic name.
2. **Design** the collections, modes and naming (table form) and confirm with the user.
3. **Create** them: manually in the Variables panel, or run the bundled script as a development plugin:
   - Copy the plugin scaffold (manifest with \`"documentAccess": "dynamic-page"\`, \`@figma/plugin-typings\`), put \`create-variables.ts\` in \`src/\`, edit the \`PRIMITIVES\`, \`SEMANTIC\` and \`SPACING\` maps, \`npm run build\`, point manifest \`main\` to the compiled file and run it from Plugins → Development.
   - It reuses collections/variables by name (idempotent), renames the default mode, adds modes, creates aliases with \`figma.variables.createVariableAlias\`, sets \`scopes\` and \`setVariableCodeSyntax("WEB", ...)\`.
4. **Apply** variables in the component library: bind fills/strokes/gaps/radii. In plugins, bind paints with \`figma.variables.setBoundVariableForPaint(paint, "color", variable)\` and reassign \`node.fills\`; bind numeric fields with \`node.setBoundVariable("itemSpacing", variable)\`.
5. **Theme switching:** set the mode on a top-level frame or page (Appearance → mode per collection); child frames inherit unless overridden. Prototype preview can switch modes with Set variable mode actions.
6. **Migrate styles** safely: create variables first, then update styles to reference variables (styles can use variables), so existing instances keep working; later replace style usage with variables directly; deprecate old styles with a prefix (e.g. \`⚠ deprecated/\`) before deleting; publish library updates with notes.
7. **Sync with code:** export variables (REST API on eligible plans, a plugin, or Tokens Studio) to DTCG JSON → build CSS variables. Pick one source of truth and document the direction.

## Example
Input: "3 brands (Acme, Globex, Initech) share one component library; each needs light and dark."
Design: \`Primitives\` (1 mode, all brand ramps, scopes empty) → \`Brand\` collection (modes Acme / Globex / Initech; \`brand/primary/500\` etc. aliasing each brand's ramp) → \`Theme\` collection (modes Light / Dark; \`action/primary\` aliases \`brand/primary/600\` in Light and \`brand/primary/400\` in Dark). 3 + 2 = 5 modes to maintain instead of 6 combined modes, and adding a 4th brand is one new mode, not two. Check the plan allows 3 modes in one collection before committing. Script config: extend \`PRIMITIVES\`, add a \`Brand\` pass mirroring the Semantic loop, run as a development plugin, then set Brand + Theme modes on the top-level frame to preview each combination.

## Output format
\`\`\`
Collections
| Collection | Modes | Purpose | Scopes |
| Primitives | Value | raw palette, spacing, radii | none (hidden) |
| Theme | Light, Dark | semantic color | per variable |

Semantic variables
| Variable | Light | Dark | Scope | Code syntax |
| text/muted | gray/600 | gray/400 | Text fill | var(--color-text-muted) |

Migration steps + script config
\`\`\`

## Quality checklist
- [ ] Primitives hidden from pickers (empty scopes).
- [ ] Every semantic variable has a value in every mode, aliasing primitives.
- [ ] Scopes set so text variables don't appear in frame fills.
- [ ] Code syntax set to match code tokens.
- [ ] Contrast pairs pass WCAG AA in each mode (text 4.5:1, UI 3:1).
- [ ] One collection per theming axis.

## Pitfalls to avoid
- Raw hex values in semantic variables (breaks theming — always alias).
- One giant collection with every combination as a mode.
- Renaming variables casually — consumers' bindings survive renames, but code mappings and docs don't; treat names as API.
- Using the deprecated sync APIs (\`getLocalVariables\`, \`createVariable\` with a collection ID string) — they throw with dynamic-page access; the script uses the async and object-based forms.
- Designing for modes the user's plan can't create.
`,
    files: [
      {
        path: "scripts/create-variables.ts",
        content: `// Create (or update) a two-tier Figma variable system: Primitives (1 mode) + Semantic (Light/Dark),
// with aliases, scopes and Web code syntax. Run as a development plugin: set "main" in manifest.json
// to the compiled file (dist/create-variables.js) and Plugins > Development > your plugin.
// Idempotent: re-running updates values instead of duplicating variables.

const PRIMITIVES: Record<string, string> = {
  "blue/500": "#3B82F6", "blue/600": "#2563EB", "blue/400": "#60A5FA",
  "gray/0": "#FFFFFF", "gray/50": "#F9FAFB", "gray/200": "#E5E7EB", "gray/500": "#6B7280",
  "gray/700": "#374151", "gray/900": "#111827", "gray/950": "#030712",
  "red/600": "#DC2626", "red/400": "#F87171",
};

// semantic name -> [light primitive, dark primitive, scopes]
const SEMANTIC: Record<string, [string, string, VariableScope[]]> = {
  "bg/default": ["gray/0", "gray/950", ["FRAME_FILL", "SHAPE_FILL"]],
  "bg/subtle": ["gray/50", "gray/900", ["FRAME_FILL", "SHAPE_FILL"]],
  "text/default": ["gray/900", "gray/50", ["TEXT_FILL"]],
  "text/muted": ["gray/500", "gray/200", ["TEXT_FILL"]],
  "border/default": ["gray/200", "gray/700", ["STROKE_COLOR"]],
  "action/primary": ["blue/600", "blue/400", ["FRAME_FILL", "SHAPE_FILL", "STROKE_COLOR"]],
  "feedback/danger": ["red/600", "red/400", ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL", "STROKE_COLOR"]],
};

const SPACING: Record<string, number> = { "space/1": 4, "space/2": 8, "space/3": 12, "space/4": 16, "space/6": 24, "space/8": 32 };

function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 };
}

async function getCollection(name: string): Promise<VariableCollection> {
  const all = await figma.variables.getLocalVariableCollectionsAsync();
  return all.find((c) => c.name === name) ?? figma.variables.createVariableCollection(name);
}

async function getVariable(name: string, collection: VariableCollection, type: VariableResolvedDataType): Promise<Variable> {
  for (const id of collection.variableIds) {
    const v = await figma.variables.getVariableByIdAsync(id);
    if (v && v.name === name) return v;
  }
  return figma.variables.createVariable(name, collection, type);
}

function ensureModes(collection: VariableCollection, names: string[]): string[] {
  // Rename the default mode to the first name, then add the rest if missing.
  const ids: string[] = [];
  names.forEach((n, i) => {
    const existing = collection.modes.find((m) => m.name === n);
    if (existing) ids.push(existing.modeId);
    else if (i === 0) { collection.renameMode(collection.modes[0].modeId, n); ids.push(collection.modes[0].modeId); }
    else ids.push(collection.addMode(n)); // Free plans allow only 1 mode per collection; this throws there
  });
  return ids;
}

function cssName(name: string): string {
  return \`var(--\${name.replace(/\\//g, "-")})\`;
}

async function main(): Promise<void> {
  const prim = await getCollection("Primitives");
  const [primMode] = ensureModes(prim, ["Value"]);
  const primVars: Record<string, Variable> = {};
  for (const [name, hex] of Object.entries(PRIMITIVES)) {
    const v = await getVariable(\`color/\${name}\`, prim, "COLOR");
    v.setValueForMode(primMode, hexToRgb(hex));
    v.scopes = []; // primitives hidden from pickers: designers should use semantic tokens
    v.setVariableCodeSyntax("WEB", cssName(\`color/\${name}\`));
    primVars[name] = v;
  }
  for (const [name, px] of Object.entries(SPACING)) {
    const v = await getVariable(name, prim, "FLOAT");
    v.setValueForMode(primMode, px);
    v.scopes = ["GAP", "WIDTH_HEIGHT"];
    v.setVariableCodeSyntax("WEB", cssName(name));
  }

  const sem = await getCollection("Semantic");
  const [light, dark] = ensureModes(sem, ["Light", "Dark"]);
  for (const [name, [l, d, scopes]] of Object.entries(SEMANTIC)) {
    const v = await getVariable(name, sem, "COLOR");
    v.setValueForMode(light, figma.variables.createVariableAlias(primVars[l]));
    v.setValueForMode(dark, figma.variables.createVariableAlias(primVars[d]));
    v.scopes = scopes;
    v.setVariableCodeSyntax("WEB", cssName(\`color/\${name}\`)); // var(--color-bg-default), same as the DTCG/CSS export
  }
  figma.closePlugin(\`Variables ready: \${Object.keys(PRIMITIVES).length + Object.keys(SPACING).length} primitives, \${Object.keys(SEMANTIC).length} semantic (Light/Dark)\`);
}

main().catch((err) => figma.closePlugin(\`Error: \${err instanceof Error ? err.message : String(err)}\`));
`,
      },
    ],
  },
];

export default skills;
