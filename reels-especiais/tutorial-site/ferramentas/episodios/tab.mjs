// Episódio 3 (TAB): tempos, câmera e textos. Formato dos campos explicado em ../tempos.mjs. Telas: ../grava-tab.mjs.
// Uma versão só, abaixo de 60 s: serve pra story, destaque e reel.
export const ATRASO = 0.06, RESPIRO = 0.25, VEL = 1.04;
export const SOBRA = { 4: 0.5, 6: 0.4, 7: 1.9, 8: 0.3, 11: 0.2 }; // a banda, a bateria e o baixo soando sem voz por cima
export const TRECHOS = {
  1: [['lista', 0.3, 5.2, null]],
  2: [['lista', 7.2, 9.0, 1.7], ['lista', 11.0, 13.4, null]],
  3: [['musicos', 0.1, 0.1, null]],
  4: [['play', 1.0, 0, null, 0.5]],
  5: [['braco', 2.0, 0, null, 0.45]],
  6: [['bateria', 0.7, 0, null, 0.65]],
  7: [['solo', 0.9, 0, 3.7, 0.6], ['solo', 8.2, 0, null, 0.85]],
  8: [['mudo', 0.8, 0, null, 0.6]],
  9: [['volume', 1.0, 0, null, 0.5]],
  10: [['treino', 0.9, 3.0, 2.5], ['treino', 3.1, 4.3, 3.1], ['treino', 5.0, 9.0, 4.4], ['treino', 9.3, 11.0, null]],
};
export const CAMERA = {
  1: [[0, 195, 250, 1, 0], [2.0, 195, 330, 1.12, 0.6]],
  2: [[0, 195, 400, 1, 0], [1.7, 195, 300, 1.1, 0.4]],
  3: [[0, 195, 440, 1, 0], [2.1, 195, 320, 1.1, 0.4], [3.8, 195, 600, 1.1, 0.5]],
  4: [[0, 195, 200, 1.12, 0], [0.9, 195, 330, 1, 0.5]],
  5: [[0, 195, 600, 1.1, 0], [0.8, 195, 625, 1.2, 0.6]],
  6: [[0, 195, 600, 1.1, 0], [1.6, 190, 600, 1.3, 0.5]],
  7: [[0, 195, 300, 1.12, 0], [3.7, 195, 400, 1, 0.4], [5.0, 140, 490, 1.45, 0.6]],
  8: [[0, 195, 420, 1.12, 0]],
  9: [[0, 195, 420, 1.12, 0], [0.4, 130, 420, 1.4, 0.4]],
  10: [[0, 195, 600, 1.1, 0], [2.5, 195, 560, 1, 0.3], [4.4, 195, 600, 1.1, 0.3]],
};
export const MOLDURAS = [[3, 2.2, 2.95, 14, 199, 362, 124], [3, 3.0, 3.7, 14, 332, 362, 124], [3, 3.8, 4.5, 14, 464, 362, 124], [3, 4.65, 6.5, 14, 596, 362, 124]];
// Segundo em que cada frase começa na fala (silencedetect). Regravou a voz, medir de novo.
export const FRASES = { 1: [0, 2.05], 2: [0, 2.81], 3: [0, 2.16], 4: [0, 1.08], 5: [0], 6: [0, 1.68], 7: [0, 2.28], 8: [0, 1.54], 9: [0], 10: [0, 1.33], 11: [0, 2.32, 3.48, 4.54] };
export const AP = [[1, 0, 'elas tocam no site', '119 tabs'], [2, 0, 'da cifra pra tablatura', 'Toque em TAB'], [3, 0, 'cada um na sua parte', 'A banda separada'], [4, 0, 'dê o play', 'A tab toca'],
  [5, 0, 'braço aceso', 'Veja os dedos'], [6, 0, 'prato, caixa e bumbo', 'Até bateria'], [7, 0, 'aperte o S', 'Só o baixo'], [8, 0, 'aperte o M', 'Toque com a banda'],
  [9, 0, 'volume por músico', 'Você faz a mixagem'], [10, 0, 'velocidade, loop, metrônomo', 'Sem pressa']];
export const TITULO = 'Tabs', PERGUNTA = 'Quem você quer ser na banda?', GRAV = 'tab-ep/';
export const FXA = 'Dissident · Black · Alive · Jeremy · Once · Why Go · Garden · Porch · Animal · Daughter · Rearviewmirror', FXB = 'Corduroy · In Hiding · Wishlist · Even Flow · The Fixer · Better Man · Given to Fly · Hail, Hail · Brother · Long Nights';
