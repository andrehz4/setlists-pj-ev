// Agenda da Pearl Jam Cover Ribeirão (02/12/2026): "já estamos na expectativa" virou a casa "expectativa" e duplicou
// os shows de 06/12 (Avenida Paulista) e 02/01 (Golden Tap House). Na mesma página, o Matt Cameron seguia na banda.
import test from "node:test";
import assert from "node:assert/strict";
import { casaNaLegenda } from "../agenda/extrair.mjs";
import { montarAgenda } from "../agenda/montar.mjs";
import { secaoBasico } from "../agenda/pagina-oficial.mjs";

const BANDA = { conta: "pearljamcoverribeirao", nome: "Pearl Jam Cover Ribeirão", uf: "SP" };
const AVISO = "BOTUCATU, já temos nosso primeiro encontro de 2027 marcado!\n\nSábado, 02/01, a Pearl Jam Cover Ribeirão começa o ano de volta à goldentaphouse !\n\nBotucatu é uma cidade que sempre recebe a gente muito bem, e já estamos na expectativa pra encontrar vocês de novo!\n\n📍 Golden Beer Tap House – Botucatu/SP";
const AGENDA = "AGENDA\n02/01 goldentaphouse - Botucatu/SP\n08/01 vikings_pub.df - Brasília/DF";

test("regra antiga: 'na' + palavra minúscula pegava 'expectativa' (prova do bug)", () => {
  assert.equal(AVISO.match(/\b(?:no|na)\s+([a-z][a-z0-9]{4,29})\b/)[1], "expectativa");
});

test("'na expectativa' não é casa de show; casa citada com 'no' continua valendo", () => {
  assert.equal(casaNaLegenda(AVISO, [BANDA.conta]), null);
  assert.equal(casaNaLegenda("na expectativa! Sábado no botecohelena", []), "botecohelena");
});

test("aviso do mesmo show não duplica o dia", () => {
  const posts = [{ data: "2026-11-08T17:00:08+0000", link: "a", legenda: AVISO }, { data: "2026-12-01T12:00:00+0000", link: "b", legenda: AGENDA }];
  const dia = montarAgenda(BANDA, posts, "2026-12-02").filter((s) => s.data === "2027-01-02");
  assert.deepEqual(dia.map((s) => [s.casa, s.cidade]), [["goldentaphouse", "Botucatu"]]);
});

test("bloco 'A banda' não põe o Matt Cameron na formação atual", () => {
  assert.doesNotMatch(secaoBasico(), /segue na estrada com[^.]*Cameron/);
  assert.match(secaoBasico(), /Cameron[^.]*saiu em julho de 2025/);
});
