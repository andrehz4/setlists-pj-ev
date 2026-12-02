// Bugs (02/12/2026): o aviso do LOOP da TAB cobria a tela com véu e desfoque, e não dava pra ver a nota na hora de marcar
// o trecho; e a barra "Tracks" mostrava o nome cru do arquivo na bateria (Dave Abruzzese), diferente do card e da mesa.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { naRaiz } from "../config.mjs";

const ler = (p) => readFileSync(naRaiz(p), "utf8");
const html = ler("index.html");
const cobre = (css) => /backdrop-filter|background:|top:\s*0/.test(css);

test("aviso do LOOP não cobre a partitura", () => {
  assert.ok(cobre("top: 0; background: rgba(26, 22, 17, 0.55); backdrop-filter: blur(4px);"), "prova do erro antigo");
  const regra = ler("css/app.css").match(/\n\.alphatab-loop-overlay \{([^}]*)\}/)[1];
  assert.ok(!cobre(regra), "sem véu, sem desfoque, sem ocupar a tela");
  assert.match(regra, /bottom: 0/);
  assert.match(regra, /pointer-events: none/);
});

test("Tracks e braço mostram o mesmo baterista do card e da mesa; os outros seguem o arquivo", () => {
  const fatia = (de, ate) => html.slice(html.indexOf(de), html.indexOf(ate, html.indexOf(de)));
  const nome = new Function("faixa", "disco", `const _discoIdDaMusica = () => disco;
    ${ler("tabs/bateristas.js")}
    ${fatia("function _inferTrackKind(", "// Bind do master slider")}
    ${fatia("function _nomeDaFaixa(", "function _inferTrackMember(")}
    return _nomeDaFaixa(faixa, 0, "x");`);
  const bateria = { name: "Dave Abruzzese", staves: [{ isPercussion: true, tuning: [] }], playbackInfo: { primaryChannel: 9 } };
  assert.equal(nome(bateria, "vs"), "Dave Abbruzzese");
  assert.equal(nome(bateria, "ten"), "Dave Krusen");
  const mike = { name: "Mike McCready", staves: [{ tuning: [64, 59, 55, 50, 45, 40] }], playbackInfo: { primaryChannel: 1 } };
  assert.equal(nome(mike, "ten"), "Mike McCready");
  assert.equal(html.match(/_nomeDaFaixa\(t(rack)?, /g).length, 3, "definição, Tracks e braço");
});
