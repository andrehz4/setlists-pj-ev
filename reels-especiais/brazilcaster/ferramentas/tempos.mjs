// Ajusta o espaço da abertura e do fechamento do Sérgio: node ferramentas/tempos.mjs 12 8
// Reescreve js/tempo.js e os data-start do index.html (data-rel = segundo do miolo, "abre" ou "fim"). Depois: som.mjs e render.
import { readFileSync, writeFileSync } from "node:fs";
const [a, f] = process.argv.slice(2).map(Number);
if (!(a > 0 && f > 0)) throw new Error("uso: node ferramentas/tempos.mjs <abertura> <fechamento>");
const js = readFileSync("js/tempo.js", "utf8"), miolo = Number(js.match(/MIOLO = ([\d.]+)/)[1]), n = (x) => String(+x.toFixed(3));
writeFileSync("js/tempo.js", js.replace(/ABRE = [\d.]+, FECHA = [\d.]+/, `ABRE = ${a}, FECHA = ${f}`));
let h = readFileSync("index.html", "utf8");
h = h.replace(/data-rel="([^"]+)" data-start="[\d.]+"( data-duration="[\d.]+")/g, (_, r, d) => {
  const ini = r === "abre" ? 0 : r === "fim" ? a + miolo : a + Number(r);
  return `data-rel="${r}" data-start="${n(ini)}"${r === "abre" ? ` data-duration="${n(a)}"` : r === "fim" ? ` data-duration="${n(f)}"` : d}`;
});
h = h.replace(/(data-total data-start="0" data-duration=")[\d.]+/g, `$1${n(a + miolo + f)}`);
writeFileSync("index.html", h);
console.log(`abertura ${a}s, miolo ${miolo}s, fechamento ${f}s, total ${n(a + miolo + f)}s`);
