// Gera design/carrossel.html: "Matt Cameron, 65: a vida em 20 momentos" (aniversário 28/11/2027), 20 slides.
// Molde: reels-especiais/stone-61. Slide 20 PROVISÓRIO: refazer na semana do aniversário com a agenda real
// (media/agenda/shows.json). Fontes: cápsulas e notícias do site (media/news/), Wikipedia. Fotos: Wikimedia Commons
// (créditos em fotos.json) e reprodução. Saída do Pearl Jam: 07/07/2025. Ver: npm run carrossel:ver -- matt-65 vermelho
import fs from "node:fs";
import { capaCheia, slide, pagina, em, texto, grande } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
const fotos = JSON.parse(fs.readFileSync(new URL("./fotos.json", import.meta.url), "utf8"));
const autoria = (a) => (fotos[a] ? [fotos[a].autor, fotos[a].licenca].filter(Boolean).join(", ") : "reprodução");
const credito = (arq) => `Foto: ${autoria(arq)}`;

// [ano, chapéu, título, texto, foto (ou dupla), fonte]
const momentos = [
  ["1962", "SAN DIEGO", "Ma Foo", "Matthew David Cameron nasce em 28 de novembro de 1962, em San Diego. O irmão mais velho não conseguia falar Matthew e chamava ele de “Ma Foo”. O apelido pegou tanto que, em 1978, foi como Foo Cameron que ele cantou “Puberty Love” no filme trash Ataque dos Tomates Assassinos.", "tomatoes.jpg", "Fonte: Wikipedia"],
  ["ANOS 70", "KISS IMITATION", "Fogo na lata", "Aos 13 anos montou com os amigos do bairro uma banda cover do Kiss. Palco de compensado, pirotecnia feita com lata de café e bocal de lâmpada, fantasia costurada pela mãe. Deu tão certo que chegou carta dos advogados do Kiss mandando parar.", "kiss-alive.jpg", "Fonte: cápsulas do site, Wikipedia"],
  ["1983", "SEATTLE", "Um foguete", "Um amigo chamou pra tocar em Seattle e ele foi, sem plano nenhum: dormia no sofá dos pais do amigo e trabalhava numa copiadora Kinko’s. “Foi praticamente um lançamento de foguete pra mim.” Logo de cara conheceu Kim Thayil e Chris Cornell.", "seattle.jpg", "Fonte: cápsulas do site"],
  ["1985", "DEEP SIX", "Marco zero", "Na bateria do Skin Yard, entrou no Deep Six, coletânea com Soundgarden, Melvins e Green River. Saíram só duas mil cópias, mas hoje é o marco zero do grunge em disco. Na festa de lançamento, viu os Melvins tocando devagar e ficou pasmo.", ["deep-six.jpg", "skin-yard.jpg"], "Fonte: cápsulas do site, Wikipedia"],
  ["1986", "SOUNDGARDEN", "O melhor da cidade", "Em setembro entra no Soundgarden. O Chris Cornell explicou a escolha assim: “Quando conheci o Matt, ele já era o melhor baterista da cidade.” Era ele quem decifrava os compassos esquisitos que a banda inventava.", ["screaming-life.jpg", "soundgarden-80.jpg"], "Fonte: Wikipedia"],
  ["1990", "AS DEMOS DO STONE", "A fita de San Diego", "Gravou a bateria das demos instrumentais do Stone Gossard, num estúdio de Seattle. Foi essa fita que chegou às mãos de um surfista de San Diego chamado Eddie Vedder. Ou seja: antes de existir Pearl Jam, já tinha Matt Cameron no Pearl Jam.", "demos.jpg", "Fonte: Wikipedia, Rolling Stone"],
  ["1991", "TEMPLE OF THE DOG", "Pro Andy", "Toca no disco que o Chris fez em homenagem ao Andrew Wood, com Stone, Jeff, Mike e um cantor novo na cidade, o Eddie. É a primeira vez que a turma inteira do futuro Pearl Jam aparece junto num disco.", ["temple.jpg", "temple-palco.jpg"], "Fonte: Wikipedia"],
  ["1991", "OK HOTEL", "Troca a corda", "Na noite em que o Nirvana tocou “Smells Like Teen Spirit” pela primeira vez, ele assistia da lateral do palco. O Kurt arrebentou uma corda e entregou a guitarra pra ele. As cordas ficavam numa lancheira do Scooby-Doo. “Foi uma honra.”", ["ok-poster.jpg", "ok-hotel.jpg"], "Fonte: site"],
  ["1994", "SUPERUNKNOWN", "Número 1", "Superunknown estreia em primeiro lugar nos Estados Unidos e “Black Hole Sun” e “Spoonman” levam dois Grammys. A bateria daquele disco virou aula: compasso torto que soa como se fosse reto.", ["superunknown.jpg", "soundgarden-94.jpg"], "Fonte: Wikipedia"],
  ["1998", "O TELEFONEMA", "Nenhum plano", "Com o Soundgarden acabado, ligou pro escritório do Pearl Jam querendo falar com o Stone sobre o disco do Wellwater Conspiracy. Quem atendeu foi o Eddie: “O que você vai fazer neste verão?” Ele: “Nada. Nenhum plano.”", ["wellwater.jpg", "yield.jpg"], "Fonte: cápsulas do site"],
  ["1998", "TURNÊ DO YIELD", "Sessenta músicas", "Era pra cobrir o Jack Irons e virou convite pra ficar. Teve um mês pra aprender umas sessenta músicas gravadas por quatro bateristas. Ainda naquele ano gravou “Last Kiss”, que virou o single mais alto da história da banda, segundo lugar nos EUA.", ["last-kiss.jpg", "two-legs.jpg"], "Fonte: cápsulas do site, Wikipedia"],
  ["2000", "BINAURAL", "Um banquinho", "Estreia em disco do Pearl Jam já com música dele, “Evacuation”. Depois viriam “The Fixer” e outras. No encarte do Lost Dogs, o Eddie: “O Matt escreve músicas e a gente corre atrás de um banquinho pra alcançar o nível dele.”", ["binaural.jpg", "lost-dogs.jpg"], "Fonte: Wikipedia, Lost Dogs"],
  ["2005", "BRASIL", "Pacaembu", "Na primeira turnê do Pearl Jam no Brasil, quem segurava as baquetas era ele. No Pacaembu, em 2 de dezembro, foram 27 músicas pra um estádio que esperou quinze anos por aquela noite.", ["sp-2005.jpg", "sp-setlist.jpg"], ""],
  ["2010", "SOUNDGARDEN VOLTA", "Duas bandas", "O Soundgarden volta e ele passa a tocar nas duas bandas ao mesmo tempo. “Deus abençoe a minha mulher por ter segurado aquele peso. Eu fiquei fora uns sete anos.” Mas avisa: não se arrepende de nada.", ["king-animal.jpg", "sg-2013.jpg"], ""],
  ["2017", "ABRIL E MAIO", "Chris", "Em abril entra no Hall da Fama do Rock com o Pearl Jam. Um mês depois, em 18 de maio, o Chris Cornell morre em Detroit, horas depois de um show do Soundgarden com o Matt na bateria. Foi o último show da banda.", "chris.jpg", "Fonte: Wikipedia"],
  ["2024", "DARK MATTER", "O aquecimento", "A faixa-título nasceu dele esquentando na bateria antes de gravar. O Stone conta: “A gente se olhou e pensou: isso é o que ele faz todo dia. Como é que isso não é uma música?” Gravaram, fizeram um loop, e no dia seguinte tinha música.", ["dark-matter.jpg", "praga-2018.jpg"], "Fonte: site"],
  ["2025", "7 DE JULHO", "Últimos passos", "Depois de 27 anos, anuncia a saída: “Dei meus últimos passos descendo da bateria do poderoso Pearl Jam.” Sem briga, avisou com antecedência. A banda respondeu chamando ele de um dos seus primeiros heróis e “amigo pra sempre”.", "matt-pj.jpg", "Fonte: Billboard"],
  ["2026", "AINDA NA ATIVA", "Duas vezes no Hall", "Entrou de novo no Hall da Fama, agora com o Soundgarden, e está terminando o último disco da banda com a voz do Chris. Quer shows de 70 minutos “que derretam o seu rosto”. E deixou claro: “Ainda sou um músico ativo.”", "matt-2016.jpg", "Fonte: Billboard"],
];

