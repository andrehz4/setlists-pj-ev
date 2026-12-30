// Bugs (30/12/2026): "Horário de abertura do bar às 19 horas. / Início do show às 22 horas." saía com show às 19h.
// E o show de 18/03/2027 só estava no site da banda, em post nenhum: entra por media/agenda/manuais.json.
import test from "node:test";
import assert from "node:assert/strict";
import { montarAgenda } from "../agenda/montar.mjs";
import { idsManuais, juntarManuais } from "../agenda/manuais.mjs";
import { separarSemProva } from "../agenda/prova/index.mjs";

const BUGS = { conta: "bugspearljam", nome: "Bugs", cidade: "Porto Alegre", uf: "RS" };
const HOJE = "2026-12-30";
const POST = { data: "2026-12-28T16:06:29+0000", link: "https://www.instagram.com/p/Dhf5I2DJ_Nd/", imagens: [], legenda: "bugspearljam no tjgaleras – Lajeado/RS 🎸\n\nNo sábado, 16 de janeiro de 2027, a banda Bugs desembarca em Lajeado para uma noite especial no Galera's Rock Bar! Fã de Pearl Jam? Então prepare-se para uma viagem sonora pelos maiores clássicos da banda.\n\nSERVIÇO\nO quê: Show tributo ao Pearl Jam no Galera’s Rock Bar\nQuando: 16 de janeiro de 2027 (sábado)\nOnde: Galera’s Rock Bar\nEndereço: Rua Paulo Schlabitz, 660 – Montanha – Lajeado/RS\nHorário de abertura do bar às 19 horas.\nInício do show às 22 horas." };
const MANUAL = { banda: "bugspearljam", data: "2027-03-18", casa: "divinacomediapoa", cidade: "Porto Alegre", uf: "RS", hora: "22:00", fonte: "https://bugs.mus.br/evento/x/" };

test("abertura do bar não vira hora do show", () => {
  const [s] = montarAgenda(BUGS, [POST], HOJE);
  assert.deepEqual([s.data, s.hora, s.casa, s.cidade, s.uf], ["2027-01-16", "22:00", "tjgaleras", "Lajeado", "RS"]);
});

test("show informado pela banda entra na agenda e não fica segurado pela prova da data", () => {
  const a = juntarManuais(montarAgenda(BUGS, [POST], HOJE), [MANUAL], BUGS, HOJE);
  assert.deepEqual(a.map((s) => s.data), ["2027-01-16", "2027-03-18"]);
  const posts = new Map([[POST.link, POST]]);
  assert.equal(separarSemProva(a, posts, new Set(idsManuais(a, [MANUAL])), {}).semProva.length, 0);
});

test("post da banda manda: manual da mesma data só completa, não duplica nem troca", () => {
  const lido = montarAgenda(BUGS, [POST], HOJE);
  const a = juntarManuais(lido, [{ ...MANUAL, data: "2027-01-16", casaNome: "Galera's", hora: "20:00" }], BUGS, HOJE);
  assert.equal(a.length, 1);
  assert.deepEqual([a[0].hora, a[0].casaNome, a[0].fonte], ["22:00", "Galera's", POST.link]);
});

test("manual de outra banda ou de data passada não entra", () => {
  assert.equal(juntarManuais([], [{ ...MANUAL, banda: "outra" }, { ...MANUAL, data: "2026-12-01" }], BUGS, HOJE).length, 0);
});
