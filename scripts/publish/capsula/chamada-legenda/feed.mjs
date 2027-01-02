// Chamada pra legenda no feed de notícias. Ligada por FEED_CHAMADA=legenda; sem isso, tudo como antes.
import { F_INTER_SB, F_INTER_XB } from "../../fontconfig-boot.mjs";
import { AMARELO } from "./rodape.mjs";

export const feedLigado = () => process.env.FEED_CHAMADA === "legenda";
const ALTURA = 44;
const LARGURA = 312;

// Rodapé do card: etiqueta amarela pequena no lugar de "LEIA MAIS … / site". Discreta de propósito:
// a manchete manda no card (pedido do Andre, 02/01/2027). Devolve o svg e a altura do topo dela.
export function faixaDoCard({ x, base }) {
  const topo = base - ALTURA;
  const meio = topo + ALTURA / 2;
  const sx = x + LARGURA - 30;
  return {
    topo,
    svg: `<rect x="${x}" y="${topo}" width="${LARGURA}" height="${ALTURA}" fill="${AMARELO}"/>
  <text x="${x + 18}" y="${meio + 8}" font-family="${F_INTER_XB}" font-weight="800" font-size="23" fill="#0b0b0b">continua na legenda</text>
  <path d="M${sx} ${meio - 10} V${meio + 9} M${sx - 8} ${meio + 2} L${sx} ${meio + 10} L${sx + 8} ${meio + 2}" fill="none" stroke="#0b0b0b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  };
}

// Rodapé antigo, com as mesmas medidas de sempre.
export function rodapeAntigo({ x, yCta, ySite, ctaFS, urlFS }) {
  return `<text x="${x}" y="${yCta}"
    font-family="${F_INTER_XB}" font-weight="800" font-size="${ctaFS}"
    fill="#ffffff" letter-spacing="4">LEIA MAIS &#8230;</text>

  <text x="${x}" y="${ySite}"
    font-family="${F_INTER_SB}" font-size="${urlFS}"
    fill="#ffffff" opacity="0.82" letter-spacing="0.5">somaisumfadepearljam.com.br</text>`;
}

// Último slide do carrossel de notícias (2 itens ou mais). Falhou? Segue sem ele.
export async function slideFinalDoFeed(type, itens, cor) {
  if (!feedLigado() || itens.length < 2) return null;
  try {
    const { gravarChamada } = await import("./index.mjs");
    const titulo = `DESTAQUES DA EDIÇÃO 1. ${itens[0].title_pt || ""}`;
    return (await gravarChamada({ titulo, frase: ["AS NOTÍCIAS", "CONTINUAM"] }, `_final-${type}`, cor)).id;
  } catch (e) {
    console.warn(`[publish] slide final falhou (segue sem ele): ${e.message}`);
    return null;
  }
}
