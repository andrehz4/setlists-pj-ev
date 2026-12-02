// Um clipe por cena (assets/clipes/cN.mp4, 780x1688, 30 fps) com os trechos de tempos.mjs. Início = fim vira quadro parado.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { ASSETS, RAIZ } from './falas.mjs';
import { E, linha } from './tempos.mjs';
mkdirSync(RAIZ + ASSETS + 'clipes', { recursive: true });
for (const c of linha().cenas.filter((x) => x.trechos.length)) {
  const ins = [], fc = [];
  c.trechos.forEach(({ bl, i, f, tam }, k) => {
    const T = tam.toFixed(3);
    if (bl === 'perfil') ins.push('-loop', '1', '-t', T, '-i', `${RAIZ}gravacoes/perfil/perfil.png`);
    else ins.push('-i', `${RAIZ}gravacoes/${E.GRAV}${bl}/video.mp4`);
    const corte = bl === 'perfil' ? '' : f > i ? `trim=${i}:${f},setpts=(PTS-STARTPTS)*${(tam / (f - i)).toFixed(4)},` : `trim=${i}:${i + 0.034},setpts=PTS-STARTPTS,`;
    fc.push(`[${k}:v]${corte}fps=30,tpad=stop_mode=clone:stop_duration=${T},trim=0:${T},setpts=PTS-STARTPTS,scale=780:1688,setsar=1,format=yuv420p[p${k}]`);
  });
  fc.push(c.trechos.map((_, k) => `[p${k}]`).join('') + `concat=n=${c.trechos.length}:v=1:a=0[v]`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...ins, '-filter_complex', fc.join(';'), '-map', '[v]', '-c:v', 'libx264', '-crf', '17', '-g', '15', '-pix_fmt', 'yuv420p', `${RAIZ}${ASSETS}clipes/c${c.n}.mp4`]);
  console.log(`c${c.n}`, c.dur.toFixed(2));
}
