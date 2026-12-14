// TESTE do molde "Wrapped em números" (estilo da retrospectiva do Rock Hall, refeito com a nossa cara).
// NÚMEROS FICTÍCIOS, nunca publicar. Gera 8 slides 1080x1350 em saida/ via Chrome headless.
// Uso: node reels-especiais/wrapped-numeros/gera.mjs
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, "../..");
const SAIDA = path.join(AQUI, "saida");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
fs.mkdirSync(SAIDA, { recursive: true });

// fotos do Ibirapuera reduzidas (as originais têm 4000 px)
const FOTOS = path.join(RAIZ, "reels-especiais/show-ibirapuera/fotos");
const foto = (n) => {
  const nome = fs.readdirSync(FOTOS).filter((f) => f.endsWith(".jpg")).sort()[n];
  const out = path.join(SAIDA, `foto-${n}.jpg`);
  if (!fs.existsSync(out)) execFileSync("sips", ["-Z", "1600", path.join(FOTOS, nome), "--out", out], { stdio: "ignore" });
  return `file://${out}`;
};

// Brasil em silhueta, a partir dos contornos das UFs da agenda
function brasil(w) {
  const ufs = JSON.parse(fs.readFileSync(path.join(RAIZ, "media/agenda/geo/ufs.json"), "utf8"));
  const pts = Object.values(ufs).flat(2);
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const s = w / (x1 - x0), h = (y1 - y0) * s;
  const d = Object.values(ufs).flat().map((poly) => "M" + poly.map(([x, y]) => `${((x - x0) * s).toFixed(1)},${((y1 - y) * s).toFixed(1)}`).join("L") + "Z").join("");
  return `<svg width="${w}" height="${h.toFixed(0)}" viewBox="0 0 ${w} ${h.toFixed(0)}"><path d="${d}" fill="#000" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>`;
}

// número com "fatias": dígitos redondos ganham o corte horizontal deslocado
const REDONDO = new Set(["0", "3", "6", "8", "9"]);
const numero = (txt) => [...txt].map((c) => REDONDO.has(c)
  ? `<span class="fat"><span class="a">${c}</span><span class="b">${c}</span><span class="c">${c}</span></span>`
  : `<span>${c}</span>`).join("");

const MARCA = `<div class="marca">SÓ MAIS UM FÃ<br>DE PEARL JAM</div>`;
const ICONE = {
  aviao: `<svg width="300" height="300" viewBox="0 0 24 24"><path fill="#000" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>`,
  coracao: `<svg width="230" height="210" viewBox="0 0 24 22"><path fill="none" stroke="#fff" stroke-width="1.1" d="M12 20.5 3.6 12.3A5.2 5.2 0 0 1 12 5.2a5.2 5.2 0 0 1 8.4 7.1z"/></svg>`,
  disco: `<svg class="disco" width="900" height="900" viewBox="0 0 100 100" fill="none" stroke="#000" stroke-width=".22"><circle cx="50" cy="50" r="48"/><circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="31"/><circle cx="50" cy="50" r="14"/><circle cx="50" cy="50" r="2.2"/></svg>`,
};

const slides = [
  { cor: "#FFF84A", tinta: "#000", html: `${ICONE.disco}
    <div class="topo esq">YELLOW LEDBETTER...</div>
    <div class="num n1">${numero("312")}</div>
    <div class="faixa"><span>NOTÍCIAS PUBLICADAS</span><i></i></div>
    <div class="num n1b">${numero("2026")}</div>` },
  { foto: foto(0), tinta: "#fff", html: `
    <div class="topo">EVEN<br>FLOW...</div>
    <div class="num">${numero("1.248")}</div>
    <div class="rot">POSTS NO FEED</div><div class="sub">entre carrossel, reel e story</div>` },
  { cor: "#FF5A00", tinta: "#000", html: `
    <div class="mapa">${brasil(560)}</div>
    <div class="pilula">DE ONDE MAIS VÊM OS FÃS</div>
    <div class="lista">São Paulo<br>Rio de Janeiro<br>Minas Gerais<br>Paraná<br>Rio Grande do Sul</div>` },
  { cor: "#000", tinta: "#fff", html: `
    <div class="topo">ALIVE...</div>
    ${[1, 2, 3, 4].map((n) => `<div class="q q${n}" style="background-image:url(${foto(n)})"></div>`).join("")}
    <div class="num">${numero("34")}</div>
    <div class="rot">SHOWS NA<br>AGENDA</div>` },
  { cor: "#A6FF5E", tinta: "#000", html: `
    <div class="topo">GIVEN TO FLY</div>
    <div class="icone">${ICONE.aviao}</div>
    <div class="num">${numero("18.400")}</div>
    <div class="rot">KM RODADOS</div><div class="sub">por fãs até o Ibirapuera</div>` },
  { cor: "#2D6BFF", tinta: "#fff", html: `
    <div class="topo">WISHLIST...</div>
    <div class="num">${numero("4,6")}<small>MIL</small></div>
    <div class="rot">NOVOS<br>SEGUIDORES</div>
    <div class="icone">${ICONE.coracao}</div>` },
  { cor: "#E040A0", tinta: "#000", html: `
    <div class="topo">DO THE<br>EVOLUTION...</div>
    <div class="mini">MAIS DE</div>
    <div class="num gigante">700</div>
    <div class="sobre">SETLISTS GERADAS</div>
    <div class="mini m2">NO GERADOR DO SITE</div>` },
  { cor: "#000", tinta: "#fff", html: `
    <div class="topo">JUST<br>BREATHE...</div>
    <div class="faixafoto" style="background-image:url(${foto(5)})"></div>
    <div class="num n8">${numero("2027")}</div>
    <div class="rot r8">A GENTE SE VÊ<br>NA PRÓXIMA</div>` },
];

const css = fs.readFileSync(path.join(AQUI, "estilo.css"), "utf8");
slides.forEach((s, i) => {
  const fundo = s.foto ? `background:#000 url(${s.foto}) center/cover` : `background:${s.cor}`;
  const html = `<!doctype html><meta charset="utf-8"><style>${css}</style>
    <body style="${fundo};color:${s.tinta}" class="${s.foto ? "comfoto" : ""}"><div class="s s${i + 1}">${s.html}${MARCA}</div></body>`;
  const arq = path.join(SAIDA, `slide-${String(i + 1).padStart(2, "0")}.html`);
  fs.writeFileSync(arq, html);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
    "--force-device-scale-factor=1", "--window-size=1080,1350", `--screenshot=${arq.replace(".html", ".png")}`, `file://${arq}`],
  { stdio: "ignore" });
  console.log("ok", path.basename(arq, ".html"));
});
