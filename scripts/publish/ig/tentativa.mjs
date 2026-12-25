// Guarda entre runs: o post já foi pro IG numa run que caiu antes de gravar o estado?
// Procura pela 1a linha da legenda, criado depois da tentativa registrada.
import { getRecentMedia } from "./recuperar.mjs";

export const primeiraLinha = (legenda) => (legenda || "").split("\n")[0].trim();

export async function acharNoIg(legenda, desdeIso, buscar = getRecentMedia) {
  const alvo = primeiraLinha(legenda);
  const desde = new Date(desdeIso).getTime() - 120000;
  const media = await buscar({ limit: 25 });
  const m = media.find((x) => primeiraLinha(x.caption) === alvo && new Date(x.timestamp).getTime() >= desde);
  return m ? m.id : null;
}
