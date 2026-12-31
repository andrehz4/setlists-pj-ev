// Vistoria das bandas (30/12/2026): "1° lote no precinho" virou a casa @precinho (Tchopu, 23/01) e "Amanhã, sábado
// (19/02)", escrito em 18/12 com o mês errado, virou um show do The Homer em fevereiro que não existe.
import test from "node:test";
import assert from "node:assert/strict";
import { casaNaLegenda } from "../agenda/extrair.mjs";
import { montarAgenda } from "../agenda/montar.mjs";

const TCHOPU = "Save the date!\nSabado, 23 de janeiro estaremos de volta a Barra da Tijuca!\nIngressos na bio e nos stories! \n1° lote no precinho!";
const HOMER = "Amanhã, sábado (19/02), teremos a última edição Unplugged MTV do ano no Underground Black Pub!";
const monta = (conta, uf, data, legenda, hoje) => montarAgenda({ conta, nome: conta, uf }, [{ data, link: "x", legenda }], hoje);

test("regra antiga: 'no precinho' casava como casa (prova do bug)", () => {
  assert.equal(TCHOPU.match(/\b(?:no|na)\s+([a-z][a-z0-9]{4,29})\b/)[1], "precinho");
});

test("'no precinho' não é casa; o show continua, sem casa", () => {
  assert.equal(casaNaLegenda(TCHOPU), null);
  const [s] = monta("tchopu", "RJ", "2026-12-15T12:00:00+0000", TCHOPU, "2026-12-30");
  assert.deepEqual([s.id, s.casa], ["tchopu-2027-01-23-local", null]);
});

test("'Amanhã (19/02)' escrito em 18/12 não cria show em fevereiro; com a data certa, cria", () => {
  const post = "2026-12-18T22:07:27+0000";
  assert.deepEqual(monta("thehomerpj", "MG", post, HOMER, "2026-12-18"), []);
  assert.deepEqual(monta("thehomerpj", "MG", post, HOMER.replace("19/02", "19/12"), "2026-12-18").map((s) => s.data), ["2026-12-19"]);
});
