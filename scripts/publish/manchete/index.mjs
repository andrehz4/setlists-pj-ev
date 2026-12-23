// Módulo da manchete de card (feed, capa, story, cápsula e qualquer card novo). Guia: README.md.
import { headlineOf } from "./regra.mjs";
import { ajustarManchete } from "./ajuste.mjs";

export { headlineOf, linhasNoCorpo, entrelinha } from "./regra.mjs";
export { ajustarManchete, fitMeasured } from "./ajuste.mjs";

// Um passo só pra card novo: escolhe a manchete do item (a do site) e ajusta à caixa, medindo o Anton.
export async function mancheteDoCard(item, spec) {
  const { medirAnton } = await import("./medida.mjs");
  return ajustarManchete(headlineOf(item), spec, medirAnton(spec.letterSpacing));
}
