// Gera design/carrossel.html: "Glen Hansard faria 57: a vida em 20 momentos" (21/04/2027), 20 slides.
// HOMENAGEM PÓSTUMA (Glen morreu em 29/07/2026): tom de respeito, nada de festa. Sem slide de banda cover
// (decisão do Andre em 23/12: os 20 slides são dele). Molde: reels-especiais/mike-61. Fontes: notícias do site
// (media/news/), cápsula SmartLess (Eddie, 2022), Wikipedia. Fotos: Commons (créditos em fotos.json) e reprodução.
// Ver: npm run carrossel:ver -- glen-57 sepia
import fs from "node:fs";
import { capaCheia, slide, pagina, em, texto, aspas } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
const fotos = JSON.parse(fs.readFileSync(new URL("./fotos.json", import.meta.url), "utf8"));
const autoria = (a) => (fotos[a] ? [fotos[a].autor, fotos[a].licenca].filter(Boolean).join(", ") : "reprodução");
const credito = (arq) => `Foto: ${autoria(arq)}`;

// [ano, chapéu, título, texto, foto (ou dupla), fonte]
const momentos = [
  ["1970", "BALLYMUN, DUBLIN", "Do norte de Dublin", "Glen James Hansard nasce em 21 de abril de 1970, em Ballymun, o segundo de seis filhos. O pai era carpinteiro e tocava rabeca. O primeiro violão veio de um tio que estava preso, e ele aprendeu sozinho.", "ballymun.jpg", "Fonte: Wikipedia"],
  ["1983", "GRAFTON STREET", "Na rua aos 13", "Largou a escola aos 13 pra tocar nas ruas de Dublin. O diretor avisou que ele talvez não virasse astro do rock, mas que, se insistisse, provavelmente viveria daquilo. A calçada da Grafton Street foi o primeiro palco.", "glen-jovem.jpg", "Fonte: Wikipedia"],
  ["1990", "THE FRAMES", "A banda dele", "Forma os Frames e passa a década tocando pela Irlanda inteira. Foram seis discos, quatro deles no top 10 irlandês, e uma das bandas que puxaram a cena dos anos 90 no país.", ["frames.jpg", "frames-palco.jpg"], "Fonte: Louder, Wikipedia"],
  ["1991", "THE COMMITMENTS", "Outspan Foster", "O mundo conhece o Glen como o guitarrista Outspan Foster em The Commitments, de Alan Parker, filmado em Dublin e vencedor de quatro BAFTAs. Ele gostou do papel, mas contou que a fama mexeu com ele.", ["outspan.jpg", "commitments.jpg"], "Fonte: Wikipedia"],
  ["1995", "FITZCARRALDO", "O navio", "O disco dos Frames leva o nome do filme de Werner Herzog, em que um homem arrasta um navio por cima de uma montanha. Pra quem amava o Glen, é o resumo dele: fazer o impossível com uma canção.", "fitzcarraldo.jpg"],
  ["2007", "ONCE", "O filme", "Protagoniza Once com a tcheca Markéta Irglová, sua parceira no Swell Season. Um filme pequeno, rodado nas ruas de Dublin, que ganhou o prêmio do público em Sundance e correu o mundo.", "once.jpg", "Fonte: Wikipedia"],
  ["2008", "OSCAR", "Falling Slowly", "“Falling Slowly”, dele e da Markéta, ganha o Oscar de Melhor Canção Original. Depois veio uma fase escura, e foi o Bruce Springsteen quem aconselhou: você não é mais o cara brigando contra o mundo, aproveita.", "oscar.jpg", "Fonte: Wikipedia"],
  ["2010", "O TELEFONEMA", "Cinco dias", "Um homem tirou a própria vida no palco de um show do Swell Season, na Califórnia. Glen pensou em cancelar a turnê. Aí o telefone tocou: era o Eddie, que carregava Roskilde. Ligou cinco dias seguidos e deixou o número.", "glen-eddie.jpg", "Fonte: Track Star, NME"],
  ["2010", "VÉSPERA DE NATAL", "Sem teto", "Começa a puxar todo 24 de dezembro um show de rua no centro de Dublin, com amigos famosos, pela Simon Community, que acolhe quem vive sem teto. Fez isso todos os anos, até o fim.", "natal.jpg", "Fonte: Wikipedia"],
  ["2011", "UKULELE SONGS", "Sleepless Nights", "Meses depois do telefonema, gravaram juntos “Sleepless Nights”, dos Everly Brothers, em Seattle. A faixa entrou em Ukulele Songs, e o Glen saiu com o Eddie na turnê solo pelos Estados Unidos.", "ukulele-songs.jpg", "Fonte: NME, Wikipedia"],
  ["2011", "PJ20", "Alpine Valley", "Em setembro, toca no festival dos 20 anos do Pearl Jam, em Alpine Valley, no Wisconsin, com o violão surrado que ele chamava de The Horse. Dali em diante esteve nas turnês solo do Eddie em 2012, 2017 e 2019.", "pj20.jpg", "Fonte: Wikipedia, NME"],
  ["2012", "RHYTHM AND REPOSE", "Song of Good Hope", "Lança o primeiro disco solo. É dele “Song of Good Hope”, a canção que o Eddie cantaria pelo amigo anos depois, em Dublin e em São Paulo.", "rhythm.jpg"],
  ["2015", "DIDN'T HE RAMBLE", "O Grammy", "O segundo disco solo concorre ao Grammy de Melhor Álbum Folk. Fora do estúdio, no ano seguinte, ocupou com ativistas um prédio vazio de Dublin pra abrigar gente que dormia na rua.", "ramble.jpg", "Fonte: Wikipedia"],
  ["2021", "FLAG DAY", "A voz da Olivia", "Escreve com o Eddie as canções do filme Flag Day, de Sean Penn. Faltava uma voz feminina pra mostrar uma delas, e a Olivia Vedder, que tinha o Glen como tio, gravou só pra quebrar o galho. Ficou no filme.", "flag-day.jpg", "Fonte: SmartLess"],
  ["2022", "EARTHLINGS", "Um dia bom", "Vira guitarrista das Earthlings na turnê de Earthling, ao lado de Chad Smith, Josh Klinghoffer, Andrew Watt e Chris Chaney. O Eddie resumiu assim: todo dia em que eu vejo o Glen é um dia bom.", ["earthlings-glen.jpg", "earthlings-eddie.jpg"], "Fonte: SmartLess"],
  ["2026", "TRACK STAR", "Coração", "Em junho, num programa do YouTube, contou como o Eddie entrou na vida dele. Sobre o amigo, disse: é forte, não tem paciência pra bobagem e simplesmente entende quando algo é importante.", "track-star.jpg", "Fonte: Track Star"],
  ["2026", "DUBLIN", "A despedida", "Glen morreu em 29 de julho, num acidente de moto perto de Dublin, aos 56. Mais de 11 mil pessoas passaram pelo velório. Na Catedral de São Patrício, o Eddie cantou “Song of Good Hope” com a Markéta e os Frames.", ["funeral.jpg", "catedral.jpg"], "Fonte: Wikipedia, notícias do site"],
  ["2026", "SÃO PAULO", "No telão", "O Glen estava no cartaz do Best of Blues and Rock. Em 20 de novembro, no Ibirapuera, com o amigo no telão, o Eddie cantou “Song of Good Hope” e chorou ao ganhar uma bandeira do Brasil com o rosto dos dois.", "best-of-blues.jpg", "Fonte: Wikimetal, Igor Miranda"],
];

