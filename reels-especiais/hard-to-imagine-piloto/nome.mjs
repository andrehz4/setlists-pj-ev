// Nome do quadro na letra dos setlists: amplia o PNG do gerador oficial, refaz a borda e pinta. Uso: node nome.mjs [#cor] [saida.png]
// Origem fora do git: reels-especiais/letra-eddie/musicas/song-images-4/hard-to-imagine.png
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const aqui = (p) => fileURLToPath(new URL(p, import.meta.url));
const cor = process.argv[2] || "#2FB457";
const saida = process.argv[3] || aqui("./design/uploads/nome.png");
const CORTE = 150; // acima disso é tinta; maior = traço mais fino
const alfa = await sharp(aqui("../letra-eddie/musicas/song-images-4/hard-to-imagine.png")).extractChannel("alpha").toBuffer();
const { data, info } = await sharp(alfa).resize({ width: 2268, kernel: "cubic" }).blur(5).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
const tinta = Buffer.from(data.map((v) => Math.max(0, Math.min(255, (v - CORTE) * 12 + 128))));
const fundo = { create: { width: info.width, height: info.height, channels: 3, background: cor } };
const png = await sharp(fundo).joinChannel(tinta, { raw: { width: info.width, height: info.height, channels: 1 } }).png().toBuffer();
console.log(saida, (await sharp(png).trim().png().toFile(saida)).width);
