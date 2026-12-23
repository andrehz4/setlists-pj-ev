// Gera design/carrossel.html: "Josh Klinghoffer, 48: a vida em 20 momentos" (aniversário 03/10/2027), 20 slides.
// Molde: reels-especiais/boom-74. Slide 20 PROVISÓRIO: refazer na semana do aniversário com a agenda real (media/agenda/shows.json).
// Fontes: Wikipedia, Ensnared Podcast (set/2026), Apple Music (Eddie, 2022), Rolling Stone e WTF (2020), SPIN (abr/2026),
// Wishlist Foundation via PJ Online IT (dez/2026), JamBase, Consequence, redhotchilipeppers.com.br, notícias do site.
// O atropelamento de 2024 ficou fora de propósito (carrossel de aniversário). Ele NÃO saiu do Pearl Jam: segue músico de turnê.
// Ver: npm run carrossel:ver -- josh-48 lilas
import fs from "node:fs";
import { createRequire } from "node:module";
import { capaCheia, slide, pagina, em, texto, grande } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;

// CAPA (fácil de mexer no ano que vem): a foto original fica em design/uploads/capa-original.jpg.
// folgaTopo = faixa escura acrescentada em cima (px da foto original): quanto maior, mais o Josh desce.
// pos = object-position (o 1º número anda pros lados, o 2º sobe ou desce a foto dentro do quadro).
const CAPA = { original: "capa-original.jpg", folgaTopo: 0, pos: "40% 30%" };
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

