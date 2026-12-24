// Regras da ficha do Decifra: nenhuma frase narrada sem base declarada, e fato só com fonte.
export const PALAVRAS_POR_SEGUNDO = 2.6;
const MENTE_ALHEIA = /\b(eddie|vedder|ele|banda)\b.{0,40}\b(sentiu|sentia|pensou|pensava|entendeu|percebeu|quis|queria|sabia|descobriu)\b/i;

const palavras = (t) => t.trim().split(/\s+/).filter(Boolean).length;

function errosDoFato(frase, fontes) {
  const ids = [...new Set(frase.fontes || [])];
  const achadas = ids.map((id) => fontes.get(id));
  const sumida = ids.find((_, i) => !achadas[i]);
  if (sumida) return [`fonte "${sumida}" não existe na ficha`];
  const forte = achadas.some((f) => f.nivel <= 2);
  const duasDeImprensa = achadas.filter((f) => f.nivel === 3).length >= 2;
  return forte || duasDeImprensa ? [] : ["fato sem fonte forte (livro ou fala) nem duas de imprensa"];
}

function errosDaFrase(frase, fontes) {
  const erros = [];
  if (/[—–]/.test(frase.texto)) erros.push("tem travessão");
  if (frase.base === "fato") erros.push(...errosDoFato(frase, fontes));
  else if (frase.base === "interpretacao") {
    if (MENTE_ALHEIA.test(frase.texto)) erros.push("interpretação diz o que o artista pensou ou sentiu");
  } else erros.push('base tem que ser "fato" ou "interpretacao"');
  return erros.map((e) => `"${frase.texto}": ${e}`);
}

function errosDosBlocos(blocos) {
  const erros = [];
  if (!blocos.some((b) => b.tipo === "verso")) erros.push("falta o bloco do verso cantado");
  blocos.forEach((b, i) => {
    const n = (b.frases || []).reduce((s, f) => s + palavras(f.texto), 0);
    const cabe = Math.floor((b.ate - b.de) * PALAVRAS_POR_SEGUNDO);
    if (n > cabe) erros.push(`bloco ${b.tipo}: ${n} palavras, cabem ${cabe}`);
    if (b.tipo === "verso" && n) erros.push("narração por cima do verso cantado");
    if (i && b.de < blocos[i - 1].ate) erros.push(`bloco ${b.tipo} começa antes do anterior acabar`);
  });
  return erros;
}

export function conferirFicha(ficha) {
  const fontes = new Map((ficha.fontes || []).map((f) => [f.id, f]));
  const erros = [];
  for (const f of fontes.values()) {
    if (![1, 2, 3].includes(f.nivel) || !f.ref || !f.diz) erros.push(`fonte "${f.id}": precisa de nivel 1 a 3, ref e diz`);
  }
  const blocos = ficha.blocos || [];
  erros.push(...errosDosBlocos(blocos));
  for (const b of blocos) for (const f of b.frases || []) erros.push(...errosDaFrase(f, fontes));
  return erros;
}
