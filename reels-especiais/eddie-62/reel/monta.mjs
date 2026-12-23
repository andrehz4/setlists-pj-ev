// Monta o reel do Eddie 62: cada cena vira seg/NN.mp4 (mudo), junta, põe flashes do acervo nos cortes e a voz.
// Uso: node monta.mjs (depois de node camadas.mjs). Sai reel-eddie-62.mp4, sem trilha.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { CENAS, FLASH } from "./cenas.mjs";
const AQUI = new URL(".", import.meta.url).pathname;
const C = (n) => `${AQUI}clips/${n}.mp4`, L = (n) => `${AQUI}camadas/${n}.png`, UP = `${AQUI}../design/uploads/`;
const ff = (args) => execFileSync("ffmpeg", ["-nostdin", "-v", "error", "-y", ...args], { stdio: "inherit" });
const ENC = ["-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-r", "30"];
const vert = "crop='min(iw,ih*9/16)':ih,scale=1080:1920:flags=lanczos,setsar=1,fps=30";
fs.mkdirSync(`${AQUI}seg`, { recursive: true });
let nFlash = 0;

// Trechos de clipe (cortes iguais) concatenados no filtro; ss por clipe pra não repetir o começo.
function clipes(lista, D, { lento = 1, ss = {} } = {}) {
  const p = D / lista.length, inp = [], f = [];
  lista.forEach((n, k) => {
    inp.push("-ss", String(ss[n] || 0), "-i", C(n));
    f.push(`[${k}:v]${vert},setpts=${lento}*(PTS-STARTPTS)${lento > 1 ? ",minterpolate=fps=30:mi_mode=blend" : ""},tpad=stop_mode=clone:stop_duration=${p},trim=duration=${p},setpts=PTS-STARTPTS[c${k}]`);
  });
  f.push(`${lista.map((_, k) => `[c${k}]`).join("")}concat=n=${lista.length}:v=1:a=0[base]`);
  return { inp, f, n: lista.length };
}
// Texto entra deslizando da esquerda (0,4 s) e deriva devagar: camada da frente, mais rápida que o fundo.
const txt = (k, D) => `[${k}:v]format=rgba,fade=in:st=0.1:d=0.45:alpha=1[tx];`
  + `[%B][tx]overlay=x=0:y='46*pow(1-min(t/0.6,1),3)-14*t/${D}'`;

CENAS.forEach((c, i) => {
  const D = +(c.ate - c.de).toFixed(3), out = `${AQUI}seg/${String(i).padStart(2, "0")}.mp4`;
  if (c.tipo === "foto" || c.tipo === "colagem") return; // renderizadas no Chrome (render-fotos.mjs, colagem.mjs)
  if (false) {
    // Parallax: fundo desfocado sobe 60 px, moldura sobe 150 px e cresce, texto anda de lado.
    const f = `[0:v]scale=1350:2400:force_original_aspect_ratio=increase,crop=1350:2400,boxblur=28:2,eq=brightness=-0.28:saturation=0.8,`
      + `crop=1080:1920:x='(iw-1080)/2':y='(ih-1920)/2+40-80*t/${D}'[bg];`
      + `[1:v]format=rgba,scale=w='1080*(1+0.05*t/${D})':h=-1:eval=frame[mo];`
      + `[bg][mo]overlay=x='(1080-w)/2':y='90-170*t/${D}'[a];[a][2:v]overlay=0:0[b];`
      + txt(3, D).replace("%B", "b");
    const flash = i > 1 && CENAS[i - 1].tipo === "foto" ? FLASH[(nFlash++) % FLASH.length] : null;
    const fim = flash ? `[t0];[4:v]${vert},trim=duration=0.32,setpts=PTS-STARTPTS,eq=brightness=0.08:contrast=1.15,format=rgba,fade=out:st=0.22:d=0.1:alpha=1[fl];[t0][fl]overlay=0:0:eof_action=pass,format=yuv420p[v]` : ",format=yuv420p[v]";
    ff(["-loop", "1", "-t", String(D), "-i", UP + c.foto, "-loop", "1", "-t", String(D), "-i", L(`moldura-${i}`),
      "-loop", "1", "-t", String(D), "-i", L("grad"), "-loop", "1", "-t", String(D), "-i", L(`texto-${i}`),
      ...(flash ? ["-ss", "0.3", "-i", C(flash)] : []),
      "-filter_complex", f + fim, "-map", "[v]", "-t", String(D), ...ENC, out]);
  } else {
    const ss = { "jeremy-capa1": i === 0 ? 0 : 1.6, "even-flow-t11": 0.1 };
    const k = clipes(c.clipes, D, { lento: c.lento || 1, ss });
    const sob = c.tipo === "abertura" ? "abertura" : c.tipo === "final" ? "final" : `texto-${i}`;
    let f = k.f.join(";") + `;[base]eq=brightness=${c.tipo === "final" ? -0.3 : -0.12}:saturation=0.9[bb];[bb][${k.n}:v]overlay=0:0[b];`;
    if (c.tipo === "clipe" && !c.titulo) {
      ff([...k.inp, "-loop", "1", "-t", String(D), "-i", L("grad"), "-filter_complex", f + "[b]format=yuv420p[v]", "-map", "[v]", "-t", String(D), ...ENC, out]);
      console.log("cena", i, c.tipo, D); return;
    }
    f += c.tipo === "clipe" ? txt(k.n + 1, D).replace("%B", "b") + ",format=yuv420p[v]"
      : `[${k.n + 1}:v]format=rgba,fade=in:st=${c.tipo === "final" ? 0.3 : 0.15}:d=0.4:alpha=1,scale=w='1080*(1.06-0.06*min(1,t/0.5))':h=-1:eval=frame[tx];[b][tx]overlay=x='(1080-w)/2':y='(1920-h)/2',format=yuv420p[v]`;
    ff([...k.inp, "-loop", "1", "-t", String(D), "-i", L("grad"), "-loop", "1", "-t", String(D), "-i", L(sob),
      "-filter_complex", f, "-map", "[v]", "-t", String(D), ...ENC, out]);
  }
  console.log("cena", i, c.tipo, D);
});

// Junta, flash de 0,35 s de clipe do acervo em cada troca entre fotos, voz por cima (sem trilha).
let nb = -1;
const lista = CENAS.map((c, i) => c.tipo !== "foto" ? `file '${AQUI}seg/${String(i).padStart(2, "0")}.mp4'`
  : (CENAS[i - 1]?.tipo === "foto" ? null : `file '${AQUI}seg/bloco-${++nb}.mp4'`)).filter(Boolean).join("\n");
fs.writeFileSync(`${AQUI}seg/lista.txt`, lista);
ff(["-f", "concat", "-safe", "0", "-i", `${AQUI}seg/lista.txt`, "-c", "copy", `${AQUI}seg/junto.mp4`]);
ff(["-i", `${AQUI}seg/junto.mp4`, "-i", `${AQUI}voz-final.mp3`, "-filter_complex", "[1:a]apad,atrim=0:54.2,afade=t=out:st=53.6:d=0.6[a]",
  "-map", "0:v", "-map", "[a]", "-t", "54.2", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", `${AQUI}reel-eddie-62.mp4`]);
console.log("ok", nFlash, "flashes");
