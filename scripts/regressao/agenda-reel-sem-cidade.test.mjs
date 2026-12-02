// Bug 01/12/2026: o reel da agenda não saiu porque um show sem cidade quebrou o desenho (cidade.toUpperCase de null).
// Na mesma semana, a Lost Dogs em 04/12 entrou duas vezes: "nirvanacoverbrasil" (outra banda da noite) virou casa.
import test from "node:test";
import assert from "node:assert/strict";
import { showsDoReel } from "../publish/agenda-reel/semana.mjs";
import { aplicarCorrecoes, lerCorrecoes } from "../agenda/correcoes.mjs";

const show = (id, extra) => ({ id, banda: "x", nome: "X", data: "2026-12-04", cidade: "Osasco", uf: "SP", fechado: false, ...extra });

test("show sem cidade fica fora do reel e os outros seguem", () => {
  const r = showsDoReel([show("a"), show("b", { cidade: null, uf: "RS", data: "2026-12-05" })], "2026-12-01");
  assert.deepEqual(r.map((s) => s.id), ["a"]);
});

test("correção duplicado tira o registro errado e o do Fofinho fica completo", async () => {
  const ruim = show("pearljamsp-2026-12-04-nirvanacoverbrasil", { casa: "nirvanacoverbrasil", cidade: null });
  const bom = show("pearljamsp-2026-12-04-sao-paulo", { casa: null, cidade: "São Paulo", hora: null });
  const r = aplicarCorrecoes([ruim, bom], await lerCorrecoes());
  assert.equal(r.length, 1);
  assert.equal(r[0].casa, "fofinhorockclub");
  assert.equal(r[0].hora, "23:30");
});