// [ano, chapéu, título, texto, foto (ou dupla), fonte]
const momentos = [
  ["1979", "SANTA MONICA, CALIFÓRNIA", "Menino de LA", "Josh Adam Klinghoffer nasceu em 3 de outubro de 1979, em Santa Monica, e cresceu em Los Angeles. Josh mesmo, não Joshua: na escola insistiam no nome comprido e ele odiava. Começou pela bateria, com aulas aos 9 anos. Guitarra e teclado vieram depois, sozinho, de ouvido.", "jovem.jpg", "Fonte: Wikipedia, Ensnared Podcast"],
  ["1995", "AOS 15 ANOS", "Culpa do Stone", "Aos 15, largou a escola pra viver de música e trocou a bateria pela guitarra: o sonho era ter a própria banda. E a culpa é de um certo guitarrista de Seattle. “Stone Gossard é o motivo pelo qual eu peguei numa guitarra pela primeira vez”, contou anos depois, já dividindo o palco com ele.", ["ten.jpg", "stone.jpg"], "Fonte: Wikipedia, Ensnared Podcast, notícias do site"],
  ["1997", "THE BICYCLE THIEF", "Aos 17, no palco", "Aos 17 entrou no The Bicycle Thief, a banda do Bob Forrest, e gravou o primeiro disco da vida, You Come and Go Like a Pop Song, de 1999. Num dia de estúdio apareceu o John Frusciante pra gravar um solo. No fim daquele ano, a banda abriu shows do Red Hot Chili Peppers.", "bike.jpg", "Fonte: Wikipedia, Ensnared Podcast"],
  ["2002-04", "COM O JOHN FRUSCIANTE", "Dois amigos", "Ficou amigo do Frusciante e virou parceiro de estúdio: ajudou a compor o que virou Shadows Collide With People e, em 2004, os dois lançaram juntos A Sphere in the Heart of Silence. No mesmo período tocava bateria no Ataxia, trio do John com o Joe Lally, do Fugazi.", ["shadows.jpg", "sphere.jpg"], "Fonte: Wikipedia"],
  ["2001-06", "NA ESTRADA", "Sempre o caçula", "Virou o músico que todo mundo queria levar em turnê: Vincent Gallo, Butthole Surfers, Beck, PJ Harvey (na guitarra e na bateria), Gnarls Barkley. “Eu era sempre o mais novo, tocando com gente 20 anos mais velha.” Aprendeu ali a servir a música de cada um.", "pjh2004.jpg", "Fonte: Wikipedia, Ensnared Podcast"],
  ["2007", "STADIUM ARCADIUM", "Reforço no palco", "Em 12 de março de 2007, em Oklahoma City, fez o primeiro show com o Red Hot Chili Peppers, ainda como músico de apoio na turnê do Stadium Arcadium. Guitarra, teclado e vocal ao lado do amigo Frusciante. Ninguém imaginava o que viria dois anos depois.", "rhcp2007.jpg", "Fonte: Wikipedia"],
  ["2008", "DOT HACKER", "Pacto na estrada", "Numa turnê, ficou amigo de outro músico e os dois fizeram um pacto: “Quando a gente voltar pra casa, vamos montar uma banda.” Ele conhecia um baixista, o baixista conhecia um baterista, e assim nasceu o Dot Hacker, a banda dele. O primeiro disco, Inhibition, saiu em 2012.", "dot.jpg", "Fonte: Ensnared Podcast, Wikipedia"],
  ["2009", "RED HOT CHILI PEPPERS", "Aos 30, o convite", "Com a saída do Frusciante, o convite veio: entrou no Red Hot Chili Peppers “uns nove dias depois do aniversário de 30 anos”, como ele conta. A estreia oficial foi em janeiro de 2010, num tributo ao Neil Young. O moleque fã de banda virou guitarrista de uma das maiores do mundo.", "rhcp2012.jpg", "Fonte: Ensnared Podcast, Wikipedia"],
  ["2011", "I'M WITH YOU", "Disco de estreia", "Em 29 de agosto de 2011 saiu I'm With You, o primeiro disco dele com a banda. Turnê mundial, estádios lotados e um desafio enorme: ocupar o lugar de um guitarrista que os fãs idolatravam. Fez do jeito dele, discreto, com muito teclado, vocal de apoio e textura.", "iwy.jpg", "Fonte: Wikipedia"],
  ["2012", "CLEVELAND", "No Hall of Fame", "Em abril de 2012, o Red Hot Chili Peppers entrou no Rock and Roll Hall of Fame, e ele entrou junto. Tinha 32 anos e virou o músico mais jovem já incluído no Hall, recorde que durou até 2020. Nada mal pra quem tinha largado a escola aos 15.", "hof.jpg", "Fonte: Wikipedia"],
  ["2017-18", "ROCK IN RIO E LOLLA", "Menina Mulher", "O Brasil ganhou um presente dele. No Rock in Rio de 2017, puxou “Menina Mulher da Pele Preta”, do Jorge Ben, mas não chegou ao fim. No Lollapalooza de 2018, em São Paulo, cantou a música inteira, em português. Em 2019, ainda gravou a versão no projeto solo.", ["rir2017.jpg", "rir2017b.jpg"], "Fonte: redhotchilipeppers.com.br, IstoÉ, Wikipedia"],
  ["2016-19", "THE GETAWAY", "Fim de um ciclo", "Em 2016 veio The Getaway, o segundo disco dele com a banda. Em dezembro de 2019, o Red Hot anunciou a volta do Frusciante e a saída do Josh. “Pareceu mesmo uma morte”, admitiu. Mas sem mágoa nenhuma: “Aquele lugar é do John, sem dúvida.”", ["getaway.jpg", "rhcp2016.jpg"], "Fonte: Rolling Stone, podcast WTF"],
  ["2019-20", "PLURALONE", "Rumo a Seattle", "Já tinha um projeto solo, o Pluralone, e lançou o primeiro disco, To Be One With You, em novembro de 2019, com o Flea e o Jack Irons. Em janeiro de 2020, o anúncio: o Pluralone ia abrir a turnê do Pearl Jam. A pandemia adiou tudo, mas a porta estava aberta.", ["pluralone.jpg", "tour2020.jpg"], "Fonte: Wikipedia"],
  ["2021", "SEA.HEAR.NOW, NOVA JERSEY", "Enfim, Pearl Jam", "Em 18 de setembro de 2021, no festival Sea.Hear.Now, o Pearl Jam voltou aos palcos com ele ao lado, nas 20 músicas do show. Não era participação de uma noite: virou músico fixo da turnê do Gigaton. Guitarra, teclado, percussão, vocal, o que a música pedisse.", "shn.jpg", "Fonte: Consequence, notícias do site"],
  ["2022", "EARTHLING", "Duas famílias", "Tocou no Earthling, disco solo do Eddie, e na banda que levou o disco pra estrada, os Earthlings, com Chad Smith, Andrew Watt, Chris Chaney e Glen Hansard. O Eddie contou que o Josh se apaixonou de moleque pelo Red Hot e pelo Pearl Jam e acabou entrando nas duas famílias.", ["earthling.jpg", "earthlings.jpg"], "Fonte: Apple Music, notícias do site"],
  ["2023", "DICKIES ARENA, FORT WORTH", "Na bateria do PJ", "O baterista de infância nunca saiu dele. Em 2022, revezou a bateria quando o Matt pegou covid. Em 13 de setembro de 2023, em Fort Worth, segurou sozinho o show inteiro: 27 músicas. Tocar bateria no Pearl Jam? “Na hora. Seria um sonho realizado.”", "fortworth.jpg", "Fonte: JamBase, SPIN"],
  ["2024", "DARK MATTER", "Mão na massa", "Entrou no estúdio com a banda e o Andrew Watt e ajudou a compor o Dark Matter, lançado em abril de 2024. A crítica viu ali um Pearl Jam compondo junto como não fazia havia muito tempo. Depois, mais uma turnê mundial ao lado de quem ele ouvia quando era moleque.", "dm.jpg", "Fonte: notícias do site, Wikipedia"],
  ["2026", "OHANA, DANA POINT", "O tempo dirá", "Em junho lançou A Drop in the Ocean, quarto disco do Pluralone, com uma música pensada no Taylor Hawkins. Em setembro, no Ohana, fez show solo e voltou ao palco com o Pearl Jam. Sobre o futuro, não arrisca: “O tempo dirá.” E diz que ser parte disso, mesmo pequena, é mais do que consegue entender.", ["ohana-pluralone.jpg", "ohana-cartaz.jpg"], "Fonte: PJ Online IT, Wishlist Foundation, SPIN"],
];

