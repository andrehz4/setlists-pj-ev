// Módulo da manchete de card: API de card novo e guarda contra card que volte a usar a manchete curta primeiro.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ajustarManchete, headlineOf, linhasNoCorpo } from "./index.mjs";

const fake = async (t, size) => String(t).length * size * 0.5; // largura falsa e linear, sem sharp
const SPEC = { maxW: 968, fsMax: 78, fsMin: 50, lh: 0.95 };

test("curta fica no corpo do design; longa reduz a letra, ganha linhas e o bloco não cresce", async () => {
  const curta = await ajustarManchete("Pearl Jam anuncia turnê", SPEC, fake);
  assert.equal(curta.fs, 78);
  assert.equal(curta.cortou, false);
  const longa = await ajustarManchete("palavra ".repeat(18).trim(), SPEC, fake);
  assert.ok(longa.fs < 78 && longa.lines.length > 3 && longa.lines.length <= 5);
  assert.equal(longa.cortou, false);
  assert.equal(longa.lines.join(" "), "PALAVRA ".repeat(18).trim(), "nenhuma palavra some");
  assert.ok(longa.lines.length <= linhasNoCorpo(longa.fs, 78));
  assert.ok(longa.lines.length * longa.fs <= 3 * 78 * 1.07);
  for (const l of longa.lines) assert.ok((await fake(l, longa.fs)) <= 968);
});

test("acento da segunda linha em diante abre a entrelinha; sem acento fica a do design", async () => {
  const sem = await ajustarManchete("um dois tres quatro cinco seis sete oito nove dez onze doze", SPEC, fake);
  assert.equal(sem.lh, Math.round(sem.fs * 0.95));
  const com = await ajustarManchete("um dois tres quatro cinco seis sete oito nove dez onze verão", SPEC, fake);
  assert.equal(com.lh, Math.round(com.fs * 1.08));
});

test("texto que não cabe nem no piso avisa com cortou=true", async () => {
  const r = await ajustarManchete("palavra ".repeat(80), SPEC, fake);
  assert.equal(r.cortou, true);
});

test("headlineOf: site primeiro, curta de reserva, interruptor MANCHETE_CARD=curta", () => {
  const item = { title_pt: "Manchete do site", title_ig: "Curta" };
  assert.equal(headlineOf(item), "Manchete do site");
  process.env.MANCHETE_CARD = "curta";
  assert.equal(headlineOf(item), "Curta");
  delete process.env.MANCHETE_CARD;
});

// Guarda pro futuro: card nenhum em scripts/publish escolhe a manchete curta por conta própria.
const LIBERADOS = ["scripts/publish/x/texto.mjs"]; // X: título longo estoura 280 caracteres (decisão de 23/12/2026)
test("nenhum card volta a usar a manchete curta primeiro (usar headlineOf)", () => {
  const ruins = [];
  const varre = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (e.name !== "manchete" && e.name !== "node_modules") varre(p); continue; }
      if (!p.endsWith(".mjs") || p.endsWith(".test.mjs") || LIBERADOS.includes(p)) continue;
      fs.readFileSync(p, "utf8").split("\n").forEach((l, i) => {
        const curtaPrimeiro = /title_ig\s*\|\|[^;]*title_pt/.test(l) || /title_pt:\s*\w+\.title_capa/.test(l);
        if (curtaPrimeiro) ruins.push(`${p}:${i + 1}`);
      });
    }
  };
  varre("scripts/publish");
  assert.deepEqual(ruins, [], "use headlineOf(item) de scripts/publish/manchete/");
});

test("módulo curto: até 160 linhas por arquivo", () => {
  for (const f of ["regra.mjs", "ajuste.mjs", "medida.mjs", "index.mjs"]) {
    const n = fs.readFileSync(path.join("scripts/publish/manchete", f), "utf8").split("\n").length;
    assert.ok(n <= 160, `${f}: ${n} linhas`);
  }
});
