// Narração do story-convite do carrossel da Patricia (Ana Alice, ElevenLabs). Uso: node voz.mjs [--conferir|--refazer]
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { checarFala } from "../../../scripts/lib/pronuncia.mjs";
import { MODELO } from "../../../scripts/publish/narracao/elevenlabs.mjs";

const VOZ = "ORgG8rwdAiMYRug8RJwR";
const CHAVE = "/Users/andrehz/.elevenlabs-key-reserva3";
export const FALA = "Amanhã tem história nova aqui na página. É a da Patricia, fã do Pearl Jam desde mil novecentos e noventa e um. "
  + "Ela já escreveu quarenta e sete histórias, quase todas com nome de música da banda. "
  + "Em junho, publicou uma chamada Off He Goes. "
  + "Meses depois, no Ibirapuera, as amigas dela pediram essa música aos gritos. E o Eddie tocou. "
  + "O post completo sai amanhã, às cinco da tarde. "
  + "E você? Qual música do Pearl Jam queria ver virar história?";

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
