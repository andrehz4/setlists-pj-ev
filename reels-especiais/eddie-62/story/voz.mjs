// Narração do story-convite do carrossel do Eddie 62 (Ana Alice, ElevenLabs, conta paga) com tempos por cena.
// Uso: node voz.mjs [--refazer]. Grava voz.mp3 e cenas.json ({ slide, de, ate } por trecho da fala).
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { checarFala } from "../../../scripts/lib/pronuncia.mjs";
import { MODELO } from "../../../scripts/publish/narracao/elevenlabs.mjs";

const VOZ = "ORgG8rwdAiMYRug8RJwR";
const CHAVE = "/Users/andrehz/.elevenlabs-key-reserva3";
// [slide do carrossel (ou "cta"), trecho da fala]
export const TRECHOS = [
  ["01", "Hoje é aniversário do Eddie Vedder: sessenta e dois anos!"],
  ["02", "Ele nasceu Edward Severson, em Evanston, pertinho de Chicago."],
  ["05", "Cresceu surfando em San Diego."],
  ["06", "E foi lá, na volta do mar, que gravou a voz numa fita que veio de Seattle. Daquela fita nasceu o Pearl Jam."],
  ["08", "Veio o Ten."],
  ["10", "Em noventa e seis, a primeira vinda ao Brasil, disfarçado, junto com os Ramones."],
  ["13", "Depois, Into the Wild."],
  ["15", "O amigo Glen Hansard."],
  ["19", "E, em novembro, o Ibirapuera."],
  ["cta", "A vida dele em vinte momentos está no nosso post de hoje. Vai lá no feed e arrasta até o fim. Parabéns, Eddie!"],
];
const FALA = TRECHOS.map((t) => t[1]).join(" ");
let bloq = false;
for (const a of checarFala(FALA)) { console.log(a.nivel, a.motivo); bloq ||= a.nivel === "bloqueia"; }
if (bloq) process.exit(1);
if (existsSync(new URL("./voz.mp3", import.meta.url)) && !process.argv.includes("--refazer")) { console.log("já existe voz.mp3"); process.exit(0); }
const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ}/with-timestamps?output_format=mp3_44100_192`, {
  method: "POST", headers: { "xi-api-key": readFileSync(CHAVE, "utf8").trim(), "Content-Type": "application/json" },
  body: JSON.stringify({ text: FALA, model_id: MODELO, language_code: "pt" }), signal: AbortSignal.timeout(120000) });
if (!r.ok) throw new Error(`ElevenLabs HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
const j = await r.json();
writeFileSync(new URL("./voz.mp3", import.meta.url), Buffer.from(j.audio_base64, "base64"));
const al = j.alignment; let pos = 0; const cenas = [];
for (const [slide, t] of TRECHOS) {
  const ini = pos, fim = pos + t.length - 1; pos += t.length + 1;
  cenas.push({ slide, de: al.character_start_times_seconds[ini], ate: al.character_end_times_seconds[fim] });
}
writeFileSync(new URL("./cenas.json", import.meta.url), JSON.stringify(cenas, null, 1));
console.log(cenas.map((c) => `${c.slide} ${c.de.toFixed(2)}-${c.ate.toFixed(2)}`).join("\n"));
