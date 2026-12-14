// Bug 14/12/2026: a Black Circle escreveu a agenda como "18/12 // Brasília/DF Temporâneo" (cidade/UF e a casa colada).
// O extrator só entendia "Cidade/UF" no fim do campo: tudo virava cidade e a UF caía na da banda (RJ). Saiu no
// carrossel da semana como "Brasília/DF Temporâneo/RJ".
import { test } from "node:test";
import assert from "node:assert/strict";
import { linhaParaShows } from "../agenda/extrair.mjs";

test("regra antiga: sem casa colada a cidade/UF continua igual (Rio de Janeiro/RJ)", () => {
  const [s] = linhaParaShows("10/10 // Rio de Janeiro/RJ", 10, 2026);
  assert.deepEqual([s.cidade, s.uf, s.casaNome], ["Rio de Janeiro", "RJ", null]);
});

test("cidade/UF com a casa depois: separa cidade, UF e casa", () => {
  const [a] = linhaParaShows("18/12 // Brasília/DF Temporâneo", 12, 2026);
  const [b] = linhaParaShows("📍 19/12 // Goiânia/GO Bolshoi", 12, 2026);
  assert.deepEqual([a.data, a.cidade, a.uf, a.casaNome], ["2026-12-18", "Brasília", "DF", "Temporâneo"]);
  assert.deepEqual([b.cidade, b.uf, b.casaNome], ["Goiânia", "GO", "Bolshoi"]);
});
