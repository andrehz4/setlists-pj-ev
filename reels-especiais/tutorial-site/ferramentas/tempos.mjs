// Linha do tempo única: duração das cenas, trechos de cada gravação, toques e câmera. Tempos "v" são da fala da cena.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { EP, RAIZ, VOZ_DIR, falas } from './falas.mjs';
// Dados do episódio em episodios/<EP>.mjs. STORY=1: versão de até 60 s (pausas menores; voz e imagem aceleradas em VEL).
export const E = await import(`./episodios/${EP}.mjs`);
const { ATRASO, RESPIRO, SOBRA, TRECHOS, PERFIL = [], CAMERA, MOLDURAS } = E;
export const VEL = E.VEL;
const ANTES = 0.12; // a gravação reage um pouco antes do horário anotado do toque: o dedo encosta antes
const dur = (f) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
export const voz = (n) => `${VOZ_DIR}cena-${String(n).padStart(2, '0')}.mp3`;
// SOBRA: tempo extra depois da fala, por cena.

// Trechos: [gravação, início, fim, até quando dura na cena (s da cena; null = até o fim)]. Início = fim: quadro parado.
// Quinto campo (volume): trecho em tempo real (fim ignorado), com o som gravado junto (som.webm).
// Câmera por cena: [s da cena, x, y, zoom, duração do movimento]. x/y = ponto do site (390x844) no meio da janela.
// Destaque (moldura): [cena, início, fim, x, y, w, h] nas coordenadas do site.

export function linha() {
  const N = Object.keys(falas()).length; let t = 0; const cenas = [], toques = [], camera = [], molduras = [];
  for (let n = 1; n <= N; n++) {
    const fala = dur(voz(n)), d = +(Math.round((ATRASO + fala + RESPIRO + (SOBRA[n] || 0)) * 30) / 30).toFixed(4);
    const c = { n, ini: +t.toFixed(4), dur: d, fala, voz: +(t + ATRASO).toFixed(3), trechos: [] };
    let a = 0;
    for (const [bl, i, f0, ate, vol] of TRECHOS[n] || []) {
      const fim = ate ?? d, tam = fim - a, f = vol ? i + tam : f0; c.trechos.push({ bl, i, f, tam, vol, em: t + a });
      const lista = bl === 'perfil' ? PERFIL.filter(([tt]) => tt <= fim).map(([tt, x, y]) => ({ em: tt, x, y }))
        : JSON.parse(readFileSync(`${RAIZ}gravacoes/${E.GRAV}${bl}/toques.json`)).toques.filter((q) => f > i && q.t >= i && q.t <= f).map((q) => ({ em: a + (q.t - i) * tam / (f - i), x: q.x, y: q.y, r: q.rotulo }));
      for (const q of lista) toques.push({ t: +(t + q.em - ANTES).toFixed(3), x: q.x, y: q.y, cena: n, r: q.r || 'link' });
      a = fim;
    }
    for (const [s, x, y, z, m] of CAMERA[n] || []) camera.push({ t: +(t + s).toFixed(3), x, y, z, m });
    for (const [k, i, f, x, y, w, h] of MOLDURAS) if (k === n) molduras.push({ t: +(t + i).toFixed(3), d: f - i, x, y, w, h });
    cenas.push(c); t += d;
  }
  return { cenas, toques, camera, molduras, total: +t.toFixed(3) };
}
