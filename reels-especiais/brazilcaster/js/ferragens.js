// Captador do braço, ponte com o segundo captador, placa de controles, placa traseira e cordas.
import * as THREE from "three";
import { M, malha, grupo, forma, retangulo, bloco, cil, vareta } from "./base.js";
import { POSTES } from "./braco.js";

const xCorda = (i, y) => (i - 2.5) * (0.42 - (0.135 * y) / 25.5), seis = [0, 1, 2, 3, 4, 5];
const fio = (pts, m) => malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 40, 0.035, 8), m);

export function captador() {
  return grupo(malha(bloco(forma(retangulo(3.2, 1.25, 0.18)), 0.75, 0.06), M.preto, 0, 5.95, -0.45), ...seis.map((i) => malha(cil(0.1, 0.06, 20), M.cromo, xCorda(i, 5.95), 5.95, 0.28)),
    fio([[-0.5, 5.6, -0.4], [-0.7, 5.0, -0.8], [-0.2, 4.4, -0.9]], M.branco), fio([[-0.3, 5.6, -0.4], [-0.4, 5.1, -0.8], [0.1, 4.6, -1]], M.preto));
}
export function ponte() {
  const pl = forma(retangulo(3.2, 3.3, 0.12, 0, 0.75)); pl.holes.push(new THREE.Path(retangulo(2.85, 0.72, 0.3, 0, 1.45, 0.17)));
  const cap = grupo(malha(bloco(forma(retangulo(2.75, 0.62, 0.3)), 0.7, 0.04), M.preto), ...seis.map((i) => malha(cil(0.095, 0.03, 20), M.ima, (i - 2.5) * 0.4, 0, 0.7)));
  cap.position.set(0, 1.45, -0.5); cap.rotation.z = 0.17;
  const g = grupo(malha(bloco(pl, 0.09, 0.025), M.cromo, 0, 0, 0.01), cap);
  for (const i of seis) { const x = xCorda(i, 0); g.add(malha(bloco(forma(retangulo(0.37, 0.72, 0.05, x, -0.05)), 0.24, 0.05), M.cromo, 0, 0, 0.12), vareta([x, -0.4, 0.22], [x, -0.85, 0.22], 0.045, M.aco)); }
  g.add(malha(bloco(forma(retangulo(3.2, 0.09, 0.03, 0, -0.86)), 0.36, 0.02), M.cromo));
  return g;
}
export function controles() {
  const g = grupo(malha(bloco(forma(retangulo(1.2, 6.2, 0.58, 3.35, -1.2)), 0.08, 0.025), M.cromo, 0, 0, 0.01));
  for (const y of [-1.3, -3.2]) g.add(malha(cil(0.37, 0.62, 48, 0.35), M.cromo, 3.35, y, 0.12), malha(cil(0.43, 0.4, 36), M.aco, 3.35, y, -0.55), malha(cil(0.13, 0.3, 16), M.latao, 3.35, y, -0.2));
  const ch = malha(bloco(forma(retangulo(0.16, 0.16, 0.07)), 0.55, 0.03), M.aco, 3.35, 0.7, 0.05); ch.rotation.x = -0.35;
  g.add(ch, malha(cil(0.16, 0.26, 24, 0.12), M.preto, 3.35, 0.9, 0.52), malha(bloco(forma(retangulo(0.5, 1.5, 0.05, 3.35, 0.7)), 0.4, 0.03), M.verde, 0, 0, -0.5),
    fio([[3.4, 0, -0.4], [3.7, -0.6, -0.75], [3.35, -1.2, -0.56]], M.branco), fio([[3.3, -1.4, -0.56], [3.0, -2.2, -0.8], [3.35, -3.1, -0.56]], M.preto));
  return g;
}
export function placa() {
  const g = grupo(malha(bloco(forma(retangulo(2.0, 2.5, 0.2, 0, 8.6)), 0.08, 0.02), M.cromo, 0, 0, -1.83));
  for (const [x, y] of [[-0.7, 7.7], [0.7, 7.7], [-0.7, 9.5], [0.7, 9.5]]) g.add(malha(cil(0.15, 0.07, 20), M.aco, x, y, -1.89), malha(cil(0.07, 1.4, 12), M.aco, x, y, -1.8));
  return g;
}
export function cordas() {
  return grupo(...POSTES.map(([px, py], i) => {
    const r = 0.042 - i * 0.005, m = i < 3 ? M.latao : M.cromo;
    return grupo(vareta([xCorda(i, 0), -0.1, 0.42], [xCorda(i, 25.5), 25.5, 0.42], r, m), vareta([xCorda(i, 25.5), 25.5, 0.42], [px + 0.1, py, 0.15], r, m));
  }));
}
