// Gera media/shows-carreira.json: todos os shows do Pearl Jam e do Eddie solo, para o "Shows que você esteve"
// do perfil do fórum. Fonte: media/setlistfm/by-year (setlist.fm). Os shows do acervo do site (dados/shows.js)
// mandam: mesmo id, mesmo local, para não perder o que as pessoas já marcaram.
//   node scripts/forum-shows/gerar.mjs
import fs from "node:fs";
import path from "node:path";
import { naRaiz } from "../config.mjs";

export const SAIDA = "media/shows-carreira.json";
const PAIS = {
  Brazil: "Brasil", "United States": "EUA", England: "Inglaterra", Scotland: "Escócia", Germany: "Alemanha",
  France: "França", Italy: "Itália", Spain: "Espanha", Netherlands: "Holanda", Belgium: "Bélgica", Canada: "Canadá",
  Mexico: "México", Japan: "Japão", Australia: "Austrália", "New Zealand": "Nova Zelândia", Sweden: "Suécia",
  Norway: "Noruega", Denmark: "Dinamarca", Switzerland: "Suíça", Austria: "Áustria", Poland: "Polônia",
  Ireland: "Irlanda", Czechia: "Tchéquia", Hungary: "Hungria", Croatia: "Croácia", Greece: "Grécia",
};
const iso = (d) => d.split("-").reverse().join("-");
const sigla = (artista) => (artista === "Eddie Vedder" ? "ev" : "pj");

export function montar(brutos, doSite) {
  const doAcervo = new Map(doSite.map((s) => [s.id, s]));
  const vistos = new Set();
  const usados = new Set();
  const shows = [];
  const ordem = [...brutos].sort((a, b) => iso(a.eventDate).localeCompare(iso(b.eventDate)) || a.id.localeCompare(b.id));
  for (const b of ordem) {
    if (!b.venue) continue;
    const date = iso(b.eventDate);
    const chave = `${b.artist}|${date}|${b.venue}`;
    if (vistos.has(chave)) continue;
    vistos.add(chave);
    const base = `${sigla(b.artist)}-${date}`;
    const id = usados.has(base) ? `${base}-${b.id}` : base; // dois shows no mesmo dia
    usados.add(id);
    const s = doAcervo.get(id);
    const city = [b.city, PAIS[b.country] || b.country].filter(Boolean).join(", ");
    shows.push({ id, artist: b.artist, date, venue: s?.venue || b.venue, city });
  }
  for (const s of doSite) if (!usados.has(s.id)) shows.push({ id: s.id, artist: s.artist, date: s.date, venue: s.venue, city: s.city });
  return shows.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

export function gerarTexto() {
  const pasta = naRaiz("media/setlistfm/by-year");
  const brutos = fs.readdirSync(pasta).filter((f) => f.endsWith(".json"))
    .flatMap((f) => JSON.parse(fs.readFileSync(path.join(pasta, f), "utf8")).shows);
  const doSite = JSON.parse(fs.readFileSync(naRaiz("media/shows.json"), "utf8")).shows;
  const linhas = montar(brutos, doSite).map((s) => JSON.stringify(s)).join(",\n");
  return `{"credito":"Datas e locais via setlist.fm","shows":[\n${linhas}\n]}\n`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const texto = gerarTexto();
  fs.writeFileSync(naRaiz(SAIDA), texto);
  console.log(`${SAIDA}: ${JSON.parse(texto).shows.length} shows, ${Math.round(texto.length / 1024)} KB`);
}