// Molduras variadas: moldura, sangra, lado, embaixo, polaroid, quadrado (capa de disco).
const LAYOUT = { "ballymun.jpg": "lado", "glen-jovem.jpg": "polaroid", "fitzcarraldo.jpg": "quadrado", "once.jpg": "lado", "oscar.jpg": "embaixo",
  "natal.jpg": "sangra", "ukulele-songs.jpg": "quadrado", "pj20.jpg": "lado", "rhythm.jpg": "lado", "ramble.jpg": "quadrado", "flag-day.jpg": "quadrado", "track-star.jpg": "sangra", "best-of-blues.jpg": "lado" };
// Capas, pôsteres e cartaz aparecem inteiros, sem cortar.
const INTEIRA = new Set(["once.jpg", "commitments.jpg", "fitzcarraldo.jpg", "ukulele-songs.jpg", "ramble.jpg", "flag-day.jpg", "best-of-blues.jpg"]);
const POS = { "glen-jovem.jpg": "50% 15%", "oscar.jpg": "50% 20%", "pj20.jpg": "50% 20%", "track-star.jpg": "50% 30%", "ballymun.jpg": "50% 40%", "outspan.jpg": "40% 30%" };
const img = (arq, w, h, pos = POS[arq] || "50% 30%") => `<img src="uploads/${arq}" alt="" style="display:block;width:${w}px;height:${h}px;object-fit:${INTEIRA.has(arq) ? "contain;background:#111" : "cover"};object-position:${pos};">`;
const quadro = (arq, w, h, rot) => `<div style="background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:${w}px;">${img(arq, w, h)}</div>`;
const tom = (pct) => `color-mix(in srgb, var(--destaque) ${pct}%, transparent)`;
const polaroid = (arq, w, h, rot) => `<div style="position:relative;background:#f4f1ea;padding:16px 16px 70px;transform:rotate(${rot}deg);box-shadow:0 22px 50px rgba(0,0,0,.65);width:${w}px;">${img(arq, w, h)}<div style="position:absolute;top:-22px;left:50%;width:170px;height:44px;margin-left:-85px;background:${tom(55)};transform:rotate(${-rot * 1.5}deg);"></div></div>`;
const anoTxt = (ano, txt, tam = 36, anoTam = 76) => `<div style="${BS}font-size:${anoTam}px;color:var(--destaque);">${ano}</div>` + texto(txt, tam);
function corpoFoto(arq, ano, txt, i) {
  const l = LAYOUT[arq] || "moldura";
  const giro = i % 2 ? 1.6 : -1.6;
  if (l === "sangra") return `<div style="position:absolute;top:290px;left:0;width:1080px;height:560px;">${img(arq, 1080, 560)}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,var(--fundo) 0%,transparent 14%,transparent 80%,var(--fundo) 100%);"></div></div>` + em(860, anoTxt(ano, txt));
  if (l === "lado") return em(300, quadro(arq, 430, 620, giro * 1.6), "right:56px;") + em(320, anoTxt(ano, txt, 34, 90), "left:72px;width:470px;");
  if (l === "embaixo") return em(300, anoTxt(ano, txt, 36, 90)) + em(700, quadro(arq, 912, 460, giro), "left:72px;");
  if (l === "polaroid") return em(330, polaroid(arq, 820, 440, giro * 2.2), "left:110px;") + em(900, anoTxt(ano, txt, 32));
  if (l === "quadrado") return em(300, quadro(arq, 560, 560, giro), "left:72px;") + em(930, anoTxt(ano, txt, 32));
  return em(300, quadro(arq, 912, 470, giro)) + em(840, anoTxt(ano, txt));
}

