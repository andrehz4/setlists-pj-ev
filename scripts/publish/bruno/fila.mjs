// Fila do quadro "Bruno, você tá bem?": um reel por dia (BRT). Cada post é reels-especiais/voce-esta-bem/posts/<id>/publicar.json com "data".
import fs from "node:fs/promises";
import path from "node:path";
import { lerEstado } from "../../lib/estado.mjs";
import { naRaiz } from "../../config.mjs";

export const PASTA = path.join("voce-esta-bem", "posts");
export const diaBrt = (d = new Date()) => new Date(d.getTime() - 3 * 3600e3).toISOString().slice(0, 10);

export async function lerFila(raiz = naRaiz(path.join("reels-especiais", PASTA))) {
  const ids = (await fs.readdir(raiz, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name);
  const posts = await Promise.all(ids.map(async (id) => ({ id, ...(await lerEstado(path.join(raiz, id, "publicar.json"), null)) })));
  return posts.filter((p) => p.data).sort((a, b) => a.data.localeCompare(b.data));
}

// Só o post do próprio dia: dia perdido não empurra a fila (as datas comemorativas precisam cair no dia certo).
export const doDia = (fila, hoje) => fila.find((p) => p.data === hoje && !p.publicado) || null;
export const ultimoPublicado = (fila) => fila.filter((p) => p.publicado).sort((a, b) => a.publicado.em.localeCompare(b.publicado.em)).at(-1) || null;
