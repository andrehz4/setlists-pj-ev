// Peças da composição: cada chamada junta HTML e animação GSAP (tempo absoluto) num acumulador.
// Vídeo: o <video> tem o próprio tempo e mora num invólucro SEM tempo (regra do HyperFrames), ligado/desligado no timeline.
export const H = []; // HTML
export const J = []; // linhas de animação
export const SFX = []; // [t, efeito, dB]
let n = 0;
const f = (x) => (+x).toFixed(3);
const id = (p) => `${p}${n++}`;

// Entradas: pop, up, down, left, right, stamp, fade, zoomout. Saída é corte seco (o runtime esconde no fim).
const ENTRA = {
  pop: '{scale:1.35,autoAlpha:0},{scale:1,autoAlpha:1,duration:.28,ease:"back.out(2)"',
  up: '{y:90,autoAlpha:0},{y:0,autoAlpha:1,duration:.32,ease:"power3.out"',
  down: '{y:-90,autoAlpha:0},{y:0,autoAlpha:1,duration:.32,ease:"power3.out"',
  left: '{x:-260,autoAlpha:0},{x:0,autoAlpha:1,duration:.3,ease:"power3.out"',
  right: '{x:260,autoAlpha:0},{x:0,autoAlpha:1,duration:.3,ease:"power3.out"',
  stamp: '{scale:2.4,rotation:-9,autoAlpha:0},{scale:1,rotation:-4,autoAlpha:1,duration:.22,ease:"power4.in"',
  fade: '{autoAlpha:0},{autoAlpha:1,duration:.5,ease:"none"',
  zoomout: '{scale:1.25,autoAlpha:0},{scale:1,autoAlpha:1,duration:.4,ease:"power2.out"',
};
function anima(sel, a, b, o) {
  if (o.in) J.push(`tl.fromTo("${sel}",${ENTRA[o.in]},immediateRender:false},${f(a + (o.atraso || 0))});`);
  if (o.kb) J.push(`tl.fromTo("${sel} .kb",{scale:1},{scale:${o.kb},duration:${f(b - a)},ease:"none",immediateRender:false},${f(a)});`);
  if (o.sobe) J.push(`tl.fromTo("${sel} .kb",{yPercent:0},{yPercent:${-o.sobe},duration:${f(b - a)},ease:"none",immediateRender:false},${f(a)});`);
  if (o.treme) J.push(`tl.fromTo("${sel}",{x:-14},{x:0,duration:.3,ease:"elastic.out(1,.3)",immediateRender:false},${f(a)});`);
  if (o.sfx) SFX.push([a + (o.atraso || 0), ...o.sfx]);
}
const est = (o) => (o.css ? ` style="${o.css}"` : '');

// Vídeo mudo. cls: full | phone | moldura. ms = segundo de partida dentro do arquivo.
export function V(src, a, b, o = {}) {
  const w = id('w'), cls = o.cls || 'full';
  const corpo = `<video id="${w}v" class="clip kb" src="${src}" data-start="${f(a)}" data-duration="${f(b - a)}" data-media-start="${f(o.ms || 0)}" data-track-index="${o.track || 1}" muted playsinline></video>`;
  H.push(`<div id="${w}" class="w ${cls}"${est(o)}>${cls === 'phone' ? `<div class="tela">${corpo}</div>` : corpo}</div>`);
  J.push(`tl.set("#${w}",{autoAlpha:1},${f(a)}); tl.set("#${w}",{autoAlpha:0},${f(b)});`);
  // entrada que terminaria depois do corte religaria o invólucro: nesse caso entra seco
  if (o.in && a + (o.atraso || 0) + 0.45 > b) o = { ...o, in: null };
  anima(`#${w}`, a, b, o);
  return `#${w}`;
}
// Bloco com tempo (imagem, texto ou grupo): o runtime mostra só dentro da janela.
export function D(html, a, b, o = {}) {
  const i = id('d');
  H.push(`<div id="${i}" class="clip cx" data-start="${f(a)}" data-duration="${f(b - a)}" data-track-index="${o.track || 5}"><div class="${o.cls || ''}"${est(o)}>${html}</div></div>`);
  anima(`#${i} > div`, a, b, o);
  if (o.filhos) J.push(`tl.fromTo("#${i} ${o.filhos.sel}",${ENTRA[o.filhos.in || 'pop']},stagger:${o.filhos.passo || 0.08},immediateRender:false},${f(a + (o.filhos.atraso || 0))});`);
  return `#${i} > div`;
}
export const img = (src, cls = '', css = '') => `<img class="kb ${cls}" src="${src}" alt=""${css ? ` style="${css}"` : ''}/>`;
// Etiqueta vermelha (ou amarela) no topo
export const TAG = (txt, a, b, o = {}) => D(`<span>${txt}</span>`, a, b, { cls: `tag ${o.cor || ''}`, in: 'left', track: 8, sfx: o.sfx, ...o });
// Texto grande (Big Shoulders)
export const BIG = (txt, a, b, o = {}) => D(`<div>${txt}</div>`, a, b, { cls: `big ${o.cls2 || ''}`, in: 'up', track: 9, ...o });
// Número que conta de 0 até v
export function NUM(v, sub, a, b, o = {}) {
  const i = D(`<div class="n" data-v="${v}">${v}</div>${sub ? `<div class="s">${sub}</div>` : ''}`, a, b, { cls: `num ${o.cls2 || ''}`, in: 'pop', track: 9, sfx: ['g1', -9], ...o });
  J.push(`(()=>{const e=document.querySelector("${i} .n"),c={v:0};tl.fromTo(c,{v:0},{v:${v},duration:${o.conta ?? 0.7},ease:"power2.out",immediateRender:false,onUpdate:()=>{e.textContent=Math.round(c.v)}},${f(a)});})();`);
  return i;
}
export function FLASH(t, forte = 0.85) {
  J.push(`tl.fromTo("#flash",{opacity:${forte}},{opacity:0,duration:.22,ease:"power2.out",immediateRender:false},${f(t)});`);
}
