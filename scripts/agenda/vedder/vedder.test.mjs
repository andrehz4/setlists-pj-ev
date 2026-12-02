// Agenda Eddie Vedder: legendas reais de 12/2026 (Lost Dogs, Red Show com Sérgio Vedder, Lenny Prado).
import test from "node:test";
import assert from "node:assert/strict";
import { falaDeVedder, marcarVedder } from "./classificar.mjs";
import { showsVedder, legendaVedder, OPCOES_CARROSSEL } from "./post.mjs";
import { svgsDoCarrossel } from "../redes/carrossel/montar.mjs";
import { showDoAvisoSolto } from "../extrair-solto.mjs";
import { distribuirPosts } from "../casas/index.mjs";

const LOST_DOGS = `ATENÇÃO OSASCO

Nesta quinta dia 03/12 nosso vocal Eddu estará no latavelharock com seu projeto INTO THE WILD - EDDIE VEDDER solo relembrando os maiores sucessos solo, do Pearl Jam e covers.

Show time: 21h

#eddieveddercoveroficial #intothewild #naturezaselvagem`;
const RED_SHOW = `Neste domingo, a partir das 18h, prepare-se para uma noite emocionante! O Red recebe, novamente, o músico Sérgio Vedder, em um show solo especial de tributo a Eddie Vedder, com clássicos eternos do Pearl Jam que marcaram gerações.

E tem uma história que torna esse show ainda mais especial: Sérgio já dividiu o palco com o próprio Eddie Vedder, que o convidou para tocar "Black" ao seu lado.

Av. Higienópolis, 403 - Santo André

Abrimos às 15h30

Couvert R$8`;
const LENNY = "Quero ver toda a galera da Zona Oeste no Bar do Chico pra curtir meu primeiro show solo de 2027! Vai rolar tributo ao Eddie Vedder, um pouco de Pearl Jam e também minhas autorais. Em breve mais informações!";
const BLAY = { conta: "blaymorphed", nome: "Blaymorphed", uf: "SP", apelidos: ["Sérgio Vedder", "sergiovedder"] };
const LOST = { conta: "pearljamsp", nome: "Lost Dogs", uf: "SP", apelidos: ["Eddu Vedder"] };

test("legendas de show solo do Eddie são reconhecidas", () => {
  for (const t of [LOST_DOGS, RED_SHOW, LENNY, "Sergio Vedder solo", "SV Solo", "Eddu Vedder Symphonic"]) assert.ok(falaDeVedder(t), t);
});

test("vocalista com Vedder no nome em show de Pearl Jam NÃO é show Vedder", () => {
  for (const t of [
    "Em 2018, Eddie Vedder chamou o vocalista Sergio Vedder ao palco em São Paulo e os dois cantaram Black.",
    "Sexta tem Blaymorphed com Sergio Vedder no vocal, solo de guitarra do Mike na Alive",
    "Pearl Jam Symphonic com a Black Circle e orquestra", "Trio", null,
  ]) assert.ok(!falaDeVedder(t), String(t));
});

test("Lost Dogs 03/12: Osasco, 21h (\"Show time\") e formato vedder", () => {
  const s = showDoAvisoSolto(LOST_DOGS, "2026-12-01T23:35:42+0000", LOST);
  assert.deepEqual([s.data, s.cidade, s.hora, s.casa], ["2026-12-03", "Osasco", "21:00", "latavelharock"]);
  const [m] = marcarVedder([{ ...s, fonte: "p1" }], new Map([["p1", { legenda: LOST_DOGS }]]));
  assert.equal(m.formato, "vedder");
});

