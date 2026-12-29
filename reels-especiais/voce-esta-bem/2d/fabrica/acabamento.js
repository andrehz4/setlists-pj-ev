// Acabamentos: reticula de impressao, papel impresso e fibra de cartolina.
import { W, H } from './base.js';
const sorte = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export function pontos(g, { cor, passo, ang, d, y0 = 0, y1 = H }) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.beginPath(); g.rect(0, y0, W, y1 - y0); g.clip(); g.beginPath();
  const c = Math.cos(ang), s = Math.sin(ang), n = Math.ceil(2300 / passo);
  for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) {
    const x = W / 2 + (i * c - j * s) * passo, y = H / 2 + (i * s + j * c) * passo;
    if (x < -20 || y < y0 - 20 || x > W + 20 || y > y1 + 20) continue;
    const r = Math.min(.62, d(x, y) * .62) * passo; if (r > 1) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.3); }
  }
  g.globalAlpha = .75; g.fillStyle = cor; g.fill(); g.restore();
}
function textura(g, forca, quente, modo) {
  const l = Object.assign(document.createElement('canvas'), { width: W, height: H }), c = l.getContext('2d'), im = c.createImageData(W, H), r = sorte(77);
  for (let i = 0; i < im.data.length; i += 4) { const v = 255 - r() * forca; im.data[i] = v; im.data[i + 1] = v - quente * .5; im.data[i + 2] = v - quente; im.data[i + 3] = 255; }
  c.putImageData(im, 0, 0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = modo; g.drawImage(l, 0, 0); g.restore();
}
export function impresso(g) {
  textura(g, 34, 22, 'multiply'); const r = sorte(5); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < 1500; i++) { g.fillStyle = r() > .3 ? 'rgba(255,248,230,.75)' : 'rgba(27,37,80,.5)'; g.beginPath(); g.arc(r() * W, r() * H, r() * 1.9, 0, 6.3); g.fill(); }
  const v = g.createRadialGradient(W / 2, H / 2, 700, W / 2, H / 2, 1200); v.addColorStop(0, 'rgba(120,80,30,0)'); v.addColorStop(1, 'rgba(120,80,30,.28)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
}
export function fibra(g) {
  textura(g, 40, 10, 'multiply'); const r = sorte(9); g.setTransform(1, 0, 0, 1, 0, 0); g.lineWidth = 1;
  for (let i = 0; i < 2600; i++) { const x = r() * W, y = r() * H, a = r() * 6.3, n = 8 + r() * 22; g.strokeStyle = r() > .5 ? 'rgba(255,250,235,.16)' : 'rgba(40,25,10,.14)'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * n, y + Math.sin(a) * n, x + Math.cos(a + .5) * n * 1.6, y + Math.sin(a + .5) * n * 1.6); g.stroke(); }
}
