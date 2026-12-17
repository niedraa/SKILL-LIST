import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "blender-procedural-buildings",
    title: "Blender Procedural Building Generator",
    category: "blender-3d",
    tagline: "Generate city blocks of parametric buildings with real facades in one headless Blender command.",
    description: "Generates parametric buildings and city blocks in Blender 4.2+ with Python (bpy + bmesh): floors, window bays, recessed glazing, piers, cornices, parapets, rooftop units and material slots, in modern, classic or industrial styles. Runs headless and saves a .blend plus optional preview render. Use when the user asks for procedural buildings, a city block, background architecture, a skyline, archviz massing, or a Python script that creates buildings in Blender.",
    tools: ["Blender","Python","bpy","bmesh"],
    tags: ["blender","procedural modeling","architecture","bpy","city","python"],
    level: "intermediate",
    compatibility: ["claude-code","agent-sdk"],
    outcomes: ["A .blend file with one optimized mesh per building and 5 material slots","Row or block of varied buildings from a single seed, with a bounded floor range","Preview render (Cycles) of the generated block","A customized script variant for the user's style and dimensions"],
    examplePrompts: ["Generate 6 different classic Parisian-style buildings in Blender for a background","Write a Blender script that makes a 12-floor modern office tower with glass facade","I need a quick procedural city block for a game blockout, export-friendly"],
    publishedAt: "2026-01-14",
    featured: true,
    body: `# Blender Procedural Building Generator

You build architecture procedurally in Blender with Python. The bundled script \`scripts/procedural_building.py\` is a tested, headless-runnable generator (Blender 4.2 LTS through 5.x). Your job is to translate the user's architectural brief into parameters, run it, inspect the result, and extend the script when the brief needs features it doesn't have.

## When to use
- Background buildings, skylines, city blocks, archviz massing, game blockouts.
- The user wants a *script* (reproducible, parametric) rather than hand modeling.
- Batch-generating variations from seeds.

## Inputs to gather
1. **Use case:** hero close-up (needs detail, bevels, interiors) vs background/blockout (light geometry). This decides polycount.
2. **Style:** modern (large glazing, thin frames), classic (smaller windows, deep reveals, floor bands), industrial (brick color, wide windows). Or a reference image.
3. **Dimensions:** floors, floor-to-floor height (residential ~2.8–3.2 m, office ~3.5–4 m, ground-floor retail ~4–5 m), bays and bay width (typically 2.5–4 m).
4. **Count & layout:** single building, row along X, or grid.
5. **Output:** .blend only, preview render, or export (FBX/GLB) for a game engine.
6. Blender version (script targets 4.2+; flag if they're on 3.x — Principled socket names differ).

## How the generator works
- One \`bmesh\` per building, built from axis-aligned boxes tagged with **material indices** (Facade, Glass, Frame, Trim, Roof) → a single object per building = one draw call per material, cheap for viewports and engines.
- Core volume is inset by the reveal depth so the glass reads as recessed; piers between bays add facade rhythm; floor bands (classic/industrial) and a top cornice; parapet and random rooftop units.
- Ground floor gets taller shopfront glazing. A small random chance of blank bays breaks repetition.
- \`--count N\` varies floors and bays per building from one \`--seed\`, so results are reproducible; \`--floor-range 5-7\` bounds the floor variation.

## Workflow
1. **Map the brief to flags.** Example: "six Haussmann-ish buildings, 5–7 floors" → \`--style classic --floors 5 --count 6 --spacing 22 --seed 12\`.
2. **Run headless:**
   \`\`\`bash
   blender -b -P scripts/procedural_building.py -- --floors 8 --bays-x 6 --bays-y 4 --style modern --seed 7 --out building.blend --render preview.png
   \`\`\`
   Everything after \`--\` goes to the script. Paths are resolved to absolute paths, so relative paths are relative to the shell's working directory.
   **Detail budget by camera distance** (decide before generating): far background (> 150 m or under ~10% of frame height) → modern style, 3–4 bays per side, no bevels, consider a single textured box instead; mid-ground (30–150 m) → defaults; hero (< 30 m, fills the frame) → defaults + Bevel modifier, interior/lit windows, and hand-modelled entrance. Rendering 50 hero-detail buildings that sit in fog is the most common waste.
3. **Inspect:** read the console lines \`[building] Building_00: N floors, F faces, height H m\`. Sanity-check: background buildings should stay under ~5k faces each; if the user needs 200 buildings, keep bays modest or instance repeated buildings (Alt+D linked duplicates share mesh data).
4. **Look at the preview render** (if you can view images) and fix proportions: windows too wide → lower the width ratio in \`STYLE\`; facade too flat → increase \`depth\`.
5. **Extend when needed** (edit \`STYLE\` or \`build()\`):
   - *Balconies:* add boxes at \`z = floor * floor_height\` on selected bays, mat \`MAT_TRIM\`, depth 1–1.5 m, with a thin railing box.
   - *Setbacks / towers:* call \`build()\` twice with different footprints and stack the second at the first's height.
   - *Pitched roof:* replace the roof slab with a bmesh prism (create 6 verts, \`bm.faces.new\`).
   - *Bevels for close-ups:* add a Bevel modifier (\`limit_method='ANGLE'\`, width 0.02, segments 2) — keep it as a modifier so the base mesh stays light.
   - *Interior mapping / lit windows:* give the Glass material a random emission per object using the Object Info node's Random output into a ColorRamp → Emission Strength.
6. **Export if requested:** select buildings and \`bpy.ops.export_scene.gltf(filepath=..., export_format='GLB', use_selection=True, export_apply=True)\` or \`bpy.ops.export_scene.fbx(..., apply_unit_scale=True, axis_forward='-Z', axis_up='Y')\` for Unity/Unreal workflows.
7. **Report** what was generated: count, face totals, file paths, and the exact command to regenerate.

## Output format
\`\`\`
Generated: 6 buildings (classic), seed 12
Faces: 1,206 – 1,854 per building (total 8,940)
Files: block.blend, block.png
Regenerate: blender -b -P scripts/procedural_building.py -- --style classic --count 6 --spacing 22 --seed 12 --out block.blend --render block.png
Next options: balconies on floors 2-5 | lit windows | GLB export
\`\`\`

## Example
Input: "Six Haussmann-style buildings for the background of a street shot, 5–7 floors, render a preview."
Mapping: Haussmann → \`classic\` (floor bands, deep reveals, cornice); floor height 3.2 m; \`--floor-range 5-7\` keeps every building inside the brief (without it, \`--count\` varies floors from −2 to +4 around \`--floors\`); spacing 22 m so neighbours almost touch like a Paris block.
\`\`\`bash
blender -b -P scripts/procedural_building.py -- --style classic --floor-range 5-7 --floor-height 3.2 --count 6 --spacing 22 --seed 12 --out haussmann_block.blend --render haussmann_block.png
\`\`\`
Then report face counts per building and offer the extensions that matter for this style: mansard roof (pitched-roof prism with a steep lower slope) and wrought-iron balconies on floors 2 and 5.

## Quality checklist
- [ ] Real-world scale: 1 unit = 1 m; a floor is ~3 m, a door ~2.1 m.
- [ ] Glass recessed behind the facade plane (reads as depth in renders).
- [ ] No coplanar overlapping faces visible from the camera (z-fighting). The script offsets glass and frames; keep offsets ≥ 1 cm if you add parts.
- [ ] Normals consistent (\`recalc_face_normals\` is called) — check with Face Orientation overlay for custom additions.
- [ ] Repetition broken (seeded variation, blank bays, different rooftop units).
- [ ] Polycount appropriate to camera distance.

## Pitfalls to avoid
- Using boolean modifiers to cut hundreds of windows — slow and fragile. Additive geometry (as the script does) is faster and cleaner.
- Mixing up Blender 3.x and 4.x Principled BSDF names: 4.0+ uses \`Transmission Weight\`, \`Coat Weight\`, \`Emission Color\`. The script handles both for transmission.
- Running \`bpy.ops\` that require a 3D viewport in background mode; prefer \`bmesh\` and data API, as the script does.
- Relative render paths in background mode — always pass or compute absolute paths (\`os.path.abspath\`).
- When using the pip \`bpy\` module instead of the Blender binary, \`import bpy\` must come before \`import bmesh\` (the script does this).
`,
    files: [
      {
        path: "scripts/procedural_building.py",
        content: `"""Procedural building generator for Blender 4.2+ (also runs on 5.x).

Run headless:
  blender -b -P procedural_building.py -- --floors 8 --bays-x 6 --bays-y 4 --style modern --seed 7 --out building.blend
  blender -b -P procedural_building.py -- --count 5 --spacing 30 --out block.blend --render block.png

Everything is built with bmesh into ONE mesh per building with material slots
(Facade, Glass, Frame, Trim, Roof), so the result is light and export-friendly.
"""
import argparse
import math
import os
import random
import sys

import bpy  # import bpy before bmesh (required when using the pip 'bpy' module)
import bmesh
from mathutils import Matrix, Vector


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser(description="Procedural building generator")
    p.add_argument("--floors", type=int, default=6)
    p.add_argument("--bays-x", type=int, default=5, help="window bays along X")
    p.add_argument("--bays-y", type=int, default=3, help="window bays along Y")
    p.add_argument("--floor-height", type=float, default=3.2)
    p.add_argument("--bay-width", type=float, default=3.0)
    p.add_argument("--style", choices=["modern", "classic", "industrial"], default="modern")
    p.add_argument("--seed", type=int, default=1)
    p.add_argument("--count", type=int, default=1, help="number of buildings in a row")
    p.add_argument("--floor-range", default="", help="MIN-MAX floors per building with --count (default: floors-2 .. floors+4)")
    p.add_argument("--spacing", type=float, default=25.0)
    p.add_argument("--out", default="building.blend")
    p.add_argument("--render", default="", help="optional PNG path for a preview render")
    p.add_argument("--keep-scene", action="store_true", help="do not clear the default scene")
    return p.parse_args(argv)


STYLE = {
    #            facade rgba,              window ratio (w,h), frame depth, trim every floor, glass tint
    "modern": dict(facade=(0.80, 0.80, 0.78, 1), win=(0.82, 0.70), depth=0.12, trim=False, glass=(0.15, 0.22, 0.28, 1)),
    "classic": dict(facade=(0.72, 0.55, 0.42, 1), win=(0.45, 0.60), depth=0.25, trim=True, glass=(0.10, 0.12, 0.14, 1)),
    "industrial": dict(facade=(0.45, 0.22, 0.16, 1), win=(0.65, 0.55), depth=0.18, trim=True, glass=(0.20, 0.24, 0.22, 1)),
}
MAT_FACADE, MAT_GLASS, MAT_FRAME, MAT_TRIM, MAT_ROOF = range(5)


def principled(name, rgba, rough=0.6, metal=0.0, transmission=0.0):
    mat = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    if bpy.app.version < (5, 0, 0):  # node trees are always on (and use_nodes deprecated) in 5.x
        mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    # Blender 4.0+ socket name; older versions used "Transmission".
    key = "Transmission Weight" if "Transmission Weight" in bsdf.inputs else "Transmission"
    bsdf.inputs[key].default_value = transmission
    mat.diffuse_color = rgba  # viewport / solid-mode colour
    return mat


def add_box(bm, center, size, mat_index):
    """Add an axis-aligned box to bmesh \`bm\` and tag its faces with a material index."""
    m = Matrix.Translation(Vector(center)) @ Matrix.Diagonal(Vector((size[0], size[1], size[2], 1.0)))
    res = bmesh.ops.create_cube(bm, size=1.0, matrix=m)
    faces = {f for v in res["verts"] for f in v.link_faces}
    for f in faces:
        f.material_index = mat_index


def facade_windows(bm, rng, st, args, width, depth, axis, sign):
    """Place frames + glass on one facade. axis 'x' => facade faces +/-Y, spans X."""
    bays = args.bays_x if axis == "x" else args.bays_y
    span = width if axis == "x" else depth
    off = (depth if axis == "x" else width) / 2
    ww, wh = args.bay_width * st["win"][0], args.floor_height * st["win"][1]
    for floor in range(args.floors):
        z = floor * args.floor_height + args.floor_height * 0.55
        if floor == 0:
            wh_f, z_f = args.floor_height * 0.75, args.floor_height * 0.42  # taller ground-floor shopfronts
        else:
            wh_f, z_f = wh, z
        for b in range(bays):
            if floor > 0 and rng.random() < 0.04:  # occasional blank bay breaks repetition
                continue
            t = -span / 2 + args.bay_width * (b + 0.5)
            d = st["depth"]
            # Glass recessed by \`d\`, frame proud of the glass.
            if axis == "x":
                glass_c = (t, sign * (off - d), z_f)
                glass_s = (ww, 0.02, wh_f)
                frame_c = (t, sign * (off - d / 2), z_f - wh_f / 2 - 0.04)
                frame_s = (ww + 0.12, d + 0.04, 0.08)
            else:
                glass_c = (sign * (off - d), t, z_f)
                glass_s = (0.02, ww, wh_f)
                frame_c = (sign * (off - d / 2), t, z_f - wh_f / 2 - 0.04)
                frame_s = (d + 0.04, ww + 0.12, 0.08)
            add_box(bm, glass_c, glass_s, MAT_GLASS)
            add_box(bm, frame_c, frame_s, MAT_FRAME)  # sill


def build(args, index, mats, rng):
    st = STYLE[args.style]
    width, depth = args.bays_x * args.bay_width, args.bays_y * args.bay_width
    height = args.floors * args.floor_height
    bm = bmesh.new()

    # Core volume: slightly smaller than the window plane so glass reads as recessed.
    d = st["depth"]
    add_box(bm, (0, 0, height / 2), (width - 2 * d, depth - 2 * d, height), MAT_FACADE)
    # Pilasters between bays (vertical piers) give depth to the facade.
    pier = args.bay_width * (1 - st["win"][0])
    for i in range(args.bays_x + 1):
        x = -width / 2 + i * args.bay_width
        for sgn in (-1, 1):
            add_box(bm, (x, sgn * (depth / 2 - d / 2), height / 2), (pier, d, height), MAT_FACADE)
    for i in range(args.bays_y + 1):
        y = -depth / 2 + i * args.bay_width
        for sgn in (-1, 1):
            add_box(bm, (sgn * (width / 2 - d / 2), y, height / 2), (d, pier, height), MAT_FACADE)
    # Floor bands / cornices.
    for f in range(1, args.floors + 1):
        if st["trim"] or f == args.floors:
            z = f * args.floor_height
            add_box(bm, (0, 0, z), (width + 0.3, depth + 0.3, 0.25), MAT_TRIM)
    # Windows on all four facades.
    facade_windows(bm, rng, st, args, width, depth, "x", 1)
    facade_windows(bm, rng, st, args, width, depth, "x", -1)
    facade_windows(bm, rng, st, args, width, depth, "y", 1)
    facade_windows(bm, rng, st, args, width, depth, "y", -1)
    # Roof slab, parapet and a few rooftop units.
    add_box(bm, (0, 0, height + 0.1), (width - 0.2, depth - 0.2, 0.2), MAT_ROOF)
    for sgn in (-1, 1):
        add_box(bm, (0, sgn * (depth / 2 - 0.1), height + 0.6), (width, 0.2, 0.8), MAT_TRIM)
        add_box(bm, (sgn * (width / 2 - 0.1), 0, height + 0.6), (0.2, depth, 0.8), MAT_TRIM)
    for _ in range(rng.randint(1, 4)):
        sx, sy, sz = rng.uniform(1.5, 3.5), rng.uniform(1.5, 3.0), rng.uniform(1.0, 2.2)
        cx = rng.uniform(-width / 2 + sx, width / 2 - sx)
        cy = rng.uniform(-depth / 2 + sy, depth / 2 - sy)
        add_box(bm, (cx, cy, height + 0.2 + sz / 2), (sx, sy, sz), MAT_ROOF)

    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(f"Building_{index:02d}")
    bm.to_mesh(mesh)
    bm.free()
    for m in mats:
        mesh.materials.append(m)
    obj = bpy.data.objects.new(mesh.name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.location.x = index * args.spacing
    return obj, height


def setup_preview(args, max_height):
    scene = bpy.context.scene
    span = (args.count - 1) * args.spacing
    target = Vector((span / 2, 0, max_height * 0.4))
    cam_data = bpy.data.cameras.new("PreviewCam")
    cam_data.lens = 35
    cam = bpy.data.objects.new("PreviewCam", cam_data)
    scene.collection.objects.link(cam)
    dist = max(span, max_height) * 1.6 + 25
    cam.location = target + Vector((dist * 0.7, -dist * 0.9, dist * 0.45))
    cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam
    sun_data = bpy.data.lights.new("Sun", "SUN")
    sun_data.energy = 3.0
    sun_data.angle = math.radians(3)
    sun = bpy.data.objects.new("Sun", sun_data)
    sun.rotation_euler = (math.radians(50), 0, math.radians(35))
    scene.collection.objects.link(sun)
    ground = bpy.data.meshes.new("Ground")
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=dist * 2)
    bm.to_mesh(ground)
    bm.free()
    g = bpy.data.objects.new("Ground", ground)
    g.location = (span / 2, 0, 0)
    g.data.materials.append(principled("Ground", (0.35, 0.35, 0.35, 1), rough=0.9))
    scene.collection.objects.link(g)
    world = scene.world or bpy.data.worlds.new("World")
    scene.world = world
    world.color = (0.6, 0.7, 0.85)
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 32
    scene.render.resolution_x, scene.render.resolution_y = 1280, 720
    scene.render.filepath = os.path.abspath(args.render)
    bpy.ops.render.render(write_still=True)


def main():
    args = parse_args()
    if not args.keep_scene:
        bpy.ops.wm.read_factory_settings(use_empty=True)
    st = STYLE[args.style]
    mats = [
        principled("Facade", st["facade"], rough=0.85),
        principled("Glass", st["glass"], rough=0.05, transmission=0.0),
        principled("Frame", (0.05, 0.05, 0.05, 1), rough=0.4, metal=0.8),
        principled("Trim", tuple(c * 0.85 for c in st["facade"][:3]) + (1,), rough=0.7),
        principled("Roof", (0.25, 0.25, 0.25, 1), rough=0.9),
    ]
    rng = random.Random(args.seed)
    tallest = 0.0
    for i in range(args.count):
        a = argparse.Namespace(**vars(args))
        if args.count > 1:  # vary each building in a row
            if args.floor_range:
                lo, hi = (int(x) for x in args.floor_range.split("-"))
                a.floors = rng.randint(min(lo, hi), max(lo, hi))
            else:
                a.floors = max(2, args.floors + rng.randint(-2, 4))
            a.bays_x = max(2, args.bays_x + rng.randint(-1, 1))
        obj, h = build(a, i, mats, rng)
        tallest = max(tallest, h)
        print(f"[building] {obj.name}: {a.floors} floors, {len(obj.data.polygons)} faces, height {h:.1f} m")
    if args.render:
        setup_preview(args, tallest)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args.out))
    print(f"[building] saved {os.path.abspath(args.out)}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "blender-pbr-material-library",
    title: "Blender PBR Material Library Builder",
    category: "blender-3d",
    tagline: "Build a reusable asset library of procedural and texture-based PBR materials with previews.",
    description: "Creates physically based materials in Blender 4.2+ with Python: 12 procedural node materials (brushed steel, gold, oak, concrete, glass, car paint, rubber, neon, skin, velvet...) and automatic materials from PBR texture sets (base color, roughness, metallic, normal, height, AO) with correct color spaces. Marks them as assets, renders sphere previews and saves a library .blend. Use when the user asks for PBR materials, a material library, shader setup, importing a texture set, or fixing materials that look wrong.",
    tools: ["Blender","Python","Cycles","Poly Haven","ambientCG"],
    tags: ["blender","pbr","materials","shader nodes","asset library","texturing"],
    level: "intermediate",
    compatibility: ["claude-code","agent-sdk","claude-ai"],
    outcomes: ["Library .blend with materials marked as assets and tagged","Automatic node setups for Poly Haven, ambientCG and Substance texture folders (ARM/ORM, gloss, DirectX normals handled)","512px sphere preview render per material","Diagnosis of incorrect material setups (color space, normal map, metal/roughness values)"],
    examplePrompts: ["Turn my folder of ambientCG textures into a Blender asset library","Make me a realistic brushed aluminium and car paint material in Blender","Why does my normal map look inverted and my metal look like plastic?"],
    publishedAt: "2026-02-10",
    featured: true,
    body: `# Blender PBR Material Library Builder

You create correct, reusable physically based materials in Blender and package them as an asset library. The bundled \`scripts/pbr_library.py\` (tested on Blender 4.2+ and 5.x) builds procedural materials and converts PBR texture folders into node setups, then marks everything as assets.

## When to use
- Building a studio/personal material library.
- Importing texture sets from Poly Haven, ambientCG, Quixel or Substance exports.
- Creating specific procedural looks (metals, wood, concrete, glass, paint).
- Debugging a material that looks "off".

## Inputs to gather
1. Which materials (from the built-in list or new ones) and the target renderer (Cycles for accuracy; EEVEE for speed — transmission/SSS settings differ).
2. Texture folder path and naming convention, if converting sets.
3. Real-world scale of the objects (texture tiling depends on it).
4. Whether previews are needed and at what quality.

## Core PBR rules (apply these to every material)
- **Metallic is binary in reality:** 0 for dielectrics (plastic, wood, stone, skin), 1 for bare metal. Intermediate values only for transitions (dirt over metal) via masks.
- **Base color ranges:** dielectrics roughly sRGB 50–240 (avoid pure black/white); metals use their reflectance color (gold ≈ linear (1.0, 0.77, 0.34), silver/aluminium near-white grey).
- **Roughness carries the realism.** Add variation (noise, grunge, fingerprints) even for "smooth" materials; perfectly uniform roughness looks CG.
- **Color spaces:** base color/albedo = sRGB; roughness, metallic, normal, height, AO, opacity = **Non-Color**. Wrong color space is the #1 bug.
- **Normal maps:** Blender expects OpenGL (Y+). DirectX normal maps (common from Unreal/Substance DX exports) need the green channel inverted (Separate Color → 1 − G → Combine). The script prefers a GL map when both exist and builds that flip automatically when only a DX map is present. Tell-tale of a wrong convention: bumps look lit from below while the rest of the scene is lit from above.
- **AO:** don't multiply AO into base color for Cycles hero renders (Cycles computes occlusion); it can help in EEVEE or for stylized looks. The script multiplies it at factor 0.5 if present — set the Mix factor to 0 (or delete the node) for physically pure Cycles renders.
- **Packed maps:** ARM/ORM textures (Poly Haven \`_arm_\`, Unreal-style) pack AO in R, Roughness in G, Metallic in B — split them with Separate Color, never plug the RGB into one socket. Gloss/glossiness maps are inverted roughness (Invert node). The script handles both.
- **Height/displacement:** connected to Material Output → Displacement. In Blender 4.2+ set Material settings → Displacement to "Displacement and Bump" (Cycles) and add enough subdivision (Adaptive subdivision is in Cycles experimental feature set) for true displacement; otherwise it acts as bump only.
- **Blender 4.x socket names:** Subsurface Weight, Specular IOR Level, Transmission Weight, Coat Weight, Sheen Weight, Emission Color. Scripts written for 3.x will raise KeyError; the bundled \`sock()\` helper tries both.

## Workflow
1. **Plan the list:** start from the built-ins (\`brushed_steel, gold, oak_wood, concrete, matte_plastic, clear_glass, frosted_glass, car_paint, rubber, neon, skin, velvet\`) and add custom ones by copying a builder function.
2. **Run:**
   \`\`\`bash
   blender -b -P scripts/pbr_library.py -- --out materials.blend --preview previews/
   blender -b -P scripts/pbr_library.py -- --textures ./textures --out scanned.blend --preview previews/ --samples 64
   blender -b -P scripts/pbr_library.py -- --only gold,car_paint --out metals.blend
   \`\`\`
3. **Texture sets:** one sub-folder per material (\`--only none\` builds texture sets only; \`--no-pack\` keeps images external instead of packing them into the library). The classifier first strips the prefix/suffix every file in the folder shares (so a set named \`metal_plate\` or \`Metal032_2K-JPG\` is not mistaken for a metalness map), then matches whole tokens: \`basecolor|albedo|diffuse|diff|col|color\`, \`roughness|rough\`, \`gloss\` (inverted), \`metallic|metalness|metal\`, \`normal|nor|nrm\` + \`gl\`/\`dx\`, \`arm|orm\`, \`height|displacement|disp|bump\`, \`ao|ambientocclusion|occlusion\`, \`opacity|alpha|mask\`. This covers Poly Haven (\`_diff_2k\`, \`_nor_gl_\`, \`_arm_\`), ambientCG (\`_Color\`, \`_NormalGL\`, \`_Displacement\`) and Substance/Quixel names. Check the console line \`[pbr] Name: arm, color, height, normal, rough\` — a missing map means the naming didn't match; extend \`PATTERNS\`.
4. **Register the library:** Preferences → File Paths → Asset Libraries → add the folder containing the saved .blend. Materials appear in the Asset Browser with the \`pbr\` tag; drag onto objects.
5. **Review previews** (\`previews/*.png\`) for: blown highlights (roughness too low), plastic-looking metal (metallic not 1 or base color too dark), muddy wood (roughness too high, no coat).
6. **Customize** by editing builder functions — e.g. scale (\`mapping(nt, scale)\`), color ramps, bump strength (keep bump strength 0.05–0.3; higher looks like crumpled foil).
7. **Diagnosis mode** (user's existing material): ask for a screenshot of the node tree or run a short script that prints each node, its links and image color spaces; then compare against the rules above and give exact fixes.

## Example
Input: "Turn my ambientCG downloads into a library — \`textures/Metal032/\`, \`textures/Bricks075/\`, \`textures/PavingStones131/\` (JPG, 2K)."
\`\`\`bash
blender -b -P scripts/pbr_library.py -- --only none --textures ./textures --no-pack --out textures/library.blend --preview previews/ --samples 32
\`\`\`
Console: \`[pbr] Metal032: color, height, metal, normal_dx, rough\` → the set only shipped a DirectX normal, so the green flip was added; mention it. Then check previews: if Metal032 looks like grey plastic, its metalness map is probably mostly black — open it and verify before blaming the shader.

## Output format
\`\`\`
Library: materials.blend (13 materials, tagged "pbr", fake users set, textures packed)
Previews: previews/*.png
Register: Preferences > File Paths > Asset Libraries > add <folder>
Notes:
- Bricks075: height map connected; enable Displacement and Bump for true displacement
- Car Paint Blue: flakes via Voronoi bump at scale 800 - reduce to 400 for objects < 10 cm
\`\`\`

## Quality checklist
- [ ] Data maps are Non-Color; albedo is sRGB.
- [ ] Metals: Metallic 1, colored base color; dielectrics: Metallic 0.
- [ ] Roughness has variation on hero materials.
- [ ] Normal map is OpenGL or inverted correctly.
- [ ] Texture scale matches real-world size (bricks ~ 21.5 × 6.5 cm in the UK standard; planks 10–20 cm wide).
- [ ] Glass: Transmission Weight 1, IOR ~1.45–1.52, and thickness modeled (single planes refract wrongly).
- [ ] Library file has fake users so unused materials aren't purged on save.

## Pitfalls to avoid
- Leaving Principled "Specular IOR Level" at extreme values to fake shine — fix roughness instead.
- Using Emission to brighten dark materials.
- Packing 8K textures into the library for background props — downscale to 2K/1K.
- Expecting Blender 4.x EEVEE ("EEVEE Next") to match Cycles transmission and SSS exactly — always validate in the final renderer.
`,
    files: [
      {
        path: "scripts/pbr_library.py",
        content: `"""PBR material library builder for Blender 4.2+ (also runs on 5.x).

Creates procedural, resolution-independent node materials and/or materials
from downloaded PBR texture sets, marks them as assets and saves a library .blend.

Headless:
  blender -b -P pbr_library.py -- --out materials.blend
  blender -b -P pbr_library.py -- --textures ./textures --out materials.blend --preview previews/
  blender -b -P pbr_library.py -- --only brushed_steel,oak_wood --out subset.blend

--textures expects one sub-folder per material, e.g. textures/Bricks075/. Map types are
read from filename tokens (Poly Haven, ambientCG, Quixel/Substance naming): color/albedo/
diff, rough or gloss (inverted), metal, normal GL (preferred) or DX (green flipped),
arm/orm packed maps, height/disp, ao, opacity. Use --only none for texture sets only and
--no-pack to keep images external instead of packing them into the library.
"""
import argparse
import math
import os
import re
import sys

import bpy
from mathutils import Vector


def args_after_dashdash():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--out", default="pbr_library.blend")
    p.add_argument("--textures", default="", help="folder of PBR texture-set sub-folders")
    p.add_argument("--only", default="", help="comma-separated procedural material keys")
    p.add_argument("--preview", default="", help="folder for one PNG preview per material")
    p.add_argument("--samples", type=int, default=48)
    p.add_argument("--no-pack", action="store_true", help="do not pack texture images into the .blend")
    return p.parse_args(argv)


# ---------------------------------------------------------------- helpers
def new_material(name):
    mat = bpy.data.materials.new(name)
    if bpy.app.version < (5, 0, 0):  # node trees are always on (and use_nodes deprecated) in 5.x
        mat.use_nodes = True
    nt = mat.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (600, 0)
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (300, 0)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat, nt, bsdf, out


def sock(bsdf, *names):
    """Return the first Principled input that exists (handles 3.x vs 4.x names)."""
    for n in names:
        if n in bsdf.inputs:
            return bsdf.inputs[n]
    raise KeyError(names)


def node(nt, kind, x, y, **props):
    n = nt.nodes.new(kind)
    n.location = (x, y)
    for k, v in props.items():
        setattr(n, k, v)
    return n


def mapping(nt, scale=1.0, x=-900):
    tc = node(nt, "ShaderNodeTexCoord", x - 200, 0)
    mp = node(nt, "ShaderNodeMapping", x, 0)
    mp.inputs["Scale"].default_value = (scale, scale, scale)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    return mp


def ramp(nt, x, y, stops):
    r = node(nt, "ShaderNodeValToRGB", x, y)
    els = r.color_ramp.elements
    els[0].position, els[0].color = stops[0]
    els[1].position, els[1].color = stops[-1]
    for pos, col in stops[1:-1]:
        e = els.new(pos)
        e.color = col
    return r


def bump(nt, height_socket, strength, distance=0.02, x=0, y=-400):
    b = node(nt, "ShaderNodeBump", x, y)
    b.inputs["Strength"].default_value = strength
    b.inputs["Distance"].default_value = distance
    nt.links.new(height_socket, b.inputs["Height"])
    return b


# ---------------------------------------------------------------- procedural materials
def brushed_steel():
    mat, nt, bsdf, _ = new_material("Brushed Steel")
    mp = mapping(nt, 1.0)
    mp.inputs["Scale"].default_value = (1.0, 60.0, 1.0)  # stretch noise into brush lines
    noise = node(nt, "ShaderNodeTexNoise", -600, 0)
    noise.inputs["Scale"].default_value = 40.0
    noise.inputs["Detail"].default_value = 8.0
    nt.links.new(mp.outputs["Vector"], noise.inputs["Vector"])
    r = ramp(nt, -350, 0, [(0.35, (0.18, 0.18, 0.18, 1)), (0.65, (0.32, 0.32, 0.32, 1))])
    nt.links.new(noise.outputs["Fac"], r.inputs["Fac"])
    nt.links.new(r.outputs["Color"], sock(bsdf, "Roughness"))
    sock(bsdf, "Base Color").default_value = (0.62, 0.62, 0.64, 1)
    sock(bsdf, "Metallic").default_value = 1.0
    sock(bsdf, "Anisotropic").default_value = 0.6
    b = bump(nt, noise.outputs["Fac"], 0.05)
    nt.links.new(b.outputs["Normal"], sock(bsdf, "Normal"))
    return mat


def gold():
    mat, nt, bsdf, _ = new_material("Polished Gold")
    sock(bsdf, "Base Color").default_value = (1.0, 0.766, 0.336, 1)  # common linear F0 approximation for gold
    sock(bsdf, "Metallic").default_value = 1.0
    sock(bsdf, "Roughness").default_value = 0.18
    return mat


def oak_wood():
    mat, nt, bsdf, _ = new_material("Oak Wood")
    mp = mapping(nt, 1.0)
    mp.inputs["Scale"].default_value = (1.0, 1.0, 8.0)
    wave = node(nt, "ShaderNodeTexWave", -600, 100, wave_type="RINGS")
    wave.inputs["Scale"].default_value = 3.0
    wave.inputs["Distortion"].default_value = 6.0
    wave.inputs["Detail"].default_value = 4.0
    nt.links.new(mp.outputs["Vector"], wave.inputs["Vector"])
    r = ramp(nt, -350, 100, [(0.2, (0.20, 0.10, 0.04, 1)), (0.55, (0.42, 0.24, 0.11, 1)), (0.9, (0.55, 0.35, 0.18, 1))])
    nt.links.new(wave.outputs["Fac"], r.inputs["Fac"])
    nt.links.new(r.outputs["Color"], sock(bsdf, "Base Color"))
    sock(bsdf, "Roughness").default_value = 0.45
    sock(bsdf, "Coat Weight", "Clearcoat").default_value = 0.3
    b = bump(nt, wave.outputs["Fac"], 0.08)
    nt.links.new(b.outputs["Normal"], sock(bsdf, "Normal"))
    return mat


def concrete():
    mat, nt, bsdf, _ = new_material("Raw Concrete")
    mp = mapping(nt, 1.0)
    noise = node(nt, "ShaderNodeTexNoise", -600, 150)
    noise.inputs["Scale"].default_value = 12.0
    noise.inputs["Detail"].default_value = 12.0
    noise.inputs["Roughness"].default_value = 0.65
    vor = node(nt, "ShaderNodeTexVoronoi", -600, -150)
    vor.inputs["Scale"].default_value = 60.0
    nt.links.new(mp.outputs["Vector"], noise.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], vor.inputs["Vector"])
    r = ramp(nt, -350, 150, [(0.3, (0.32, 0.32, 0.30, 1)), (0.7, (0.52, 0.51, 0.49, 1))])
    nt.links.new(noise.outputs["Fac"], r.inputs["Fac"])
    nt.links.new(r.outputs["Color"], sock(bsdf, "Base Color"))
    sock(bsdf, "Roughness").default_value = 0.88
    # Pores: small voronoi pits drive the bump.
    pits = ramp(nt, -350, -150, [(0.0, (0, 0, 0, 1)), (0.08, (1, 1, 1, 1))])
    nt.links.new(vor.outputs["Distance"], pits.inputs["Fac"])
    b = bump(nt, pits.outputs["Color"], 0.25)
    nt.links.new(b.outputs["Normal"], sock(bsdf, "Normal"))
    return mat


def matte_plastic(color=(0.8, 0.1, 0.1, 1), name="Matte Plastic Red"):
    mat, nt, bsdf, _ = new_material(name)
    sock(bsdf, "Base Color").default_value = color
    sock(bsdf, "Roughness").default_value = 0.55
    sock(bsdf, "Specular IOR Level", "Specular").default_value = 0.5
    return mat


def clear_glass():
    mat, nt, bsdf, _ = new_material("Clear Glass")
    sock(bsdf, "Base Color").default_value = (1, 1, 1, 1)
    sock(bsdf, "Roughness").default_value = 0.0
    sock(bsdf, "IOR").default_value = 1.5
    sock(bsdf, "Transmission Weight", "Transmission").default_value = 1.0
    return mat


def frosted_glass():
    mat = clear_glass()
    mat.name = "Frosted Glass"
    sock(mat.node_tree.nodes["Principled BSDF"], "Roughness").default_value = 0.35
    return mat


def car_paint():
    mat, nt, bsdf, _ = new_material("Car Paint Blue")
    sock(bsdf, "Base Color").default_value = (0.02, 0.08, 0.35, 1)
    sock(bsdf, "Metallic").default_value = 0.6
    sock(bsdf, "Roughness").default_value = 0.35
    sock(bsdf, "Coat Weight", "Clearcoat").default_value = 1.0
    sock(bsdf, "Coat Roughness", "Clearcoat Roughness").default_value = 0.03
    # Metallic flakes: fine voronoi perturbs the base normal only (coat stays smooth).
    vor = node(nt, "ShaderNodeTexVoronoi", -600, -300)
    vor.inputs["Scale"].default_value = 800.0
    b = bump(nt, vor.outputs["Distance"], 0.15)
    nt.links.new(b.outputs["Normal"], sock(bsdf, "Normal"))
    return mat


def rubber():
    mat, nt, bsdf, _ = new_material("Black Rubber")
    sock(bsdf, "Base Color").default_value = (0.02, 0.02, 0.02, 1)
    sock(bsdf, "Roughness").default_value = 0.75
    sock(bsdf, "Specular IOR Level", "Specular").default_value = 0.3
    return mat


def emissive_neon():
    mat, nt, bsdf, _ = new_material("Neon Cyan")
    sock(bsdf, "Base Color").default_value = (0.0, 0.0, 0.0, 1)
    sock(bsdf, "Emission Color", "Emission").default_value = (0.0, 0.9, 1.0, 1)
    sock(bsdf, "Emission Strength").default_value = 12.0
    return mat


def skin_sss():
    mat, nt, bsdf, _ = new_material("Skin SSS")
    sock(bsdf, "Base Color").default_value = (0.8, 0.55, 0.45, 1)
    sock(bsdf, "Subsurface Weight", "Subsurface").default_value = 0.25
    sock(bsdf, "Subsurface Radius").default_value = (1.0, 0.2, 0.1)
    sock(bsdf, "Subsurface Scale").default_value = 0.05
    sock(bsdf, "Roughness").default_value = 0.5
    return mat


def fabric_velvet():
    mat, nt, bsdf, _ = new_material("Velvet Fabric")
    sock(bsdf, "Base Color").default_value = (0.25, 0.03, 0.08, 1)
    sock(bsdf, "Roughness").default_value = 0.9
    sock(bsdf, "Sheen Weight", "Sheen").default_value = 1.0
    sock(bsdf, "Sheen Roughness").default_value = 0.3
    return mat


PROCEDURAL = {
    "brushed_steel": brushed_steel, "gold": gold, "oak_wood": oak_wood, "concrete": concrete,
    "matte_plastic": matte_plastic, "clear_glass": clear_glass, "frosted_glass": frosted_glass,
    "car_paint": car_paint, "rubber": rubber, "neon": emissive_neon, "skin": skin_sss, "velvet": fabric_velvet,
}

# ---------------------------------------------------------------- texture sets
# Map types are recognised from separator-delimited tokens AFTER stripping the prefix and
# suffix shared by every file in the folder, so a set called "metal_plate" or
# "Metal032_2K-JPG" is not mistaken for a metalness map. Covers Poly Haven
# (name_diff_2k, _nor_gl_, _arm_), ambientCG (_Color, _NormalGL, _Displacement),
# Quixel/Substance (_BaseColor, _Normal, _Roughness, _Metallic) and gloss/spec workflows.
PATTERNS = [  # (key, regex on "_token_token_"); order matters
    ("normal_dx", r"_(normal|nor|nrm|norm)_?(dx|directx)_"),
    ("normal", r"_(normal|nor|nrm|norm)(_?(gl|opengl))?_"),
    ("arm", r"_(arm|orm)_"),                       # packed R=AO G=Roughness B=Metal (glTF order)
    ("color", r"_(base_?colou?r|albedo|diffuse|diff|col|colou?r)_"),
    ("rough", r"_(roughness|rough|rgh)_"),
    ("gloss", r"_(glossiness|gloss)_"),            # inverted roughness
    ("metal", r"_(metallic|metalness|metal|mtl)_"),
    ("height", r"_(height|displacement|disp|bump)_"),
    ("ao", r"_(ambient_?occlusion|occlusion|ao)_"),
    ("alpha", r"_(opacity|alpha|mask)_"),
]
IMG_EXT = (".png", ".jpg", ".jpeg", ".tif", ".tiff", ".exr", ".webp")


def _norm(stem):
    return "_" + re.sub(r"[\\s.\\-]+", "_", stem.lower()).strip("_") + "_"


def classify(folder):
    files = [f for f in sorted(os.listdir(folder)) if f.lower().endswith(IMG_EXT)]
    stems = [_norm(os.path.splitext(f)[0]) for f in files]
    if len(stems) > 1:  # strip the shared prefix/suffix at a token boundary
        pre = os.path.commonprefix(stems)
        pre = pre[: pre.rfind("_") + 1]
        suf = os.path.commonprefix([x[::-1] for x in stems])[::-1]
        suf = suf[suf.find("_"):] if "_" in suf else ""
        stems = ["_" + x[len(pre): len(x) - len(suf) if suf else None].strip("_") + "_" for x in stems]
    found = {}
    for f, stem in zip(files, stems):
        for key, pat in PATTERNS:
            if re.search(pat, stem):
                found.setdefault(key, os.path.join(folder, f))
                break
    return found


def texture_set_material(folder):
    name = os.path.basename(os.path.normpath(folder))
    maps = classify(folder)
    if "color" not in maps:
        print(f"[pbr] skip {name}: no base color map found in {sorted(os.listdir(folder))}")
        return None
    mat, nt, bsdf, out = new_material(name)
    tc = node(nt, "ShaderNodeTexCoord", -1400, 0)
    mp = node(nt, "ShaderNodeMapping", -1200, 0)
    nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])

    def tex(key, y, non_color):
        img = bpy.data.images.load(maps[key], check_existing=True)
        img.colorspace_settings.name = "Non-Color" if non_color else "sRGB"
        t = node(nt, "ShaderNodeTexImage", -850, y, image=img)
        nt.links.new(mp.outputs["Vector"], t.inputs["Vector"])
        return t

    col = tex("color", 500, False)
    ao_out = rough_out = metal_out = None
    if "arm" in maps:
        arm = tex("arm", 150, True)
        sep = node(nt, "ShaderNodeSeparateColor", -550, 150)
        nt.links.new(arm.outputs["Color"], sep.inputs["Color"])
        ao_out, rough_out, metal_out = sep.outputs["Red"], sep.outputs["Green"], sep.outputs["Blue"]
    if "ao" in maps:
        ao_out = tex("ao", 800, True).outputs["Color"]
    if ao_out is not None:
        # AO multiplied into albedo is an approximation (Cycles/EEVEE compute their own
        # occlusion); keep it subtle so crevices darken without double-shadowing.
        mix = node(nt, "ShaderNodeMix", -300, 550, data_type="RGBA", blend_type="MULTIPLY")
        mix.inputs["Factor"].default_value = 0.5
        nt.links.new(col.outputs["Color"], mix.inputs["A"])
        nt.links.new(ao_out, mix.inputs["B"])
        nt.links.new(mix.outputs["Result"], sock(bsdf, "Base Color"))
    else:
        nt.links.new(col.outputs["Color"], sock(bsdf, "Base Color"))
    if "rough" in maps:
        rough_out = tex("rough", 250, True).outputs["Color"]
    elif "gloss" in maps:
        inv = node(nt, "ShaderNodeInvert", -300, 250)
        nt.links.new(tex("gloss", 250, True).outputs["Color"], inv.inputs["Color"])
        rough_out = inv.outputs["Color"]
    if rough_out is not None:
        nt.links.new(rough_out, sock(bsdf, "Roughness"))
    if "metal" in maps:
        metal_out = tex("metal", 0, True).outputs["Color"]
    if metal_out is not None:
        nt.links.new(metal_out, sock(bsdf, "Metallic"))
    if "alpha" in maps:
        nt.links.new(tex("alpha", -250, True).outputs["Color"], sock(bsdf, "Alpha"))
    nkey = "normal" if "normal" in maps else ("normal_dx" if "normal_dx" in maps else None)
    if nkey:
        nmap_in = tex(nkey, -500, True).outputs["Color"]
        if nkey == "normal_dx":  # DirectX (Y-) map: flip green to get Blender's OpenGL (Y+)
            sep = node(nt, "ShaderNodeSeparateColor", -550, -500)
            inv = node(nt, "ShaderNodeMath", -400, -560, operation="SUBTRACT")
            inv.inputs[0].default_value = 1.0
            comb = node(nt, "ShaderNodeCombineColor", -250, -500)
            nt.links.new(nmap_in, sep.inputs["Color"])
            nt.links.new(sep.outputs["Red"], comb.inputs["Red"])
            nt.links.new(sep.outputs["Green"], inv.inputs[1])
            nt.links.new(inv.outputs["Value"], comb.inputs["Green"])
            nt.links.new(sep.outputs["Blue"], comb.inputs["Blue"])
            nmap_in = comb.outputs["Color"]
        nm = node(nt, "ShaderNodeNormalMap", -100, -500)
        nt.links.new(nmap_in, nm.inputs["Color"])
        nt.links.new(nm.outputs["Normal"], sock(bsdf, "Normal"))
    if "height" in maps:
        # Bump-only by default (Material > Settings > Displacement = Bump Only): cheap and
        # safe. True displacement needs Cycles + a densely subdivided mesh.
        disp = node(nt, "ShaderNodeDisplacement", 300, -650)
        disp.inputs["Scale"].default_value = 0.02
        disp.inputs["Midlevel"].default_value = 0.5
        nt.links.new(tex("height", -800, True).outputs["Color"], disp.inputs["Height"])
        nt.links.new(disp.outputs["Displacement"], out.inputs["Displacement"])
    print(f"[pbr] {name}: {', '.join(sorted(maps))}")
    return mat


# ---------------------------------------------------------------- preview
def render_previews(mats, folder, samples):
    os.makedirs(folder, exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = samples
    scene.render.resolution_x = scene.render.resolution_y = 512
    scene.render.film_transparent = False
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=1, location=(0, 0, 1))
    sphere = bpy.context.active_object
    bpy.ops.object.shade_smooth()
    bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, 0))
    floor = bpy.context.active_object
    floor.data.materials.append(matte_plastic((0.5, 0.5, 0.5, 1), "Preview Floor"))
    cam_data = bpy.data.cameras.new("PreviewCam")
    cam = bpy.data.objects.new("PreviewCam", cam_data)
    scene.collection.objects.link(cam)
    cam.location = (0, -5.2, 2.2)
    cam.rotation_euler = (math.radians(78), 0, 0)
    scene.camera = cam
    for loc, energy, size in (((-3, -3, 4), 600, 3), ((4, -1, 3), 250, 2), ((0, 4, 3), 400, 2)):
        ld = bpy.data.lights.new("Area", "AREA")
        ld.energy, ld.size = energy, size
        lo = bpy.data.objects.new("Area", ld)
        lo.location = loc
        lo.rotation_euler = (Vector((0, 0, 1)) - lo.location).to_track_quat("-Z", "Y").to_euler()
        scene.collection.objects.link(lo)
    sphere.data.materials.append(None)
    for m in mats:
        sphere.material_slots[0].material = m
        safe = re.sub(r"[^A-Za-z0-9_-]+", "_", m.name)
        scene.render.filepath = os.path.abspath(os.path.join(folder, f"{safe}.png"))
        bpy.ops.render.render(write_still=True)
        print(f"[pbr] preview {scene.render.filepath}")
    # Remove preview helpers so the saved library only contains materials.
    for ob in (sphere, floor, cam):
        bpy.data.objects.remove(ob, do_unlink=True)
    for ob in [o for o in bpy.data.objects if o.name.startswith("Area")]:
        bpy.data.objects.remove(ob, do_unlink=True)


def main():
    a = args_after_dashdash()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    keys = [k.strip() for k in a.only.split(",") if k.strip()] or list(PROCEDURAL)
    if keys == ["none"]:
        keys = []
    mats = []
    for k in keys:
        if k not in PROCEDURAL:
            sys.exit(f"Unknown material '{k}'. Options: {', '.join(PROCEDURAL)}")
        mats.append(PROCEDURAL[k]())
    if a.textures:
        for sub in sorted(os.listdir(a.textures)):
            path = os.path.join(a.textures, sub)
            if os.path.isdir(path):
                m = texture_set_material(path)
                if m:
                    mats.append(m)
    for m in mats:
        m.use_fake_user = True
        m.asset_mark()  # shows up in the Asset Browser when this file is in an asset library
        m.asset_data.tags.new("pbr")
        if m.asset_data.description == "":
            m.asset_data.description = f"{m.name} - generated by pbr_library.py"
    if a.preview:
        render_previews(mats, a.preview, a.samples)
    if a.textures and not a.no_pack:
        bpy.ops.file.pack_all()  # make the library self-contained
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(a.out))
    print(f"[pbr] saved {len(mats)} materials to {os.path.abspath(a.out)}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "blender-product-render-studio",
    title: "Blender Product Render Studio",
    category: "blender-3d",
    tagline: "Drop in any GLB, OBJ, FBX or STL and get e-commerce-ready studio renders from every angle.",
    description: "Automates product photography in Blender 4.2+: imports a model (GLB, glTF, OBJ, FBX, STL, PLY, USD), normalizes scale and position, builds a seamless cyclorama, three-point area lighting or an HDRI, frames the camera automatically and renders multiple angles with Cycles, including transparent PNGs with shadow catcher. Use when the user asks for product renders, packshots, e-commerce images, Amazon or Shopify product photos from a 3D model, or a studio setup in Blender.",
    tools: ["Blender","Cycles","Python","Shopify","Amazon Seller Central"],
    tags: ["blender","product rendering","packshot","e-commerce","lighting","cycles"],
    level: "beginner",
    compatibility: ["claude-code","agent-sdk"],
    outcomes: ["Multi-angle PNG renders (front, three-quarter, side, top, back, hero)","Transparent-background versions with contact shadows","Marketplace-compliant image sizes and aspect ratios","A saved studio .blend for manual art direction"],
    examplePrompts: ["Render my sneaker.glb from 5 angles on a white background for Shopify","I have an STL of a 3D-printed vase, make nice product shots","Give me transparent PNGs of this watch model for my landing page"],
    publishedAt: "2026-03-03",
    body: `# Blender Product Render Studio

You turn a 3D model into professional product imagery with one command, then art-direct the result. The bundled \`scripts/product_studio.py\` (tested headless on Blender 4.2+ and 5.x) handles import, normalization, cyclorama, lighting, camera framing and rendering.

## When to use
- E-commerce packshots (Shopify, Amazon, Etsy), landing-page hero images, catalog renders.
- Quick look-dev of a model from many angles.
- Converting CAD/3D-print models (STL) into presentable images.

## Inputs to gather
1. Model file and format; whether it has materials/textures (STL/PLY have none).
2. Destination and its image rules. Common requirements (confirm current rules with the marketplace):
   - Amazon main image: pure white background (RGB 255,255,255), product fills ~85% of the frame, at least 1000 px on the longest side for zoom.
   - Shopify: square images keep grids consistent; 2048×2048 is a common choice.
   - Instagram/feeds: 4:5 portrait (1080×1350).
3. Angles needed and background color or transparency.
4. Brand colors / mood (bright and clean, dark premium, colored backdrop).
5. Hardware: GPU available? (enables \`--gpu\`).

## Workflow
1. **Check the model.** If STL/PLY (no materials), plan a material: assign one in Blender after import or edit \`import_model()\` to add a Principled material (e.g. matte plastic roughness 0.5, or ceramic: base color off-white, roughness 0.25, coat 0.3).
2. **Run a fast draft:**
   \`\`\`bash
   blender -b -P scripts/product_studio.py -- --model product.glb --out drafts/ --samples 32 --res 800 --angles three_quarter,front,side,top
   \`\`\`
   The script scales the product so its largest dimension is 1 m (lighting is calibrated for that), centers it and rests it on the floor.
3. **Review drafts** for: framing (product too small/large → adjust margin in \`camera()\`, currently 15%), harsh shadows (increase Key \`size\`), flat look (lower Fill energy for more contrast), reflections showing nothing (add \`--hdri\` for glossy products: metal, glass, lacquer).
4. **Final render:**
   \`\`\`bash
   blender -b -P scripts/product_studio.py -- --model product.glb --out final/ --samples 256 --res 2048 --angles three_quarter,front,side,back,top --gpu
   blender -b -P scripts/product_studio.py -- --model product.glb --out final_png/ --transparent --res 2048
   \`\`\`
   \`--transparent\` turns the cyclorama into a Cycles shadow catcher: background is alpha 0 but contact shadows remain — ideal for web.
5. **Pure white backgrounds** (Amazon): render with \`--transparent\`, then composite onto #FFFFFF in any editor; or set \`--bg 1,1,1\` and raise exposure. AgX/Filmic view transforms will not output a cyc at 255 white by default; compositing onto white is more reliable.
6. **Art direction options** (edit in the script or the saved \`--save-blend\` file):
   - Colored backdrop: \`--bg 0.9,0.75,0.6\` (linear RGB; the eye sees it lighter after the view transform).
   - Hero angle: \`low_hero\` (slightly below center line) makes products feel bigger.
   - Dark premium: \`--bg 0.02,0.02,0.02\`, reduce Fill to 30%, strengthen Rim for edge definition.
   - Depth of field: \`cam.data.dof.use_dof = True\`, focus object = product root, f-stop 2.8–5.6 (at 1 m scale).
7. **Material sanity by product type** (fix before the final render, since lighting cannot rescue wrong materials): white plastic → base colour ~0.8 linear, not 1.0 (pure white clips under AgX/Filmic); brushed or polished metal → Metallic 1 and an \`--hdri\` or it renders black; glass bottles → modelled thickness (solidify), IOR 1.5, Cycles only; fabric/leather → roughness 0.6–0.9 plus a fine bump; labels → separate material with roughness 0.3–0.5 so the print doesn't look like a sticker.
8. **Shot list for a product page** (when the user asks for "all the images"): hero 3/4 on brand backdrop, front, side, back, top, detail crops (render at 2× and crop), and one transparent cut-out for marketing — keep camera lens and lighting identical across the set so the gallery feels like one photoshoot.
9. **Deliver** a table of files with angle, size, background.

## Example
Input: "sneaker.glb, 5 angles, white background for Shopify, plus transparent PNGs for the landing page. I have an RTX GPU."
\`\`\`bash
blender -b -P scripts/product_studio.py -- --model sneaker.glb --out drafts/ --samples 32 --res 800 --angles three_quarter,front,side,back,top
blender -b -P scripts/product_studio.py -- --model sneaker.glb --out shopify/ --samples 256 --res 2048 --aspect 1:1 --bg 0.9,0.9,0.9 --angles three_quarter,front,side,back,top --gpu --save-blend shopify/studio.blend
blender -b -P scripts/product_studio.py -- --model sneaker.glb --out web_png/ --transparent --samples 256 --res 2048 --angles three_quarter --gpu
\`\`\`
Review the drafts first: sneaker soles are usually white rubber — if the sole clips to flat white, lower its base colour to ~0.75 before the finals.

## Output format
\`\`\`
| File | Angle | Size | Background |
|------|-------|------|------------|
| sneaker_three_quarter.png | 3/4 | 2048x2048 | #E6E6E6 cyc |
| sneaker_front.png | front | 2048x2048 | transparent + shadow |
Render settings: Cycles 256 spp, adaptive + denoise, AgX, 16-bit PNG
Regenerate: blender -b -P scripts/product_studio.py -- ...
\`\`\`

## Quality checklist
- [ ] Product fully in frame with consistent margins across angles.
- [ ] Contact shadow present (product doesn't float).
- [ ] Highlights not clipped on white products; check the brightest areas.
- [ ] Glossy products show controlled reflections (HDRI or reflector cards).
- [ ] Color accuracy: compare base color with brand reference under neutral light.
- [ ] Same camera lens across all angles (85 mm default avoids wide-angle distortion).

## Pitfalls to avoid
- Rendering at the model's raw scale (millimetre CAD exports at 1000× size break light falloff) — the normalization step fixes this.
- Importing \`.dae\` (Collada) — removed from recent Blender versions; convert to glTF/FBX first.
- Wide-angle lenses (< 50 mm) for products — they distort shapes.
- Using EEVEE for glass/liquid products when accuracy matters — use Cycles.
- Forgetting the marketplace's rules (no added text/props on Amazon main images).
`,
    files: [
      {
        path: "scripts/product_studio.py",
        content: `"""One-command product render studio for Blender 4.2+ (also runs on 5.x).

Imports a model, normalizes it, builds a seamless cyclorama, 3-point area lighting
(optionally an HDRI), frames a camera per angle and renders PNGs with Cycles.

Headless examples:
  blender -b -P product_studio.py -- --model shoe.glb --out renders/ --angles front,three_quarter,side,top
  blender -b -P product_studio.py -- --model bottle.obj --bg 0.92,0.90,0.86 --samples 256 --res 2048
  blender -b -P product_studio.py -- --model watch.fbx --transparent --hdri studio.exr --out renders/
  blender -b -P product_studio.py -- --demo --out renders/          # no model: renders a test object
Supported: .glb .gltf .obj .fbx .stl .ply .usd/.usda/.usdc/.usdz .dae is NOT supported in 4.2+.
"""
import argparse
import math
import os
import sys

import bpy
from mathutils import Vector


def get_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--model", default="")
    p.add_argument("--demo", action="store_true")
    p.add_argument("--out", default="renders")
    p.add_argument("--angles", default="three_quarter,front,side")
    p.add_argument("--res", type=int, default=1600, help="long edge in px")
    p.add_argument("--aspect", default="1:1", help="e.g. 1:1, 4:5, 16:9")
    p.add_argument("--samples", type=int, default=128)
    p.add_argument("--bg", default="0.9,0.9,0.9", help="linear RGB of the cyclorama")
    p.add_argument("--transparent", action="store_true", help="transparent PNG with shadow catcher")
    p.add_argument("--hdri", default="", help="optional .hdr/.exr for reflections")
    p.add_argument("--lens", type=float, default=85.0)
    p.add_argument("--gpu", action="store_true")
    p.add_argument("--save-blend", default="", help="also save the studio scene to this .blend")
    return p.parse_args(argv)


IMPORTERS = {
    ".glb": lambda f: bpy.ops.import_scene.gltf(filepath=f),
    ".gltf": lambda f: bpy.ops.import_scene.gltf(filepath=f),
    ".obj": lambda f: bpy.ops.wm.obj_import(filepath=f),
    ".fbx": lambda f: bpy.ops.import_scene.fbx(filepath=f),
    ".stl": lambda f: bpy.ops.wm.stl_import(filepath=f),
    ".ply": lambda f: bpy.ops.wm.ply_import(filepath=f),
    ".usd": lambda f: bpy.ops.wm.usd_import(filepath=f),
    ".usda": lambda f: bpy.ops.wm.usd_import(filepath=f),
    ".usdc": lambda f: bpy.ops.wm.usd_import(filepath=f),
    ".usdz": lambda f: bpy.ops.wm.usd_import(filepath=f),
}


def import_model(a):
    before = set(bpy.data.objects)
    if a.demo or not a.model:
        bpy.ops.mesh.primitive_monkey_add(size=1)
        ob = bpy.context.active_object
        ob.modifiers.new("Subdiv", "SUBSURF").levels = 2
        bpy.ops.object.shade_smooth()
        mat = bpy.data.materials.new("Demo Paint")
        if bpy.app.version < (5, 0, 0):  # node trees are always on (and use_nodes deprecated) in 5.x
            mat.use_nodes = True
        b = mat.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = (0.8, 0.25, 0.05, 1)
        b.inputs["Roughness"].default_value = 0.3
        ob.data.materials.append(mat)
    else:
        ext = os.path.splitext(a.model)[1].lower()
        if ext not in IMPORTERS:
            sys.exit(f"Unsupported format {ext}. Supported: {', '.join(IMPORTERS)}")
        IMPORTERS[ext](os.path.abspath(a.model))
    new = [o for o in bpy.data.objects if o not in before]
    meshes = [o for o in new if o.type == "MESH"]
    if not meshes:
        sys.exit("No mesh objects were imported.")
    # Drop lights/cameras that came with the file; we light the scene ourselves.
    for o in new:
        if o.type in {"LIGHT", "CAMERA"}:
            bpy.data.objects.remove(o, do_unlink=True)
    return meshes


def world_bbox(objs):
    dg = bpy.context.evaluated_depsgraph_get()
    lo, hi = Vector((1e18,) * 3), Vector((-1e18,) * 3)
    for o in objs:
        ev = o.evaluated_get(dg)
        for c in ev.bound_box:
            w = ev.matrix_world @ Vector(c)
            lo = Vector(map(min, lo, w))
            hi = Vector(map(max, hi, w))
    return lo, hi


def normalize(meshes):
    """Parent everything to an empty, scale the product to ~1 m max dimension, sit it at the origin on Z=0."""
    root = bpy.data.objects.new("PRODUCT", None)
    bpy.context.scene.collection.objects.link(root)
    for o in meshes:
        if o.parent is None or o.parent not in meshes:
            mw = o.matrix_world.copy()
            o.parent = root
            o.matrix_world = mw
    bpy.context.view_layer.update()
    lo, hi = world_bbox(meshes)
    size = max(hi - lo)
    s = 1.0 / size if size > 0 else 1.0
    root.scale = (s, s, s)
    bpy.context.view_layer.update()
    lo, hi = world_bbox(meshes)
    center = (lo + hi) / 2
    root.location -= Vector((center.x, center.y, lo.z))
    bpy.context.view_layer.update()
    lo, hi = world_bbox(meshes)
    print(f"[studio] product normalized: dims {tuple(round(v, 3) for v in (hi - lo))} (original max dim {size:.4g})")
    return lo, hi


def cyclorama(color, transparent):
    """Floor that curves up into a back wall (an 'infinity cove')."""
    bpy.ops.mesh.primitive_plane_add(size=1)
    cyc = bpy.context.active_object
    cyc.name = "Cyclorama"
    me = cyc.data
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.scale(bm, vec=(40, 12, 1), verts=bm.verts)
    back = [e for e in bm.edges if all(v.co.y > 5.9 for v in e.verts)]
    ext = bmesh.ops.extrude_edge_only(bm, edges=back)
    verts = [v for v in ext["geom"] if isinstance(v, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, vec=(0, 0, 8), verts=verts)
    bm.to_mesh(me)
    bm.free()
    bev = cyc.modifiers.new("Cove", "BEVEL")
    bev.width, bev.segments, bev.limit_method = 3.0, 24, "ANGLE"
    bpy.ops.object.shade_smooth()
    mat = bpy.data.materials.new("Cyc")
    if bpy.app.version < (5, 0, 0):  # node trees are always on (and use_nodes deprecated) in 5.x
        mat.use_nodes = True
    b = mat.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = 0.8
    me.materials.append(mat)
    cyc.location.y = 1.5
    if transparent:
        cyc.is_shadow_catcher = True  # Cycles: keeps contact shadows on a transparent background
    return cyc


def area(name, loc, target, energy, size, color=(1, 1, 1)):
    d = bpy.data.lights.new(name, "AREA")
    d.energy, d.size, d.color = energy, size, color
    o = bpy.data.objects.new(name, d)
    bpy.context.scene.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return o


def lighting(center, radius, hdri):
    r = max(radius, 0.3)
    area("Key", center + Vector((-2.2, -2.4, 2.0)) * r * 1.6, center, 380 * r * r, 1.8 * r)
    area("Fill", center + Vector((2.6, -1.6, 0.8)) * r * 1.6, center, 110 * r * r, 2.5 * r)
    area("Rim", center + Vector((0.8, 2.6, 2.2)) * r * 1.6, center, 320 * r * r, 1.2 * r, (1.0, 0.97, 0.92))
    world = bpy.data.worlds.new("StudioWorld")
    bpy.context.scene.world = world
    if bpy.app.version < (5, 0, 0):  # node trees are always on (and use_nodes deprecated) in 5.x
        world.use_nodes = True
    nt = world.node_tree
    bg = nt.nodes.get("Background")
    bg.inputs["Strength"].default_value = 0.4
    if hdri:
        env = nt.nodes.new("ShaderNodeTexEnvironment")
        env.image = bpy.data.images.load(os.path.abspath(hdri))
        nt.links.new(env.outputs["Color"], bg.inputs["Color"])
        # Camera sees the cyc, but HDRI still drives reflections on glossy products.
    else:
        bg.inputs["Color"].default_value = (0.8, 0.8, 0.8, 1)


ANGLES = {  # (azimuth deg from front, elevation deg)
    "front": (0, 8), "three_quarter": (35, 18), "side": (90, 5), "back": (180, 10),
    "top": (0, 80), "low_hero": (25, -2), "high_three_quarter": (40, 38),
}


def camera(lo, hi, lens, aspect):
    cam_d = bpy.data.cameras.new("ProductCam")
    cam_d.lens = lens
    cam = bpy.data.objects.new("ProductCam", cam_d)
    bpy.context.scene.collection.objects.link(cam)
    bpy.context.scene.camera = cam
    center = (lo + hi) / 2
    radius = (hi - lo).length / 2
    # Distance so the bounding sphere fits the narrower FOV with ~15% margin.
    sensor = cam_d.sensor_width
    fov_w = 2 * math.atan(sensor / (2 * lens))
    fov = fov_w if aspect >= 1 else 2 * math.atan(math.tan(fov_w / 2) * aspect)
    dist = radius * 1.15 / math.sin(fov / 2)
    return cam, center, dist


def place(cam, center, dist, az, el):
    az, el = math.radians(az), math.radians(el)
    cam.location = center + Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el))) * dist
    cam.rotation_euler = (center - cam.location).to_track_quat("-Z", "Y").to_euler()


def setup_render(a, aspect):
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = a.samples
    sc.cycles.use_adaptive_sampling = True
    sc.cycles.use_denoising = True
    if a.gpu:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        for backend in ("OPTIX", "CUDA", "HIP", "METAL", "ONEAPI"):
            try:
                prefs.compute_device_type = backend
                prefs.get_devices()
                if any(d.type == backend for d in prefs.devices):
                    for d in prefs.devices:
                        d.use = True
                    sc.cycles.device = "GPU"
                    print(f"[studio] GPU backend {backend}")
                    break
            except TypeError:
                continue
    if aspect >= 1:
        sc.render.resolution_x, sc.render.resolution_y = a.res, round(a.res / aspect)
    else:
        sc.render.resolution_x, sc.render.resolution_y = round(a.res * aspect), a.res
    sc.render.resolution_percentage = 100
    sc.render.film_transparent = a.transparent
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA" if a.transparent else "RGB"
    sc.render.image_settings.color_depth = "16"
    try:
        sc.view_settings.view_transform = "AgX"
    except TypeError:
        sc.view_settings.view_transform = "Filmic"


def main():
    a = get_args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    w, h = (float(x) for x in a.aspect.split(":"))
    aspect = w / h
    meshes = import_model(a)
    lo, hi = normalize(meshes)
    cyclorama(tuple(float(c) for c in a.bg.split(",")), a.transparent)
    center = (lo + hi) / 2
    lighting(center, (hi - lo).length / 2, a.hdri)
    cam, center, dist = camera(lo, hi, a.lens, aspect)
    setup_render(a, aspect)
    os.makedirs(a.out, exist_ok=True)
    stem = os.path.splitext(os.path.basename(a.model))[0] if a.model else "demo"
    for name in [x.strip() for x in a.angles.split(",") if x.strip()]:
        if name not in ANGLES:
            print(f"[studio] unknown angle {name}; options: {', '.join(ANGLES)}")
            continue
        place(cam, center, dist, *ANGLES[name])
        bpy.context.scene.render.filepath = os.path.abspath(os.path.join(a.out, f"{stem}_{name}.png"))
        bpy.ops.render.render(write_still=True)
        print(f"[studio] wrote {bpy.context.scene.render.filepath}")
    if a.save_blend:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(a.save_blend))


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "blender-game-asset-glb-pipeline",
    title: "Low-Poly Game Asset Pipeline (GLB + LODs)",
    category: "blender-3d",
    tagline: "Clean, budget, LOD and export any model to engine-ready GLB files with a validation report.",
    description: "Turns models into game-ready assets with a headless Blender 4.2+ pipeline: applies modifiers, merges and cleans geometry, fixes normals, generates UVs if missing, sets the origin to the bottom center, decimates to a triangle budget, creates LOD levels and exports GLB (optionally Draco-compressed) with a JSON report. Use when the user asks to optimize a model for Unity, Unreal, Godot, three.js or the web, export GLB/glTF, reduce polycount, create LODs, or prepare low-poly game assets.",
    tools: ["Blender","glTF","three.js","Godot","Unity","Unreal Engine"],
    tags: ["blender","game assets","gltf","glb","low poly","lod","optimization"],
    level: "intermediate",
    compatibility: ["claude-code","agent-sdk"],
    outcomes: ["LOD0-LODn GLB files sized to explicit triangle budgets","JSON report: triangles, dimensions, materials, UV maps, warnings","Clean topology: merged duplicates, no loose geometry, consistent normals","Engine import notes for Unity, Unreal, Godot and three.js"],
    examplePrompts: ["Optimize this 2M-triangle FBX into a 5k-tri GLB for my three.js site","Create LODs for all props in props.blend and export them as GLB","My GLB shows up huge and rotated in Godot, fix the export"],
    publishedAt: "2026-04-07",
    body: `# Low-Poly Game Asset Pipeline (GLB + LODs)

You prepare 3D assets for real-time engines and the web. The bundled \`scripts/game_asset_pipeline.py\` is a tested headless pipeline (Blender 4.2+, 5.x): clean → budget → origin → shading → LODs → GLB + report. You choose budgets, run it, read the report and explain the trade-offs.

## When to use
- Exporting to glTF/GLB for three.js, Babylon.js, React Three Fiber, model-viewer, Godot, Unity (glTFast), Unreal (glTF importer).
- Reducing polycount of scanned, CAD or sculpted models.
- Generating LODs.
- Fixing scale/orientation/pivot problems after export.

## Inputs to gather
1. Source file (.blend/.fbx/.obj/.glb/.stl) and what objects belong to the asset.
2. Target platform and **triangle budget**. Typical starting points (adjust to project): mobile/web prop 300–3,000 tris; PC/console prop 1k–15k; hero character 20k–100k. Ask what else is on screen — budgets are per scene, not per asset.
3. Texture plan: existing textures, need for baking (high-poly → low-poly normal maps is a separate step), atlas.
4. Pivot convention: bottom-center (props placed on floors), center (pickups), custom (doors hinge).
5. Whether the loader supports Draco (three.js needs \`DRACOLoader\`; model-viewer supports it; many engine importers do not).

## Pipeline (what the script does, in order)
1. **Load** — opens .blend or imports the file into an empty scene.
2. **Guard** — stops with an explanation if the scene has an armature or Armature modifier (converting would bake the pose and drop skinning) and warns about shape keys (lost when modifiers are applied).
3. **Convert & join** — converts visible meshes to mesh (applies all modifiers), joins into one object named \`--name\`. glTF only stores final geometry, so modifiers must be applied anyway.
4. **Apply rotation/scale** — so the exported node has identity transform (prevents scale/rotation surprises in engines).
5. **Hygiene** — merge by distance (0.1 mm), delete loose, dissolve degenerate, recalculate normals outward, remove unused/empty material slots.
6. **UVs** — if none, Smart UV Project with a warning (fine for flat colors/trim sheets; unwrap by hand for hero textures).
7. **Origin** — bottom-center by default; object placed at world origin.
8. **Budget** — Decimate (Collapse) to \`--tris\`, with triangulation.
9. **Shading** — smooth by angle (\`--smooth-angle\`, default 40°) using \`shade_smooth_by_angle\` (4.1+).
10. **LODs** — copies decimated to ratios of LOD0 (\`--lods 0.5,0.25\`).
11. **Export** — GLB, Y-up, normals + UVs + materials, optional Draco, and \`<name>_report.json\` (warns on missing materials, > 3 materials, extra UV maps, suspicious scale).

## Workflow
1. Run a first pass and read the report:
   \`\`\`bash
   blender -b -P scripts/game_asset_pipeline.py -- --input chair.fbx --name chair --tris 2500 --lods 0.5,0.2 --out export/
   \`\`\`
2. Interpret warnings: wrong scale (> 50 m or < 1 cm → use \`--scale 0.01\` for centimetre FBX exports), > 3 materials (draw calls; consider atlasing), auto-UVs generated.
3. **Visual check of decimation:** Collapse decimation preserves silhouette poorly on very low ratios (< 10%). If LOD0 needs more than a 90% reduction, recommend retopology or the Decimate "Planar" mode for hard-surface, or a remesh + bake workflow.
4. **Texture budget:** recommend 512–1024 px for web props, 2K for hero assets; KTX2/Basis compression in three.js (\`gltf-transform\` CLI: \`gltf-transform etc1s in.glb out.glb\` for colour maps or \`uastc\` for normal maps) for big GPU-memory savings. gltf-transform is a separate Node.js tool and its KTX2 commands need KTX-Software's \`toktx\` installed. Texel density rule of thumb: pick one px-per-metre for all props in a scene (e.g. 512 px/m for web) and size each texture from the asset's largest dimension, so neighbouring props don't look sharper/blurrier than each other.
   **LOD ratios and switch points:** halve triangles per LOD (\`--lods 0.5,0.25\`) and switch when the object's screen height roughly halves (e.g. LOD1 below ~50% of screen height, LOD2 below ~25%, cull or impostor below a few %). Halving both keeps triangle density on screen roughly constant. Skip LODs for assets that never get far from the camera.
5. **Engine notes:**
   - *three.js / R3F:* \`useGLTF\` / \`GLTFLoader\`; Draco needs \`DRACOLoader\` with decoder path set; set \`castShadow\` on meshes.
   - *Godot 4:* import GLB directly; LODs can also be auto-generated on import — choose one approach.
   - *Unity:* use glTFast package or export FBX instead; Unity has its own LOD Group component — import each LOD GLB and assign.
   - *Unreal 5:* glTF importer exists; Nanite makes LODs unnecessary for static meshes in many cases — confirm before generating LODs.
6. **Batch:** loop over files in a shell: \`for f in raw/*.fbx; do blender -b -P scripts/game_asset_pipeline.py -- --input "$f" --name "$(basename "$f" .fbx)" --tris 1500 --out export/; done\`.

## Example
Input: "2M-triangle photogrammetry FBX of a stone well (exported in cm) → 5k-tri GLB for a three.js scene, with LODs."
\`\`\`bash
blender -b -P scripts/game_asset_pipeline.py -- --input well_scan.fbx --name stone_well --scale 0.01 --tris 5000 --lods 0.5,0.25 --origin bottom --out export/
\`\`\`
Reading the report: 2,000,000 → 5,000 is a 99.75% reduction — Collapse decimation alone will smear the silhouette and the scan's UVs/texture. Recommend instead: decimate to ~50k here for a bake source, retopologise or remesh to 5k, bake the scan's colour and normal onto the low-poly, then run this pipeline on the baked result for cleanup, LODs and export. Draco only if the three.js app already loads \`DRACOLoader\`.

## Output format
\`\`\`
| Asset | LOD | Tris | Size | Notes |
|-------|-----|------|------|-------|
| chair | 0 | 2,500 | 84 KiB | origin bottom-center, 1 material |
| chair | 1 | 1,250 | 46 KiB | |
Warnings: none
Report: export/chair_report.json
\`\`\`

## Quality checklist
- [ ] Triangle count at or below budget.
- [ ] Real-world scale (1 unit = 1 m); dimensions in the report make sense.
- [ ] Transforms applied; pivot correct for the use.
- [ ] No inverted normals (check in a glTF viewer with backface culling).
- [ ] ≤ 2 UV maps; textures power-of-two dimensions for older pipelines.
- [ ] Materials use Principled BSDF (the glTF exporter maps it to metallic-roughness) — custom node trees won't export; bake them.

## Pitfalls to avoid
- Expecting procedural shader nodes to survive glTF export — only image textures plugged into Principled inputs export.
- Draco-compressed files sent to a loader without Draco support (loads as nothing).
- Decimating characters with skinning or shape keys — Collapse decimation destroys weights/shape keys; retopologize instead.
- Leaving hidden helper objects visible: the script exports only the joined visible meshes.
`,
    files: [
      {
        path: "scripts/game_asset_pipeline.py",
        content: `"""Game-ready asset pipeline: clean -> budget -> LODs -> GLB, for Blender 4.2+ (also 5.x).

Headless:
  blender -b -P game_asset_pipeline.py -- --input crate.fbx --name crate --tris 1500 --lods 0.5,0.25 --out export/
  blender -b -P game_asset_pipeline.py -- --input props.blend --name barrel --tris 800 --draco --out export/
  blender -b -P game_asset_pipeline.py -- --demo --tris 500 --out export/

Produces: <name>_LOD0.glb, <name>_LOD1.glb ... and <name>_report.json
(triangle counts, dimensions in metres, materials, UV status, warnings).
"""
import argparse
import json
import math
import os
import sys

import bpy


def get_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--input", default="", help=".blend .fbx .obj .glb .gltf .stl")
    p.add_argument("--demo", action="store_true")
    p.add_argument("--name", default="asset")
    p.add_argument("--tris", type=int, default=0, help="LOD0 triangle budget (0 = keep)")
    p.add_argument("--lods", default="0.5,0.25", help="ratios of LOD0 triangles for extra LODs; empty for none")
    p.add_argument("--smooth-angle", type=float, default=40.0)
    p.add_argument("--scale", type=float, default=1.0, help="uniform scale applied before export")
    p.add_argument("--origin", choices=["bottom", "center", "keep"], default="bottom")
    p.add_argument("--draco", action="store_true", help="Draco mesh compression (needs loader support)")
    p.add_argument("--out", default="export")
    return p.parse_args(argv)


def load(a):
    if a.demo or not a.input:
        bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.4, depth=1.0, location=(0, 0, 0.5))
        ob = bpy.context.active_object
        ob.name = "DemoBarrel"
        bev = ob.modifiers.new("Bevel", "BEVEL")
        bev.width, bev.segments = 0.03, 3
        ob.modifiers.new("Subdiv", "SUBSURF").levels = 1
        return
    path = os.path.abspath(a.input)
    ext = os.path.splitext(path)[1].lower()
    if ext == ".blend":
        bpy.ops.wm.open_mainfile(filepath=path)
    elif ext in (".glb", ".gltf"):
        bpy.ops.import_scene.gltf(filepath=path)
    elif ext == ".fbx":
        bpy.ops.import_scene.fbx(filepath=path)
    elif ext == ".obj":
        bpy.ops.wm.obj_import(filepath=path)
    elif ext == ".stl":
        bpy.ops.wm.stl_import(filepath=path)
    else:
        sys.exit(f"Unsupported input {ext}")


def tri_count(ob):
    return sum(len(p.vertices) - 2 for p in ob.data.polygons)


def select_only(objs, active=None):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = active or objs[0]


def clean_and_join(a, warnings):
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH" and o.visible_get()]
    if not meshes:
        sys.exit("No visible mesh objects found")
    if any(o.type == "ARMATURE" for o in bpy.context.scene.objects) or any(
            m.type == "ARMATURE" for o in meshes for m in o.modifiers):
        sys.exit("Rigged asset detected: converting would bake the pose and drop skinning. "
                 "This pipeline is for static props - export skinned meshes with the glTF exporter directly.")
    if any(o.data.shape_keys for o in meshes):
        warnings.append("Shape keys found - they are removed when modifiers are applied/joined")
    # Apply modifiers by converting to mesh (works for every modifier type).
    select_only(meshes)
    bpy.ops.object.convert(target="MESH")
    meshes = [o for o in bpy.context.selected_objects if o.type == "MESH"]
    select_only(meshes)
    if len(meshes) > 1:
        bpy.ops.object.join()
    ob = bpy.context.view_layer.objects.active
    ob.name = a.name
    ob.data.name = f"{a.name}_mesh"
    ob.parent = None
    if a.scale != 1.0:
        ob.scale = [s * a.scale for s in ob.scale]
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    # Geometry hygiene.
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=0.0001)
    bpy.ops.mesh.delete_loose()
    bpy.ops.mesh.dissolve_degenerate(threshold=0.0001)
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    # Remove empty material slots.
    used = {p.material_index for p in ob.data.polygons}
    for i in reversed(range(len(ob.material_slots))):
        if i not in used or ob.material_slots[i].material is None:
            ob.active_material_index = i
            bpy.ops.object.material_slot_remove()
    if not ob.data.uv_layers:
        warnings.append("No UVs: generated Smart UV Project (review seams before texturing)")
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.02)
        bpy.ops.object.mode_set(mode="OBJECT")
    if len(ob.data.uv_layers) > 2:
        warnings.append(f"{len(ob.data.uv_layers)} UV maps; most engines read only UV0/UV1")
    return ob


def set_origin(ob, mode):
    if mode == "keep":
        return
    select_only([ob])
    bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")
    if mode == "bottom":
        zmin = min((ob.matrix_world @ v.co).z for v in ob.data.vertices)
        cursor = bpy.context.scene.cursor
        cursor.location = (ob.location.x, ob.location.y, zmin)
        bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
    ob.location = (0, 0, 0)


def shade(ob, angle):
    select_only([ob])
    try:  # Blender 4.1+
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(angle))
    except AttributeError:
        bpy.ops.object.shade_smooth()


def decimate_to(ob, target):
    cur = tri_count(ob)
    if target <= 0 or cur <= target:
        return cur
    mod = ob.modifiers.new("Budget", "DECIMATE")
    mod.decimate_type = "COLLAPSE"
    mod.ratio = max(0.01, target / cur)
    mod.use_collapse_triangulate = True
    select_only([ob])
    bpy.ops.object.modifier_apply(modifier=mod.name)
    return tri_count(ob)


def export(ob, path, draco):
    select_only([ob])
    kw = dict(filepath=path, export_format="GLB", use_selection=True, export_apply=True,
              export_yup=True, export_texcoords=True, export_normals=True, export_materials="EXPORT")
    if draco:
        kw.update(export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6)
    bpy.ops.export_scene.gltf(**kw)
    return os.path.getsize(path)


def main():
    a = get_args()
    if not (a.input.lower().endswith(".blend")):
        bpy.ops.wm.read_factory_settings(use_empty=True)
    load(a)
    os.makedirs(a.out, exist_ok=True)
    warnings = []
    ob = clean_and_join(a, warnings)
    set_origin(ob, a.origin)
    before = tri_count(ob)
    lod0 = decimate_to(ob, a.tris)
    shade(ob, a.smooth_angle)
    dims = [round(d, 4) for d in ob.dimensions]
    if max(dims) > 50:
        warnings.append(f"Largest dimension {max(dims)} m - check units/scale (1 Blender unit = 1 m in glTF)")
    if max(dims) < 0.01:
        warnings.append("Asset is under 1 cm - probably exported in wrong units; use --scale")
    if not any(sl.material for sl in ob.material_slots):
        warnings.append("No materials: engines will show their default (usually white/grey) material")
    if len(ob.material_slots) > 3:
        warnings.append(f"{len(ob.material_slots)} materials = {len(ob.material_slots)} draw calls; consider an atlas")

    report = {"name": a.name, "source_tris": before, "dimensions_m": dims,
              "materials": [s.material.name for s in ob.material_slots if s.material],
              "uv_maps": [uv.name for uv in ob.data.uv_layers], "lods": [], "warnings": warnings}
    ratios = [1.0] + [float(r) for r in a.lods.split(",") if r.strip()]
    base_tris = lod0
    for i, r in enumerate(ratios):
        if i == 0:
            target_ob = ob
        else:
            target_ob = ob.copy()
            target_ob.data = ob.data.copy()
            bpy.context.scene.collection.objects.link(target_ob)
            target_ob.name = f"{a.name}_LOD{i}"
            decimate_to(target_ob, int(base_tris * r))
        path = os.path.abspath(os.path.join(a.out, f"{a.name}_LOD{i}.glb"))
        size = export(target_ob, path, a.draco)
        report["lods"].append({"lod": i, "file": os.path.basename(path), "tris": tri_count(target_ob), "bytes": size})
        print(f"[asset] LOD{i}: {tri_count(target_ob)} tris -> {path} ({size / 1024:.1f} KiB)")
    with open(os.path.join(a.out, f"{a.name}_report.json"), "w", encoding="utf-8") as fh:
        json.dump(report, fh, indent=2)
    for w in warnings:
        print(f"[asset] WARNING: {w}")
    print(f"[asset] report: {os.path.join(a.out, a.name + '_report.json')}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "blender-turntable-camera-animation",
    title: "Blender Turntable & Camera Moves",
    category: "blender-3d",
    tagline: "Seamless 360 turntables, orbits, dollies and crane shots rendered to PNG or MP4 headlessly.",
    description: "Adds perfectly looping turntables and cinematic camera moves (orbit, dolly push-in, crane) to any Blender 4.2+ scene with Python, auto-framed to the subject, with linear or eased keyframes that work on layered actions in 4.4+ and 5.x, then renders PNG sequences or H.264 MP4. Use when the user asks for a turntable, 360 spin, portfolio showcase video, orbit animation, camera animation, or a looping product video in Blender.",
    tools: ["Blender","Python","FFmpeg","Cycles","EEVEE"],
    tags: ["blender","animation","turntable","camera","portfolio","rendering"],
    level: "beginner",
    compatibility: ["claude-code","agent-sdk"],
    outcomes: ["Seamless looping 360 turntable (no duplicate frame at the loop point)","Orbit, dolly or crane camera animation auto-framed to the subject","PNG sequence or H.264 MP4 render","Saved .blend with the rig for manual tweaks"],
    examplePrompts: ["Make an 8-second turntable of my character for ArtStation","Add a slow dolly-in camera move to my scene and render an MP4","My turntable stutters at the loop point, fix it"],
    publishedAt: "2026-05-05",
    body: `# Blender Turntable & Camera Moves

You add presentation animation to Blender scenes: the classic portfolio turntable and three cinematic camera moves. The bundled \`scripts/turntable.py\` (tested headless on Blender 4.2+ and 5.x) frames the subject automatically and keys the motion with the right interpolation.

## When to use
- Portfolio turntables (ArtStation, Sketchfab-style videos, social clips).
- Product spin loops for web.
- Simple cinematic camera moves without manual keyframing.
- Fixing loops that stutter or ease in/out by accident.

## Inputs to gather
1. The .blend (or "use a demo") and which objects are the subject (the script frames all visible renderable objects except ones named Floor/Ground/Cyclorama).
2. Move: turntable (object spins, camera and lights fixed — lighting changes across the model, showing form) vs orbit (camera circles, lighting fixed relative to model — reflections move). Dolly/crane for cinematic shots.
3. Duration and fps: turntables typically 6–12 s at 24/30 fps; social loops 4–8 s.
4. Output: PNG sequence (safest, resumable) or MP4 (convenient). Resolution, engine.

## Key technical facts
- **Seamless loop:** key 0° at frame 1 and 360° at frame N+1, render frames 1..N. Frame N+1 equals frame 1, so it must not be rendered — otherwise the loop holds one duplicate frame (visible stutter). The script does this.
- **Interpolation:** loops must be LINEAR (constant speed). Camera moves look better with ease in/out (Bézier, auto-clamped handles). Blender's default is Bézier, which makes a turntable accelerate and slow down — the most common turntable bug.
- **Blender 4.4+ layered actions:** F-curves live in \`action.layers[].strips[].channelbags[].fcurves\`; \`action.fcurves\` was removed in 5.0. The script's \`iter_fcurves()\` supports both.
- **MP4 in Blender 5.0+:** set \`image_settings.media_type = 'VIDEO'\` before \`file_format = 'FFMPEG'\`. The script checks for the attribute.
- **EEVEE engine ID:** \`BLENDER_EEVEE_NEXT\` in 4.2–4.x, \`BLENDER_EEVEE\` in 5.x; the script picks whichever exists. EEVEE and Workbench need a GPU/OpenGL context; on headless servers without one, use \`--engine cycles\`.

## Workflow
1. **Draft quickly** at low settings to check framing and speed:
   \`\`\`bash
   blender -b scene.blend -P scripts/turntable.py -- --mode turntable --seconds 8 --fps 30 --res 960x540 --samples 16 --engine cycles --out //drafts/tt_
   \`\`\`
2. **Check framing:** the camera distance fits the bounding sphere with 25% margin (\`dist = radius * 1.25 / sin(fov/2)\`). Tighter framing → lower 1.25; use \`--lens 85\` for less perspective distortion on characters/products.
3. **Elevation:** 10–20° for products and characters; 30–45° for environments/dioramas.
   **Speed from degrees per frame, not seconds:** step = 360 / (seconds × fps). Keep it ≤ ~1.5°/frame for detailed models (10 s at 30 fps = 1.2°) — larger steps make fine detail and thin edges strobe, especially after platform re-compression. For a 24 fps upload, use 12–15 s per revolution rather than 8. For GIFs/web loops at 15 fps, accept ~3°/frame and keep the clip short.
4. **Final render:**
   \`\`\`bash
   blender -b scene.blend -P scripts/turntable.py -- --mode turntable --seconds 10 --fps 30 --engine cycles --samples 128 --out //renders/turn_
   ffmpeg -framerate 30 -i renders/turn_%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 turntable.mp4
   \`\`\`
   Rendering PNGs and encoding with FFmpeg afterwards is safer than direct MP4: a crash doesn't lose the whole video, and you control quality (\`-crf 18\` ≈ visually lossless for most content). Use \`-pix_fmt yuv420p\` for broad player compatibility.
5. **Other moves:**
   - \`--mode orbit\`: camera parented to a rotating empty; reflections sweep across glossy surfaces.
   - \`--mode dolly\`: push-in from 1.6× to 0.85× framing distance with easing — use for reveals.
   - \`--mode crane\`: rises and tilts down over the subject — use for environment establishing shots.
6. **Turntable of a lit environment:** if the scene has a floor, the script still spins only the subject objects (Floor/Ground excluded); for a whole-diorama spin, parent everything to \`TT_Pivot\` manually in the saved file.
7. **Save for tweaks:** \`--save turntable_setup.blend --no-render\`, then adjust in the UI (Graph Editor to modify easing).

## Example
Input: "8-second turntable of my character for ArtStation, MP4, my server has no GPU."
No GPU → Cycles (EEVEE/Workbench need an OpenGL/Vulkan context and fail headless). 8 s × 30 fps = 240 frames → 1.5°/frame: at the limit for a detailed character, so propose 10 s (1.2°) and let the user choose.
\`\`\`bash
blender -b character.blend -P scripts/turntable.py -- --mode turntable --seconds 10 --fps 30 --elevation 12 --lens 85 --engine cycles --samples 128 --res 1920x1080 --out //renders/turn_
ffmpeg -framerate 30 -i renders/turn_%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 turntable.mp4
\`\`\`
Check: frame 300 → frame 1 advances exactly 1.2°, like every other pair (no held frame).

## Output format
\`\`\`
Mode: turntable, 300 frames @ 30 fps (10 s), seamless loop
Framing: radius 0.82 m, distance 3.4 m, lens 50 mm, elevation 15°
Output: renders/turn_0001-0300.png → turntable.mp4 (ffmpeg command above)
\`\`\`

## Quality checklist
- [ ] Loop: frame N to frame 1 has the same angular step as every other pair.
- [ ] Constant speed (linear) for spins; eased for camera moves.
- [ ] Rotation speed readable: 8–12 s per revolution for detailed models; faster looks frantic.
- [ ] Motion blur off or low for turntables (detail matters), optional for cinematic moves.
- [ ] Shadow catcher/floor doesn't rotate with the object unless intended.
- [ ] Output codec plays on target platform (H.264 + yuv420p).

## Pitfalls to avoid
- Keying 360° on the last rendered frame (duplicate frame stutter).
- Rotating a mesh with applied modifiers that depend on world position (e.g. textures in Object/Generated space move with it — usually desired; World-space mapping slides — fix by using Object coordinates).
- Rendering MP4 directly for long Cycles jobs.
- Forgetting that social and video platforms re-compress uploads: upload high-bitrate masters.
`,
    files: [
      {
        path: "scripts/turntable.py",
        content: `"""Turntable + camera-move generator for Blender 4.2+ (also runs on 5.x).

Adds a perfectly looping 360-degree turntable (or orbit / dolly / crane moves) around
the objects in a .blend (or a demo object), then renders frames or an MP4.

Headless:
  blender -b scene.blend -P turntable.py -- --mode turntable --seconds 8 --fps 30 --out //renders/turn_
  blender -b scene.blend -P turntable.py -- --mode orbit --elevation 20 --mp4 --out //renders/orbit.mp4
  blender -b -P turntable.py -- --demo --mode dolly --seconds 4 --engine eevee --out /tmp/dolly_

Modes:
  turntable  object(s) rotate 360 on Z, camera static        (perfect loop)
  orbit      camera orbits 360 around the target             (perfect loop)
  dolly      camera pushes in toward the target with ease-in-out
  crane      camera rises and tilts down over the target with ease-in-out
"""
import argparse
import math
import os
import sys

import bpy
from mathutils import Vector


def get_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--mode", choices=["turntable", "orbit", "dolly", "crane"], default="turntable")
    p.add_argument("--seconds", type=float, default=8.0)
    p.add_argument("--fps", type=int, default=30)
    p.add_argument("--elevation", type=float, default=15.0, help="camera elevation in degrees")
    p.add_argument("--lens", type=float, default=50.0)
    p.add_argument("--engine", choices=["cycles", "eevee", "workbench"], default="eevee")
    p.add_argument("--samples", type=int, default=64)
    p.add_argument("--res", default="1920x1080")
    p.add_argument("--mp4", action="store_true", help="encode H.264 MP4 instead of PNG frames")
    p.add_argument("--out", default="//renders/turntable_")
    p.add_argument("--demo", action="store_true")
    p.add_argument("--no-render", action="store_true", help="only set up and save the .blend")
    p.add_argument("--save", default="", help="save the animated scene to this .blend")
    return p.parse_args(argv)


def scene_targets():
    objs = [o for o in bpy.context.scene.objects
            if o.type in {"MESH", "CURVE", "SURFACE", "META", "FONT", "CURVES", "POINTCLOUD", "VOLUME"}
            and o.visible_get() and not o.name.startswith(("Floor", "Ground", "Cyclorama"))]
    if not objs:
        sys.exit("No renderable objects found (use --demo to test).")
    lo, hi = Vector((1e18,) * 3), Vector((-1e18,) * 3)
    for o in objs:
        for c in o.bound_box:
            w = o.matrix_world @ Vector(c)
            lo, hi = Vector(map(min, lo, w)), Vector(map(max, hi, w))
    return objs, lo, hi


def iter_fcurves(obj):
    """F-curves of an object's action on Blender 4.2-4.3 (action.fcurves) and 4.4+/5.x (layered actions)."""
    act = obj.animation_data.action if obj.animation_data else None
    if act is None:
        return
    layers = getattr(act, "layers", None)
    if layers:
        for layer in layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    yield from bag.fcurves
    else:
        yield from act.fcurves


def set_interpolation(obj, mode):
    """LINEAR = constant speed (seamless loops); BEZIER with AUTO_CLAMPED handles = ease in/out."""
    for fc in iter_fcurves(obj):
        for kp in fc.keyframe_points:
            kp.interpolation = mode
            if mode == "BEZIER":
                kp.handle_left_type = kp.handle_right_type = "AUTO_CLAMPED"
        fc.update()


def demo_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.mesh.primitive_monkey_add(size=1.2, location=(0, 0, 0.6))
    ob = bpy.context.active_object
    ob.modifiers.new("Subdiv", "SUBSURF").levels = 2
    bpy.ops.object.shade_smooth()
    bpy.ops.mesh.primitive_plane_add(size=20)
    bpy.context.active_object.name = "Floor"
    sun = bpy.data.objects.new("Sun", bpy.data.lights.new("Sun", "SUN"))
    sun.data.energy = 3
    sun.rotation_euler = (math.radians(45), 0, math.radians(30))
    bpy.context.scene.collection.objects.link(sun)


def make_camera(lens):
    cam = bpy.data.objects.new("TurntableCam", bpy.data.cameras.new("TurntableCam"))
    cam.data.lens = lens
    bpy.context.scene.collection.objects.link(cam)
    bpy.context.scene.camera = cam
    return cam


def aim(cam, target_obj):
    c = cam.constraints.new("TRACK_TO")
    c.target = target_obj
    c.track_axis, c.up_axis = "TRACK_NEGATIVE_Z", "UP_Y"


def main():
    a = get_args()
    if a.demo:
        demo_scene()
    sc = bpy.context.scene
    objs, lo, hi = scene_targets()
    center = (lo + hi) / 2
    radius = max((hi - lo).length / 2, 0.01)
    frames = max(2, round(a.seconds * a.fps))
    sc.render.fps = a.fps
    sc.frame_start, sc.frame_end = 1, frames

    target = bpy.data.objects.new("TT_Target", None)
    target.location = center
    sc.collection.objects.link(target)
    cam = make_camera(a.lens)
    fov = 2 * math.atan(cam.data.sensor_width / (2 * a.lens))
    dist = radius * 1.25 / math.sin(fov / 2)
    el = math.radians(a.elevation)
    start = center + Vector((0, -math.cos(el), math.sin(el))) * dist

    if a.mode == "turntable":
        pivot = bpy.data.objects.new("TT_Pivot", None)
        pivot.location = (center.x, center.y, lo.z)
        sc.collection.objects.link(pivot)
        for o in objs:
            if o.parent is None:
                mw = o.matrix_world.copy()
                o.parent = pivot
                o.matrix_world = mw
        cam.location = start
        aim(cam, target)
        pivot.rotation_euler = (0, 0, 0)
        pivot.keyframe_insert("rotation_euler", index=2, frame=1)
        # Key 360 deg at frames+1 so frame \`frames\` is one step short of the start => seamless loop.
        pivot.rotation_euler = (0, 0, 2 * math.pi)
        pivot.keyframe_insert("rotation_euler", index=2, frame=frames + 1)
        set_interpolation(pivot, "LINEAR")
    elif a.mode == "orbit":
        rig = bpy.data.objects.new("TT_Orbit", None)
        rig.location = center
        sc.collection.objects.link(rig)
        cam.parent = rig
        cam.location = start - center
        aim(cam, target)
        rig.keyframe_insert("rotation_euler", index=2, frame=1)
        rig.rotation_euler.z = 2 * math.pi
        rig.keyframe_insert("rotation_euler", index=2, frame=frames + 1)
        set_interpolation(rig, "LINEAR")
    elif a.mode == "dolly":
        aim(cam, target)
        cam.location = center + (start - center) * 1.6
        cam.keyframe_insert("location", frame=1)
        cam.location = center + (start - center) * 0.85
        cam.keyframe_insert("location", frame=frames)
        set_interpolation(cam, "BEZIER")
    else:  # crane
        aim(cam, target)
        cam.location = center + Vector((0, -dist, radius * 0.2))
        cam.keyframe_insert("location", frame=1)
        cam.location = center + Vector((0, -dist * 0.7, dist * 0.8))
        cam.keyframe_insert("location", frame=frames)
        set_interpolation(cam, "BEZIER")

    w, h = (int(x) for x in a.res.lower().split("x"))
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100
    if a.engine == "cycles":
        sc.render.engine = "CYCLES"
        sc.cycles.samples = a.samples
        sc.cycles.use_denoising = True
    elif a.engine == "eevee":
        engines = {i.identifier for i in sc.render.bl_rna.properties["engine"].enum_items}
        sc.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in engines else "BLENDER_EEVEE"
        sc.eevee.taa_render_samples = a.samples
    else:
        sc.render.engine = "BLENDER_WORKBENCH"

    img = sc.render.image_settings
    if a.mp4:
        if hasattr(img, "media_type"):  # Blender 5.0+: choose the media type first
            img.media_type = "VIDEO"
        img.file_format = "FFMPEG"
        sc.render.ffmpeg.format = "MPEG4"
        sc.render.ffmpeg.codec = "H264"
        sc.render.ffmpeg.constant_rate_factor = "HIGH"
        sc.render.ffmpeg.ffmpeg_preset = "GOOD"
    else:
        img.file_format = "PNG"
    sc.render.filepath = a.out
    print(f"[turntable] {a.mode}: {frames} frames @ {a.fps} fps, radius {radius:.3f}, distance {dist:.3f}")
    if a.save:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(a.save))
    if not a.no_render:
        bpy.ops.render.render(animation=True)
        print(f"[turntable] rendered to {bpy.path.abspath(a.out)}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "blender-geometry-nodes-scripting",
    title: "Geometry Nodes Builder (Python)",
    category: "blender-3d",
    tagline: "Generate Geometry Nodes systems from Python: scatter, instancing and exposed modifier controls.",
    description: "Builds Blender Geometry Nodes trees programmatically with the 4.x node-group interface API: scatter systems (distribute points, instance from a collection, random rotation and scale, align to normal, realize instances), exposed modifier inputs, and patterns for arrays, curves and procedural props. Includes a tested scatter generator. Use when the user asks for geometry nodes, procedural scattering (rocks, trees, grass), instancing, a node setup explained step by step, or to create geometry nodes with Python.",
    tools: ["Blender","Geometry Nodes","Python","bpy"],
    tags: ["blender","geometry nodes","procedural","scattering","instancing","bpy"],
    level: "advanced",
    compatibility: ["claude-code","agent-sdk","claude-ai"],
    outcomes: ["A reusable GN_Scatter node group with modifier-panel controls","Scatter applied to a target mesh with slope masking and true surface-normal alignment","Step-by-step node recipes for manual building in the UI","Python patterns for creating any geometry node tree"],
    examplePrompts: ["Scatter the rocks collection on my terrain with random scale and rotation using geometry nodes","Write a Python script that builds a geometry nodes setup I can tweak in the modifier panel","Explain how to make a fence along a curve with geometry nodes"],
    publishedAt: "2026-06-02",
    body: `# Geometry Nodes Builder (Python)

You design Geometry Nodes systems and, when useful, generate them with Python so they are reproducible and version-controlled. The bundled \`scripts/gn_scatter.py\` (tested on Blender 4.2+ and 5.x) is both a production scatter tool and a reference for the scripting API.

## When to use
- Scattering assets (rocks, trees, grass, debris, crowd props) on surfaces.
- Building node groups with clean exposed parameters for artists.
- Explaining node setups step by step for users building them manually.
- Converting old modifier stacks or particle systems to Geometry Nodes.

## Inputs to gather
1. Target surface object and instance source (a collection is best for variety).
2. Density (points per m²), scale range, rotation behavior (upright vs aligned to surface normal).
3. Masking needs: by vertex group/painted weight, slope, height, or distance from paths.
4. Output: keep instances (lightweight) or realize (needed for some exporters and booleans).
5. Python generation vs manual instructions.

## Scripting API essentials (Blender 4.0+)
- Create a tree: \`ng = bpy.data.node_groups.new("Name", "GeometryNodeTree")\`.
- Interface sockets (4.0+ replaced \`ng.inputs.new\`): \`ng.interface.new_socket(name="Density", in_out="INPUT", socket_type="NodeSocketFloat")\`. Set \`default_value\`, \`min_value\`, \`max_value\` on the returned item.
- Group I/O nodes: \`NodeGroupInput\`, \`NodeGroupOutput\`; their sockets appear after the interface is defined.
- Nodes by \`bl_idname\`: \`GeometryNodeDistributePointsOnFaces\`, \`GeometryNodeInstanceOnPoints\`, \`GeometryNodeCollectionInfo\`, \`GeometryNodeRealizeInstances\`, \`GeometryNodeJoinGeometry\`, \`GeometryNodeSwitch\` (set \`input_type\`, e.g. \`"ROTATION"\`), \`FunctionNodeRandomValue\` (set \`data_type\`), \`FunctionNodeCompare\` (\`data_type\`, \`operation\`), \`FunctionNodeEulerToRotation\`, \`FunctionNodeRotateRotation\` (\`rotation_space = "LOCAL"\`), \`ShaderNodeMath\`, \`ShaderNodeSeparateXYZ\`, \`ShaderNodeCombineXYZ\`.
- **Duplicate socket names:** Random Value has several outputs named "Value" (vector, float, int, bool); pick by name *and* \`socket.type\` — see \`out_socket()\` in the script. Never index blindly; indices differ between versions.
- Modifier inputs are keyed by the interface item's **identifier** (\`Socket_2\`…), never the display name. Blender 4.x–5.0 store them as ID properties: \`mod[item.identifier] = value\`. Newer 5.x builds removed ID-property access on the Nodes modifier (\`mod[...]\` raises "id properties not supported for this type") and expose RNA instead: \`getattr(mod.properties.inputs, item.identifier).value = value\`. Use \`set_modifier_input()\` from the script, which detects which API exists.
- **Rotations are a socket type** (4.2+): the Distribute node's \`Rotation\` output aligns +Z to the surface normal. To add a random spin *around that normal*, convert the spin to a rotation (\`Euler to Rotation\`) and combine with **Rotate Rotation in Local space** — adding Euler vectors instead spins around world Z and breaks the alignment on slopes (the bug in many tutorials).

## Workflow
1. **Try the demo** to verify the environment:
   \`\`\`bash
   blender -b -P scripts/gn_scatter.py -- --demo --density 3 --out scatter_demo.blend --render scatter.png
   \`\`\`
2. **Apply to the user's scene:**
   \`\`\`bash
   blender -b scene.blend -P scripts/gn_scatter.py -- --target Terrain --collection Rocks --density 4 --scale-min 0.5 --scale-max 1.8 --seed 3 --out scene_scattered.blend
   \`\`\`
   Re-running reuses the existing "Scatter" modifier. The console prints the instance count — sanity check density × area. Add \`--max-slope 35\` to keep rocks off cliffs (points where the surface is steeper than 35° are dropped; 90 = everywhere) and \`--align-normal\` to tilt instances to the ground. Both are exposed in the modifier panel as \`Max Slope\` and \`Align to Normal\`.
3. **Density planning:** instances = density × surface area. 100 m² at density 10 → ~1,000 instances. Instances are cheap in memory; realized geometry is not (1,000 × 5k-tri rocks = 5M tris). Keep instances unless an exporter requires realization.
4. **Masking (extend the tree):**
   - *Painted mask:* Named Attribute (Float, vertex group name) → Distribute's \`Selection\` or \`Density Factor\`.
   - *Slope (built in):* Distribute's Normal → Separate XYZ → Z ≥ cos(Max Slope) → Instance on Points \`Selection\`. cos(30°) ≈ 0.87, cos(45°) ≈ 0.71. Masking at Instance time (not Distribute) keeps the seed stable, so changing the slope never reshuffles the surviving points.
   - *Height band:* Position → Separate Z → Map Range → Density Factor.
   - *Avoid paths:* Geometry Proximity (target = path curve) → Compare distance > clearance → Selection.
5. **Variety:** separate collections for large/medium/small with different densities (multiple modifiers or a Join of three scatter branches); use \`Pick Instance\` (enabled) so each point picks a random child.
6. **Poisson-disk spacing** for natural non-overlap: set Distribute method to \`POISSON\` and set Distance Min to the instance radius.
7. **Hand-off:** the node group is plain data; tell the user every parameter is in Modifier Properties → Scatter.

## Other recipes (describe or script on request)
- **Fence along a curve:** Curve to Points (Length mode, length = post spacing) → Instance on Points (post; Curve to Points already outputs a Rotation aligned to the tangent) + Curve to Mesh with a profile for rails.
- **Procedural array/grid buildings:** Grid → Instance cube → Random Value scale Z (heights) → Realize → Set Material.
- **Cable/hose:** Curve Line or Bézier → Resample → Set Curve Radius → Curve to Mesh with Curve Circle profile.

## Output format
\`\`\`
Node group: GN_Scatter (inputs: Instances, Density, Seed, Scale Min/Max, Random Rotation, Align to Normal, Keep Surface, Max Slope)
Applied to: Terrain | Collection: Rocks | 1,040 instances | Realized: no
Files: scene_scattered.blend
To tweak: Modifier Properties > Scatter
\`\`\`

## Example
Input: "Scatter my Rocks collection on Terrain (≈ 400 m²), not on the cliffs, rocks should sit flush on the slope."
\`\`\`bash
blender -b scene.blend -P scripts/gn_scatter.py -- --target Terrain --collection Rocks --density 2 --max-slope 35 --align-normal --scale-min 0.5 --scale-max 1.6 --seed 7 --out scene_scattered.blend
\`\`\`
Expect ≈ 800 points before the slope mask (2 × 400 m²); the console count will be lower on steep terrain — report both numbers. If rocks float, their origins aren't at the base: fix the source objects (origin to bottom), not the node tree.

## Quality checklist
- [ ] Source collection hidden from render (instances still render).
- [ ] Instance origins at the base of each asset (otherwise they float or sink).
- [ ] Scale variation present; rotation random around Z at least.
- [ ] Density reasonable for camera distance; viewport performance acceptable.
- [ ] Seeds exposed so artists can reroll.

## Pitfalls to avoid
- Using 3.x API (\`ng.inputs.new\`) — removed in 4.0; using \`mod["Socket_2"] = …\` without a fallback — fails on newer 5.x builds.
- Indexing node sockets by position across versions.
- Realizing millions of instances "just because".
- Forgetting that Distribute on a mesh with a non-applied scale distributes in object space — apply scale on the target first or density will be off.
`,
    files: [
      {
        path: "scripts/gn_scatter.py",
        content: `"""Build a reusable Geometry Nodes scatter system from Python (Blender 4.2+ incl. 5.x).

Creates a node group "GN_Scatter" with exposed modifier inputs
(Density, Seed, Scale Min/Max, Random Rotation, Align to Normal, Max Slope, Instances collection)
and applies it to a target mesh. Instances are picked randomly from a collection.

Headless:
  blender -b -P gn_scatter.py -- --demo --out scatter_demo.blend --render scatter.png
  blender -b scene.blend -P gn_scatter.py -- --target Terrain --collection Rocks --density 4 --max-slope 35 --align-normal --out scene_scattered.blend

The node group is plain data: open the .blend, select the target, and every parameter
is editable in the Modifier panel.
"""
import argparse
import math
import os
import sys

import bpy


def get_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--target", default="", help="mesh object to scatter on")
    p.add_argument("--collection", default="", help="collection whose objects are instanced")
    p.add_argument("--density", type=float, default=10.0, help="points per square metre")
    p.add_argument("--seed", type=int, default=0)
    p.add_argument("--scale-min", type=float, default=0.6)
    p.add_argument("--scale-max", type=float, default=1.4)
    p.add_argument("--max-slope", type=float, default=90.0,
                   help="degrees; no instances where the surface is steeper (90 = everywhere)")
    p.add_argument("--align-normal", action="store_true", help="tilt instances to the surface normal")
    p.add_argument("--realize", action="store_true", help="realize instances (needed for some exporters)")
    p.add_argument("--demo", action="store_true")
    p.add_argument("--out", default="scatter.blend")
    p.add_argument("--render", default="")
    return p.parse_args(argv)


def add_socket(ng, name, in_out, socket_type, default=None, min_value=None, max_value=None):
    s = ng.interface.new_socket(name=name, in_out=in_out, socket_type=socket_type)
    if default is not None:
        s.default_value = default
    if min_value is not None:
        s.min_value = min_value
    if max_value is not None:
        s.max_value = max_value
    return s


def out_socket(node, name, socket_type):
    """Pick an output by name AND type (Random Value has several outputs all called 'Value')."""
    for s in node.outputs:
        if s.name == name and s.type == socket_type and s.enabled:
            return s
    for s in node.outputs:
        if s.name == name and s.type == socket_type:
            return s
    raise KeyError(f"{node.bl_idname}: no output {name}/{socket_type}")


def in_socket(node, name, socket_type=None):
    for s in node.inputs:
        if s.name == name and (socket_type is None or s.type == socket_type) and s.enabled:
            return s
    for s in node.inputs:
        if s.name == name and (socket_type is None or s.type == socket_type):
            return s
    raise KeyError(f"{node.bl_idname}: no input {name}/{socket_type}")


def build_group(realize):
    ng = bpy.data.node_groups.get("GN_Scatter")
    if ng:
        bpy.data.node_groups.remove(ng)
    ng = bpy.data.node_groups.new("GN_Scatter", "GeometryNodeTree")
    add_socket(ng, "Geometry", "INPUT", "NodeSocketGeometry")
    add_socket(ng, "Instances", "INPUT", "NodeSocketCollection")
    add_socket(ng, "Density", "INPUT", "NodeSocketFloat", 10.0, 0.0, 10000.0)
    add_socket(ng, "Seed", "INPUT", "NodeSocketInt", 0)
    add_socket(ng, "Scale Min", "INPUT", "NodeSocketFloat", 0.6, 0.0)
    add_socket(ng, "Scale Max", "INPUT", "NodeSocketFloat", 1.4, 0.0)
    add_socket(ng, "Random Rotation", "INPUT", "NodeSocketFloat", 1.0, 0.0, 1.0)
    add_socket(ng, "Align to Normal", "INPUT", "NodeSocketBool", False)
    add_socket(ng, "Keep Surface", "INPUT", "NodeSocketBool", True)
    add_socket(ng, "Max Slope", "INPUT", "NodeSocketFloat", 90.0, 0.0, 90.0)
    add_socket(ng, "Geometry", "OUTPUT", "NodeSocketGeometry")

    N, L = ng.nodes, ng.links
    gi = N.new("NodeGroupInput"); gi.location = (-1000, 0)
    go = N.new("NodeGroupOutput"); go.location = (900, 0)

    dist = N.new("GeometryNodeDistributePointsOnFaces"); dist.location = (-700, 200)
    dist.distribute_method = "RANDOM"
    L.new(gi.outputs["Geometry"], dist.inputs["Mesh"])
    L.new(gi.outputs["Density"], in_socket(dist, "Density"))
    L.new(gi.outputs["Seed"], in_socket(dist, "Seed"))

    coll = N.new("GeometryNodeCollectionInfo"); coll.location = (-700, -150)
    coll.transform_space = "ORIGINAL"
    coll.inputs["Separate Children"].default_value = True
    coll.inputs["Reset Children"].default_value = True
    L.new(gi.outputs["Instances"], coll.inputs["Collection"])

    # Random Z rotation (0..2pi scaled by "Random Rotation").
    rnd_rot = N.new("FunctionNodeRandomValue"); rnd_rot.location = (-700, -450)
    rnd_rot.data_type = "FLOAT"
    in_socket(rnd_rot, "Max", "VALUE").default_value = 2 * math.pi
    L.new(gi.outputs["Seed"], in_socket(rnd_rot, "Seed"))
    mul = N.new("ShaderNodeMath"); mul.location = (-450, -450); mul.operation = "MULTIPLY"
    L.new(out_socket(rnd_rot, "Value", "VALUE"), mul.inputs[0])
    L.new(gi.outputs["Random Rotation"], mul.inputs[1])
    comb = N.new("ShaderNodeCombineXYZ"); comb.location = (-250, -450)
    L.new(mul.outputs["Value"], comb.inputs["Z"])

    # Optional alignment to the surface normal: spin around the instance's LOCAL Z after
    # tilting to the normal (Rotate Rotation, local space). Adding Euler angles instead
    # would rotate around world Z and break the alignment on slopes.
    spin = N.new("FunctionNodeEulerToRotation"); spin.location = (-50, -450)
    L.new(comb.outputs["Vector"], spin.inputs["Euler"])
    rot = N.new("FunctionNodeRotateRotation"); rot.location = (-50, -650)
    rot.rotation_space = "LOCAL"
    L.new(dist.outputs["Rotation"], rot.inputs["Rotation"])
    L.new(spin.outputs["Rotation"], rot.inputs["Rotate By"])
    sw = N.new("GeometryNodeSwitch"); sw.location = (150, -450); sw.input_type = "ROTATION"
    L.new(gi.outputs["Align to Normal"], sw.inputs["Switch"])
    L.new(spin.outputs["Rotation"], sw.inputs["False"])
    L.new(rot.outputs["Rotation"], sw.inputs["True"])

    # Random uniform scale between Scale Min and Scale Max (seed offset so it differs from rotation).
    seed2 = N.new("ShaderNodeMath"); seed2.location = (-700, -850); seed2.operation = "ADD"
    L.new(gi.outputs["Seed"], seed2.inputs[0]); seed2.inputs[1].default_value = 17
    rnd_s = N.new("FunctionNodeRandomValue"); rnd_s.location = (-450, -850)
    rnd_s.data_type = "FLOAT"
    L.new(gi.outputs["Scale Min"], in_socket(rnd_s, "Min", "VALUE"))
    L.new(gi.outputs["Scale Max"], in_socket(rnd_s, "Max", "VALUE"))
    L.new(seed2.outputs["Value"], in_socket(rnd_s, "Seed"))

    # Slope mask: keep a point only if normal.z >= cos(Max Slope). 90 deg keeps everything.
    sep = N.new("ShaderNodeSeparateXYZ"); sep.location = (-450, 450)
    L.new(dist.outputs["Normal"], sep.inputs["Vector"])
    rad = N.new("ShaderNodeMath"); rad.location = (-700, 600); rad.operation = "RADIANS"
    L.new(gi.outputs["Max Slope"], rad.inputs[0])
    cos = N.new("ShaderNodeMath"); cos.location = (-450, 600); cos.operation = "COSINE"
    L.new(rad.outputs["Value"], cos.inputs[0])
    eps = N.new("ShaderNodeMath"); eps.location = (-250, 600); eps.operation = "SUBTRACT"
    L.new(cos.outputs["Value"], eps.inputs[0]); eps.inputs[1].default_value = 1e-4
    cmp = N.new("FunctionNodeCompare"); cmp.location = (-50, 450)
    cmp.data_type = "FLOAT"; cmp.operation = "GREATER_EQUAL"
    L.new(sep.outputs["Z"], in_socket(cmp, "A", "VALUE"))
    L.new(eps.outputs["Value"], in_socket(cmp, "B", "VALUE"))

    inst = N.new("GeometryNodeInstanceOnPoints"); inst.location = (350, 150)
    L.new(cmp.outputs["Result"], inst.inputs["Selection"])
    L.new(dist.outputs["Points"], inst.inputs["Points"])
    L.new(coll.outputs["Instances"], inst.inputs["Instance"])
    inst.inputs["Pick Instance"].default_value = True
    L.new(sw.outputs["Output"], inst.inputs["Rotation"])
    L.new(out_socket(rnd_s, "Value", "VALUE"), inst.inputs["Scale"])

    last = inst.outputs["Instances"]
    if realize:
        real = N.new("GeometryNodeRealizeInstances"); real.location = (550, 150)
        L.new(last, real.inputs["Geometry"])
        last = real.outputs["Geometry"]

    # Keep the original surface (joined) or output only the scattered instances.
    join = N.new("GeometryNodeJoinGeometry"); join.location = (650, 0)
    L.new(gi.outputs["Geometry"], join.inputs["Geometry"])
    L.new(last, join.inputs["Geometry"])
    sw2 = N.new("GeometryNodeSwitch"); sw2.location = (780, 0); sw2.input_type = "GEOMETRY"
    L.new(gi.outputs["Keep Surface"], sw2.inputs["Switch"])
    L.new(last, sw2.inputs["False"])
    L.new(join.outputs["Geometry"], sw2.inputs["True"])
    L.new(sw2.outputs["Output"], go.inputs["Geometry"])
    return ng


def set_modifier_input(mod, ng, name, value):
    """Set a Geometry Nodes modifier input by its interface NAME.

    Inputs are keyed by the interface socket identifier ('Socket_2'...), never the name.
    Blender 4.x-5.0 store them as ID properties (mod['Socket_2'] = v); newer 5.x builds
    expose them as RNA (mod.properties.inputs.Socket_2.value = v). Support both.
    """
    for item in ng.interface.items_tree:
        if getattr(item, "item_type", "") == "SOCKET" and item.in_out == "INPUT" and item.name == name:
            props = getattr(mod, "properties", None)
            if props is not None and hasattr(props, "inputs"):
                getattr(props.inputs, item.identifier).value = value
            else:
                mod[item.identifier] = value
            return
    raise KeyError(f"no modifier input named {name!r}")


def demo_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=60, y_subdivisions=60, size=10)
    ground = bpy.context.active_object
    ground.name = "Terrain"
    disp_tex = bpy.data.textures.new("Hills", "CLOUDS")
    disp_tex.noise_scale = 1.5
    d = ground.modifiers.new("Hills", "DISPLACE")
    d.texture, d.strength = disp_tex, 0.8
    rocks = bpy.data.collections.new("Rocks")
    bpy.context.scene.collection.children.link(rocks)
    for i, (kind, loc) in enumerate((("ICO", (30, 0, 0)), ("CUBE", (32, 0, 0)), ("CONE", (34, 0, 0)))):
        if kind == "ICO":
            bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.12, location=loc)
        elif kind == "CUBE":
            bpy.ops.mesh.primitive_cube_add(size=0.18, location=loc)
        else:
            bpy.ops.mesh.primitive_cone_add(radius1=0.1, depth=0.35, location=loc)
        ob = bpy.context.active_object
        for c in ob.users_collection:
            c.objects.unlink(ob)
        rocks.objects.link(ob)
    rocks.hide_render = True  # sources are only referenced by the node tree
    for ob in rocks.objects:
        ob.hide_render = True
    return ground, rocks


def preview(path, target):
    sc = bpy.context.scene
    cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam"))
    sc.collection.objects.link(cam)
    cam.location = (9, -9, 7)
    cam.rotation_euler = (math.radians(60), 0, math.radians(45))
    sc.camera = cam
    sun = bpy.data.objects.new("Sun", bpy.data.lights.new("Sun", "SUN"))
    sun.data.energy = 3
    sun.rotation_euler = (math.radians(40), 0, math.radians(20))
    sc.collection.objects.link(sun)
    sc.render.engine = "CYCLES"
    sc.cycles.samples = 16
    sc.render.resolution_x, sc.render.resolution_y = 960, 540
    sc.render.filepath = os.path.abspath(path)
    bpy.ops.render.render(write_still=True)


def main():
    a = get_args()
    if a.demo:
        target, coll = demo_scene()
    else:
        target = bpy.data.objects.get(a.target)
        coll = bpy.data.collections.get(a.collection)
        if target is None or target.type != "MESH":
            sys.exit(f"--target '{a.target}' is not a mesh object in this file")
        if coll is None:
            sys.exit(f"--collection '{a.collection}' not found")
    ng = build_group(a.realize)
    mod = target.modifiers.get("Scatter") or target.modifiers.new("Scatter", "NODES")  # re-runs reuse it
    mod.node_group = ng
    set_modifier_input(mod, ng, "Instances", coll)
    set_modifier_input(mod, ng, "Density", a.density)
    set_modifier_input(mod, ng, "Seed", a.seed)
    set_modifier_input(mod, ng, "Scale Min", a.scale_min)
    set_modifier_input(mod, ng, "Scale Max", a.scale_max)
    set_modifier_input(mod, ng, "Max Slope", a.max_slope)
    set_modifier_input(mod, ng, "Align to Normal", a.align_normal)
    target.update_tag()
    dg = bpy.context.evaluated_depsgraph_get()
    ev = target.evaluated_get(dg)
    n_inst = sum(1 for inst in dg.object_instances if inst.is_instance and inst.parent and inst.parent.original == target)
    print(f"[gn] GN_Scatter on '{target.name}': {n_inst} instances (0 when --realize), evaluated faces {len(ev.data.polygons)}")
    if a.render:
        preview(a.render, target)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(a.out))
    print(f"[gn] saved {os.path.abspath(a.out)}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "blender-batch-render-manager",
    title: "Blender Batch Render Manager",
    category: "blender-3d",
    tagline: "A crash-proof render queue: many files, cameras and frame ranges, with resume, retries and logs.",
    description: "Sets up a command-line batch render queue for Blender 4.2+: a JSON job list (file, camera, frames, engine, samples, resolution, format, output) executed one Blender process per job, with skip-existing resume, retries, timeouts, per-job logs and a CSV results ledger. Use when the user asks to batch render, render multiple cameras or blend files overnight, render on a server or render farm node, automate Blender rendering from the command line, or resume a failed render.",
    tools: ["Blender","Python","Cycles","EEVEE","FFmpeg"],
    tags: ["blender","rendering","batch","automation","command line","render farm"],
    level: "advanced",
    compatibility: ["claude-code","agent-sdk"],
    outcomes: ["jobs.json render queue covering all files, cameras and frame ranges","Resumable renders that skip finished frames after a crash","Per-job logs and a CSV ledger with status and timing","Command-line recipes for overrides, GPU selection and previews","Render-time estimate from a preview pass before the overnight run"],
    examplePrompts: ["Render cameras CamA, CamB and CamC from 4 different blend files overnight","My 2,000-frame render crashed at frame 1,240, how do I resume without re-rendering?","Set up headless Blender rendering on my Linux GPU server"],
    publishedAt: "2026-07-08",
    body: `# Blender Batch Render Manager

You run Blender renders like a render wrangler: one process per job (so a crash never kills the queue), explicit overrides instead of trusting whatever was saved in the file, resumable outputs and an audit trail. Bundled: \`scripts/batch_render.py\` (queue runner, plain Python) and \`scripts/render_job.py\` (in-Blender job executor). Both are tested on Blender 4.2+ / 5.x behavior.

## When to use
- Rendering many .blend files, cameras, or shots unattended.
- Resuming failed animation renders.
- Rendering on a remote Linux machine or cloud GPU via SSH.
- Standardizing preview vs final render settings across a team.

## Inputs to gather
1. List of shots: file, camera, frame range, output path pattern.
2. Engine and quality targets (samples, resolution, percentage for previews).
3. Hardware: GPU type (NVIDIA → OPTIX/CUDA, AMD → HIP, Apple → METAL, Intel Arc → ONEAPI), VRAM, CPU fallback acceptable?
4. Path to the Blender executable (macOS: \`/Applications/Blender.app/Contents/MacOS/Blender\`; Windows: \`C:\\Program Files\\Blender Foundation\\Blender 4.2\\blender.exe\`; Linux: extracted folder or \`blender\` on PATH).
5. Output format: PNG (8/16-bit), EXR (compositing; multilayer for passes), JPEG (previews).

## Command-line fundamentals
- \`blender -b file.blend -P script.py -- args\` — \`-b\` background, \`-P\` run Python after loading, everything after \`--\` is ignored by Blender and read by the script.
- Order matters: Blender processes arguments left to right; put \`-b file.blend\` first, then \`-P\`.
- Built-in flags without scripts: \`-o //out/frame_####\` (output), \`-F PNG\` (format), \`-s 1 -e 100 -a\` (render range), \`-f 10\` (single frame), \`-E CYCLES\` (engine), \`-t 0\` (threads = all). The \`--cycles-device OPTIX\` flag after \`--\` selects the Cycles device in recent versions.
- \`#\` in output paths = frame number padding (\`####\` → 0001). \`//\` = relative to the .blend.
- Blender may exit with code 0 even when a \`-P\` script raised an exception; the runner scans logs for Python tracebacks and the \`[job] done\` marker.

## Workflow
1. **Write \`jobs.json\`** next to the files:
   \`\`\`json
   {
     "blender": "blender",
     "defaults": {"engine": "cycles", "samples": 128, "res": "1920x1080", "gpu": true, "skip_existing": true},
     "jobs": [
       {"name": "sh010_main", "blend": "shots/sh010.blend", "camera": "CAM_main", "frames": "1-240", "out": "renders/sh010/main_####"},
       {"name": "sh010_close", "blend": "shots/sh010.blend", "camera": "CAM_close", "frames": "100-160", "out": "renders/sh010/close_####"},
       {"name": "stills", "blend": "lookdev.blend", "frames": "1,48,96", "format": "JPEG", "percent": 50, "out": "renders/stills/ld_####"}
     ]
   }
   \`\`\`
   Frames accept \`1\`, \`1-240\`, \`1-240x4\` (every 4th — great for previews), \`1,48,96\`.
2. **Dry run** to review commands: \`python scripts/batch_render.py jobs.json --dry-run\`.
3. **Preview pass:** run with \`percent: 25\`, \`samples: 16\`, \`frames: 1-240x10\` to validate cameras and lighting across the shot in minutes.
   **Estimate before committing:** time the preview frames from the ledger, then final ≈ preview time per frame × (final pixels ÷ preview pixels) × (final samples ÷ preview samples) × frame count. Cycles scales roughly linearly with pixels and samples (adaptive sampling and denoising bend it, so treat it as an upper-bound estimate). If the total exceeds the available window, cut samples and rely on denoising, lower \`percent\`, or render on 2s (every other frame) for previs — decide with the user before the overnight run, not after.
4. **Final pass:** \`python scripts/batch_render.py jobs.json --retries 1 --timeout 7200\`. Use \`--only sh010\` to run a subset.
5. **Resume after crash:** just rerun — \`skip_existing\` skips frames whose files exist. Delete the last (possibly corrupt, partially written) frame first if the crash happened mid-write.
6. **Read the ledger** \`batch_results.csv\` and logs in \`logs/\` (\`<timestamp>_<job>.log\`). Report failed jobs with the last 20 lines of their log and the likely cause:
   - \`CUDA error: out of memory\` → lower tile/texture size, use \`--percent\`, simplify (Scene > Simplify > texture limit), or render on CPU.
   - \`camera 'X' not found\` → typo; the job script lists available cameras.
   - Missing textures (pink) → run File > External Data > Find Missing Files / make paths relative before batching.
7. **Encode sequences** if needed: \`ffmpeg -framerate 24 -i renders/sh010/main_%04d.png -c:v libx264 -pix_fmt yuv420p -crf 16 sh010.mp4\`.
8. **Remote servers:** run inside \`tmux\` or \`nohup\` so SSH disconnects don't kill renders; EEVEE and Workbench need an OpenGL/EGL-capable GPU — on GPU-less servers use Cycles CPU.

## Example
Input: "Render CamA, CamB and CamC from 4 shot files overnight on my Linux RTX box; 120 frames each."
Plan: 12 jobs (4 files × 3 cameras), \`"gpu": true\` (OPTIX), \`skip_existing\`, one output folder per shot/camera (\`renders/sh020/CamB_####\`). Preview pass first (\`percent 25, samples 16, frames 1-120x10\`): ledger shows ~6 s/frame → final at 100% and 128 samples ≈ 6 × 16 × 8 = 768 s/frame × 1,440 frames ≈ 307 h — far beyond one night. Propose: 64 samples + denoise (≈ 154 h), or 50% resolution for the client review cut (≈ 38 h), and confirm before launching \`python scripts/batch_render.py jobs.json --retries 1 --timeout 7200\` inside \`tmux\`.

## Output format
\`\`\`
Queue: 3 jobs, 302 frames | Blender: /opt/blender-4.2/blender | GPU: OPTIX
| Job | Status | Time | Frames | Log |
|-----|--------|------|--------|-----|
| sh010_main | ok | 1h12m | 240 | logs/..._sh010_main.log |
| stills | failed | 3s | 0 | camera 'CAM_ld' not found |
Next: fix camera name in lookdev.blend, rerun with --only stills
\`\`\`

## Quality checklist
- [ ] Every job sets camera, frames and output explicitly (don't trust saved file settings).
- [ ] Output folders differ per camera/shot (no overwrites).
- [ ] Preview pass run before the final pass.
- [ ] Disk space checked: 1080p 16-bit PNG ≈ several MB/frame; EXR multilayer much more.
- [ ] Logs reviewed for warnings (missing textures, fallback to CPU).

## Pitfalls to avoid
- Running all jobs in one Blender process — one crash kills everything and memory leaks accumulate.
- Using \`-a\` with a saved output path you didn't check.
- Running many GPU jobs in parallel on one GPU (VRAM contention); run sequentially or one job per GPU.
- Relative output paths without \`//\` resolve against the shell's working directory — the runner converts paths to absolute to avoid surprises.
`,
    files: [
      {
        path: "scripts/batch_render.py",
        content: `#!/usr/bin/env python3
"""Batch render queue for Blender. Runs with plain Python 3.9+ (NOT inside Blender).

Each job launches \`blender -b <file> -P render_job.py -- <overrides>\` in its own process,
so a crash or out-of-memory in one job never kills the queue.

Usage:
  python batch_render.py jobs.json                 # run the queue
  python batch_render.py jobs.json --dry-run       # print the commands only
  python batch_render.py jobs.json --only hero     # run jobs whose name contains "hero"
  python batch_render.py jobs.json --retries 1 --timeout 3600

jobs.json:
{
  "blender": "/Applications/Blender.app/Contents/MacOS/Blender",
  "defaults": {"engine": "cycles", "samples": 128, "res": "1920x1080", "gpu": true, "skip_existing": true},
  "jobs": [
    {"name": "hero_front", "blend": "scenes/product.blend", "camera": "CamFront", "frames": "1", "out": "renders/hero_front_####"},
    {"name": "turntable", "blend": "scenes/product.blend", "camera": "CamOrbit", "frames": "1-240", "samples": 64, "out": "renders/turn/turn_####"}
  ]
}
Results are appended to batch_results.csv (job, status, seconds, return code, log file).
"""
import argparse
import csv
import json
import os
import shlex
import subprocess
import sys
import time
from datetime import datetime

HERE = os.path.dirname(os.path.abspath(__file__))
FLAG_KEYS = ["scene", "camera", "frames", "engine", "samples", "res", "percent", "format", "out"]
BOOL_KEYS = {"gpu": "--gpu", "skip_existing": "--skip-existing"}


def build_cmd(blender, job, job_script, base_dir):
    blend = job["blend"] if os.path.isabs(job["blend"]) else os.path.join(base_dir, job["blend"])
    cmd = [blender, "-b", blend, "-P", job_script, "--"]
    for k in FLAG_KEYS:
        v = job.get(k)
        if v not in (None, "", 0):
            if k == "out" and not v.startswith("//") and not os.path.isabs(v):
                v = os.path.join(base_dir, v)
            cmd += [f"--{k}", str(v)]
    for k, flag in BOOL_KEYS.items():
        if job.get(k):
            cmd.append(flag)
    return cmd


def run(cmd, log_path, timeout):
    os.makedirs(os.path.dirname(log_path), exist_ok=True)
    start = time.time()
    with open(log_path, "w", encoding="utf-8") as log:
        log.write("$ " + " ".join(shlex.quote(c) for c in cmd) + "\\n\\n")
        log.flush()
        try:
            proc = subprocess.run(cmd, stdout=log, stderr=subprocess.STDOUT, timeout=timeout or None)
            code = proc.returncode
        except subprocess.TimeoutExpired:
            code = "timeout"
        except FileNotFoundError:
            code = "blender-not-found"
    # Blender can exit 0 after a Python error in -P scripts; scan the log to catch that.
    with open(log_path, encoding="utf-8", errors="replace") as fh:
        text = fh.read()
    failed = code != 0 or "Traceback (most recent call last)" in text or "[job] done" not in text
    return ("ok" if not failed else "failed"), code, time.time() - start


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("jobs")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--only", default="")
    ap.add_argument("--retries", type=int, default=0)
    ap.add_argument("--timeout", type=int, default=0, help="seconds per job (0 = none)")
    ap.add_argument("--blender", default="", help="override the blender executable")
    a = ap.parse_args()

    with open(a.jobs, encoding="utf-8") as fh:
        cfg = json.load(fh)
    base_dir = os.path.dirname(os.path.abspath(a.jobs))
    blender = a.blender or cfg.get("blender") or os.environ.get("BLENDER", "blender")
    job_script = os.path.join(HERE, "render_job.py")
    defaults = cfg.get("defaults", {})
    jobs = [{**defaults, **j} for j in cfg["jobs"] if a.only in j.get("name", "")]
    if not jobs:
        sys.exit("No jobs matched.")

    results_path = os.path.join(base_dir, "batch_results.csv")
    new_file = not os.path.exists(results_path)
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    total_t, failures = time.time(), 0
    with open(results_path, "a", newline="", encoding="utf-8") as rf:
        writer = csv.writer(rf)
        if new_file:
            writer.writerow(["timestamp", "job", "status", "seconds", "return_code", "attempts", "log"])
        for i, job in enumerate(jobs, 1):
            name = job.get("name", f"job{i}")
            cmd = build_cmd(blender, job, job_script, base_dir)
            print(f"[{i}/{len(jobs)}] {name}")
            if a.dry_run:
                print("   " + " ".join(shlex.quote(c) for c in cmd))
                continue
            log_path = os.path.join(base_dir, "logs", f"{stamp}_{name}.log")
            for attempt in range(1, a.retries + 2):
                status, code, secs = run(cmd, log_path, a.timeout)
                print(f"   {status} in {secs:.1f}s (code {code}, attempt {attempt}) log: {log_path}")
                if status == "ok":
                    break
            failures += status != "ok"
            writer.writerow([stamp, name, status, f"{secs:.1f}", code, attempt, log_path])
            rf.flush()
    if not a.dry_run:
        print(f"Finished {len(jobs)} job(s) in {time.time() - total_t:.1f}s, {failures} failed. Results: {results_path}")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
`,
      },
      {
        path: "scripts/render_job.py",
        content: `"""Render ONE job inside Blender with overrides (Blender 4.2+, also 5.x).

Called by batch_render.py, or directly:
  blender -b scene.blend -P render_job.py -- --camera CamFront --frames 1-120 --samples 64 --res 1920x1080 --out //out/front_####
  blender -b scene.blend -P render_job.py -- --frames 1,48,96 --engine eevee --format JPEG --out /renders/stills_####

--frames: "1" | "1-250" | "1-250x5" (every 5th) | "1,10,20"
--out: Blender output path; '#' characters are replaced by the zero-padded frame number.
"""
import argparse
import os
import sys
import time

import bpy


def get_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--blend", default="", help="open this file first (when not passed to blender directly)")
    p.add_argument("--scene", default="")
    p.add_argument("--camera", default="")
    p.add_argument("--frames", default="")
    p.add_argument("--engine", choices=["cycles", "eevee", "workbench", ""], default="")
    p.add_argument("--samples", type=int, default=0)
    p.add_argument("--res", default="", help="WxH, e.g. 1920x1080")
    p.add_argument("--percent", type=int, default=0, help="resolution percentage (e.g. 50 for previews)")
    p.add_argument("--format", choices=["PNG", "JPEG", "OPEN_EXR", "OPEN_EXR_MULTILAYER", "TIFF", ""], default="")
    p.add_argument("--out", default="")
    p.add_argument("--gpu", action="store_true")
    p.add_argument("--skip-existing", action="store_true", help="skip frames whose output file exists")
    return p.parse_args(argv)


def parse_frames(spec, sc):
    if not spec:
        return list(range(sc.frame_start, sc.frame_end + 1, sc.frame_step))
    frames = []
    for part in spec.split(","):
        part = part.strip()
        step = 1
        if "x" in part:
            part, step = part.split("x")
            step = int(step)
        if "-" in part:
            a, b = (int(v) for v in part.split("-"))
            frames += list(range(a, b + 1, step))
        else:
            frames.append(int(part))
    return sorted(set(frames))


def enable_gpu(sc):
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for backend in ("OPTIX", "CUDA", "HIP", "METAL", "ONEAPI"):
        try:
            prefs.compute_device_type = backend
        except TypeError:
            continue
        prefs.get_devices()
        devs = [d for d in prefs.devices if d.type == backend]
        if devs:
            for d in prefs.devices:
                d.use = d.type == backend
            sc.cycles.device = "GPU"
            print(f"[job] GPU: {backend} x{len(devs)}")
            return
    print("[job] no GPU backend available, rendering on CPU")


def main():
    a = get_args()
    if a.blend:
        bpy.ops.wm.open_mainfile(filepath=os.path.abspath(a.blend))
    sc = bpy.data.scenes[a.scene] if a.scene else bpy.context.scene
    if a.camera:
        cam = bpy.data.objects.get(a.camera)
        if cam is None or cam.type != "CAMERA":
            sys.exit(f"[job] camera '{a.camera}' not found. Cameras: {[o.name for o in bpy.data.objects if o.type == 'CAMERA']}")
        sc.camera = cam
    if a.engine == "cycles":
        sc.render.engine = "CYCLES"
    elif a.engine == "eevee":
        engines = {i.identifier for i in sc.render.bl_rna.properties["engine"].enum_items}
        sc.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in engines else "BLENDER_EEVEE"
    elif a.engine == "workbench":
        sc.render.engine = "BLENDER_WORKBENCH"
    if a.samples:
        if sc.render.engine == "CYCLES":
            sc.cycles.samples = a.samples
        elif "EEVEE" in sc.render.engine:
            sc.eevee.taa_render_samples = a.samples
    if a.gpu and sc.render.engine == "CYCLES":
        enable_gpu(sc)
    if a.res:
        w, h = (int(v) for v in a.res.lower().split("x"))
        sc.render.resolution_x, sc.render.resolution_y = w, h
    if a.percent:
        sc.render.resolution_percentage = a.percent
    if a.format:
        if hasattr(sc.render.image_settings, "media_type"):  # Blender 5.0+
            sc.render.image_settings.media_type = "MULTI_LAYER_IMAGE" if a.format == "OPEN_EXR_MULTILAYER" else "IMAGE"
        sc.render.image_settings.file_format = a.format
    if a.out:
        sc.render.filepath = a.out
    sc.render.use_file_extension = True
    sc.render.use_overwrite = not a.skip_existing

    frames = parse_frames(a.frames, sc)
    print(f"[job] {bpy.data.filepath or 'unsaved'} | scene {sc.name} | cam {sc.camera.name if sc.camera else None} | "
          f"{sc.render.engine} | {sc.render.resolution_x}x{sc.render.resolution_y}@{sc.render.resolution_percentage}% | {len(frames)} frame(s)")
    t0 = time.time()
    for f in frames:
        sc.frame_set(f)
        path = sc.render.frame_path(frame=f)
        if a.skip_existing and os.path.exists(path):
            print(f"[job] skip frame {f} (exists)")
            continue
        os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
        t = time.time()
        bpy.ops.render.render(write_still=False, scene=sc.name)
        # save_render applies the scene's colour management and file format settings.
        bpy.data.images["Render Result"].save_render(filepath=path, scene=sc)
        print(f"[job] frame {f} -> {path} ({time.time() - t:.1f}s)")
    print(f"[job] done in {time.time() - t0:.1f}s")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "blender-scene-optimizer",
    title: "Blender Scene Audit & Optimizer",
    category: "blender-3d",
    tagline: "Find what makes your .blend slow, heavy or broken, then fix it safely into a new file.",
    description: "Audits Blender 4.2+ scenes and optimizes them: evaluated triangle counts per object after modifiers, runaway subdivision and arrays, missing, absolute-path or oversized textures, wrong color spaces on data maps, duplicate materials, orphan data, duplicate meshes that should be linked, and render settings. Fix mode writes a new optimized .blend. Use when the user says Blender is slow or crashes, a file is huge, renders run out of memory, textures are missing, or they want to clean up a scene before sharing.",
    tools: ["Blender","Python","Cycles"],
    tags: ["blender","optimization","performance","cleanup","textures","memory"],
    level: "intermediate",
    compatibility: ["claude-code","agent-sdk"],
    outcomes: ["Severity-ranked issue list with exact object and image names","JSON report of polycounts (including instanced geometry), images and render settings","Optimized copy of the .blend (never overwrites the source)","Before/after triangle totals and a manual follow-up list"],
    examplePrompts: ["My Blender file is 2 GB and the viewport lags, find out why","Cycles runs out of GPU memory on this scene, help me optimize it","Clean up this .blend before I send it to a client"],
    publishedAt: "2026-08-04",
    body: `# Blender Scene Audit & Optimizer

You diagnose heavy or broken Blender scenes with data, not guesses. The bundled \`scripts/scene_audit.py\` (tested on Blender 4.2+ and 5.x) measures the evaluated scene and can write an optimized copy. You interpret the report, explain the cost of each issue, and choose fixes with the user.

## When to use
- Slow viewport, long render times, out-of-memory (OOM) errors, crashes on open.
- Huge file sizes; packing/sharing/archiving files.
- Pink (missing) textures or broken paths after moving a project.
- Pre-delivery cleanup.

## Inputs to gather
1. The .blend path and Blender version.
2. Symptom: viewport lag, render OOM (GPU VRAM size?), long render, big file, missing textures.
3. Constraints: can geometry be reduced? Can textures be downscaled? Is linked library data involved?
4. Target hardware (VRAM) and final resolution — a 4K texture on an object covering 100 px is waste.

## Workflow
1. **Audit (read-only):**
   \`\`\`bash
   blender -b heavy.blend -P scripts/scene_audit.py -- --report audit.json
   \`\`\`
   Output: object triangles (after modifiers), **render triangles including instances** (Geometry Nodes scatters, collection instances, particles — counted through the depsgraph even when the source objects are hidden), the instance count, top-10 objects by evaluated triangles, and a HIGH/MEDIUM/LOW issue list. A big gap between the two totals means the cost is in instancing (density, source poly count), not in modelled meshes.
2. **Interpret by symptom:**
   - *Viewport lag:* evaluated tris (look for Subdivision viewport levels ≥ 2 on dense meshes), heavy modifiers (Array with huge counts, Boolean chains, Remesh), particle/hair counts, many unique objects. Fix: lower viewport levels, use Simplify (Scene > Simplify > Max Subdivision) while working, convert arrays to Geometry Nodes instances.
   - *Render OOM:* textures dominate VRAM. Rough estimate: an uncompressed 8-bit RGBA texture ≈ width × height × 4 bytes (8K ≈ 268 MB; float/16-bit more). Fix: downscale (\`--max-tex 2048\`), Simplify > Texture Limit for a quick test, instance duplicates, render on CPU if needed.
   - *Big file:* packed textures, orphan data, unapplied high-poly duplicates. Fix: unpack, purge, link duplicates.
   - *Pink textures:* missing paths. Fix: File > External Data > Find Missing Files, then Make Paths Relative.
3. **Decide fixes with the user** — the fix mode does:
   - merge \`.001\` duplicate materials into the original — only when their node trees are structurally identical (same nodes, links, unlinked values and images); \`.001\` copies that differ are reported, never merged,
   - cap Subdivision to \`--max-subdiv\` (render) and one less in viewport,
   - link identical meshes (objects without modifiers that share geometry and materials),
   - downscale textures over \`--max-tex\` into \`textures_optimized/\` next to the new file (originals untouched),
   - purge orphan data recursively,
   - make paths relative.
   \`\`\`bash
   blender -b heavy.blend -P scripts/scene_audit.py -- --fix --max-tex 2048 --max-subdiv 2 --out heavy_optimized.blend --report audit.json
   \`\`\`
   **Rank fixes by cost/benefit before running them:** textures first for OOM (one 8K → 2K downscale frees ≈ 250 MB of VRAM per RGBA map with no geometry risk), subdivision levels first for viewport lag (each level ×4 triangles: level 3 → 2 removes 75%), instancing/linking for file size. Make one change class at a time and re-measure, so a visual regression points to one cause.
4. **Verify:** compare \`total_render_tris\` before/after (printed), open the optimized file, render one frame, compare visually with the original at final resolution.
5. **Manual follow-ups** the script doesn't automate (list them with object names): decimating specific hero-irrelevant meshes, replacing heavy hair/particles with instances, baking procedural textures, splitting the scene into linked libraries.

## Example
Input: "Cycles runs out of memory on my 8 GB GPU with forest.blend at 4K."
\`\`\`bash
blender -b forest.blend -P scripts/scene_audit.py -- --report audit.json --heavy-tris 300000
\`\`\`
Reading it: "object tris 1.2M, incl. instances 46M (38,000 instances)" → the scatter, not the terrain, is the problem; the tree source has 1.1k-tri leaves × 38k copies. Textures: 14 maps at 8192², ≈ 3.7 GB uncompressed. Plan: (1) \`--fix --max-tex 2048\` on a copy (≈ 3.5 GB freed), (2) lower the scatter density in the far band / use a 300-tri LOD tree beyond 40 m, (3) re-render one frame and compare at 4K before touching anything else.

## Output format
\`\`\`
File: heavy.blend | Object tris: 265,984 → 24,064 after fixes | Incl. instances: 265,984 (0 instances)
HIGH   Missing texture: wall_diffuse → //textures/wall_diffuse.png
MEDIUM Sphere.002: Subdivision 3/4 → capped to 1/2
MEDIUM rough_big: 5000x100 → downscaled to 2048 px
MEDIUM rough_big: data map in sRGB → set Non-Color (manual: affects look)
MEDIUM 3 identical meshes → linked
Optimized: heavy_optimized.blend (source untouched)
Manual next steps: ...
\`\`\`

## Quality checklist
- [ ] Source file never overwritten (fix mode writes \`--out\`; the default appends \`_optimized\`).
- [ ] Before/after numbers reported.
- [ ] Color-space warnings surfaced, but not auto-changed (changing them alters the look; confirm first).
- [ ] Visual comparison done at final camera distance.
- [ ] Linked library data left alone unless the user owns the library.

## Pitfalls to avoid
- Purging orphan data that the user keeps intentionally without fake users (materials/brushes they reuse) — warn before fixing, or set fake users first.
- Downscaling textures used for close-ups or UDIM tiles (TILED images are audited but not resized).
- Judging viewport performance from render triangles alone — draw calls (object count) and modifiers matter too.
- Applying decimation blindly to deforming characters.
`,
    files: [
      {
        path: "scripts/scene_audit.py",
        content: `"""Scene audit & optimizer for Blender 4.2+ (also runs on 5.x).

Report only (safe, read-only):
  blender -b heavy.blend -P scene_audit.py -- --report audit.json
Fix mode (writes a NEW file, never overwrites the source unless --out equals it):
  blender -b heavy.blend -P scene_audit.py -- --fix --max-tex 2048 --out heavy_optimized.blend

Checks: polycount per object (evaluated, after modifiers) plus total including instances, heavy modifiers (subdiv render
levels, high-res arrays), missing/absolute/oversized textures, duplicate materials (.001),
unused data blocks, instancing opportunities (identical meshes), render settings.
Fixes: purge orphans, merge duplicate materials (only when node trees are identical), cap subdivision levels, downscale textures
over --max-tex (saved next to the new .blend in textures_optimized/), make paths relative,
convert duplicate meshes to linked data.
"""
import argparse
import hashlib
import json
import os
import re
import sys
from collections import defaultdict

import bpy


def get_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--blend", default="", help="open this file (if not passed to blender directly)")
    p.add_argument("--report", default="", help="write JSON report here")
    p.add_argument("--fix", action="store_true")
    p.add_argument("--out", default="")
    p.add_argument("--max-tex", type=int, default=4096)
    p.add_argument("--max-subdiv", type=int, default=2)
    p.add_argument("--heavy-tris", type=int, default=500_000, help="flag objects above this")
    return p.parse_args(argv)


def evaluated_tris(dg):
    rows = []
    for ob in bpy.context.scene.objects:
        if ob.type != "MESH":
            continue
        ev = ob.evaluated_get(dg)
        me = ev.to_mesh()
        me.calc_loop_triangles()
        tris = len(me.loop_triangles)
        base = sum(len(p.vertices) - 2 for p in ob.data.polygons)
        ev.to_mesh_clear()
        rows.append({"object": ob.name, "base_tris": base, "evaluated_tris": tris,
                     "modifiers": [f"{m.type}:{m.name}" for m in ob.modifiers],
                     "hidden_render": ob.hide_render, "mesh_users": ob.data.users})
    return sorted(rows, key=lambda r: -r["evaluated_tris"])


def instanced_tris(dg):
    """Triangles actually sent to the renderer, counting every instance (GN, collection
    instances, particles) - the per-object table above only sees each object's own mesh."""
    cache, total, n_inst = {}, 0, 0
    for inst in dg.object_instances:
        ob = inst.object
        owner = inst.parent if inst.is_instance else ob  # instance sources are often hidden on purpose
        if ob.type != "MESH" or owner is None or owner.original.hide_render:
            continue
        key = ob.data.name
        if key not in cache:
            me = ob.data
            me.calc_loop_triangles()
            cache[key] = len(me.loop_triangles)
        total += cache[key]
        n_inst += inst.is_instance
    return total, n_inst


def material_signature(m):
    """Cheap structural fingerprint: node types, links and unlinked input values."""
    if not m.node_tree:
        return ("nonodes", tuple(m.diffuse_color))
    parts = []
    for n in sorted(m.node_tree.nodes, key=lambda n: n.name):
        vals = []
        for i in n.inputs:
            dv = getattr(i, "default_value", None)
            if dv is not None and not i.is_linked:
                try:
                    vals.append(tuple(round(x, 4) for x in dv))
                except TypeError:
                    vals.append(round(dv, 4) if isinstance(dv, float) else dv)
        img = getattr(n, "image", None)
        parts.append((n.bl_idname, img.filepath if img else "", tuple(map(str, vals))))
    links = sorted((l.from_node.bl_idname, l.from_socket.identifier, l.to_node.bl_idname, l.to_socket.identifier)
                   for l in m.node_tree.links)
    return (tuple(parts), tuple(links))


def mesh_hash(me):
    h = hashlib.sha1()
    h.update(str((len(me.vertices), len(me.polygons))).encode())
    for v in me.vertices[:5000]:
        h.update(("%.4f,%.4f,%.4f" % tuple(v.co)).encode())
    return h.hexdigest()


def audit(a):
    sc = bpy.context.scene
    dg = bpy.context.evaluated_depsgraph_get()
    issues = []
    objs = evaluated_tris(dg)
    total = sum(r["evaluated_tris"] for r in objs if not r["hidden_render"])
    inst_total, n_inst = instanced_tris(dg)
    for r in objs:
        if r["evaluated_tris"] > a.heavy_tris:
            issues.append(("high", f"{r['object']}: {r['evaluated_tris']:,} tris after modifiers"))
    for ob in sc.objects:
        for m in ob.modifiers:
            if m.type == "SUBSURF" and max(m.levels, m.render_levels) > a.max_subdiv:
                issues.append(("medium", f"{ob.name}: Subdivision levels {m.levels}/{m.render_levels} (viewport/render)"))
            if m.type == "ARRAY" and m.fit_type == "FIXED_COUNT" and m.count > 200:
                issues.append(("medium", f"{ob.name}: Array count {m.count} - consider geometry-nodes instances"))
    images = []
    for img in bpy.data.images:
        if img.source not in {"FILE", "SEQUENCE", "TILED"}:
            continue
        path = bpy.path.abspath(img.filepath)
        packed = img.packed_file is not None
        missing = not packed and not os.path.exists(path)
        w, h = img.size[:] if not missing else (0, 0)
        images.append({"image": img.name, "path": img.filepath, "packed": packed, "missing": missing,
                       "size": [w, h], "users": img.users, "colorspace": img.colorspace_settings.name})
        if missing:
            issues.append(("high", f"Missing texture: {img.name} -> {img.filepath}"))
        elif max(w, h) > a.max_tex:
            issues.append(("medium", f"{img.name}: {w}x{h} exceeds {a.max_tex}px"))
        if not packed and img.filepath and not img.filepath.startswith("//"):
            issues.append(("low", f"{img.name}: absolute path (breaks when the project moves)"))
        if re.search(r"(rough|metal|normal|nor|disp|height|ao)", img.name.lower()) and img.colorspace_settings.name == "sRGB":
            issues.append(("medium", f"{img.name}: data map uses sRGB - should be Non-Color"))
    dup_mats, diff_mats = [], []
    for m in bpy.data.materials:
        base = bpy.data.materials.get(m.name[:-4]) if re.search(r"\\.\\d{3}$", m.name) else None
        if base is not None:
            (dup_mats if material_signature(m) == material_signature(base) else diff_mats).append(m.name)
    if dup_mats:
        issues.append(("low", f"{len(dup_mats)} identical duplicate materials (.001 copies, safe to merge): {dup_mats[:8]}"))
    if diff_mats:
        issues.append(("low", f"{len(diff_mats)} '.001' materials that DIFFER from their base (not merged - rename them): {diff_mats[:8]}"))
    if inst_total > total * 1.05 and inst_total > a.heavy_tris:
        issues.append(("medium", f"{n_inst:,} instances bring render geometry to {inst_total:,} tris - "
                                 f"use lower-poly instance sources or lower density; instances share mesh memory but each still adds traversal cost"))
    orphans = {k: sum(1 for d in getattr(bpy.data, k) if d.users == 0)
               for k in ("meshes", "materials", "images", "textures", "node_groups", "actions", "curves")}
    if sum(orphans.values()):
        issues.append(("low", f"Orphan data blocks: {orphans}"))
    groups = defaultdict(list)
    for ob in sc.objects:
        if ob.type == "MESH" and ob.data.users == 1 and len(ob.data.vertices) > 200:
            groups[mesh_hash(ob.data)].append(ob.name)
    dups = [v for v in groups.values() if len(v) > 1]
    if dups:
        issues.append(("medium", f"{sum(len(d) for d in dups)} objects are identical copies with separate mesh data "
                                 f"(link them with Ctrl+L > Link Object Data): {dups[:5]}"))
    r = sc.render
    settings = {"engine": r.engine, "resolution": [r.resolution_x, r.resolution_y, r.resolution_percentage],
                "frames": [sc.frame_start, sc.frame_end]}
    if r.engine == "CYCLES":
        c = sc.cycles
        settings.update(samples=c.samples, adaptive=c.use_adaptive_sampling, denoise=c.use_denoising,
                        max_bounces=c.max_bounces, device=c.device)
        if c.samples > 1024 and not c.use_adaptive_sampling:
            issues.append(("medium", f"Cycles {c.samples} samples without adaptive sampling"))
        if not c.use_denoising and c.samples < 512:
            issues.append(("low", "Denoising off with low sample count - expect noise"))
    order = {"high": 0, "medium": 1, "low": 2}
    issues.sort(key=lambda i: order[i[0]])
    return {"file": bpy.data.filepath, "total_render_tris": total, "render_tris_with_instances": inst_total,
            "instances": n_inst, "objects": objs[:50], "images": images,
            "orphans": orphans, "render": settings,
            "issues": [{"severity": s, "message": m} for s, m in issues]}


def merge_duplicate_materials():
    merged = 0
    for ob in bpy.data.objects:
        for slot in ob.material_slots:
            m = slot.material
            if m and re.search(r"\\.\\d{3}$", m.name):
                base = bpy.data.materials.get(m.name[:-4])
                if base is not None and material_signature(base) == material_signature(m):
                    slot.material = base
                    merged += 1
    return merged


def downscale_images(max_px, out_dir):
    done = 0
    for img in bpy.data.images:
        if img.source != "FILE" or img.packed_file or not os.path.exists(bpy.path.abspath(img.filepath)):
            continue
        w, h = img.size
        if max(w, h) <= max_px:
            continue
        s = max_px / max(w, h)
        img.scale(max(1, int(w * s)), max(1, int(h * s)))
        os.makedirs(out_dir, exist_ok=True)
        name = os.path.basename(bpy.path.abspath(img.filepath))
        new_path = os.path.join(out_dir, name)
        img.filepath_raw = new_path
        img.save()
        img.filepath = new_path
        done += 1
    return done


def link_duplicate_meshes():
    groups = defaultdict(list)
    for ob in bpy.context.scene.objects:
        if ob.type == "MESH" and not ob.modifiers:
            groups[(mesh_hash(ob.data), tuple(s.material.name if s.material else "" for s in ob.material_slots))].append(ob)
    linked = 0
    for obs in groups.values():
        for ob in obs[1:]:
            if ob.data is not obs[0].data:
                ob.data = obs[0].data
                linked += 1
    return linked


def fix(a, out_path):
    log = {}
    log["merged_material_slots"] = merge_duplicate_materials()
    capped = 0
    for ob in bpy.context.scene.objects:
        for m in ob.modifiers:
            if m.type == "SUBSURF":
                if m.levels > a.max_subdiv - 1:
                    m.levels, capped = max(0, a.max_subdiv - 1), capped + 1
                if m.render_levels > a.max_subdiv:
                    m.render_levels, capped = a.max_subdiv, capped + 1
    log["subdiv_capped"] = capped
    log["linked_duplicate_meshes"] = link_duplicate_meshes()
    log["downscaled_images"] = downscale_images(a.max_tex, os.path.join(os.path.dirname(out_path), "textures_optimized"))
    log["purged"] = bpy.data.orphans_purge(do_local_ids=True, do_linked_ids=True, do_recursive=True)
    bpy.context.preferences.filepaths.save_version = 0  # no .blend1 backup for the new file
    bpy.ops.wm.save_as_mainfile(filepath=out_path)
    try:
        bpy.ops.file.make_paths_relative()
        bpy.ops.wm.save_mainfile()
    except RuntimeError as e:
        print(f"[audit] make_paths_relative failed: {e}")
    return log


def main():
    a = get_args()
    if a.blend:
        bpy.ops.wm.open_mainfile(filepath=os.path.abspath(a.blend))
    rep = audit(a)
    print(f"[audit] {rep['file'] or 'unsaved'}: {rep['total_render_tris']:,} object tris, "
          f"{rep['render_tris_with_instances']:,} incl. {rep['instances']:,} instances, {len(rep['issues'])} issue(s)")
    for i in rep["issues"]:
        print(f"[audit] {i['severity'].upper():6} {i['message']}")
    for r in rep["objects"][:10]:
        print(f"[audit]   {r['evaluated_tris']:>10,}  {r['object']}  {r['modifiers']}")
    if a.fix:
        src = bpy.data.filepath
        out = os.path.abspath(a.out or (os.path.splitext(src)[0] + "_optimized.blend" if src else "optimized.blend"))
        rep["fix_log"] = fix(a, out)
        rep["optimized_file"] = out
        rep["after"] = audit(a)["total_render_tris"]
        print(f"[audit] fixes: {rep['fix_log']} -> {out} ({rep['after']:,} render tris)")
    if a.report:
        with open(a.report, "w", encoding="utf-8") as fh:
            json.dump(rep, fh, indent=2, default=str)
        print(f"[audit] report written to {a.report}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "blender-rigging-starter",
    title: "Blender Rigging Starter Kit",
    category: "blender-3d",
    tagline: "Rig props, mechanical parts and bendy chains correctly, then graduate to Rigify for characters.",
    description: "Teaches and automates rigging in Blender 4.2+: armature creation with Python, bone collections, rigid binding for mechanical props, automatic weights for soft chains (tails, tentacles, cables), IK with pole targets, rotation limits, and a guided Rigify workflow for humanoid characters with weight-painting fixes. Use when the user asks to rig a model, add bones, make a prop poseable, set up IK, fix bad weights or deformation, or use Rigify.",
    tools: ["Blender","Rigify","Python","bpy"],
    tags: ["blender","rigging","armature","ik","rigify","weight painting","animation"],
    level: "advanced",
    compatibility: ["claude-code","agent-sdk","claude-ai"],
    outcomes: ["A working rig for a mechanical prop with joint limits","A bendy chain rig with automatic weights and IK + pole control","Step-by-step Rigify plan for a humanoid character","Deformation diagnosis with specific weight and topology fixes"],
    examplePrompts: ["Rig my desk lamp model so I can animate it like the Pixar lamp","Create a tentacle rig with IK in Blender using Python","My character's shoulders collapse when I raise the arm, how do I fix the weights?"],
    publishedAt: "2026-09-15",
    body: `# Blender Rigging Starter Kit

You rig objects in Blender with the right technique for each case: rigid binding for hard-surface parts, smooth weights for organic chains, Rigify for characters. The bundled \`scripts/rig_builder.py\` (tested headless on Blender 4.2+ and 5.x) builds two reference rigs with a verification pose, which you adapt to the user's model.

## When to use
- Making props poseable (lamps, robots, doors, vehicles' moving parts).
- Bendy chains: tails, tentacles, cables, plant stems, ropes.
- Humanoid/quadruped characters (via Rigify).
- Fixing deformation problems.

## Inputs to gather
1. Model type (hard-surface vs organic) and whether parts are separate objects.
2. Intended motion: which parts move, axes, limits, IK needs (feet/hands planted).
3. Topology quality: edge loops at joints? (Organic deformation needs 3+ loops around each bending joint.)
4. Destination: Blender-only animation or game engine export (engines need only deform bones, ≤ 4 influences per vertex for many engines, and no unsupported constraints baked in).

## Decision rules
- **Hard-surface parts → rigid binding.** Each vertex 100% weighted to one bone (or simply Child Of/bone parenting of separate objects). Never automatic weights on mechanical parts — they smear and bend metal.
- **Organic continuous meshes → automatic weights + cleanup.** Bone heat weighting (Ctrl+P → With Automatic Weights) then refine with weight painting.
- **Characters → Rigify.** Don't hand-build a character rig unless there's a reason; Rigify gives IK/FK switching, controls and deform bones.
- **Game engines:** export only DEF bones; use Rigify's deform bones or a simple custom skeleton; bake animation (NLA bake) before export.

## Workflow A — Mechanical prop (script \`--type rigid\`)
1. Bones follow the hinge chain: root (base) → lower arm → upper arm → head. Bone heads sit exactly on the hinge pivots.
2. Each part gets a vertex group named like its bone with weight 1.0, joined into one mesh with an Armature modifier — or keep parts as separate objects and bone-parent them (Ctrl+P → Bone).
3. Lock rotation to the hinge axis (\`lock_rotation\`) and add **Limit Rotation** constraints (local space) to prevent impossible poses.
4. Run: \`blender -b -P scripts/rig_builder.py -- --type rigid --test-pose --render lamp_pose.png --out lamp_rig.blend\`.
5. For the user's model: replace the primitive parts with their objects, move bone heads to their pivots (measure in Edit Mode, snap cursor to selected vertices of the hinge).
   **Pivot-first technique:** set each part's object origin exactly on its hinge first (select the hinge edge loop → Shift+S Cursor to Selected → Object → Set Origin → Origin to 3D Cursor). Then bone heads can be placed from code with \`bone.head = part.matrix_world.translation\` (in armature space), and every part rotates around the true hinge. Most "wobbling" mechanical rigs come from bones a few millimetres off the pivot.
   **Axis check:** pick one local axis for every hinge (e.g. X), set bone roll so that axis is the hinge axis, and lock the other two rotations — animators then get a single curve per joint in the Graph Editor.

## Workflow B — Bendy chain (script \`--type chain\`)
1. Mesh needs ≥ 4 edge loops per bone along its length (the script subdivides automatically for the demo).
2. N connected bones along the mesh; a slight bend in the rest pose tells IK which way to fold.
3. IK constraint on the last bone: target = \`CTRL_ik\`, pole = \`CTRL_pole\`, chain count = N, stretch off. Pole angle often needs −90° or 90° — if the chain twists when the pole is set, adjust the pole angle in 90° steps.
4. Bind with automatic weights; verify with a test pose. The script prints the max vertex displacement — 0 means binding failed.
5. Alternatives: **Spline IK** (bones follow a curve — best for long ropes/cables), **Stretch To** chains for squash-stretch, or Damped Track for secondary motion.
   \`\`\`bash
   blender -b -P scripts/rig_builder.py -- --type chain --bones 8 --length 4 --test-pose --render tentacle.png --out tentacle_rig.blend
   \`\`\`

## Workflow C — Rigify humanoid (manual guidance)
1. Enable Rigify (Preferences → Add-ons; bundled with Blender, may need enabling).
2. Model: apply scale/rotation (Ctrl+A), character facing −Y, feet on Z=0, arms in A- or T-pose, symmetric along X.
3. Add → Armature → Human (Meta-Rig). In Edit Mode, scale and align every metarig bone to the body's joints; enable X-Axis Mirror. Knees and elbows slightly bent forward/backward to define bend direction.
4. Armature Data → Rigify → Generate Rig. Parent mesh to the generated \`rig\` with Automatic Weights (only DEF bones deform).
5. Test poses: arm raised 90°, squat, twist spine, open jaw if face rig.
6. Fix weights: Weight Paint mode with the rig in pose (select rig, then mesh, Ctrl+Tab into weight paint) — use Blur, Smooth Vertex Weights, Limit Total (4 for engines), Normalize All.

## Deformation troubleshooting
| Symptom | Likely cause | Fix |
|---|---|---|
| Automatic weights fail ("Bone Heat Weighting: failed") | Non-manifold mesh, overlapping/duplicate verts, tiny scale | Merge by distance, fix non-manifold, apply scale, or temporarily scale model up ×10 |
| Shoulder/elbow collapses (candy-wrapper) | Too few loops, twist on one bone | Add edge loops; use twist bones (Rigify has them) or Preserve Volume (dual quaternion) |
| Parts of mesh follow the wrong bone | Stray weights | Weight paint, use Clean (Weight → Clean) and Mirror weights |
| Mesh moves twice as far | Mesh parented AND has Armature modifier from two rigs | Keep one Armature modifier; clear extra parent |
| Chain twists with IK | Pole angle | Try −90/90/180 in steps |

## Example
Input: "Rig my desk lamp (base, lower arm, upper arm, shade as separate objects) like the Pixar lamp."
Plan: rigid rig, not automatic weights. Build the reference (\`blender -b -P scripts/rig_builder.py -- --type rigid --test-pose --out lamp_rig.blend\`), then: origins on the 3 hinges (pivot-first), bones root → lower → upper → head with heads on those origins, roll so X is every hinge axis, lock Y/Z rotation, Limit Rotation X: lower −60..60°, upper −80..45°, head −70..70°, then bone-parent each object (Ctrl+P → Bone). For the "hop", add a \`CTRL_root\` bone above \`root\` so the whole lamp can be moved without breaking the base contact. Verify with the test pose: shade can point down at the base without intersecting the upper arm.

## Output format
\`\`\`
Rig: LampRig (4 bones: root > lower > upper > head) | binding: rigid vertex groups
Limits: lower X −60..60°, upper −80..45°, head −70..70°
Verification: test pose displacement 0.76 m (deforms) | file: lamp_rig.blend
Next: assign your meshes to vertex groups 'lower', 'upper', 'head'; keyframe in Pose Mode
\`\`\`

## Quality checklist
- [ ] Applied transforms on mesh and armature before binding.
- [ ] Bone rolls consistent (Recalculate Roll → Global +Z for vertical chains).
- [ ] Control bones are non-deforming (\`use_deform = False\`), organized in bone collections (4.0+; layers were removed).
- [ ] Test poses at extremes before handing off.
- [ ] For engines: ≤ 4 weights per vertex, deform bones only, consistent naming.

## Pitfalls to avoid
- Using Blender 3.x bone layers/groups API — 4.0 replaced them with bone collections (\`armature.collections\`).
- Automatic weights on hard-surface parts.
- Scaling the armature object in Object Mode after binding (apply scale first).
- Rigging before the model is final — topology changes invalidate weights.
`,
    files: [
      {
        path: "scripts/rig_builder.py",
        content: `"""Rigging starter kit for Blender 4.2+ (also runs on 5.x).

Two rig types that cover the most common non-character needs:
  chain : a soft, bendy mesh (tail / tentacle / cable / plant stem) with an N-bone chain,
          automatic weights, an IK control with pole target, and a stretch-free setup.
  rigid : a mechanical prop (desk lamp) where each part follows exactly one bone
          (100% weight per vertex group - the correct way to rig hard-surface objects).

Headless:
  blender -b -P rig_builder.py -- --type chain --bones 8 --length 4 --out tentacle_rig.blend
  blender -b -P rig_builder.py -- --type rigid --out lamp_rig.blend --test-pose
  blender -b -P rig_builder.py -- --type chain --bones 6 --render pose_test.png
"""
import argparse
import math
import os
import sys

import bpy
from mathutils import Vector


def get_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--type", choices=["chain", "rigid"], default="chain")
    p.add_argument("--bones", type=int, default=8)
    p.add_argument("--length", type=float, default=4.0)
    p.add_argument("--radius", type=float, default=0.25)
    p.add_argument("--test-pose", action="store_true", help="move the controls to verify deformation")
    p.add_argument("--out", default="rig.blend")
    p.add_argument("--render", default="", help="optional PNG of the test pose")
    return p.parse_args(argv)


def mode(m):
    if bpy.context.object and bpy.context.object.mode != m:
        bpy.ops.object.mode_set(mode=m)


def activate(ob, *others):
    bpy.ops.object.select_all(action="DESELECT")
    for o in others:
        o.select_set(True)
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob


def new_armature(name):
    arm = bpy.data.armatures.new(name)
    arm.display_type = "OCTAHEDRAL"
    ob = bpy.data.objects.new(name, arm)
    bpy.context.scene.collection.objects.link(ob)
    ob.show_in_front = True
    return ob


def bone_collection(arm, name):
    """Blender 4.0+ bone collections (replaced bone layers/groups)."""
    return arm.collections.get(name) or arm.collections.new(name)


def build_chain(a):
    # Tapered cylinder along +Z with enough loops to bend smoothly (>= 4 loops per bone).
    loops = a.bones * 4
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=a.radius, depth=a.length, location=(0, 0, a.length / 2))
    mesh = bpy.context.active_object
    mesh.name = "Tentacle"
    mode("EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    # Cut horizontal loops: subdivide only the vertical edges.
    mode("OBJECT")
    for e in mesh.data.edges:
        v1, v2 = (mesh.data.vertices[i].co for i in e.vertices)
        e.select = abs(v1.z - v2.z) > 1e-6
    for f in mesh.data.polygons:
        f.select = False
    mode("EDIT")
    bpy.ops.mesh.subdivide(number_cuts=loops - 1)
    mode("OBJECT")
    for v in mesh.data.vertices:  # taper toward the tip
        t = v.co.z / a.length
        s = 1.0 - 0.75 * t
        v.co.x *= s
        v.co.y *= s
    bpy.ops.object.shade_smooth()

    rig = new_armature("TentacleRig")
    activate(rig)
    mode("EDIT")
    eb = rig.data.edit_bones
    seg = a.length / a.bones
    prev = None
    deform = bone_collection(rig.data, "Deform")
    ctrl = bone_collection(rig.data, "Controls")
    for i in range(a.bones):
        b = eb.new(f"DEF_tentacle.{i:02d}")
        b.head = (0, 0, i * seg)
        b.tail = (0, 0, (i + 1) * seg)
        b.roll = 0
        if prev:
            b.parent, b.use_connect = prev, True
        deform.assign(b)
        prev = b
    ik = eb.new("CTRL_ik")
    ik.head = (0, 0, a.length)
    ik.tail = (0, 0, a.length + seg)
    ik.use_deform = False
    ctrl.assign(ik)
    pole = eb.new("CTRL_pole")
    pole.head = (0, -a.length * 0.6, a.length * 0.5)
    pole.tail = (0, -a.length * 0.6, a.length * 0.5 + seg * 0.5)
    pole.use_deform = False
    ctrl.assign(pole)
    # Small bend in the rest pose tells the IK solver which way to bend.
    for i, b in enumerate(eb):
        if b.name.startswith("DEF_") and 0 < i < a.bones - 1:
            b.head.y -= 0.01 * a.length * math.sin(math.pi * i / a.bones)
    mode("POSE")
    last = rig.pose.bones[f"DEF_tentacle.{a.bones - 1:02d}"]
    c = last.constraints.new("IK")
    c.target, c.subtarget = rig, "CTRL_ik"
    c.pole_target, c.pole_subtarget = rig, "CTRL_pole"
    c.pole_angle = math.radians(-90)
    c.chain_count = a.bones
    c.use_stretch = False
    for name in ("CTRL_ik", "CTRL_pole"):
        rig.pose.bones[name].custom_shape = None
    mode("OBJECT")

    activate(rig, mesh)
    bpy.ops.object.parent_set(type="ARMATURE_AUTO")  # bone heat weighting
    n_groups = len([g for g in mesh.vertex_groups if g.name.startswith("DEF_")])
    print(f"[rig] chain: {a.bones} deform bones, {n_groups} weighted vertex groups, IK + pole")
    return rig, mesh, ("CTRL_ik", Vector((a.length * 0.4, -a.length * 0.55, 0.0)))


def part(name, prim, loc, dims, rot=(0, 0, 0)):
    getattr(bpy.ops.mesh, prim)(location=loc, rotation=rot)
    ob = bpy.context.active_object
    ob.name = name
    ob.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return ob


def build_rigid(a):
    base = part("Base", "primitive_cylinder_add", (0, 0, 0.05), (1.2, 1.2, 0.1))
    arm1 = part("ArmLower", "primitive_cube_add", (0, 0, 0.8), (0.12, 0.12, 1.5))
    joint = part("Joint", "primitive_uv_sphere_add", (0, 0, 1.55), (0.25, 0.25, 0.25))
    arm2 = part("ArmUpper", "primitive_cube_add", (0, 0.6, 1.55), (0.1, 1.2, 0.1))
    head = part("Head", "primitive_cone_add", (0, 1.3, 1.4), (0.5, 0.5, 0.5), rot=(math.radians(180), 0, 0))
    parts = {"Base": (base, "root"), "ArmLower": (arm1, "lower"), "Joint": (joint, "upper"),
             "ArmUpper": (arm2, "upper"), "Head": (head, "head")}

    rig = new_armature("LampRig")
    activate(rig)
    mode("EDIT")
    eb = rig.data.edit_bones
    root = eb.new("root"); root.head, root.tail = (0, 0, 0), (0, -0.6, 0)
    lower = eb.new("lower"); lower.head, lower.tail = (0, 0, 0.1), (0, 0, 1.55); lower.parent = root
    upper = eb.new("upper"); upper.head, upper.tail = (0, 0, 1.55), (0, 1.25, 1.55); upper.parent = lower; upper.use_connect = True
    hb = eb.new("head"); hb.head, hb.tail = (0, 1.25, 1.55), (0, 1.25, 1.2); hb.parent = upper; hb.use_connect = True
    mode("POSE")
    # Mechanical limits: lower arm and upper arm only hinge on local X.
    for name, lo, hi in (("lower", -60, 60), ("upper", -80, 45), ("head", -70, 70)):
        pb = rig.pose.bones[name]
        pb.rotation_mode = "XYZ"
        pb.lock_rotation = (False, True, True)
        lim = pb.constraints.new("LIMIT_ROTATION")
        lim.use_limit_x, lim.min_x, lim.max_x = True, math.radians(lo), math.radians(hi)
        lim.owner_space = "LOCAL"
    mode("OBJECT")

    # Join parts into one mesh, then give each original part 100% weight to one bone.
    activate(base, *[p[0] for p in parts.values()])
    for nm, (ob, bone) in parts.items():
        vg = ob.vertex_groups.new(name=bone)
        vg.add(list(range(len(ob.data.vertices))), 1.0, "REPLACE")
    bpy.ops.object.join()
    lamp = bpy.context.active_object
    lamp.name = "Lamp"
    mod = lamp.modifiers.new("Armature", "ARMATURE")
    mod.object = rig
    lamp.parent = rig
    print(f"[rig] rigid: {len(rig.data.bones)} bones, vertex groups {[g.name for g in lamp.vertex_groups]}")
    return rig, lamp, ("upper", math.radians(-35))


def test_pose(rig, kind, data):
    mode("OBJECT")
    activate(rig)
    mode("POSE")
    if kind == "chain":
        name, offset = data
        # Offset is in the bone's rest frame: for a bone pointing +Z, local Y = world Z, local X = world X.
        rig.pose.bones[name].location = offset
    else:
        name, angle = data
        rig.pose.bones[name].rotation_euler.x = angle
        rig.pose.bones["lower"].rotation_euler.x = math.radians(20)
    mode("OBJECT")
    bpy.context.view_layer.update()


def check_deformation(mesh):
    dg = bpy.context.evaluated_depsgraph_get()
    ev = mesh.evaluated_get(dg).to_mesh()
    moved = max((ev.vertices[i].co - v.co).length for i, v in enumerate(mesh.data.vertices))
    mesh.evaluated_get(dg).to_mesh_clear()
    print(f"[rig] max vertex displacement in test pose: {moved:.3f} m")
    return moved


def render(path):
    sc = bpy.context.scene
    cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam"))
    sc.collection.objects.link(cam)
    cam.location = (9, -7, 4)
    cam.rotation_euler = (Vector((0, 0, 1.6)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    sc.camera = cam
    sun = bpy.data.objects.new("Sun", bpy.data.lights.new("Sun", "SUN"))
    sun.data.energy = 3
    sun.rotation_euler = (math.radians(50), 0, math.radians(30))
    sc.collection.objects.link(sun)
    sc.render.engine = "CYCLES"
    sc.cycles.samples = 16
    sc.render.resolution_x, sc.render.resolution_y = 800, 800
    sc.render.filepath = os.path.abspath(path)
    bpy.ops.render.render(write_still=True)


def main():
    a = get_args()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    if a.type == "chain":
        rig, mesh, data = build_chain(a)
    else:
        rig, mesh, data = build_rigid(a)
    if a.test_pose or a.render:
        test_pose(rig, a.type, data)
        if check_deformation(mesh) < 1e-4:
            print("[rig] WARNING: mesh did not deform - check weights/armature modifier")
    if a.render:
        render(a.render)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(a.out))
    print(f"[rig] saved {os.path.abspath(a.out)}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
  {
    slug: "blender-lighting-setups",
    title: "Blender Lighting Presets & Look-Dev",
    category: "blender-3d",
    tagline: "Nine film-and-photo lighting rigs, auto-sized to your subject, with one look-dev render per preset.",
    description: "Adds professional lighting rigs to any Blender 4.2+ scene with Python: three-point, high-key, low-key, rim silhouette, softbox product, golden hour (physical sky), overcast, neon cyberpunk and Rembrandt portrait, using color temperatures in Kelvin and lights scaled to the subject size. Renders a comparison image per preset. Use when the user asks how to light a scene, wants a lighting setup, studio lighting, cinematic or moody lighting, look-dev renders, or says their render looks flat.",
    tools: ["Blender","Cycles","Python","Poly Haven HDRIs"],
    tags: ["blender","lighting","look dev","cinematography","cycles","rendering"],
    level: "beginner",
    compatibility: ["claude-code","agent-sdk","claude-ai"],
    outcomes: ["A named lighting rig parented to one control empty","Look-dev renders comparing all presets on the user's subject","Exposure and color-temperature guidance per mood","Diagnosis of flat or noisy lighting with concrete fixes"],
    examplePrompts: ["My Blender render looks flat, give me a cinematic lighting setup","Render my character with every lighting preset so I can choose","Set up golden hour lighting for this architectural scene"],
    publishedAt: "2026-10-20",
    body: `# Blender Lighting Presets & Look-Dev

You light scenes the way photographers and cinematographers do: intentional key/fill/rim relationships, controlled contrast, and color temperature that supports the mood. The bundled \`scripts/lighting_presets.py\` (tested headless on Blender 4.2+ and 5.x) adds nine presets sized to the subject and renders comparisons.

## When to use
- "My render looks flat/fake/boring."
- Choosing a mood: product, portrait, dramatic, outdoor, sci-fi.
- Look-dev: comparing lighting options on the same model.
- Teaching lighting concepts with concrete setups.

## Inputs to gather
1. What's the subject and what should the viewer feel? (Clean/commercial, dramatic, warm/nostalgic, cold/tech.)
2. Scene type: object on floor, character, interior, exterior.
3. Render engine (presets are calibrated for Cycles; EEVEE in 4.2+ also supports area lights and soft shadows) and view transform (AgX is the default in 4.x+).
4. Is there an existing camera? (Look-dev renders need one; the demo creates one.)

## Lighting principles to apply
- **Key-to-fill ratio sets contrast.** Roughly 2:1 = soft commercial, 4:1 = dramatic, 8:1+ = low-key/noir. The script's presets encode these via energy ratios.
- **Light size controls shadow softness** — relative to distance. Big and close = soft; small or far = hard. Products and portraits usually want large sources.
- **Rim/back light separates subject from background** — essential on dark backgrounds.
- **Color temperature:** tungsten ~3200 K (warm), daylight ~5600 K, overcast/shade ~6500–7500 K (cool). Mixing warm key + cool fill/rim creates depth. The script converts Kelvin to RGB.
- **Inverse-square falloff:** doubling the distance quarters the intensity; the script scales energy by subject radius² so presets look the same on a ring or a building.
- **Judge exposure on 18% grey**, not on a white floor. The demo floor is 18% grey for this reason.

## Presets (azimuth 0° = camera side)
| Preset | Use | Setup |
|---|---|---|
| three_point | default for objects/characters | key −40°/35° 5600 K, fill +50° low, rim behind |
| high_key | clean commercial, medical, tech | broad key + fill + top + lit background |
| low_key | drama, noir, luxury | single warm spot from the side, faint cool kicker |
| rim_silhouette | reveals, logos, dark product teasers | two rims from behind, black world |
| softbox_product | packshots | two big side softboxes, overhead, strip rim |
| golden_hour | exteriors, nostalgia | low warm sun (3200 K) + physical sky |
| overcast | soft natural, architecture | huge-angle cool sun + bright sky ambient |
| neon_cyberpunk | sci-fi, gaming | magenta + cyan side lights, haze spot |
| rembrandt_portrait | portraits | key 45° side/45° up (triangle on far cheek), weak bounce |

## Workflow
1. **Compare all presets** on the user's subject:
   \`\`\`bash
   blender -b scene.blend -P scripts/lighting_presets.py -- --preset all --render-dir lookdev/ --samples 32 --res 960x540
   \`\`\`
   The subject is everything visible except objects named Floor/Ground/Cyc/Backdrop; existing lights are removed unless \`--keep-existing\`.
2. **Pick and refine:** apply one and save: \`--preset three_point --save lit.blend\`. Rotate the \`LIGHT_RIG_<preset>\` empty to re-angle the whole rig relative to the camera; scale it to change distance.
3. **Tune by eye:** first adjust Film > Exposure or \`POWER_SCALE\` (global), then ratios (fill energy), then sizes (softness). Change one thing per render.
   **Measure, don't guess:** switch Color Management → View Transform to **False Color** (available with AgX in 4.x+) for one draft render — it maps scene luminance to colour bands, so clipped highlights and crushed shadows show as solid patches. Target: key side of the subject in the mid bands, fill side 1–2 bands darker (≈ 2:1–4:1), only small speculars in the top band. Then switch back to AgX. A greyscale check (Look/saturation 0, or desaturate the PNG) answers the other question: does the subject still read from the background without colour?
4. **HDRIs:** for realistic reflections on glossy subjects, combine a preset with an HDRI at low strength (0.2–0.5) — download from Poly Haven (CC0) and connect an Environment Texture to the World Background.
5. **Noise:** if lighting is noisy in Cycles, prefer fewer, larger lights; enable denoising (the script does); for interiors, add light portals or increase max bounces only where needed.
6. **Flat-render diagnosis:** look for: everything lit from the camera direction (move the key 30–60° off-axis), equal-strength lights (create a ratio), no rim on dark backgrounds, pure white world light flattening shadows (lower world strength), Standard view transform clipping highlights (use AgX).

## Example
Input: "My ceramic mug render looks flat — one sun and a white world." 
Diagnosis: world at strength 1.0 white = giant fill from every direction (ratio ≈ 1:1), sun from camera side = no modelling shadows. Plan:
\`\`\`bash
blender -b mug.blend -P scripts/lighting_presets.py -- --preset all --render-dir lookdev/ --samples 32 --res 960x540
blender -b mug.blend -P scripts/lighting_presets.py -- --preset softbox_product --save mug_lit.blend
\`\`\`
Pick from the 9 renders with the user (likely \`softbox_product\` for a packshot or \`low_key\` for a moody hero), then check in False Color that the glaze highlight is the only top-band area, and add a Poly Haven studio HDRI at 0.3 if the glaze looks dead without reflections.

## Output format
\`\`\`
Subject radius 0.42 m at (0, 0, 0.4)
Look-dev: lookdev/three_point.png, low_key.png, ... (9 renders)
Recommendation: softbox_product — even, soft highlights suit the matte ceramic; add HDRI at 0.3 for rim reflections
Applied: LIGHT_RIG_softbox_product saved in lit.blend
\`\`\`

## Quality checklist
- [ ] Clear key direction (shadows tell you where light comes from).
- [ ] Intentional contrast ratio for the mood.
- [ ] Subject separated from background (rim or background light).
- [ ] No clipped highlights on important surfaces; check the brightest areas.
- [ ] Consistent color temperature story (warm key/cool fill or neutral).
- [ ] Lights invisible to camera unless intended (\`visible_camera\`).

## Pitfalls to avoid
- Adding more lights to fix flatness — usually remove or reduce the fill instead.
- Point lights with tiny radius for everything (harsh, noisy).
- Using Emission planes as main lights in Cycles (noisier than area lights of the same size).
- Lighting with the world color at full strength and then wondering why shadows are grey.
- The physical sky type was renamed between versions (NISHITA in 4.x; Single/Multiple Scattering in 5.x) — the script picks what exists.
`,
    files: [
      {
        path: "scripts/lighting_presets.py",
        content: `"""Lighting preset rigs for Blender 4.2+ (also runs on 5.x).

Adds a named, physically-plausible lighting rig sized to the scene's subject, parented
to one empty (LIGHT_RIG_<preset>) so it can be rotated/scaled as a unit.

Headless:
  blender -b scene.blend -P lighting_presets.py -- --preset three_point --save lit.blend
  blender -b scene.blend -P lighting_presets.py -- --preset all --render-dir lookdev/   # one PNG per preset
  blender -b -P lighting_presets.py -- --demo --preset golden_hour --render-dir out/

Presets: three_point, high_key, low_key, rim_silhouette, softbox_product, golden_hour,
         overcast, neon_cyberpunk, rembrandt_portrait
"""
import argparse
import math
import os
import sys

import bpy
from mathutils import Vector


def get_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--preset", default="three_point")
    p.add_argument("--demo", action="store_true")
    p.add_argument("--keep-existing", action="store_true", help="keep lights already in the scene")
    p.add_argument("--save", default="")
    p.add_argument("--render-dir", default="")
    p.add_argument("--samples", type=int, default=64)
    p.add_argument("--res", default="1280x720")
    return p.parse_args(argv)


def kelvin_to_rgb(k):
    """Approximate blackbody colour (Tanner Helland fit) as linear-ish RGB for light colour."""
    t = k / 100.0
    r = 255 if t <= 66 else 329.698727446 * ((t - 60) ** -0.1332047592)
    g = 99.4708025861 * math.log(t) - 161.1195681661 if t <= 66 else 288.1221695283 * ((t - 60) ** -0.0755148492)
    b = 255 if t >= 66 else (0 if t <= 19 else 138.5177312231 * math.log(t - 10) - 305.0447927307)
    srgb = [min(max(c, 0), 255) / 255 for c in (r, g, b)]
    return tuple(((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92 for c in srgb)


def subject_bounds():
    objs = [o for o in bpy.context.scene.objects if o.type == "MESH" and o.visible_get()
            and not o.name.lower().startswith(("floor", "ground", "cyc", "backdrop"))]
    if not objs:
        return Vector((0, 0, 1)), 1.0
    lo, hi = Vector((1e18,) * 3), Vector((-1e18,) * 3)
    for o in objs:
        for c in o.bound_box:
            w = o.matrix_world @ Vector(c)
            lo, hi = Vector(map(min, lo, w)), Vector(map(max, hi, w))
    return (lo + hi) / 2, max((hi - lo).length / 2, 0.05)


# Global calibration: preset powers were tuned so a mid-grey subject exposes correctly with
# the default AgX view transform at exposure 0. Change this (or Film > Exposure) to taste.
POWER_SCALE = 0.12


class Rig:
    def __init__(self, name, center, radius):
        self.center, self.r = center, radius
        self.root = bpy.data.objects.new(f"LIGHT_RIG_{name}", None)
        self.root.location = center
        bpy.context.scene.collection.objects.link(self.root)

    def light(self, name, kind, az, el, dist, power, size=1.0, kelvin=5600, color=None, spot_deg=45, visible=False):
        """az: degrees around subject (0 = camera side, -Y), el: degrees above horizon,
        dist & size in subject radii, power in watts for a 1 m subject (scaled by radius^2)."""
        d = bpy.data.lights.new(name, kind)
        d.energy = power * POWER_SCALE * (self.r ** 2) if kind != "SUN" else power
        d.color = color or kelvin_to_rgb(kelvin)
        if kind == "AREA":
            d.shape, d.size = "RECTANGLE", size * self.r
            d.size_y = size * self.r * 1.4
        elif kind == "SPOT":
            d.spot_size, d.spot_blend = math.radians(spot_deg), 0.4
            d.shadow_soft_size = size * self.r * 0.2
        elif kind == "POINT":
            d.shadow_soft_size = size * self.r * 0.2
        elif kind == "SUN":
            d.angle = math.radians(size)
        ob = bpy.data.objects.new(name, d)
        bpy.context.scene.collection.objects.link(ob)
        a, e = math.radians(az), math.radians(el)
        offset = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * dist * self.r
        ob.location = self.center + offset
        ob.rotation_euler = (-offset).to_track_quat("-Z", "Y").to_euler()
        ob.visible_camera = visible
        mw = ob.matrix_world.copy()
        ob.parent = self.root
        ob.matrix_parent_inverse = self.root.matrix_world.inverted()
        ob.matrix_world = mw
        return ob


def world(color=(0.05, 0.05, 0.05), strength=1.0, sky=None):
    w = bpy.context.scene.world or bpy.data.worlds.new("World")
    bpy.context.scene.world = w
    if bpy.app.version < (5, 0, 0):  # node trees are always on (and use_nodes deprecated) in 5.x
        w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes.get("Background") or nt.nodes.new("ShaderNodeBackground")
    for n in [n for n in nt.nodes if n.bl_idname == "ShaderNodeTexSky"]:
        nt.nodes.remove(n)
    bg.inputs["Color"].default_value = (*color, 1)
    bg.inputs["Strength"].default_value = strength
    if sky:
        s = nt.nodes.new("ShaderNodeTexSky")
        types = {i.identifier for i in s.bl_rna.properties["sky_type"].enum_items}
        # Blender 4.x: NISHITA; Blender 5.x renamed the physical model to MULTIPLE_SCATTERING.
        for t in ("NISHITA", "MULTIPLE_SCATTERING", "SINGLE_SCATTERING", "HOSEK_WILKIE"):
            if t in types:
                s.sky_type = t
                break
        if hasattr(s, "sun_elevation"):
            s.sun_elevation = math.radians(sky["elevation"])
            s.sun_rotation = math.radians(sky["rotation"])
        nt.links.new(s.outputs["Color"], bg.inputs["Color"])
        bg.inputs["Strength"].default_value = sky.get("strength", 0.3)


def preset_three_point(r):
    r.light("Key", "AREA", -40, 35, 4, 500, size=1.5, kelvin=5600)
    r.light("Fill", "AREA", 50, 15, 5, 120, size=3, kelvin=6000)
    r.light("Rim", "AREA", 160, 45, 4, 400, size=1, kelvin=5000)
    world((0.02, 0.02, 0.025), 1.0)


def preset_high_key(r):
    r.light("Key", "AREA", -25, 30, 4, 450, size=4, kelvin=5600)
    r.light("Fill", "AREA", 35, 10, 4, 300, size=4, kelvin=5600)
    r.light("Top", "AREA", 0, 85, 4, 250, size=5, kelvin=5800)
    r.light("Background", "AREA", 180, 5, 6, 400, size=8, kelvin=5600)
    world((0.9, 0.9, 0.9), 0.6)


def preset_low_key(r):
    r.light("Key", "SPOT", -70, 30, 4, 900, size=1, kelvin=3800, spot_deg=35)
    r.light("Kicker", "AREA", 140, 20, 4, 120, size=0.6, kelvin=6500)
    world((0.002, 0.002, 0.003), 1.0)


def preset_rim_silhouette(r):
    r.light("RimLeft", "AREA", 135, 20, 3.5, 600, size=0.8, kelvin=6500)
    r.light("RimRight", "AREA", -135, 20, 3.5, 600, size=0.8, kelvin=6500)
    world((0.0, 0.0, 0.0), 1.0)


def preset_softbox_product(r):
    r.light("SoftboxLeft", "AREA", -60, 25, 3.5, 400, size=3, kelvin=5600)
    r.light("SoftboxRight", "AREA", 60, 25, 3.5, 400, size=3, kelvin=5600)
    r.light("Overhead", "AREA", 0, 88, 3, 300, size=4, kelvin=5600)
    r.light("StripRim", "AREA", 180, 30, 3.5, 250, size=0.5, kelvin=5600)
    world((0.8, 0.8, 0.8), 0.3)


def preset_golden_hour(r):
    r.light("Sun", "SUN", -110, 8, 1, 4.0, size=1.5, kelvin=3200)
    world(sky={"elevation": 6, "rotation": -110, "strength": 0.25})


def preset_overcast(r):
    r.light("Sky", "SUN", 0, 70, 1, 0.8, size=30, kelvin=6800)
    world((0.55, 0.6, 0.68), 1.2)


def preset_neon_cyberpunk(r):
    r.light("NeonMagenta", "AREA", -80, 10, 3, 1600, size=0.6, color=(1.0, 0.05, 0.6))
    r.light("NeonCyan", "AREA", 90, 15, 3, 1600, size=0.6, color=(0.0, 0.8, 1.0))
    r.light("TopHaze", "SPOT", 10, 80, 5, 120, size=1, kelvin=7500, spot_deg=50)
    world((0.01, 0.005, 0.02), 1.0)


def preset_rembrandt_portrait(r):
    # Key ~45 deg to the side and ~45 deg above: produces the triangle of light on the far cheek.
    r.light("Key", "AREA", -45, 45, 3.5, 450, size=1.2, kelvin=4800)
    r.light("Bounce", "AREA", 60, 0, 4, 60, size=3, kelvin=5000)
    world((0.01, 0.01, 0.01), 1.0)


PRESETS = {k[len("preset_"):]: v for k, v in globals().items() if k.startswith("preset_")}


def demo():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.mesh.primitive_monkey_add(size=1.2, location=(0, 0, 0.75))
    ob = bpy.context.active_object
    ob.modifiers.new("Subdiv", "SUBSURF").levels = 2
    bpy.ops.object.shade_smooth()
    bpy.ops.mesh.primitive_plane_add(size=30)
    floor = bpy.context.active_object
    floor.name = "Floor"
    grey = bpy.data.materials.new("Grey18")  # 18% grey: the reference albedo for judging exposure
    if bpy.app.version < (5, 0, 0):  # node trees are always on (and use_nodes deprecated) in 5.x
        grey.use_nodes = True
    grey.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.18, 0.18, 0.18, 1)
    floor.data.materials.append(grey)
    cam = bpy.data.objects.new("Camera", bpy.data.cameras.new("Camera"))
    bpy.context.scene.collection.objects.link(cam)
    cam.location = (0, -5.5, 1.4)
    cam.rotation_euler = (Vector((0, 0, 0.8)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = cam


def clear_rig(keep_existing):
    doomed = set()
    for o in bpy.context.scene.objects:
        if o.name.startswith("LIGHT_RIG_"):
            doomed.add(o)
            doomed.update(o.children_recursive)
        elif o.type == "LIGHT" and not keep_existing:
            doomed.add(o)
    for o in doomed:
        bpy.data.objects.remove(o, do_unlink=True)


def main():
    a = get_args()
    if a.demo:
        demo()
    names = list(PRESETS) if a.preset == "all" else [a.preset]
    for n in names:
        if n not in PRESETS:
            sys.exit(f"Unknown preset '{n}'. Options: {', '.join(PRESETS)}, all")
    center, radius = subject_bounds()
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = a.samples
    sc.cycles.use_denoising = True
    w, h = (int(v) for v in a.res.lower().split("x"))
    sc.render.resolution_x, sc.render.resolution_y = w, h
    for n in names:
        clear_rig(a.keep_existing)
        PRESETS[n](Rig(n, center, radius))
        print(f"[light] preset {n}: subject radius {radius:.2f} m at {tuple(round(c, 2) for c in center)}")
        if a.render_dir:
            if sc.camera is None:
                sys.exit("No active camera to render from.")
            os.makedirs(a.render_dir, exist_ok=True)
            sc.render.filepath = os.path.abspath(os.path.join(a.render_dir, f"{n}.png"))
            bpy.ops.render.render(write_still=True)
            print(f"[light] rendered {sc.render.filepath}")
    if a.save:
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(a.save))
        print(f"[light] saved {a.save}")


if __name__ == "__main__":
    main()
`,
      },
    ],
  },
];

export default skills;
