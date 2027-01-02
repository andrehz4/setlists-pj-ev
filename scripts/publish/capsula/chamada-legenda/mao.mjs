// Mão apontando pra cima, desenhada em SVG (emoji depende de fonte do sistema e some no robô).
// A ponta do dedo fica em (0,0); o resto desce a partir dali.
const PARTES = [
  `<rect x="-19" y="0" width="38" height="150" rx="19"/>`,
  `<rect x="17" y="78" width="36" height="84" rx="18"/>`,
  `<rect x="51" y="88" width="34" height="78" rx="17"/>`,
  `<rect x="83" y="100" width="31" height="70" rx="15.5"/>`,
  `<path d="M-19 120 L-50 92 C-66 78 -86 96 -74 114 L-30 186 C-20 204 -6 214 14 214 L70 214 C98 214 114 194 114 166 L114 130 L-19 130 Z"/>`,
].join("");

export function mao({ x, y, escala = 1, giro = 0 }) {
  return `<g transform="translate(${x} ${y}) rotate(${giro}) scale(${escala})">
    <g fill="#0b0b0b" stroke="#0b0b0b" stroke-width="16" stroke-linejoin="round">${PARTES}</g>
    <g fill="#ffffff">${PARTES}</g>
    <g stroke="#0b0b0b" stroke-width="5" stroke-linecap="round"><path d="M18 112 V150"/><path d="M52 112 V150"/><path d="M84 118 V150"/></g>
  </g>`;
}
