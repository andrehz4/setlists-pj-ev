// Posta o reel do dia do Bruno (só Instagram). Desligado sem BRUNO_DIARIO=1. Uso: node scripts/publish/bruno/run.mjs [--dry-run]
// Freio: se o reel anterior sumiu do Instagram (remoção), não posta mais nada e avisa no Telegram.
import { GRAPH_IG } from "../../config.mjs";
import { enviarTelegram, escHtml } from "../../lib/telegram.mjs";
import { publicarEspecial } from "../reel/especial.mjs";
import { PASTA, diaBrt, doDia, lerFila, ultimoPublicado } from "./fila.mjs";

// true = no ar, false = removido, null = não deu para saber (rede, limite): nesse caso segue.
export async function noAr(postId, { fetchImpl = fetch, token = process.env.IG_ACCESS_TOKEN } = {}) {
  try {
    const r = await (await fetchImpl(`${GRAPH_IG}/${postId}?fields=id&access_token=${encodeURIComponent(token)}`)).json();
    if (r.id) return true;
    return r.error?.code === 100 && r.error?.error_subcode === 33 ? false : null;
  } catch { return null; }
}

export async function rodar({ dry = false, hoje = diaBrt(), ligado = process.env.BRUNO_DIARIO === "1", deps = {} } = {}) {
  const fila = await (deps.lerFila || lerFila)();
  const post = doDia(fila, hoje);
  if (!post) { console.log(`[bruno] nada para ${hoje}`); return "nada"; }
  if (!ligado && !dry) { console.log("[bruno] desligado (BRUNO_DIARIO)"); return "desligado"; }
  const antes = ultimoPublicado(fila);
  if (!dry && antes && (await (deps.noAr || noAr)(antes.publicado.postId)) === false) {
    await (deps.enviarTelegram || enviarTelegram)(`⛔ <b>Bruno parado</b>: o reel anterior (${escHtml(antes.id)}) sumiu do Instagram. Nada foi postado hoje.`);
    return "freio";
  }
  await (deps.publicar || publicarEspecial)(`${PASTA}/${post.id}`, { dry });
  return post.id;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  rodar({ dry: process.argv.includes("--dry-run") }).catch((e) => { console.error(`[bruno] FALHA: ${e.message}`); process.exit(1); });
}
