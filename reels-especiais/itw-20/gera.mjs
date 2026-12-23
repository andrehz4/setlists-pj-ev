// Gera design/carrossel.html: "Into the Wild faz 20 anos: o disco em 20 momentos" (lançamento 18/09/2007, post 18/09/2027).
// Molde: reels-especiais/josh-48. Fontes: Wikipedia (disco, filme, Guaranteed), Time (13/09/2007), Entertainment Weekly via
// The Playlist (2007), NPR e Playbill (Globo de Ouro 2008), LPM e Toronto Mike (Hard Sun), Alaska National Guard (2020),
// setlists do site (dados/shows.js) e notícias do site (Ibirapuera 2026). Letra de música fora de propósito (direito autoral).
// Ver: npm run carrossel:ver -- itw-20 ambar
import fs from "node:fs";
import { capaCheia, slide, pagina, em, texto, grande } from "../../scripts/publish/carrossel/pecas.mjs";

const total = 20;
const BS = "font-family:'Big Shoulders Display',sans-serif;font-weight:900;";
// CAPA: pos = object-position (1º número anda pros lados, o 2º sobe ou desce a foto dentro do quadro).
const CAPA = { arq: "capa.jpg", pos: "50% 40%" };
const fotos = JSON.parse(fs.readFileSync(new URL("./fotos.json", import.meta.url), "utf8"));
const autoria = (a) => (fotos[a] ? [fotos[a].autor, fotos[a].licenca].filter(Boolean).join(", ") : "reprodução");
const credito = (arq) => `Foto: ${autoria(arq)}`;

