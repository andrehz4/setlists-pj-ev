// Renderiza o vídeo do story quadro a quadro no Chrome (puppeteer-core) e grava story/video.mp4 (30 fps, mudo).
// Uso: PPTR=<pasta do puppeteer-core> node render.mjs <pasta> [<pasta>...]   (depois: bash monta.sh <pasta>)
import fs from "node:fs";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { ROTEIROS } from "./roteiros.mjs";
import { dirCarrossel, dirStory } from "./caminhos.mjs";
import { pagina, linhaDoTempo } from "./pagina.mjs";

const puppeteer = createRequire(`${process.env.PPTR}/`)("puppeteer-core");
const FPS = 30;
const nav = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", args: ["--allow-file-access-from-files", "--hide-scrollbars"] });
const pg = await nav.newPage();
await pg.setViewport({ width: 1080, height: 1920 });
for (const p of process.argv.slice(2)) {
  const r = ROTEIROS[p]; if (!r) throw new Error(`sem roteiro: ${p}`);
  const dir = dirStory(p);
  const { total, cenas } = linhaDoTempo(JSON.parse(fs.readFileSync(`${dir}/cenas.json`, "utf8")));
  const imgs = cenas.map((c) => (c.slide === "cta" ? { ...c, cta: true, img: `file://${dir}/cta.png` } : { ...c, img: `file://${dirCarrossel(p)}/saida/${c.slide}.jpg` }));
  fs.writeFileSync(`${dir}/story.html`, pagina({ cenas: imgs, total, fundo: r.fundo }));
  await pg.goto(`file://${dir}/story.html`, { waitUntil: "networkidle0" });
  const q = `${dir}/quadros`; fs.rmSync(q, { recursive: true, force: true }); fs.mkdirSync(q);
  const n = Math.round(total * FPS);
  for (let k = 0; k < n; k++) {
    await pg.evaluate((t) => window.render(t), k / FPS);
    await pg.screenshot({ path: `${q}/${String(k).padStart(4, "0")}.jpg`, type: "jpeg", quality: 92 });
  }
  execFileSync("ffmpeg", ["-nostdin", "-v", "error", "-y", "-framerate", String(FPS), "-i", `${q}/%04d.jpg`, "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", `${dir}/video.mp4`]);
  fs.rmSync(q, { recursive: true, force: true });
  console.log(`${p}: video.mp4 (${n} quadros, ${total}s)`);
}
await nav.close();
