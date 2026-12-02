// Bug (02/12/2026): o braço da TAB desenhava as cordas de cabeça pra baixo. No alphaTab a corda 1 é a mais grave, e o
// código tratava como a mais aguda: o Mi grave do Jeff em Dissident caía na linha do Sol, no topo, com o nome da nota
// errado e cortado pela borda. Valia pra baixo, guitarra e violão. Agora tabs/braco-cordas.js faz a conta.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { naRaiz } from "../config.mjs";

const ler = (p) => readFileSync(naRaiz(p), "utf8");
const { posicaoNoBraco, nomeNoBraco } = new Function(`${ler("tabs/braco-cordas.js")}; return { posicaoNoBraco, nomeNoBraco };`)();
const lib = { exports: {} };
new Function("module", "exports", ler("media/lib/alphatab/alphaTab.min.js"))(lib, lib.exports);
const at = lib.exports;
const BAIXO = [43, 38, 33, 28], GUITARRA = [64, 59, 55, 50, 45, 40];

// Notas reais do arquivo, no mesmo formato que o index.html entrega pro braço.
function notas(arquivo, faixa) {
  const score = at.importer.ScoreLoader.loadScoreFromBytes(new Uint8Array(readFileSync(naRaiz(`media/tabs/gp/${arquivo}`))), new at.Settings());
  const staff = score.tracks.find((t) => faixa.test(t.name)).staves[0];
  return staff.bars.flatMap((b) => b.voices.flatMap((v) => v.beats.flatMap((be) => be.notes.map((n) => ({
    fret: n.fret, string: n.string, realValue: n.realValue, stringCount: staff.tuning.length, cordaGrave: staff.tuning.at(-1),
  })))));
}
const comum = (n) => n.realValue >= 0 && n.fret >= 0;

test("prova do bug: a conta antiga punha o Mi grave na linha do topo e chamava de Sol", () => {
  const solta = notas("dissident-v1.gp4", /Jeff/).find((n) => n.string === 1 && n.fret === 0);
  assert.equal(solta.realValue, 28); // Mi grave
  const linhaAntiga = solta.string - 1;
  assert.equal(linhaAntiga, 0);
  assert.equal(BAIXO[linhaAntiga] % 12, 7); // Sol
  assert.deepEqual(posicaoNoBraco(solta, BAIXO), { linha: 3, casa: 0 });
  assert.equal(nomeNoBraco(solta), "E");
});

test("em afinação padrão, corda solta + casa do desenho dá a nota que soa (baixo e guitarra)", () => {
  for (const [arq, faixa, bases] of [["dissident-v1.gp4", /Jeff/, BAIXO], ["jeremy-v1.gp4", /Jeff/, BAIXO],
    ["why-go-v1.gp5", /Jeff/, BAIXO], ["dissident-v1.gp4", /Stone/, GUITARRA]]) {
    const todas = notas(arq, faixa).filter(comum);
    assert.ok(todas.length > 300, arq);
    const certas = todas.filter((n) => {
      const p = posicaoNoBraco(n, bases);
      return p && p.casa === n.fret && bases[p.linha] + p.casa === n.realValue;
    });
    assert.ok(certas.length / todas.length > 0.98, `${arq}: ${certas.length} de ${todas.length}`); // o resto são harmônicos
  }
});

test("drop D: a corda e a casa seguem a tablatura e o nome é o da nota que soa", () => {
  const re = { string: 1, fret: 0, realValue: 26, stringCount: 4, cordaGrave: 26 };
  assert.deepEqual(posicaoNoBraco(re, BAIXO), { linha: 3, casa: 0 });
  assert.equal(nomeNoBraco(re), "D");
});

test("baixo de 5 e 6 cordas no braço de 4: mesma nota na corda vizinha, ou nada se não existir", () => {
  const seis = { stringCount: 6, cordaGrave: 23 }; // Light Years: B E A D G C
  assert.deepEqual(posicaoNoBraco({ ...seis, string: 2, fret: 3, realValue: 31 }, BAIXO), { linha: 3, casa: 3 });
  assert.deepEqual(posicaoNoBraco({ ...seis, string: 1, fret: 7, realValue: 30 }, BAIXO), { linha: 3, casa: 2 });
  assert.equal(posicaoNoBraco({ ...seis, string: 1, fret: 0, realValue: 23 }, BAIXO), null);
  assert.deepEqual(posicaoNoBraco({ ...seis, string: 6, fret: 2, realValue: 50 }, BAIXO), { linha: 0, casa: 7 });
});

test("index.html usa a conta nova e sobra espaço pro nome da nota na corda do topo", () => {
  const html = ler("index.html");
  assert.match(html, /<script src="tabs\/braco-cordas\.js"><\/script>/);
  assert.match(html, /posicaoNoBraco\(n, STRING_MIDI\[fbInstrument\]\)/);
  assert.doesNotMatch(html, /stringIdx = n\.string - 1/);
  const folga = +html.match(/const FB_PAD_T = (\d+)/)[1];
  assert.ok(22 - 16 - 11 < 0, "folga antiga cortava: texto de 11 px, 16 px acima da corda");
  assert.ok(folga - 16 - 11 > 0);
});

test("TAMANHO funciona no celular: muda a largura do braço, que rola de lado", () => {
  const css = ler("css/app.css");
  assert.match(css, /\.fretboard-overlay\.inline \.fretboard-rolagem \{ overflow-x: auto; \}/);
  assert.match(css, /width: calc\(100% \* var\(--fb-scale, 1\)\)/);
});
