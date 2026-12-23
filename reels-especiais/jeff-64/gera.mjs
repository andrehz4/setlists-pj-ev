// Gera design/carrossel.html: "Jeff Ament, 64: a vida em 20 momentos" (aniversário 10/03/2027), 20 slides.
// Molde: reels-especiais/eddie-62. Slide 20 PROVISÓRIO: refazer na semana do aniversário com a agenda real
// (media/agenda/shows.json). Fontes: Wikipedia, cápsulas e notícias do site (media/news/). Fotos: Wikimedia Commons
// (créditos em fotos.json) e reprodução. Ver: npm run carrossel:ver -- jeff-64 verde
import fs from "node:fs";
import { capaCheia, slide, pagina, em, texto, linha, grande } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
const fotos = JSON.parse(fs.readFileSync(new URL("./fotos.json", import.meta.url), "utf8"));
const autoria = (a) => (fotos[a] ? [fotos[a].autor, fotos[a].licenca].filter(Boolean).join(", ") : "reprodução");
const credito = (arq) => `Foto: ${autoria(arq)}`;
const tom = (pct) => `color-mix(in srgb, var(--destaque) ${pct}%, transparent)`;

// [ano, chapéu, título, texto, foto (ou dupla), fonte]
const momentos = [
  ["1963", "BIG SANDY, MONTANA", "Cidade pequena", "Jeffrey Allen Ament nasce em 10 de março de 1963, em Havre, e cresce em Big Sandy, cidade de menos de 700 habitantes a uns 70 km do Canadá. É o mais velho de cinco irmãos.", ["anuario.jpg", "big-sandy.jpg"]],
  ["ANOS 70", "O ÔNIBUS DA FAMÍLIA", "Pai faz-tudo", "O pai, George, foi barbeiro, motorista de ônibus escolar e prefeito de Big Sandy por 15 anos. Soldador nas horas vagas, transformou um ônibus velho no carro de viagem da família. Numa praia da Califórnia, o Jeff viu uma dúzia de crianças de skate e nunca mais foi o mesmo.", ["barbearia.jpg", "silo.jpg"], "Fotos: Big Sandy Mountaineer; Magicpiano, CC BY-SA"],
  ["1981", "UNIVERSIDADE DE MONTANA", "Basquete e arte", "Foi pra Missoula estudar arte e jogar basquete. Durou um mês e meio no time: o técnico avisou que, ralando muito, talvez ele jogasse uns minutos no último ano. O basquete ficou como paixão pra vida toda.", ["basquete-montana.jpg", "basquete-cesta.jpg"], "Fonte: Wikipedia"],
  ["6 SEMANAS", "RAMONES", "It's Alive", "Um colega de quarto punk tinha um baixo. Os dois tocavam o disco ao vivo dos Ramones do começo ao fim. Seis semanas depois de pegar no baixo pela primeira vez, o Jeff já estava num palco, com a banda Deranged Diction.", ["its-alive.jpg", "deranged-forum.jpg"], "Fonte: SiriusXM"],
  ["1983", "SEATTLE", "40 dólares", "Largou a faculdade quando o curso de design gráfico acabou e foi pra Seattle com a Deranged Diction e uns 40 dólares no bolso. Morava num porão, dormia num futon e acordava às cinco pra pegar no trabalho às seis.", "jovem-80s.jpg", "Fontes: Wikipedia, entrevistas"],
  ["1984", "GREEN RIVER", "Come on Down", "Entrou no Green River com Mark Arm e Steve Turner, e logo chegou o Stone Gossard. O EP Come on Down, de 1985, é lembrado como um dos primeiros discos do grunge. O Steve Turner achava o Jeff e o Stone iludidos por sonhar em viver de música.", ["green-river.jpg", "green-river-rocket.jpg"], "Fotos: C. Peterson e C. Garrett, domínio público"],
  ["1988", "MOTHER LOVE BONE", "Andy Wood", "Com o Stone e o vocalista Andrew Wood, fundou o Mother Love Bone, que logo assinou com uma grande gravadora. Dias antes de sair o disco Apple, em março de 1990, o Andy morreu de overdose. A banda acabou ali.", ["mlb-jeff-andy.jpg", "mlb-banda.jpg"]],
  ["1990", "TEMPLE OF THE DOG", "Quase acabou", "Depois da morte do Andy, Jeff e Stone quase seguiram caminhos separados. O Chris Cornell, que dividia apartamento com o Andy, chamou os dois e o Mike McCready pro Temple of the Dog, a homenagem ao amigo.", "temple.jpg"],
  ["1990", "MOOKIE BLAYLOCK", "O nome foi dele", "Fanático por basquete, foi o Jeff quem sugeriu batizar a banda nova com o nome de um jogador da NBA. Com o Eddie Vedder no microfone, o Mookie Blaylock estreou em 22 de outubro de 1990, no Off Ramp, em Seattle. O nome só virou Pearl Jam ao assinar com a gravadora.", ["mookie-card.jpg", "off-ramp.jpg"]],
  ["1991", "TEN", "Jeremy", "A música de “Jeremy” é dele, e a direção de arte da capa de Ten também. Em 1993 o clipe ganhou o prêmio de vídeo do ano da MTV. Depois viriam “Nothingman”, “Pilate” e “Low Light”.", ["ten.jpg", "ten-letras.jpg"]],
  ["1992", "O FILME SINGLES", "Spoonman", "No filme do Cameron Crowe, o Matt Dillon usou as roupas do próprio Jeff. Ele ainda inventou nomes de músicas pra banda de mentira do filme, a Citizen Dick. O Chris Cornell levou a lista a sério e escreveu uma delas: “Spoonman”.", ["singles.jpg", "citizen-dick.jpg"], "Fonte: Wikipedia"],
  ["1994", "WASHINGTON", "Ticketmaster", "Em 30 de junho, junto com o Stone, depôs numa comissão do Congresso americano contra as taxas da Ticketmaster. Foi de boné virado do Seattle Sonics. A banda preferiu cancelar a turnê daquele ano a ceder.", "audiencia.jpg", "Fontes: Rolling Stone, Deseret News"],
  ["1998", "IRMÃOS AMENT", "Os pôsteres", "O irmão Barry fez os primeiros pôsteres de show em 1995 e, na turnê de Yield, um diferente pra cada noite. Já passam de 300. O Jeff fez a foto da capa de Vs. e a ideia da capa de Yield.", ["poster-yield.jpg", "jeff-barry.jpg"], "Fonte: @pearljam"],
  ["2008", "FORA DO PEARL JAM", "Tone", "Lançou o primeiro disco solo, Tone, com músicas compostas ao longo de 12 anos e capa pintada por ele. Antes teve o Three Fish e, depois, Tres Mts. e o RNDM, com o cantor Joseph Arthur.", "tone.jpg"],
  ["2014", "MONTANA POOL SERVICE", "Pistas de skate", "Com a mulher, Pandora Andre-Beatty, criou uma fundação que já ajudou a construir mais de 30 pistas de skate em Montana. Seis delas ficam na reserva indígena Flathead.", "skate-criancas.jpg"],
  ["2017", "HALL DA FAMA", "Rock Hall", "Em 7 de abril, entrou no Rock and Roll Hall of Fame com o Pearl Jam. A arte também rendeu prêmio: tem Grammy pelo encarte de Lightning Bolt e, com o Barry, pelo do disco do Chris Cornell.", "rock-hall.jpg"],
  ["2020", "O LUTO", "Um disco pra eles", "Entre fevereiro e abril, perdeu o cachorro Otis, a gata e três amigos. Sem poder ir aos funerais, gravou em casa as músicas de I Should Be Outside, disco solo de 2021. Diz que compor foi o que o salvou.", "i-should-be-outside.jpg", "Fontes: entrevista em podcast, Spin"],
  ["2026", "SINCE FOREVER", "O baú de fotos", "Com o Barry, lançou Since Forever, livro com as fotos que ele mesmo fez nos primeiros anos da banda, guardadas 25 anos no porão. Levou as conversas do livro de Seattle a Chicago, Londres e Paris.", "since-forever.jpg"],
];

