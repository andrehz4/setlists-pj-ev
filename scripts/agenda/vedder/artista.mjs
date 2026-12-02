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

// @ pra marcar e linkar: o do artista quando ele tem conta; senão o da banda.
export const contaDoShow = (s) => s.contaArtista || s.banda;
// Agrupar (legenda, carrossel, story): Sérgio Vedder solo não junta com o show da Blaymorphed.
export const chaveDoShow = (s) => (s.artista ? `${s.banda}:${s.artista}` : s.banda || s.nome);
