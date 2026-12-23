// Gera design/carrossel.html: "Stone Gossard, 61: a vida em 20 momentos" (aniversário 20/07/2027), 20 slides.
// Molde: reels-especiais/mike-61. Slide 20 PROVISÓRIO: refazer na semana do aniversário com a agenda real
// (media/agenda/shows.json). Fontes: cápsulas e notícias do site (media/news/), Wikipedia. Fotos: Wikimedia Commons
// (créditos em fotos.json) e reprodução. Ver: npm run carrossel:ver -- stone-61 laranja
import fs from "node:fs";
import { capaCheia, slide, pagina, em, texto, grande } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
const fotos = JSON.parse(fs.readFileSync(new URL("./fotos.json", import.meta.url), "utf8"));
const autoria = (a) => (fotos[a] ? [fotos[a].autor, fotos[a].licenca].filter(Boolean).join(", ") : "reprodução");
const credito = (arq) => `Foto: ${autoria(arq)}`;

// [ano, chapéu, título, texto, foto (ou dupla), fonte]
const momentos = [
  ["1966", "SEATTLE", "Filho da cidade", "Stone Carpenter Gossard nasce em 20 de julho de 1966, em Seattle. O pai era advogado, a mãe trabalhava na prefeitura. Cresceu em Capitol Hill, numa casa tranquila, longe do mito do músico rebelde.", "seattle.jpg", "Fonte: Wikipedia, Lip Service"],
  ["1983", "NORTHWEST SCHOOL", "O conduíte", "Na escola conheceu Steve Turner, futuro Mudhoney. Enquanto a turma só ouvia hardcore, foi ele quem apresentou T. Rex, Alice Cooper e The Saints aos amigos. Ele recusa o crédito: “Eu era basicamente um conduíte.”", ["nwschool.jpg", "trex.jpg"], "Fonte: Death, Taxes & Pearl Jam"],
  ["ANOS 80", "HEAVY METAL", "“Eu era péssimo”", "O metal mudou a vida dele, de Iron Maiden a Mercyful Fate. Só que tocar aquilo exigia virtuose. Quem salvou foi o punk: “Você consegue acertar duas notas? Já dá. E aí talvez outra pessoa faça o resto.”", ["melissa.jpg", "bollocks.jpg"], "Fonte: KLOS, 2024"],
  ["1984", "GREEN RIVER", "Come On Down", "Entra no Green River com Mark Arm, Steve Turner e Jeff Ament. O EP Come On Down, de 1985, é um dos primeiros discos do que viraria o grunge. A banda rachou em 1987: ele e o Jeff queriam uma gravadora grande.", ["come-on-down.jpg", "green-river.jpg"], "Fonte: Wikipedia"],
  ["1988", "MOTHER LOVE BONE", "Andrew Wood", "Com o Jeff e o vocalista Andrew Wood monta o Mother Love Bone. Assinaram com uma gravadora grande depois de menos de dez shows, uma raridade, e lançaram o EP Shine em 1989.", ["mlb.jpg", "shine.jpg"], "Fonte: Wikipedia, Rolling Stone"],
  ["1990", "MARÇO", "Apple", "Andy Wood morre de overdose semanas antes de Apple chegar às lojas. Stone tinha 24 anos. “Eu não sabia o que ia acontecer. Mas sabia que queria fazer mais demos, escrever mais músicas.”", ["apple.jpg", "andy.jpg"], "Fonte: Rolling Stone"],
  ["1990", "O SÓTÃO", "Hillie aos pés", "Chamou o Mike McCready pra ensaiar no sótão da casa dos pais, com o cachorro Hillie deitado aos pés. O Mike perguntou se era uma banda. Ouviu um “sim” e desfez a banda dele no dia seguinte.", "stone-jovem.jpg", "Fonte: Rolling Stone"],
  ["1990", "STONE GOSSARD DEMOS", "E Ballad", "Gravou as demos com o Matt Cameron em dois fins de semana, guiado por acordes desenhados em papelão na parede. A “E Ballad” viraria “Black”, e “Dollar Short”, da época do Andy, viraria “Alive”.", ["reciprocal.jpg", "demos.jpg"], "Fonte: Rolling Stone"],
  ["1991", "TEN", "Aquela voz", "A fita chegou a um surfista de San Diego. “Seu registro grave me pegou de cara. Ninguém mais vai pra esse lugar.” Stone ligou pros outros: tem que ouvir isso agora. Ensaiaram cinco dias e no sexto já fizeram show.", ["ten.jpg", "pj-1991.jpg"], "Fonte: Rolling Stone, Rock Hall"],
  ["1991", "TURNÊ COM OS CHILI PEPPERS", "Você me deve tudo", "O Flea apareceu com uma fita e o Chad Smith ouviu trinta segundos no estacionamento. Foi a primeira turnê de verdade. “A gente foi de não vender disco nenhum pra vender um monte.” O Chad: “Então você me deve tudo.”", ["turne-1991.jpg", "chad-stone.jpg"], "Fonte: In Conversation, 2013"],
  ["1992", "SINGLES", "Citizen Dick", "Aparece com o Eddie e o Jeff em Singles, de Cameron Crowe, como a banda de Cliff, o roqueiro vivido pelo Matt Dillon. O filme virou retrato da Seattle daqueles anos.", ["singles.jpg", "citizen-dick.jpg"], "Fonte: Wikipedia"],
  ["1993", "BRAD", "“Sou polígamo”", "Forma o Brad com Shawn Smith e Regan Hagar. O nome Shame já tinha dono, então a banda virou Brad e o disco virou Shame. Sobre manter duas bandas por décadas, brincou: “Eu sou polígamo.”", ["shame.jpg", "brad.jpg"], "Fonte: Wikipedia, Kyle Meredith"],
  ["1995", "MIRROR BALL", "Neil Young", "O Pearl Jam inteiro vira banda do Neil Young. Ele chegava com a música escrita no hotel na noite anterior, e a primeira tomada valia. “As maiores aulas de música que eu tive na vida foram com o Neil Young.”", ["mirror-ball.jpg", "neil-pj.jpg"], "Fonte: Safe Mode Radio"],
  ["1996", "NO CODE", "Mankind", "Escreve a letra e canta “Mankind”, a primeira do Pearl Jam com a voz dele. Boa parte de No Code foi gravada no Studio Litho, o estúdio dele em Seattle.", ["no-code.jpg", "litho.jpg"], "Fonte: Wikipedia"],
  ["2001", "BAYLEAF", "Primeiro solo", "É o primeiro do Pearl Jam a lançar disco solo, Bayleaf. Depois vieram Moonlander, em 2013, e o Painted Shield com Mason Jennings: “Eu vivo preocupado que isso esteja prestes a acabar.”", ["bayleaf.jpg", "painted-shield.jpg"], "Fonte: Wikipedia, Kyle Meredith"],
  ["2015", "EM CASA", "Baba", "O Stone tinha três filhos pequenos em casa, um deles com só seis semanas de vida. Numa rádio de Seattle, contou que a filha de um ano e meio já chamava ele de “Baba”. E disse que o carinho que recebe em casa vale tanto quanto tocar pra um estádio lotado.", "stone-2007.jpg", "Fonte: KISW, BJ Shea"],
  ["2017", "HALL DA FAMA", "Rock Hall", "Entra no Rock and Roll Hall of Fame com o Pearl Jam, em Nova York. Quem fez o discurso foi o David Letterman.", "rock-hall.jpg", "Fonte: Wikipedia"],
  ["2024", "DARK MATTER", "Scared of Fear", "O riff que abre Dark Matter é dele, e foi virado do avesso na primeira hora de estúdio. “Quando você tem sessenta anos, ainda tem muitos sonhos pra ter.” Hoje ainda roda o selo Loosegroove.", ["dark-matter.jpg", "stone-2024.jpg"], "Fonte: Kyle Meredith, cápsulas do site"],
];

