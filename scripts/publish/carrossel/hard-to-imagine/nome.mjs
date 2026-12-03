// Nome do quadro na letra dos setlists: amplia o PNG do gerador oficial, refaz a borda e pinta de verde.
// A origem fica fora do git (só no Mac). Uso: node nome.mjs <saida.png> [#cor]
import fs from "node:fs";
import sharp from "sharp";
import { pathToFileURL } from "node:url";
import { naRaiz } from "../../../config.mjs";
import { PALETAS } from "../paletas.mjs";

export const ORIGEM = naRaiz("reels-especiais/letra-eddie/musicas/song-images-4/hard-to-imagine.png");
const CORTE = 150; // acima disso é tinta; maior = traço mais fino

export async function desenharNome(saida, cor = PALETAS["verde-forte"].destaque, origem = ORIGEM) {
  if (!fs.existsSync(origem)) throw new Error(`falta o desenho do nome: ${origem}`);
  const alfa = await sharp(origem).extractChannel("alpha").toBuffer();
  const { data, info } = await sharp(alfa).resize({ width: 2268, kernel: "cubic" }).blur(5).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const tinta = Buffer.from(data.map((v) => Math.max(0, Math.min(255, (v - CORTE) * 12 + 128))));
  const png = await sharp({ create: { width, height, channels: 3, background: cor } })
    .joinChannel(tinta, { raw: { width, height, channels: 1 } }).png().toBuffer();
  await sharp(png).trim().png().toFile(saida);
  return saida;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) console.log(await desenharNome(process.argv[2], process.argv[3]));
