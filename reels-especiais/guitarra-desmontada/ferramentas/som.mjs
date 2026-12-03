// Gera assets/mix.wav: trilha livre + efeitos do tutorial + acorde de guitarra sintetizado (Karplus-Strong).
// Rodar na pasta do projeto: node ferramentas/som.mjs
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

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
const toques = [3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25, 5.5, 8.3, 8.5, 8.7, 9.1, 12.6, 12.9];
const ev = [[W, 1.65, 1.1], [W, 6.6, 1.1], [W, 11.3, 1.1], ...toques.map((t) => [T, t, 0.6])];
const trilha = "../../scripts/publish/assets/story-tracks/01-sigmamusicart-grunge-rock.mp3";
const ent = ["-i", trilha, "-f", "s16le", "-ar", "48000", "-ac", "1", "-i", "assets/acorde.raw", ...ev.flatMap(([f]) => ["-i", f])];
const at = (t) => `adelay=${Math.round(t * 1000)}:all=1`, est = "aformat=sample_rates=48000:channel_layouts=stereo";
const total = ev.length + 2;
const f = [
  `[0:a]${est},atrim=0:15,volume='if(between(t,6.8,11.5),0.10,0.34)':eval=frame,afade=t=out:st=14:d=1[a0]`,
  `[1:a]lowpass=f=4200,highpass=f=70,${est},volume=0.75,${at(8.9)}[a1]`,
  ...ev.map(([, t, v], i) => `[${i + 2}:a]${est},volume=${v},${at(t)}[a${i + 2}]`),
  `${[...Array(total)].map((_, i) => `[a${i}]`).join("")}amix=inputs=${total}:normalize=0:duration=longest,apad,atrim=0:15,loudnorm=I=-15:TP=-1.5,aresample=48000[m]`,
];
execFileSync("ffmpeg", ["-v", "error", "-y", ...ent, "-filter_complex", f.join(";"), "-map", "[m]", "assets/mix.wav"], { stdio: "inherit" });
