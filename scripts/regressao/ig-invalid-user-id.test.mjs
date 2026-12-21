// 21/12/2026: o story do Hard to Imagine #3 caiu porque a API recusou a conta marcada com "Invalid user id", texto que
// não acionava o plano B. O carrossel das 17h cairia igual. Conta recusada = publica sem marcar e sem convite.
import { test, beforeEach, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

// API falsa local: recusa qualquer pedido com marcação ou convite.
let criados = [];
const servidor = http.createServer(async (req, res) => {
  let corpo = "";
  for await (const parte of req) corpo += parte;
  const json = (o, status = 200) => { res.writeHead(status, { "content-type": "application/json" }); res.end(JSON.stringify(o)); };
  if (req.url.includes("media_publish")) return json({ id: "post1" });
  if (req.method !== "POST") return json({ status_code: "FINISHED", id: "c1", data: [] });
  if (/user_tags|collaborators/.test(corpo)) return json({ error: { message: "Invalid user id", code: 110 } }, 400);
  criados.push(corpo);
  return json({ id: `c${criados.length}` });
});
await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
process.env.IG_API_BASE = `http://127.0.0.1:${servidor.address().port}`; // antes do import: o http.mjs lê na carga
const { publishVideoStory } = await import("../publish/ig/story-video.mjs");
const { publishTaggedCarousel } = await import("../publish/ig/carrossel-marcado.mjs");
const { contaRecusada, IGAPIError, IGRateLimitError } = await import("../publish/ig/erros.mjs");
const cred = { igUserId: "1", accessToken: "t" };

beforeEach(() => { criados = []; });
after(() => servidor.close());

test("story de vídeo: conta recusada publica sem marcar", async () => {
  const r = await publishVideoStory({ videoUrl: "https://x/v.mp4", contas: ["fa"], ...cred });
  assert.equal(r.postId, "post1");
  assert.equal(r.marcou, false);
});

test("carrossel: conta recusada publica sem marcação e sem convite", async () => {
  const slides = [{ imageUrl: "https://x/1.jpg", contas: ["fa"] }, { imageUrl: "https://x/2.jpg", contas: [] }];
  const r = await publishTaggedCarousel(slides, "legenda", { ...cred, colaboradores: ["fa"] });
  assert.equal(r.postId, "post1");
  assert.equal(r.marcou, false);
  assert.equal(criados.length, 3); // 2 slides + carrossel
});

test("contaRecusada não engole outros erros nem rate limit", () => {
  assert.equal(contaRecusada(new IGAPIError({ path: "/1/media", message: "Invalid user id" })), true);
  assert.equal(contaRecusada(new IGAPIError({ path: "/1/media", message: "The image could not be fetched" })), false);
  assert.equal(contaRecusada(new IGRateLimitError({ path: "/1/media", message: "user_tags rate limit" })), false);
});
