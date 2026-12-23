// Gera design/carrossel.html: "Mike McCready, 61: a vida em 20 momentos" (aniversário 05/04/2027), 20 slides.
// Molde: reels-especiais/jeff-64. Slide 20 PROVISÓRIO: refazer na semana do aniversário com a agenda real
// (media/agenda/shows.json). Fontes: cápsulas e notícias do site (media/news/), Wikipedia. Fotos: Wikimedia Commons
// (créditos em fotos.json) e reprodução. Ver: npm run carrossel:ver -- mike-61 azul
import fs from "node:fs";
import { capaCheia, slide, pagina, em, texto, grande } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
const fotos = JSON.parse(fs.readFileSync(new URL("./fotos.json", import.meta.url), "utf8"));
const autoria = (a) => (fotos[a] ? [fotos[a].autor, fotos[a].licenca].filter(Boolean).join(", ") : "reprodução");
const credito = (arq) => `Foto: ${autoria(arq)}`;

// [ano, chapéu, título, texto, foto (ou dupla), fonte]
const momentos = [
  ["1966", "PENSACOLA, FLÓRIDA", "Nascido no sul", "Michael David McCready nasce em 5 de abril de 1966, em Pensacola, na Flórida. Ainda pequeno vai com a família pra Seattle, a cidade que nunca mais largou.", "pensacola.jpg", "Fonte: Wikipedia"],
  ["1977", "KISS", "Peter Criss", "Ganhou a primeira guitarra aos 11 anos. Foi o KISS que fez ele querer tocar: no Halloween de 1977 saiu fantasiado de Peter Criss. Mais de 40 anos depois, tocou ao lado do ídolo Ace Frehley.", ["kiss-alive-ii.jpg", "mike-ace.jpg"], "Fonte: Track Star"],
  ["1979", "BANDA WARRIOR", "Les Paul quebrada", "Com amigos da escola montou o Warrior. Num show de talentos em 1979, jogou pro alto a Les Paul preta de cem dólares, e o braço quebrou na queda. Foi a primeira de muitas guitarras destruídas.", ["show-talentos.jpg", "anuario.jpg"], "Fonte: Riffs, Beards & Gear"],
  ["ANOS 80", "SHADOW", "Quase desistiu", "Com o Shadow tentou a sorte em Los Angeles. A doença de Crohn venceu: voltou pra Seattle, largou a guitarra, foi trabalhar numa pizzaria e tentou voltar pra faculdade.", ["shadow-capa.jpg", "shadow-palco.jpg"], "Fonte: London Bridge Studio, 2026"],
  ["1990", "UMA FESTA", "Stevie Ray Vaughan", "Numa festa, tocava “Couldn't Stand the Weather” junto com o disco, sozinho num quarto, quando o Stone Gossard, amigo de escola, entrou e gostou. Depois da morte do Andrew Wood, o Stone ligou: queria uma banda com duas guitarras.", ["srv.jpg", "mike-80s.jpg"], "Fonte: Shred with Shifty"],
  ["1990", "TEMPLE OF THE DOG", "Reach Down", "No disco em homenagem ao Andy, o Chris Cornell ouviu o primeiro solo do Mike em “Reach Down”, disse que dava pra fazer melhor e saiu pra fumar. Na tomada seguinte veio o solo que está no disco, e os fones caíram da cabeça dele.", ["temple-mike.jpg", "temple.jpg"]],
  ["1991", "TEN", "O solo de Alive", "Com o Eddie Vedder no microfone, a banda nova virou Pearl Jam. O solo de “Alive”, um dos mais famosos dos anos 90, saiu de um solo do Ace Frehley, o herói de criança.", ["alive.jpg", "pj-inicio.jpg"]],
  ["1992", "LADO B", "Yellow Ledbetter", "Gravada uma vez só, ao vivo no estúdio, ficou fora de Ten e saiu no lado B de “Jeremy”. O Mike guardou mágoa por anos. Virou a música de fim de show, e até hoje ele não sabe do que a letra fala.", "yellow.jpg"],
  ["1992", "BOB DYLAN, 30 ANOS", "Tom Petty", "No show dos 30 anos de carreira do Dylan, no Madison Square Garden, conheceu o Tom Petty. Ganhou dele uma Rickenbacker de 12 cordas, a de “Not for You”. Numa jam na casa do Petty, o dono da casa foi pra bateria.", ["dylan-30.jpg", "petty.jpg"]],
  ["1994", "MAD SEASON", "Above", "Na reabilitação, em Minnesota, conheceu o baixista John Baker Saunders. Com ele, Layne Staley e Barrett Martin formou o Mad Season. O disco Above ficou pronto em menos de duas semanas e saiu em 1995.", ["above.jpg", "madseason.jpg"]],
  ["1997", "OAKLAND", "Os Stones", "Abrir pros Rolling Stones, a banda favorita dele, coincidiu com a primeira grande crise de Crohn antes de um show. Pediu ao Eddie pra começar com “Sometimes”, quase sem guitarra, e saiu correndo atrás de um banheiro.", ["stones-oakland.jpg", "stones-pj.jpg"], "Fonte: Stern Show"],
  ["1998", "YIELD", "Given to Fly", "A música de “Given to Fly”, primeiro single de Yield, é dele. Virou uma das mais cantadas pela plateia em qualquer canto do mundo.", "given-to-fly.jpg"],
  ["2002", "FLIGHT TO MARS", "Sóbrio e de Flying V", "Está sóbrio desde 2002. Na mesma época criou o Flight to Mars, tributo ao UFO de Michael Schenker. É um show por ano em Seattle, e o dinheiro manda crianças com Crohn pra acampamentos.", ["flight-poster.jpg", "flight-v.jpg"]],
  ["2013", "LIGHTNING BOLT", "Sirens", "Compôs “Sirens” tentando canalizar o David Gilmour, do Pink Floyd, que ele chama de mestre do delay e da nota certa. Virou uma das baladas mais queridas da fase recente da banda.", "sirens-2013.jpg", "Fonte: Guitar Player"],
  ["2017", "HALL DA FAMA", "Rock Hall", "Em 7 de abril, dois dias depois de fazer 51 anos, entrou no Rock and Roll Hall of Fame com o Pearl Jam, no Barclays Center, em Nova York.", "rock-hall.jpg"],
  ["2019", "INFINITE COLOR & SOUND", "O pincel", "Com a artista Kate Neckel, mantém um projeto em que música e pintura acontecem ao mesmo tempo. Na primeira vez que trocaram de lugar e ele ficou com o pincel, perguntou o que fazer, com pavor de ser julgado.", ["kate-palco.jpg", "kate-pintura.jpg"]],
  ["2026", "SEAHAWKS", "O hino", "Na abertura da temporada da NFL em Seattle, tocou o hino americano como o Jimi Hendrix em Woodstock. No intervalo, subiu ao palco com o Soundgarden e a Taylor Momsen.", ["hino.jpg", "soundgarden.jpg"]],
  ["2026", "FAREWELL TO SEASONS", "Romance gráfico", "Em 1º de dezembro lançou Farewell to Seasons, romance gráfico sobre a Seattle dos anos 80 e 90. Nasceu de sonhos com Chris Cornell e Layne Staley durante a pandemia. A edição deluxe vem com uma ópera rock.", ["farewell.jpg", "farewell-deluxe.jpg"]],
];

