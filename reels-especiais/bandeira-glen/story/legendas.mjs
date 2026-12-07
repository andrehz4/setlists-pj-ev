// Legendas do story: frases por trecho de fala (pausas medidas no voz.mp3), divididas por tamanho do texto.
export const TRECHOS = [
  [0, 2.89, ["Amanhã é o nosso primeiro Hard to Imagine."]],
  [3.31, 5.40, ["E a primeira história é a da Natália."]],
  [5.89, 9.41, ["A gente está muito feliz em trazer", "histórias reais de fãs,"]],
  [9.78, 12.92, ["porque essa é a ideia do", "Só mais um fã do Pearl Jam:"]],
  [13.45, 19.40, ["contar os momentos especiais", "que vocês viveram com a banda,", "e levar isso pra todo mundo acompanhar."]],
  [19.90, 22.65, ["A história dela sai amanhã, às 17h."]],
  [23.09, 25.14, ["E se você também tem uma história única,"]],
  [25.47, 33.6, ["manda pra gente por mensagem.", "A gente vai olhar com carinho", "e trazer aqui, pra toda a comunidade,", "esse momento único que você viveu."]],
];
export function legendas(atraso) {
  const out = [];
  for (const [a, b, frases] of TRECHOS) {
    const total = frases.reduce((s, f) => s + f.length, 0);
    let t = a;
    for (const f of frases) { const d = (b - a) * f.length / total; out.push({ de: +(t + atraso).toFixed(2), ate: +(t + d + atraso).toFixed(2), f }); t += d; }
  }
  return out;
}
