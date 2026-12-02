// Agenda Eddie Vedder: legendas reais lidas pela API em 02/12/2026 (Lost Dogs, Lenny Prado) e fontes juntas.
import test from "node:test";
import assert from "node:assert/strict";
import { falaDeVedder } from "./classificar.mjs";
import { juntarVedder } from "./artista.mjs";
import { storiesDoDia } from "../redes/story-banda/dados.mjs";

test("Lost Dogs: show do Eddu é Vedder; show da banda completa com a hashtag de sempre NÃO é", () => {
  assert.ok(falaDeVedder("Nesta quinta tem nosso vocal Eddu levando toda obra do Eddie Vedder & Pearl Jam no blues_beer"));
  assert.ok(falaDeVedder("SEXTA É DIA DE INTO THE WILD\nConvidamos a todos para conferir esta incrível ESTRÉIA no beer4upinheiros"));
  assert.ok(!falaDeVedder(`ATENÇÃO CAMPINAS E REGIÃO
Neste sábado 21/11 acontece no último show em Campinas neste ano de 2026.
E sei que vcs vão lotar a casa para juntos cantar os maiores sucessos desta incrível banda, o Pearl Jam.
É claro que Eddie Vedder no Brasil não vai faltar músicas de sua carreira solo
#lostdogspearljamcover #pearljamcoveroficial #eddieveddercoveroficial #jimmyrockerbar`));
});

test("Lenny Prado: vida pessoal e turnê no Reino Unido não viram show Vedder", () => {
  for (const t of ["Hoje completamos mais um mês de casamento, meu amor!",
    "The show in Glasgow was the realization of a dream! I got to finally meet the amazing Pearl Jam and Lenny Prado fans"])
    assert.ok(!falaDeVedder(t), t);
});

test("mesmo show do artista lido em duas fontes vira um só, o do perfil dele, completado", () => {
  const daBanda = { id: "blackcirclepj-2027-01-10-rio", banda: "blackcirclepj", artista: "Lenny Prado", contaArtista: "lennypradoofficial",
    data: "2027-01-10", casa: "bardochico", cidade: "Rio de Janeiro", hora: "20:00" };
  const dele = { id: "lennypradoofficial-2027-01-10-rio", banda: "lennypradoofficial", artista: "Lenny Prado",
    contaArtista: "lennypradoofficial", data: "2027-01-10", casa: null, cidade: "Rio de Janeiro", hora: null };
  const outro = { id: "x", banda: "blackcirclepj", data: "2027-01-10", nome: "Black Circle" };
  const r = juntarVedder([daBanda, outro, dele]);
  assert.equal(r.length, 2);
  assert.deepEqual([r[0].id, r[0].casa, r[0].hora], ["lennypradoofficial-2027-01-10-rio", "bardochico", "20:00"]);
});

test("perfil de artista sem voz gravada não ganha story (sairia mudo); com voz, ganha", () => {
  const bandas = [{ conta: "lennypradoofficial", nome: "Lenny Prado", cidade: "Rio de Janeiro", uf: "RJ", artista: true }];
  const shows = [{ banda: "lennypradoofficial", nome: "Lenny Prado", artista: "Lenny Prado", contaArtista: "lennypradoofficial",
    formato: "vedder", data: "2027-01-10", cidade: "Rio de Janeiro", uf: "RJ" }];
  assert.equal(storiesDoDia(shows, bandas, "2027-01-10").length, 0);
  const [st] = storiesDoDia(shows, bandas, "2027-01-10", { vedderPronto: () => true });
  assert.deepEqual([st.banda, st.conta, st.vedder], ["Lenny Prado", "@lennypradoofficial", true]);
});
