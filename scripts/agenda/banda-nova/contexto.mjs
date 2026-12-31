// O que existe no disco sobre as bandas, lido uma vez só. Nada aqui escreve nem usa rede.
import fs from "node:fs";
import { naRaiz } from "../../config.mjs";
import { lerEstado } from "../../lib/estado.mjs";

// Slug da página de cada banda: o pacote publicado guarda a conta ({slug:"lost-dogs",conta:"pearljamsp",...}).
export function slugsDasPaginas(pasta = naRaiz("setlist")) {
  const out = {};
  for (const slug of fs.existsSync(pasta) ? fs.readdirSync(pasta) : []) {
    const js = fs.statSync(`${pasta}/${slug}`).isDirectory() && fs.readdirSync(`${pasta}/${slug}`).find((f) => /^gerador\..+\.js$/.test(f));
    const m = js && fs.readFileSync(`${pasta}/${slug}/${js}`, "utf8").match(/slug:\s*["']([^"']+)["'],\s*conta:\s*["']([^"']+)["']/);
    if (m) out[m[2]] = m[1];
  }
  return out;
}

export async function lerContexto() {
  const agenda = await lerEstado(naRaiz("media/agenda/shows.json"), { shows: [], bandas: {} });
  const { bandas } = await lerEstado(naRaiz("media/agenda/bandas.json"), { bandas: [] });
  const trechos = (conta) => {
    const f = naRaiz(`media/reels-clips/covers/${conta}/clips.json`);
    return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")).clips.length : 0;
  };
  return { bandas, ctx: { bandas, shows: agenda.shows, infos: agenda.bandas || {}, agora: Date.now(), slugs: slugsDasPaginas(),
    tem: (p) => fs.existsSync(naRaiz(p)), temAbs: (p) => fs.existsSync(p), trechos } };
}