// Molduras variadas: moldura, sangra, lado, embaixo, polaroid, quadrado (capa de disco).
const LAYOUT = { "tomatoes.jpg": "lado", "kiss-alive.jpg": "quadrado", "seattle.jpg": "sangra", "demos.jpg": "quadrado", "chris.jpg": "polaroid", "matt-pj.jpg": "embaixo", "matt-2016.jpg": "lado" };
// Capas, pôsteres e cartazes aparecem inteiros, sem cortar.
const INTEIRA = new Set(["tomatoes.jpg", "kiss-alive.jpg", "deep-six.jpg", "screaming-life.jpg", "demos.jpg", "temple.jpg", "ok-poster.jpg", "superunknown.jpg", "wellwater.jpg", "yield.jpg", "last-kiss.jpg", "two-legs.jpg", "binaural.jpg", "lost-dogs.jpg", "sp-setlist.jpg", "king-animal.jpg", "dark-matter.jpg"]);
const POS = { "chris.jpg": "50% 25%", "matt-pj.jpg": "50% 45%", "matt-2016.jpg": "50% 30%", "skin-yard.jpg": "50% 30%", "soundgarden-80.jpg": "50% 30%", "soundgarden-94.jpg": "50% 30%", "temple-palco.jpg": "50% 30%", "sg-2013.jpg": "50% 40%", "sp-2005.jpg": "50% 40%" };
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
  capaCheia({ arq: "capa.jpg", chapeu: "28 DE NOVEMBRO", pos: "50% 40%", tam: 120, titulo: "Parabéns, Matt Cameron, <span style=\"color:var(--destaque)\">65</span>",
    apoio: "27 anos na bateria do Pearl Jam. A vida dele em 20 momentos, arrasta.", credito: credito("capa.jpg") }),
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
  slide({ n: 20, total, chapeu: "NA SEMANA DO MATT", titulo: "Tem show!", fonte: "Foto: divulgação",
    corpo: em(275, texto("Banda tocando Pearl Jam no fim de semana do aniversário do Matt. Chama a galera!", 34))
      + em(400, `<div style="width:640px;margin-left:148px;"><div style="background:var(--claro);padding:10px;">${img("thehomerpj.jpg", 620, 420)}</div><div style="margin-top:16px;font-weight:900;font-size:32px;line-height:1.12;">The Homer (@thehomerpj)</div><div style="font-weight:700;font-size:26px;color:rgba(255,255,255,.8);margin-top:4px;">Data, cidade e casa na agenda do site</div></div>`)
      + em(1060, grande("Feliz aniversário, Matt!", 76) + texto("Happy birthday, Matt! Full story in English in the caption.", 26, "rgba(255,255,255,.8)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
