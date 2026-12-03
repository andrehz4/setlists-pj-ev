// Falas do episódio, lidas do roteiro (texto da legenda), e a grafia só da voz (seção 3 do roteiro).
import { readFileSync } from 'node:fs';
export const RAIZ = new URL('..', import.meta.url).pathname;
// Episódio (EP=cifras; padrão timeline): roteiro-<ep>.md. A voz do timeline fica em voz-eleven/; a dos outros, em voz-eleven/<ep>/.
export const EP = process.env.EP || 'timeline';
export const VOZ_DIR = `${RAIZ}voz-eleven/${EP === 'timeline' ? '' : EP + '/'}`;
// Clipes, mixagem e página: os do timeline ficam no lugar antigo.
export const ASSETS = EP === 'timeline' ? 'assets/' : `assets/${EP}/`, HTML = EP === 'timeline' ? 'index.html' : `${EP}.html`;
const ROTEIRO = `roteiro-${EP}.md`;

// Troca aplicada só no texto enviado pra voz; a legenda fica como no roteiro.
const FALADO = [
  [/Abbruzzese/g, 'Abruzzese'], // grafia da voz gravada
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
const REACOES = { timeline: {
  1: [['Dois de', '[nostalgic] Dois de'], ['O primeiro', '[sighs] [excited] O primeiro']],
  4: [['trezentas', '[surprised] trezentas']],
  5: [['Viu a', '[curious] Viu a']],
  9: [['Só mais', '[warmly] Só mais'], ['E me conta', '[curious] E me conta']],
}, cifras: {
  1: [['Quer tocar', '[excited] Quer tocar']],
  6: [['Esqueceu', '[curious] Esqueceu']],
  11: [['Só mais', '[warmly] Só mais'], ['E me conta', '[curious] E me conta']],
}, tab: {
  1: [['Quer tocar', '[excited] Quer tocar']],
  6: [['E tem até', '[excited] E tem até']],
  7: [['Quer ouvir', '[curious] Quer ouvir']],
  11: [['Só mais', '[warmly] Só mais'], ['E me conta', '[curious] E me conta']],
}, agenda: {
  1: [['Quer ouvir', '[excited] Quer ouvir']],
  7: [['Curte o', '[curious] Curte o']],
  10: [['Só mais', '[warmly] Só mais'], ['E me conta', '[curious] E me conta']],
} };
export const comReacao = (n, t) => (REACOES[EP]?.[n] || []).reduce((s, [de, para]) => {
  if (!s.includes(de)) throw new Error(`cena ${n}: trecho da reação não achado: ${de}`);
  return s.replace(de, para);
}, t);
