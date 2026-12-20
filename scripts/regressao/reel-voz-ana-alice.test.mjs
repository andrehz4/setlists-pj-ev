// 20/12/2026: Andre pediu o reel com a Ana Alice (voz brasileira, só na conta paga). Sem REEL_VOZ tudo segue igual
// (Jessica/Liam e só contas free); com REEL_VOZ=ana-alice a voz muda e a conta paga entra na lista.
import { test } from "node:test";
import assert from "node:assert/strict";
import { vozDaSemana } from "../publish/narracao/elevenlabs.mjs";
import { chavesEmOrdem } from "../publish/narracao/chaves.mjs";

const env = { ELEVENLABS_API_KEY: "a", ELEVENLABS_API_KEY_PAGA: "p" };

test("sem REEL_VOZ: rodízio de sempre e a conta paga fica de fora", () => {
  assert.equal(vozDaSemana("2026-W52", env).nome, "Jessica");
  assert.deepEqual(chavesEmOrdem(env).map((c) => c.nome), ["principal"]);
});

test("REEL_VOZ=ana-alice: voz da Ana e conta paga primeiro", () => {
  const e = { ...env, REEL_VOZ: "ana-alice" };
  assert.equal(vozDaSemana("2026-W51", e).id, "ORgG8rwdAiMYRug8RJwR");
  assert.equal(chavesEmOrdem(e)[0].nome, "paga");
});
