// Captadores, ponte, molas, botões, elétrica e cordas.
import * as THREE from "three";
import { M, malha, grupo, forma, retangulo, bloco, cil, vareta, mola } from "./base.js";
import { POSTES } from "./braco.js";

export const xCorda = (i, y) => (i - 2.5) * (0.42 - (0.135 * y) / 25.5);
const POLOS = [0, 1, 2, 3, 4, 5].map((i) => (i - 2.5) * 0.4);

// Captador de bobina simples, separado em capa, ímãs, bobina e base
export function captador([x, y, ang]) {
  const f = forma(retangulo(3.04, 0.74, 0.36)), furos = POLOS.map((p) => new THREE.Path(retangulo(0.21, 0.21, 0.1, p, 0)));
  const topo = forma(retangulo(3.04, 0.74, 0.36)); topo.holes.push(...furos);
  const parede = forma(retangulo(3.04, 0.74, 0.36)); parede.holes.push(new THREE.Path(retangulo(2.88, 0.58, 0.28)));
  const capa = grupo(malha(bloco(parede, 0.6, 0.02), M.creme, 0, 0, -0.35), malha(bloco(topo, 0.1, 0.03), M.creme, 0, 0, 0.2));
  const imas = grupo(...POLOS.map((p) => malha(cil(0.095, 0.82, 28), M.ima, p, 0, -0.47)));
  const bobina = grupo();
  for (let i = 0; i < 15; i++) { // camadas de fio
    const l = forma(retangulo(2.82, 0.54, 0.26)); l.holes.push(...POLOS.map((p) => new THREE.Path(retangulo(0.2, 0.2, 0.099, p, 0))));
    bobina.add(malha(bloco(l, 0.034, 0.015), M.cobre, 0, 0, -0.38 + i * 0.034));
  }
  const base = grupo(malha(bloco(forma(retangulo(3.35, 0.95, 0.3)), 0.07, 0.02), M.fibra, 0, 0, -0.47),
    vareta([-0.6, -0.3, -0.5], [-0.75, -0.7, -1.0], 0.03, M.branco), vareta([-0.4, -0.3, -0.5], [-0.5, -0.75, -1.0], 0.03, M.preto));
  const g = grupo(base, bobina, imas, capa);
  g.position.set(x, y, 0.2); g.rotation.z = ang; g.partes = { base, bobina, imas, capa };
  return g;
}
export function ponte() {
  const g = grupo(malha(bloco(forma(retangulo(3.1, 1.5, 0.1, 0, -0.45)), 0.1, 0.03), M.cromo, 0, 0, 0.04),
    malha(bloco(forma(retangulo(2.7, 0.42, 0.04, 0, -0.4)), 1.45, 0.03), M.aco, 0, 0, -1.42));
  for (let i = 0; i < 6; i++) {
    const x = xCorda(i, 0);
    g.add(malha(bloco(forma(retangulo(0.38, 0.75, 0.06, x, -0.2)), 0.22, 0.05), M.cromo, 0, 0, 0.18), vareta([x, -0.55, 0.24], [x, -1.15, 0.24], 0.045, M.aco), malha(cil(0.07, 0.12, 16), M.latao, x, 0.62 - 0.35, 0.1));
  }
  const alav = new THREE.CatmullRomCurve3([[1.35, -0.5, 0.1], [1.4, -0.5, 0.75], [1.7, 0.1, 1.15], [2.3, 1.7, 1.35], [2.7, 3.6, 1.3]].map((p) => new THREE.Vector3(...p)));
  g.add(malha(new THREE.TubeGeometry(alav, 50, 0.085, 14), M.cromo), malha(new THREE.CapsuleGeometry(0.16, 0.6, 8, 20), M.creme, 2.76, 3.85, 1.3));
  return g;
}
export function molas() {
  const g = grupo(malha(bloco(forma(retangulo(2.3, 0.45, 0.06, 0, 4.0)), 0.12, 0.03), M.aco, 0, 0, -1.5));
  for (const x of [-0.8, -0.4, 0, 0.4, 0.8]) { const m = mola(0, 3.8, 0.14, 20, M.cromo); m.position.set(x, 0, -1.45); g.add(m); }
  return g;
}
export const CONTROLES = [[3.55, 0.1], [4.25, -1.3], [4.75, -2.75]];
export function botoes() {
  const g = grupo(...CONTROLES.map(([x, y]) => grupo(malha(cil(0.48, 0.16, 48, 0.42), M.branco, x, y, 0.18), malha(cil(0.36, 0.4, 24, 0.3), M.branco, x, y, 0.3), malha(cil(0.31, 0.02, 24), M.creme, x, y, 0.7))));
  const ch = malha(bloco(forma(retangulo(0.2, 0.36, 0.08)), 0.5, 0.05), M.branco, 3.0, 1.75, 0.2); ch.rotation.set(0.25, 0, -0.5);
  g.add(ch);
  return g;
}
export function eletrica() {
  const g = grupo(...CONTROLES.map(([x, y]) => grupo(malha(cil(0.45, 0.4, 40), M.aco, x, y, -0.6), malha(cil(0.14, 0.4, 20), M.latao, x, y, -0.2))));
  const chave = malha(bloco(forma(retangulo(0.45, 1.6, 0.05)), 0.5, 0.03), M.verde, 3.0, 1.6, -0.65); chave.rotation.z = -0.5;
  const fio = (pts, m) => malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 40, 0.035, 8), m);
  g.add(chave, malha(cil(0.24, 0.14, 28), M.vermelho, 3.95, -0.6, -0.72), fio([[3.0, 1.1, -0.6], [2.8, 0.4, -0.8], [3.3, 0, -0.7], [3.55, 0.1, -0.62]], M.branco),
    fio([[3.6, 0.1, -0.62], [4.5, -0.3, -0.85], [4.3, -1.3, -0.62]], M.preto), fio([[4.3, -1.4, -0.62], [5.0, -2, -0.85], [4.75, -2.7, -0.62]], M.branco));
  return g;
}
export function saida() {
  const p = malha(bloco(forma(retangulo(1.05, 1.9, 0.5)), 0.12, 0.05), M.cromo, 3.3, -4.55, 0); p.rotation.z = -1.15; // plugue do cabo
  const f = malha(cil(0.24, 0.05, 28), M.preto, 3.3, -4.55, 0.09);
  return grupo(p, f);
}
// Cordas em segmentos para poder vibrar na cena do captador
export function cordas() {
  const N = 200;
  const g = grupo(...POSTES.map(([px, py], i) => {
    const r = 0.042 - i * 0.005, geo = new THREE.CylinderGeometry(r, r, 25.6, 8, N).translate(0, 12.7, 0);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) p.setX(k, p.getX(k) + xCorda(i, p.getY(k)));
    const m = malha(geo, i < 3 ? M.latao : M.cromo, 0, 0, 0.42); m.repouso = Float32Array.from(p.array);
    return grupo(m, vareta([xCorda(i, 25.5), 25.5, 0.42], [px + 0.1, py, 0.15], r, i < 3 ? M.latao : M.cromo));
  }));
  g.vibrar = (amp, t) => g.children.forEach((c, i) => {
    const m = c.children[0], p = m.geometry.attributes.position;
    for (let k = 0; k < p.count; k++) p.setX(k, m.repouso[k * 3] + amp * Math.sin((Math.PI * Math.max(0, p.getY(k))) / 25.5) * Math.sin(t * (58 + i * 9) + i));
    p.needsUpdate = true;
  });
  return g;
}
