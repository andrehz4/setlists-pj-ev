// Telas e legendas do story-chamada do Hard to Imagine (verde-forte). Uso: node telas.mjs
// Gera t-<cena>.png (1080x1920), leg/<n>.png e leg/tempos.json pelo Chrome headless.
import { writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

const AQUI = new URL(".", import.meta.url).pathname;
const R = "file:///Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/";
const FON = "file:///Users/andrehz/Documents/Githubhz/setlists-pj-ev/media/fonts/";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ATRASO = 2.5; // a voz entra depois da abertura com o Eddie no AOL Sessions
const NOME = `${R}bandeira-glen/design/uploads/nome.png`;

const CSS = `@font-face{font-family:Anton;src:url(${FON}Anton-Regular.ttf)}
@font-face{font-family:Marker;src:url(${FON}PermanentMarker-Regular.ttf)}
@font-face{font-family:Inter;font-weight:800;src:url(${FON}Inter-ExtraBold.ttf)}
html,body{margin:0;background:transparent}
.t{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:Inter;color:#fff;background:#07150D}
.chip{position:absolute;top:250px;left:72px;background:#2FB457;color:#07150D;font-weight:800;font-size:34px;letter-spacing:.08em;padding:12px 20px}
.a{font-family:Anton;text-transform:uppercase;line-height:1.02}
.v{color:#2FB457}.m{font-family:Marker}
.pol{position:absolute;background:#fff;padding:16px 16px 70px;box-shadow:0 20px 50px rgba(0,0,0,.6)}
.pol img{display:block;object-fit:cover}`;

const pos = (s) => `position:absolute;${s}`;
// Polaroide: borrada = história que ainda vai sair (só a data aparece)
const pol = (arq, l, a, css, leg, borra = false) => `<div class="pol" style="${css}"><div style="overflow:hidden;width:${l}px;height:${a}px">
  <img src="${R}${arq}" style="width:${l}px;height:${a}px;${borra ? "filter:blur(22px) brightness(.75);transform:scale(1.15)" : ""}"></div>
  ${borra ? `<div class="a" style="${pos(`left:16px;width:${l}px;top:${16 + a / 2 - 90}px`)};text-align:center;font-size:180px;color:#fff">?</div>` : ""}
  <div class="m" style="color:#07150D;font-size:40px;margin-top:10px;text-align:center">${leg}</div></div>`;

export const CENAS = {
  chegaram: `<div class="chip">HARD TO IMAGINE</div>
    ${pol("eddu-maracana/design/uploads/capa.jpg", 420, 520, "top:380px;left:70px;transform:rotate(-4deg)", "seg, 14/12", true)}
    ${pol("rodrigo-bones/design/uploads/capa.jpg", 420, 520, "top:440px;left:560px;transform:rotate(3deg)", "seg, 21/12", true)}
    <div class="a" style="${pos("left:72px;right:72px;top:1130px")};font-size:140px">Chegaram<br><span class="v">mais 2 histórias</span></div>`,
  quadro: `<img src="${NOME}" style="${pos("left:72px;top:330px")};width:936px">
    <div class="m v" style="${pos("left:72px;right:72px;top:600px")};font-size:56px">Difícil de imaginar.<br>Mas aconteceu comigo.</div>
    ${pol("bandeira-glen/design/uploads/capa.jpg", 560, 600, "top:800px;left:250px;transform:rotate(-2deg)", "#1, a bandeira da Natália")}`,
  segunda: `<div class="chip">HARD TO IMAGINE</div>
    <div class="m v" style="${pos("left:72px;right:72px;top:560px")};font-size:64px">Agora com dia certo</div>
    <div class="a" style="${pos("left:72px;right:72px;top:680px")};font-size:230px">Toda<br>segunda</div>
    <div class="a v" style="${pos("left:72px;top:1160px")};font-size:170px">17h</div>
    <div style="${pos("left:72px;top:1370px")};font-size:44px">no feed do @smufdpj</div>`,
  dm: `<div class="chip">HARD TO IMAGINE</div>
    <div class="m v" style="${pos("left:72px;right:72px;top:380px")};font-size:68px">Aconteceu com você?</div>
    <div class="a" style="${pos("left:72px;right:72px;top:520px")};font-size:140px">Um momento<br>único com o<br>Pearl Jam ou<br>com o Eddie?</div>
    <div style="${pos("left:72px;right:72px;top:1180px")};background:#EEF4E6;color:#07150D;padding:36px 40px"><div style="font-size:58px">Manda na nossa DM</div>
    <div style="font-size:38px;margin-top:12px">Tira um tempinho e conta pra gente.</div></div>`,
  todos: `<img src="${NOME}" style="${pos("left:72px;top:420px")};width:936px">
    <div class="a" style="${pos("left:72px;right:72px;top:720px")};font-size:130px">A sua história<br><span class="v">pra todo mundo</span></div>
    <div class="m v" style="${pos("left:72px;right:72px;top:1050px")};font-size:52px">De fã pra fã. Toda segunda, 17h.</div>
    <img src="${R}bandeira-glen/design/uploads/selo-smufdpj.jpg" style="${pos("left:72px;top:1220px")};width:130px;height:130px;border-radius:50%">
    <div style="${pos("left:230px;top:1262px")};font-size:46px">@smufdpj</div>`,
};

// Legendas: trechos medidos no voz.mp3 (silencedetect), divididos por tamanho do texto
export const TRECHOS = [
  [0, 3.86, ["Pessoal, chegaram mais duas histórias", "pro Hard to Imagine!"]],
  [4.17, 6.45, ["É aquele nosso quadro de fã pra fã,"]],
  [6.82, 11.69, ["com momentos que parecem difíceis de imaginar,", "mas que aconteceram de verdade."]],
  [11.98, 14.03, ["E a gente está muito feliz com isso."]],
  [14.47, 19.09, ["Agora o quadro tem dia certo:", "toda segunda-feira, às 17h."]],
  [19.48, 20.6, ["E a gente quer mais!"]],
  [20.86, 24.62, ["Se você viveu um momento único", "com o Pearl Jam ou com o Eddie,"]],
  [24.94, 27.09, ["tira um tempinho e manda na nossa DM."]],
  [27.35, 31.04, ["A gente vai adorar trazer a sua história", "aqui pra todo mundo."]],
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