// Molduras variadas: moldura, sangra, lado, embaixo, polaroid, quadrado (capa de disco).
const LAYOUT = { "silo.jpg": "polaroid", "jovem-80s.jpg": "lado", "temple.jpg": "quadrado", "audiencia.jpg": "embaixo",
  "tone.jpg": "quadrado", "skate-criancas.jpg": "sangra", "rock-hall.jpg": "moldura", "i-should-be-outside.jpg": "quadrado",
  "since-forever.jpg": "sangra" };
// Capas, pôsteres, cartão e anuário aparecem inteiros, sem cortar.
const INTEIRA = new Set(["its-alive.jpg", "mookie-card.jpg", "ten.jpg", "singles.jpg", "poster-yield.jpg", "anuario.jpg"]);
const POS = { "ten-letras.jpg": "50% 0%", "barbearia.jpg": "50% 0%" };
const img = (arq, w, h, pos = POS[arq] || "50% 30%") => `<img src="uploads/${arq}" alt="" style="display:block;width:${w}px;height:${h}px;object-fit:${INTEIRA.has(arq) ? "contain;background:#111" : "cover"};object-position:${pos};">`;
const quadro = (arq, w, h, rot) => `<div style="background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:${w}px;">${img(arq, w, h)}</div>`;
const polaroid = (arq, w, h, rot) => `<div style="position:relative;background:#f4f1ea;padding:16px 16px 70px;transform:rotate(${rot}deg);box-shadow:0 22px 50px rgba(0,0,0,.65);width:${w}px;">${img(arq, w, h)}<div style="position:absolute;top:-22px;left:50%;width:170px;height:44px;margin-left:-85px;background:${tom(55)};transform:rotate(${-rot * 1.5}deg);"></div></div>`;
const anoTxt = (ano, txt, tam = 36, anoTam = 76) => `<div style="${BS}font-size:${anoTam}px;color:var(--destaque);">${ano}</div>` + texto(txt, tam);
function corpoFoto(arq, ano, txt, i) {
  const l = LAYOUT[arq] || "moldura";
  const giro = i % 2 ? 1.6 : -1.6;
  if (l === "sangra") return `<div style="position:absolute;top:290px;left:0;width:1080px;height:560px;">${img(arq, 1080, 560)}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,var(--fundo) 0%,transparent 14%,transparent 80%,var(--fundo) 100%);"></div></div>` + em(860, anoTxt(ano, txt));
  if (l === "lado") return em(300, quadro(arq, 430, 620, giro * 1.6), "right:56px;") + em(320, anoTxt(ano, txt, 34, 90), "left:72px;width:470px;");
  if (l === "embaixo") return em(300, anoTxt(ano, txt, 36, 90)) + em(740, quadro(arq, 912, 420, giro), "left:72px;");
  if (l === "polaroid") return em(330, polaroid(arq, 820, 440, giro * 2.2), "left:110px;") + em(900, anoTxt(ano, txt, 34));
  if (l === "quadrado") return em(300, quadro(arq, 560, 560, giro), "left:72px;") + em(930, anoTxt(ano, txt, 34));
  return em(300, quadro(arq, 912, 470, giro)) + em(840, anoTxt(ano, txt));
}

