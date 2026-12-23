// Gera design/carrossel.html: "Riot Act faz 25 anos: o disco em 20 momentos" (lançamento 12/11/2002, post 12/11/2027).
// Molde: reels-especiais/itw-20. Fontes: Wikipedia (Riot Act, I Am Mine, Love Boat Captain, Save You, Riot Act Tour,
// Live at the Garden), setlists do site (dados/shows.js) e carrossel do Boom (boom-74). Letra de música fora (direito autoral).
// Ver: npm run carrossel:ver -- riot-act-25 brasa
import fs from "node:fs";
import { capaCheia, slide, pagina, em, texto, grande } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
// CAPA: pos = object-position (1º número anda pros lados, o 2º sobe ou desce a foto dentro do quadro).
const CAPA = { arq: "capa.jpg", pos: "50% 35%" };
const fotos = JSON.parse(fs.readFileSync(new URL("./fotos.json", import.meta.url), "utf8"));
const autoria = (a) => (fotos[a] ? [fotos[a].autor, fotos[a].licenca].filter(Boolean).join(", ") : "reprodução");
const credito = (arq) => `Foto: ${autoria(arq)}`;

// [ano, chapéu, título, texto, foto (ou dupla), fonte]
const momentos = [
  ["30/06/2000", "ROSKILDE, DINAMARCA", "Nove fãs", "No show do Pearl Jam no festival de Roskilde, a multidão empurrou pra frente e nove fãs morreram esmagados perto do palco. A banda parou o show, cancelou o fim da turnê europeia e pensou em parar de vez. “Roskilde mudou o nosso jeito de ser e de ver o mundo”, disse o Eddie.", "roskilde.jpg", "Fonte: Wikipedia"],
  ["03/08/2000", "VIRGINIA BEACH", "I Am Mine", "A banda decidiu seguir. Antes do primeiro show depois de Roskilde, num quarto de hotel perto de Virginia Beach, o Eddie escreveu I Am Mine, uma canção sobre o que ninguém pode tirar da gente. Ela esperou dois anos pra sair, como primeiro single do disco novo.", ["vb-bootleg.jpg", "iammine.jpg"], "Fonte: Wikipedia"],
  ["2001", "NORTH SHORE, HAVAÍ", "Chega o Boom", "No Havaí, o Eddie fez amizade com um tecladista local, o Boom Gaspar. Numa noite, violão de um lado e teclado do outro, compuseram juntos Love Boat Captain, a música que fala abertamente de Roskilde. O Boom entrou na banda ali, e em 2027 faz 25 anos de Pearl Jam.", "boom-eddie.jpg", "Fonte: Wikipedia, carrossel do Boom"],
  ["FEV-ABR 2002", "STUDIO X, SEATTLE", "Sem computador", "Gravaram no Studio X com o produtor Adam Kasper, indicação do Matt, e mixagem do Brendan O'Brien. Cada um chegou com “quatro ou cinco” ideias, contou o Matt, e a banda tocava junta na sala. Ele chamou o resultado de “nosso disco anti-Pro Tools”.", ["estudio1.jpg", "estudio2.jpg"], "Fonte: Wikipedia"],
  ["20/04/2002", "4/20/02", "Pelo Layne", "No meio das gravações, o Eddie soube da morte do Layne Staley, do Alice in Chains, e escreveu uma música no mesmo dia, batizada com a data. Ficou fora do disco porque a banda “já tinha música demais”. Saiu escondida no fim do Lost Dogs, em 2003.", ["layne.jpg", "lostdogs.jpg"], "Fonte: Wikipedia"],
  ["2002", "MATT CAMERON", "O baterista compõe", "O Matt escreveu bastante no disco: a música de Cropduster, You Are (onde ele mesmo toca a guitarra base e divide a letra com o Eddie) e Get Right, letra e música dele. Quatro anos depois de entrar, já era voz ativa na banda.", "matt.jpg", "Fonte: Wikipedia"],
  ["2002", "JEFF AMENT", "Ghost e Help Help", "O Jeff trouxe três: Ghost, com letra dividida com o Eddie, Help Help, toda dele, e a música de ½ Full. E ainda cuidou da cara do disco: assinou o conceito com o apelido Al Nostreet e fez as fotos.", "jeff.jpg", "Fonte: Wikipedia"],
  ["A CAPA", "ESQUELETOS COM COROA", "Riot Act", "A capa é uma foto do Jeff: dois esqueletos de coroa, em peças de metal forjadas pelo artista Kelly Gilliam, no meio do fogo. O nome Riot Act foi ideia do Eddie. Na contracapa, as 15 faixas escritas à mão.", ["capa.jpg", "contracapa.jpg"], "Fonte: Wikipedia"],
  ["FAIXA 1", "CAN'T KEEP", "Abre o disco", "Can't Keep abre o Riot Act. Nove anos depois o Eddie regravou no ukulele pra abrir o Ukulele Songs, de 2011, e ela virou figurinha dos shows solo: na turnê de 2014 no Brasil, tocou nas cinco noites, em São Paulo e no Rio.", "ukulele.jpg", "Fonte: Wikipedia, setlists do site"],
  ["FAIXA 2", "SAVE YOU", "Os cinco assinam", "Save You é a única faixa assinada pelos cinco: riff do Mike, letra do Eddie sobre ver um amigo se perder no vício. Uma das mais pesadas do disco, veio pro Brasil várias vezes: Pacaembu em 2005, Morumbi em 2011 e Maracanã em 2015.", "saveyou.jpg", "Fonte: Wikipedia, setlists do site"],
  ["FAIXA 7", "THUMBING MY WAY", "Pé na estrada", "Thumbing My Way é o Eddie só de violão, pedindo carona. Ganhou registro ao vivo no Chop Suey, em Seattle, em setembro de 2002, dois meses antes do disco sair. Em 2014 ele tocou no Brasil, em São Paulo e no Rio.", "chopsuey.jpg", "Fonte: Wikipedia, setlists do site"],
  ["FAIXA 12", "BU$HLEAGUER", "A do Bush", "Letra do Eddie e do Stone, música do Stone: uma alfinetada no presidente George W. Bush. Em Denver, em 1º de abril de 2003, o Eddie espetou uma máscara do Bush no pedestal e teve gente que foi embora. Em Uniondale, vaias; a banda respondeu com Know Your Rights, do The Clash.", "mascara.jpg", "Fonte: Wikipedia"],
  ["FAIXA 14", "ARC", "Uma por cada um", "Arc tem um minuto e só a voz do Eddie, pelos nove de Roskilde. Na turnê de 2003 ele cantou em nove shows, uma vez por cada fã que morreu. Em 6 de maio de 2014, no Citibank Hall, em São Paulo, voltou a cantar.", "memorial.jpg", "Fonte: Wikipedia, setlists do site"],
  ["12/11/2002", "EPIC RECORDS", "Nas lojas", "Em 12 de novembro de 2002 saiu o Riot Act: 15 faixas, 54 minutos, o último de inéditas pela Epic, a gravadora do Ten. Estreou em 5º na Billboard 200, com 166 mil cópias na primeira semana, foi 1º na Austrália e virou ouro nos Estados Unidos.", ["anuncio.jpg", "vinil.jpg"], "Fonte: Wikipedia"],
  ["2002-03", "OS SINGLES", "Três de uma vez", "I Am Mine saiu primeiro e chegou ao 43º lugar na Billboard Hot 100. Depois vieram Save You e Love Boat Captain, que nem saiu nos Estados Unidos, mas chegou ao 8º lugar em Portugal e ao 16º no Canadá.", "lbc.jpg", "Fonte: Wikipedia"],
  ["08/02/2003", "BRISBANE, AUSTRÁLIA", "Sem festivais", "A turnê começou em Brisbane, com o Johnny Marr abrindo. Foi a primeira com o Boom no palco e passou por Austrália, Japão e América do Norte. Festival, nenhum: depois de Roskilde, a banda ficou anos sem topar.", ["brisbane.jpg", "adelaide.jpg"], "Fonte: Wikipedia"],
  ["08/07/2003", "MADISON SQUARE GARDEN", "Três horas e meia", "O primeiro dos dois shows no Garden, em Nova York, virou o DVD Live at the Garden, com três horas e meia. Antes, o show de 6 de dezembro de 2002 no Showbox, em Seattle, tinha virado o Live at the Showbox.", ["garden.jpg", "showbox.jpg"], "Fonte: Wikipedia"],
  ["14/11/2015", "MORUMBI, SÃO PAULO", "Depois de Paris", "Menos de 24 horas depois dos atentados de Paris, o Pearl Jam abriu o Morumbi com Long Road e tocou Love Boat Captain logo no começo. I Am Mine veio no meio do show. Treze anos depois, o disco ainda sabia falar com o momento.", "morumbi.jpg", "Fonte: setlists do site"],
];

