// Legendas do story: frases por trecho de fala (pausas medidas no voz.mp3), divididas por tamanho do texto.
export const TRECHOS = [
  [0, 2.16, ["Hoje tem mais um Hard to Imagine."]],
  [2.59, 4.87, ["E a história dessa vez é a do Rodrigo."]],
  [5.38, 10.60, ["Pro show do Eddie no Ibirapuera,", "ele mandou fazer 30 bonés pra uma turma de fãs,"]],
  [10.98, 13.47, ["e guardou um pra entregar ao próprio Eddie."]],
  [13.98, 18.16, ["Na chuva, em Long Way,", "o Eddie chegou a dez metros dele."]],
  [18.71, 21.71, ["A história completa sai hoje, às 17h."]],
  [22.13, 26.03, ["E se você também tem uma história única,", "manda pra gente por mensagem."]],
  [26.34, 33.10, ["A gente vai olhar com carinho", "e trazer aqui, pra toda a comunidade,", "esse momento único que você viveu."]],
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
