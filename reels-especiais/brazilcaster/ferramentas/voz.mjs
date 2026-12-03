// Grava a narração (Ana Alice, eleven_v4, conta paga) em assets/voz/<trecho>.mp3, com cache por texto. --conferir não gasta crédito.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { checarFala } from "../../../scripts/lib/pronuncia.mjs";
import { duracao, nomeDoArquivo } from "../../../scripts/publish/agenda-reel/voz.mjs";
import { MODELO } from "../../../scripts/publish/narracao/elevenlabs.mjs";
import { FALAS } from "./falas.mjs";
const VOZ = "ORgG8rwdAiMYRug8RJwR", CHAVE = process.env.ELEVEN_CHAVE || "/Users/andrehz/.elevenlabs-key-reserva3";
let ruim = false;
for (const [n, t] of Object.entries(FALAS)) for (const a of checarFala(t)) { console.log(n, a.nivel, a.motivo); ruim ||= a.nivel === "bloqueia"; }
if (ruim) process.exit(1);
if (process.argv.includes("--conferir")) process.exit(0);
mkdirSync("assets/voz/cache", { recursive: true });
let gasto = 0;
for (const [n, text] of Object.entries(FALAS)) {
  const arq = "assets/voz/cache/" + nomeDoArquivo(VOZ, text);
  if (!existsSync(arq)) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ}?output_format=mp3_44100_192`, {
      method: "POST", headers: { "xi-api-key": readFileSync(CHAVE, "utf8").trim(), "Content-Type": "application/json" },
      body: JSON.stringify({ text, model_id: MODELO, language_code: "pt" }), signal: AbortSignal.timeout(90000),
    });
    if (!r.ok) throw new Error(`ElevenLabs HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
    writeFileSync(arq, Buffer.from(await r.arrayBuffer())); gasto += Number(r.headers.get("character-cost")) || 0;
  }
  copyFileSync(arq, `assets/voz/${n}.mp3`); console.log(n, duracao(arq).toFixed(2));
}
console.log("créditos gastos:", gasto);
