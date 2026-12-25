// 24/12/2026: a cápsula do Stone (Lollapalooza 92) falhou 3 vezes na capa ingresso. No menor corpo a
// manchete dava 4 linhas, uma passava da largura real, e o corte procurava uma 5a linha que não existia.
import test from "node:test";
import assert from "node:assert/strict";
import { planCover } from "../publish/cover-styles.mjs";
import { fitMeasured } from "../publish/manchete/ajuste.mjs";
import { measureText } from "../publish/slide/texto.mjs";

const MANCHETE = "Perguntado sobre o Lollapalooza de 1992, quando o público migrava em massa para ver o Pearl Jam, "
  + "Stone Gossard disse que estava nervoso e que teria se divertido mais";

test("capa ingresso aceita a manchete que derrubou a cápsula, inteira", async () => {
  const p = await planCover("ingresso", { headline: MANCHETE, label: "PEARL JAM · CÁPSULA" }, measureText);
  assert.equal(p.lines.map((l) => l.t).join(" "), MANCHETE.toUpperCase());
  assert.ok(p.lines.length <= 5);
});

test("linha real mais larga que a soma das palavras: não quebra e respeita a largura", async () => {
  // frase medida 12% maior que a soma das palavras, como acontece com o Anton
  const medir = (t, fs) => t.length * fs * 0.5 * (t.split(" ").length > 3 ? 1.12 : 1);
  for (let n = 1; n <= 60; n++) {
    const r = await fitMeasured("palavra ".repeat(n), { maxW: 968, fsMax: 80, fsMin: 56 }, medir);
    assert.ok(r.lines.length >= 1 && r.lines.length <= 5, `${n} palavras: ${r.lines.length} linhas`);
    for (const l of r.lines) assert.ok(medir(l, r.fs) <= 968, `${n} palavras: linha larga demais`);
  }
});
