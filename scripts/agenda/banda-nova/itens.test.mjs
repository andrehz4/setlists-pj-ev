// Checklist de banda nova: a referência (Blaymorphed) segue completa, banda vazia acusa tudo e todo item tem passo no README.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { ITENS, conferirBanda, pendencias } from "./itens.mjs";
import { lerContexto } from "./contexto.mjs";
import { cantoresSolo, conferirSolo } from "./solo.mjs";

const VAZIO = { shows: [], infos: {}, agora: Date.parse("2026-12-30T12:00:00Z"), slugs: {}, tem: () => false, temAbs: () => false, trechos: () => 0 };
const NOVA = { conta: "nova", nome: "Nova", cidade: "Curitiba", uf: "PR", resumo: "x" };
const ids = (r) => r.map((i) => i.id);

test("Blaymorphed, a referência, tem todas as peças", async () => {
  const { bandas, ctx } = await lerContexto();
  const r = pendencias(conferirBanda(bandas.find((b) => b.conta === "blaymorphed"), ctx));
  assert.deepEqual(ids(r).filter((i) => i !== "leitura"), []); // leitura depende da coleta do dia, não do repo
});

test("banda recém-cadastrada: acusa tudo que falta, e só o cadastro está pronto", () => {
  assert.deepEqual(ids(pendencias(conferirBanda(NOVA, VAZIO))), ["leitura", "foto", "pagina", "logo", "trechos", "voz", "tutorial", "mensagem"]);
  assert.deepEqual(ids(pendencias(conferirBanda({ conta: "nova", nome: "Nova" }, VAZIO)))[0], "cadastro");
});

test("show sem hora é aviso, não trava a banda; perfil de artista não pede página nem voz", () => {
  const ctx = { ...VAZIO, shows: [{ banda: "nova", data: "2027-01-16", cidade: "Curitiba", uf: "PR", casa: "bar", hora: null }] };
  const s = conferirBanda(NOVA, ctx).find((i) => i.id === "shows");
  assert.deepEqual([s.ok, s.aviso, /16\/01/.test(s.info)], [false, true, true]);
  assert.ok(!ids(conferirBanda({ ...NOVA, artista: true }, VAZIO)).some((i) => ["pagina", "voz", "tutorial"].includes(i)));
});

test("todo item aponta para um passo que existe no README", () => {
  const md = fs.readFileSync(new URL("./README.md", import.meta.url), "utf8");
  for (const i of ITENS) assert.match(md, new RegExp(`^## ${i.passo}\\. `, "m"), i.id);
});

test("cantores solo: um por nome, todos com voz, foto e marcação; cadastro novo acusa voz e foto", async () => {
  const { bandas, ctx } = await lerContexto();
  const todos = cantoresSolo(bandas);
  assert.equal(new Set(todos.map((c) => c.nome)).size, todos.length);
  for (const c of todos) assert.deepEqual(ids(pendencias(conferirSolo(c, ctx))), [], c.nome);
  const [novo] = cantoresSolo([{ conta: "nova", nome: "Nova", vedder: { nome: "Fulano", conta: null } }]);
  assert.deepEqual(ids(pendencias(conferirSolo(novo, VAZIO))), ["voz", "foto", "card"]);
});
