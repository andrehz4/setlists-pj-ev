// Gera design/carrossel.html: "Eddie Vedder, 62: a vida em 20 momentos" (aniversário 23/12/2026), 20 slides.
// Slides 19 e 20: shows cover de 23/12 da agenda do site (media/agenda/shows.json).
// Fotos: Wikimedia Commons com licença livre (créditos em fotos.json). Ver: npm run carrossel:ver -- eddie-62 azul
import fs from "node:fs";
import { capaCheia, slide, pagina, em, foto, texto, linha, caixa, grande } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
const fotos = JSON.parse(fs.readFileSync(new URL("./fotos.json", import.meta.url), "utf8"));
const credito = (arq) => (fotos[arq] ? `Foto: ${[fotos[arq].autor, fotos[arq].licenca].filter(Boolean).join(", ")}` : "");
const marca = (t) => `<div style="position:absolute;bottom:150px;right:-20px;${BS}font-size:420px;line-height:.8;color:transparent;-webkit-text-stroke:4px rgba(79,195,247,.22);">${t}</div>`;

// [ano, chapéu, título, texto, foto?, fonte]
const momentos = [
  ["1964", "EVANSTON, ILLINOIS", "Nasce Edward", "Edward Louis Severson III nasce em 23 de dezembro de 1964, em Evanston, colado em Chicago. Vem daí a paixão pelo Chicago Cubs, que dura a vida toda.", "2007-cubs-wrigley.jpg"],
  ["ANOS 70", "O SEGREDO", "O pai que não era", "Na infância ele era Eddie Mueller, com o sobrenome do marido da mãe, e achava que ele era o pai. Na adolescência veio a verdade: o pai biológico, que ele tinha conhecido como amigo da família, já tinha morrido. Essa história virou “Alive”.", ["crianca.jpg", "infancia-guitarra.jpg"], ""],
  ["12 ANOS", "O PRESENTE", "Primeira guitarra", "Ganhou da mãe uma guitarra de aniversário. O refúgio virou Quadrophenia, do The Who, o disco que ele diz ter ajudado a criá-lo. Mais tarde trocou o sobrenome pelo de solteira da mãe: Vedder.", "guitarra-teen.jpg"],
  ["ANOS 80", "SAN DIEGO", "Surfe e Bad Radio", "Em San Diego, entre o mar e empregos de noite, cantou na banda Bad Radio. Foi lá que conheceu Jack Irons, baterista que tinha passado pelo Red Hot Chili Peppers.", "jovem.jpg"],
  ["1990", "TRÊS MÚSICAS", "A fita", "Jack Irons passou pra ele uma fita instrumental de uns músicos de Seattle. Eddie ouviu, foi surfar e, na volta, gravou a voz por cima. As letras viraram “Alive”, “Once” e “Footsteps”.", ["fita.jpg", "jack-irons.jpg"], ""],
  ["1990", "SEATTLE", "Mookie Blaylock", "Dias depois estava em Seattle, ensaiando com a banda que primeiro se chamou Mookie Blaylock. Na mesma época dividiu “Hunger Strike” com o Chris Cornell, no Temple of the Dog.", "cornell-2011.jpg"],
  ["1991", "27 DE AGOSTO", "Ten", "Sai o primeiro disco do Pearl Jam. “Alive”, “Even Flow”, “Black”, “Jeremy”. Só nos Estados Unidos, passou de 13 milhões de cópias. Em 1993, “Jeremy” virou o vídeo do ano da MTV.", "jeremy.jpg"],
  ["1994", "CONTRA A CORRENTE", "Ticketmaster", "O Pearl Jam enfrentou a Ticketmaster pelas taxas cobradas dos fãs e levou a briga até o Congresso americano. Preferiu tocar menos a deixar o ingresso caro.", "1994-banda-casa-branca.jpg"],
  ["1996", "PRIMEIRA VEZ NO BRASIL", "Disfarçado", "Em março, o Eddie veio ao Brasil escondido, acompanhando a última turnê dos Ramones a convite do amigo Johnny Ramone. Fugia dos fãs e filmava tudo. Depois de um show no Olympia, em São Paulo, voltou pro hotel de carona num Fiat Uno velho.", ["ramones-camera.jpg", "ramones-johnny.jpg"], "Fontes: Igor Miranda, TMDQA"],
  ["2000", "ROSKILDE", "A noite mais triste", "Nove fãs morreram esmagados na frente do palco durante o show no festival de Roskilde, na Dinamarca. A tragédia mudou para sempre o jeito como a banda pensa a segurança de quem está no show.", "roskilde.jpg"],
  ["2005", "BRASIL", "Enfim, o Pearl Jam", "Primeira turnê do Pearl Jam no Brasil, com shows em Porto Alegre, Curitiba, Rio e São Paulo. Começava uma relação de amor com o público brasileiro.", "bandeira-2005.jpg"],
  ["2007", "SEAN PENN", "Into the Wild", "Eddie compôs a trilha do filme Na Natureza Selvagem. “Guaranteed” ganhou o Globo de Ouro de melhor canção original.", "2008-solo-chicago.jpg"],
  ["2010", "FAMÍLIA", "Jill e as filhas", "Casou com a Jill McCormick, mãe das filhas Olivia e Harper. O casal ajudou a fundar a EB Research Partnership, que financia pesquisa de uma doença rara de pele, a epidermólise bolhosa.", "casamento.jpg"],
  ["2010", "O AMIGO", "Glen Hansard", "Em 2010, um fã morreu num show do irlandês Glen Hansard. O Eddie, que viveu Roskilde, ligou pra ele cinco dias seguidos. Viraram irmãos de estrada. Quando o Glen morreu, em julho de 2026, o Eddie cantou “Song of Good Hope” no funeral, em Dublin.", "glen.jpg", "Fontes: reportagens da época"],
  ["2011", "UKULELE SONGS", "Um ukulele e a voz", "Lançou o disco solo Ukulele Songs. No mesmo ano, o Cameron Crowe estreou Pearl Jam Twenty, o filme dos 20 anos da banda.", "ukulele.jpg"],
  ["2016", "CHICAGO CUBS", "Enfim, campeões", "Em 2008 ele compôs “All the Way” pros Cubs. Em 2016 viu o time do coração quebrar um jejum de 108 anos e ganhar a World Series.", "cubs.jpg"],
  ["2017", "HALL DA FAMA", "Alegria e luto", "Em abril, o Pearl Jam entrou no Rock and Roll Hall of Fame. Em maio, morreu o amigo Chris Cornell, uma das perdas mais duras da vida do Eddie.", "estatua-v.jpg"],
  ["2026", "SÃO PAULO", "Ibirapuera", "Depois de Earthlings (2022) e de Dark Matter com o Pearl Jam (2024), voltou ao Brasil em novembro pro Best of Blues and Rock, no Ibirapuera. Foi o primeiro show solo dele ao ar livre aqui.", "2024-msg.jpg"],
];


