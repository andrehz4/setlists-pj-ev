// Renderiza os blocos de foto do reel quadro a quadro (Chrome + puppeteer-core) e grava seg/bloco-<n>.mp4 (30 fps, mudo).
// Uso: PPTR=<pasta do puppeteer-core> node render-fotos.mjs
import fs from "node:fs";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { CENAS, FLASH } from "./cenas.mjs";
import { pagina } from "./fotos-html.mjs";
const AQUI = new URL(".", import.meta.url).pathname;
const puppeteer = createRequire(`${process.env.PPTR}/`)("puppeteer-core");
const ff = (a) => execFileSync("ffmpeg", ["-nostdin", "-v", "error", "-y", ...a], { stdio: "inherit" });
const FPS = 30, vert = "crop='min(iw,ih*9/16)':ih,scale=1080:1920:flags=lanczos";
// Blocos de fotos seguidas (entre eles entram as cenas de clipe).
const blocos = []; let atual = null;
CENAS.forEach((c, i) => { if (c.tipo === "foto") { if (!atual) blocos.push(atual = []); atual.push({ ...c, i }); } else atual = null; });
// Grão: ruído fixo, deslocado a cada quadro.
if (!fs.existsSync(`${AQUI}camadas/grao.png`)) ff(["-f", "lavfi", "-i", "nullsrc=s=1480x2320,geq=random(1)*255:128:128", "-frames:v", "1", "-pix_fmt", "gray", `${AQUI}camadas/grao.png`]);
const nav = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", args: ["--allow-file-access-from-files", "--hide-scrollbars"] });
const pg = await nav.newPage(); await pg.setViewport({ width: 1080, height: 1920 });
let nf = 0;
for (const [b, bloco] of blocos.entries()) {
  const ini = bloco[0].de, fim = bloco.at(-1).ate;
  const flashes = bloco.slice(1).map((c) => {
    const dir = `${AQUI}flash/${c.i}`; fs.mkdirSync(dir, { recursive: true });
    ff(["-ss", "0.3", "-i", `${AQUI}clips/${FLASH[nf++ % FLASH.length]}.mp4`, "-vf", `${vert},fps=30`, "-frames:v", "9", "-q:v", "3", `${dir}/%02d.jpg`]);
    return { t: c.de, dir: `flash/${c.i}`, n: 9 };
  });
  fs.writeFileSync(`${AQUI}fotos.html`, pagina({ cenas: bloco, ini, fim, flashes, up: "../design/uploads/", fon: "file:///Users/andrehz/Documents/Githubhz/setlists-pj-ev/media/fonts/" }));
  await pg.goto(`file://${AQUI}fotos.html`, { waitUntil: "networkidle0" }); await pg.evaluate(() => document.fonts.ready);
  const dir = `${AQUI}quadros/${b}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const n = Math.round((fim - ini) * FPS);
  for (let q = 0; q < n; q++) {
    await pg.evaluate((t) => window.render(t), ini + q / FPS);
    await pg.evaluate(() => new Promise((r) => { const im = document.getElementById("flash"); im.complete ? r() : im.onload = r; }));
    await pg.screenshot({ path: `${dir}/${String(q).padStart(4, "0")}.jpg`, type: "jpeg", quality: 92 });
  }
  ff(["-framerate", String(FPS), "-i", `${dir}/%04d.jpg`, "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-pix_fmt", "yuv420p", `${AQUI}seg/bloco-${b}.mp4`]);
  console.log("bloco", b, bloco.map((c) => c.i).join(","), n, "quadros");
}
await nav.close();