const slides = [
  capaCheia({ arq: "capa.jpg", chapeu: "21 DE ABRIL · 1970-2026", pos: "50% 18%", tam: 118, titulo: "Glen Hansard faria <span style=\"color:var(--destaque)\">57</span>",
    apoio: "Uma homenagem ao Blood Brother do Eddie: a vida dele em 20 momentos.", credito: credito("capa.jpg") }),
  ...momentos.map(([ano, chapeu, titulo, txt, arq, fonteM = ""], i) => {
    const n = i + 2;
    if (Array.isArray(arq)) {
      const fonte = `${fonteM ? fonteM + " · " : ""}Fotos: ${[...new Set(arq.map(autoria))].join("; ")}`;
      const corpo = em(300, quadro(arq[0], 420, 430, -2), "left:60px;") + em(320, quadro(arq[1], 420, 430, 2), "left:560px;")
        + em(810, `<div style="${BS}font-size:76px;color:var(--destaque);">${ano}</div>` + texto(txt, 31));
      return slide({ n, total, chapeu, titulo, corpo, fonte });
    }
    const fonte = [fonteM, credito(arq)].filter(Boolean).join(" · ");
    return slide({ n, total, chapeu, titulo, corpo: corpoFoto(arq, ano, txt, i), fonte });
  }),
  slide({ n: 20, total, chapeu: "OBRIGADO, GLEN", titulo: "O que fica", fonte: "Fonte: velório do Glen · Foto: reprodução",
    corpo: em(300, `<div style="background:var(--claro);padding:12px;transform:rotate(-1.5deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:912px;">${img("glen-eddie-palco.jpg", 912, 400, "50% 30%")}</div>`)
      + em(840, aspas("Quando você perde alguém, não perde de verdade. Você herda o melhor que ele tinha.", 50))
      + em(1110, texto("Richie Hansard, irmão do Glen", 28, "var(--destaque)") + texto("Remembering Glen. Full story in English in the caption.", 24, "rgba(255,255,255,.75)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
