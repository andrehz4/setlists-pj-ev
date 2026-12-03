// PILOTO do quadro "Hard to Imagine" (histórias reais de fãs). ESTA HISTÓRIA É FICTÍCIA: serve só pra definir o padrão visual.
// NÃO PUBLICAR. Fotos: acervo próprio (Ibirapuera, 20 e 22/11/2026). Ver: npm run carrossel:ver -- hard-to-imagine-piloto verde-forte
import fs from "node:fs";
import { capaCheia, slide, pagina, em, foto, texto, linha, caixa, aspas } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 7;
const FA = "@nome_do_fa";
const mao = (t, tam = 50, cor = "var(--destaque)") => `<div style="font-family:'Permanent Marker',cursive;font-size:${tam}px;line-height:1.1;color:${cor};">${t}</div>`;
// Nome do quadro na letra dos setlists (gerar antes: node nome.mjs).
const nome = (larg) => `<img src="uploads/nome.png" alt="Hard to Imagine" style="display:block;width:${larg}px;">`;
const vaga = `<div style="background:var(--claro);padding:12px;transform:rotate(-2deg);width:400px;"><div style="width:400px;height:500px;background:var(--papel2);color:var(--fundo);display:flex;align-items:center;justify-content:center;text-align:center;font-weight:900;font-size:38px;line-height:1.2;">FOTO<br>DO FÃ<br>AQUI</div></div>`;
const carimbo = em(72, `<div style="background:var(--papel);color:var(--fundo);font-weight:900;font-size:20px;letter-spacing:.06em;padding:10px 14px;">PILOTO · HISTÓRIA FICTÍCIA</div>`, "right:64px;");

const slides = [
  capaCheia({ arq: "capa.jpg", chapeu: "HARD TO IMAGINE #0", pos: "50% 12%", altura: 960, tam: 132, credito: "Foto: crédito aqui",
    titulo: `${nome(800)}<div style="height:22px"></div>Perdi o celular. Ele voltou com o vídeo`,
    apoio: mao("Difícil de imaginar. Mas aconteceu comigo.", 40, "var(--claro)") + `<div style="margin-top:12px;">${FA}</div>` }),
  slide({ n: 2, total, chapeu: "QUEM CONTA", titulo: "Prazer, sou fã", fonte: "Foto: crédito aqui",
    corpo: em(350, vaga, "left:72px;") + em(350, mao("Nome do fã", 58) + linha + texto("Moro em Campinas e escuto Pearl Jam desde os 13 anos.") + linha
      + texto("Fui sem companhia ver o Eddie no Ibirapuera."), "left:560px;right:72px;")
      + em(960, caixa("Eu só queria uma lembrança.", "Um vídeo da minha música preferida já bastava.")) }),
  slide({ n: 3, total, chapeu: "COMO COMEÇOU", titulo: "Cheguei cedo", fonte: "Foto: @smufdpj",
    corpo: em(310, foto("parque.jpg", 912, 500, 1.2)) + em(890, texto("Deixei o celular guardado a tarde inteira, pra economizar bateria. O plano era filmar uma música só.") + linha
      + texto("Planejei tudo. Menos o que veio depois.")) }),
  slide({ n: 4, total, chapeu: "O SUSTO", titulo: "Cadê o celular?", fonte: "Foto: @smufdpj",
    corpo: em(310, foto("luzes.jpg", 912, 500, -1.2)) + em(890, texto("Todo mundo acendeu a luz do celular. Pus a mão no bolso e o meu não estava lá.") + linha
      + texto("Procurei no chão, perguntei pra quem estava perto e desisti. Vi o resto do show sem tela nenhuma.")) }),
  slide({ n: 5, total, chapeu: "NAS PALAVRAS DE QUEM VIVEU", fonte: "Foto: @smufdpj",
    corpo: em(160, foto("plateia.jpg", 912, 560, 1.2)) + em(890, aspas("Foi o show que eu mais olhei na vida.", 92)) + em(1120, mao(FA, 42)) }),
  slide({ n: 6, total, chapeu: "DIFÍCIL DE IMAGINAR", titulo: "Ele voltou", fonte: "Foto: @smufdpj",
    corpo: em(310, foto("eddie.jpg", 912, 500, -1.2)) + em(890, texto("Na saída, uma moça me chamou. Ela tinha achado o celular e filmado a música pela câmera da tela bloqueada.") + linha
      + texto("Era a minha preferida. Ela não tinha como saber.", 38, "var(--destaque)")) }),
  slide({ n: 7, total, chapeu: "HARD TO IMAGINE", titulo: "E com você?",
    corpo: em(330, mao("Aconteceu com você também?", 62)) + em(490, texto(`Você tem uma história única com o Pearl Jam, igual à de <span style="color:var(--destaque)">${FA}</span>?`, 54))
      + em(800, caixa("Manda pra gente por DM", "ou conta aqui nos comentários. A próxima pode ser a sua."))
      + em(1050, nome(700)) }),
].map((s) => s.replace(/<\/div>$/, `${carimbo}</div>`));

const html = pagina(slides).replace("&family=Archivo", "&family=Permanent+Marker&family=Archivo");
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), html);
console.log("design/carrossel.html:", slides.length, "slides");
