// Narração do story-convite do Hard to Imagine #1 (Ana Alice, ElevenLabs). Uso: node voz.mjs [--conferir]
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { checarFala } from "../../../scripts/lib/pronuncia.mjs";
import { MODELO } from "../../../scripts/publish/narracao/elevenlabs.mjs";

const VOZ = "ORgG8rwdAiMYRug8RJwR";
const CHAVE = "/Users/andrehz/.elevenlabs-key-reserva3";
export const FALA = "Amanhã é o nosso primeiro Hard to Imagine. E a primeira história é a da Natália. "
  + "A gente está muito feliz em trazer histórias reais de fãs, porque essa é a ideia do Só mais um fã do Pearl Jam: "
  + "contar os momentos especiais que vocês viveram com a banda, e levar isso para todo mundo acompanhar. "
  + "A história dela sai amanhã, às cinco da tarde. "
  + "E se você também tem uma história única, manda para a gente por mensagem. "
  + "A gente vai olhar com carinho e trazer aqui, para toda a comunidade, esse momento único que você viveu.";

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
