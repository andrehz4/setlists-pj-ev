// Pausa de publicação por janela de horário (ex.: deixar um carrossel especial sozinho no feed).
// Lê media/news/_pausa.json: { "janelas": [{ "de": ISO, "ate": ISO, "motivo": "..." }] }.
// Sem arquivo = sem pausa. JSON corrompido derruba a run (regra do projeto, não silenciar).
// Usado no início do run-publish (feed) e do run-publish-story. Itens ficam na fila pra próxima run.
import fs from "node:fs";
import { naRaiz } from "../../config.mjs";

export const PAUSA_PATH = naRaiz("media/news/_pausa.json");

export function janelaAtiva(doc, agora = new Date()) {
  const t = agora.getTime();
  return (doc?.janelas || []).find((j) => Date.parse(j.de) <= t && t < Date.parse(j.ate)) || null;
}

export function emPausa(agora = new Date(), caminho = PAUSA_PATH) {
  if (!fs.existsSync(caminho)) return null;
  return janelaAtiva(JSON.parse(fs.readFileSync(caminho, "utf8")), agora);
}
