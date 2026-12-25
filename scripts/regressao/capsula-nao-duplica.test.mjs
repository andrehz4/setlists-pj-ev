// QA de 24/12/2026: se o IG publicava e o commit do estado falhava, a run seguinte postava a mesma cápsula
// de novo. E a falha da cápsula não avisava ninguém (9 execuções vermelhas em silêncio).
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { entregar } from "../publish/capsula/entrega.mjs";
import { fitMeasured } from "../publish/manchete/ajuste.mjs";

const legenda = "Manchete da cápsula\n\ntexto";

test("IG ok e commit falhou: a run seguinte acha o post e não publica de novo", async () => {
  const noIg = []; let gravado = null, publicou = 0;
  const publicarIg = async () => { publicou++; noIg.push({ id: "ig1", caption: legenda, timestamp: new Date().toISOString() }); return { postId: "ig1" }; };
  const alvo = { id: "cap-x", postedAt: null };
  let n = 0;
  const salvarFila = async () => { if (++n === 2) throw new Error("git push falhou"); gravado = { ...alvo }; };
  await assert.rejects(entregar({ alvo, legenda, salvarFila, publicarIg, buscar: async () => noIg }), /push falhou/);
  assert.ok(gravado.tentativaEm && !gravado.postedAt); // é isto que a próxima run lê do git
  const r = await entregar({ alvo: gravado, legenda, salvarFila: async () => {}, publicarIg, buscar: async () => noIg });
  assert.equal(publicou, 1);
  assert.deepEqual([r.postId, r.recuperado], ["ig1", true]);
});

test("tentativa que não chegou no IG publica; se a busca no IG falha, não arrisca", async () => {
  const base = { legenda, salvarFila: async () => {}, publicarIg: async () => ({ postId: "novo" }) };
  const alvo = () => ({ id: "cap-x", postedAt: null, tentativaEm: "2026-12-24T23:00:00Z" });
  assert.equal((await entregar({ ...base, alvo: alvo(), buscar: async () => [] })).postId, "novo");
  await assert.rejects(entregar({ ...base, alvo: alvo(), buscar: async () => { throw new Error("api fora"); } }));
});

test("Facebook fora não apaga o postedAt do IG", async () => {
  const alvo = { id: "cap-x", postedAt: null };
  await entregar({ alvo, legenda, salvarFila: async () => {}, publicarIg: async () => ({ postId: "a" }), publicarFb: async () => { throw new Error("fb"); } });
  assert.ok(alvo.postedAt && alvo.igPostId === "a" && alvo.fbPostId === null);
});

test("todo robô que posta avisa no Telegram quando falha", () => {
  const dir = new URL("../../.github/workflows/", import.meta.url);
  const postam = fs.readdirSync(dir).filter((f) => /^publish-.*\.yml$|^agenda-(semana|story|vedder)\.yml$|^contrib-curadoria\.yml$/.test(f));
  assert.ok(postam.length >= 11);
  for (const f of postam) assert.match(fs.readFileSync(new URL(f, dir), "utf8"), /failure\(\)[^\n]*\n\s+uses: \.\/\.github\/actions\/avisar-falha/, f);
});

test("manchete vazia ou com palavra gigante não quebra nem sai da caixa", async () => {
  const medir = (t, fs) => t.length * fs * 0.5;
  const spec = { maxW: 968, fsMax: 112, fsMin: 76 };
  assert.deepEqual((await fitMeasured("", spec, medir)).lines, [""]);
  for (const t of ["PALAVRA".repeat(4), `A ${"X".repeat(60)} da turnê`, "palavra ".repeat(80)]) {
    const r = await fitMeasured(t, spec, medir);
    for (const l of r.lines) assert.ok(medir(l, r.fs) <= 968, `${l} em ${r.fs}`);
  }
});
