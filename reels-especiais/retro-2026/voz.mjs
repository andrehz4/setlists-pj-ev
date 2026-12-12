// Narração da Retrô 2026 (roteiro v8, docs/RETRO-2026-ROTEIRO.md), Ana Alice, uma faixa por bloco.
// Uso: node voz.mjs [--conferir] [--refazer b01,b07]
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { checarFala } from "../../scripts/lib/pronuncia.mjs";
import { MODELO } from "../../scripts/publish/narracao/elevenlabs.mjs";

const VOZ = "ORgG8rwdAiMYRug8RJwR";
const CHAVE = "/Users/andrehz/.elevenlabs-key-reserva3";
// Reação entre colchetes só vai pra voz.
export const BLOCOS = [
  ["b00", "[excited] Que ano pra quem respira Pearl Jam no Brasil."],
  ["b01", "O Eddie veio para o Ibirapuera: dois dias de cobertura ao vivo e quinze especiais."],
  ["b02", "No palco, a guitarra verde de Lukin e Wishlist era brasileira: a Brazilcaster, feita pelo Sérgio Vedder."],
  ["b03a", "Desde abril, o site reúne seiscentas e setenta notícias em português, duzentas e vinte e sete letras traduzidas e interpretadas, e a Timeline dos vinte e cinco shows no Brasil."],
  ["b03b", "Tem Cifras e Tabs com som: dá para ouvir só o baixo do Jeff, com o baterista certo de cada fase. Tem fórum, gerador de setlist e tutorial nos cento e oitenta e três dias de stories."],
  ["b04", "Noventa e três cápsulas revirando a história e os bastidores do Pearl Jam."],
  ["b05", "Nos Especiais, teve Montana Grind, Rodman e a turnê do desarmamento. Rolou Show da Semana, Better Man no Música em Quatro Décadas e Black no Som e Letra."],
  ["b06", "Toda semana bateu ponto: Quiz de Quarta, Top Cinco da Semana e o Resumão de domingo."],
  ["b07", "Teve Agenda da Semana com doze bandas tributo de Pearl Jam e Eddie Vedder pelo país."],
  ["b08", "Nosso quadro novo, Hard to Imagine, traz histórias reais de quem cruzou o caminho da banda."],
  ["b09", "Em dois mil e vinte e seis o Eddie veio. Quem sabe o Pearl Jam no Brasil em dois mil e vinte e sete? E se não vier, a gente noticia cada segundo."],
  ["b10", "[warmly] De fã para fã: obrigado. [softly] E agora a gente quer ouvir você. O que achou desses primeiros meses do Só mais um fã do Pearl Jam? Foi o que você esperava? Tem alguma ideia? Deixa aqui nos comentários. [warmly] E compartilha com aquele amigo que ama essa banda tanto quanto você."],
];

let bloq = false;
for (const [i, t] of BLOCOS) for (const a of checarFala(t.replace(/\[[a-z ]+\] /g, ""))) {
  console.log(`bloco ${i}:`, a.nivel, a.motivo); bloq ||= a.nivel === "bloqueia";
}
if (bloq) process.exit(1);
if (process.argv.includes("--conferir")) process.exit(0);
const i = process.argv.indexOf("--refazer"), refazer = i > 0 ? process.argv[i + 1].split(",") : [];
const chave = readFileSync(CHAVE, "utf8").trim();
for (const [n, texto] of BLOCOS) {
  const destino = new URL(`./voz/${n}.mp3`, import.meta.url);
  if (existsSync(destino) && !refazer.includes(n)) continue;
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ}?output_format=mp3_44100_192`, {
    method: "POST", headers: { "xi-api-key": chave, "Content-Type": "application/json" },
    body: JSON.stringify({ text: texto, model_id: MODELO, language_code: "pt" }), signal: AbortSignal.timeout(90000) });
  if (!r.ok) throw new Error(`bloco ${n}: ElevenLabs HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
  writeFileSync(destino, Buffer.from(await r.arrayBuffer()));
  console.log(`bloco ${n} ok, créditos:`, r.headers.get("character-cost"));
}
