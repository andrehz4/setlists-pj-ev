// Mesa de som da tablatura: guarda mudo (M) e solo (S) por integrante e manda pro sintetizador do alphaTab.
// Regra igual à do sintetizador: soa quem não está mudo e, havendo solo, é o solado. Mudo vence solo.
// Teste: scripts/regressao/tab-mudo-solo.test.mjs
function criarMesaSom(total) {
  const mudos = new Set();
  let solo = null;
  const indices = Array.from({ length: total }, (_, i) => i);
  const soa = (i) => !mudos.has(i) && (solo === null || solo === i);
  return {
    soa,
    mudo: (i) => mudos.has(i),
    emSolo: (i) => solo === i,
    alternarMudo(i) {
      if (!mudos.delete(i)) mudos.add(i);
    },
    // Um solo por vez. Solar quem estava mudo tira o mudo dele; o mudo dos outros fica guardado.
    alternarSolo(i) {
      solo = solo === i ? null : i;
      if (solo === i) mudos.delete(i);
    },
    // Checkbox ou card de um integrante: com solo ligado, parte do que está soando e encerra o solo.
    ligar(i, on) {
      if (solo !== null) {
        indices.forEach((k) => (soa(k) ? null : mudos.add(k)));
        solo = null;
      }
      if (on) mudos.delete(i);
      else mudos.add(i);
    },
    // Primeiro quem cala, depois quem soa: integrantes que dividem o mesmo canal MIDI não calam quem deve soar.
    aplicar(api) {
      const porUltimo = (teste) => [...indices].sort((a, b) => teste(a) - teste(b));
      porUltimo((i) => !mudos.has(i)).forEach((i) => api.changeTrackMute([i], mudos.has(i)));
      porUltimo((i) => solo === i).forEach((i) => api.changeTrackSolo([i], solo === i));
    },
  };
}
