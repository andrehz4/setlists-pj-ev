// Braço, escala, tensor e tarraxas.
import * as THREE from "three";
import { M, malha, grupo, curva, forma, retangulo, bloco, cil, vareta } from "./base.js";

const Y0 = 7.45, Y1 = 25.5;
export const larg = (y) => 2.2 - (0.55 * (y - Y0)) / (Y1 - Y0);
const MAO = curva([[-0.83, 25.4], [-0.95, 26.0], [-1.4, 26.5], [-1.52, 27.3], [-1.5, 29], [-1.5, 31], [-1.42, 32.4], [-0.9, 33.1], [0, 33.3], [0.8, 32.8], [1.1, 31.9], [0.95, 30.8],
  [0.85, 29.4], [0.95, 28.0], [1.15, 27.0], [0.95, 26.1], [0.83, 25.4], [0.4, 25.3], [-0.4, 25.3]], 200);
export const POSTES = [0, 1, 2, 3, 4, 5].map((i) => [-1.05 + i * 0.03, 27.5 + i * 0.95]);

export function braco() {
  const pos = [], idx = [], NY = 60, NA = 28;
  for (let j = 0; j <= NY; j++) {
    const y = Y0 + ((Y1 + 0.5 - Y0) * j) / NY, w = larg(Math.min(y, Y1)) / 2;
    const q = THREE.MathUtils.smoothstep(y, 9.5, 11.5), e = 0.35 + 0.5 * q; // base quadrada, depois perfil em D
    for (let i = 0; i <= NA; i++) {
      const a = (Math.PI * i) / NA, c = Math.cos(a), s = Math.sin(a);
      pos.push(Math.sign(c) * Math.abs(c) ** e * w, y, -(s ** e) * 0.68);
    }
  }
  for (let j = 0; j < NY; j++) for (let i = 0; i < NA; i++) {
    const a = j * (NA + 1) + i, b = a + NA + 1;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const mat = M.braco.clone(); mat.side = THREE.DoubleSide;
  const plano = (a, b) => [[-larg(a) / 2, a], [larg(a) / 2, a], [larg(b) / 2, b], [-larg(b) / 2, b]].map((p) => new THREE.Vector2(...p));
  const face = forma(plano(Y0, Y1)); face.holes.push(new THREE.Path(retangulo(0.3, 17.2, 0.1, 0, 16.6)));
  const calco = malha(new THREE.ShapeGeometry(forma(retangulo(2.15, 0.64, 0.05))).rotateX(Math.PI / 2), mat, 0, Y0 + 0.01, -0.33);
  return grupo(malha(g, mat), malha(new THREE.ShapeGeometry(face), mat), calco,
    malha(new THREE.PlaneGeometry(0.3, 17.2), M.miolo, 0, 16.6, -0.2), malha(bloco(forma(MAO), 0.55, 0.07), M.braco, 0, 0, -0.6), nome());
}
// Estrelas dos estados no lugar das bolinhas
const estrela = (R) => forma([...Array(10)].map((_, i) => new THREE.Vector2(Math.sin((i * Math.PI) / 5) * (i % 2 ? R * 0.42 : R), Math.cos((i * Math.PI) / 5) * (i % 2 ? R * 0.42 : R))));
function nome() { // logotipo pequeno na mão, escrito ao longo dela
  const c = document.createElement("canvas"); c.width = 1024; c.height = 200; const x = c.getContext("2d");
  x.font = "900 150px Arial Black, sans-serif"; x.textBaseline = "middle"; x.lineWidth = 10; x.lineJoin = "round"; x.strokeStyle = "#ffd21f";
  x.strokeText("BRAZILCASTER", 20, 104, 984); x.fillStyle = "#0a4a22"; x.fillText("BRAZILCASTER", 20, 104, 984);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = malha(new THREE.PlaneGeometry(3.6, 0.7), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.4 }), 0.35, 29.6, -0.04);
  m.rotation.z = Math.PI / 2; m.castShadow = false; m.userData.so = "br"; return m;
}
export function escala() {
  const w0 = larg(Y0) / 2, w1 = larg(Y1) / 2;
  const g = grupo(malha(bloco(forma([[-w0, Y0], [w0, Y0], [w1, Y1], [-w1, Y1]].map((p) => new THREE.Vector2(...p))), 0.22, 0.03), M.escala));
  const casa = (n) => Y1 - 25.5 * (1 - 2 ** (-n / 12));
  for (let n = 1; n <= 21; n++) g.add(vareta([-larg(casa(n)) / 2, casa(n), 0.22], [larg(casa(n)) / 2, casa(n), 0.22], 0.045, M.cromo));
  for (const n of [3, 5, 7, 9, 12, 15, 17, 19, 21]) for (const x of n === 12 ? [-0.45, 0.45] : [0])
    for (const [so, geo] of [["br", bloco(estrela(n > 12 ? 0.24 : 0.34), 0.03, 0.004)], ["orig", cil(0.125, 0.03)]]) {
      const m = malha(geo, M.branco, x, (casa(n) + casa(n - 1)) / 2, 0.205); m.userData.so = so; g.add(m);
    }
  g.add(malha(bloco(forma(retangulo(1.68, 0.15, 0.03, 0, Y1 + 0.06)), 0.34, 0.03), M.branco));
  return g;
}
export function tensor() {
  return grupo(vareta([0, 8.0, 0], [0, 25.2, 0], 0.095, M.aco), vareta([0, 7.6, 0], [0, 8.3, 0], 0.16, M.latao), vareta([0, 24.8, 0], [0, 25.3, 0], 0.16, M.latao));
}
export function tarraxas() {
  return POSTES.map(([x, y]) => {
    const botao = malha(new THREE.SphereGeometry(0.3, 28, 18), M.cromo, -2.5, y, -0.8); botao.scale.set(0.75, 1.15, 0.45);
    return grupo(malha(cil(0.1, 1.0, 24), M.cromo, x, y, -0.5), malha(cil(0.2, 0.06, 6), M.cromo, x, y, -0.05),
      malha(bloco(forma(retangulo(0.75, 0.8, 0.12, x, y)), 0.35, 0.06), M.cromo, 0, 0, -0.96), vareta([x, y, -0.8], [-2.4, y, -0.8], 0.06, M.aco), botao);
  });
}
