// Card de cada cantor solo em /agenda/. Quem tem perfil próprio lido (`artista: true`, Lenny e Daniel) já é uma linha do
// bandas.json; quem não tem (Sérgio, Eddu) ganha o card pelo campo `vedder.resumo` da banda. Funções puras, testadas.
import { slugArtista } from "./artista.mjs";

// bandas do cadastro -> { bandas, cantores }, cada cantor uma vez só. `conta` = chave da foto e da cor; `insta` = @ do link.
export function separarCantores(cadastro) {
  const cantores = cadastro.filter((b) => b.artista);
  const nomes = new Set(cantores.map((c) => c.nome));
  const bandas = cadastro.filter((b) => !b.artista);
  const semPerfil = bandas.filter((b) => b.vedder?.resumo && !nomes.has(b.vedder.nome)).map((b) => ({
    conta: slugArtista(b.vedder.nome), insta: b.vedder.conta || b.conta, nome: b.vedder.nome, cidade: b.cidade, uf: b.uf,
    artista: true, resumo: b.vedder.resumo }));
  return { bandas, cantores: [...semPerfil, ...cantores] };
}

// Show solo conta para o cantor, não para a banda dele.
export const showsDoCard = (b, shows) => shows.filter((s) => (b.artista ? s.artista === b.nome : s.banda === b.conta && !s.artista)).length;
