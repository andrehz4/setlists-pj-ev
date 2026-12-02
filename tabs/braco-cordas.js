// Onde a nota da tablatura cai no braço desenhado. No alphaTab a corda 1 é a mais GRAVE; no desenho a linha 0 (topo)
// é a mais AGUDA, igual à tablatura. `bases` = MIDI das cordas soltas do braço, da aguda pra grave.
// Teste: scripts/regressao/tab-braco-baixo.test.mjs

// Devolve { linha, casa } ou null quando a nota não existe nesse braço.
function posicaoNoBraco(nota, bases) {
  const total = bases.length;
  // Baixo de 5 ou 6 cordas com o Si grave (MIDI 23): a corda 1 dele fica abaixo do Mi do braço de 4.
  const temSiGrave = nota.stringCount > total && nota.cordaGrave === 23;
  const corda = nota.string - (temSiGrave ? 1 : 0);
  if (corda >= 1 && corda <= total) return { linha: total - corda, casa: nota.fret };
  // Corda que o braço desenhado não tem: mesma nota na corda vizinha (a mais aguda ou a mais grave).
  if (typeof nota.realValue !== 'number') return null;
  const linha = corda > total ? 0 : total - 1;
  const casa = nota.realValue - bases[linha];
  return casa >= 0 ? { linha, casa } : null;
}

// Nome da nota que soa. Vem do MIDI da própria nota, então vale também em afinação alterada (drop D etc.).
const NOTAS_BRACO = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
function nomeNoBraco(nota) {
  return typeof nota.realValue === 'number' ? NOTAS_BRACO[((nota.realValue % 12) + 12) % 12] : '';
}
