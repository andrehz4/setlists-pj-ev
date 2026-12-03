// Filtro de estado da Agenda no celular (02/12/2026): `position:sticky` na regra base deixava o filtro (166 px) atrás do
// menu e em cima do show aberto por "Próximo show cover". No celular ele rola com a página; grudado só a partir de 900 px.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const css = fs.readFileSync(new URL("../agenda/agenda.css", import.meta.url), "utf8");
const ANTIGA = ".ag-filtro{position:sticky;top:0;z-index:5;min-width:0}";
const semMedia = (t) => t.replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "");
const grudaNoCelular = (t) => /\.ag-filtro\{[^}]*position:sticky/.test(semMedia(t));

test("regra antiga grudava o filtro no celular (prova do bug)", () => assert.equal(grudaNoCelular(ANTIGA), true));
test("no celular o filtro não gruda", () => assert.equal(grudaNoCelular(css), false));
test("em tela larga continua grudado", () => assert.match(css, /@media \(min-width:900px\)\{\.ag-filtro\{position:sticky/));
