// Rodapé dos slides de citação: com a chamada ligada, avisa que o texto está na legenda.
export const AMARELO = "#FFD60A";
export const chamadaLigada = () => process.env.CAPSULA_CHAMADA === "legenda";

export function rodapeCitacao({ x, y, ancora = "start", familia, apagado }) {
  const base = `<text x="${x}" y="${y}" text-anchor="${ancora}" font-family="${familia}"`;
  return chamadaLigada()
    ? `${base} font-weight="700" font-size="32" fill="${AMARELO}">A história continua na legenda &#8595;</text>`
    : `${base} font-size="24" letter-spacing="1" fill="${apagado}">somaisumfadepearljam.com.br</text>`;
}
