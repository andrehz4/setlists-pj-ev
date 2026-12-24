// Confere as fichas do Decifra. Uso: node scripts/publish/decifra/conferir.mjs [ficha.json]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { conferirFicha } from "./regras.mjs";

const PASTA = path.join(path.dirname(fileURLToPath(import.meta.url)), "fichas");
const alvos = process.argv[2]
  ? [path.resolve(process.argv[2])]
  : fs.readdirSync(PASTA).filter((f) => f.endsWith(".json")).map((f) => path.join(PASTA, f));

let total = 0;
for (const alvo of alvos) {
  const erros = conferirFicha(JSON.parse(fs.readFileSync(alvo, "utf8")));
  total += erros.length;
  console.log(`${path.basename(alvo)}: ${erros.length ? "BARRADA" : "ok, toda frase tem base"}`);
  erros.forEach((e) => console.log(`  - ${e}`));
}
process.exit(total ? 1 : 0);
