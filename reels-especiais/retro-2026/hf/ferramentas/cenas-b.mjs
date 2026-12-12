// Cenas dos quadros ao final (blocos 4 a 10). Capas reais baixadas do IG (assets/ig/<id>.jpg, categorias.json).
import { readFileSync } from 'node:fs';
import { B, w, CONTAGEM, TOTAL, HF } from './tempo.mjs';
import { V, D, img, TAG, BIG, NUM, FLASH, SFX } from './prims.mjs';

const CAT = JSON.parse(readFileSync(`${HF}assets/ig/categorias.json`, 'utf8'));
const INV = Object.fromEntries(JSON.parse(readFileSync(`${HF}assets/ig/inventario.json`, 'utf8')).posts.map((p) => [p.id, p]));
const IG = (i) => `assets/ig/${i}.jpg`, C = (n) => `assets/clip/${n}.mp4`, A = (n) => `assets/arte/${n}.jpg`;
const achar = (cat, txt) => CAT[cat].find((i) => INV[i].legenda.includes(txt));
const leque = (ids, cls = 'leque') => ids.map((i, k) => `<div class="${cls} k${k}">${img(IG(i))}</div>`).join('');

export function quadros() {
  // Bloco 4: parede viva com as 93 cápsulas
  const b4 = B.b04;
  D(CAT.capsula.map((i) => img(IG(i), 'tij')).join(''), b4.ini, B.b05.ini, { cls: 'parede', in: 'fade', sobe: 0, sfx: ['whoosh', -12] });
  NUM(93, 'CÁPSULAS DO YOUTUBE', b4.ini + 0.05, B.b05.ini, { cls2: 'centro' });
  FLASH(b4.ini);

  // Bloco 5: vitrine Ato 1
  const b5 = B.b05, tShow = w('b05', 'rolou'), tDec = w('b05', 'bearer') - 0.1, tSom = w('b05', 'black') - 0.35;
  TAG('ESPECIAIS', b5.ini, tShow, { sfx: ['whoosh', -12] });
  D(img(A('montana'), 'card-img'), w('b05', 'montando'), tShow, { cls: 'card l0', in: 'right', sfx: ['papel', -9] });
  D(img(A('rodman'), 'card-img'), w('b05', 'rodman'), tShow, { cls: 'card l1', in: 'right', sfx: ['papel', -9] });
  D(img(A('desarmamento'), 'card-img'), w('b05', 'tourner'), tShow, { cls: 'card l2', in: 'right', sfx: ['papel', -9] });
  TAG('SHOW DA SEMANA', tShow, tDec, { sfx: ['whoosh', -12] });
  D(leque(CAT.show), tShow, tDec, { cls: 'fila6', filhos: { sel: '.leque', in: 'up', passo: 0.09 } });
  TAG('MÚSICA EM 4 DÉCADAS', tDec, tSom, { sfx: ['whoosh', -12] });
  D(img(IG(achar('decadas', 'Better Man')), 'card-img alto'), tDec, tSom, { cls: 'card', in: 'zoomout', kb: 1.05 });
  TAG('SOM X LETRA', tSom, B.b06.ini, { sfx: ['whoosh', -12] });
  const som = CAT.som; // Black, Better Man, Daughter, Jeremy
  D(`<div class="atras a1">${img(IG(som[3]))}</div><div class="atras a2">${img(IG(som[2]))}</div><div class="frente">${img(IG(som[0]))}</div>`, tSom, B.b06.ini, { cls: 'trio', in: 'pop', sfx: ['g1', -10] });

  // Bloco 6: vitrine Ato 2 (toda semana)
  const b6 = B.b06, tQ = w('b06', 'quiz') - 0.1, tT = w('b06', 'top') - 0.1, tR = w('b06', 'resum') - 0.1;
  BIG('TODA<br><em>SEMANA</em>', b6.ini, tQ, { in: 'pop', cls2: 'gigante' }); FLASH(b6.ini, 0.5);
  TAG('QUIZ DE QUARTA', tQ, tT, { sfx: ['whoosh', -12] });
  D(leque(CAT.quiz, 'q4'), tQ, tT, { cls: 'grade4', filhos: { sel: '.q4', passo: 0.07 } });
  TAG('TOP 5 DA SEMANA', tT, tR, { sfx: ['whoosh', -12] });
  D(img(IG(CAT.top5[1]), 'card-img alto'), tT, tR, { cls: 'card', in: 'zoomout', kb: 1.05 });
  TAG('RESUMÃO DE DOMINGO', tR, B.b07.ini, { sfx: ['whoosh', -12] });
  D(CAT.resumao.slice(-8).map((i) => img(IG(i), 'tij')).join(''), tR, B.b07.ini, { cls: 'parede p5', in: 'fade', filhos: { sel: 'img', in: 'pop', passo: 0.03 } });

  // Bloco 7: agenda e as 12 bandas
  const b7 = B.b07, t12 = w('b07', '12') - 0.1;
  const ag = [achar('agenda', 'AGENDA DA SEMANA'), achar('agenda', 'AGENDA EDDIE VEDDER COVER')];
  TAG('AGENDA DA SEMANA', b7.ini, t12, { sfx: ['whoosh', -12] });
  D(leque(ag, 'par'), b7.ini, t12, { cls: 'dupla', filhos: { sel: '.par', in: 'up', passo: 0.12 } });
  const nomes = JSON.parse(readFileSync(`${HF}../../../media/agenda/bandas.json`, 'utf8')).bandas.map((x) => x.nome);
  NUM(12, 'BANDAS TRIBUTO PELO PAÍS', t12, B.b08.ini, { cls2: 'topo' });
  D(nomes.map((x) => `<span>${x}</span>`).join(''), t12 + 0.3, B.b08.ini, { cls: 'bandas', track: 10, filhos: { sel: 'span', passo: 0.07 } });
  V(C('publico'), b7.ini, B.b08.ini, { cls: 'full borrado', ms: 1 });

  // Bloco 8: Hard to Imagine
  const b8 = B.b08, hti = CAT.hti[0];
  TAG('HARD TO IMAGINE', b8.ini, CONTAGEM, { cor: 'verde', sfx: ['g5', -9] });
  D(`<div class="atras a1 desf">${img(A('eddu'))}</div><div class="atras a2 desf">${img(A('rodrigo'))}</div><div class="frente">${img(IG(hti))}</div>`, b8.ini + 0.1, CONTAGEM, { cls: 'trio', in: 'zoomout' });
  D('<span>HISTÓRIAS REAIS DE FÃS</span>', w('b08', 'histórias'), CONTAGEM, { cls: 'chip', in: 'pop', track: 10 });
}

