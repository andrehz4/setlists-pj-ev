// PILOTO do quadro "Hard to Imagine". ESTA HISTÓRIA É FICTÍCIA: serve só de exemplo do molde. NÃO PUBLICAR (autorizado fica false).
// Fotos: acervo do Ibirapuera (fora do git). Ver: npm run carrossel:ver -- hard-to-imagine-piloto verde-forte
import fs from "node:fs";
import { montarHistoria } from "../../scripts/publish/carrossel/hard-to-imagine/molde.mjs";

const credito = "Foto: @smufdpj";
const html = montarHistoria({
  numero: 0, fa: "@nome_do_fa", autorizado: false, carimbo: "PILOTO · HISTÓRIA FICTÍCIA",
  capa: { foto: "capa.jpg", titulo: "Perdi o celular. Ele voltou com o vídeo", credito: "Foto: crédito aqui", pos: "50% 12%" },
  quem: { titulo: "Prazer, sou fã", nome: "Nome do fã", credito: "Foto: crédito aqui",
    textos: ["Moro em Campinas e escuto Pearl Jam desde os 13 anos.", "Fui sem companhia ver o Eddie no Ibirapuera."],
    caixa: ["Eu só queria uma lembrança.", "Um vídeo da minha música preferida já bastava."] },
  cenas: [
    { chapeu: "COMO COMEÇOU", titulo: "Cheguei cedo", foto: "parque.jpg", credito,
      textos: ["Deixei o celular guardado a tarde inteira, pra economizar bateria. O plano era filmar uma música só.", "Planejei tudo. Menos o que veio depois."] },
    { chapeu: "O SUSTO", titulo: "Cadê o celular?", foto: "luzes.jpg", credito,
      textos: ["Todo mundo acendeu a luz do celular. Pus a mão no bolso e o meu não estava lá.", "Procurei no chão, perguntei pra quem estava perto e desisti. Vi o resto do show sem tela nenhuma."] },
    { frase: "Foi o show que eu mais olhei na vida.", foto: "plateia.jpg", credito },
    { chapeu: "DIFÍCIL DE IMAGINAR", titulo: "Ele voltou", foto: "eddie.jpg", credito, destaque: "Era a minha preferida. Ela não tinha como saber.",
      textos: ["Na saída, uma moça me chamou. Ela tinha achado o celular e filmado a música pela câmera da tela bloqueada."] },
  ],
});
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), html);
