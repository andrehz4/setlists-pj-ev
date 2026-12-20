// Manchete gravada antes, à mão (ex.: pelo MCP do ElevenLabs com desconto): mesmo nome por voz e texto em
// narracao/prontas/. Só é lida, nunca gravada pelo robô (não enche o git toda semana).
import { createHash } from "node:crypto";
import path from "node:path";

export function arquivoPronto(texto, voz, dir) {
  const h = createHash("sha1").update(`${voz.id}|${texto}`).digest("hex").slice(0, 8);
  return path.join(dir, "prontas", `${voz.nome.toLowerCase()}-${h}.mp3`);
}
