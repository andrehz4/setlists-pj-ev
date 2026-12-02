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

test("carrossel: slide do artista usa a foto real dele (fotos/<slug>.jpg), não o logo da banda", async () => {
  const fs = await import("node:fs"), os = await import("node:os"), path = await import("node:path");
  const { default: sharp } = await import("sharp");
  const { svgsDoCarrossel } = await import("../redes/carrossel/montar.mjs");
  const { slugArtista } = await import("./artista.mjs");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fotos-"));
  const cor = (r) => sharp({ create: { width: 40, height: 40, channels: 3, background: { r, g: 0, b: 0 } } }).jpeg().toFile(path.join(dir, "x"));
  await cor(200); fs.renameSync(path.join(dir, "x"), path.join(dir, `${slugArtista("Eddu Vedder")}.jpg`));
  await cor(10); fs.renameSync(path.join(dir, "x"), path.join(dir, "pearljamsp.jpg"));
  const show = { banda: "pearljamsp", nome: "Eddu Vedder", artista: "Eddu Vedder", contaArtista: null, formato: "vedder", data: "2026-12-03", cidade: "Osasco", uf: "SP" };
  const [, slide] = await svgsDoCarrossel([show], [], "2026-12-02", "2026-12-15", "azul", { dirFotos: dir, chamada: false });
  const foto = (n) => sharp(path.join(dir, n)).resize(500, 500, { fit: "cover" }).jpeg({ quality: 88 }).toBuffer().then((b) => b.toString("base64"));
  assert.ok(slide.svg.includes(await foto("eddu-vedder.jpg")), "foto do Eddu");
  assert.ok(!slide.svg.includes(await foto("pearljamsp.jpg")), "não o logo da Lost Dogs");
  assert.equal(slugArtista("Sérgio Vedder"), "sergio-vedder");
});
