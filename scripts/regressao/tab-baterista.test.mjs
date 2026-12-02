// Bug (02/12/2026): a mesa da TAB mostrava Matt Cameron em toda bateria (Dissident é do Dave Abbruzzese) e o card de cima
// dizia "FAIXA / instrumental". Agora tabs/bateristas.js decide pelos dois.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { naRaiz } from "../config.mjs";

const ler = (p) => readFileSync(naRaiz(p), "utf8");
const { bateristaDaFaixa, BATERISTAS } = new Function(`${ler("tabs/bateristas.js")}; return { bateristaDaFaixa, BATERISTAS };`)();
const ALBUMS = new Function(`${ler("dados/albums.js")}; return ALBUMS;`)();
const html = ler("index.html");

// Roda as funções reais do index.html que montam o card e a mesa, com um DOM mínimo.
const fatia = (de, ate) => html.slice(html.indexOf(de), html.indexOf(ate, html.indexOf(de)));
const montarTela = new Function("faixas", "songKey", `
  const _activeAlphaTabApi = null, _MIXER_ICONS = {}, PJ_MEMBERS = [{ id: 'matt', photo: 'media/band/web/matt.jpg' }];
  const _setupMasterMixer = () => {}, SONG_TO_ALBUM = {};
  ${ler("dados/albums.js")}
  ALBUMS.forEach(a => a.songs.forEach(s => { if (!SONG_TO_ALBUM[s]) SONG_TO_ALBUM[s] = a; }));
  ${ler("tabs/bateristas.js")}
  ${fatia("function _lyricsNorm(", "// ── Render bilíngue")}
  ${fatia("function _inferTrackMeta(", "// Reflete o estado da mesa")}
  ${fatia("function _populateVoicePicker(", "// ===== MIXER ASIDE")}
  ${fatia("function _inferTrackKind(", "// Bind do master slider")}
  const el = () => ({ innerHTML: '', querySelectorAll: () => [], querySelector: () => null, classList: { add() {} }, closest: () => null });
  const card = el(), lista = el(), mesa = { ...el(), querySelector: (s) => (s === '.mixer-tracks' ? lista : null) };
  _populateVoicePicker(card, faixas, _discoIdDaMusica(songKey));
  _populateMixer(mesa, faixas, _discoIdDaMusica(songKey));
  return { card: card.innerHTML, mesa: lista.innerHTML };
`);
const bateria = (name) => [{ name, staves: [{ isPercussion: true, tuning: [] }], playbackInfo: { primaryChannel: 9 } }];

test("prova do bug: a regra antiga dava Matt pra qualquer bateria e o card não reconhecia o Dave", () => {
  const antigoMembro = (nome, kind) => (/matt|cameron|drum|bater|percuss/i.test(nome) || kind === "drums" ? "Matt Cameron" : null);
  assert.equal(antigoMembro("Dave Abruzzese", "drums"), "Matt Cameron");
  assert.doesNotMatch("dave abruzzese", /drum|bater|matt|cameron/);
});

test("nome na faixa do arquivo manda, com as grafias que existem nos arquivos", () => {
  const casos = { "Dave Abruzzese": "Dave Abbruzzese", "Dave Abruzzesse": "Dave Abbruzzese", "Abbruzzese Drums": "Dave Abbruzzese",
    "Dave Krussen": "Dave Krusen", "Dave Krusen": "Dave Krusen", "Jack Irons": "Jack Irons",
    "Matt Chamberlain": "Matt Chamberlain", "Matt Cameron": "Matt Cameron" };
  for (const [faixa, certo] of Object.entries(casos)) assert.equal(bateristaDaFaixa(faixa, "lostdogs").label, certo);
});

test("sem nome na faixa, vale o disco; raridade, cover, Eddie solo e desconhecido ficam só Bateria", () => {
  const certo = { ten: "Dave Krusen", vs: "Dave Abbruzzese", vitalogy: "Dave Abbruzzese", nocode: "Jack Irons", yield: "Jack Irons" };
  const semNome = ["lostdogs", "intowild", "ukulele", "earthling", "covers", "misc"];
  for (const { id } of ALBUMS) {
    assert.equal(bateristaDaFaixa("Percussion", id).label, semNome.includes(id) ? "Bateria" : certo[id] || "Matt Cameron", id);
  }
  assert.equal(bateristaDaFaixa("Drums", null).label, "Bateria");
});

test("Ten: arquivo com o nome do Abbruzzese mostra Krusen, quem gravou o disco; nos outros discos o nome vale", () => {
  // Prova do erro antigo: Black, Jeremy, Garden e Why Go mostravam Abbruzzese porque o nome do arquivo mandava.
  for (const musica of ["black", "jeremy", "garden", "why go"]) {
    const { card, mesa } = montarTela(bateria("Dave Abruzzese"), musica);
    for (const tela of [card, mesa]) { assert.match(tela, /Dave Krusen/, musica); assert.doesNotMatch(tela, /Abbruzzese/, musica); }
  }
  assert.equal(bateristaDaFaixa("Dave Abruzzese", "vs").label, "Dave Abbruzzese");
});

test("foto do Matt só pro Matt, e toda foto citada existe", () => {
  for (const b of Object.values(BATERISTAS).filter((x) => x.id !== "matt")) {
    assert.equal(typeof b.foto, "string", b.label);
    assert.doesNotMatch(b.foto, /matt/);
    if (b.foto) assert.ok(existsSync(naRaiz(b.foto)), b.foto);
  }
});

test("card e mesa do index.html concordam", () => {
  const casos = [["dissident", "Dave Abruzzese", "Dave Abbruzzese"], ["once", "Percussion", "Dave Krusen"],
    ["in hiding", "Jack Irons", "Jack Irons"], ["wishlist", "Drums", "Jack Irons"], ["brain of j.", "Percussion", "Jack Irons"],
    ["the fixer", "Drums", "Matt Cameron"], ["brother", "Percussion", "Bateria"], ["long nights", "Percussioni", "Bateria"]];
  for (const [musica, faixa, certo] of casos) {
    const { card, mesa } = montarTela(bateria(faixa), musica);
    assert.ok(card.includes(`voice-tab-label">${certo}<`), `card de ${musica}`);
    assert.ok(mesa.includes(`mixer-track-name" title="${certo}"`), `mesa de ${musica}`);
    assert.doesNotMatch(card, />Faixa</);
    assert.equal(/matt\.jpg/.test(card), certo === "Matt Cameron", `foto no card de ${musica}`);
    assert.equal(/matt\.jpg/.test(mesa), certo === "Matt Cameron", `foto na mesa de ${musica}`);
    assert.equal(/data-has-photo/.test(card), certo !== "Bateria");
  }
});
