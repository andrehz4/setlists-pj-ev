// Acabamento manga colorido: tom de pontinhos, linha dupla de caneta G, hachura e moldura de pagina.
import * as T from '/toon.js';
import { W, H, est, risco, cor, S, f, grupo } from './base.js';
const TINTA = '#121212';
export function tom(fundo, cobre = .3, cel = 7) { // pontinhos a 45 graus sobre a cor
  const n = cel * 2, c = Object.assign(document.createElement('canvas'), { width: n, height: n }), g = c.getContext('2d');
  g.fillStyle = fundo; g.fillRect(0, 0, n, n); g.fillStyle = TINTA; const r = cel * Math.sqrt(cobre * 2 / 3.14159);
  for (const [x, y] of [[0, 0], [n, 0], [0, n], [n, n], [cel, cel]]) { g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); }
  return g.createPattern(c, 'repeat');
}
export const paletaManga = () => ({ tinta: TINTA, teto: tom('#4f86a8', .42), parede: '#8fc3da', lado: '#6ba6c4', chao: tom('#3f6f92', .4), movel: '#5e9abb', sombra: tom('#4f86a8', .34), claro: '#dcebf0',
  papel: '#fbf8ef', pele: '#ffdcc2', peleS: tom('#f3b195', .13, 5), cabelo: '#1b1a24', cabeloS: '#0d0d12', camisa: '#fbf8ef', camisaS: tom('#e2ded2', .16, 5), flanela: '#e23b2e', xadrez: '#5e0f12',
  fone: '#23242c', foneC: '#f2b632', cao: '#f0a44a', caoS: tom('#d9822c', .2, 5), mesa: '#e6b678', mesaS: tom('#cd955a', .22), lencol: '#4c7fb5', violao: '#f2b632' });
export const detalhes = () => grupo(() => {
  for (const s of [1, -1]) { const m = p => s > 0 ? p : p.map(([x, y]) => [1480 - x, y]);
    cor(T.ell(s > 0 ? 645 : 835, 1262, 17, 30), TINTA); cor(T.ell(s > 0 ? 640 : 830, 1250, 6, 9), '#fff');
    risco(S(m([[618, 1238], [645, 1224], [672, 1234]]), false), { lw: 6 });
    for (let i = 0; i < 4; i++) risco(m([[606 + i * 17, 1338], [596 + i * 17, 1362]]), { lw: 2 });
    for (let i = 0; i < 7; i++) risco(m([[520 + i * 5, 1640 + i * 34], [556 + i * 4, 1622 + i * 34]]), { lw: 2 }); }
  for (const p of [[[590, 1096], [640, 1046], [712, 1024], [700, 1042], [650, 1062], [610, 1108]], [[800, 1026], [860, 1048], [902, 1096], [880, 1086], [848, 1062], [796, 1042]]]) cor(S(p), '#7fa6d8');
  for (const p of [[[640, 1090], [664, 1050], [700, 1030]], [[740, 1096], [738, 1050], [748, 1020]], [[840, 1136], [838, 1080], [812, 1036]], [[890, 1150], [888, 1100], [862, 1056]]]) risco(S(p, false), { lw: 2.4, line: '#6d8fbd' });
}, { solto: false });
export function pagina(g) { // margem do papel e quadro inclinado
  const q = [[30, 34], [1052, 22], [1050, 1892], [28, 1884]]; g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#f3f0e8'; g.beginPath(); g.rect(0, 0, W, H); g.moveTo(...q[0]); for (const p of [q[3], q[2], q[1]]) g.lineTo(...p); g.closePath(); g.fill('evenodd');
  g.strokeStyle = TINTA; g.lineWidth = 9; g.lineJoin = 'miter'; g.beginPath(); q.forEach(p => g.lineTo(...p)); g.closePath(); g.stroke();
}