// Molduras variadas (20 slides cansam com uma só): moldura, sangra, lado, embaixo, polaroid.
const LAYOUT = { "2007-cubs-wrigley.jpg": "lado", "crianca.jpg": "polaroid", "jovem.jpg": "sangra", "cornell-2011.jpg": "lado",
  "jeremy.jpg": "embaixo", "1994-banda-casa-branca.jpg": "moldura", "roskilde.jpg": "embaixo", "bandeira-2005.jpg": "lado",
  "2008-solo-chicago.jpg": "sangra", "casamento.jpg": "polaroid", "glen.jpg": "moldura", "ukulele.jpg": "moldura", "infancia-guitarra.jpg": "polaroid", "guitarra-teen.jpg": "lado",
  "cubs.jpg": "embaixo", "estatua-v.jpg": "lado", "2024-msg.jpg": "sangra" };
const img = (arq, w, h, pos = "50% 50%") => `<img src="uploads/${arq}" alt="" style="display:block;width:${w}px;height:${h}px;object-fit:cover;object-position:${pos};">`;
const quadro = (arq, w, h, rot) => `<div style="background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:${w}px;">${img(arq, w, h)}</div>`;
const polaroid = (arq, w, h, rot) => `<div style="position:relative;background:#f4f1ea;padding:16px 16px 70px;transform:rotate(${rot}deg);box-shadow:0 22px 50px rgba(0,0,0,.65);width:${w}px;">${img(arq, w, h)}<div style="position:absolute;top:-22px;left:50%;width:170px;height:44px;margin-left:-85px;background:rgba(79,195,247,.55);transform:rotate(${-rot * 1.5}deg);"></div></div>`;
const anoTxt = (ano, txt, tam = 36, anoTam = 76) => `<div style="${BS}font-size:${anoTam}px;color:var(--destaque);">${ano}</div>` + texto(txt, tam);
function corpoFoto(arq, ano, txt, i) {
  const l = LAYOUT[arq] || "moldura";
  const giro = i % 2 ? 1.6 : -1.6;
  if (l === "sangra") return `<div style="position:absolute;top:290px;left:0;width:1080px;height:560px;">${img(arq, 1080, 560)}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,var(--fundo) 0%,transparent 14%,transparent 80%,var(--fundo) 100%);"></div></div>` + em(860, anoTxt(ano, txt));
  if (l === "lado") return em(300, quadro(arq, 430, 620, giro * 1.6), "right:56px;") + em(320, anoTxt(ano, txt, 36, 90), "left:72px;width:470px;");
  if (l === "embaixo") return em(300, anoTxt(ano, txt, 40, 90)) + em(740, quadro(arq, 912, 420, giro), "left:72px;");
  if (l === "polaroid") return em(330, polaroid(arq, 820, 440, giro * 2.2), "left:110px;") + em(900, anoTxt(ano, txt));
  return em(300, quadro(arq, 912, 470, giro)) + em(840, anoTxt(ano, txt));
}

