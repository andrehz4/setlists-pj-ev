// Cria a pasta de um carrossel especial pronta pra editar. Uso: npm run carrossel:novo -- <pasta> [paleta]
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { naRaiz } from "../../config.mjs";
import { resolverPaleta } from "./paletas.mjs";

export const NOME_OK = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const modeloGera = (pasta, paleta) => `// Gera design/carrossel.html: TEMA AQUI. Fontes: LISTAR AQUI.
// Imagens em design/uploads/ (fora do git). Ver: npm run carrossel:ver -- ${pasta} ${paleta}
import fs from "node:fs";
import { capaCheia, slide, pagina, em, foto, texto, linha, caixa } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 3;
const slides = [
  capaCheia({ arq: "capa.jpg", chapeu: "CHAPÉU", titulo: "Título de impacto", apoio: "Uma frase que dá vontade de arrastar.", credito: "Imagem: @credito", pos: "50% 50%" }),
  slide({ n: 2, total, chapeu: "O FATO", titulo: "Título curto", fonte: "Fonte: X · Imagem: Y",
    corpo: em(310, foto("foto2.jpg", 912, 450, 1.2)) + em(830, texto("Primeiro parágrafo.") + linha + texto("Segundo parágrafo.")) }),
  slide({ n: 3, total, chapeu: "E VOCÊ?", titulo: "Sua vez", corpo: em(500, caixa("Pergunta pro fã responder?", "Conta nos comentários.")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
`;

export function criar(pasta, paleta = "vermelho", base = naRaiz("reels-especiais")) {
  if (!NOME_OK.test(pasta || "")) throw new Error("nome da pasta: só minúsculas, números e hífen (ex.: montana-grind)");
  resolverPaleta(paleta);
  const dir = path.join(base, pasta);
  if (fs.existsSync(dir)) throw new Error(`já existe: ${dir}`);
  fs.mkdirSync(path.join(dir, "design/uploads"), { recursive: true });
  fs.copyFileSync(naRaiz("media/carrossel/ranking/support.js"), path.join(dir, "design/support.js"));
  fs.copyFileSync(naRaiz("media/agenda/reel-design/assets/selo-smufdpj.jpg"), path.join(dir, "design/uploads/selo-smufdpj.jpg"));
  fs.writeFileSync(path.join(dir, "gera.mjs"), modeloGera(pasta, paleta));
  fs.writeFileSync(path.join(dir, "legenda.txt"), "");
  fs.writeFileSync(path.join(dir, ".gitignore"), "design/\nsaida/\nbruto/\nfontes/\n");
  return dir;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  try { console.log("criado:", criar(process.argv[2], process.argv[3])); } catch (e) { console.error(e.message); process.exit(1); }
}