// Molduras variadas: moldura, sangra, lado, embaixo, polaroid, quadrado (capa de disco).
const LAYOUT = { "roskilde.jpg": "sangra", "boom-eddie.jpg": "moldura", "matt.jpg": "moldura", "jeff.jpg": "lado", "ukulele.jpg": "embaixo",
  "saveyou.jpg": "quadrado", "chopsuey.jpg": "quadrado", "mascara.jpg": "lado", "memorial.jpg": "polaroid", "anuncio.jpg": "lado", "lbc.jpg": "quadrado", "morumbi.jpg": "sangra" };
// Capas, pôsteres e encartes aparecem inteiros, sem cortar.
const INTEIRA = new Set(["capa.jpg", "contracapa.jpg", "vb-bootleg.jpg", "lostdogs.jpg", "saveyou.jpg", "chopsuey.jpg", "cd.jpg", "vinil.jpg", "anuncio.jpg", "iammine.jpg", "lbc.jpg", "brisbane.jpg", "adelaide.jpg", "garden.jpg", "showbox.jpg"]);
const POS = { "roskilde.jpg": "50% 50%", "boom-eddie.jpg": "30% 40%", "matt.jpg": "50% 40%", "jeff.jpg": "50% 20%", "ukulele.jpg": "50% 30%", "mascara.jpg": "50% 30%", "memorial.jpg": "50% 60%", "morumbi.jpg": "40% 40%", "layne.jpg": "40% 30%", "vb-2000.jpg": "50% 30%", "estudio1.jpg": "50% 40%" };
const img = (arq, w, h, pos = POS[arq] || "50% 30%") => `<img src="uploads/${arq}" alt="" style="display:block;width:${w}px;height:${h}px;object-fit:${INTEIRA.has(arq) ? "contain;background:#111" : "cover"};object-position:${pos};">`;
const quadro = (arq, w, h, rot) => `<div style="background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:${w}px;">${img(arq, w, h)}</div>`;
const tom = (pct) => `color-mix(in srgb, var(--destaque) ${pct}%, transparent)`;
const polaroid = (arq, w, h, rot) => `<div style="position:relative;background:#f4f1ea;padding:16px 16px 70px;transform:rotate(${rot}deg);box-shadow:0 22px 50px rgba(0,0,0,.65);width:${w}px;">${img(arq, w, h)}<div style="position:absolute;top:-22px;left:50%;width:170px;height:44px;margin-left:-85px;background:${tom(55)};transform:rotate(${-rot * 1.5}deg);"></div></div>`;
const anoTxt = (ano, txt, tam = 30, anoTam = 76) => `<div style="${BS}font-size:${ano.length > 8 ? 64 : anoTam}px;color:var(--destaque);">${ano}</div>` + texto(txt, tam);
function corpoFoto(arq, ano, txt, i) {
  const l = LAYOUT[arq] || "moldura";
  const giro = i % 2 ? 1.6 : -1.6;
  if (l === "sangra") return `<div style="position:absolute;top:290px;left:0;width:1080px;height:520px;">${img(arq, 1080, 520)}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,var(--fundo) 0%,transparent 14%,transparent 80%,var(--fundo) 100%);"></div></div>` + em(810, anoTxt(ano, txt));
  if (l === "lado") return em(300, quadro(arq, 430, 620, giro * 1.6), "right:56px;") + em(310, anoTxt(ano, txt, 29, 64), "left:72px;width:470px;");
  if (l === "embaixo") return em(290, anoTxt(ano, txt)) + em(790, quadro(arq, 912, 380, giro), "left:72px;");
  if (l === "polaroid") return em(310, polaroid(arq, 820, 400, giro * 2.2), "left:110px;") + em(860, anoTxt(ano, txt));
  if (l === "quadrado") return em(300, quadro(arq, 500, 500, giro), "left:72px;") + em(870, anoTxt(ano, txt));
  return em(300, quadro(arq, 912, 450, giro)) + em(820, anoTxt(ano, txt));
}