const fonteGeral = "Fontes: Wikipedia, setlist.fm";
const slides = [
  capaCheia({ arq: "capa.jpg", chapeu: "23 DE DEZEMBRO", pos: "50% 0%", tam: 130, titulo: "Parabéns, Eddie Vedder, <span style=\"color:var(--destaque)\">62</span>",
    apoio: "A vida dele em 20 momentos. Arrasta e comemora com a gente.", credito: credito("capa.jpg") }),
  ...momentos.map(([ano, chapeu, titulo, txt, arq, fonteM], i) => {
    const n = i + 2;
    const dupla = Array.isArray(arq);
    const fonte = dupla ? `${fonteM ? fonteM + " · " : ""}Fotos: ${[...new Set(arq.map((a) => [fotos[a].autor, fotos[a].licenca].filter(Boolean).join(", ")))].join("; ")}` : arq ? credito(arq) : fonteM || fonteGeral;
    if (dupla) {
      const corpo = em(300, foto(arq[0], 420, 312, -2), "left:60px;") + em(330, foto(arq[1], 420, 312, 2), "left:560px;")
        + em(780, `<div style="${BS}font-size:76px;color:var(--destaque);">${ano}</div>` + texto(txt, 36));
      return slide({ n, total, chapeu, titulo, corpo, fonte });
    }
    const corpo = arq
      ? corpoFoto(arq, ano, txt, i)
      : marca(ano.split(" ")[0]) + em(330, `<div style="${BS}font-size:110px;color:var(--destaque);line-height:1;">${ano}</div>` + linha + texto(txt, 46));
    return slide({ n, total, chapeu, titulo, corpo, fonte });
  }),
  slide({ n: 20, total, chapeu: "BORA SAIR DE CASA", titulo: "Hoje tem show!", fonte: "Fotos: divulgação",
    corpo: em(275, texto("4 bandas tocam Pearl Jam pelo Eddie. Chama a galera!", 34))
      + em(365, `<div style="display:grid;grid-template-columns:450px 450px;gap:22px 36px;">${[`<div style="width:450px;"><div style="background:var(--claro);padding:8px;">${img("lostdogs.jpg", 434, 200)}</div><div style="margin-top:12px;font-weight:900;font-size:27px;line-height:1.12;">Lost Dogs (@pearljamsp)</div><div style="font-weight:700;font-size:22px;color:rgba(255,255,255,.8);margin-top:3px;">São Paulo · Rock &amp; Ribs, 19h · show do aniversário</div></div>`,`<div style="width:450px;"><div style="background:var(--claro);padding:8px;">${img("blaymorphed.jpg", 434, 200)}</div><div style="margin-top:12px;font-weight:900;font-size:27px;line-height:1.12;">Blaymorphed (@blaymorphed)</div><div style="font-weight:700;font-size:22px;color:rgba(255,255,255,.8);margin-top:3px;">Guarulhos · The Lord Black Pub</div></div>`,`<div style="width:450px;"><div style="background:var(--claro);padding:8px;">${img("ribeirao.jpg", 434, 200)}</div><div style="margin-top:12px;font-weight:900;font-size:27px;line-height:1.12;">PJ Cover Ribeirão (@pearljamcoverribeirao)</div><div style="font-weight:700;font-size:22px;color:rgba(255,255,255,.8);margin-top:3px;">Bauru · Armazen Bar</div></div>`,`<div style="width:450px;"><div style="background:var(--claro);padding:8px;">${img("daniel.jpg", 434, 200, "50% 35%")}</div><div style="margin-top:12px;font-weight:900;font-size:27px;line-height:1.12;">Daniel Lima (@daniellimalab)</div><div style="font-weight:700;font-size:22px;color:rgba(255,255,255,.8);margin-top:3px;">Belo Horizonte · Whisper · Into the Wild</div></div>`].join("")}</div>`)
      + em(1095, grande("Feliz aniversário, Eddie!", 76) + texto("Happy birthday, Eddie! Full story in English in the caption.", 26, "rgba(255,255,255,.8)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
