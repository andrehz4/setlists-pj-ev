// Legendas do story: frases por trecho de fala (pausas medidas no voz.mp3), divididas por tamanho do texto.
export const TRECHOS = [
  [0, 2.28, ["Amanhã tem mais um Hard to Imagine."]],
  [2.60, 4.61, ["E a história dessa vez é a do Eddu,"]],
  [4.94, 9.52, ["vocalista da Lost Dogs,", "cover de Pearl Jam há 26 anos."]],
  [9.94, 12.58, ["Em 2015, no mês do aniversário dele,"]],
  [12.94, 18.25, ["o Eddie viu um recado que ele levou pra grade", "e chamou ele pra subir no palco do Maracanã."]],
  [18.69, 21.79, ["A história completa sai amanhã, às 17h."]],
  [22.17, 26.01, ["E se você também tem uma história única,", "manda pra gente por mensagem."]],
  [26.35, 32.88, ["A gente vai olhar com carinho", "e trazer aqui, pra toda a comunidade,", "esse momento único que você viveu."]],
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