// [ano, chapéu, título, texto, foto (ou dupla), fonte]
const momentos = [
  ["1992", "STAMPEDE TRAIL, ALASCA", "O ônibus 142", "Em abril de 1992, Chris McCandless, 24 anos, entrou sozinho no mato do Alasca. Tinha se formado em 1990, doado as economias e passado dois anos na estrada com outro nome: Alexander Supertramp. Fez de casa um ônibus abandonado, o 142. Morreu de fome ali, umas 16 semanas depois.", "mcc.jpg", "Fonte: Wikipedia, Time"],
  ["1993-96", "JON KRAKAUER", "Vira livro", "O jornalista Jon Krakauer contou a história numa reportagem da revista Outside, em 1993, e depois no livro Into the Wild, de 1996 (aqui, Na Natureza Selvagem). O Sean Penn leu, ficou obcecado e passou anos esperando a família do Chris topar o filme.", "livro.jpg", "Fonte: Wikipedia"],
  ["1995", "DEAD MAN WALKING", "Parceria antiga", "O Eddie e o Penn já eram amigos fazia tempo. Em 1995, o Eddie entrou na trilha de Os Últimos Passos de um Homem, filme com o Penn, cantando com o paquistanês Nusrat Fateh Ali Khan. Em 2001, gravou You've Got to Hide Your Love Away, dos Beatles, pra Uma Lição de Amor, outro filme dele.", "dmw.jpg", "Fonte: Wikipedia, The Playlist"],
  ["2007", "O CONVITE", "Faz o que quiser", "Com o filme quase pronto, o Penn mostrou um corte bruto ao Eddie. O pedido foi aberto: “Faz o que você quiser. Talvez seja música, talvez seja uma canção.” O Eddie brincou depois que o amigo era meio Kramer, de Seinfeld: aparecia em casa sem avisar, como se morasse na rua de baixo.", "penn.jpg", "Fonte: Entertainment Weekly via The Playlist"],
  ["2007", "STUDIO X, SEATTLE", "Em três dias", "Gravou no Studio X, em Seattle, com o produtor Adam Kasper, o mesmo do Riot Act. Em três dias entregou ao Penn um leque de músicas e esboços, cores pra ele pintar o filme. “Entrei num espaço meio estranho por uma ou duas semanas e, quando acordei, estava pronto.”", "studiox.jpg", "Fonte: Wikipedia, Time"],
  ["2007", "BANDA DE UM HOMEM SÓ", "Quase tudo sozinho", "Voz, violão, guitarra, baixo, bandolim, banjo, piano, órgão, bateria e percussão: na ficha técnica, quase tudo tem o nome do Eddie. “Eu só sentava na cadeira e me passavam um baixo sem trastes.” O bandolim é o de Rise; o banjo, o de No Ceiling. São 11 faixas em 33 minutos.", "bandolim.jpg", "Fonte: Wikipedia, Time"],
  ["FAIXA 1", "SETTING FORTH", "Pé na estrada", "O disco abre com Setting Forth, um minuto e meio de partida, do jeito que o Chris saiu de casa. Ela virou presente pro Brasil: o Pearl Jam tocou no Morumbi e em Curitiba em 2011 e no Maracanã em 2015, e o Eddie levou pros shows solo de 2014 em São Paulo e no Rio.", "onibus-filme.jpg", "Fonte: setlists do site"],
  ["FAIXA 7", "HARD SUN", "Lá de 1989", "Hard Sun é do canadense Gordon Peterson, o Indio, e saiu em 1989 no disco Big Harvest, com a Joni Mitchell no coro. Na versão do Eddie, quem divide a voz é a Corin Tucker, do Sleater-Kinney. Virou single com clipe, e o Big Harvest, que tinha vendido pouco, ganhou relançamento em 2009.", ["bigharvest.jpg", "clipe-hardsun.jpg"], "Fonte: Wikipedia, LPM, Toronto Mike"],
  ["FAIXA 8", "SOCIETY", "A do Jerry Hannan", "Society também não é do Eddie: é do americano Jerry Hannan, que toca violão e canta junto na faixa. É o recado do Chris pra sociedade do consumo, sem raiva, quase um pedido de desculpas por discordar. No Brasil apareceu em quase todo show solo do Eddie, em 2014 e em 2018.", "hannan.jpg", "Fonte: Wikipedia, setlists do site"],
  ["FAIXA 11", "GUARANTEED", "A voz do Chris", "Guaranteed fecha o disco. O Penn contou que ouviu e teve certeza: aquela era a voz musical do personagem do Emile Hirsch. O Eddie disse que alguns versos foram pensados pra Carine, a irmã do Chris. O clipe, dirigido por Marc Rocco, estreou na VH1 em janeiro de 2008.", "emile.jpg", "Fonte: Wikipedia"],
  ["18/09/2007", "J RECORDS", "Nas lojas", "Em 18 de setembro de 2007 saiu o disco, pela J Records: o primeiro álbum solo do Eddie, 16 anos depois do Ten. Ganhou duas artes, a silhueta pulando e o Emile no teto do ônibus. O vinil saiu pela Vinyl Films, o selo do Cameron Crowe, aquele do filme Singles.", ["capa.jpg", "capa-onibus.jpg"], "Fonte: Wikipedia"],
  ["21/09/2007", "NA NATUREZA SELVAGEM", "O filme", "Três dias depois estreou o filme do Penn: Emile Hirsch como Chris, com Kristen Stewart, Vince Vaughn, Catherine Keener, William Hurt e Hal Holbrook, que concorreu ao Oscar de ator coadjuvante. Quase duas horas e meia em que a música do Eddie faz as vezes de narrador.", ["poster.jpg", "filmagem.jpg"], "Fonte: Wikipedia"],
  ["2007", "BILLBOARD 200", "Estreia em 11º", "Estreou em 11º lugar na Billboard 200, com 39 mil cópias na primeira semana, e chegou ao 2º lugar na parada de trilhas sonoras. Fez ouro no Reino Unido, na Alemanha e no Canadá, e platina na Itália e na Dinamarca. Nada mal pra um disco de violão de 33 minutos.", "lp.jpg", "Fonte: Wikipedia"],
  ["13/01/2008", "GLOBO DE OURO", "Prêmio sem festa", "Guaranteed ganhou o Globo de Ouro de melhor canção original. Só que não teve tapete vermelho: a greve dos roteiristas cancelou a cerimônia, e os vencedores foram lidos numa entrevista coletiva no Beverly Hilton. O Eddie também concorreu na trilha, com Michael Brook e Kaki King.", "globo.jpg", "Fonte: Wikipedia, NPR, Playbill"],
  ["2008-09", "GRAMMY", "Duas indicações", "Em fevereiro de 2008, Guaranteed concorreu ao Grammy de canção pra cinema e TV. No ano seguinte foi a vez de Rise, a do bandolim, em melhor performance vocal de rock solo. Não levou nenhum dos dois, mas o recado estava dado: o Eddie tinha voz própria fora do Pearl Jam.", "pj2008.jpg", "Fonte: Wikipedia"],
  ["2008", "PRIMEIRA TURNÊ SOLO", "Sozinho no palco", "Em agosto de 2008 veio a primeira turnê solo, em teatros, com as músicas do disco no centro. Os shows de 16 e 17 de agosto no Warner Theatre, em Washington, viraram o filme Water on the Road, lançado em 2011 e dirigido pelo Brendan Canty, baterista do Fugazi.", ["chicago2008.jpg", "wotr.jpg"], "Fonte: Wikipedia, Consequence"],
  ["2014", "CITIBANK HALL, SP E RIO", "Com Kelly Slater", "Na turnê solo de maio de 2014, os cinco shows no Brasil abriram com Tuolumne, a vinheta de um minuto do disco, e fecharam com Hard Sun. No último, em 12 de maio, no Rio, o surfista Kelly Slater, 11 vezes campeão mundial, subiu ao palco pra cantar Hard Sun junto.", "slater2.jpg", "Fonte: setlists do site, ge.globo"],
  ["2020", "STAMPEDE TRAIL", "Adeus, ônibus", "Em 18 de junho de 2020, um helicóptero Chinook da Guarda Nacional do Alasca tirou o ônibus 142 de lá. Muita gente tinha se ferido, e algumas pessoas morreram, tentando chegar até ele. A peregrinação perigosa acabou; a história do Chris, não.", ["resgate.jpg", "resgate2.jpg"], "Fonte: Alaska National Guard, CNN"],
];

