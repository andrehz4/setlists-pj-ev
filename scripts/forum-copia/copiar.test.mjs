import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { baixar, gravar } from "./copiar.mjs";

const resp = (d) => ({ ok: true, json: async () => d });
const falso = async (url) => {
  const u = new URL(url), page = Number(u.searchParams.get("page"));
  if (u.pathname === "/forum/topics") return resp({ total: 2, items: [{ id: page === 1 ? "a" : "b" }] });
  const id = u.pathname.split("/").pop();
  return resp({ topic: { id, body: "x" }, total_posts: id === "a" ? 2 : 0, posts: id === "a" ? [{ id: `p${page}` }] : [] });
};

test("percorre todas as páginas de tópicos e de respostas", async () => {
  const t = await baixar(falso);
  assert.deepEqual(t.map((x) => [x.id, x.posts.map((p) => p.id)]), [["a", ["p1", "p2"]], ["b", []]]);
});
test("erro da API não vira cópia vazia", async () => {
  await assert.rejects(baixar(async () => ({ ok: false, status: 500 })), /HTTP 500/);
  assert.throws(() => gravar("/nao/usa", []), /vazio/);
});
test("segunda cópia do dia não troca a primeira", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "copia-"));
  const d = new Date("2026-12-31T23:30:00-03:00");
  const um = gravar(dir, [{ id: "a" }, { id: "b" }], d), dois = gravar(dir, [{ id: "a" }], d);
  assert.match(um, /forum-2026-12-31\.json$/);
  assert.notEqual(um, dois);
  assert.equal(JSON.parse(fs.readFileSync(um, "utf8")).topicos.length, 2);
});
