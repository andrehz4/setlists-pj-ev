// Episódio 2 (Cifras): tempos, câmera e textos. Formato dos campos explicado em ../tempos.mjs. Telas: ../grava-cifras.mjs.
// Uma versão só, já abaixo de 60 s: serve pra story, destaque e reel.
export const ATRASO = 0.06, RESPIRO = 0.25, VEL = 1.04;
export const SOBRA = { 4: 0.9, 11: 0.4 }; // cena 4: a cifra tocando sozinha
export const TRECHOS = {
  1: [['lista', 0.9, 3.0, 2.0], ['lista', 4.6, 5.8, null]],
  2: [['lista', 5.8, 10.3, null]],
  3: [['lista', 11.6, 13.7, 2.5], ['lista', 13.9, 16.4, null]],
  4: [['play', 0.9, 0, 2.6, 0.5], ['play', 6.3, 0, null, 0.6]],
  5: [['instrumentos', 0.2, 2.4, 2.3], ['instrumentos', 2.9, 4.6, null]],
  6: [['acorde', 0.1, 0, null, 0.9]],
  7: [['visual', 1.4, 0, null, 0.45]],
  8: [['loop', 0.2, 2.2, 2.6], ['loop', 2.5, 5.9, null]],
  9: [['metronomo', 0.6, 0, 2.25, 0.4], ['batida', 1.2, 2.5, 4.55], ['batida', 2.7, 5.0, null]],
  10: [['versoes', 1.0, 3.3, 2.2], ['letra', 1.3, 2.9, 3.35], ['letra', 3.3, 4.9, 4.4], ['letra', 5.3, 7.0, null]],
};
export const CAMERA = {
  1: [[0, 195, 250, 1, 0], [2.0, 195, 330, 1.12, 0.6]],
  2: [[0, 195, 330, 1.12, 0]],
  3: [[0, 195, 250, 1.12, 0], [2.8, 195, 300, 1, 0.4]],
  4: [[0, 195, 250, 1, 0], [0.9, 195, 290, 1, 0.3]],
  5: [[0, 195, 300, 1.12, 0]],
  6: [[0, 130, 560, 1.15, 0], [1.6, 90, 600, 1.8, 0.6]],
  7: [[0, 195, 500, 1.1, 0]],
  8: [[0, 195, 640, 1.15, 0], [3.5, 195, 270, 1, 0.45], [5.4, 195, 640, 1.15, 0.45]],
  9: [[0, 195, 640, 1.15, 0], [2.25, 150, 383, 1.5, 0], [4.55, 195, 520, 1, 0.3]],
  10: [[0, 195, 250, 1.1, 0], [2.2, 195, 290, 1, 0]],
};
export const MOLDURAS = [[9, 2.4, 4.4, 29, 363, 221, 39]];
// Segundo em que cada frase começa na fala (silencedetect). Regravou a voz, medir de novo.
export const FRASES = { 1: [0, 1.25], 2: [0], 3: [0, 2.55], 4: [0, 1.1], 5: [0, 1.55], 6: [0, 1.6], 7: [0], 8: [0, 1.33, 3.05, 4.34], 9: [0, 2.3, 4.65], 10: [0, 2.2], 11: [0, 2.27, 3.43, 4.39] };
export const AP = [[1, 0, 'toque pra aprender', '191 cifras'], [2, 0, 'do Ten ao Dark Matter', '12 discos'], [3, 0, 'pelo nome ou álbum', 'Busque a música'], [4, 0, 'dê o play', 'A cifra toca'],
  [5, 0, 'violão, ukulele e piano', '3 instrumentos'], [6, 0, 'esqueceu?', 'Toque no acorde'], [7, 0, 'visualizador', 'Veja os dedos'], [8, 0, 'velocidade e loop', 'Sem pressa'],
  [9, 0, 'metrônomo e setas', 'Tempo e batida'], [10, 0, 'letra, tradução, análise', 'Tudo junto']];
export const TITULO = 'Cifras', PERGUNTA = 'Qual você vai tocar primeiro?', GRAV = 'cifras-ep/';
export const FXA = 'Black · Alive · Daughter · Better Man · Corduroy · Nothingman · Wishlist · Given to Fly · Just Breathe · Sirens · Elderly Woman', FXB = 'Yellow Ledbetter · Even Flow · Jeremy · Off He Goes · Low Light · Guaranteed · Society · Rise · Hard Sun · Release · Once';
