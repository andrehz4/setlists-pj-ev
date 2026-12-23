import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { janelaAtiva, emPausa } from "./janela.mjs";

const doc = { janelas: [{ de: "2026-12-23T14:00:00Z", ate: "2026-12-23T18:00:00Z", motivo: "Eddie 62" }] };

test("dentro da janela pausa, fora não", () => {
  assert.equal(janelaAtiva(doc, new Date("2026-12-23T15:09:00Z")).motivo, "Eddie 62");
  assert.equal(janelaAtiva(doc, new Date("2026-12-23T13:59:59Z")), null);
  assert.equal(janelaAtiva(doc, new Date("2026-12-23T18:00:00Z")), null);
});

test("sem arquivo não pausa; JSON corrompido derruba", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pausa-"));
  assert.equal(emPausa(new Date(), path.join(dir, "nao-existe.json")), null);
  const ruim = path.join(dir, "ruim.json");
  fs.writeFileSync(ruim, "{ quebrado");
  assert.throws(() => emPausa(new Date(), ruim));
});
