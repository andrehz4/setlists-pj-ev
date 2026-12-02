// Bug (02/12/2026): M e S da mesa da TAB só gravavam playbackInfo.isMute e redesenhavam a partitura. O alphaTab não lê
// isMute depois de carregar, então o som continuava. Agora tabs/mesa-som.js fala com o sintetizador.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { naRaiz } from "../config.mjs";

const criarMesaSom = new Function(`${readFileSync(naRaiz("tabs/mesa-som.js"), "utf8")}; return criarMesaSom;`)();

// Sintetizador de mentira com a regra do alphaTab 1.8.2: cala se o canal está mudo, ou se há solo e não é ele.
function sintetizador(canais) {
  const mudos = new Set(), solos = new Set();
  const troca = (conj, on, c) => (on ? conj.add(c) : conj.delete(c));
  return {
    score: { tracks: canais.map((c) => ({ playbackInfo: { primaryChannel: c, isMute: false } })) },
    changeTrackMute: (ts, on) => ts.forEach((i) => troca(mudos, on, canais[i])),
    changeTrackSolo: (ts, on) => ts.forEach((i) => troca(solos, on, canais[i])),
    renderTracks() {},
    soando: () => canais.flatMap((c, i) => (mudos.has(c) || (solos.size && !solos.has(c)) ? [] : [i])),
  };
}
function montar(canais = [0, 1, 2]) {
  const api = sintetizador(canais), mesa = criarMesaSom(canais.length);
  const faz = (acao, ...args) => { mesa[acao](...args); mesa.aplicar(api); return api.soando(); };
  return { api, mesa, faz };
}

test("prova do bug: o código antigo (isMute + renderTracks) não cala ninguém", () => {
  const { api } = montar();
  api.score.tracks.forEach((t) => { t.playbackInfo.isMute = true; });
  api.renderTracks([]);
  assert.deepEqual(api.soando(), [0, 1, 2]);
});

test("M em todos dá silêncio e tirar o M devolve", () => {
  const { faz } = montar();
  faz("alternarMudo", 0); faz("alternarMudo", 1);
  assert.deepEqual(faz("alternarMudo", 2), []);
  assert.deepEqual(faz("alternarMudo", 1), [1]);
});

test("S deixa só um, troca de S passa pro outro, tirar o S devolve todos", () => {
  const { faz } = montar();
  assert.deepEqual(faz("alternarSolo", 1), [1]);
  assert.deepEqual(faz("alternarSolo", 2), [2]);
  assert.deepEqual(faz("alternarSolo", 2), [0, 1, 2]);
});

test("mudo e solo juntos: o mudo dos outros sobrevive ao solo, e M no solado cala", () => {
  const { faz, mesa } = montar();
  faz("alternarMudo", 0);
  assert.deepEqual(faz("alternarSolo", 1), [1]);
  assert.deepEqual(faz("alternarMudo", 1), []);
  faz("alternarMudo", 1);
  assert.deepEqual(faz("alternarSolo", 1), [1, 2]);
  assert.equal(mesa.mudo(0), true);
});

test("S em quem estava mudo faz soar e apaga o M dele", () => {
  const { faz, mesa } = montar();
  [0, 1, 2].forEach((i) => faz("alternarMudo", i));
  assert.deepEqual(faz("alternarSolo", 2), [2]);
  assert.equal(mesa.mudo(2), false);
});

test("checkbox com solo ligado: soma ao que está soando e encerra o solo", () => {
  const { faz, mesa } = montar();
  faz("alternarSolo", 1);
  assert.deepEqual(faz("ligar", 0, true), [0, 1]);
  assert.equal(mesa.emSolo(1), false);
  assert.deepEqual(faz("ligar", 1, false), [0]);
});

test("canal MIDI dividido: calar um integrante não cala quem divide o canal e deve soar", () => {
  assert.ok(montar([9, 0, 9]).faz("alternarMudo", 2).includes(0));
  assert.ok(montar([9, 0, 9]).faz("alternarSolo", 0).includes(0));
});

test("o que a mesa vê bate com o que o sintetizador toca, em toda sequência de 3 toques", () => {
  const passos = [0, 1, 2].flatMap((i) =>
    [["alternarMudo", i], ["alternarSolo", i], ["ligar", i, true], ["ligar", i, false]]);
  for (const a of passos) for (const b of passos) for (const c of passos) {
    const { faz, mesa } = montar();
    faz(...a); faz(...b);
    assert.deepEqual(faz(...c), [0, 1, 2].filter(mesa.soa), JSON.stringify([a, b, c]));
  }
});

test("index.html carrega e usa a mesa, e não voltou pro isMute", () => {
  const html = readFileSync(naRaiz("index.html"), "utf8");
  assert.match(html, /<script src="tabs\/mesa-som\.js"><\/script>/);
  assert.match(html, /criarMesaSom\(tracks\.length\)/);
  assert.match(html, /\['m', 'alternarMudo'\], \['s', 'alternarSolo'\]/);
  assert.doesNotMatch(html, /playbackInfo\.isMute\s*=/);
});