// Slide 20: as 15 faixas em lista e a pergunta (títulos de música podem; letra não).
const FAIXAS = ["Can't Keep", "Save You", "Love Boat Captain", "Cropduster", "Ghost", "I Am Mine", "Thumbing My Way", "You Are", "Get Right", "Green Disease", "Help Help", "Bu$hleaguer", "½ Full", "Arc", "All or None"];
const lista = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 40px;">${FAIXAS.map((f, i) => `<div style="display:flex;gap:14px;align-items:baseline;"><span style="${BS}font-size:34px;color:var(--destaque);width:44px;">${String(i + 1).padStart(2, "0")}</span><span style="font-weight:800;font-size:32px;">${f}</span></div>`).join("")}</div>`;

const slides = [
  capaCheia({ arq: CAPA.arq, chapeu: "12 DE NOVEMBRO", pos: CAPA.pos, tam: 118, titulo: "Riot Act faz <span style=\"color:var(--destaque)\">25</span>",
    apoio: "O disco do Pearl Jam depois de Roskilde em 20 momentos, do quarto de hotel em Virginia Beach ao Morumbi. Arrasta.", credito: "Capa do disco: Jeff Ament, reprodução" }),
  ...momentos.map(([ano, chapeu, titulo, txt, arq, fonteM = ""], i) => {
    const n = i + 2;
    if (Array.isArray(arq)) {
      const fonte = `${fonteM ? fonteM + " · " : ""}Fotos: ${[...new Set(arq.map(autoria))].join("; ")}`;
      const corpo = em(300, quadro(arq[0], 420, 410, -2), "left:60px;") + em(320, quadro(arq[1], 420, 410, 2), "left:560px;")
        + em(790, anoTxt(ano, txt));
      return slide({ n, total, chapeu, titulo, corpo, fonte });
    }
    const fonte = [fonteM, credito(arq)].filter(Boolean).join(" · ");
    return slide({ n, total, chapeu, titulo, corpo: corpoFoto(arq, ano, txt, i), fonte });
  }),
  slide({ n: 20, total, chapeu: "RIOT ACT, 2002", titulo: "As 15 faixas", fonte: "Fonte: encarte do disco",
    corpo: em(290, lista) + em(1000, grande("Qual é a sua?", 84) + texto("Riot Act turns 25. Full story in English in the caption.", 26, "rgba(255,255,255,.8)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