// Molduras variadas: moldura, sangra, lado, embaixo, polaroid, quadrado (capa de disco).
const LAYOUT = { "seattle.jpg": "sangra", "stone-jovem.jpg": "lado", "stone-2007.jpg": "polaroid", "rock-hall.jpg": "embaixo" };
// Capas, pôsteres e cartazes aparecem inteiros, sem cortar.
const INTEIRA = new Set(["trex.jpg", "melissa.jpg", "bollocks.jpg", "come-on-down.jpg", "shine.jpg", "apple.jpg", "demos.jpg", "ten.jpg", "turne-1991.jpg", "singles.jpg", "shame.jpg", "mirror-ball.jpg", "neil-pj.jpg", "no-code.jpg", "bayleaf.jpg", "painted-shield.jpg", "dark-matter.jpg"]);
const POS = { "stone-jovem.jpg": "50% 20%", "pj-1991.jpg": "50% 20%", "green-river.jpg": "50% 20%", "andy.jpg": "50% 20%", "rock-hall.jpg": "50% 30%", "nwschool.jpg": "50% 40%", "stone-2007.jpg": "60% 30%" };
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
  capaCheia({ arq: "capa.jpg", chapeu: "20 DE JULHO", pos: "50% 18%", tam: 120, titulo: "Parabéns, Stone Gossard, <span style=\"color:var(--destaque)\">61</span>",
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
  // PROVISÓRIO: refazer na semana do aniversário com a agenda real (hoje a agenda só vai até janeiro).
  slide({ n: 20, total, chapeu: "NA SEMANA DO STONE", titulo: "Tem show!", fonte: "Foto: divulgação",
    corpo: em(275, texto("Banda tocando Pearl Jam no fim de semana do aniversário do Stone. Chama a galera!", 34))
      + em(400, `<div style="width:640px;margin-left:148px;"><div style="background:var(--claro);padding:10px;">${img("pjnoventa.jpg", 620, 420)}</div><div style="margin-top:16px;font-weight:900;font-size:32px;line-height:1.12;">PJ Noventa (@pjnoventa)</div><div style="font-weight:700;font-size:26px;color:rgba(255,255,255,.8);margin-top:4px;">São Paulo · data e casa na agenda do site</div></div>`)
      + em(1060, grande("Feliz aniversário, Stone!", 76) + texto("Happy birthday, Stone! Full story in English in the caption.", 26, "rgba(255,255,255,.8)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
