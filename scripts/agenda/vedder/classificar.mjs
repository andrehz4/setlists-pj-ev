// Show tributo ao EDDIE VEDDER (carreira solo): marca `formato: "vedder"` no show. Funções puras, testadas.
// Vocalista com "Vedder" no nome artístico (Sergio Vedder, Eddu Vedder) aparece em show normal de Pearl Jam também,
// então o nome sozinho não basta: precisa de termo forte ("Into the Wild", "tributo ao Eddie Vedder", "SV solo") ou de
// "solo" junto do Vedder ("EDDIE VEDDER solo", "show solo ... Eddie Vedder").
const plano = (t) => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const FORTE = new RegExp([
  // #eddieveddercoveroficial NÃO conta: a Lost Dogs usa até em show da banda completa (Campinas 21/11/2026)
  "into the wild", "natureza selvagem", "vedder\\s*symphonic", "\\bsv\\s+solo\\b", "obra do eddie\\s*vedder",
  "eddie\\s+vedder\\s+(?:solo|cover|tribute|tributo|acustico)", // com espaço: a hashtag colada não conta
  "tribut\\w*\\s+(?:a|ao|de|do)\\s+(?:o\\s+)?eddie\\s*vedder",
].join("|"));
const SOLO = /\bvedder\s+solo\b|\b(?:show|projeto|apresentacao)\s+solo\b/; // "carreira solo" não: "não vai faltar músicas da carreira solo" é show da banda

export function falaDeVedder(texto) {
  const t = plano(texto);
  return FORTE.test(t) || (/\bvedder\b/.test(t) && SOLO.test(t));
}

// Legenda inteira só vale quando o post deu UM show: agenda do mês com "(SV Solo)" numa linha marcaria o mês todo.
// Ali vale só a observação da linha. Post do dia (`detalhe`) é sempre de um show só.
// `todos`: artista solo (soVedder no cadastro), todo show dele é Vedder.
export function marcarVedder(shows, postsPorLink, { todos = false } = {}) {
  const porFonte = new Map();
  for (const s of shows) porFonte.set(s.fonte, (porFonte.get(s.fonte) || 0) + 1);
  return shows.map((s) => {
    if (s.formato) return s;
    if (todos) return { ...s, formato: "vedder" };
    const textos = [s.observacao];
    if (porFonte.get(s.fonte) === 1) textos.push(postsPorLink.get(s.fonte)?.legenda);
    if (s.detalhe) textos.push(postsPorLink.get(s.detalhe)?.legenda);
    return textos.some(falaDeVedder) ? { ...s, formato: "vedder" } : s;
  });
}

export const ehVedder = (s) => s.formato === "vedder";
