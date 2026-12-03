import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { montarHistoria, ASSINATURA } from "./molde.mjs";
import { criarHistoria } from "./novo.mjs";
import { barrarRascunho } from "../subir.mjs";
import { rotulos } from "../paletas.mjs";

const f = { foto: "1.jpg", credito: "Foto: X" };
const h = (extra = {}) => ({ numero: 1, fa: "@fa.teste", capa: { ...f, titulo: "T" }, quem: { titulo: "Q", nome: "N", textos: ["a"] },
  cenas: [{ ...f, titulo: "C", chapeu: "X", textos: ["b"] }, { ...f, frase: "F" }, { ...f, titulo: "C", textos: ["b"] }, { ...f, titulo: "C", textos: ["b"] }], ...extra });

test("quatro cenas dão os 7 slides do padrão, com assinatura e chamada com o @", () => {
  const html = montarHistoria(h());
  assert.equal(rotulos(html).length, 7);
  assert.ok(html.includes(ASSINATURA));
  assert.match(html.slice(html.indexOf("slide-07")), /igual à de .*@fa\.teste.*Manda pra gente por DM/s);
});
test("sem autorização: carimbo em todo slide e o subir recusa", () => {
  for (const autorizado of [undefined, false, "sim"]) {
    const html = montarHistoria(h({ autorizado }));
    assert.equal(html.match(/data-rascunho/g).length, 7);
    assert.throws(() => barrarRascunho(html), /rascunho/);
  }
  assert.doesNotThrow(() => barrarRascunho(montarHistoria(h({ autorizado: true }))));
});
test("foto sem crédito e @ inválido derrubam", () => {
  assert.throws(() => montarHistoria(h({ capa: { foto: "1.jpg", titulo: "T" } })), /crédito/);
  assert.throws(() => montarHistoria(h({ fa: "fulano" })), /arroba/);
});
test("historia:nova cria a pasta que nasce sem autorização", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "historia-"));
  const gera = fs.readFileSync(`${criarHistoria("minha-historia", "1", "@fa", tmp)}/gera.mjs`, "utf8");
  assert.match(gera, /autorizado: false/);
  assert.throws(() => criarHistoria("outra", "1", "fa", tmp), /uso:/);
  fs.rmSync(tmp, { recursive: true });
});
