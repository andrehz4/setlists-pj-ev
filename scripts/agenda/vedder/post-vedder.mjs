// Post de feed "Agenda Eddie Vedder cover" (quarta 10:07 BRT): shows com formato "vedder" dos próximos 14 dias,
// arte única e legenda com o @ da banda e da casa. Workflow agenda-vedder.yml. Módulo apartado:
// só roda com AGENDA_VEDDER=1 e só publica com AGENDA_PUBLICAR=1 (variáveis do repo); sem a 2a, gera a arte e
// mostra a legenda. Fora da fila de notícias (nunca entra no reel). Idempotente por semana ISO (_vedder-log.json).
// Flags: --dry-run, --no-git. AGENDA_DIA força o dia (teste).
import fs from "node:fs/promises";
import { naRaiz } from "../../config.mjs";
import { lerEstado, gravarEstado } from "../../lib/estado.mjs";
import { commitAndPush } from "../../lib/git.mjs";
import { enviarTelegram } from "../../lib/telegram.mjs";
import { diaBRT } from "../../lib/brt.mjs";
import { publicarViaR2 } from "../../publish/midia-r2.mjs";
import { publishSingleImage } from "../../publish/instagram.mjs";
import { getCurrentCycleColor } from "../../publish/color-cycle.mjs";
import { readQueue } from "../../publish/queue.mjs";
import { isoWeekKey } from "../../publish/reel-week.mjs";
import { contasDaSemana, somaDias } from "../redes/semana.mjs";
import { gerarArteSemana } from "../redes/arte-semana.mjs";
import { showsVedder, legendaVedder, CABECALHO, DIAS } from "./post.mjs";

const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");
const NO_GIT = args.includes("--no-git");
const PUBLICAR = process.env.AGENDA_PUBLICAR === "1" && !DRY;
const LOG = naRaiz("media/agenda/_vedder-log.json");
const PASTA = naRaiz("media/agenda/stories");
const REPO = process.env.REPO_PUBLIC_BASE || "https://raw.githubusercontent.com/andrehz4/setlists-pj-ev/main";

async function urlPublica(arquivo, semana) {
  const nome = arquivo.split("/").pop();
  const url = await publicarViaR2(arquivo, `stories/${nome}`);
  if (url) return url;
  await commitAndPush(["media/agenda/stories/"], `agenda: arte Eddie Vedder ${semana}`, { dry: NO_GIT });
  return `${REPO}/media/agenda/stories/${nome}`;
}

async function main() {
  if (process.env.AGENDA_VEDDER !== "1") return console.log("[agenda-vedder] desligado (AGENDA_VEDDER != 1)");
  const inicio = process.env.AGENDA_DIA || diaBRT();
  const fim = somaDias(inicio, DIAS - 1);
  const semana = isoWeekKey(new Date(`${inicio}T12:00:00Z`));
  const log = await lerEstado(LOG, { entradas: [] });
  if (log.entradas.some((e) => e.semana === semana && e.postId)) return console.log(`[agenda-vedder] ${semana} já publicada`);
  const { shows } = await lerEstado(naRaiz("media/agenda/shows.json"), { shows: [] });
  const lista = showsVedder(shows, inicio);
  console.log(`[agenda-vedder] ${semana} (${inicio} a ${fim}): ${lista.length} show(s) | publicar=${PUBLICAR}`);
  if (!lista.length) return;
  const legenda = legendaVedder(lista, inicio);
  const contas = contasDaSemana(lista);
  const cor = getCurrentCycleColor((await readQueue()).postCount);
  await fs.mkdir(PASTA, { recursive: true });
  const arquivo = `${PASTA}/agenda-vedder-${semana}.jpg`;
  await gerarArteSemana(lista, inicio, fim, arquivo, cor, CABECALHO);
  console.log(`${legenda}\n[agenda-vedder] arte: ${arquivo} | marcar: ${contas.join(", ")}`);
  if (!PUBLICAR) return;
  const r = await publishSingleImage({ imageUrl: await urlPublica(arquivo, semana), caption: legenda, contas });
  console.log(`[agenda-vedder] OK postId=${r.postId} marcou=${r.marcou}`);
  log.entradas.push({ semana, postId: r.postId, marcou: r.marcou, shows: lista.map((s) => s.id), em: new Date().toISOString() });
  log.entradas = log.entradas.slice(-60);
  await gravarEstado(LOG, log);
  await commitAndPush(["media/agenda/_vedder-log.json"], `agenda: post Eddie Vedder ${semana}`, { dry: NO_GIT });
  await enviarTelegram(`🎤 <b>Agenda Eddie Vedder publicada</b> (${lista.length} show(s))${r.marcou ? "" : ", sem marcação"}`, { prefixo: "[agenda-vedder]" });
}

main().catch((e) => {
  console.error("[agenda-vedder] FATAL:", e);
  process.exit(1);
});