export function final() {
  // Contagem seca 3, 2, 1
  ['3', '2', '1'].forEach((n, i) => { const t = CONTAGEM + i * 0.5; D(`<div>${n}</div>`, t, t + 0.5, { cls: 'conta', in: 'stamp', track: 9, sfx: ['g9', -4 - i] }); });
  // Bloco 9: cortes rápidos de palco
  const b9 = B.b09, cortes = ['vermelho', 'eddie-chapeu', 'violao', 'noite2', 'lanternas', 'vermelho', 'violao', 'eddie-chapeu', 'noite2', 'lanternas'];
  const fim9 = B.b10.ini, passo = (fim9 - b9.ini) / cortes.length;
  cortes.forEach((c, i) => { const t = b9.ini + i * passo; V(C(c), t, t + passo, { ms: 0.3 + (i % 4) * 1.1, kb: 1.1, cls: 'full escuro' }); if (i) FLASH(t, 0.35); });
  BIG('2026<br><em>O EDDIE VEIO</em>', b9.ini, w('b09', 'quem'), { in: 'pop', cls2: 'gigante' });
  BIG('2027<br><em>QUEM SABE A BANDA INTEIRA?</em>', w('b09', 'quem'), w('b09', 'isso'), { in: 'stamp', cls2: 'gigante', sfx: ['g5', -8] });
  BIG('E SE NÃO VIER…', w('b09', 'isso'), w('b09', 'cada') - 0.05, { in: 'up' });
  BIG('A GENTE NOTICIA<br><em>CADA SEGUNDO</em>', w('b09', 'cada') - 0.05, fim9, { in: 'stamp', cls2: 'gigante', sfx: ['g9', -6] });

  // Bloco 10: devagar, só guitarra; fotos de fãs e as perguntas escritas no ritmo da fala
  const b10 = B.b10, tSelo = w('b10', 'tanto') - 0.3;
  const fotos = [['sp-6', w('b10', 'agora')], [null, w('b10', 'achou') - 0.3], ['eddu-3', w('b10', 'foi')], ['rodrigo-2', w('b10', 'deixe')], ['sp-5', tSelo]];
  let t = b10.ini;
  fotos.forEach(([f, fim], i) => { const src = f ? A(f) : IG(i === 1 ? CAT.hti[0] : CAT.show[0]);
    D(img(src, 'card-img'), t, fim, { cls: 'card lento', in: 'fade', kb: 1.08 }); t = fim; });
  V(C('lanternas'), b10.ini, TOTAL, { cls: 'full borrado', ms: 0 });
  const perg = [['OBRIGADO.', 'b10', 'obrigado'], ['O QUE VOCÊ ACHOU?', 'b10', 'achou'], ['FOI O QUE VOCÊ ESPERAVA?', 'b10', 'foi'], ['TEM ALGUMA IDEIA?', 'b10', 'tem'], ['CONTA NOS COMENTÁRIOS ↓', 'b10', 'deixe'], ['MANDA PRAQUELE AMIGO QUE AMA ESSA BANDA', 'b10', 'compartilhe']];
  perg.forEach(([txt, b, p, n], i) => { const a = w(b, p, typeof n === 'number' ? n : 0) - 0.1; const z = i < perg.length - 1 ? w(perg[i + 1][1], perg[i + 1][2], typeof perg[i + 1][3] === 'number' ? perg[i + 1][3] : 0) - 0.1 : tSelo;
    D(`<div>${txt}</div>`, a, z, { cls: 'pergunta', in: 'up', track: 9 }); });
  D(`${img('assets/arte/perfil.jpg', 'perfil')}<div class="arroba">@smufdpj</div><div class="dom">somaisumfadepearljam.com.br</div><div class="ate">ATÉ 2027</div>`, tSelo, TOTAL, { cls: 'selo-final', in: 'fade', filhos: { sel: '.selo-final > *', in: 'up', passo: 0.25 }, sfx: ['g1', -12] });
}