// Molduras variadas: moldura, sangra, lado, embaixo, polaroid, quadrado (capa de disco).
const LAYOUT = { "jovem.jpg": "polaroid", "bike.jpg": "quadrado", "pjh2004.jpg": "lado", "rhcp2007.jpg": "moldura", "dot.jpg": "quadrado",
  "rhcp2012.jpg": "lado", "iwy.jpg": "quadrado", "hof.jpg": "moldura", "shn.jpg": "sangra", "fortworth.jpg": "moldura", "dm.jpg": "quadrado" };
// Capas, pôsteres e programas aparecem inteiros, sem cortar.
const INTEIRA = new Set(["ten.jpg", "bike.jpg", "shadows.jpg", "sphere.jpg", "dot.jpg", "iwy.jpg", "getaway.jpg", "pluralone.jpg", "tour2020.jpg", "earthling.jpg", "dm.jpg", "ohana-cartaz.jpg", "ohana-pluralone.jpg"]);
const POS = { "jovem.jpg": "50% 30%", "rhcp2012.jpg": "50% 20%", "pjh2004.jpg": "50% 30%", "shn.jpg": "50% 40%", "fortworth.jpg": "50% 50%", "rhcp2016.jpg": "50% 25%", "stone.jpg": "40% 30%" };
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
  capaCheia({ arq: "capa.jpg", chapeu: "3 DE OUTUBRO", pos: CAPA.pos, tam: 112, titulo: "Parabéns, Josh Klinghoffer, <span style=\"color:var(--destaque)\">48</span>",
    apoio: "A vida do multi-instrumentista que virou família do Pearl Jam em 20 momentos. Arrasta.", credito: credito("capa.jpg") }),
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
  // PROVISÓRIO: refazer na semana do aniversário com a agenda real (hoje a agenda só vai até abril de 2027).
  slide({ n: 20, total, chapeu: "NA SEMANA DO JOSH", titulo: "Tem show!", fonte: "Foto: divulgação",
    corpo: em(275, texto("Banda tocando Pearl Jam na semana do aniversário do Josh. Chama a galera!", 34))
      + em(400, `<div style="width:640px;margin-left:148px;"><div style="background:var(--claro);padding:10px;">${img("pearljamsp.jpg", 620, 420)}</div><div style="margin-top:16px;font-weight:900;font-size:32px;line-height:1.12;">Lost Dogs (@pearljamsp)</div><div style="font-weight:700;font-size:26px;color:rgba(255,255,255,.8);margin-top:4px;">Data, cidade e casa na agenda do site</div></div>`)
      + em(1060, grande("Feliz aniversário, Josh!", 76) + texto("Happy birthday, Josh! Full story in English in the caption.", 26, "rgba(255,255,255,.8)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
