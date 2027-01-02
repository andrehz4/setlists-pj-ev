import test from "node:test";
import assert from "node:assert/strict";
import { svgChamada, linhasDaLegenda } from "./index.mjs";
import { rodapeCitacao } from "./rodape.mjs";

const medirFalso = async (t) => t.length * 20;
const comFlag = (valor, fn) => {
  const antes = process.env.CAPSULA_CHAMADA;
  if (valor) process.env.CAPSULA_CHAMADA = valor; else delete process.env.CAPSULA_CHAMADA;
  try { return fn(); } finally { if (antes === undefined) delete process.env.CAPSULA_CHAMADA; else process.env.CAPSULA_CHAMADA = antes; }
};

test("slide final manda pra legenda e ensina a tocar em mais", async () => {
  const svg = await svgChamada({ titulo: "Mike & Stone contam como tudo começou em Seattle, no porão de uma galeria" }, "#E10600");
  assert.match(svg, /NA LEGENDA/);
  assert.match(svg, /TOQUE EM “MAIS”/);
  assert.match(svg, /Mike &amp; Stone/);
});

test("trecho da legenda cabe nas duas linhas e deixa espaço pro mais", async () => {
  const [a, b] = await linhasDaLegenda("palavra ".repeat(40), medirFalso);
  assert.ok(a.length * 20 <= 880 - 154);
  assert.ok(b.length * 20 <= 880 - 210);
});

test("título curto não quebra", async () => {
  assert.deepEqual(await linhasDaLegenda("Oi", medirFalso), ["Oi", ""]);
});

test("rodapé da citação: chamada com a flag, site sem ela", () => {
  const o = { x: 1, y: 2, familia: "Inter", apagado: "#999" };
  assert.match(comFlag("legenda", () => rodapeCitacao(o)), /continua na legenda/);
  assert.match(comFlag("", () => rodapeCitacao(o)), /somaisumfadepearljam/);
});
