// Legendas do story: frases por trecho de fala (pausas medidas no voz.mp3), divididas por tamanho do texto.
export const TRECHOS = [
  [0, 2.32, ["Amanhã tem mais um Hard to Imagine."]],
  [2.74, 4.95, ["E a história dessa vez é a do Rodrigo."]],
  [5.57, 10.73, ["Pro show do Eddie no Ibirapuera,", "ele mandou fazer 30 bonés pra uma turma de fãs,"]],
  [11.16, 13.58, ["e guardou um pra entregar ao próprio Eddie."]],
  [14.23, 18.47, ["Na chuva, em Long Way,", "o Eddie chegou a dez metros dele."]],
  [19.08, 22.07, ["A história completa sai amanhã, às 17h."]],
  [22.50, 26.40, ["E se você também tem uma história única,", "manda pra gente por mensagem."]],
  [26.71, 33.40, ["A gente vai olhar com carinho", "e trazer aqui, pra toda a comunidade,", "esse momento único que você viveu."]],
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
