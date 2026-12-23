// Tela final (cta.png 1080x1920) do story-convite: capa desfocada, 3 slides do carrossel, chamada pro feed e @smufdpj.
// Uso: PPTR=<pasta do puppeteer-core> node cta.mjs <pasta> [<pasta>...]
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { ROTEIROS } from "./roteiros.mjs";
import { RAIZ, dirCarrossel, dirStory } from "./caminhos.mjs";

const puppeteer = createRequire(`${process.env.PPTR}/`)("puppeteer-core");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

export function htmlCta(pasta, r) {
  const c = dirCarrossel(pasta), f = `file://${RAIZ}/media/fonts`;
  const titulo = r.titulo || `A vida do ${r.nome}<br>em <span class="c">20 momentos</span>`;
  const [a, b, d] = r.thumbs.map((n) => `file://${c}/saida/${n}.jpg`);
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Anton;src:url(${f}/Anton-Regular.ttf)}
@font-face{font-family:Inter;font-weight:800;src:url(${f}/Inter-ExtraBold.ttf)}
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:${r.fundo}}
.t{position:relative;width:1080px;height:1920px;font-family:Inter;font-weight:800;color:#fff}
.bg{position:absolute;inset:0;background:url(file://${c}/design/uploads/capa.jpg) 50% 20%/cover;filter:brightness(.35) saturate(.8)}
.gr{position:absolute;inset:0;background:linear-gradient(${r.fundo}4D 0%,${r.fundo}EB 55%)}
.chip{position:absolute;top:270px;left:72px;background:${r.cor};color:${r.fundo};font-size:36px;letter-spacing:.08em;padding:12px 22px}
.a{font-family:Anton;text-transform:uppercase;line-height:1.0}.c{color:${r.cor}}
.th{position:absolute;width:300px;height:375px;border:8px solid #fff;box-shadow:0 18px 40px rgba(0,0,0,.6);object-fit:cover}
</style></head><body><div class="t"><div class="bg"></div><div class="gr"></div>
<div class="chip">${r.chip || "NO FEED AGORA"}</div>
<img class="th" src="${a}" style="top:400px;left:90px;transform:rotate(-6deg)">
<img class="th" src="${b}" style="top:380px;left:390px;transform:rotate(2deg);z-index:2">
<img class="th" src="${d}" style="top:410px;left:690px;transform:rotate(7deg)">
<div class="a" style="position:absolute;left:72px;right:72px;top:880px;font-size:118px">${titulo}</div>
<div style="position:absolute;left:72px;top:1260px;font-size:54px">${r.chamada || "Arrasta até o fim no post de hoje"}</div>
<div class="a c" style="position:absolute;left:72px;top:1370px;font-size:96px">@smufdpj</div>
<div style="position:absolute;left:72px;top:1500px;font-size:40px;color:#EAF2F8">${r.linha}</div>
</div></body></html>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const pastas = process.argv.slice(2);
  const nav = await puppeteer.launch({ executablePath: CHROME, args: ["--allow-file-access-from-files"] });
  const pg = await nav.newPage();
  await pg.setViewport({ width: 1080, height: 1920 });
  for (const p of pastas) {
    const r = ROTEIROS[p]; if (!r) throw new Error(`sem roteiro: ${p}`);
    const dir = dirStory(p); mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/cta.html`, htmlCta(p, r));
    await pg.goto(`file://${dir}/cta.html`, { waitUntil: "networkidle0" });
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: `${dir}/cta.png` });
    console.log(`${p}: cta.png`);
  }
  await nav.close();
}
