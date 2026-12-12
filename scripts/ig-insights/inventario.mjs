// Inventário de TUDO que a @smufdpj postou no feed (posts, carrosséis, reels), pela API oficial, só leitura.
// Uso: workflow ig-insights.yml com modo=inventario. Grava inventario.json (vira artefato do run).
// Story não entra: a API só devolve story das últimas 24 h.
import { writeFileSync } from "node:fs";
import { GRAPH_IG } from "../config.mjs";

const { IG_USER_ID, IG_ACCESS_TOKEN } = process.env;
if (!IG_USER_ID || !IG_ACCESS_TOKEN) throw new Error("faltam IG_USER_ID / IG_ACCESS_TOKEN");

const u = new URL(`${GRAPH_IG}/${IG_USER_ID}/media`);
u.searchParams.set("fields", "id,media_type,media_product_type,timestamp,caption,permalink,media_url,thumbnail_url");
u.searchParams.set("limit", "100");
u.searchParams.set("access_token", IG_ACCESS_TOKEN);

const posts = [];
let prox = u.toString();
while (prox) {
  const j = await (await fetch(prox)).json();
  if (j.error) throw new Error(j.error.message);
  for (const p of j.data) {
    posts.push({ id: p.id, quando: p.timestamp, tipo: p.media_product_type === "REELS" ? "REEL" : p.media_type,
      legenda: (p.caption || "").slice(0, 400), link: p.permalink, img: p.thumbnail_url || p.media_url || null });
  }
  prox = j.paging?.next || null;
}
const contaU = new URL(`${GRAPH_IG}/${IG_USER_ID}`);
contaU.searchParams.set("fields", "followers_count,media_count");
contaU.searchParams.set("access_token", IG_ACCESS_TOKEN);
const conta = await (await fetch(contaU)).json();

writeFileSync("inventario.json", JSON.stringify({ lidoEm: new Date().toISOString(), conta, total: posts.length, posts }, null, 1));
const porTipo = posts.reduce((m, p) => ((m[p.tipo] = (m[p.tipo] || 0) + 1), m), {});
console.log(JSON.stringify({ conta, total: posts.length, porTipo }));
