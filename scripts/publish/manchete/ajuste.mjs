// Ajuste da manchete ao espaço do card: escolhe o corpo da letra e as linhas. Não desenha nada e não
// depende de sharp: quem chama passa a função que mede (medida.mjs tem a do Anton).
import { linhasNoCorpo, entrelinha } from "./regra.mjs";

// Quebra gulosa com largura REAL (measure). Tenta do maior pro menor corpo; manchete longa (a do
// site) desce ate o piso e ganha linhas sem o bloco crescer (linhasNoCorpo). Se nem assim cabe,
// corta a ultima linha com reticencias.
const PISO = 50;
export async function fitMeasured(text, { maxW, fsMax, fsMin: fsDesign, maxLines: base = 3 }, measure) {
  const words = String(text || "").toUpperCase().split(/\s+/).filter(Boolean);
  if (!words.length) return { fs: fsMax, lines: [""] };
  // Mede cada palavra UMA vez (corpo 100) e escala: medir linha a linha em todo corpo levava minutos.
  const REF = 100, larg = new Map();
  for (const w of new Set(words)) larg.set(w, await measure(w, REF));
  // Palavra sozinha mais larga que a caixa (INCONSTITUCIONALIDADE, URL): o corpo máximo cai até ela caber.
  const maior = Math.max(...larg.values());
  const teto = maior * fsMax / REF > maxW ? Math.max(16, Math.floor((maxW * 0.97 * REF) / maior)) : fsMax;
  const fsMin = Math.min(fsDesign, PISO, teto);
  const maxLines = linhasNoCorpo(fsMin, fsMax, base);
  const esp = (await measure("H H", REF)) - (await measure("HH", REF));
  const wrap = async (fs, folga = 0.99) => {
    const lines = [];
    let cur = [], soma = 0;
    for (const w of words) {
      const add = (larg.get(w) + (cur.length ? esp : 0)) * fs / REF;
      if (!cur.length || soma + add <= maxW * folga) { cur.push(w); soma += add; }
      else { lines.push(cur.join(" ")); cur = [w]; soma = larg.get(w) * fs / REF; }
    }
    if (cur.length) lines.push(cur.join(" "));
    return lines;
  };
  const cabe = async (lines, fs) => { // confere a largura REAL das linhas escolhidas
    for (const l of lines) if (l.includes(" ") && (await measure(l, fs)) > maxW) return false;
    return true;
  };
  for (let fs = teto; fs >= fsMin; fs -= 2) {
    const lines = await wrap(fs);
    if (lines.length <= linhasNoCorpo(fs, fsMax, base) && (await cabe(lines, fs))) return { fs, lines };
  }
  // No piso, a conta por palavra pode dar poucas linhas com uma delas uns pixels larga demais: aperta
  // a quebra e usa as linhas que sobram (cápsula de 24/12/2026 caiu aqui e derrubou a publicação).
  for (const folga of [0.97, 0.95, 0.92, 0.88]) {
    const lines = await wrap(fsMin, folga);
    if (lines.length <= maxLines && (await cabe(lines, fsMin))) return { fs: fsMin, lines };
  }
  const lines = (await wrap(fsMin, 0.88)).slice(0, maxLines);
  const ult = lines.length - 1;
  let last = lines[ult].split(" ");
  while (last.length > 1 && (await measure(`${last.join(" ")}…`, fsMin)) > maxW) last = last.slice(0, -1);
  lines[ult] = `${last.join(" ").replace(/[.,;:!?]+$/, "")}…`;
  return { fs: fsMin, lines };
}

// Porta de entrada pra card novo. spec: maxW (largura da caixa), fsMax (corpo do design), fsMin (menor
// corpo aceito), lh (entrelinha do design, ex. 0.95), base (linhas no corpo máximo, padrão 3).
// Devolve { fs, lines, lh (em px), cortou }. cortou=true só quando nem no piso coube (reticências).
export async function ajustarManchete(texto, { maxW, fsMax, fsMin = PISO, lh = 0.95, base = 3 }, medir) {
  const fit = await fitMeasured(texto, { maxW, fsMax, fsMin, maxLines: base }, medir);
  return { ...fit, lh: Math.round(fit.fs * entrelinha(fit.lines, lh)), cortou: fit.lines.at(-1).endsWith("…") };
}
