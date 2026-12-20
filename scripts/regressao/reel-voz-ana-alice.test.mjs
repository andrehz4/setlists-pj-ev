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

// Manchete gravada antes (MCP com desconto) em narracao/prontas/ é reaproveitada: zero caractere gasto no robô.
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { prepararNarracao, arquivoPronto, arquivoFixo } from "../publish/narracao/narracao.mjs";
import { falasDasCenas } from "../publish/narracao/fala.mjs";

test("falas gravadas antes: robô não sintetiza nada", async () => {
  const dir = await fsp.mkdtemp(path.join(os.tmpdir(), "prontas-"));
  const scenes = [{ kind: "coldopen" }, { kind: "kinetic", item: { title_pt: "Eddie Vedder lança disco" } }, { kind: "outro" }];
  const e = { REEL_NARRACAO: "1", REEL_VOZ: "ana-alice", ELEVENLABS_API_KEY: "free" };
  const voz = vozDaSemana("2026-W51", e);
  for (const f of falasDasCenas(scenes, "2026-W51")) {
    const p = arquivoFixo(f.texto, voz, dir) || arquivoPronto(f.texto, voz, dir);
    await fsp.mkdir(path.dirname(p), { recursive: true }); await fsp.writeFile(p, "x");
  }
  let chamadas = 0;
  const r = await prepararNarracao(scenes, { weekKey: "2026-W51", tmpDir: dir, env: e, dirFixas: dir,
    sintetizarImpl: async () => { chamadas++; }, duracaoImpl: () => 2, saldoImpl: async () => ({ restante: 0, limite: 10000 }) });
  assert.equal(chamadas, 0);
  assert.equal(r.falas.length, 3);
});
