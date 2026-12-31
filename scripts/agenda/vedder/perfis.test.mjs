// Cantor solo tem card próprio em /agenda/ (31/12/2026: Sérgio e Eddu só apareciam no texto do card da banda).
import test from "node:test";
import assert from "node:assert/strict";
import { separarCantores, showsDoCard } from "./perfis.mjs";
import { paginaAgenda } from "../pagina.mjs";

const BANDA = { conta: "pearljamsp", nome: "Lost Dogs", cidade: "São Paulo", uf: "SP", resumo: "a", vedder: { nome: "Eddu Vedder", conta: null, resumo: "Canta." } };
const CIRCLE = { conta: "blackcirclepj", nome: "Black Circle", cidade: "Rio", uf: "RJ", resumo: "b", vedder: { nome: "Lenny Prado", conta: "lenny", resumo: "x" } };
const LENNY = { conta: "lenny", nome: "Lenny Prado", cidade: "Rio", uf: "RJ", resumo: "c", artista: true, vedder: { nome: "Lenny Prado", conta: "lenny" } };
const SHOW = { id: "s", banda: "pearljamsp", nome: "Eddu Vedder", artista: "Eddu Vedder", formato: "vedder", data: "2027-01-30", cidade: "São Paulo", uf: "SP" };

test("cada cantor uma vez, com ou sem perfil próprio; o @ do link cai no da banda", () => {
  const { bandas, cantores } = separarCantores([BANDA, CIRCLE, LENNY]);
  assert.deepEqual(bandas.map((b) => b.nome), ["Lost Dogs", "Black Circle"]);
  assert.deepEqual(cantores.map((c) => [c.nome, c.conta, c.insta]), [["Eddu Vedder", "eddu-vedder", "pearljamsp"], ["Lenny Prado", "lenny", undefined]]);
});

test("show solo conta no card do cantor, não no da banda; a página tem a seção", () => {
  assert.equal(showsDoCard(BANDA, [SHOW]), 0);
  assert.equal(showsDoCard(separarCantores([BANDA]).cantores[0], [SHOW]), 1);
  const html = paginaAgenda({ shows: [SHOW], bandas: [BANDA], hoje: "2026-12-31", fotos: { "eddu-vedder": "/f/eddu.jpg" } });
  assert.match(html.slice(html.indexOf('id="cantores"')), /f\/eddu\.jpg[\s\S]*Eddu Vedder[\s\S]*1 show na agenda[\s\S]*@pearljamsp/);
  assert.doesNotMatch(paginaAgenda({ shows: [], bandas: [{ ...BANDA, vedder: undefined }], hoje: "2026-12-31" }), /id="cantores"/);
});
