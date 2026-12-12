// Linha do tempo da Retrô 2026: início de cada bloco de voz e o instante de cada palavra (Whisper, assets/tempos/).
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

export const HF = new URL('../', import.meta.url).pathname;
export const VOZ = new URL('../../voz/', import.meta.url).pathname;
export const BLOCOS = ['b00', 'b01', 'b02', 'b03a', 'b03b', 'b04', 'b05', 'b06', 'b07', 'b08', 'b09', 'b10'];

// Respiro ANTES de cada bloco: b09 ganha a contagem 3, 2, 1 na bateria; b10 entra depois de um fôlego.
const ANTES = { b00: 0.15, b08: 0.45, b09: 1.7, b10: 0.9 };
const PADRAO = 0.25;
export const CAUDA = 3.2; // selo final segurando depois da última fala

const dur = (f) => +execFileSync('ffprobe', ['-v', 'quiet', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();

export const B = {}; // B.b03a = { ini, fim, dur }
let t = 0;
for (const b of BLOCOS) {
  t += ANTES[b] ?? PADRAO;
  const d = dur(`${VOZ}${b}.mp3`);
  B[b] = { ini: +t.toFixed(3), dur: d, fim: +(t + d).toFixed(3) };
  t += d;
}
export const TOTAL = +(t + CAUDA).toFixed(2);
export const CONTAGEM = +(B.b09.ini - 1.55).toFixed(3); // 3 em CONTAGEM, 2 em +0,5, 1 em +1,0

const palavras = {};
for (const b of BLOCOS) {
  const j = JSON.parse(readFileSync(`${HF}assets/tempos/${b}.json`, 'utf8'));
  palavras[b] = j.segments.flatMap((s) => s.words.map((w) => ({ p: w.word.trim().toLowerCase(), t: w.start })));
}
// w('b03a', '670') = instante absoluto em que a palavra começa (n = qual ocorrência)
export function w(b, prefixo, n = 0) {
  const ach = palavras[b].filter((x) => x.p.startsWith(prefixo.toLowerCase()));
  if (!ach[n]) throw new Error(`palavra "${prefixo}" não achada em ${b}: ${palavras[b].map((x) => x.p).join(' ')}`);
  return +(B[b].ini + ach[n].t).toFixed(3);
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  for (const b of BLOCOS) console.log(b, B[b].ini.toFixed(2), '->', B[b].fim.toFixed(2));
  console.log('contagem', CONTAGEM, 'total', TOTAL);
  for (const b of BLOCOS) console.log(b, palavras[b].map((x) => `${x.p}@${x.t.toFixed(1)}`).join(' '));
}
