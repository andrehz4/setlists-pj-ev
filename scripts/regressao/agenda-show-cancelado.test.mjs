// Bug 14/12/2026: a Blaymorphed anunciou "dia 17/12 tem mais stones_bar" em 13/11, desmarcou e não postou nada.
// A agenda seguiu mostrando o show; a banda avisou. `cancelado: true` no correcoes.json tira o show de vez.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { aplicarCorrecoes } from "../agenda/correcoes.mjs";

const show = { id: "blaymorphed-2026-12-17-stones-bar", banda: "blaymorphed", data: "2026-12-17", casa: "stones_bar" };
const outro = { id: "pearljamsp-2026-12-17-sao-paulo", banda: "pearljamsp", data: "2026-12-17" };

test("regra antiga: sem campo de cancelamento, o show anunciado continuava", () => {
  assert.equal(aplicarCorrecoes([show, outro], {}).length, 2);
});

test("cancelado: true tira o show e não mexe nos outros; correcoes.json real já tem o 17/12", () => {
  const { correcoes } = JSON.parse(fs.readFileSync(new URL("../../media/agenda/correcoes.json", import.meta.url)));
  assert.deepEqual(aplicarCorrecoes([show, outro], correcoes).map((s) => s.id), [outro.id]);
});
