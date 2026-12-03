// Episódio 4 (Agenda): tempos, câmera e textos. Formato dos campos explicado em ../tempos.mjs. Telas: ../grava-agenda.mjs.
// Uma versão só, abaixo de 60 s: serve pra story, destaque e reel. Sem aceleração: a voz já cabe.
export const ATRASO = 0.06, RESPIRO = 0.25, VEL = 1;
export const SOBRA = { 10: 0.5 };
export const TRECHOS = {
  1: [['lista', 0.3, 5.5, null]],
  2: [['abre', 0.3, 4.3, null]],
  3: [['proximo', 0.1, 0.1, 1.5], ['proximo', 0.1, 3.3, 4.7], ['proximo', 3.3, 3.3, null]],
  4: [['estado', 0.2, 5.3, null]],
  5: [['show', 0.1, 0.1, null]],
  6: [['post', 0, 2.8, 2.8], ['post', 2.8, 2.8, null]],
  7: [['eddie', 0.1, 0.1, null]],
  8: [['bandas', 0, 7.8, null]],
  9: [['oficial', 0.1, 0.1, 1], ['oficial', 0.1, 3.1, 4], ['oficial', 3.1, 3.1, null]],
};
export const CAMERA = {
  1: [[0, 195, 422, 1, 0], [2.6, 195, 422, 1.1, 0.6]],
  2: [[0, 195, 380, 1, 0], [0.5, 170, 300, 1.2, 0.5], [2.0, 195, 400, 1, 0.5]],
  3: [[0, 195, 422, 1, 0], [0.5, 195, 640, 1.15, 0.6], [3.2, 195, 300, 1.15, 0.6]],
  4: [[0, 195, 300, 1.12, 0], [2.6, 195, 422, 1, 0.5]],
  5: [[0, 195, 400, 1, 0], [0.4, 215, 395, 1.3, 0.5]],
  6: [[0, 215, 395, 1.3, 0]],
  7: [[0, 195, 400, 1, 0], [1.4, 215, 400, 1.3, 0.5]],
  8: [[0, 195, 500, 1.1, 0], [1.7, 195, 422, 1, 0.5]],
  9: [[0, 195, 500, 1.1, 0], [2.6, 195, 330, 1.1, 0.5]],
};
export const MOLDURAS = [[5, 0.9, 1.8, 88, 344, 100, 27], [5, 1.8, 2.6, 88, 378, 270, 19], [5, 2.6, 3.5, 88, 399, 96, 19], [5, 3.6, 6.2, 88, 427, 57, 23],
  [7, 2.3, 3.6, 216, 412, 106, 23], [7, 3.8, 5.7, 88, 441, 147, 23]];
// Segundo em que cada frase começa na fala (silencedetect). Regravou a voz, medir de novo.
export const FRASES = { 1: [0, 3.08], 2: [0], 3: [0, 2.83], 4: [0, 3.88], 5: [0, 3.54], 6: [0], 7: [0, 1.56, 3.64], 8: [0, 2.12], 9: [0], 10: [0, 2.2, 3.34, 4.31] };
export const AP = [[1, 0, 'perto de você', 'Pearl Jam ao vivo'], [2, 0, 'do lado de Notícias', 'Toque em Agenda'], [3, 0, 'direto na data', 'O próximo show'], [4, 0, 'só o que é perto', 'Filtre o estado'],
  [5, 0, 'em cada show', 'Quem, onde e quando'], [6, 0, 'antes de sair de casa', 'Confirme no post'], [7, 0, 'procure a etiqueta', 'Tributo ao Eddie'], [8, 0, 'foto, história e Instagram', 'Conheça as bandas'], [9, 0, 'quando for anunciada', 'Turnê oficial']];
export const TITULO = 'Agenda', PERGUNTA = 'Qual banda toca na sua cidade?', GRAV = 'agenda-ep/';
export const FXA = 'Black · Alive · Jeremy · Even Flow · Daughter · Better Man · Corduroy · Animal · Porch · Once · Release', FXB = 'Society · Guaranteed · Rise · Hard Sun · Far Behind · Long Nights · No Ceiling · Tuolumne · Given to Fly · Yellow Ledbetter';
