// Gera design/carrossel.html: a "turnê do desarmamento", a ideia de 2003 que fez a produtora perder a estreia do Pearl Jam no Brasil.
// Fonte única dos fatos: Valor Econômico, 20/03/2026, "À Mesa com o Valor" (Ubiratan Brasil), perfil de Marcelo Beraldo, p. 6 e 7.
// Imagem: quadro do Single Video Theory (Pearl Jam, 1998), material oficial.
// Ver: npm run carrossel:ver -- turne-desarmamento vermelho
import fs from "node:fs";
import { capaCheia, slide, pagina, em, texto, linha, caixa, grande, aspas } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 8;
const F = "Fonte: Valor Econômico, 20/03/2026";
const D = "color:var(--destaque);";
const placa = `<div style="background:#1b1712;border:6px solid #b8955a;padding:44px 40px;text-align:center;box-shadow:0 18px 44px rgba(0,0,0,.6);">
  <div style="font-family:'Big Shoulders Display',sans-serif;font-weight:900;font-size:92px;line-height:.95;letter-spacing:2px;color:#e7c98c;">KELLY CURTIS<br>MANAGEMENT</div></div>`;

const slides = [
  capaCheia({ arq: "eddie-0.8.jpg", pos: "55% 30%", chapeu: "BASTIDORES · 2003", credito: "Imagem: Single Video Theory (Pearl Jam, 1998)",
    titulo: `A turnê do <span style="${D}">desarmamento</span>`, apoio: "A ideia de um fã brasileiro pra trazer o Pearl Jam. Não deu certo." }),
  slide({ n: 2, total, chapeu: "QUEM CONTA", titulo: "Marcelo Beraldo", fonte: F,
    corpo: em(380, texto("Hoje ele é o diretor artístico do Lollapalooza Brasil.", 44) + linha
      + texto("Em 2003, era um fã incondicional do Pearl Jam e andava junto de Luiz Oscar Niemeyer, o empresário que trouxe Paul McCartney ao Maracanã em 1990.", 40) + linha
      + texto("Contou essa história ao Valor Econômico em março.", 40)) }),
  slide({ n: 3, total, chapeu: "A DISPUTA", titulo: "Quem traz o PJ?", fonte: F,
    corpo: em(380, texto("O Pearl Jam ainda não tinha tocado no Brasil.", 44) + linha
      + texto("Duas empresas brigavam pela estreia: a de Niemeyer e a Time For Fun (T4F).", 44) + linha
      + texto(`Beraldo achou que tinha descoberto o <span style="${D}">atalho certo</span>.`, 44)) }),
  slide({ n: 4, total, chapeu: "O ATALHO", titulo: "A placa na porta", fonte: F,
    corpo: em(370, texto("Ele assistiu ao Single Video Theory, o vídeo da banda gravando no estúdio. No final aparece uma placa numa porta:", 40))
      + em(640, placa, "left:120px;right:120px;")
      + em(960, texto("Kelly Curtis era o empresário do Pearl Jam. Beraldo conseguiu o e-mail dele.", 40)) }),
  slide({ n: 5, total, chapeu: "A IDEIA", titulo: "Arma por ingresso", fonte: F,
    corpo: em(380, texto("A campanha do desarmamento estava em alta: dava pra vender a arma pra Polícia Federal por um valor perto do preço de um ingresso de show.", 40) + linha
      + texto("No e-mail, ele explicou a lei e propôs a turnê do desarmamento:", 40) + linha
      + caixa("O fã entrega a arma e ganha um ingresso.", "Ele tinha certeza de que o Eddie ia adorar.")) }),
  slide({ n: 6, total, chapeu: "NA MANHÃ SEGUINTE", titulo: "O telefone tocou", fonte: F,
    corpo: em(380, texto("Beraldo foi dormir feliz. Acordou com um colega furioso no telefone.", 44) + linha
      + texto("O empresário da banda tinha ligado dando bronca por causa da conversa sobre armas.", 44) + linha
      + grande("O show ficou com a Time For Fun.", 78)) }),
  slide({ n: 7, total, chapeu: "A LIÇÃO", titulo: "", fonte: F,
    corpo: em(420, aspas("Não há romance no negócio do showbiz", 104) + linha + linha + texto("Marcelo Beraldo, ao Valor Econômico", 36)) }),
  slide({ n: 8, total, chapeu: "O TROCO", titulo: "Lolla 2018", fonte: F,
    corpo: em(380, texto("Em 2018, Beraldo voltou ao Lollapalooza como diretor de conteúdo da Time For Fun, a mesma que tinha levado o Pearl Jam.", 40) + linha
      + texto(`Pra lotar o festival, chamou três bandas de estádio, uma por dia. No sábado: <span style="${D}">Pearl Jam</span>.`, 40) + linha
      + caixa("E você, teria topado a turnê do desarmamento?", "Conta nos comentários.")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
