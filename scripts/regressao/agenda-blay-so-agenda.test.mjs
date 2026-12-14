// Bug 14/12/2026: a Blaymorphed posta a "Agenda de MÊS" certinha, mas um post de 13/11 ("dia 17/12 tem mais
// stones_bar") virou show em 17/12, que não estava na Agenda de DEZEMBRO. Com `soAgenda: true`, só a agenda cria show.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { montarAgenda } from "../agenda/montar.mjs";

const aviso = { data: "2026-11-13T21:27:23+0000", link: "https://www.instagram.com/p/DfsmF1Shmf2/",
  legenda: "Ontem foi assim... 🥰\n\nE dia 17/12 tem mais stones_bar !!!\n\nAviso dado 👀 \nAté lá !!!" };
const dezembro = { data: "2026-12-01T15:00:00+0000", link: "https://www.instagram.com/p/dez/",
  legenda: "🎄Agenda de DEZEMBRO !!! 🎇\n\nSex 04 - goldensquareshopping - São Bernardo - SP\nSex 11 - barrockclub - São Bernardo - SP\nSex 18 - santorockbarcampinas - Campinas - SP\nSáb 19 - santorockbar - Santo André - SP\nDom 20 - choppdovelosooficial - São Bernardo - SP\nQua 23 - thelordblackpub - Guarulhos - SP\n\nVEM COM A BLAY !!!" };
const base = { conta: "blaymorphed", nome: "Blaymorphed", cidade: "Santo André", uf: "SP" };
const datas = (b) => montarAgenda(b, [aviso, dezembro], "2026-12-14").map((s) => s.data);

test("regra antiga: o aviso solto criava o 17/12 que a Agenda de DEZEMBRO não tem", () => {
  assert.ok(datas(base).includes("2026-12-17"));
});

test("soAgenda: só as datas da Agenda de DEZEMBRO; bandas.json real já liga a flag na Blaymorphed", () => {
  assert.deepEqual(datas({ ...base, soAgenda: true }), ["2026-12-18", "2026-12-19", "2026-12-20", "2026-12-23"]);
  const { bandas } = JSON.parse(fs.readFileSync(new URL("../../media/agenda/bandas.json", import.meta.url)));
  assert.equal(bandas.find((b) => b.conta === "blaymorphed").soAgenda, true);
});
