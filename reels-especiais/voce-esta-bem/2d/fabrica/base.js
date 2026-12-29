// Ferramentas comuns: caneta, paletas e grupos. Coordenadas da imagem do Flow (1438 x 2576).
import * as T from '/toon.js';
export const W = 1080, H = 1920, K = W / 1438;
export const PALETAS = {
  toon: { tinta: '#12141c', teto: '#2f4156', parede: '#46607a', lado: '#3b5168', chao: '#293a4d', movel: '#3f566e', sombra: '#33475c', claro: '#5d7690',
    papel: '#e9f0fa', pele: '#f3c3a8', peleS: '#cf9c88', cabelo: '#5c4333', cabeloS: '#463226', camisa: '#c9dbec', camisaS: '#a5bbd0', flanela: '#6b7f92', xadrez: '#3f5061',
    fone: '#3a4654', foneC: '#6d7f92', cao: '#c98a45', caoS: '#a56c32', mesa: '#536a82', mesaS: '#3f5369', lencol: '#3b5272', violao: '#80858a' },
  pontos: { tinta: '#1b2550', teto: '#5f7fd0', parede: '#a9bfe8', lado: '#7f9ce0', chao: '#4a66b8', movel: '#7f9ce0', sombra: '#5f7fd0', claro: '#cfdcf3',
    papel: '#fff8e6', pele: '#ffd2b0', peleS: '#f2a58c', cabelo: '#8a4b2c', cabeloS: '#6b3620', camisa: '#fff3d6', camisaS: '#ecd9ae', flanela: '#e8574e', xadrez: '#1b2550',
    fone: '#1b2550', foneC: '#f4b92f', cao: '#f0a03c', caoS: '#cf7a26', mesa: '#f0d9a4', mesaS: '#d9b878', lencol: '#4a66b8', violao: '#f4b92f' },
  papel: { tinta: '#2b2219', teto: '#33475c', parede: '#5b7a94', lado: '#4a667e', chao: '#3a4d5f', movel: '#486279', sombra: '#3b5266', claro: '#86a0b5',
    papel: '#f1e8d2', pele: '#f0c4a4', peleS: '#d49c80', cabelo: '#6a4a34', cabeloS: '#523826', camisa: '#e6e4d6', camisaS: '#c9c6b4', flanela: '#a8483a', xadrez: '#5c241e',
    fone: '#39434e', foneC: '#8796a3', cao: '#cd8f4a', caoS: '#a86f34', mesa: '#a67c52', mesaS: '#805c3a', lencol: '#6e93b6', violao: '#d2a463' },
};
export const est = { nome: 'toon', C: PALETAS.toon, tela: null, lw: 6.5 };
export const C = new Proxy({}, { get: (_, k) => est.C[k] });
const op = o => ({ line: est.C.tinta, lw: est.lw, ...o });
export const f = (pts, fill, o = {}) => grossa(T.shape(pts, op({ fill, ...o })), o);
function grossa(P, o) { // manga: segunda passada deslocada, linha fina de um lado e grossa do outro
  if (est.nome === 'manga') { T.g.save(); T.g.setTransform(1, 0, 0, 1, 1.8, 2.6); T.g.lineWidth = (o.lw ?? est.lw) * .8; T.g.lineJoin = 'round'; T.g.strokeStyle = est.C.tinta; T.g.stroke(P); T.g.restore(); }
  return P;
}
export const cor = (pts, fill, o = {}) => T.fillOnly(pts, fill, o);
export const risco = (pts, o = {}) => T.shape(pts, op({ closed: false, ...o }));
export const S = (p, fechado = true) => T.spline(p, fechado);
export const esp = p => p.map(([x, y]) => [1480 - x, y]); // espelho em torno do Bruno
export const girar = (x, y, a, fn) => { T.push(); T.translate(x, y); T.rotate(a); fn(); T.pop(); };

const nova = () => Object.assign(document.createElement('canvas'), { width: W, height: H });
function recorte(l, alto) { // borda de cartolina + sombra da peca de papel
  const s = nova(), c = s.getContext('2d');
  for (let i = 0; i < 20; i++) c.drawImage(l, Math.cos(i / 20 * 6.283) * 5, Math.sin(i / 20 * 6.283) * 5);
  c.globalCompositeOperation = 'source-in'; c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, W, H);
  const g = est.tela.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0);
  g.save(); g.shadowColor = 'rgba(20,14,8,.55)'; g.shadowBlur = 5 + alto; g.shadowOffsetX = alto * .6; g.shadowOffsetY = alto; g.drawImage(s, 0, 0); g.restore();
  g.drawImage(l, 0, 0);
}
export function grupo(fn, { alto = 5, solto = true } = {}) {
  const l = est.nome === 'papel' && solto ? nova() : est.tela;
  T.init(l); T.push(); T.scale(K); fn(); T.pop();
  if (l !== est.tela) recorte(l, alto);
  T.init(est.tela);
}
