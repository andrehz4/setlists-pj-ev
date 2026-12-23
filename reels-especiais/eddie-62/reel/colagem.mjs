// Cena final do reel: colagem com os 20 slides do carrossel caindo um a um, zoom lento e a chamada pro feed.
// Render quadro a quadro no Chrome. Uso: PPTR=<pasta do puppeteer-core> node colagem.mjs -> seg/<n>.mp4
import fs from "node:fs";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { CENAS } from "./cenas.mjs";
const AQUI = new URL(".", import.meta.url).pathname;
const puppeteer = createRequire(`${process.env.PPTR}/`)("puppeteer-core");
const i = CENAS.findIndex((c) => c.tipo === "colagem"), c = CENAS[i], D = c.ate - c.de, FPS = 30;
const FON = "file:///Users/andrehz/Documents/Githubhz/setlists-pj-ev/media/fonts/";
// Grade 4x5 meio bagunçada (posição, giro e ordem de entrada fixos, sem sorteio a cada render).
let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
const FOTOS = ["capa", "crianca", "infancia-guitarra", "guitarra-teen", "jovem", "fita", "cornell-2011", "jeremy", "1994-banda-casa-branca", "ramones-camera",
  "ramones-johnny", "bandeira-2005", "2008-solo-chicago", "casamento", "glen", "ukulele", "2011-toronto-pj20", "cubs", "2016-philadelphia", "2024-msg"];
const tiles = Array.from({ length: 20 }, (_, k) => ({ k, x: -40 + (k % 4) * 290 + (r() - 0.5) * 40, y: -60 + Math.floor(k / 4) * 370 + (r() - 0.5) * 40,
  rot: (r() - 0.5) * 12, ordem: r() }));
tiles.sort((a, b) => a.ordem - b.ordem).forEach((t, j) => { t.ent = 0.05 + j * 0.075; });
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Anton;src:url(${FON}Anton-Regular.ttf)}@font-face{font-family:Inter;font-weight:800;src:url(${FON}Inter-ExtraBold.ttf)}
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#05090d}
#col{position:absolute;left:0;top:0;width:1160px;height:1900px;transform-origin:540px 800px}
.tl{position:absolute;width:270px;height:338px;border:8px solid #fff;border-bottom-width:34px;background-position:center 30%;box-shadow:0 18px 40px rgba(0,0,0,.6);background-size:cover}
#esc{position:absolute;inset:0;background:linear-gradient(rgba(5,9,13,.15) 0%,rgba(5,9,13,.1) 40%,rgba(5,9,13,.92) 62%,#05090d 100%)}
.txt{position:absolute;left:72px;right:72px;top:1190px;color:#fff}
.chip{display:inline-block;background:#4FC3F7;color:#08111A;font:800 36px Inter;letter-spacing:.1em;padding:11px 20px}
.big{font-family:Anton;text-transform:uppercase;font-size:150px;line-height:1;margin-top:18px}.c{color:#4FC3F7}
.l{display:block;overflow:hidden}.l>span{display:inline-block}
.sub{font:800 50px Inter;margin-top:26px}.sub2{font:800 38px Inter;margin-top:14px;color:#EAF2F8;opacity:.85}
</style></head><body><div id="col">${tiles.map((t) => `<div class="tl" id="t${t.k}" style="left:${t.x}px;top:${t.y}px;background-image:url(../design/uploads/${FOTOS[t.k]}.jpg)"></div>`).join("")}</div>
<div id="esc"></div><div class="txt"><div class="chip" id="ch">A VIDA DO EDDIE EM</div><div class="big"><span class="l"><span id="l1"><span class="c">20</span> momentos</span></span></div>
<div class="sub" id="s1">tá no feed do <span class="c">@smufdpj</span></div><div class="sub2" id="s2">Parabéns, Eddie! 62 anos</div></div>
<script>const T=${JSON.stringify(tiles)},D=${D};const cl=v=>Math.min(1,Math.max(0,v)),back=u=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2)},expo=u=>u>=1?1:1-Math.pow(2,-10*u),sine=u=>-(Math.cos(Math.PI*u)-1)/2;
window.render=t=>{const u=sine(cl(t/D));document.getElementById('col').style.transform='scale('+(1.16-0.12*u)+') rotate('+(-3+2*u)+'deg)';
T.forEach(x=>{const a=cl((t-x.ent)/0.38),e=back(a),el=document.getElementById('t'+x.k);el.style.opacity=cl(a*3);el.style.transform='translateY('+(-50*(1-e))+'px) scale('+(1.5-0.5*e)+') rotate('+(x.rot*(0.4+0.6*e))+'deg)'});
const g=expo(cl((t-1.3)/0.6));document.getElementById('esc').style.opacity=g;
const a1=expo(cl((t-1.45)/0.5));document.getElementById('ch').style.opacity=a1;document.getElementById('ch').style.transform='translateY('+(24*(1-a1))+'px)';
document.getElementById('l1').style.transform='translateY('+(110*(1-expo(cl((t-1.6)/0.7))))+'%)';
[['s1',1.95],['s2',2.2]].forEach(([id,d])=>{const a=expo(cl((t-d)/0.6)),el=document.getElementById(id);el.style.opacity=a;el.style.transform='translateY('+(22*(1-a))+'px)'})};</script></body></html>`;
fs.writeFileSync(`${AQUI}colagem.html`, html);
const nav = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", args: ["--allow-file-access-from-files", "--hide-scrollbars"] });
const pg = await nav.newPage(); await pg.setViewport({ width: 1080, height: 1920 });
await pg.goto(`file://${AQUI}colagem.html`, { waitUntil: "networkidle0" }); await pg.evaluate(() => document.fonts.ready);
const dir = `${AQUI}quadros/colagem`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const n = Math.round(D * FPS);
for (let q = 0; q < n; q++) { await pg.evaluate((t) => window.render(t), q / FPS); await pg.screenshot({ path: `${dir}/${String(q).padStart(4, "0")}.jpg`, type: "jpeg", quality: 92 }); }
await nav.close();
execFileSync("ffmpeg", ["-nostdin", "-v", "error", "-y", "-framerate", String(FPS), "-i", `${dir}/%04d.jpg`, "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-pix_fmt", "yuv420p",
  `${AQUI}seg/${String(i).padStart(2, "0")}.mp4`], { stdio: "inherit" });
console.log("colagem", n, "quadros");
