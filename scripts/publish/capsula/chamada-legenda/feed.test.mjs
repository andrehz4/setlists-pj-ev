// Chamada pra legenda no feed: card, slide final e ordem das imagens no IG e no FB.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pastaTemp } from "../../../lib/pasta-temp.mjs";

const PORT = 8771;
const base = `http://127.0.0.1:${PORT}`;
Object.assign(process.env, {
  MOCK_IG_STORE: path.join(pastaTemp("smufdpj-teste-"), "mock-chamada.json"), MOCK_IG_PORT: String(PORT),
  IG_API_BASE: base, FB_API_BASE: base, REPO_PUBLIC_BASE: "http://mock-assets.invalid",
  IG_USER_ID: "u", IG_ACCESS_TOKEN: "tok", FB_PAGE_ID: "pg", FB_PAGE_TOKEN: "tok",
});
delete process.env.FEED_CHAMADA;
const { server, start } = await import("../../../../mock-ig/server.mjs");
await start(PORT);
after(() => server.close());
const { publishItems, slideUrlFor } = await import("../../instagram.mjs");
const { publishFeedAlbum } = await import("../../facebook.mjs");
const { shouldPruneSlide } = await import("../../prune-media.mjs");
const { faixaDoCard, slideFinalDoFeed } = await import("./feed.mjs");

const itens = [{ id: "a1", title_pt: "Um" }, { id: "a2", title_pt: "Dois" }];
const coverImageUrl = "http://mock-assets.invalid/capa.jpg";
const finalImageUrl = "http://mock-assets.invalid/final.jpg";

test("slide final vai por último no Instagram e no Facebook", async () => {
  await publishItems(itens, { coverImageUrl, finalImageUrl });
  await publishFeedAlbum(itens, { coverImageUrl, finalImageUrl });
  const ig = JSON.stringify(await (await fetch(`${base}/_mock/feed`)).json());
  const ordem = [coverImageUrl, slideUrlFor("a2"), finalImageUrl];
  const pos = ordem.map((u) => ig.indexOf(u));
  assert.ok(pos[0] >= 0 && pos[0] < pos[1] && pos[1] < pos[2], ig);
  const fb = await (await fetch(`${base}/_mock/fbfeed`)).json();
  assert.deepEqual(fb[0].photos, ordem);
});

test("sem a flag ou com um item só, não há slide final", async () => {
  assert.equal(await slideFinalDoFeed("regular", itens, "#E10600"), null);
  process.env.FEED_CHAMADA = "legenda";
  try { assert.equal(await slideFinalDoFeed("regular", [itens[0]], "#E10600"), null); } finally { delete process.env.FEED_CHAMADA; }
});

test("faixa do card aponta pra legenda e a faxina preserva o slide final", () => {
  const f = faixaDoCard({ x: 56, largura: 968, base: 1286 });
  assert.match(f.svg, /CONTINUA NA LEGENDA/);
  assert.equal(f.topo, 1190);
  assert.equal(shouldPruneSlide("_final-regular.jpg", new Map(), Date.now()), false);
});
