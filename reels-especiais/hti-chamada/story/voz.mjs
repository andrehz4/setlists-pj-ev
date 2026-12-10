// Narração do story-chamada do Hard to Imagine: chegaram mais 2 histórias, quadro vira toda segunda (Ana Alice).
// Uso: node voz.mjs [--conferir|--refazer]
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { checarFala } from "../../../scripts/lib/pronuncia.mjs";
import { MODELO } from "../../../scripts/publish/narracao/elevenlabs.mjs";

const VOZ = "ORgG8rwdAiMYRug8RJwR";
const CHAVE = "/Users/andrehz/.elevenlabs-key-reserva3";
export const FALA = "Pessoal, chegaram mais duas histórias para o Hard to Imagine! "
  + "É aquele nosso quadro de fã para fã, com momentos que parecem difíceis de imaginar, mas que aconteceram de verdade. "
  + "E a gente está muito feliz com isso. "
  + "Agora o quadro tem dia certo: toda segunda-feira, às cinco da tarde. "
  + "E a gente quer mais! Se você viveu um momento único com o Pearl Jam ou com o Eddie, tira um tempinho e manda na nossa DM. "
  + "A gente vai adorar trazer a sua história aqui para todo mundo.";

let bloq = false;
for (const a of checarFala(FALA)) { console.log(a.nivel, a.motivo); bloq ||= a.nivel === "bloqueia"; }
if (bloq) process.exit(1);
if (process.argv.includes("--conferir")) process.exit(0);
const destino = new URL("./voz.mp3", import.meta.url);
if (existsSync(destino) && !process.argv.includes("--refazer")) { console.log("já existe voz.mp3"); process.exit(0); }
const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ}?output_format=mp3_44100_192`, {
  method: "POST", headers: { "xi-api-key": readFileSync(CHAVE, "utf8").trim(), "Content-Type": "application/json" },
  body: JSON.stringify({ text: FALA, model_id: MODELO, language_code: "pt" }), signal: AbortSignal.timeout(90000) });
if (!r.ok) throw new Error(`ElevenLabs HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
writeFileSync(destino, Buffer.from(await r.arrayBuffer()));
console.log("créditos:", r.headers.get("character-cost"));
