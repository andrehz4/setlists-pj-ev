// Agenda Eddie Vedder: legendas reais de 12/2026 (Lost Dogs, Red Show com Sérgio Vedder, Lenny Prado).
import test from "node:test";
import assert from "node:assert/strict";
import { falaDeVedder, marcarVedder } from "./classificar.mjs";
import { showsVedder, legendaVedder, CABECALHO } from "./post.mjs";
import { showDoAvisoSolto } from "../extrair-solto.mjs";
import { distribuirPosts } from "../casas/index.mjs";
import { svgSemana } from "../redes/arte-semana.mjs";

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

test("post: janela de 14 dias, só shows vedder públicos, legenda e arte com cabeçalho próprio", () => {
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
  const svg = svgSemana(lista, "2026-12-03", "2026-12-16", "#123", CABECALHO);
  assert.match(svg, />EDDIE VEDDER</);
  assert.match(svg, />COVER · 03\/12 A 16\/12</);
  assert.ok(!svg.includes("DA SEMANA"));
});
