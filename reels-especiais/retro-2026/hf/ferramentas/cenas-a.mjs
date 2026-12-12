// Cenas da abertura ao site (blocos 0 a 3B). Tempos ancorados na fala: w(bloco, palavra).
import { B, w } from './tempo.mjs';
import { V, D, img, TAG, BIG, NUM, FLASH, SFX } from './prims.mjs';

const C = (n) => `assets/clip/${n}.mp4`, S = (n) => `assets/site/${n}.mp4`, A = (n) => `assets/arte/${n}.jpg`;

export function abertura() {
  // Bloco 0: cortes secos de palco com moldura, "QUE ANO." e o carimbo RETRÔ 2026
  const cortes = [['eddie-chapeu', 1], ['vermelho', 0.5], ['lanternas', 1], ['violao', 2], ['noite2', 1]];
  const passo = 0.5; let t = 0;
  cortes.forEach(([c, ms], i) => { V(C(c), t, t + passo, { cls: 'full moldura', ms, kb: 1.12 }); if (i) FLASH(t, 0.6); SFX.push([t, 'g1', -16]); t += passo; });
  V(C('eddie-chapeu'), t, B.b01.ini, { ms: 3, kb: 1.1, cls: 'full escuro' }); FLASH(t);
  D(img(A('guitarra-7'), 'card-img'), t + 0.05, B.b01.ini, { cls: 'card mini', in: 'pop', track: 6 });
  BIG('QUE ANO.', w('b00', 'que'), w('b00', 'pra'), { in: 'pop', cls2: 'gigante' });
  BIG('PRA QUEM RESPIRA<br><em>PEARL JAM</em>', w('b00', 'pra'), t, { in: 'up' });
  D('<div class="r1">RETRÔ</div><div class="r2">2026</div>', t, B.b01.ini, { cls: 'retro', in: 'stamp', track: 9, sfx: ['g9', -6] });

  // Bloco 1: Ibirapuera ao vivo
  const b1 = B.b01, meio = w('b01', '2');
  V(C('lanternas'), b1.ini, meio, { ms: 0.5, kb: 1.08 }); FLASH(b1.ini);
  V(C('violao'), meio, w('b01', '15'), { ms: 0.2, kb: 1.08 }); FLASH(meio, 0.5);
  V(C('vermelho'), w('b01', '15'), B.b02.ini, { ms: 2, kb: 1.06, cls: 'full escuro' });
  BIG('EDDIE VEDDER<br><em>NO IBIRAPUERA</em>', w('b01', 'ed'), meio, { in: 'up', cls2: 'baixo' });
  TAG('● COBERTURA AO VIVO', w('b01', 'cobertura') - 0.1, B.b02.ini, { cor: 'amarela', sfx: ['whoosh', -14] });
  BIG('2 DIAS', meio, w('b01', '15'), { in: 'pop', cls2: 'baixo' });
  D('<div class="n">15</div><div class="s">ESPECIAIS</div>', w('b01', '15'), B.b02.ini, { cls: 'selo', in: 'stamp', track: 9, sfx: ['g5', -7] });

  // Bloco 2: a guitarra verde é brasileira (slides reais do carrossel de 23/11)
  const b2 = B.b02;
  V(C('eddie-chapeu'), b2.ini, B.b03a.ini, { ms: 2.5, cls: 'full borrado' });
  D(img(A('guitarra-1'), 'card-img'), b2.ini, w('b02', 'looking'), { cls: 'card', in: 'zoomout', kb: 1.06, sfx: ['whoosh', -14] });
  D(img(A('guitarra-7'), 'card-img'), w('b02', 'looking'), w('b02', 'brasileu'), { cls: 'card', in: 'right', kb: 1.05, sfx: ['papel', -10] });
  D(img(A('guitarra-5'), 'card-img'), w('b02', 'brasileu'), w('b02', 'feita'), { cls: 'card', in: 'right', kb: 1.05, sfx: ['papel', -10] });
  D(img(A('guitarra-2'), 'card-img'), w('b02', 'feita'), B.b03a.ini, { cls: 'card', in: 'right', kb: 1.05, sfx: ['papel', -10] });
  TAG('A GUITARRA VERDE', b2.ini + 0.2, w('b02', 'brasileu'));
  TAG('BRAZILCASTER 🇧🇷', w('b02', 'brasileu'), B.b03a.ini, { cor: 'verde', sfx: ['g1', -10] });
}

