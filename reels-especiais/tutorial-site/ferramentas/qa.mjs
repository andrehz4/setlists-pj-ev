// Mosaico de conferência: um quadro em cada toque (+0,05 s) e no meio das cenas. Uso: node ferramentas/qa.mjs <video.mp4>
import { execFileSync } from 'node:child_process';
import { RAIZ } from './falas.mjs';
import { linha } from './tempos.mjs';
const L = linha(), ts = [...L.toques.map((q) => q.t + 0.05), ...L.cenas.flatMap((c) => [c.ini + c.dur * 0.35, c.ini + c.dur * 0.93])].sort((a, b) => a - b);
const ff = (a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a]);
ts.forEach((t, i) => ff(['-ss', t.toFixed(3), '-i', process.argv[2], '-frames:v', '1', '-vf', 'scale=270:-1', `${RAIZ}renders/qa-${String(i).padStart(2, '0')}.png`]));
ff(['-framerate', '1', '-i', `${RAIZ}renders/qa-%02d.png`, '-vf', `tile=8x${Math.ceil(ts.length / 8)}:padding=4`, '-frames:v', '1', `${RAIZ}renders/qa.jpg`]);
console.log(ts.map((t) => t.toFixed(1)).join(' '));
