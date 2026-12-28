// Regressão 27/12/2026: carrossel da Patricia programado, story esquecido (era manual) e 4 h atrasado.
import test from "node:test";
import assert from "node:assert/strict";
import { diaDoPost, semStory, mensagem } from "../publish/carrossel/vigia-story.mjs";
import { montarDoc } from "../publish/carrossel/subir.mjs";

const post = (extra) => [{ pasta: "come-back", doc: { agendado: "28/12 17:00 BRT", imagens: ["x"], ...extra } }];
const em = (t) => new Date(`${t}-03:00`);

test("caso real: avisa dias antes e na véspera", () => {
  for (const t of ["2026-12-24T09:00", "2026-12-27T09:00", "2026-12-28T09:00"]) assert.equal(semStory(post(), em(t)).length, 1, t);
  assert.match(mensagem(post()), /come-back: post 28\/12 17:00 BRT/);
});

test("fica quieto com story registrado, post publicado, longe ou já passado", () => {
  const hoje = em("2026-12-27T09:00");
  assert.equal(semStory(post({ story: "TriggerAll #071" }), hoje).length, 0);
  assert.equal(semStory(post({ publicado: { postId: "1" } }), hoje).length, 0);
  assert.equal(semStory(post(), em("2026-12-10T09:00")).length, 0);
  assert.equal(semStory(post(), em("2026-12-30T09:00")).length, 0);
});

test("data sem ano vira o ano mais perto; texto sem data é ignorado", () => {
  assert.equal(diaDoPost("03/02 11:00 BRT", em("2026-12-27T09:00")).getUTCFullYear(), 2027);
  assert.equal(diaDoPost("18/09/2027 11:00 BRT").toISOString().slice(0, 10), "2027-09-18");
  assert.equal(diaDoPost("imediato (pedido do Andre)"), null);
});

test("subir o carrossel de novo não apaga story nem colaboradores", () => {
  const anterior = { imagens: [], story: "TriggerAll #071", colaboradores: ["fa"] };
  const { doc } = montarDoc({ pasta: "x", anterior, legenda: "oi", arquivos: ["01.jpg", "02.jpg"], quando: "28/12" });
  assert.equal(doc.story, "TriggerAll #071");
  assert.deepEqual(doc.colaboradores, ["fa"]);
});
