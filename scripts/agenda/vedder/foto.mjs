// Foto do artista Vedder (story e card): foto de perfil do @ dele pela mesma API da coleta. Conta pessoal (a API não
// lê) ou falha: vale a foto manual media/agenda/fotos/<conta>-manual.jpg; sem nenhuma, o story usa a da banda.
// Nunca derruba a coleta.
import { lerConta } from "../ler-instagram.mjs";
import { atualizarFoto } from "../fotos.mjs";

export async function fotoDoArtista(conta, { ler = lerConta } = {}) {
  let url = null;
  try { url = (await ler(conta, { n: 1 })).foto; }
  catch (e) { console.warn(`[agenda] @${conta} (artista Vedder) não lido: ${e.message}`); }
  return atualizarFoto(conta, url);
}
