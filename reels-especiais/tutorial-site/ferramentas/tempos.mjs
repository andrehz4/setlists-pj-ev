// Linha do tempo única: duração das cenas, trechos de cada gravação, toques e câmera. Tempos "v" são da fala da cena.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { RAIZ } from './falas.mjs';
// STORY=1: versão de até 60 s (pausas menores aqui; voz e imagem aceleradas em VEL por story.sh e audio.mjs).
const STORY = process.env.STORY === '1';
export const ATRASO = STORY ? 0.06 : 0.12, RESPIRO = STORY ? 0.15 : 0.35, VEL = STORY ? 1.15 : 1;
const ANTES = 0.12; // a gravação reage um pouco antes do horário anotado do toque: o dedo encosta antes
const dur = (f) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
export const voz = (n) => `${RAIZ}voz-eleven/cena-${String(n).padStart(2, '0')}.mp3`;
const SOBRA = STORY ? { 1: 1.6, 5: 0.9, 9: 0.3 } : { 1: 2.2, 5: 1.6, 9: 1.2 }; // tempo extra depois da fala (trecho do show nas cenas 1 e 5, fecho na 9)

// Trechos: [gravação, início, fim, até quando dura na cena (s da cena; null = até o fim)]. Início = fim: quadro parado.
const TRECHOS = {
  1: [['setlist', 0.5, 0.5, 7.75], ['audio', 1.0, 5.0, null]],
  2: [['perfil', 0, 0, 4.9], ['timeline', 0.5, 3.3, null]],
  3: [['timeline', 3.7, 6.5, 2.4], ['timeline', 9.0, 10.5, 3.6], ['timeline', 10.8, 12.0, 4.6], ['timeline', 13.9, 16.0, null]],
  4: [['setlist', 1.9, 6.8, 3.2], ['setlist', 7.2, 7.2, null]],
  5: [['audio', 0.5, 0.5, 3.7], ['audio', 1.0, 5.2, null]],
  6: [['letra', 0.5, 0.5, 1.0], ['letra', 0.95, 4.6, null]],
  7: [['analise', 0.5, 6.3, null]],
  8: [['tab', 0.5, 5.4, 5.6], ['cifras', 0.7, 4.6, null]],
};
const PERFIL = [[4.35, 137, 210]]; // toque no link da bio (tela montada)
// Câmera por cena: [s da cena, x, y, zoom, duração do movimento]. x/y = ponto do site (390x844) no meio da janela.
const CAMERA = {
  1: [[0, 195, 250, 1, 0], [2.6, 130, 297, 1.8, 2.2], [8.5, 195, 600, 1, 0.45]],
  2: [[0, 195, 240, 1, 0], [2.6, 150, 190, 1.35, 1.2], [4.9, 195, 240, 1, 0]],
  3: [[0, 195, 300, 1, 0]],
  4: [[0, 195, 300, 1, 0], [3.4, 130, 297, 2, 0.8]],
  5: [[0, 150, 297, 2, 0], [4.9, 195, 600, 1, 0.45]],
  6: [[0, 190, 297, 1.8, 0], [1.7, 195, 320, 1, 0.4]],
  7: [[0, 250, 297, 1.5, 0], [1.2, 195, 420, 1, 0.5]],
  8: [[0, 270, 297, 1.5, 0], [1.1, 195, 420, 1, 0.5], [5.6, 195, 300, 1, 0]],
};
// Destaque (moldura): [cena, início, fim, x, y, w, h] nas coordenadas do site.
const MOLDURAS = [[4, 4.0, 11.3, 91, 289, 54, 16], [5, 0.3, 3.9, 149, 288, 9, 18], [6, 0.2, 1.2, 159, 289, 76, 15]];

export function linha() {
  let t = 0; const cenas = [], toques = [], camera = [], molduras = [];
  for (let n = 1; n <= 9; n++) {
    const fala = dur(voz(n)), d = +(Math.round((ATRASO + fala + RESPIRO + (SOBRA[n] || 0)) * 30) / 30).toFixed(4);
    const c = { n, ini: +t.toFixed(4), dur: d, fala, voz: +(t + ATRASO).toFixed(3), trechos: [] };
    let a = 0;
    for (const [bl, i, f, ate] of TRECHOS[n] || []) {
      const fim = ate ?? d, tam = fim - a; c.trechos.push({ bl, i, f, tam });
      const lista = bl === 'perfil' ? PERFIL.filter(([tt]) => tt <= fim).map(([tt, x, y]) => ({ em: tt, x, y }))
        : JSON.parse(readFileSync(`${RAIZ}gravacoes/${bl}/toques.json`)).toques.filter((q) => f > i && q.t >= i && q.t <= f).map((q) => ({ em: a + (q.t - i) * tam / (f - i), x: q.x, y: q.y, r: q.rotulo }));
      for (const q of lista) toques.push({ t: +(t + q.em - ANTES).toFixed(3), x: q.x, y: q.y, cena: n, r: q.r || 'link' });
      a = fim;
    }
    for (const [s, x, y, z, m] of CAMERA[n] || []) camera.push({ t: +(t + s).toFixed(3), x, y, z, m });
    for (const [k, i, f, x, y, w, h] of MOLDURAS) if (k === n) molduras.push({ t: +(t + i).toFixed(3), d: f - i, x, y, w, h });
    cenas.push(c); t += d;
  }
  return { cenas, toques, camera, molduras, total: +t.toFixed(3) };
}
