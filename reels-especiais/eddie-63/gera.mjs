// Gera design/carrossel.html: "Eddie Vedder, 63: a vida em mais 20 momentos" (aniversário 23/12/2027), 20 slides.
// Molde: reels-especiais/matt-65. NÃO repete momentos nem fotos do eddie-62 (postado em 23/12/2026).
// Slide 20 PROVISÓRIO: refazer na semana do aniversário com a agenda real (media/agenda/shows.json).
// Fontes: cápsulas e notícias do site (media/news/), Wikipedia. Fotos: Commons (créditos em fotos.json) e reprodução.
// Ver: npm run carrossel:ver -- eddie-63 amarelo
import fs from "node:fs";
import { createRequire } from "node:module";
import { capaCheia, slide, pagina, em, texto, grande } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;

// CAPA (fácil de mexer no ano que vem): a foto original fica em design/uploads/capa-original.jpg.
// folgaTopo = faixa escura acrescentada em cima (px da foto original): quanto maior, mais o Eddie desce.
// pos = object-position (o 2º número sobe ou desce a foto dentro do quadro).
const CAPA = { original: "capa-original.jpg", folgaTopo: 420, pos: "50% 0%" };
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
{
  const sharp = createRequire(import.meta.url)("sharp");
  const up = (a) => new URL(`./design/uploads/${a}`, import.meta.url).pathname;
  const { width: w } = await sharp(up(CAPA.original)).metadata();
  const esfuma = Buffer.from(`<svg width="${w}" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0908"/><stop offset="1" stop-color="#0b0908" stop-opacity="0"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  await sharp(await sharp(up(CAPA.original)).extend({ top: CAPA.folgaTopo, background: "#0b0908" }).toBuffer())
    .composite([{ input: esfuma, top: CAPA.folgaTopo, left: 0 }]).jpeg({ quality: 90 }).toFile(up("capa.jpg"));
}
const fotos = JSON.parse(fs.readFileSync(new URL("./fotos.json", import.meta.url), "utf8"));
const autoria = (a) => (fotos[a] ? [fotos[a].autor, fotos[a].licenca].filter(Boolean).join(", ") : "reprodução");
const credito = (arq) => `Foto: ${autoria(arq)}`;

// [ano, chapéu, título, texto, foto (ou dupla), fonte]
const momentos = [
  ["1976", "ANIVERSÁRIO + NATAL", "O aspirador", "Aniversário em 23 de dezembro: o presente vem junto com o de Natal. Aos 12, ele pediu pra juntar os dois numa guitarra de 115 dólares. Na manhã de Natal viu o pacote e o coração despencou: era um aspirador de pó. Só no fim apareceu um estojo de violão. E uma babá deixou lá o Who’s Next: “Não vi o sol por duas semanas.”", "whosnext.jpg", "Fonte: cápsulas do site"],
  ["1984", "CHICAGO", "Noite após noite", "No teatro da escola, o ídolo dele era o Dustin Hoffman. Em 1984, com 19 anos, voltava sem parar pra ver o Hoffman em A Morte do Caixeiro-Viajante. O ator reparou no rapaz que não perdia uma sessão, levou ele pra conhecer o Arthur Miller, autor da peça, e ainda deu ingresso de graça. Só não sabia quem era aquele garoto. Isso ficou pra 2014.", ["stagebill.jpg", "salesman.jpg"], "Fonte: Look at Me, de Dustin Hoffman"],
  ["1990", "INDIAN STYLE", "Antes de Seattle", "A última banda antes do Pearl Jam foi o Indian Style, entre San Diego e Los Angeles. No baterista, um tal de Brad Wilk, que logo depois fundaria o Rage Against the Machine. Por mais de 30 anos essas gravações só rodaram entre colecionadores. Em 2026, três músicas enfim chegaram ao streaming.", ["indian.jpg", "indian-b.jpg"], "Fonte: site"],
  ["1991", "ABRINDO PRO RHCP", "Nadador de plateia", "Abrindo pros Red Hot Chili Peppers, ele subia em sacada e pulava de onde desse: “Quero que essas pessoas acordem.” Numa noite, em “Porch”, tirou tênis, meias e camisa, tomou distância e nadou por cima de uns cinco mil. Somou umas 60 jardas: “É quase um triatlo.” O Stone sugeriu prender ele numa vara de pescar.", "mergulho.jpg", "Fonte: cápsulas do site (KLOL)"],
  ["1992", "SATURDAY NIGHT LIVE", "A camiseta", "Na estreia do Pearl Jam no SNL, em abril, cantou “Porch” com um cabide de arame desenhado na camiseta, símbolo dos abortos clandestinos. No fim da música virou de costas e mostrou o recado: “No Bush ’92”, contra a reeleição do presidente. Naquele ano, a frase também apareceu na frente da camiseta, nos shows.", "nobush.jpg", "Fonte: site (American Songwriter)"],
  ["1992", "MADISON SQUARE GARDEN", "Eddie e Bob", "No show dos 30 anos de carreira do Bob Dylan, com Neil Young, George Harrison e Johnny Cash, ele e o Mike tocaram “Masters of War” no violão e foram chamados de surpresa da noite. Depois ficaram com o Dylan num pub irlandês até as sete da manhã. “Ele me chama de Eddie e eu chamo ele de Bob.”", ["bobfest.jpg", "bob30.jpg"], "Fonte: site (Louder)"],
  ["1993", "UTRECHT, HOLANDA", "Na garupa", "Depois de um show, conheceu a Valeska, que tinha ido ver a banda de abertura. Conversaram horas no Kafé België. Na saída ela ofereceu um táxi e ele perguntou: “Você tem bicicleta?” Foi na garupa pela madrugada. Em 2019 contou a história num show, um jornal achou a Valeska e os dois se reencontraram em Bruxelas.", "kafe.jpg", "Fonte: site (Rolling Stone)"],
  ["1994", "ABRIL", "Um K no peito", "Quando soube da morte do Kurt Cobain, quebrou o quarto do hotel inteiro e sentou nos escombros. Logo depois a banda foi à Casa Branca, e o Bill Clinton chamou o Eddie num canto pra perguntar se devia falar à nação. Ele disse que não. Dias depois, no fim do SNL, abriu a camisa: tinha um K desenhado no coração.", "kpeito.jpg", "Fonte: cápsulas do site"],
  ["1994", "VITALOGY", "Doze dólares", "Comprou num brechó uma jaqueta de veludo cotelê por doze dólares e foi com ela no Unplugged da MTV. Pouco depois, as lojas de shopping vendiam cópias por centenas. A resposta veio em música: “Corduroy”, no Vitalogy, sobre quem compra a roupa mas não a história. Hoje é das que a plateia mais canta.", ["corduroy.jpg", "vitalogy.jpg"], "Fonte: site (American Songwriter)"],
  ["1995", "MIRROR BALL", "A bússola", "O Pearl Jam gravou com o Neil Young o disco Mirror Ball. Numa caminhada pelo rancho dele, o Neil avisou: “Vão tentar te afastar desse grupo. Mas a soma de vocês é maior que as partes.” O Eddie diz que ele deu à banda “uma estrela-guia e uma bússola”. Três décadas depois, seguem juntos.", ["mirrorball.jpg", "neil.jpg"], "Fonte: site (Howard Stern)"],
  ["1995", "DEAD MAN WALKING", "A estrada longa", "Pra trilha de Os Últimos Passos de um Homem, com o Sean Penn, cantou ao lado do paquistanês Nusrat Fateh Ali Khan, mestre do qawwali, a música devocional sufi. Dali saiu “The Long Road”. Trinta anos depois, foi com ela que ele fechou o show debaixo de chuva no Ibirapuera, em novembro de 2026.", "deadman.jpg", "Fonte: Wikipedia, site"],
  ["1996", "GRAMMY", "Não significa nada", "“Spin the Black Circle” ganhou o Grammy de melhor performance de hard rock. Ele subiu no palco, olhou o gramofone dourado e disse: “Não sei o que isso significa. Acho que não significa nada.” Era o Pearl Jam de meados dos anos 90 recusando o jogo da indústria até na festa dela.", "grammy.jpg", "Fonte: Wikipedia"],
  ["2005", "EASY STREET", "Vai dar tudo certo", "Cliente da Easy Street Records, em West Seattle, ele vivia perguntando se a loja ia sobreviver ao Napster. O dono quis um show pros lojistas do país e a produção vetou. Aí o Eddie entrou na loja tocando guitarra de ar e gritou pro empresário: “Vai dar tudo certo.” Em 29 de abril tocaram lá, com gente até nas vigas.", ["easystreet.jpg", "easyloja.jpg"], "Fonte: cápsulas do site"],
  ["2011", "WEST MEMPHIS 3", "Damien livre", "Por anos apoiou a campanha pelos West Memphis 3, três jovens condenados no Arkansas por um crime que não cometeram. Em agosto de 2011, Damien Echols saiu depois de 18 anos no corredor da morte. Viraram amigos, e o Eddie guarda até hoje na biblioteca de casa o crachá de prisão do Damien.", "damien.jpg", "Fonte: cápsulas do site"],
  ["2013", "LIGHTNING BOLT", "Corações tortos", "“Future Days” fecha o Lightning Bolt e nasceu de uma perda: o amigo Dennis Flemion, da banda The Frogs, morreu afogado em 2012. Os “corações tortos” da letra eram desenhos que o Dennis fez no caderno do Eddie num camarim, em 1995. Anos depois, a música fez chorar quem jogou The Last of Us Part II.", ["bolt.jpg", "frogs.jpg"], "Fonte: site"],
  ["2014", "50 ANOS", "O reencontro", "Pros 50 anos dele, a Jill pediu ao Sean Penn uma surpresa: levar o Dustin Hoffman pra festa. O ator nem conhecia o Pearl Jam, mas foi. Lá, o Eddie contou que era o garoto de Chicago que ele tinha apresentado ao Arthur Miller. No livro de memórias, o Hoffman diz que aquele empurrão deu ao Eddie confiança pra seguir na arte.", "lookatme.jpg", "Fonte: Look at Me, de Dustin Hoffman"],
  ["2016", "DANA POINT", "Ohana", "Nasce o Ohana, festival à beira-mar na Califórnia, com a curadoria dele. Ohana é família em havaiano. Na edição de 10 anos, em 2026, a banda irlandesa Florence Road teve a van roubada com todo o equipamento. O Eddie abriu outro horário e emprestou a própria guitarra pra vocalista. “Um cavalheiro de verdade.”", ["ohana.jpg", "ohana-2026.jpg"], "Fonte: site"],
  ["2026", "COPA DO MUNDO", "Alive na Copa", "Seattle recebeu jogos da Copa e ele estava no estádio em 7 de julho, quando os EUA perderam de 4 a 1 pra Bélgica. Na pausa pra hidratação tocou “Alive”. O Eddie regeu o coro da torcida do camarote e virou uma lata de cerveja belga, escorrendo pela camiseta. Meses depois, estava em São Paulo.", "copa.jpg", "Fonte: site (Rolling Stone Brasil)"],
];

// Molduras variadas: moldura, sangra, lado, embaixo, polaroid, quadrado (capa de disco).
const LAYOUT = { "whosnext.jpg": "quadrado", "mergulho.jpg": "lado", "nobush.jpg": "lado", "kafe.jpg": "lado", "kpeito.jpg": "polaroid",
  "deadman.jpg": "quadrado", "grammy.jpg": "embaixo", "damien.jpg": "moldura", "lookatme.jpg": "lado", "copa.jpg": "sangra" };
// Capas, pôsteres e programas aparecem inteiros, sem cortar.
const INTEIRA = new Set(["whosnext.jpg", "stagebill.jpg", "bob30.jpg", "vitalogy.jpg", "mirrorball.jpg", "deadman.jpg", "bolt.jpg", "lookatme.jpg", "ohana-2026.jpg"]);
const POS = { "copa.jpg": "50% 35%", "grammy.jpg": "50% 30%", "kpeito.jpg": "50% 38%", "easystreet.jpg": "0% 50%", "kafe.jpg": "50% 60%", "nobush.jpg": "50% 30%", "damien.jpg": "50% 30%", "neil.jpg": "50% 30%", "ohana.jpg": "35% 40%" };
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
  if (l === "embaixo") return em(290, anoTxt(ano, txt, 34, 90)) + em(720, quadro(arq, 912, 440, giro), "left:72px;");
  if (l === "polaroid") return em(320, polaroid(arq, 820, 420, giro * 2.2), "left:110px;") + em(880, anoTxt(ano, txt, 30));
  if (l === "quadrado") return em(300, quadro(arq, 520, 520, giro), "left:72px;") + em(890, anoTxt(ano, txt, 30));
  return em(300, quadro(arq, 912, 450, giro)) + em(820, anoTxt(ano, txt, 32));
}

const slides = [
  capaCheia({ arq: "capa.jpg", chapeu: "23 DE DEZEMBRO", pos: CAPA.pos, tam: 120, titulo: "Parabéns, Eddie Vedder, <span style=\"color:var(--destaque)\">63</span>",
    apoio: "Mais 20 momentos da vida dele, nenhum repetido do ano passado. Arrasta.", credito: credito("capa.jpg") }),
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
  // PROVISÓRIO: refazer na semana do aniversário com a agenda real (hoje a agenda só vai até abril).
  slide({ n: 20, total, chapeu: "NA SEMANA DO EDDIE", titulo: "Tem show!", fonte: "Foto: divulgação",
    corpo: em(275, texto("Banda tocando Pearl Jam na semana do aniversário do Eddie. Chama a galera!", 34))
      + em(400, `<div style="width:640px;margin-left:148px;"><div style="background:var(--claro);padding:10px;">${img("tchopu.jpg", 620, 420)}</div><div style="margin-top:16px;font-weight:900;font-size:32px;line-height:1.12;">Tchopu (@tchopu)</div><div style="font-weight:700;font-size:26px;color:rgba(255,255,255,.8);margin-top:4px;">Data, cidade e casa na agenda do site</div></div>`)
      + em(1060, grande("Feliz aniversário, Eddie!", 76) + texto("Happy birthday, Eddie! Full story in English in the caption.", 26, "rgba(255,255,255,.8)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
