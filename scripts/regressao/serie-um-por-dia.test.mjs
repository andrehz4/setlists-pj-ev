// 21/12/2026: saíram duas cápsulas em 5 horas (20h00 e 00h52), a atrasada e a do dia, porque o cron de
// reserva pegava o próximo item maduro da fila. Agora há um intervalo mínimo entre posts da série.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { horasDeEspera } from "../publish/ritmo.mjs";
import { proximoDaVez } from "../publish/show-da-semana/fila.mjs";

const fila = [{ postedAt: "2026-12-21T23:00:37Z" }, { postedAt: null }];

test("a reserva, horas depois, espera; no dia seguinte às 20h libera", () => {
  assert.ok(horasDeEspera(fila, new Date("2026-12-22T03:52:08Z")) > 0);
  assert.equal(horasDeEspera(fila, new Date("2026-12-22T23:00:00Z")), 0);
  assert.equal(horasDeEspera([{ postedAt: null }], new Date()), 0);
});

test("Show da Semana: dois atrasados não saem no mesmo dia", () => {
  const posts = [{ n: 11, canal: "api", quando: "2026-12-26T14:00:00Z", postedAt: null },
    { n: 12, canal: "api", quando: "2026-12-29T20:00:00Z", postedAt: null }];
  assert.equal(proximoDaVez({ posts }, new Date("2026-12-29T20:07:00Z")).n, 11);
  posts[0].postedAt = "2026-12-29T20:08:00Z";
  assert.equal(proximoDaVez({ posts }, new Date("2026-12-29T23:30:00Z")), null);
  assert.equal(proximoDaVez({ posts }, new Date("2026-12-30T20:07:00Z")).n, 12);
});

test("o publicador da cápsula usa a trava antes de escolher o alvo", () => {
  const src = fs.readFileSync(new URL("../publish/run-publish-capsula.mjs", import.meta.url), "utf8");
  assert.ok(src.indexOf("horasDeEspera(q, now)") > 0 && src.indexOf("horasDeEspera(q, now)") < src.indexOf("const alvo ="));
});
