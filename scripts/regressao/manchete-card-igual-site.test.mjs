// Bug 23/12/2026: o card do Instagram saía com a manchete curta (title_ig, 30 a 60 caracteres) e perdia a fonte
// e o gancho que a manchete do site tinha ("a Rolling Stone alemã o chama de cantor dos perdidos" virava
// "segue cantando pelos perdidos"). Correção: card, capa, story e capa da cápsula usam a manchete do site;
// a letra diminui e ganha linhas sem o bloco crescer. Volta atrás com MANCHETE_CARD=curta.
import test from "node:test";
import assert from "node:assert/strict";
import "../publish/fontconfig-boot.mjs";
import { headlineOf, linhasNoCorpo } from "../publish/manchete/regra.mjs";
import { fitManchete, measureText } from "../publish/slide/texto.mjs";
import { planCover } from "../publish/cover-styles.mjs";
import { layoutCard } from "../publish/story/card.mjs";
import { F_ANTON } from "../publish/fontconfig-boot.mjs";

const eddie = {
  title_pt: "Eddie Vedder faz 62 anos, e a Rolling Stone alemã o chama de cantor dos perdidos",
  title_ig: "Eddie faz 62 e segue cantando pelos perdidos",
};
// Manchetes reais do site, da média às mais longas (cápsulas passam de 160 caracteres).
const REAIS = [
  eddie.title_pt,
  "Pearl Jam homenageia Gerry Roslie, dos Sonics, com vídeo do Showbox em 2002",
  "Na virada de 1997 para 1998, Matt Cameron ligou procurando Stone, e quem atendeu foi Eddie: o que você vai fazer neste verão?",
  "Jeff Ament nunca tinha tocado baixo quando começou a acompanhar discos dos Ramones nas noites de sábado, e dois meses depois já estava fazendo show",
  "O Pearl Jam saiu na estrada devendo cerca de 250 mil dólares, e Dave Abbruzzese lembra do dia em que as camisetas da banda venderam mais que as do Red Hot Chili Peppers",
  "Dave Krusen saiu do Pearl Jam por causa do álcool em 1991, levou três anos para ficar sóbrio, recaiu doze anos depois e hoje diz que parece uma recuperação completa",
  "Eddie Vedder juntou os presentes de aniversário e de Natal para ganhar uma guitarra elétrica. Na manhã de Natal, o que ele viu primeiro foi um aspirador de pó aaaa bbbbbbb cccccc ddd",
];
const anton = (t, size, ls) => measureText(t, { size, family: F_ANTON, letterSpacing: ls });
const semCorte = (lines) => assert.ok(lines.every((l) => !String(l.t ?? l).includes("…")), `cortou: ${JSON.stringify(lines)}`);

test("regra antiga (curta primeiro) perdia a fonte da notícia (prova do bug)", () => {
  const antiga = String(eddie.title_ig || eddie.title_pt);
  assert.ok(!/Rolling Stone/.test(antiga));
  process.env.MANCHETE_CARD = "curta";
  assert.equal(headlineOf(eddie), eddie.title_ig, "interruptor volta ao comportamento antigo");
  delete process.env.MANCHETE_CARD;
});

test("card usa a manchete do site; sem ela, cai na curta", () => {
  assert.equal(headlineOf(eddie), eddie.title_pt);
  assert.equal(headlineOf({ title_ig: "Só a curta" }), "Só a curta");
  assert.equal(headlineOf({}), "");
});

test("manchete curta continua no corpo do design, em até 3 linhas (nada muda pra ela)", async () => {
  const f = await fitManchete(eddie.title_ig, 968, 78, 50);
  assert.equal(f.fs, 78);
  assert.ok(f.lines.length <= 3);
});

test("card e capa card11: manchete do site cabe inteira, dentro da largura e sem o bloco crescer", async () => {
  for (const [fsMax, fsMin] of [[78, 50], [70, 44]]) for (const t of REAIS) {
    const f = await fitManchete(t, 968, fsMax, fsMin);
    semCorte(f.lines);
    assert.equal(f.lines.join(" "), t.toUpperCase(), "nenhuma palavra some");
    assert.ok(f.lines.length <= linhasNoCorpo(f.fs, fsMax), `${f.lines.length} linhas no corpo ${f.fs}`);
    assert.ok(f.lines.length * f.lh <= 3 * fsMax * 1.2, `bloco alto demais: ${f.lines.length * f.lh}`);
    for (const l of f.lines) assert.ok(await anton(l, f.fs, 0.39) <= 968, `linha larga (${f.fs}): ${l}`);
  }
});

test("capas poster, zine e ingresso: cabe inteira e a tarja não sobe além do que o desenho aguenta", async () => {
  const tetoTarja = { poster: 700, zine: 740, ingresso: 860 }; // foto/papel terminam antes disso
  for (const style of Object.keys(tetoTarja)) for (const t of REAIS) {
    const p = await planCover(style, { headline: t, label: "PEARL JAM · CÁPSULA" }, measureText);
    semCorte(p.lines);
    assert.equal(p.lines.map((l) => l.t).join(" "), t.toUpperCase());
    assert.ok(p.lines.length <= 5 && p.fs >= 50, `${style}: ${p.lines.length} linhas, corpo ${p.fs}`);
    assert.ok(p.tarja.y >= tetoTarja[style], `${style}: tarja em ${p.tarja.y}`);
  }
});

test("story: manchete do site cabe sem reticências e dentro da tela", async () => {
  for (const t of REAIS) {
    const l = layoutCard({ title_pt: t, title_ig: "curta" });
    semCorte(l.lines);
    assert.equal(l.lines.join(" "), t.toUpperCase());
    assert.ok(l.fs >= 60 && l.lines.length <= 8);
    assert.ok(l.tagTopY > 700, `tarja alta demais: ${l.tagTopY}`);
    for (const ln of l.lines) assert.ok(64 + await anton(ln, l.fs, 0.5) <= 1080, `linha passa da tela: ${ln}`);
  }
});
