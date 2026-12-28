// Vigia: avisa no Telegram quando um carrossel sai nos próximos dias e ninguém registrou o story dele.
// Nasceu em 27/12/2026: o story da Patricia (Hard to Imagine) ficou "pra subir à mão" e atrasou 4 h.
// O registro é o campo "story" do publicar.json: "TriggerAll #056, 03/02/2027 11:30", "postado (IG 179...)" ou "sem story".
// Uso: node scripts/publish/carrossel/vigia-story.mjs [--dry-run]
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { naRaiz } from "../../config.mjs";
import { enviarTelegram, escHtml } from "../../lib/telegram.mjs";

const DIA = 86400000;
export const DIAS_ANTES = 5;

// Dia do post em BRT (00:00). "28/12 17:00 BRT" não tem ano: vale o mais perto de hoje. Texto sem data devolve null.
export function diaDoPost(agendado, agora = new Date()) {
  const t = String(agendado || "");
  const iso = t.match(/^(\d{4})-(\d\d)-(\d\d)/), br = t.match(/\b(\d\d)\/(\d\d)(?:\/(\d{4}))?/);
  const em = (a, m, d) => new Date(`${a}-${m}-${d}T00:00:00-03:00`);
  if (iso) return em(iso[1], iso[2], iso[3]);
  if (!br) return null;
  if (br[3]) return em(br[3], br[2], br[1]);
  const ano = agora.getUTCFullYear();
  return [ano - 1, ano, ano + 1].map((a) => em(a, br[2], br[1])).sort((x, y) => Math.abs(x - agora) - Math.abs(y - agora))[0];
}

export function semStory(docs, agora = new Date(), dias = DIAS_ANTES) {
  return docs.filter(({ doc }) => {
    if (doc.publicado || !doc.imagens || String(doc.story || "").trim()) return false;
    const dia = diaDoPost(doc.agendado, agora);
    return dia && dia.getTime() + DIA > agora.getTime() && dia.getTime() - agora.getTime() <= dias * DIA;
  });
}

export function lerDocs(raiz = naRaiz("reels-especiais")) {
  return fs.readdirSync(raiz).filter((p) => fs.existsSync(`${raiz}/${p}/publicar.json`))
    .map((pasta) => ({ pasta, doc: JSON.parse(fs.readFileSync(`${raiz}/${pasta}/publicar.json`, "utf8")) }));
}

export function mensagem(faltam) {
  return ["⚠️ <b>Carrossel programado SEM story</b>", "", ...faltam.map(({ pasta, doc }) => `• ${escHtml(pasta)}: post ${escHtml(doc.agendado)}`),
    "", "Programar o story no TriggerAll (story-avulso) e anotar no campo \"story\" do publicar.json."].join("\n");
}

async function main() {
  const faltam = semStory(lerDocs());
  if (!faltam.length) return console.log("[vigia-story] tudo certo, nenhum carrossel próximo sem story");
  console.log(mensagem(faltam));
  if (process.argv.includes("--dry-run")) return;
  if (!await enviarTelegram(mensagem(faltam), { prefixo: "[vigia-story]" })) process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) await main();
