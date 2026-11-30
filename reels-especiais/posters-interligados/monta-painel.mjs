// Monta design/uploads/painel.png: pôster de sexta (Ian Williams) a 1054 px de altura + o de domingo (Munk One)
// escalado por ESCALA e subido SOBE px, pra a ponte e o morro baterem na emenda.
// Uso: node reels-especiais/posters-interligados/monta-painel.mjs [escala] [sobe] [saida.png]
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const H = 1054;
const [s = 1.058, t = 61] = process.argv.slice(2, 4).map(Number);
const saida = process.argv[4] || path.join(dir, "design/uploads/painel.png");
const ian = await sharp(path.join(dir, "../poster-ian-williams/design/uploads/poster.png")).resize({ height: H }).toBuffer();
const IW = (await sharp(ian).metadata()).width;
let mk = await sharp(path.join(dir, "../poster-munk-one/design/uploads/poster.png")).resize({ height: Math.round(1054 * s) }).toBuffer();
const MW = (await sharp(mk).metadata()).width;
mk = await sharp(mk).extract({ left: 0, top: t, width: MW, height: H }).toBuffer();
await sharp({ create: { width: IW + MW, height: H, channels: 3, background: "#000" } })
  .composite([{ input: ian, left: 0, top: 0 }, { input: mk, left: IW, top: 0 }]).png().toFile(saida);
console.log(`painel ${IW + MW}x${H}, emenda em x=${IW}, domingo ${MW} px`);
