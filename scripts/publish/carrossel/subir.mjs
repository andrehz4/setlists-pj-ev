// Sobe saida/*.jpg pro R2 e escreve o publicar.json. NÃO posta: quem posta é o publish-reel-especial.yml (TriggerAll).
// Cada subida usa pasta nova (-v2, -v3): o Cloudflare guarda a imagem antiga por horas. Uso: npm run carrossel:subir -- <pasta> "03/12 15:30 BRT"
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { naRaiz } from "../../config.mjs";
import { validarImagens } from "./especial.mjs";

const BUCKET = "smufdpj-midia", BASE = "https://midia.somaisumfadepearljam.com.br/especiais";

export function proximaVersao(pasta, anterior) {
  const m = (anterior?.imagens?.[0] || "").match(/\/especiais\/([^/]+)\//);
  if (!m) return pasta;
  const v = m[1].match(/-v(\d+)$/);
  return `${pasta}-v${v ? +v[1] + 1 : 2}`;
}

// Campos preenchidos à mão que uma nova subida não pode apagar.
const manter = (a) => Object.fromEntries(["marcar", "colaboradores", "story"].filter((k) => a?.[k]).map((k) => [k, a[k]]));

export function montarDoc({ pasta, anterior, legenda, arquivos, quando }) {
  if (anterior?.publicado) throw new Error("este carrossel já foi publicado; crie outra pasta");
  const texto = legenda.trim();
  if (!texto) throw new Error("legenda.txt está vazia");
  if (texto.length > 2200) throw new Error(`legenda com ${texto.length} caracteres (o Instagram aceita 2200)`);
  if (texto.includes("—")) throw new Error("legenda com travessão");
  const destino = proximaVersao(pasta, anterior);
  const imagens = [...arquivos].sort().map((a) => `${BASE}/${destino}/${a}`);
  const erro = validarImagens(imagens);
  if (erro) throw new Error(erro);
  return { destino, doc: { agendado: quando || anterior?.agendado || "a definir", imagens, legenda: texto, ...manter(anterior) } };
}

// Slide carimbado (história de fã sem autorização, piloto) não vai pro ar.
export function barrarRascunho(html) {
  if (html.includes("data-rascunho")) throw new Error("slides com carimbo de rascunho: falta a autorização da pessoa (autorizado: true e carrossel:ver de novo)");
}

async function main([pasta, quando]) {
  const dir = naRaiz(`reels-especiais/${pasta}`), json = `${dir}/publicar.json`, pagina = `${dir}/design/carrossel.html`;
  if (fs.existsSync(pagina)) barrarRascunho(fs.readFileSync(pagina, "utf8"));
  const anterior = fs.existsSync(json) ? JSON.parse(fs.readFileSync(json, "utf8")) : null;
  const arquivos = fs.readdirSync(`${dir}/saida`).filter((f) => /^\d\d\.jpg$/.test(f));
  const { destino, doc } = montarDoc({ pasta, anterior, quando, arquivos, legenda: fs.readFileSync(`${dir}/legenda.txt`, "utf8") });
  for (const a of [...arquivos].sort()) {
    execFileSync("npx", ["--yes", "wrangler", "r2", "object", "put", `${BUCKET}/especiais/${destino}/${a}`, "--file", `${dir}/saida/${a}`,
      "--content-type", "image/jpeg", "--remote"], { stdio: ["ignore", "ignore", "inherit"] });
    const r = await fetch(`${BASE}/${destino}/${a}`);
    if (!r.ok || !Buffer.from(await r.arrayBuffer()).equals(fs.readFileSync(`${dir}/saida/${a}`))) throw new Error(`${a} no ar está diferente do local`);
    console.log(a, "ok");
  }
  fs.writeFileSync(json, JSON.stringify(doc, null, 2) + "\n");
  console.log(`publicar.json pronto (${doc.imagens.length} imagens, especiais/${destino}). Próximo: commit, push e teste seco (README).`);
  if (!doc.story) console.warn("⚠️  FALTA O STORY: programar no TriggerAll (story-avulso) e anotar no campo \"story\" do publicar.json.");
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exit(1); });