export function site() {
  // Bloco 3A: notícias, letras e Timeline no celular, com rótulo no topo e número grande embaixo
  const a = B.b03a, t227 = w('b03a', '227') - 0.15, tTl = w('b03a', 'timeline') - 0.5;
  V(S('noticias'), a.ini, t227, { cls: 'phone', in: 'up', ms: 0.3, sfx: ['whoosh', -12] });
  TAG('NOTÍCIAS', a.ini + 0.1, t227);
  D('somaisumfadepearljam.com.br', a.ini + 0.3, t227, { cls: 'dominio', in: 'up' });
  NUM(670, 'EM PORTUGUÊS', w('b03a', '670'), t227, { cls2: 'baixo' });
  D('<span>281 NO FEED</span>', w('b03a', 'notícias') + 0.4, t227, { cls: 'chip', in: 'pop', track: 10 });
  V(S('letra'), t227, tTl, { cls: 'phone', ms: 2.2 }); FLASH(t227, 0.5);
  TAG('LETRAS • 227 MÚSICAS', t227, tTl, { sfx: ['whoosh', -14] });
  NUM(227, 'TRADUZIDAS E INTERPRETADAS', t227 + 0.15, tTl, { cls2: 'baixo' });
  V(S('timeline'), tTl, B.b03b.ini, { cls: 'phone', ms: 1.5 }); FLASH(tTl, 0.5);
  TAG('TIMELINE', tTl, B.b03b.ini, { sfx: ['whoosh', -14] });
  NUM(25, 'SHOWS NO BRASIL', w('b03a', '25'), B.b03b.ini, { cls2: 'baixo' });
  D('<span>DE 2005 A 2026 • SETLIST COMPLETO</span>', w('b03a', 'shows') + 0.2, B.b03b.ini, { cls: 'chip', in: 'pop', track: 10 });

  // Bloco 3B: Cifras e Tabs com som, fórum, gerador, flash das seções e os stories
  const b = B.b03b, tDa = w('b03b', 'dá'), tBat = w('b03b', 'baterista') - 0.2, tFor = w('b03b', 'tem', 1);
  const tGer = w('b03b', 'gerador') - 0.1, tGrade = tGer + 0.8, tSt = tGrade + 1.5;
  V(S('cifras-play'), b.ini, tDa, { cls: 'phone', ms: 2, in: 'up' });
  TAG('CIFRAS & TABS', b.ini, tBat, { sfx: ['whoosh', -12] });
  V(S('tab-solo'), tDa, tBat, { cls: 'phone', ms: 3 }); FLASH(tDa, 0.4);
  D('<span>🎸 SÓ O BAIXO DO JEFF</span>', w('b03b', 'baixa') - 0.1, tBat, { cls: 'chip alto', in: 'pop', track: 10, sfx: ['toque', -8] });
  V(S('tab-bateria'), tBat, tFor, { cls: 'phone', ms: 4 }); FLASH(tBat, 0.4);
  D('<span>🥁 O BATERISTA DE CADA FASE</span>', tBat + 0.1, tFor, { cls: 'chip alto', in: 'pop', track: 10, sfx: ['toque', -8] });
  V(S('forum'), tFor, tGer, { cls: 'phone', ms: 0.6 }); FLASH(tFor, 0.4);
  TAG('FÓRUM • TÓPICOS SEMANAIS', tFor, tGer, { sfx: ['whoosh', -14] });
  V(S('gerador'), tGer, tGrade, { cls: 'phone', ms: 0.4 }); FLASH(tGer, 0.4);
  TAG('GERADOR DE SETLIST', tGer, tGrade, { sfx: ['whoosh', -14] });
  // Grade com as outras seções (6 telas pequenas, nome em cima de cada uma)
  const secs = [['ranking', 'RANKING'], ['rarity', 'RARIDADES'], ['deep', 'DEEP'], ['gallery', 'GALERIA'], ['highlights', 'DESTAQUES'], ['banda', 'BANDA']];
  secs.forEach(([s, nome], i) => V(S(s), tGrade, tSt, { cls: `phone mini m${i}`, ms: 0.8, in: 'pop', atraso: i * 0.06 }));
  D(secs.map(([, nome], i) => `<span class="m${i}">${nome}</span>`).join(''), tGrade, tSt, { cls: 'grade-nomes', track: 10, filhos: { sel: 'span', passo: 0.06 } });
  SFX.push([tGrade, 'whoosh', -12]);
  // Stories: tira vertical acelerada
  ['timeline', 'cifras', 'tab', 'agenda'].forEach((s, i) => V(C('story-' + s), tSt, B.b04.ini, { cls: `story s${i}`, ms: 0.5, in: 'up', atraso: i * 0.08 }));
  NUM(183, 'DIAS DE STORIES', w('b03b', '1803'), B.b04.ini, { cls2: 'baixo' });
}