test("Red Show cita \"Sérgio Vedder\" (apelido): vai pra Blaymorphed, domingo 18h", () => {
  const casa = { conta: "redshowpub", nome: "Red Show", cidade: "Santo André", uf: "SP" };
  const m = distribuirPosts([{ casa, posts: [{ legenda: RED_SHOW, link: "r1" }] }], [BLAY, LOST]);
  assert.deepEqual([...m.keys()], ["blaymorphed"]);
  const s = showDoAvisoSolto(m.get("blaymorphed")[0].legenda, "2026-12-02T15:00:00+0000", BLAY);
  assert.deepEqual([s.data, s.hora], ["2026-12-06", "18:00"]);
});

test("Lenny Prado: fala de Vedder mas sem data não vira show", () => {
  assert.equal(showDoAvisoSolto(LENNY, "2026-12-01T12:00:00+0000", { conta: "lennypradoofficial", uf: "SP" }), null);
});

test("agenda do mês: só a linha com \"(SV Solo)\" é marcada, a legenda inteira não vale", () => {
  const legenda = "AGENDA DEZEMBRO\n04/12 São Bernardo\n07/12 Mauá (Sergio Vedder solo)";
  const posts = new Map([["ag", { legenda }]]);
  const r = marcarVedder([
    { id: "a", fonte: "ag", observacao: null },
    { id: "b", fonte: "ag", observacao: "Sergio Vedder solo" },
  ], posts);
  assert.deepEqual(r.map((s) => s.formato || null), [null, "vedder"]);
  assert.equal(marcarVedder([{ formato: "pj", observacao: "SV Solo" }], posts)[0].formato, "pj", "correção manual manda");
});

