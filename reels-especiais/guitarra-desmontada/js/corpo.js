// Corpo (acabamento sunburst), escudo e tampa traseira.
import * as THREE from "three";
import { M, malha, grupo, curva, forma, retangulo, bloco, cil } from "./base.js";

const CORPO = curva([[1.15, 9.9], [1.6, 8.9], [2.5, 8.5], [3.4, 9.3], [4.3, 10.4], [5.2, 10.5], [5.6, 9.4], [5.3, 7.7], [4.6, 5.8], [4.4, 3.9],
  [4.95, 1.7], [6.1, -0.6], [6.45, -2.6], [5.9, -4.5], [4.2, -5.8], [1.6, -6.25], [-1.6, -6.2], [-4.2, -5.5], [-5.95, -3.8], [-6.45, -1.6],
  [-6.05, 0.7], [-5.0, 2.9], [-4.55, 4.9], [-4.95, 7.2], [-5.85, 9.4], [-5.8, 11.2], [-5.0, 12.1], [-4.0, 11.7], [-2.9, 10.6], [-1.8, 10.0], [-1.15, 10.3]]);
export const CAPTADORES = [[0, 6.0, 0], [0, 3.9, 0], [0, 1.75, 0.17]];
const ESP = 1.75, REC = 0.75;

function pintura() {
  const N = 1400, c = document.createElement("canvas"); c.width = c.height = N;
  const x = c.getContext("2d"), k = N / 20;
  const traco = () => { x.beginPath(); CORPO.forEach((p, i) => x[i ? "lineTo" : "moveTo"](p.x * k, p.y * k)); x.closePath(); };
  x.translate(N / 2, N / 2 - 3 * k);
  x.fillStyle = "#e0912f"; x.fillRect(-N, -N, 2 * N, 2 * N);
  // Veios da madeira, sempre iguais (sem sorteio)
  for (let i = -110; i < 110; i++) {
    x.strokeStyle = `rgba(96,42,8,${0.06 + 0.09 * Math.abs(Math.sin(i * 12.9898))})`;
    x.lineWidth = 1 + 3 * Math.abs(Math.sin(i * 4.1));
    x.beginPath();
    for (let y = -8; y <= 14; y += 0.5) x.lineTo((i * 0.075 + 0.22 * Math.sin(y * 0.35 + i * 0.05)) * k, y * k);
    x.stroke();
  }
  for (const [cor, larg, borr] of [["rgba(150,30,12,.85)", 4.6, 46], ["rgba(60,14,6,.9)", 2.7, 34], ["#170d08", 1.3, 20]]) {
    x.filter = `blur(${borr}px)`; x.strokeStyle = cor; x.lineWidth = larg * k; traco(); x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 8;
  return t;
}
function uvPlana(g) {
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 20 + 0.5, (p.getY(i) - 3) / 20 + 0.5);
  return g;
}
function achata(g, z, acima) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (acima ? p.getZ(i) > z : p.getZ(i) < z) p.setZ(i, z);
  return g;
}

export function corpo() {
  const topo = forma(CORPO);
  // Cavidades: captadores, controles, ponte e encaixe do braço
  topo.holes.push(new THREE.Path(retangulo(3.5, 6.1, 0.3, 0, 3.95)),
    new THREE.Path(curva([[2.2, 1.6], [3.5, 2.6], [4.1, 1.2], [5.0, -1.2], [5.1, -3.0], [4.2, -3.1], [3.2, -1.6]], 60)),
    new THREE.Path(retangulo(2.9, 1.1, 0.12, 0, -0.35)), new THREE.Path(retangulo(2.2, 2.3, 0.15, 0, 8.45)));
  const face = new THREE.MeshPhysicalMaterial({ map: pintura(), roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.08 });
  const base = achata(bloco(forma(CORPO), ESP, 0.16), ESP - REC, true);
  const frente = achata(bloco(topo, ESP, 0.16), ESP - REC, false);
  const fundo = malha(new THREE.ShapeGeometry(forma(retangulo(9.5, 14.5, 1, 0, 2.6))), M.miolo, 0, 0, -REC + 0.01);
  fundo.geometry = new THREE.ShapeGeometry([retangulo(3.6, 6.2, 0.3, 0, 3.95), retangulo(3, 1.2, 0.1, 0, -0.35), retangulo(2.2, 2.3, 0.1, 0, 8.45),
    curva([[2.2, 1.6], [3.5, 2.6], [4.1, 1.2], [5.0, -1.2], [5.1, -3.0], [4.2, -3.1], [3.2, -1.6]], 60)].map(forma));
  return grupo(malha(base, [M.lados, M.lados], 0, 0, -ESP), malha(uvPlana(frente), [face, M.lados], 0, 0, -ESP), fundo);
}

export function escudo() {
  const f = forma(curva([[1.2, 8.0], [2.4, 7.7], [3.5, 8.5], [4.4, 9.6], [5.05, 9.2], [4.6, 7.7], [4.0, 5.8], [3.85, 3.9], [4.35, 1.8], [5.4, -0.6], [5.75, -2.5],
    [5.2, -3.9], [4.2, -3.8], [3.1, -2.5], [2.3, -0.9], [1.85, 0.7], [0.9, 0.85], [-0.9, 0.85], [-1.9, 1.1], [-2.7, 2.6], [-3.3, 4.6], [-4.0, 6.9],
    [-4.9, 9.2], [-4.9, 10.6], [-4.2, 10.7], [-3.0, 9.6], [-1.9, 8.9], [-1.2, 8.8], [-1.16, 7.45], [1.16, 7.45]], 320));
  for (const [x, y, a] of CAPTADORES) f.holes.push(new THREE.Path(retangulo(3.12, 0.82, 0.4, x, y, a)));
  const g = grupo(malha(bloco(f, 0.05, 0.01), M.branco), malha(bloco(f, 0.035, 0.005), M.preto, 0, 0, 0.05), malha(bloco(f, 0.06, 0.03), M.branco, 0, 0, 0.085));
  for (const [x, y] of [[-4.5, 10.2], [-4.2, 7.9], [-3.2, 4.9], [-2.1, 1.7], [4.6, 9.0], [3.85, 6.2], [3.75, 2.9], [5.3, -2.0], [4.75, -3.5], [2.45, -0.8], [1.7, 7.95]])
    g.add(malha(cil(0.11, 0.05, 20, 0.08), M.cromo, x, y, 0.14));
  return g;
}
export function tampa() {
  const f = forma(retangulo(3.9, 6, 0.4, 0, 1.6));
  return grupo(malha(bloco(f, 0.1, 0.03), M.branco, 0, 0, -ESP - 0.1));
}
