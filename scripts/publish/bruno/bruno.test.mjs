import { test } from "node:test";
import assert from "node:assert/strict";
import { diaBrt, lerFila } from "./fila.mjs";
import { noAr, rodar } from "./run.mjs";

const fila = () => [{ id: "a", data: "2026-12-30", publicado: { postId: "1", em: "2026-12-30T03:00:00Z" } }, { id: "b", data: "2026-12-31" }];
const deps = (log, extra = {}) => ({ lerFila: async () => fila(), noAr: async () => true, publicar: async (p) => log.push(p), enviarTelegram: async (t) => log.push(t), ...extra });

test("meia-noite de Brasília já é o dia novo", () => {
  assert.equal(diaBrt(new Date("2026-12-31T02:59:00Z")), "2026-12-30");
  assert.equal(diaBrt(new Date("2026-12-31T03:00:00Z")), "2026-12-31");
});
test("posta só o do dia, e nada em dia já publicado ou sem post", async () => {
  const log = [];
  assert.equal(await rodar({ hoje: "2026-12-31", ligado: true, deps: deps(log) }), "b");
  assert.equal(await rodar({ hoje: "2026-12-30", ligado: true, deps: deps(log) }), "nada");
  assert.equal(await rodar({ hoje: "2027-06-01", ligado: true, deps: deps(log) }), "nada");
  assert.equal(log.length, 1);
});
test("sem a flag não posta", async () => {
  const log = [];
  assert.equal(await rodar({ hoje: "2026-12-31", ligado: false, deps: deps(log) }), "desligado");
  assert.equal(log.length, 0);
});
test("reel anterior removido freia a fila e avisa; dúvida não freia", async () => {
  const log = [];
  assert.equal(await rodar({ hoje: "2026-12-31", ligado: true, deps: deps(log, { noAr: async () => false }) }), "freio");
  assert.match(log[0], /Bruno parado/);
  assert.equal(await rodar({ hoje: "2026-12-31", ligado: true, deps: deps([], { noAr: async () => null }) }), "b");
  const resp = (j) => ({ token: "t", fetchImpl: async () => ({ json: async () => j }) });
  assert.equal(await noAr("1", resp({ error: { code: 100, error_subcode: 33 } })), false);
  assert.equal(await noAr("1", resp({ error: { code: 4 } })), null);
});
test("fila real: um post por dia, sem buraco, legenda e vídeo em todos", async () => {
  const f = await lerFila();
  assert.ok(f.length >= 30);
  f.forEach((p, i) => {
    assert.ok(p.videoUrl && p.capaUrl?.endsWith(".jpg") && p.legenda.includes("Bruno, você tá bem?") && !/[—–]/.test(p.legenda), p.id);
    if (i) assert.equal(Date.parse(p.data) - Date.parse(f[i - 1].data), 864e5, `buraco antes de ${p.id}`);
  });
});
