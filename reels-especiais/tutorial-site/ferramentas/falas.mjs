// Falas do episódio, lidas do roteiro (texto da legenda), e a grafia só da voz (seção 3 do roteiro).
import { readFileSync } from 'node:fs';
export const RAIZ = new URL('..', import.meta.url).pathname;
const ROTEIRO = process.env.ROTEIRO || 'roteiro-timeline.md';

// Troca aplicada só no texto enviado pra voz; a legenda fica como no roteiro.
const FALADO = [
  [/\b2005\b/g, 'dois mil e cinco'],
  [/trezentas e cinquenta e cinco\./g, 'trezentas e cinquenta e cinco vezes.'],
];

export function falas() {
  const f = {}; let cena = null;
  for (const l of readFileSync(RAIZ + ROTEIRO, 'utf8').split('\n')) {
    const m = l.match(/^### Cena (\d+)/);
    if (m) { cena = +m[1]; f[cena] = ''; continue; }
    if (l.startsWith('## ')) cena = null;
    if (cena && l.startsWith('> ')) f[cena] += (f[cena] ? ' ' : '') + l.slice(2).trim();
  }
  return f;
}
export const falado = (t) => FALADO.reduce((s, [de, para]) => s.replace(de, para), t);

// Reações do eleven_v4: marcação entre colchetes antes do trecho. Só vai pra voz, nunca pra legenda.
const REACOES = {
  1: [['Dois de', '[nostalgic] Dois de'], ['O primeiro', '[sighs] [excited] O primeiro']],
  4: [['trezentas', '[surprised] trezentas']],
  5: [['Viu a', '[curious] Viu a']],
  9: [['Só mais', '[warmly] Só mais'], ['E me conta', '[curious] E me conta']],
};
export const comReacao = (n, t) => (REACOES[n] || []).reduce((s, [de, para]) => {
  if (!s.includes(de)) throw new Error(`cena ${n}: trecho da reação não achado: ${de}`);
  return s.replace(de, para);
}, t);
