// Convite de colaborador no carrossel: formato do campo e carrossel sem convite se a API recusar.
import { test } from "node:test";
import assert from "node:assert/strict";
import { nomesColaboradores } from "./containers.mjs";

test("nomesColaboradores: tira @, espaço e vazio; no máximo 3", () => {
  assert.deepEqual(nomesColaboradores(["@a", " b ", "", "c", "d"]), ["a", "b", "c"]);
  assert.deepEqual(nomesColaboradores(undefined), []);
});
