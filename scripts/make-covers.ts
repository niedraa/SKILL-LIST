/**
 * Card covers + hover preview videos, built only from each skill's verified proof (real output image,
 * real terminal run, real measured stats). Nothing is invented: the scene is a frame around the proof.
 *
 *   npx tsx scripts/make-covers.ts [slug…] [--force] [--jobs 4]
 *
 * Writes public/covers/<slug>.webp (800×500) and public/covers/<slug>.mp4 (5 s loop, 800×500, muted).
 * Needs Chromium (Playwright) and ffmpeg, so it runs on a dev machine and the results are committed.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { chromium, type Browser } from "playwright";
import { officialSkills } from "../src/content/skills";
import { categoryBySlug } from "../src/content/categories";
import type { ProofDoc as Proof } from "../src/lib/proof-types";

const ROOT = process.cwd();
const OUT = join(ROOT, "public", "covers");
const W = 1280;
const H = 800;
const FPS = 24;
const SECONDS = 5;

type Item = Proof["items"][number];

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const dataUrl = (file: string) => {
  const ext = file.split(".").pop()!.toLowerCase();
  const mime = ext === "svg" ? "image/svg+xml" : ext === "png" ? "image/png" : ext === "jpg" || ext === "jpeg" ? "image/jpeg" : "image/webp";
  return `data:${mime};base64,${readFileSync(file).toString("base64")}`;
};

function pickImage(items: Item[]) {
  const imgs = items.filter((i): i is Extract<Item, { kind: "image" }> => i.kind === "image");
  return imgs.find((i) => i.role === "output") ?? imgs[0];
}
function pickTerminal(items: Item[]) {
  return items.find((i): i is Extract<Item, { kind: "terminal" }> => i.kind === "terminal");
}
function pickDoc(items: Item[]) {
  const files = items.filter((i): i is Extract<Item, { kind: "file" }> => i.kind === "file");
  return files.find((i) => i.role === "output") ?? files[files.length - 1];
}

function scene(slug: string, proof: Proof) {
  const skill = officialSkills.find((s) => s.slug === slug)!;
  const cat = categoryBySlug[skill.category];
  const hue = cat.colors[0];
  const img = pickImage(proof.items);
  const term = pickTerminal(proof.items);
  const doc = img ? null : pickDoc(proof.items);
  const stats = proof.stats.slice(0, 2);

  // Main window: the real output image, or the real output document as text.
  const winW = 1000;
  let body: string;
  let title: string;
  let innerH: number;
  if (img) {
    const ratio = img.height / img.width;
    const shownW = winW;
    innerH = Math.min(520, Math.round(shownW * ratio));
    title = img.title;
    body = `<div class="shot" style="height:${innerH}px"><img id="shot" src="${dataUrl(join(ROOT, "public", img.src))}" style="width:${shownW}px" /></div>`;
  } else {
    innerH = 470;
    title = doc?.filename ?? doc?.title ?? skill.title;
    const text = (doc?.content ?? proof.summary).split("\n").slice(0, 60).join("\n");
    body = `<div class="shot doc" style="max-height:${innerH}px"><pre id="shot">${esc(text)}</pre></div>`;
  }
  const termLines = term ? term.output.split("\n").filter((l) => l.trim()).slice(0, 5) : [];

  const chips = stats
    .map((s, i) => `<div class="chip c${i}"><span>${esc(s.label)}</span><b>${esc(s.value)}</b></div>`)
    .join("");

  return /* html */ `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0}
  html,body{width:${W}px;height:${H}px;overflow:hidden}
  body{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Segoe UI",Roboto,"Helvetica Neue",sans-serif;
    background:color-mix(in oklab, ${hue} 13%, #f7f7f8);position:relative;-webkit-font-smoothing:antialiased}
  .dots{position:absolute;inset:0;background-image:radial-gradient(color-mix(in oklab, ${hue} 28%, transparent) 1.2px, transparent 1.4px);background-size:26px 26px;opacity:.55}
  .win{position:absolute;left:${(W - winW) / 2}px;top:${img ? Math.max(110, (H - innerH - 44) / 2 + 10) : 120}px;width:${winW}px;background:#fff;border-radius:22px;
    box-shadow:0 1px 2px rgba(15,15,20,.06),0 30px 70px -24px rgba(15,15,20,.35);overflow:hidden;border:1px solid rgba(15,15,20,.06)}
  .bar{height:44px;display:flex;align-items:center;gap:8px;padding:0 18px;border-bottom:1px solid #eee;font-size:15px;color:#6e6e73}
  .bar i{width:12px;height:12px;border-radius:50%;background:#e5e5e8;display:block}
  .bar span{margin-left:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .shot{overflow:hidden;position:relative;background:#fff}
  .shot img{display:block;transform-origin:0 0;will-change:transform}
  .doc{padding:26px 34px}
  .doc pre{font:17px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;color:#2c2c2e;white-space:pre-wrap;word-break:break-word}
  .chip{position:absolute;background:#fff;border-radius:18px;padding:14px 20px;box-shadow:0 18px 40px -18px rgba(15,15,20,.45);
    border:1px solid rgba(15,15,20,.06);display:flex;flex-direction:column;gap:4px;max-width:360px}
  .chip span{font-size:17px;color:#6e6e73;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .chip b{font-size:36px;letter-spacing:-.035em;color:#0b0b0c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .c0{right:48px;bottom:48px}.c1{right:48px;top:120px}
  .term{position:absolute;left:48px;bottom:48px;width:540px;background:#111113;color:#e9e9ec;border-radius:18px;padding:18px 22px;
    box-shadow:0 24px 50px -20px rgba(0,0,0,.6);font:16px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace}
  .term div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .term .cmd{color:#8be9a8}
</style></head><body>
  <div class="dots"></div>
  <div class="win" id="win"><div class="bar"><i></i><i></i><i></i><span>${esc(title)}</span></div>${body}</div>
  ${term ? `<div class="term" id="term">${termLines.map((l, i) => `<div class="${l.startsWith("$") || i === 0 ? "cmd" : ""}" data-i="${i}">${esc(l)}</div>`).join("")}</div>` : ""}
  ${chips}
<script>
  const win = document.getElementById("win");
  win.style.top = Math.max(70, Math.round((${H} - win.offsetHeight) / 2)) + "px";
  const shot = document.getElementById("shot");
  const box = shot.parentElement;
  const lines = [...document.querySelectorAll("#term div")];
  const chips = [...document.querySelectorAll(".chip")];
  const ease = (x) => x < 0.5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3) / 2;
  // t in [0,1): starts and ends on the cover frame so the loop is seamless.
  window.setT = (t) => {
    const wave = Math.sin(Math.PI * t);               // 0 → 1 → 0
    const travel = ease(t < 0.5 ? t * 2 : 2 - t * 2);  // 0 → 1 → 0, eased
    const overflowY = Math.max(0, shot.scrollHeight - box.clientHeight);
    const zoom = 1 + 0.22 * travel;
    const maxX = shot.clientWidth * (zoom - 1);
    shot.style.transform = shot.tagName === "IMG"
      ? "translate(" + (-maxX * travel * 0.85) + "px," + (-(overflowY + box.clientHeight * (zoom - 1) * 0.5) * travel) + "px) scale(" + zoom + ")"
      : "translateY(" + (-overflowY * travel) + "px)";
    lines.forEach((el, i) => { const show = t < 0.08 || t > 0.92 || (t - 0.1) * 14 > i; el.style.opacity = show ? 1 : 0; });
    chips.forEach((el, i) => {
      const k = Math.min(1, Math.max(0, wave * 3 - i * 0.6));
      el.style.transform = "translateY(" + (-10 * k) + "px) scale(" + (1 + 0.04 * k) + ")";
    });
  };
  window.setT(0);
</script></body></html>`;
}

