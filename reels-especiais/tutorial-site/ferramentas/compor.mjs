// Gera index.html (HyperFrames) a partir de molde.html, da linha do tempo e das falas do roteiro.
import { readFileSync, writeFileSync } from 'node:fs';
import { RAIZ, falas } from './falas.mjs';
import { linha } from './tempos.mjs';
const L = linha(), F = falas(), f3 = (x) => (+x).toFixed(3);
// Segundo em que cada frase começa na fala da cena (medido no áudio; regravou a voz, medir de novo).
const FRASES = { 1: [0, 2.7, 4.6], 2: [0, 3.1], 3: [0, 4.85], 4: [0, 1.95, 6.8, 8.3], 5: [0, 1, 3.9], 6: [0], 7: [0, 2.75], 8: [0, 4.4], 9: [0, 2.5, 3.45, 4.65] };
// Legenda: frase em pedaços de até ~46 letras; dentro da frase, tempo proporcional ao tamanho.
const frases = (t) => t.match(/[^.?!:]+[.?!:]?/g).map((s) => s.trim()).filter(Boolean);
function pedacos(fr) {
  return [fr].flatMap(() => {
    const n = Math.ceil(fr.length / 46), alvo = fr.length / n, out = ['']; if (n === 1) return [fr];
    for (const p of fr.split(' ')) { if (out.at(-1).length >= alvo - 3 && out.length < n) out.push(''); out[out.length - 1] = `${out.at(-1)} ${p}`.trim(); }
    return out;
  });
}
let i = 0;
const legs = L.cenas.flatMap((c) => { const fs = frases(F[c.n]), ini = FRASES[c.n];
  if (fs.length !== ini.length) throw new Error(`cena ${c.n}: ${fs.length} frases e ${ini.length} tempos`);
  return fs.flatMap((fr, k) => { const ps = pedacos(fr), soma = ps.reduce((s, p) => s + p.length, 0), tot = (ini[k + 1] ?? c.fala) - ini[k]; let t = c.voz + ini[k];
  return ps.map((p) => { const d = tot * p.length / soma, h = `<div id="lg${i++}" class="leg clip" data-start="${f3(t)}" data-duration="${f3(d)}" data-track-index="20"><span>${p}</span></div>`; t += d; return h; }); }); }).join('\n      ');
// Apoio: [cena, início na cena, linha pequena, linha grande]
const AP = [[1, 0, '02/12/2005', 'Pacaembu'], [2, 0, 'comece por aqui', 'Link na bio'], [3, 0, 'Pearl Jam e Eddie', '25 shows'], [4, 0, 'quanto menor', 'Mais rara'],
  [5, 0, 'toque na ♪', 'Ouça o show'], [6, 0, 'inglês e português', 'Letra e tradução'], [7, 0, 'a história da música', 'Análise'], [8, 0, 'também na aba própria', 'Cifras e tabs']];
const apoio = AP.map(([n, s, k, t], j) => { const c = L.cenas[n - 1]; return `<section id="ap${j}" class="apoio clip" data-start="${f3(c.ini + s)}" data-duration="${f3(c.dur - s)}" data-track-index="10"><div class="k">${k}</div><div class="t">${t}</div></section>`; }).join('\n      ');
const clips = L.cenas.filter((c) => c.trechos.length).map((c) => `<video id="cv${c.n}" class="tela-v" src="assets/clipes/c${c.n}.mp4" data-start="${f3(c.ini)}" data-duration="${f3(c.dur)}" data-track-index="2" muted playsinline></video>`).join('\n        ');
const ondas = L.toques.map((_, j) => `<div class="onda" id="on${j}"></div>`).join('');
const mold = L.molduras.map((m, j) => `<div class="mold" id="mo${j}" style="left:${m.x - 4}px;top:${m.y - 4}px;width:${m.w + 8}px;height:${m.h + 8}px"></div>`).join('');
const fim = L.cenas.at(-1);
const V = { TOTAL: f3(L.total), CLIPS: clips, ONDAS: ondas, MOLD: mold, APOIO: apoio, LEGS: legs, FIM: f3(fim.ini), FIMD: f3(L.total - fim.ini), DADOS: JSON.stringify({ toques: L.toques, camera: L.camera, molduras: L.molduras, fim: fim.ini }) };
writeFileSync(RAIZ + 'index.html', readFileSync(RAIZ + 'ferramentas/molde.html', 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => V[k]));
console.log('index.html', L.total);
