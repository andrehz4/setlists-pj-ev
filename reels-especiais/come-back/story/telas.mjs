// Telas e legendas do story-convite da Patricia (paleta rosa do carrossel). Uso: node telas.mjs
// Gera t-<cena>.png (1080x1920) e leg/<n>.png + leg/tempos.json pelo Chrome headless.
import { writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

const AQUI = new URL(".", import.meta.url).pathname;
const UP = "file:///Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/come-back/design/uploads/";
const FON = "file:///Users/andrehz/Documents/Githubhz/setlists-pj-ev/media/fonts/";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ATRASO = 2.5; // a voz entra depois da abertura de 2,5 s com o Eddie

const CSS = `@font-face{font-family:Anton;src:url(${FON}Anton-Regular.ttf)}
@font-face{font-family:Marker;src:url(${FON}PermanentMarker-Regular.ttf)}
@font-face{font-family:Inter;font-weight:800;src:url(${FON}Inter-ExtraBold.ttf)}
html,body{margin:0;background:transparent}
.t{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Inter;color:#fff;background:#1C0830}
.chip{position:absolute;top:250px;left:72px;background:#FF3D7F;color:#1C0830;font-weight:800;font-size:34px;letter-spacing:.08em;padding:12px 20px}
.a{font-family:Anton;text-transform:uppercase;line-height:1.02}
.r{color:#FF3D7F}.m{font-family:Marker}
.moldura{position:absolute;background:#fff;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,.6)}
.moldura img{display:block;object-fit:cover}`;

const pos = (s) => `position:absolute;${s}`;
const img = (arq, l, a, p = "50% 50%") => `<img src="${UP}${arq}" style="width:${l}px;height:${a}px;object-position:${p}">`;
const capas = ["capa-even-flow.jpg", "capa-black.jpg", "capa-daughter.jpg", "capa-corduroy.jpg", "capa-yellow-ledbetter.jpg", "capa-leash.jpg"];

export const CENAS = {
  sobre: `<div style="${pos("left:0;right:0;top:0;height:1300px")};background:url(${UP}solo-capa.jpg) 50% 40%/cover"></div>
    <div style="${pos("inset:0")};background:linear-gradient(rgba(28,8,48,0) 50%,#1C0830 68%)"></div>
    <div class="chip">FÃ QUE ESCREVE</div>
    <div class="a" style="${pos("left:72px;right:72px;top:1180px")};font-size:118px">Ela transforma<br>Pearl Jam em<br><span class="r">história</span></div>`,
  estante: `<div class="chip">A ESTANTE DELA</div>
    <div style="${pos("left:60px;right:60px;top:350px")};display:grid;grid-template-columns:repeat(3,1fr);gap:34px">
    ${capas.map((c, i) => `<div style="background:#fff;padding:10px;transform:rotate(${[-2, 1.5, -1, 1.2, -1.6, 2][i]}deg);box-shadow:0 14px 34px rgba(0,0,0,.6)">${img(c, 278, 420)}</div>`).join("")}</div>
    <div class="a r" style="${pos("left:72px;top:1300px")};font-size:150px">47 histórias</div>
    <div style="${pos("left:72px;top:1470px")};font-size:42px">no Wattpad, com nome de música da banda</div>`,
  off: `<div class="chip">JUNHO DE 2026</div>
    <div class="moldura" style="top:360px;left:250px;transform:rotate(-2deg)">${img("capa-off-he-goes.jpg", 548, 820)}</div>
    <div class="a" style="${pos("left:72px;right:72px;top:1270px")};font-size:150px">Off He <span class="r">Goes</span></div>`,
  grade: `<div class="chip">IBIRAPUERA, 22/11</div>
    <div class="moldura" style="top:380px;left:72px;transform:rotate(1.5deg)">${img("patricia-dm-1.jpg", 904, 640, "50% 60%")}</div>
    <div class="a" style="${pos("left:72px;right:72px;top:1130px")};font-size:104px">As amigas pediram.<br><span class="r">O Eddie tocou.</span></div>`,
  card: `<div style="${pos("inset:0")};background:url(${UP}solo-capa.jpg) 50% 35%/cover;filter:brightness(.4)"></div>
    <div style="${pos("inset:0")};background:linear-gradient(rgba(28,8,48,.2) 25%,rgba(28,8,48,.95) 70%)"></div>
    <div class="chip">FÃ QUE ESCREVE</div>
    <div class="m r" style="${pos("left:72px;right:72px;top:930px")};font-size:56px">O post completo sai</div>
    <div class="a" style="${pos("left:72px;top:1030px")};font-size:170px">Amanhã, 17h</div>
    <div style="${pos("left:72px;top:1240px")};font-size:46px">A história da <span class="r">Patricia</span>, @patsy_costa77</div>
    <div style="${pos("left:72px;top:1320px")};font-size:36px;color:#FCEAF1">no feed do @smufdpj</div>`,
  cta: `<div class="chip">E VOCÊ?</div>
    <div class="m r" style="${pos("left:72px;right:72px;top:380px")};font-size:56px">Qual música do Pearl Jam</div>
    <div class="a" style="${pos("left:72px;right:72px;top:500px")};font-size:150px">queria ver<br>virar<br>história?</div>
    <div style="${pos("left:72px;right:72px;top:1080px")};background:#FCEAF1;color:#1C0830;padding:36px 40px"><div style="font-size:54px">Responde este story</div>
    <div style="font-size:38px;margin-top:12px">Amanhã, 17h, a história da Patricia no feed.</div></div>
    <img src="${UP}selo-smufdpj.jpg" style="${pos("left:72px;top:1320px")};width:120px;height:120px;border-radius:50%">
    <div style="${pos("left:220px;top:1360px")};font-size:42px">@smufdpj</div>`,
};

// Legendas: trechos medidos no voz.mp3 (silencedetect), divididos por tamanho do texto
export const TRECHOS = [
  [0, 2.37, ["Amanhã tem história nova aqui na página."]],
  [2.74, 7.36, ["É a da Patricia,", "fã do Pearl Jam desde 1991."]],
  [7.8, 13.02, ["Ela já escreveu 47 histórias,", "quase todas com nome de música da banda."]],
  [13.48, 16.64, ["Em junho, publicou uma chamada Off He Goes."]],
  [17.06, 22.39, ["Meses depois, no Ibirapuera,", "as amigas dela pediram essa música aos gritos."]],
  [22.71, 23.63, ["E o Eddie tocou."]],
  [24.06, 27.05, ["O post completo sai amanhã, às 17h."]],
  [27.47, 31.36, ["E você?", "Qual música do Pearl Jam queria ver virar história?"]],
];

function legendas() {
  const out = [];
  for (const [a, b, frases] of TRECHOS) {
    const total = frases.reduce((s, f) => s + f.length, 0);
    let t = a;
    for (const f of frases) { const d = (b - a) * f.length / total; out.push({ de: +(t + ATRASO).toFixed(2), ate: +(t + d + ATRASO).toFixed(2), f }); t += d; }
  }
  return out;
}

function foto(html, png) {
  const arq = png.replace(/\.png$/, ".html");
  writeFileSync(arq, `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${html}</body></html>`);
  execFileSync(CHROME, ["--headless", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--default-background-color=00000000", "--window-size=1080,1920", `--screenshot=${png}`, `file://${arq}`], { stdio: "ignore" });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  mkdirSync(AQUI + "leg", { recursive: true });
  for (const [id, html] of Object.entries(CENAS)) foto(`<div class="t">${html}</div>`, `${AQUI}t-${id}.png`);
  const ls = legendas();
  ls.forEach((l, i) => foto(`<div style="width:1080px;height:1920px;position:relative"><div style="position:absolute;left:0;right:0;top:1560px;display:flex;justify-content:center"><div style="max-width:940px;background:rgba(0,0,0,.78);color:#fff;font-family:Inter;font-size:52px;line-height:1.2;text-align:center;padding:14px 26px;border-radius:14px">${l.f}</div></div></div>`, `${AQUI}leg/${i}.png`));
  writeFileSync(AQUI + "leg/tempos.json", JSON.stringify(ls));
  console.log(`telas: ${Object.keys(CENAS).length}, legendas: ${ls.length}`);
}
