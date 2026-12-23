// Camadas PNG transparentes (moldura da foto e texto) pelo Chrome headless. Uso: node camadas.mjs
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { CENAS } from "./cenas.mjs";
const AQUI = new URL(".", import.meta.url).pathname;
const UP = `file://${AQUI}../design/uploads/`, FON = "file:///Users/andrehz/Documents/Githubhz/setlists-pj-ev/media/fonts/";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const CSS = `@font-face{font-family:Anton;src:url(${FON}Anton-Regular.ttf)}@font-face{font-family:Inter;font-weight:800;src:url(${FON}Inter-ExtraBold.ttf)}
html,body{margin:0;background:transparent;width:1080px;height:1920px;overflow:hidden}
.chip{position:absolute;left:72px;top:1210px;background:#4FC3F7;color:#08111A;font:800 38px Inter;letter-spacing:.08em;padding:12px 22px}
.t{position:absolute;left:72px;right:90px;top:1290px;font-family:Anton;text-transform:uppercase;color:#fff;font-size:128px;line-height:1.0;text-shadow:0 8px 30px rgba(0,0,0,.7)}`;
fs.mkdirSync(`${AQUI}camadas`, { recursive: true });
const shot = (nome, corpo) => {
  const html = `${AQUI}camadas/${nome}.html`;
  fs.writeFileSync(html, `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${corpo}</body></html>`);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--default-background-color=00000000",
    "--window-size=1080,1920", `--screenshot=${AQUI}camadas/${nome}.png`, `file://${html}`], { stdio: "ignore" });
};
CENAS.forEach((c, i) => {
  if (c.foto) {
    const [w, h, top, left] = c.vertical ? [600, 860, 260, 240] : [940, 640, 380, 70];
    const rot = i % 2 ? 2.2 : -2.2;
    shot(`moldura-${i}`, `<div style="position:absolute;top:${top}px;left:${left}px;background:#fff;padding:16px;transform:rotate(${rot}deg);box-shadow:0 30px 60px rgba(0,0,0,.7)">
      <img src="${UP}${c.foto}" style="display:block;width:${w}px;height:${h}px;object-fit:cover;object-position:${c.pos}"></div>`);
  }
  if (c.titulo) shot(`texto-${i}`, `<div class="chip">${c.chip}</div><div class="t">${c.titulo}</div>`);
});
shot("final", `<div class="chip" style="top:560px">23 DE DEZEMBRO</div>
  <div class="t" style="top:640px;font-size:170px">Parabéns,<br>Eddie!</div>
  <div style="position:absolute;left:72px;top:980px;font-family:Anton;font-size:420px;line-height:1;color:#4FC3F7;text-shadow:0 10px 40px rgba(0,0,0,.6)">62</div>
  <div style="position:absolute;left:72px;top:1430px;font:800 50px Inter;color:#fff">A vida dele em 20 momentos</div>
  <div style="position:absolute;left:72px;top:1500px;font:800 50px Inter;color:#4FC3F7">no feed do @smufdpj</div>`);
shot("abertura", `<div class="t" style="top:760px;font-size:150px">Eddie<br>Vedder</div>
  <div style="position:absolute;left:72px;top:1060px;font-family:Anton;font-size:300px;line-height:1;color:#4FC3F7;text-shadow:0 10px 40px rgba(0,0,0,.6)">62</div>`);
console.log("camadas ok");
