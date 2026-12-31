import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { naRaiz } from "../config.mjs";
import { gerarTexto, montar, SAIDA } from "./gerar.mjs";
import "../../forum-js/shows-que-fui.js";

const { shows } = JSON.parse(fs.readFileSync(naRaiz(SAIDA), "utf8"));
const { filtrar } = globalThis.ShowsQueFui;

test("shows-carreira.json em dia com as fontes (rode scripts/forum-shows/gerar.mjs)", () => {
  assert.equal(fs.readFileSync(naRaiz(SAIDA), "utf8"), gerarTexto());
});
test("regressão: 2005 tinha só o Pacaembu de 02/12; agora tem a turnê latina inteira", () => {
  assert.equal(filtrar(shows, { ano: "2005" }).filter((s) => s.date >= "2005-11-22").length, 12);
  assert.equal(filtrar(shows, { busca: "porto alegre 2005" })[0].venue, "Gigantinho");
});
test("regressão: 11/11/2011 foi no Zequinha, em Porto Alegre", () => {
  const s = shows.find((x) => x.id === "pj-2011-11-11");
  assert.match(s.venue, /Zequinha/);
  assert.match(s.city, /Porto Alegre/);
});
test("ids únicos e todo show do acervo continua com o mesmo id (marcas antigas valem)", () => {
  const ids = new Set(shows.map((s) => s.id));
  assert.equal(ids.size, shows.length);
  for (const s of JSON.parse(fs.readFileSync(naRaiz("media/shows.json"), "utf8")).shows) assert.ok(ids.has(s.id), s.id);
});
test("dois shows no mesmo dia ganham ids diferentes; repetido e sem local saem", () => {
  const b = (id, venue) => ({ id, artist: "Pearl Jam", eventDate: "11-12-1991", venue, city: "Dallas", country: "United States" });
  const r = montar([b("a", "Trees"), b("b", "Bronco Bowl"), b("c", "Trees"), b("d", null)], []);
  assert.deepEqual(r.map((s) => s.id), ["pj-1991-12-11", "pj-1991-12-11-b"]);
  assert.equal(r[0].city, "Dallas, EUA");
});
test("busca ignora acento, aceita data brasileira e filtra os marcados", () => {
  assert.ok(filtrar(shows, { busca: "sao paulo 03/12/2005" }).length === 1);
  assert.equal(filtrar(shows, { soMarcados: true }, new Set(["pj-2005-12-03"])).length, 1);
});
