// Show Vedder é do ARTISTA, não da banda: Sérgio Vedder (não Blaymorphed), Eddu Vedder (não Lost Dogs), Lenny Prado.
// Cadastro em media/agenda/bandas.json: `vedder: { nome, conta }` (conta = @ do artista; null = marca o @ da banda).
// `soVedder: true` = artista solo: todo show dele é tributo ao Eddie. Funções puras, testadas.
// O show guarda: `banda` (conta de onde veio, segura o id), `nomeBanda`, `nome` = nome do artista, `contaArtista`.

export function creditarArtista(shows, banda) {
  const v = banda.vedder;
  if (!v) return shows;
  return shows.map((s) => s.formato === "vedder" && !s.artista
    ? { ...s, nomeBanda: s.nome, nome: v.nome, artista: v.nome, contaArtista: v.conta || null } : s);
}

// Foto do artista: media/agenda/fotos/<slug>.jpg ("eddu-vedder"), gerada de <slug>-manual.jpg ou do perfil dele.
export const slugArtista = (nome) => String(nome || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// @ pra marcar e linkar: o do artista quando ele tem conta; senão o da banda.
export const contaDoShow = (s) => s.contaArtista || s.banda;
// Agrupar (legenda, carrossel, story): Sérgio Vedder solo não junta com o show da Blaymorphed.
export const chaveDoShow = (s) => (s.artista ? `${s.banda}:${s.artista}` : s.banda || s.nome);

// Mesmo show Vedder lido de duas fontes (perfil do artista e perfil da banda, ou post de casa): fica um só, o do
// perfil do próprio artista se houver, completado com o que o outro sabe (casa, hora, cidade).
const mesmoLugar = (a, b) => !a.casa || !b.casa || a.casa === b.casa || (a.cidade && a.cidade === b.cidade);
export function juntarVedder(shows) {
  const fica = [];
  for (const s of shows) {
    const igual = s.artista && fica.find((f) => f.artista === s.artista && f.data === s.data && mesmoLugar(f, s));
    if (!igual) { fica.push(s); continue; }
    const [dono, outro] = s.banda === s.contaArtista ? [s, igual] : [igual, s];
    const junto = { ...dono };
    for (const k of ["casa", "casaNome", "cidade", "uf", "hora", "observacao", "detalhe"]) junto[k] ||= outro[k];
    fica[fica.indexOf(igual)] = junto;
  }
  return fica;
}
