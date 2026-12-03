// Mixagem única (assets/mix.wav): voz, trilha com ducking (calada quando o bootleg toca), bootleg até 2,8 s e efeitos.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { ASSETS, RAIZ } from './falas.mjs';
import { E, VEL, linha, voz } from './tempos.mjs';
const TRILHA = RAIZ + '../../scripts/publish/assets/story-tracks/09-pixabay-abydos-90s-garage-rock.mp3';
const ff = (a) => execFileSync('ffmpeg', ['-y', '-nostdin', '-loglevel', 'error', ...a], { timeout: 90000 }); // já travou com entrada infinita
// Tempos divididos por VEL: só a voz acelera; trilha, bootleg e efeitos ficam na velocidade normal.
const L = linha(), total = +(L.total / VEL).toFixed(3);
const cenas = L.cenas.map((c) => ({ ...c, ini: c.ini / VEL, voz: c.voz / VEL })), toques = L.toques.map((q) => ({ ...q, t: q.t / VEL }));
mkdirSync(RAIZ + ASSETS, { recursive: true });
const A = RAIZ + 'assets/', SAI = RAIZ + ASSETS, ms = (t) => Math.max(0, Math.round(t * 1000));
const EST = 'aresample=48000,aformat=channel_layouts=stereo';
// 1. Voz
ff([...cenas.flatMap((c) => ['-i', voz(c.n)]), '-filter_complex', cenas.map((c, i) => `[${i}:a]${EST},atempo=${VEL},adelay=${ms(c.voz)}:all=1[v${i}]`).join(';') + ';'
  + cenas.map((_, i) => `[v${i}]`).join('') + `amix=inputs=${cenas.length}:normalize=0,apad=whole_dur=${total},atrim=0:${total},loudnorm=I=-16:TP=-1.5[o]`, '-map', '[o]', '-ar', '48000', SAI + 'voz.wav']);
// 2. Bootleg e efeitos: [arquivo, quando, volume, corte]
const BOOT = VEL > 1 ? 2 : 2.8, notas = toques.filter((q) => q.r === 'nota').map((q) => q.t + 0.15);
const fx = (n) => `${A}sfx/${n}.mp3`;
const sons = toques.map((q) => [fx('toque'), q.t - 0.02, 1.0]);
for (const q of toques) { if (q.r === 'aba') sons.push([fx('whoosh'), q.t + 0.12, 0.16]); if (q.r === 'card') sons.push([fx('papel'), q.t + 0.15, 0.5]); }
const fim = cenas.at(-1);
sons.push([fx('vinil'), 0, 0.9], [fx('vinil'), 1, 0.7], [fx('vinil'), total - 2, 0.4], [fx('vinil'), total - 1, 0.4], [fx('whoosh'), fim.ini - 0.1, 0.16]);
// Som do próprio site (trechos em tempo real, quinto campo de TRECHOS)
const site = L.cenas.flatMap((c) => c.trechos).filter((x) => x.vol).map((x) => ({ ...x, em: x.em / VEL, tam: x.tam / VEL }));
// Corta em wav antes: webm direto na mixagem grande trava o ffmpeg de vez em quando.
site.forEach((x, k) => { x.arq = `${SAI}site-${k}.wav`; ff(['-i', `${RAIZ}gravacoes/${E.GRAV}${x.bl}/som.webm`, '-af', `atrim=${x.i}:${(x.i + x.tam).toFixed(3)},asetpts=PTS-STARTPTS`, '-ar', '48000', x.arq]); });
const ins = [], fc = [];
[...sons.map(([a, t, v]) => ({ a, t, f: `volume=${v}` })), ...notas.map((t) => ({ a: A + 'go.mp3', t, f: `atrim=41.95:${41.95 + BOOT},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st=${BOOT - 0.5}:d=0.5,volume=0.42` }))]
  .concat(site.map((x) => ({ a: x.arq, t: x.em, f: `afade=t=in:d=0.08,afade=t=out:st=${(x.tam - 0.3).toFixed(3)}:d=0.3,volume=${x.vol}` })))
  .forEach(({ a, t, f }, i) => { ins.push('-i', a); fc.push(`[${i}:a]${EST},${f},adelay=${ms(t)}:all=1[s${i}]`); });
const n = fc.length;
// 3. Trilha: com bootleg, começa depois do trecho da cena 1; some enquanto o bootleg ou o site toca
const ini = notas.length ? cenas[1].ini - 0.2 : 0;
const cala = [...notas.slice(1).map((t) => [t - 0.1, t + BOOT - 0.3]), ...site.map((x) => [x.em, x.em + x.tam - 0.2])].map(([a, z]) => `between(t,${a.toFixed(2)},${z.toFixed(2)})`).join('+');
ins.push('-stream_loop', '-1', '-t', String(Math.ceil(total)), '-i', TRILHA, '-i', SAI + 'voz.wav');
fc.push(`[${n}:a]${EST},atrim=0:${total - ini},asetpts=PTS-STARTPTS,afade=t=in:d=0.6,adelay=${ms(ini)}:all=1,volume=0.30${cala ? `,volume=0:enable='${cala}'` : ''}[m]`,
  `[${n + 1}:a]${EST},asplit[voz][sc]`, '[m][sc]sidechaincompress=threshold=0.02:ratio=8:attack=30:release=450[d]',
  `[d]afade=t=out:st=${(total - 2.5).toFixed(2)}:d=2.4[tr]`,
  Array.from({ length: n }, (_, i) => `[s${i}]`).join('') + `[voz][tr]amix=inputs=${n + 2}:normalize=0:duration=longest,apad=whole_dur=${total},atrim=0:${total},alimiter=limit=0.89:level=0[o]`);
ff([...ins, '-filter_complex', fc.join(';'), '-map', '[o]', '-ar', '48000', SAI + 'mix.wav']);
console.log('mix', total, 'toques', toques.length, 'bootleg em', notas.map((t) => t.toFixed(1)).join(' e '));