const slides = [
  capaCheia({ arq: "capa.jpg", chapeu: "10 DE MARÇO", pos: "50% 20%", tam: 130, titulo: "Parabéns, Jeff Ament, <span style=\"color:var(--destaque)\">64</span>",
    apoio: "A vida dele em 20 momentos. Arrasta e comemora com a gente.", credito: credito("capa.jpg") }),
  ...momentos.map(([ano, chapeu, titulo, txt, arq, fonteM = ""], i) => {
    const n = i + 2;
    if (Array.isArray(arq)) {
      const fonte = fonteM.startsWith("Fotos:") ? fonteM : `${fonteM ? fonteM + " · " : ""}Fotos: ${[...new Set(arq.map(autoria))].join("; ")}`;
      const corpo = em(300, quadro(arq[0], 420, 430, -2), "left:60px;") + em(320, quadro(arq[1], 420, 430, 2), "left:560px;")
        + em(810, `<div style="${BS}font-size:76px;color:var(--destaque);">${ano}</div>` + texto(txt, 32));
      return slide({ n, total, chapeu, titulo, corpo, fonte });
    }
    const fonte = [fonteM, credito(arq)].filter(Boolean).join(" · ");
    return slide({ n, total, chapeu, titulo, corpo: corpoFoto(arq, ano, txt, i), fonte });
  }),
  // PROVISÓRIO: sem show cover em 10/03 na agenda ainda; refazer na semana do aniversário.
  slide({ n: 20, total, chapeu: "NA SEMANA DO JEFF", titulo: "Tem show!", fonte: "Fotos: divulgação",
    corpo: em(275, texto("Banda tocando Pearl Jam pelo aniversário do Jeff. Chama a galera!", 34))
      + em(380, `<div style="display:grid;grid-template-columns:450px 450px;gap:22px 36px;">${[
        ["blackcirclepj.jpg", "Black Circle (@blackcirclepj)", "Recife, 13/03 · Fortaleza, 14/03"],
        ["pearljamcoverribeirao.jpg", "PJ Cover Ribeirão (@pearljamcoverribeirao)", "Araraquara, 13/03"],
      ].map(([a, nome, onde]) => `<div style="width:450px;"><div style="background:var(--claro);padding:8px;">${img(a, 434, 300)}</div><div style="margin-top:12px;font-weight:900;font-size:27px;line-height:1.12;">${nome}</div><div style="font-weight:700;font-size:22px;color:rgba(255,255,255,.8);margin-top:3px;">${onde}</div></div>`).join("")}</div>`)
      + em(1050, grande("Feliz aniversário, Jeff!", 76) + texto("Happy birthday, Jeff! Full story in English in the caption.", 26, "rgba(255,255,255,.8)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
