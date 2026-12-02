// Foto REAL do artista Vedder (carrossel e story), em vez do logo da banda: media/agenda/fotos/<slug>.jpg
// ("eddu-vedder.jpg"). Prioridade: foto mandada à mão (<slug>-manual.jpg, qualquer tamanho), depois a foto de perfil
// do @ dele pela API da coleta. Conta pessoal (Sérgio) ou sem @ (Eddu): só a manual. Nunca derruba a coleta.
import { lerConta } from "../ler-instagram.mjs";
import { atualizarFoto } from "../fotos.mjs";
import { slugArtista } from "./artista.mjs";

export async function fotoDoArtista(nome, conta, { ler = lerConta } = {}) {
  let url = null;
  if (conta) {
    try { url = (await ler(conta, { n: 1 })).foto; }
    catch (e) { console.warn(`[agenda] @${conta} (artista Vedder) não lido: ${e.message}`); }
  }
  return atualizarFoto(slugArtista(nome), url, { logo: false }); // pessoa: recorte pelo rosto, não logo centrado
}
