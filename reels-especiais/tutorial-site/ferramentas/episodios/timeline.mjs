// Episódio 1 (Timeline): tempos, câmera e textos. Formato dos campos explicado em ../tempos.mjs.
const STORY = process.env.STORY === '1';
export const ATRASO = STORY ? 0.06 : 0.12, RESPIRO = STORY ? 0.15 : 0.35, VEL = STORY ? 1.15 : 1;
export const SOBRA = STORY ? { 1: 1.6, 5: 0.9, 9: 0.3 } : { 1: 2.2, 5: 1.6, 9: 1.2 }; // trecho do show nas cenas 1 e 5, fecho na 9
export const TRECHOS = {
  1: [['setlist', 0.5, 0.5, 7.75], ['audio', 1.0, 5.0, null]],
  2: [['perfil', 0, 0, 4.9], ['timeline', 0.5, 3.3, null]],
  3: [['timeline', 3.7, 6.5, 2.4], ['timeline', 9.0, 10.5, 3.6], ['timeline', 10.8, 12.0, 4.6], ['timeline', 13.9, 16.0, null]],
  4: [['setlist', 1.9, 6.8, 3.2], ['setlist', 7.2, 7.2, null]],
  5: [['audio', 0.5, 0.5, 3.7], ['audio', 1.0, 5.2, null]],
  6: [['letra', 0.5, 0.5, 1.0], ['letra', 0.95, 4.6, null]],
  7: [['analise', 0.5, 6.3, null]],
  8: [['tab', 0.5, 5.4, 5.6], ['cifras', 0.7, 4.6, null]],
};
export const PERFIL = [[4.35, 137, 210]]; // toque no link da bio (tela montada)
export const CAMERA = {
  1: [[0, 195, 250, 1, 0], [2.6, 130, 297, 1.8, 2.2], [8.5, 195, 600, 1, 0.45]],
  2: [[0, 195, 240, 1, 0], [2.6, 150, 190, 1.35, 1.2], [4.9, 195, 240, 1, 0]],
  3: [[0, 195, 300, 1, 0]],
  4: [[0, 195, 300, 1, 0], [3.4, 130, 297, 2, 0.8]],
  5: [[0, 150, 297, 2, 0], [4.9, 195, 600, 1, 0.45]],
  6: [[0, 190, 297, 1.8, 0], [1.7, 195, 320, 1, 0.4]],
  7: [[0, 250, 297, 1.5, 0], [1.2, 195, 420, 1, 0.5]],
  8: [[0, 270, 297, 1.5, 0], [1.1, 195, 420, 1, 0.5], [5.6, 195, 300, 1, 0]],
};
export const MOLDURAS = [[4, 4.0, 11.3, 91, 289, 54, 16], [5, 0.3, 3.9, 149, 288, 9, 18], [6, 0.2, 1.2, 159, 289, 76, 15]];
export const FRASES = { 1: [0, 2.7, 4.6], 2: [0, 3.1], 3: [0, 4.85], 4: [0, 1.95, 6.8, 8.3], 5: [0, 1, 3.9], 6: [0], 7: [0, 2.75], 8: [0, 4.4], 9: [0, 2.5, 3.45, 4.65] };
export const AP = [[1, 0, '02/12/2005', 'Pacaembu'], [2, 0, 'comece por aqui', 'Link na bio'], [3, 0, 'Pearl Jam e Eddie', '25 shows'], [4, 0, 'quanto menor', 'Mais rara'],
  [5, 0, 'toque na ♪', 'Ouça o show'], [6, 0, 'inglês e português', 'Letra e tradução'], [7, 0, 'a história da música', 'Análise'], [8, 0, 'também na aba própria', 'Cifras e tabs']];
export const TITULO = 'Timeline', PERGUNTA = 'Qual foi o seu show?', GRAV = '';
export const FXA = 'Go · Hail, Hail · Animal · Green Disease · Corduroy · Given to Fly · Even Flow · Faithfull · Untitled · MFC · Porch · I Got Id', FXB = 'Once · Glorified G · Do the Evolution · Better Man · Alive · Man of the Hour · Last Kiss · Rearviewmirror · Save You · Black · Jeremy';
