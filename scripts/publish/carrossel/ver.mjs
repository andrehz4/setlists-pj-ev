// Gera o HTML, renderiza os JPGs em saida/ e abre no Mac. Não publica. Uso: npm run carrossel:ver -- <pasta> [paleta]
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { naRaiz } from "../../config.mjs";
import { renderizar } from "./render.mjs";

const [pasta, paleta = "vermelho"] = process.argv.slice(2);
const dir = naRaiz(`reels-especiais/${pasta}`);
if (!pasta || !fs.existsSync(`${dir}/gera.mjs`)) { console.error(`não achei ${dir}/gera.mjs`); process.exit(1); }
execFileSync("node", [`${dir}/gera.mjs`], { stdio: "inherit" });
fs.rmSync(`${dir}/saida`, { recursive: true, force: true }); // slide antigo a mais não pode sobrar e ir pro ar
const jpgs = await renderizar(`${dir}/design/carrossel.html`, `${dir}/saida`, paleta);
console.log(jpgs.join("\n"));
if (process.platform === "darwin" && !process.env.SEM_ABRIR) execFileSync("open", jpgs);