// Molduras variadas: moldura, sangra, lado, embaixo, polaroid, quadrado (capa de disco).
const LAYOUT = { "mcc.jpg": "polaroid", "livro.jpg": "lado", "dmw.jpg": "moldura", "penn.jpg": "moldura", "studiox.jpg": "embaixo",
  "bandolim.jpg": "moldura", "onibus-filme.jpg": "sangra", "hannan.jpg": "moldura", "emile.jpg": "embaixo", "lp.jpg": "quadrado",
  "globo.jpg": "moldura", "pj2008.jpg": "lado", "resgate.jpg": "sangra", "slater2.jpg": "faixa" };
// Capas, pôsteres e livros aparecem inteiros, sem cortar.
const INTEIRA = new Set(["capa.jpg", "livro.jpg", "dmw.jpg", "bigharvest.jpg", "capa-onibus.jpg", "poster.jpg", "wotr.jpg"]);
const POS = { "penn.jpg": "50% 25%", "bandolim.jpg": "50% 30%", "hannan.jpg": "50% 35%", "emile.jpg": "50% 40%", "globo.jpg": "50% 30%", "pj2008.jpg": "50% 25%", "onibus-filme.jpg": "50% 45%", "resgate.jpg": "35% 50%", "resgate2.jpg": "50% 60%", "chicago2008.jpg": "50% 30%", "slater1.jpg": "50% 40%", "slater2.jpg": "60% 50%", "ibirapuera.jpg": "50% 20%" };
const img = (arq, w, h, pos = POS[arq] || "50% 30%") => `<img src="uploads/${arq}" alt="" style="display:block;width:${w}px;height:${h}px;object-fit:${INTEIRA.has(arq) ? "contain;background:#111" : "cover"};object-position:${pos};">`;
const quadro = (arq, w, h, rot) => `<div style="background:var(--claro);padding:12px;transform:rotate(${rot}deg);box-shadow:0 18px 44px rgba(0,0,0,.6);width:${w}px;">${img(arq, w, h)}</div>`;
const tom = (pct) => `color-mix(in srgb, var(--destaque) ${pct}%, transparent)`;
const polaroid = (arq, w, h, rot) => `<div style="position:relative;background:#f4f1ea;padding:16px 16px 70px;transform:rotate(${rot}deg);box-shadow:0 22px 50px rgba(0,0,0,.65);width:${w}px;">${img(arq, w, h)}<div style="position:absolute;top:-22px;left:50%;width:170px;height:44px;margin-left:-85px;background:${tom(55)};transform:rotate(${-rot * 1.5}deg);"></div></div>`;
const anoTxt = (ano, txt, tam = 32, anoTam = 76) => `<div style="${BS}font-size:${anoTam}px;color:var(--destaque);">${ano}</div>` + texto(txt, tam);
function corpoFoto(arq, ano, txt, i) {
  const l = LAYOUT[arq] || "moldura";
  const giro = i % 2 ? 1.6 : -1.6;
  if (l === "sangra") return `<div style="position:absolute;top:290px;left:0;width:1080px;height:540px;">${img(arq, 1080, 540)}<div style="position:absolute;inset:0;background:linear-gradient(to bottom,var(--fundo) 0%,transparent 14%,transparent 80%,var(--fundo) 100%);"></div></div>` + em(830, anoTxt(ano, txt));
  if (l === "lado") return em(300, quadro(arq, 430, 620, giro * 1.6), "right:56px;") + em(310, anoTxt(ano, txt, 30, 70), "left:72px;width:470px;");
  if (l === "embaixo") return em(290, anoTxt(ano, txt, 30, 76)) + em(800, quadro(arq, 912, 380, giro), "left:72px;");
  if (l === "polaroid") return em(320, polaroid(arq, 820, 420, giro * 2.2), "left:110px;") + em(880, anoTxt(ano, txt, 30));
  // faixa: foto larga e pequena (still de vídeo), mantém a proporção pra não ampliar demais.
  if (l === "faixa") return em(330, quadro(arq, 912, 338, giro)) + em(760, anoTxt(ano, txt));
  if (l === "quadrado") return em(300, quadro(arq, 520, 520, giro), "left:72px;") + em(890, anoTxt(ano, txt, 30));
  return em(300, quadro(arq, 912, 450, giro)) + em(820, anoTxt(ano, txt, 30));
}

