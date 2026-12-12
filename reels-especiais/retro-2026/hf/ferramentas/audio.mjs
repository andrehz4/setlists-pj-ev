// Mixa assets/mix.wav: voz Ana Alice + trilha A (hz-pj-01a; guitarra do hz-pj-05b no final) + efeitos de ferramentas/sfx.json.
// Trilha some na contagem 3, 2, 1 e volta no trecho cheio. Abaixa sozinha quando a voz fala (sidechain).
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { HF, VOZ, B, BLOCOS, TOTAL, CONTAGEM } from './tempo.mjs';

const SUNO = '/Volumes/SSD Terra Gentil/trilha-hz/pearl-jam/suno';
const PANC = '/Volumes/SSD Terra Gentil/trilha-hz/pancadas/replica';
const EF = { g1: `${PANC}/golpe-1.wav`, g5: `${PANC}/golpe-5.wav`, g9: `${PANC}/golpe-9.wav`,
  whoosh: `${HF}assets/sfx/whoosh.mp3`, papel: `${HF}assets/sfx/papel.mp3`, toque: `${HF}assets/sfx/toque.mp3` };
const sfx = JSON.parse(readFileSync(`${HF}ferramentas/sfx.json`, 'utf8'));
const ms = (t) => Math.max(0, Math.round(t * 1000));
const ST = 'aformat=sample_rates=48000:channel_layouts=stereo';

const ent = [], fil = [];
const add = (args) => { ent.push(...args); return ent.filter((x) => x === '-i').length - 1; };
// Voz
const vz = BLOCOS.map((b) => { const i = add(['-i', `${VOZ}${b}.mp3`]); fil.push(`[${i}:a]${ST},adelay=${ms(B[b].ini)}:all=1[v${i}]`); return `[v${i}]`; });
fil.push(`${vz.join('')}amix=inputs=${vz.length}:normalize=0,apad=whole_dur=${TOTAL},asplit=2[voz][chave]`);
// Trilha: parte 1 até a contagem, parte 2 (cheia) no bloco 9, guitarra sozinha no bloco 10
const fim1 = CONTAGEM + 0.08, ini2 = B.b09.ini - 0.06, fim2 = B.b10.ini + 0.6, ini3 = B.b10.ini - 0.4;
const t1 = add(['-ss', '24.0', '-t', String(fim1), '-i', `${SUNO}/wav/pj01a-871225ca.wav`]);
fil.push(`[${t1}:a]${ST},afade=t=in:d=0.3,afade=t=out:st=${fim1 - 0.12}:d=0.12[m1]`);
const t2 = add(['-ss', '137.7', '-t', String(fim2 - ini2), '-i', `${SUNO}/wav/pj01a-871225ca.wav`]);
fil.push(`[${t2}:a]${ST},afade=t=out:st=${fim2 - ini2 - 1.2}:d=1.2,adelay=${ms(ini2)}:all=1[m2]`);
const t3 = add(['-ss', '0', '-t', String(TOTAL - ini3), '-i', `${SUNO}/stems/pj05b-deb2da90/3 Guitar.wav`]);
fil.push(`[${t3}:a]${ST},volume=4dB,afade=t=in:d=1.5,afade=t=out:st=${TOTAL - ini3 - 2.5}:d=2.5,adelay=${ms(ini3)}:all=1[m3]`);
fil.push(`[m1][m2][m3]amix=inputs=3:normalize=0,volume=-8dB,apad=whole_dur=${TOTAL}[cama]`);
fil.push(`[cama][chave]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=300[duck]`);
// Efeitos (golpes da contagem e acentos)
const ef = sfx.map(([t, e, db]) => { const i = add(['-i', EF[e]]); fil.push(`[${i}:a]${ST},volume=${db}dB,adelay=${ms(t)}:all=1[e${i}]`); return `[e${i}]`; });
fil.push(`${ef.join('')}amix=inputs=${ef.length}:normalize=0,apad=whole_dur=${TOTAL}[efx]`);
fil.push(`[voz][duck][efx]amix=inputs=3:normalize=0,atrim=0:${TOTAL},volume=3.5dB,alimiter=limit=0.89[out]`);

execFileSync('ffmpeg', ['-v', 'error', '-y', ...ent, '-filter_complex', fil.join(';'), '-map', '[out]', '-ar', '48000', `${HF}assets/mix.wav`], { stdio: 'inherit' });
console.log('mix.wav ok,', sfx.length, 'efeitos, contagem em', CONTAGEM);
