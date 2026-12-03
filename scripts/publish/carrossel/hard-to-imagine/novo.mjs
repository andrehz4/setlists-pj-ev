// Cria a pasta de uma história nova. Uso: npm run historia:nova -- <pasta> <numero> <@fa>
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { naRaiz } from "../../../config.mjs";
import { criar } from "../novo.mjs";
import { desenharNome } from "./nome.mjs";

export const modeloHistoria = (pasta, numero, fa) => `// Hard to Imagine #${numero}. Fotos em design/uploads/ (fora do git). Ver: npm run carrossel:ver -- ${pasta} verde-forte
import fs from "node:fs";
import { montarHistoria } from "../../scripts/publish/carrossel/hard-to-imagine/molde.mjs";

const html = montarHistoria({
  numero: ${numero}, fa: "${fa}",
  autorizado: false, // só virar true com o "pode publicar" da pessoa por escrito (história, fotos, nome e @)
  capa: { foto: "capa.jpg", titulo: "Título em primeira pessoa", credito: "Foto: quem tirou", pos: "50% 50%" },
  quem: { titulo: "Prazer, sou fã", nome: "Nome", textos: ["De onde é.", "Desde quando ouve."], caixa: ["Frase forte.", "Complemento."] }, // com foto: "fa.jpg", pôr credito
  cenas: [
    { chapeu: "COMO COMEÇOU", titulo: "Título curto", foto: "1.jpg", credito: "Foto: quem tirou", textos: ["Parágrafo.", "Parágrafo."] },
    { chapeu: "O SUSTO", titulo: "Título curto", foto: "2.jpg", credito: "Foto: quem tirou", textos: ["Parágrafo."] },
    { frase: "Frase exata da pessoa.", foto: "3.jpg", credito: "Foto: quem tirou" },
    { chapeu: "DIFÍCIL DE IMAGINAR", titulo: "A virada", foto: "4.jpg", credito: "Foto: quem tirou", textos: ["Parágrafo."], destaque: "Última linha em verde." },
  ],
});
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), html);
`;

export function criarHistoria(pasta, numero, fa, base) {
  if (!/^\d+$/.test(numero || "") || !/^@[\w.]+$/.test(fa || "")) throw new Error("uso: npm run historia:nova -- <pasta> <numero> <@fa>");
  const dir = criar(pasta, "verde-forte", base);
  fs.writeFileSync(`${dir}/gera.mjs`, modeloHistoria(pasta, numero, fa));
  return dir;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  try {
    const dir = criarHistoria(...process.argv.slice(2, 5), naRaiz("reels-especiais"));
    console.log("criado:", dir);
    await desenharNome(`${dir}/design/uploads/nome.png`);
  } catch (e) { console.error(e.message); process.exit(1); }
}
