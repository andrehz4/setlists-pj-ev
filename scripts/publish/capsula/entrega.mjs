// Entrega da cápsula sem duplicar: grava a tentativa ANTES de publicar e o postedAt LOGO depois do IG,
// antes do Facebook e do site (que podem falhar). Se a run cair no meio, a próxima acha o post no IG.
import { acharNoIg } from "../ig/tentativa.mjs";

// alvo = item da fila. salvarFila(msg) grava e envia só a fila. publicarFb = null desliga o Facebook.
export async function entregar({ alvo, legenda, salvarFila, publicarIg, publicarFb = null, buscar }) {
  let postId = alvo.tentativaEm ? await acharNoIg(legenda, alvo.tentativaEm, buscar) : null;
  const recuperado = Boolean(postId);
  if (!recuperado) {
    alvo.tentativaEm ||= new Date().toISOString(); // mantém a 1a: é dela que a busca parte
    await salvarFila(`publish-capsula: tentativa ${alvo.id}`);
    postId = (await publicarIg()).postId;
  }
  Object.assign(alvo, { postedAt: new Date().toISOString(), igPostId: postId, fbPostId: null });
  await salvarFila(`publish-capsula: ${alvo.id} postado (IG ${postId})`);
  if (publicarFb && !recuperado) {
    try { alvo.fbPostId = (await publicarFb()).postId; }
    catch (e) { console.error(`[capsula] FB FALHA (IG ok, seguindo): ${e.toDetailString ? e.toDetailString() : e.message}`); }
  }
  return { postId, fbPostId: alvo.fbPostId, recuperado };
}