function ffmpeg(args: string[], input?: Buffer[]): Promise<void> {
  return new Promise((res, rej) => {
    const p = spawn("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: ["pipe", "inherit", "inherit"] });
    p.on("error", rej);
    p.on("close", (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exited ${c}`))));
    if (input) {
      (async () => {
        for (const b of input) if (!p.stdin.write(b)) await new Promise((r) => p.stdin.once("drain", r));
        p.stdin.end();
      })();
    } else p.stdin.end();
  });
}

async function render(browser: Browser, slug: string) {
  const proof = JSON.parse(readFileSync(join(ROOT, "public", "proof", slug, "proof.json"), "utf8")) as Proof;
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.setContent(scene(slug, proof), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const frames: Buffer[] = [];
  const total = FPS * SECONDS;
  for (let f = 0; f < total; f++) {
    await page.evaluate((t) => (window as unknown as { setT: (t: number) => void }).setT(t), f / total);
    frames.push(await page.screenshot({ type: "jpeg", quality: 90 }));
  }
  await page.close();
  await ffmpeg(["-f", "image2pipe", "-framerate", String(FPS), "-i", "-", "-frames:v", "1", "-vf", "scale=800:500:flags=lanczos", "-c:v", "libwebp", "-quality", "80", join(OUT, `${slug}.webp`)], [frames[0]]);
  await ffmpeg(
    ["-f", "image2pipe", "-framerate", String(FPS), "-i", "-", "-vf", "scale=800:500:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", "30", "-profile:v", "main", "-movflags", "+faststart", "-an", join(OUT, `${slug}.mp4`)],
    frames,
  );
}

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const jobs = Number(args[args.indexOf("--jobs") + 1]) || 4;
  const only = args.filter((a) => !a.startsWith("--") && !/^\d+$/.test(a));
  mkdirSync(OUT, { recursive: true });
  const slugs = readdirSync(join(ROOT, "public", "proof")).filter((s) => existsSync(join(ROOT, "public", "proof", s, "proof.json")) && (!only.length || only.includes(s)));
  const todo = slugs.filter((s) => {
    if (force || only.length) return true;
    const out = join(OUT, `${s}.mp4`);
    return !existsSync(out) || statSync(out).mtimeMs < statSync(join(ROOT, "public", "proof", s, "proof.json")).mtimeMs;
  });
  console.log(`covers: ${todo.length}/${slugs.length} to render`);
  const browser = await chromium.launch();
  let i = 0;
  await Promise.all(
    Array.from({ length: jobs }, async () => {
      while (i < todo.length) {
        const slug = todo[i++];
        try {
          await render(browser, slug);
          process.stdout.write(".");
        } catch (e) {
          console.error(`\n✗ ${slug}: ${(e as Error).message}`);
          process.exitCode = 1;
        }
      }
    }),
  );
  await browser.close();
  console.log("\ndone");
}

void main();
