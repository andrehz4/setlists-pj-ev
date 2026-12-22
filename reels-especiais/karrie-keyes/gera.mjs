// Gera design/carrossel.html: homenagem a Karrie Keyes, engenheira de monitor do Pearl Jam desde 1992 (aniversário 22/12/2026).
// Fontes: Wikipedia (Karrie Keyes), Tenho Mais Discos Que Amigos (2016, a partir da NPR), NAMM Oral History (2020),
// entrevista "Candle of Thought" da Wishlist Foundation no YouTube (jyWBfskF1Ks), She Rocks Awards 2017 (OMFcC2Qbuc8),
// post da Wishlist Foundation (22/12/2026). Fotos: capa do TMDQA; quadros dos dois vídeos. Ver: npm run carrossel:ver -- karrie-keyes laranja
import fs from "node:fs";
import { capaCheia, slide, pagina, em, foto, texto, linha, caixa, grande, aspas } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 10;
const W = "Fonte: Wikipedia";
const WL = "Fonte e imagem: Wishlist Foundation";
// Ano em destaque seguido do texto
const ano = (a, t, tam = 40) => `<div style="font-family:'Big Shoulders Display',sans-serif;font-weight:900;font-size:70px;color:var(--destaque);">${a}</div>${texto(t, tam)}`;

const slides = [
  capaCheia({ arq: "capa.jpg", chapeu: "HOJE É ANIVERSÁRIO DELA", pos: "50% 30%", tam: 124,
    titulo: "A mulher que faz o <span style=\"color:var(--destaque)\">Eddie Vedder</span> se ouvir",
    apoio: "Karrie Keyes cuida do som do Pearl Jam no palco desde 1992.", credito: "Foto: reprodução TMDQA · @karberry67" }),
  slide({ n: 2, total, chapeu: "O QUE ELA FAZ", titulo: "O som do palco", fonte: "Fontes: Wikipedia, TMDQA (NPR)",
    corpo: em(330, texto("Na frente do palco tem um técnico pro público. Do lado do palco tem outro, só pra banda: o de monitor.", 44) + linha
      + texto("Ele decide o que cada músico escuta nas caixas do chão e nos fones. Se o Eddie não se ouve, o show desanda.", 44))
      + em(860, aspas("Às vezes nenhum deles quer ouvir a mesma coisa.", 70)) }),
  slide({ n: 3, total, chapeu: "LOS ANGELES, 1986", titulo: "Começou no punk", fonte: "Fontes: Wikipedia, TMDQA (NPR)",
    corpo: em(330, texto("Nascida e criada em Los Angeles, Karrie era fã de punk. Num show do Black Flag, conheceu o técnico de som Dave Rat.", 44) + linha
      + texto("Foi trabalhar na empresa dele, a Rat Sound, carregando caixa de som em show de punk, mariachi e gospel.", 44) + linha
      + grande("Uns 50 dólares por semana", 84)) }),
  slide({ n: 4, total, chapeu: "AS PRIMEIRAS TURNÊS", titulo: "Chili Peppers", fonte: W,
    corpo: em(330, ano("FIM DOS ANOS 80", "Primeira turnê como técnica, com a banda The Untouchables. Logo virou a responsável pelo monitor deles.", 44) + linha
      + ano("1990 A 2000", "Monitor do Red Hot Chili Peppers por dez anos.", 44)) }),
  slide({ n: 5, total, chapeu: "1991 E 1992", titulo: "Chega o Pearl Jam", fonte: W,
    corpo: em(330, texto("Em 1991, um Pearl Jam ainda iniciante abria os shows dos Chili Peppers na turnê do Blood Sugar Sex Magik. Foi ali que ela conheceu a banda.", 42) + linha
      + texto("Em 1992, o Pearl Jam chamou a Karrie pra terminar uma turnê, num intervalo dos Chili Peppers.", 42) + linha
      + grande("Era pra ser uma turnê. Ela nunca mais saiu.", 84)) }),
  slide({ n: 6, total, chapeu: "PELO CAMINHO", titulo: "Estrada longa", fonte: "Fontes: Wikipedia, TMDQA, Wishlist Foundation",
    corpo: em(330, ano("MADISON SQUARE GARDEN", "Na primeira vez lá dentro, ela pensou: cheguei. Hoje conta rindo que o encanto passou.") + linha
      + ano("1995", "Turnê com o Neil Young, a do disco Mirror Ball, gravado com o Pearl Jam. Também trabalhou com Fugazi, Soundgarden e Sonic Youth.") + linha
      + ano("1997", "Nasceram as filhas gêmeas. Karrie seguiu na estrada durante a gravidez.")) }),
  slide({ n: 7, total, chapeu: "AS NOITES QUE ELA GUARDA", titulo: "Música que cura", fonte: "Fonte: entrevista à Wishlist Foundation",
    corpo: em(330, ano("1994", "O dia em que souberam da morte do Kurt Cobain. A equipe montava o palco achando que não teria show. Teve, e terminou com gente pendurada nas grades se abraçando.") + linha
      + ano("POLÔNIA", "Parte da equipe visitou Auschwitz no dia do show. Voltaram sem vontade de tocar, e a noite virou mágica pra quem carregava aquele peso.")) }),
  slide({ n: 8, total, chapeu: "TURNÊ DARK MATTER", titulo: "Ideia maluca", fonte: WL,
    corpo: em(300, foto("wishlist.jpg", 520, 374, -1.5), "left:72px;") + em(300, ano("SOB O PALCO", "Ela trocou as caixas do chão do Eddie por caixas de PA escondidas embaixo do palco, uma de cada lado dele.", 36), "left:640px;right:60px;")
      + em(780, texto("Teve gente que achou loucura. Ela testou e o som ficou mais alto e mais limpo.", 42) + linha
      + ano("AS FAVORITAS DELA", "“Immortality” e “Masters of War” do Eddie solo, que ainda dá arrepio nela.", 40)) }),
  slide({ n: 9, total, chapeu: "SOUNDGIRLS", titulo: "Abrindo a porta", fonte: "Fontes: Wikipedia, NAMM · Imagem: She Rocks Awards",
    corpo: em(300, foto("sherocks.jpg", 380, 456, 1.5), "right:72px;") + em(310, texto("Mulher mixando show sempre foi raridade. Em 2013, ela fundou a SoundGirls com a técnica Michelle Sabolchick Pettinato, pra apoiar mulheres no áudio.", 38), "left:72px;width:520px;")
      + em(840, ano("2017", "Homenageada no She Rocks Awards.", 40) + ano("2020", "Prêmio Parnelli de inovação em áudio, pelo trabalho com a SoundGirls.", 40)) }),
  slide({ n: 10, total, chapeu: "22 DE DEZEMBRO", titulo: "Feliz aniversário", fonte: "Fonte: Wishlist Foundation",
    corpo: em(330, texto("Mais de três décadas fazendo o Pearl Jam soar do jeito certo pra quem está no palco. Cada show que você viu passou pelas mãos dela.", 44) + linha
      + grande("Feliz aniversário, Karrie!", 100) + linha
      + caixa("Você sabia quem cuidava do som do Eddie no palco?", "Deixa os parabéns pra Karrie nos comentários.")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
