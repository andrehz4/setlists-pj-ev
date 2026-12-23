// Trilha do reel: Present Tense (estúdio, No Code) recortada por trechos da música, abaixando sob a voz e
// subindo nos respiros. O Andre marca a mesma faixa da biblioteca do IG quase muda (crédito sem restrição).
// Uso: node musica.mjs (precisa present-tense.wav e voz-final.mp3) -> mix.m4a; depois remonta o mp4.
import { execFileSync } from "node:child_process";
const AQUI = new URL(".", import.meta.url).pathname;
// [início no vídeo, duração, início na música, ganho, faixa] (faixa 1 = Even Flow, abertura pedida pelo Andre)
const TRECHOS = [
  [0, 4.72, 0.1, 0.62, 1],     // abertura: começo da Even Flow, já no talo
  [4.72, 37.16, 17.0, 0.7],    // tudo até o mosh: Present Tense mansa
  [41.88, 4.40, 288.0, 1.1],   // mosh: auge
  [46.28, 3.68, 1.0, 0.8],     // paz e violão: dedilhado do começo
  [49.96, 4.24, 296.0, 1.1],   // colagem: explode de novo
];
const TOTAL = 54.2, X = 0.3;
const inp = ["-i", `${AQUI}present-tense.wav`, "-i", `${AQUI}voz-final.mp3`, "-i", `${AQUI}even-flow.wav`];
const daPT = TRECHOS.filter((t) => !t[4]).length;
let f = `[0:a]aformat=sample_rates=44100:channel_layouts=stereo,asplit=${daPT}${TRECHOS.map((t, k) => t[4] ? "" : `[m${k}]`).join("")};`
  + TRECHOS.map((t, k) => t[4] ? `[2:a]aformat=sample_rates=44100:channel_layouts=stereo[m${k}];` : "").join("");
TRECHOS.forEach(([ini, dur, mus, g], k) => {
  const XF = k === 1 ? 0.45 : X; // passagem Even Flow -> Present Tense um pouco mais longa
  const ult = k === TRECHOS.length - 1, len = dur + (ult ? 0 : X);
  const fin = k ? `afade=t=in:d=${XF},` : "";
  f += `[m${k}]atrim=${mus}:${mus + len},asetpts=PTS-STARTPTS,volume=${g},`
    + fin + (ult ? `afade=t=out:st=${dur - 1.3}:d=1.3,` : `afade=t=out:st=${dur}:d=${X},`)
    + `adelay=${Math.round(ini * 1000)}|${Math.round(ini * 1000)}[t${k}];`;
});
f += `${TRECHOS.map((_, k) => `[t${k}]`).join("")}amix=inputs=${TRECHOS.length}:normalize=0,volume=0.62[mus];`
  + `[1:a]aformat=sample_rates=44100:channel_layouts=stereo,apad,atrim=0:${TOTAL},asplit[v1][v2];`
  + `[mus][v1]sidechaincompress=threshold=0.02:ratio=5:attack=12:release=380:makeup=1[duck];`
  + `[duck][v2]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.2:LRA=11,atrim=0:${TOTAL}[o]`;
execFileSync("ffmpeg", ["-nostdin", "-v", "error", "-y", ...inp, "-filter_complex", f, "-map", "[o]", "-c:a", "aac", "-b:a", "256k", `${AQUI}mix.m4a`], { stdio: "inherit" });
execFileSync("ffmpeg", ["-nostdin", "-v", "error", "-y", "-i", `${AQUI}seg/junto.mp4`, "-i", `${AQUI}mix.m4a`, "-map", "0:v", "-map", "1:a", "-t", String(TOTAL),
  "-c:v", "copy", "-c:a", "copy", "-movflags", "+faststart", `${AQUI}reel-eddie-62-musica.mp4`], { stdio: "inherit" });
console.log("ok mix");
