// Monta a cena num dos quatro acabamentos: ?estilo=toon | pontos | papel | manga
import * as T from '/toon.js';
import { est, PALETAS, W, H, K } from './base.js';
import { quarto, moveis } from './quarto.js';
import { bruno } from './bruno.js';
import { mesa } from './mesa.js';
import { pontos, impresso, fibra } from './acabamento.js';
import { paletaManga, detalhes, pagina } from './manga.js';
PALETAS.manga = paletaManga();
const nome = new URLSearchParams(location.search).get('estilo') || 'toon';
const tela = Object.assign(document.createElement('canvas'), { width: W, height: H }); document.body.append(tela);
Object.assign(est, { nome, C: PALETAS[nome], tela, lw: { toon: 6.5, pontos: 7, papel: 2.6, manga: 5 }[nome] });
T.init(tela); T.frame(0, { amp: { toon: 1.7, pontos: 2.4, papel: .8, manga: .7 }[nome] });
const g = tela.getContext('2d');
quarto(() => {
  if (nome === 'manga') { pontos(g, { cor: '#1d4a66', passo: 11, ang: .785, d: (x, y) => Math.max(0, (900 - y) / 1250), y0: 200, y1: 1231 }); }
  if (nome === 'pontos') pontos(g, { cor: '#4a66b8', passo: 20, ang: .4, d: (x, y) => Math.max(0, Math.hypot((x - 555 * 1) / 620, (y - 930) / 900) - .22), y1: 1640 * K });
});
moveis(); bruno(); if (nome === 'manga') detalhes(); mesa();
if (nome === 'pontos') { pontos(g, { cor: '#e8574e', passo: 24, ang: 1.1, d: (x, y) => Math.max(0, (y - 1500) / 620) * .75, y0: 1530 }); impresso(g); }
if (nome === 'papel') fibra(g);
if (nome === 'manga') pagina(g);
document.title = 'pronto';
