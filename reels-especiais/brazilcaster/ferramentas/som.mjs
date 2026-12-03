// Gera assets/mix.wav: trilha livre + efeitos do tutorial + acorde de guitarra sintetizado (Karplus-Strong).
// Rodar na pasta do projeto: node ferramentas/som.mjs
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { ABRE, FECHA, MIOLO, C } from "../js/tempo.js";

const SR = 48000, N = SR * 5, saida = new Float32Array(N);
let s = 7;
const rnd = () => ((s = (s * 16807) % 2147483647) / 1073741823.5) - 1;
for (const [f, atraso] of [[82.41, 0], [123.47, 0.012], [164.81, 0.024]]) {
  const p = Math.round(SR / f), b = Float32Array.from({ length: p }, rnd);
  let ant = 0;
  for (let i = 0; i < p; i++) b[i] = ant = 0.5 * ant + 0.5 * b[i];
  for (let i = 0, k = Math.round(atraso * SR); k < N; i++, k++) {
    const a = b[i % p];
    saida[k] += a;
    b[i % p] = 0.4985 * (a + b[(i + 1) % p]);
  }
}
const pcm = Buffer.alloc(N * 2);
saida.forEach((v, i) => pcm.writeInt16LE(Math.round(Math.tanh(v * 5) * 20000 * Math.min(1, (N - i) / SR)), i * 2));
writeFileSync("assets/acorde.raw", pcm);

const sfx = "../tutorial-site/assets/sfx/", W = `${sfx}whoosh.mp3`, T = `${sfx}toque.mp3`;
const M = (m) => ABRE + m, TOTAL = ABRE + MIOLO + FECHA, acorde = M(C.fim + 1.4);
const toques = [...[0, 1, 2].map((i) => C.dados + 0.9 + i * 0.9), ...[3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5].map((t) => C.abre3d + t)];
const ev = [...[0, C.dados, C.abre3d - 0.4, C.abre3d + 1.65, C.bandeira, C.escudo, C.ev, C.estrelas, C.foto, C.pau, C.estojo, C.fim].map((m) => [W, M(m), 1]), ...toques.map((m) => [T, M(m), 0.6])];
const trilha = "../../scripts/publish/assets/story-tracks/01-sigmamusicart-grunge-rock.mp3";
const ent = ["-i", trilha, "-f", "s16le", "-ar", "48000", "-ac", "1", "-i", "assets/acorde.raw", ...ev.flatMap(([f]) => ["-i", f])];
const at = (t) => `adelay=${Math.round(t * 1000)}:all=1`, est = "aformat=sample_rates=48000:channel_layouts=stereo";
const total = ev.length + 2;
const f = [
  `[0:a]${est},atrim=0:${TOTAL},volume='if(lt(t,${ABRE}),0.1,if(gt(t,${M(MIOLO)}),0.1,if(gt(t,${acorde}),0.16,0.34)))':eval=frame,afade=t=out:st=${TOTAL - 1}:d=1[a0]`,
  `[1:a]lowpass=f=4200,highpass=f=70,${est},volume=0.75,${at(acorde)}[a1]`,
  ...ev.map(([, t, v], i) => `[${i + 2}:a]${est},volume=${v},${at(t)}[a${i + 2}]`),
  `${[...Array(total)].map((_, i) => `[a${i}]`).join("")}amix=inputs=${total}:normalize=0:duration=longest,apad,atrim=0:${TOTAL},loudnorm=I=-15:TP=-1.5,aresample=48000[m]`,
];
execFileSync("ffmpeg", ["-v", "error", "-y", ...ent, "-filter_complex", f.join(";"), "-map", "[m]", "assets/mix.wav"], { stdio: "inherit" });
