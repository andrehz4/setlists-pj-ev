// Gera design/carrossel.html: "Boom Gaspar, 74: a vida em 20 momentos" (aniversário 03/02/2027), 20 slides.
// Molde: reels-especiais/eddie-63. Slide 20 PROVISÓRIO: refazer na semana do aniversário com a agenda real (media/agenda/shows.json).
// Fontes: Honolulu Advertiser (01/12/2006 e 20/04/2007), Honolulu Star-Bulletin (04/12/2006, 20 e 23/04/2007), Wikipedia,
// Pearl Jam Concert Chronology, Live on 4 Legs, UPI, notícias do site. Fotos: Commons (créditos em fotos.json) e reprodução.
// Ver: npm run carrossel:ver -- boom-74 rosa
import fs from "node:fs";
import { createRequire } from "node:module";
import { capaCheia, slide, pagina, em, texto, grande } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;

// CAPA (fácil de mexer no ano que vem): a foto original fica em design/uploads/capa-original.jpg.
// folgaTopo = faixa escura acrescentada em cima (px da foto original): quanto maior, mais o Boom desce.
// pos = object-position (o 1º número anda pros lados, o 2º sobe ou desce a foto dentro do quadro).
const CAPA = { original: "capa-original.jpg", folgaTopo: 0, pos: "45% 30%" };
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
{
  const sharp = createRequire(import.meta.url)("sharp");
  const up = (a) => new URL(`./design/uploads/${a}`, import.meta.url).pathname;
  const { width: w } = await sharp(up(CAPA.original)).metadata();
  const esfuma = Buffer.from(`<svg width="${w}" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0908"/><stop offset="1" stop-color="#0b0908" stop-opacity="0"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  const base = sharp(await sharp(up(CAPA.original)).extend({ top: CAPA.folgaTopo, background: "#0b0908" }).toBuffer());
  await (CAPA.folgaTopo ? base.composite([{ input: esfuma, top: CAPA.folgaTopo, left: 0 }]) : base).jpeg({ quality: 90 }).toFile(up("capa.jpg"));
}
const fotos = JSON.parse(fs.readFileSync(new URL("./fotos.json", import.meta.url), "utf8"));
const autoria = (a) => (fotos[a] ? [fotos[a].autor, fotos[a].licenca].filter(Boolean).join(", ") : "reprodução");
const credito = (arq) => `Foto: ${autoria(arq)}`;
const ADV = "Fonte: Honolulu Advertiser";
const SB = "Fonte: Honolulu Star-Bulletin";

// [ano, chapéu, título, texto, foto (ou dupla), fonte]
const momentos = [
  ["1953", "WAIMĀNALO, HAVAÍ", "Filho das ilhas", "Kenneth Gaspar nasceu em 3 de fevereiro de 1953 em Waimānalo, na costa leste de Oahu. O sobrenome tem raiz portuguesa: segundo o Eddie, dois irmãos Gaspar saíram de Lisboa uns dois séculos atrás e foram parar no Havaí. Quando o Pearl Jam tocou em Portugal, em 2006, o Eddie brincou que era a volta da família.", "waimanalo.jpg", ADV],
  ["ANOS 60", "NO QUINTAL", "O barraco do pai", "O pai construiu um barraco no quintal pra criançada tocar, e o Boom diz que ele foi a maior influência da vida dele. Aprendeu teclado sozinho, de ouvido, imitando Stevie Wonder, Ray Charles e o Gregg Rolie, do Santana. Começou pelo R&B, ainda moleque, no meio dos anos 60.", "stevie.jpg", `${SB}, Advertiser`],
  ["ANOS 70", "SEATTLE", "Antes do grunge", "Formado na Kailua High School, foi tocar onde tivesse palco. Num desses caminhos, parou em Seattle e tocou com o bluesman Albert Collins. Ou seja: o Boom conheceu a cidade do Pearl Jam quase 30 anos antes de entrar na banda, numa época em que ninguém falava em grunge.", "collins.jpg", `${SB}, Wikipedia`],
  ["FIM DOS 70", "MACKEY FEARY BAND", "Som das ilhas", "De volta pra casa, entrou na Mackey Feary Band, que nasceu como banda de apoio do cantor Billy Kaui, com outro Gaspar, o Keefe, na formação. O disco de 1978 já saiu com outra turma, mas a banda virou clássico do pop havaiano daquela época.", "mackey.jpg", `${SB}, Wikipedia`],
  ["80 E 90", "HONOLULU", "Bico e Hammond", "Foram uns 30 anos de música local: a banda Simplicity, teclado pro Henry Kapono e pro Bruddah Waltah, gospel, estúdio ajudando artista novo a gravar. Dinheiro, pouco. “Se eu não estava tocando, estava fazendo bico pra sobreviver.”", "kapono.jpg", ADV],
  ["2001", "NORTH SHORE", "O amigo Eddie", "Numa dança do leão chinesa, o Boom conheceu o C.J. Ramone, baixista dos Ramones. Foi o C.J. que apresentou a ele um amigo surfista na North Shore de Oahu. “Achei um cara bacana. Pra mim, era o meu amigo Eddie. Eu não sabia o tamanho dele.”", "cj.jpg", `${SB}, Advertiser`],
  ["+9 MESES", "AMIZADE NA PRAIA", "Pearl Jam? Quem?", "Passaram nove meses de amizade até o Boom descobrir que o Eddie era músico. “Uma banda de Seattle, a gente vai levando”, disse o Eddie. Quando ouviu o nome Pearl Jam, o Boom perguntou: “Quem?” O Eddie caiu na gargalhada. Ele já sabia quem era o Boom: tinha visto ele no Hammond.", "munique.jpg", ADV],
  ["2002", "UM VIOLÃO, UM TECLADO", "A pergunta", "Uma noite, perto do pico de surfe, sentaram pra tocar. “Ele tinha um violão, eu um teclado. E a gente compôs.” Dali saiu “Love Boat Captain”. No fim, o Eddie perguntou: “Pronto pra ir pra Seattle?” O Boom pediu que ele pedisse licença à esposa, a Pinky. Ela deixou.", "lbc.jpg", `${ADV}, Star-Bulletin`],
  ["2002", "DEPOIS DE ROSKILDE", "Célula-tronco", "O Boom chegou num Pearl Jam ainda machucado por Roskilde, onde nove fãs morreram em 2000. O Eddie resumiu assim: “O Boom foi como célula-tronco, sabe?” E lembrou o organista que tocou com os Beatles no fim da banda: “Ele é o nosso Billy Preston.”", "preston.jpg", ADV],
  ["2002", "RIOT ACT", "Aos 49 anos", "Gravou o Riot Act em Seattle, no Hammond B3 e no Fender Rhodes, e foi no estúdio que conheceu o resto da banda. Tinha 49 anos, mais velho que todos eles. Ganhou crédito de coautor em “Love Boat Captain”, a canção sobre Roskilde. Foi o primeiro disco do Pearl Jam com tecladista.", "riot.jpg", `${SB}, Wikipedia`],
  ["2002", "O TELEFONE TOCOU", "A casa tremeu", "Depois da gravação, o Eddie ligou: “Os caras fizeram uma reunião e decidiram que a gente quer te levar em turnê.” O Boom não segurou: “Perdi a linha. Gritei, pulei. A casa tremia. Eu estava tão feliz.”", "bracos.jpg", ADV],
  ["2002", "HOUSE OF BLUES, CHICAGO", "Primeiro show", "A estreia ao vivo foi em 23 de setembro, num show beneficente pra Maryville Academy, dividindo a noite com o The Who. O Boom veio das ilhas só pra isso. Em novembro, já tocava “I Am Mine” com a banda no programa do David Letterman.", "hob2002.jpg", "Fonte: Pearl Jam Concert Chronology"],
  ["2003", "CRAZY MARY", "O duelo", "Na primeira turnê com tecladista, a banda procurou uma música pra ele brilhar e achou “Crazy Mary”, da Victoria Williams. O solo longo do Boom virou duelo de órgão contra a guitarra do Mike, às vezes com garrafa de vinho passando de mão em mão. Está no DVD Live at the Garden.", ["duelo.jpg", "garden.jpg"], "Fonte: Live on 4 Legs, Wikipedia"],
  ["B3", "O INSTRUMENTO", "Velha escola", "O som dele sai de um Hammond B3 de antes dos anos 70, ligado em duas caixas Leslie. “Bem velha escola!” À Keyboard Magazine, disse que o maior desafio foi aprender o que é o Pearl Jam e o estilo de cada um. “Toda noite é diferente. Desafio te faz tocar melhor.”", "hammond.jpg", "Fonte: Star-Bulletin"],
  ["2005", "AMÉRICA DO SUL", "Boom no Brasil", "A primeira vez dele por aqui foi na primeira turnê do Pearl Jam pela América do Sul: Porto Alegre em 28 de novembro de 2005 e duas noites no Pacaembu, em São Paulo. Voltou outras vezes. Em Porto Alegre, em 2015, foi dele o órgão na estreia de “Comfortably Numb”, do Pink Floyd.", ["am2005.jpg", "poa2015.jpg"], "Fonte: Wikipedia, UPI"],
  ["2006", "BLAISDELL ARENA, HONOLULU", "Em casa", "Em 2 de dezembro, o Pearl Jam fechou a turnê na terra dele. Antes de “Love Boat Captain”, o Eddie apresentou o Boom e a arena gritou “Boom! Boom!”. A pedido dele, a banda doou um dólar por ingresso a um projeto pra criançada de Waimānalo. Ele tinha prometido: se chegasse lá, ia retribuir.", "blaisdell.jpg", `${SB}, Advertiser`],
  ["2007", "KOKUA FESTIVAL, WAIKIKI", "Mana todo dia", "No festival do Jack Johnson, em abril, foi a vez do Eddie retribuir e chamar o Boom pro palco. Disse que o amigo é de onde ele tira o mana, a força vital havaiana, todo dia. E contou que, antes de levá-lo pra estrada, tinha pedido permissão à Pinky.", ["kokua.jpg", "abraco.jpg"], SB],
  ["2026", "OHANA, DANA POINT", "Ainda no Hammond", "Aos 73, seguia lá. No Ohana de 2026, no show Eddie Vedder and Friends, os fãs contaram quem estava no palco: Jeff, Stone, Mike, Josh, Abe e o Boom. São 24 anos naquele órgão desde a noite em Chicago. E ele segue como entrou: “É só um trabalho que Deus me deu.”", ["ohana-cartaz.jpg", "ohana.jpg"], "Fonte: site, Honolulu Advertiser"],
];

// Molduras variadas: moldura, sangra, lado, embaixo, polaroid, quadrado (capa de disco).
const LAYOUT = { "waimanalo.jpg": "sangra", "stevie.jpg": "lado", "collins.jpg": "quadrado", "mackey.jpg": "quadrado", "kapono.jpg": "lado",
  "cj.jpg": "lado", "munique.jpg": "polaroid", "lbc.jpg": "quadrado", "preston.jpg": "quadrado", "riot.jpg": "quadrado", "bracos.jpg": "moldura",
  "hob2002.jpg": "lado", "hammond.jpg": "lado", "blaisdell.jpg": "quadrado" };
// Capas, pôsteres e programas aparecem inteiros, sem cortar.
const INTEIRA = new Set(["collins.jpg", "mackey.jpg", "kapono.jpg", "lbc.jpg", "preston.jpg", "riot.jpg", "hob2002.jpg", "am2005.jpg", "poa2015.jpg", "blaisdell.jpg", "kokua.jpg", "ohana-cartaz.jpg"]);
const POS = { "waimanalo.jpg": "50% 50%", "bracos.jpg": "50% 25%", "hammond.jpg": "70% 30%", "cj.jpg": "50% 20%", "munique.jpg": "60% 40%", "abraco.jpg": "30% 40%", "duelo.jpg": "40% 50%" };
const img = (arq, w, h, pos = POS[arq] || "50% 30%") => `<img src="uploads/${arq}" alt="" style="display:block;width:${w}px;height:${h}px;object-fit:${INTEIRA.has(arq) ? "contain;background:#111" : "cover"};object-position:${pos};">`;
const quadro = (arq, w, h, rot) => `<div style="background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:${w}px;">${img(arq, w, h)}</div>`;
const tom = (pct) => `color-mix(in srgb, var(--destaque) ${pct}%, transparent)`;
const polaroid = (arq, w, h, rot) => `<div style="position:relative;background:#f4f1ea;padding:16px 16px 70px;transform:rotate(${rot}deg);box-shadow:0 22px 50px rgba(0,0,0,.65);width:${w}px;">${img(arq, w, h)}<div style="position:absolute;top:-22px;left:50%;width:170px;height:44px;margin-left:-85px;background:${tom(55)};transform:rotate(${-rot * 1.5}deg);"></div></div>`;
const anoTxt = (ano, txt, tam = 32, anoTam = 76) => `<div style="${BS}font-size:${anoTam}px;color:var(--destaque);">${ano}</div>` + texto(txt, tam);
function corpoFoto(arq, ano, txt, i) {
  const l = LAYOUT[arq] || "moldura";
  const giro = i % 2 ? 1.6 : -1.6;
  if (l === "sangra") return `<div style="position:absolute;top:290px;left:0;width:1080px;height:540px;">${img(arq, 1080, 540)}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,var(--fundo) 0%,transparent 14%,transparent 80%,var(--fundo) 100%);"></div></div>` + em(830, anoTxt(ano, txt));
  if (l === "lado") return em(300, quadro(arq, 430, 620, giro * 1.6), "right:56px;") + em(310, anoTxt(ano, txt, 30, 90), "left:72px;width:470px;");
  if (l === "embaixo") return em(290, anoTxt(ano, txt, 32, 90)) + em(760, quadro(arq, 912, 400, giro), "left:72px;");
  if (l === "polaroid") return em(320, polaroid(arq, 820, 420, giro * 2.2), "left:110px;") + em(880, anoTxt(ano, txt, 30));
  if (l === "quadrado") return em(300, quadro(arq, 520, 520, giro), "left:72px;") + em(890, anoTxt(ano, txt, 30));
  return em(300, quadro(arq, 912, 450, giro)) + em(820, anoTxt(ano, txt, 32));
}

const slides = [
  capaCheia({ arq: "capa.jpg", chapeu: "3 DE FEVEREIRO", pos: CAPA.pos, tam: 120, titulo: "Parabéns, Boom Gaspar, <span style=\"color:var(--destaque)\">74</span>",
    apoio: "A vida do homem do Hammond do Pearl Jam em 20 momentos. Arrasta.", credito: credito("capa.jpg") }),
  ...momentos.map(([ano, chapeu, titulo, txt, arq, fonteM = ""], i) => {
    const n = i + 2;
    if (Array.isArray(arq)) {
      const fonte = `${fonteM ? fonteM + " · " : ""}Fotos: ${[...new Set(arq.map(autoria))].join("; ")}`;
      const corpo = em(300, quadro(arq[0], 420, 410, -2), "left:60px;") + em(320, quadro(arq[1], 420, 410, 2), "left:560px;")
        + em(790, `<div style="${BS}font-size:76px;color:var(--destaque);">${ano}</div>` + texto(txt, 30));
      return slide({ n, total, chapeu, titulo, corpo, fonte });
    }
    const fonte = [fonteM, credito(arq)].filter(Boolean).join(" · ");
    return slide({ n, total, chapeu, titulo, corpo: corpoFoto(arq, ano, txt, i), fonte });
  }),
  // PROVISÓRIO: refazer na semana do aniversário com a agenda real (hoje a agenda tem PJ Noventa em Guarulhos, 30/01).
  slide({ n: 20, total, chapeu: "NA SEMANA DO BOOM", titulo: "Tem show!", fonte: "Foto: divulgação",
    corpo: em(275, texto("Banda tocando Pearl Jam na semana do aniversário do Boom. Chama a galera!", 34))
      + em(400, `<div style="width:640px;margin-left:148px;"><div style="background:var(--claro);padding:10px;">${img("pjnoventa.jpg", 620, 420)}</div><div style="margin-top:16px;font-weight:900;font-size:32px;line-height:1.12;">PJ Noventa (@pjnoventa)</div><div style="font-weight:700;font-size:26px;color:rgba(255,255,255,.8);margin-top:4px;">Data, cidade e casa na agenda do site</div></div>`)
      + em(1060, grande("Feliz aniversário, Boom!", 76) + texto("Happy birthday, Boom! Full story in English in the caption.", 26, "rgba(255,255,255,.8)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