// Molduras variadas: moldura, sangra, lado, embaixo, polaroid, quadrado (capa de disco).
const LAYOUT = { "pensacola.jpg": "lado", "yellow.jpg": "quadrado", "given-to-fly.jpg": "quadrado", "sirens-2013.jpg": "sangra", "rock-hall.jpg": "embaixo" };
// Capas, pôsteres e anuário aparecem inteiros, sem cortar.
const INTEIRA = new Set(["kiss-alive-ii.jpg", "alive.jpg", "above.jpg", "shadow-capa.jpg", "srv.jpg", "flight-poster.jpg", "farewell.jpg", "farewell-deluxe.jpg", "yellow.jpg", "given-to-fly.jpg"]);
const POS = { "stones-oakland.jpg": "50% 10%", "stones-pj.jpg": "45% 30%", "anuario.jpg": "50% 20%", "sirens-2013.jpg": "50% 35%", "rock-hall.jpg": "50% 30%" };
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
  capaCheia({ arq: "capa.jpg", chapeu: "5 DE ABRIL", pos: "50% 20%", tam: 120, titulo: "Parabéns, Mike McCready, <span style=\"color:var(--destaque)\">61</span>",
    apoio: "A vida dele em 20 momentos. Arrasta e comemora com a gente.", credito: credito("capa.jpg") }),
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
  // PROVISÓRIO: refazer na semana do aniversário com a agenda real.
  slide({ n: 20, total, chapeu: "NA SEMANA DO MIKE", titulo: "Tem show!", fonte: "Foto: divulgação",
    corpo: em(275, texto("Banda tocando Pearl Jam no fim de semana do aniversário do Mike. Chama a galera!", 34))
      + em(400, `<div style="width:640px;margin-left:148px;"><div style="background:var(--claro);padding:10px;">${img("pearljamcoverribeirao.jpg", 620, 420)}</div><div style="margin-top:16px;font-weight:900;font-size:32px;line-height:1.12;">Pearl Jam Cover Ribeirão (@pearljamcoverribeirao)</div><div style="font-weight:700;font-size:26px;color:rgba(255,255,255,.8);margin-top:4px;">Goiânia, 03/04 · Vikings Pub</div></div>`)
      + em(1060, grande("Feliz aniversário, Mike!", 76) + texto("Happy birthday, Mike! Full story in English in the caption.", 26, "rgba(255,255,255,.8)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
