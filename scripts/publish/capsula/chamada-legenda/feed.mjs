// Chamada pra legenda no feed de notícias. Ligada por FEED_CHAMADA=legenda; sem isso, tudo como antes.
import { F_ANTON, F_INTER_SB, F_INTER_XB } from "../../fontconfig-boot.mjs";
import { AMARELO } from "./rodape.mjs";

export const feedLigado = () => process.env.FEED_CHAMADA === "legenda";
const ALTURA = 96;

// Rodapé do card: faixa amarela no lugar de "LEIA MAIS … / site". Devolve o svg e a altura do topo dela.
export function faixaDoCard({ x, largura, base }) {
  const topo = base - ALTURA;
  const meio = topo + ALTURA / 2;
  const sx = x + largura - 58;
  return {
    topo,
    svg: `<rect x="${x}" y="${topo}" width="${largura}" height="${ALTURA}" fill="${AMARELO}"/>
  <text x="${x + 28}" y="${meio + 20}" font-family="${F_ANTON}" font-size="54" fill="#0b0b0b">CONTINUA NA LEGENDA</text>
  <text x="${sx - 52}" y="${meio + 11}" text-anchor="end" font-family="${F_INTER_XB}" font-weight="800" font-size="31" fill="#0b0b0b">toque em “mais”</text>
  <path d="M${sx} ${meio - 24} V${meio + 22} M${sx - 20} ${meio + 3} L${sx} ${meio + 23} L${sx + 20} ${meio + 3}" fill="none" stroke="#0b0b0b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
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