test("post: janela de 14 dias, só shows vedder públicos, legenda e carrossel da agenda com textos Vedder", async () => {
  const shows = [
    { id: "1", data: "2026-12-03", banda: "pearljamsp", casa: "latavelharock", cidade: "Osasco", uf: "SP", nome: "Lost Dogs", formato: "vedder", hora: "21:00" },
    { id: "2", data: "2026-12-04", banda: "blaymorphed", cidade: "São Bernardo", uf: "SP", nome: "Blaymorphed" },
    { id: "3", data: "2026-12-16", banda: "blaymorphed", cidade: "Mauá", uf: "SP", nome: "Blaymorphed", formato: "vedder" },
    { id: "4", data: "2026-12-17", banda: "blaymorphed", cidade: "Mauá", uf: "SP", nome: "Blaymorphed", formato: "vedder" },
    { id: "5", data: "2026-12-05", banda: "blaymorphed", nome: "Blaymorphed", formato: "vedder", fechado: true },
  ];
  const lista = showsVedder(shows, "2026-12-03");
  assert.deepEqual(lista.map((s) => s.id), ["1", "3"]);
  const leg = legendaVedder(lista, "2026-12-03");
  assert.match(leg, /^🎤 AGENDA EDDIE VEDDER COVER: .*\(03\/12 a 16\/12\)/);
  assert.match(leg, /@pearljamsp\nqui 03\/12 · @latavelharock, Osasco\/SP \(21h\)/);
  assert.match(leg, /#eddieveddercover/);
  assert.match(leg, /perfil do artista/);
  const slides = await svgsDoCarrossel(lista, [], "2026-12-03", "2026-12-16", "azul", OPCOES_CARROSSEL);
  assert.deepEqual(slides.map((s) => s.tipo), ["capa", "banda", "banda"], "sem o slide Toca Pearl Jam?");
  assert.match(slides[0].svg, />EDDIE VEDDER COVER</);
  assert.match(slides[0].svg, />PERÍODO</);
  assert.ok(!slides.some((s) => s.svg.includes("DA SEMANA")));
});

// ---- crédito do artista (Sérgio Vedder, não Blaymorphed) e story com voz ----
import { creditarArtista, contaDoShow } from "./artista.mjs";
import { legendaSemana, contasDaSemana } from "../redes/semana.mjs";
import { storiesDoDia, contasDoStory, falasDaBanda } from "../redes/story-banda/dados.mjs";
import { vozVedderPronta, falasVedder } from "./voz-vedder.mjs";

const CAD = [{ conta: "blaymorphed", nome: "Blaymorphed", cidade: "Santo André", uf: "SP", desde: 2000, vedder: { nome: "Sérgio Vedder", conta: "sergiovedder" } },
  { conta: "pearljamsp", nome: "Lost Dogs", cidade: "São Paulo", uf: "SP", desde: 2000, vedder: { nome: "Eddu Vedder", conta: null } }];
const base = (banda, nome, extra = {}) => ({ id: `${banda}-x`, banda, nome, data: "2026-12-07", cidade: "Mauá", uf: "SP", casa: "comics_smashburger", ...extra });

test("show Vedder sai no nome do artista, com o @ dele; show normal da banda não muda", () => {
  const [v, pj] = creditarArtista([base("blaymorphed", "Blaymorphed", { formato: "vedder" }), base("blaymorphed", "Blaymorphed")], CAD[0]);
  assert.deepEqual([v.nome, v.artista, v.contaArtista, v.nomeBanda, v.banda], ["Sérgio Vedder", "Sérgio Vedder", "sergiovedder", "Blaymorphed", "blaymorphed"]);
  assert.equal(pj.nome, "Blaymorphed");
  assert.equal(contaDoShow(v), "sergiovedder");
});

test("legenda: Sérgio com o @ dele, Eddu (sem @ cadastrado) com o @ da banda entre parênteses", () => {
  const lista = [
    ...creditarArtista([base("blaymorphed", "Blaymorphed", { formato: "vedder" })], CAD[0]),
    ...creditarArtista([base("pearljamsp", "Lost Dogs", { formato: "vedder", data: "2026-12-08", casa: "latavelharock" })], CAD[1]),
  ];
  const leg = legendaSemana(lista, "2026-12-07");
  assert.match(leg, /\n@sergiovedder\nseg 07\/12/);
  assert.match(leg, /\nEddu Vedder \(@pearljamsp\)\nter 08\/12/);
  assert.ok(!leg.includes("@blaymorphed"));
  assert.deepEqual(contasDaSemana(lista), ["sergiovedder", "comics_smashburger", "pearljamsp", "latavelharock"]);
});

test("story: com a voz gravada vira story do artista (falas Vedder); sem a voz, fica no story da banda", () => {
  const shows = [...creditarArtista([base("blaymorphed", "Blaymorphed", { formato: "vedder", hora: "18:00" })], CAD[0]),
    base("blaymorphed", "Blaymorphed", { cidade: "Santo André" })];
  const sem = storiesDoDia(shows, CAD, "2026-12-07");
  assert.equal(sem.length, 1);
  assert.equal(sem[0].banda, "Blaymorphed");
  const [b, v] = storiesDoDia(shows, CAD, "2026-12-07", { vedderPronto: () => true })
    .sort((x, y) => Number(!!x.vedder) - Number(!!y.vedder));
  assert.equal(b.banda, "Blaymorphed");
  assert.deepEqual([v.banda, v.conta, v.etiqueta, v.chaveLog, v.fotoReserva], ["Sérgio Vedder", "@sergiovedder", "EDDIE VEDDER", "blaymorphed-sergio-vedder", "blaymorphed"]);
  assert.deepEqual(contasDoStory(v), ["sergiovedder", "comics_smashburger"]);
  assert.ok(falasDaBanda(v).voz, "falas montam");
});

test("voz: 8 aberturas por artista cadastrado; pronta só com todas gravadas nas duas vozes", () => {
  const f = falasVedder(CAD);
  assert.equal(f.length, 16);
  assert.ok(f.includes("Hoje tem tributo ao Eddie Vedder com Sérgio Vedder!"));
  assert.equal(vozVedderPronta("Sérgio Vedder", () => true), true);
  let n = 0;
  assert.equal(vozVedderPronta("Sérgio Vedder", () => ++n < 5), false);
});
