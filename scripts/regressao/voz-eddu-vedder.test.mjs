// Bug 02/12/2026: no story do Eddu Vedder a voz leu "Eddie Vedder canta Eddie Vedder". Na fala o nome é "Edu".
import test from "node:test";
import assert from "node:assert/strict";
import { nomeFalado } from "../agenda/redes/voz.mjs";
import { falasVedder } from "../agenda/vedder/voz-vedder.mjs";
import { bloqueia } from "../lib/pronuncia.mjs";

const bandas = [{ nome: "Lost Dogs", vedder: { nome: "Eddu Vedder", conta: null } }];

test("erro antigo: fala escrita com Eddu é barrada antes de gravar", () => {
  assert.equal(bloqueia("Programa garantido: Eddu Vedder canta Eddie Vedder hoje!"), true);
});

test("correto: todas as aberturas do artista falam Edu e passam na regra", () => {
  assert.equal(nomeFalado("Eddu Vedder"), "Edu Vedder");
  const falas = falasVedder(bandas);
  assert.equal(falas.length, 8);
  for (const f of falas) {
    assert.match(f, /\bEdu Vedder\b/);
    assert.equal(bloqueia(f), false, f);
  }
});

test("erro antigo: \"canta Eddie Vedder hoje\" (saía Roge) é barrado, e a frase nova passa", () => {
  assert.equal(bloqueia("Programa garantido: Sérgio Vedder canta Eddie Vedder hoje!"), true);
  assert.ok(falasVedder(bandas).includes("Programa garantido: hoje tem o Edu Vedder cantando Eddie Vedder!"));
});
