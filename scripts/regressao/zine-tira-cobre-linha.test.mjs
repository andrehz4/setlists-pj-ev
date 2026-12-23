// Bug 23/12/2026 (cápsula do Bono, capa zine): a tira branca da 3a linha, mais alta por causa do acento de "É",
// cobria o pé das letras da 2a linha ("EDDIE VEDDER, SE" saiu cortado). Causa: tira e texto eram desenhados
// linha a linha, então a tira de baixo ficava por cima do texto de cima. Correção: todas as tiras, depois os textos.
import test from "node:test";
import assert from "node:assert/strict";
import "../publish/fontconfig-boot.mjs";
import { planCover } from "../publish/cover-styles.mjs";
import { coverSvg } from "../publish/cover-styles-svg.mjs";
import { measureText } from "../publish/slide/texto.mjs";

const T = "Quando o apresentador lembrou que Bono vê raiva nele, Eddie Vedder se emocionou e disse que hoje ela é diferente da raiva desenfreada dos primeiros anos";
const plano = () => planCover("zine", { headline: T, label: "PEARL JAM · CÁPSULA" }, measureText);

// Folga (px) entre o topo da tira de uma linha e a baseline da linha de cima, na ponta direita, já com o giro.
const folgas = (p, lh, rots) => p.lines.slice(1).map((ln, k) => {
  const i = k + 1, x = Math.min(ln.rw, p.lines[k].rw), tan = (g) => Math.tan((g * Math.PI) / 180);
  const sobe = /[ÁÀÂÃÉÊÍÓÔÕÚ]/.test(ln.t) ? 0.16 : 0;
  const y = (j) => p.lines[0].y + j * lh;
  return (y(i) - p.fs * (0.9 + sobe) + x * tan(rots[i])) - (y(k) + x * tan(rots[k]));
});

test("medidas antigas (entrelinha 1.2, giro cheio): a tira com acento passava da baseline de cima (prova do bug)", async () => {
  const p = await plano();
  const antigas = folgas(p, Math.round(p.fs * 1.2), [-1.2, 0.9, -0.5, 0.7, -0.9]);
  assert.ok(Math.min(...antigas) < 0, `folgas antigas: ${antigas.map(Math.round)}`);
});

test("medidas atuais: nenhuma tira encosta na linha de cima, mesmo na ponta e com acento", async () => {
  const p = await plano();
  const atuais = folgas(p, p.lines[1].y - p.lines[0].y, p.lines.map((l) => l.rot));
  assert.ok(Math.min(...atuais) >= 0, `folgas: ${atuais.map(Math.round)}`);
  assert.ok(p.tarja.y >= 740, `tarja subiu demais na foto: ${p.tarja.y}`);
});

test("no SVG, todas as tiras brancas vêm antes de qualquer texto da manchete", async () => {
  const p = await plano();
  const svg = coverSvg(p, "#0a0a0a");
  const ultimaTira = svg.lastIndexOf('fill="#ffffff"/></g>');
  const primeiroTexto = svg.indexOf(`>${p.lines[0].t.replace(/&/g, "&amp;")}</text>`);
  assert.ok(ultimaTira > 0 && primeiroTexto > 0, "achou tiras e texto");
  assert.ok(ultimaTira < primeiroTexto, "tira desenhada depois de texto cobre a linha de cima");
});
