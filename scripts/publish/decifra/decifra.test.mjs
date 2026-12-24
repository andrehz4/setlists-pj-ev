import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { conferirFicha } from "./regras.mjs";
import { buscarNoTexto } from "./buscar.mjs";

const PASTA = new URL("./fichas/", import.meta.url);
const ler = (f) => JSON.parse(fs.readFileSync(new URL(f, PASTA), "utf8"));
const comFrase = (frase) => {
  const f = ler("i-am-mine.json");
  f.blocos[0].frases = [frase];
  return conferirFicha(f).join(" | ");
};

test("toda ficha do repo passa na conferência", () => {
  for (const f of fs.readdirSync(PASTA)) assert.deepEqual(conferirFicha(ler(f)), [], f);
});

test("barra fato sem fonte, com fonte inexistente e com uma só de imprensa", () => {
  assert.match(comFrase({ texto: "Ele pega um papel.", base: "fato" }), /fato sem fonte forte/);
  assert.match(comFrase({ texto: "Chovia.", base: "fato", fontes: ["nada"] }), /não existe/);
  assert.match(comFrase({ texto: "Chovia.", base: "fato", fontes: ["entrevista-2003"] }), /fato sem fonte forte/);
});

test("barra frase sem base e pensamento atribuído ao Eddie", () => {
  assert.match(comFrase({ texto: "Era de noite." }), /base tem que ser/);
  assert.match(comFrase({ texto: "O Eddie entendeu ali que o fim não é nosso.", base: "interpretacao" }), /pensou ou sentiu/);
});

test("barra narração longa demais ou por cima do verso", () => {
  const f = ler("i-am-mine.json");
  f.blocos[1].frases = [{ texto: "Escuta. ".repeat(60), base: "interpretacao" }];
  const erros = conferirFicha(f).join(" | ");
  assert.match(erros, /palavras, cabem/);
  assert.match(erros, /por cima do verso/);
});

test("busca acha termo quebrado entre linhas e devolve a página", () => {
  const achados = buscarNoTexto("=== PAG 239 ===\num\nin his Virginia\nBeach hotel\nfim", "virginia beach");
  assert.equal(achados.length, 1);
  assert.equal(achados[0].pagina, 239);
});
