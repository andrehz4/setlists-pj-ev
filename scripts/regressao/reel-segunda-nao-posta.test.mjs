// Bug 14/12/2026: o cron de reserva do reel semanal atrasou e rodou segunda 00:43 BRT. A semana ISO já era a W51, o
// log não tinha W51 e a trava de domingo dependia de REEL_SO_DOMINGO, que o workflow nunca definiu: saiu um 2o resumão.
import { test } from "node:test";
import assert from "node:assert/strict";
import { emBRT } from "../lib/brt.mjs";
import { foraDaJanela, pularForaDoDomingo } from "../publish/reel/pendente.mjs";

const segunda = emBRT(new Date("2026-12-14T03:43:01Z")); // horário real da rodada que postou a W51
const domingo = emBRT(new Date("2026-12-13T12:07:01Z"));

test("regra antiga: sem a variável no workflow, a trava não barrava a segunda", () => {
  const antiga = (brt, env) => env.REEL_SO_DOMINGO === "1" && foraDaJanela(brt);
  assert.equal(antiga(segunda, {}), false); // passava e postava
});

test("regra nova: segunda pula sempre; domingo publica; --force e --dry-run passam", () => {
  assert.equal(pularForaDoDomingo({ brt: segunda }), true);
  assert.equal(pularForaDoDomingo({ brt: domingo }), false);
  assert.equal(pularForaDoDomingo({ brt: segunda, force: true }), false);
  assert.equal(pularForaDoDomingo({ brt: segunda, dry: true }), false);
});
