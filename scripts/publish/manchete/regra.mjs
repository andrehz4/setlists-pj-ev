// Manchete do card do Instagram (feed, capa, story): desde 23/12/2026 é a MESMA do site (title_pt).
// Antes o card usava o title_ig (30 a 60 caracteres), que perdia a fonte e o gancho da notícia.
// Volta ao comportamento antigo sem deploy de código: MANCHETE_CARD=curta no workflow.
// Arquivo sem dependência (o story importa daqui sem carregar o sharp). Guia do módulo: README.md ao lado.

const curta = () => String(process.env.MANCHETE_CARD || "").toLowerCase() === "curta";

export function headlineOf(item) {
  const site = String(item?.title_pt || item?.titulo_pt || "").trim();
  const ig = String(item?.title_ig || "").trim();
  return curta() ? (ig || site) : (site || ig);
}

// Quantas linhas a manchete pode ter num corpo de letra. A manchete do site é mais longa, então a
// letra diminui e ganha linhas, mas o bloco nunca passa (folga de 7%) da altura que já tinha com
// `base` linhas no corpo máximo. É isso que impede a manchete de invadir a foto ou a tarja.
export function linhasNoCorpo(fs, fsMax, base = 3, teto = 5) {
  return Math.max(base, Math.min(teto, Math.floor((base * fsMax * 1.07) / fs)));
}

// Entrelinha: a do design é justa (0.92 a 0.96) e o acento de uma maiúscula (ALEMÃ, DÓLARES) encosta
// na linha de cima. Com acento da segunda linha em diante, abre até 1.08.
export function entrelinha(lines, fator) {
  const acento = lines.slice(1).some((l) => /[ÁÀÂÃÉÊÍÓÔÕÚ]/.test(typeof l === "string" ? l : l.t));
  return acento ? Math.max(fator, 1.08) : fator;
}
