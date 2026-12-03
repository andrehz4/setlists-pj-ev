import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { capaCheia, slide, pagina } from "./pecas.mjs";
import { rotulos } from "./paletas.mjs";
import { criar } from "./novo.mjs";
import { fotografar } from "./render.mjs";
import { montarDoc, proximaVersao } from "./subir.mjs";

const capa = capaCheia({ arq: "c.jpg", chapeu: "X", titulo: "T", credito: "Imagem: Y" });
const s = (n) => slide({ n, total: 10, chapeu: "X", titulo: "T", corpo: "" });
const base = { pasta: "tema", legenda: "Oi", arquivos: ["02.jpg", "01.jpg"] };

test("página tem um rótulo por slide, que o render usa", () => assert.deepEqual(rotulos(pagina([capa, s(2)])), ["slide-01", "slide-02"]));
test("fora de 2 a 10 slides derruba", () => {
  assert.throws(() => pagina([capa]), /2 a 10/);
  assert.throws(() => pagina(Array.from({ length: 11 }, (_, i) => s(i + 1))), /2 a 10/);
});
test("subir de novo troca a pasta do R2 (cache do Cloudflare)", () => {
  const com = (d) => ({ imagens: [`https://x/especiais/${d}/01.jpg`] });
  assert.equal(proximaVersao("tema", null), "tema");
  assert.equal(proximaVersao("tema", com("tema")), "tema-v2");
  assert.equal(proximaVersao("tema", com("tema-v2")), "tema-v3");
});
test("publicar.json sai em ordem e mantém o horário", () => {
  const { doc } = montarDoc({ ...base, anterior: { agendado: "03/12", imagens: ["https://x/especiais/tema/01.jpg"] } });
  assert.equal(doc.agendado, "03/12");
  assert.match(doc.imagens[0], /tema-v2\/01\.jpg$/);
});
test("já publicado, legenda vazia, longa ou com travessão não sobe", () => {
  assert.throws(() => montarDoc({ ...base, anterior: { publicado: {} } }), /já foi publicado/);
  for (const legenda of [" ", "a".repeat(2201), "a — b"]) assert.throws(() => montarDoc({ ...base, legenda }), /legenda/);
});
test("novo cria a pasta pronta e não sobrescreve", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "carrossel-"));
  const dir = criar("meu-tema", "azul", tmp);
  for (const f of ["gera.mjs", "legenda.txt", ".gitignore", "design/support.js", "design/uploads/selo-smufdpj.jpg"]) assert.ok(fs.existsSync(path.join(dir, f)), f);
  assert.throws(() => criar("meu-tema", "azul", tmp), /já existe/);
  assert.throws(() => criar("../fora", "azul", tmp), /nome da pasta/);
  fs.rmSync(tmp, { recursive: true });
});
test("render repete a foto do slide e desiste na terceira", () => {
  let n = 0;
  assert.equal(fotografar([], "s", () => { if (++n < 3) throw new Error("x"); return "ok"; }), "ok");
  n = 0;
  assert.throws(() => fotografar([], "s", () => { n++; throw new Error("x"); }));
  assert.equal(n, 3);
});