const slides = [
  capaCheia({ arq: CAPA.arq, chapeu: "18 DE SETEMBRO", pos: CAPA.pos, tam: 118, titulo: "Into the Wild faz <span style=\"color:var(--destaque)\">20</span>",
    apoio: "O primeiro disco solo do Eddie em 20 momentos, do ônibus no Alasca ao Ibirapuera. Arrasta.", credito: "Arte do disco: reprodução" }),
  ...momentos.map(([ano, chapeu, titulo, txt, arq, fonteM = ""], i) => {
    const n = i + 2;
    if (Array.isArray(arq)) {
      const fonte = `${fonteM ? fonteM + " · " : ""}Fotos: ${[...new Set(arq.map(autoria))].join("; ")}`;
      const corpo = em(300, quadro(arq[0], 420, 410, -2), "left:60px;") + em(320, quadro(arq[1], 420, 410, 2), "left:560px;")
        + em(790, `<div style="${BS}font-size:${ano.length > 7 ? 64 : 76}px;color:var(--destaque);">${ano}</div>` + texto(txt, 30));
      return slide({ n, total, chapeu, titulo, corpo, fonte });
    }
    const fonte = [fonteM, credito(arq)].filter(Boolean).join(" · ");
    return slide({ n, total, chapeu, titulo, corpo: corpoFoto(arq, ano, txt, i), fonte });
  }),
  slide({ n: 20, total, chapeu: "AUDITÓRIO IBIRAPUERA, 2026", titulo: "20 anos depois", fonte: `Fonte: setlists do site · ${credito("ibirapuera.jpg")}`,
    corpo: em(290, quadro("ibirapuera.jpg", 430, 620, 2.4), "right:56px;")
      + em(310, texto("Em novembro de 2026, no Auditório Ibirapuera, Hard Sun tocou nas duas noites do Eddie, e na sexta teve Society também. Vinte anos depois, o disco segue fechando show.", 32), "left:72px;width:470px;")
      + em(1000, grande("Qual faixa é a sua?", 76) + texto("Into the Wild turns 20. Full story in English in the caption.", 26, "rgba(255,255,255,.8)")) }),
];
fs.writeFileSync(new URL("./design/carrossel.html", import.meta.url), pagina(slides));
console.log("design/carrossel.html:", slides.length, "slides");
