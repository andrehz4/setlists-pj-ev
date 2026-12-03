// Materiais e formas básicas. Unidade = polegada; y=0 na ponte, pestana em y=25.5, frente = +z.
import * as THREE from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

const std = (color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
export const M = {
  cromo: std(0xd9dade, 0.16, 1), aco: std(0xb8b8bc, 0.32, 1), latao: std(0xc09a52, 0.3, 1),
  cobre: std(0xc4662c, 0.36, 0.85), ima: std(0x8e9096, 0.4, 0.9), preto: std(0x15110f, 0.45),
  fibra: std(0x26211d, 0.8), branco: std(0xd9d0b8, 0.35), creme: std(0xcdbf95, 0.4),
  braco: std(0xb97716, 0.4), escala: std(0x3a2118, 0.55), miolo: std(0x6b4526, 0.8),
  verde: std(0x2f6b4a, 0.5), vermelho: std(0xa52a2a, 0.5),
  lados: new THREE.MeshPhysicalMaterial({ color: 0x170d08, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 }),
};

export function malha(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
  return m;
}
// Guarda o material da versão "original" (a Telecaster do Eddie) para a troca feita em cena.js
export const original = (m, mat) => { m.userData.mats = [m.material, mat]; return m; };
export const grupo = (...f) => { const g = new THREE.Group(); g.add(...f); return g; };
export const curva = (pts, n = 260, tensao = 0.5) =>
  new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "centripetal", tensao)
    .getPoints(n).slice(0, -1).map((p) => new THREE.Vector2(p.x, p.y));
export const forma = (pts) => new THREE.Shape(pts);

export function retangulo(l, a, r, cx = 0, cy = 0, ang = 0) {
  const pts = [];
  for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]])
    for (let i = 0; i <= 10; i++) {
      const t = ((a0 + i * 9) * Math.PI) / 180;
      const x = sx * (l / 2 - r) + Math.cos(t) * r, y = sy * (a / 2 - r) + Math.sin(t) * r;
      pts.push(new THREE.Vector2(cx + x * Math.cos(ang) - y * Math.sin(ang), cy + x * Math.sin(ang) + y * Math.cos(ang)));
    }
  return pts;
}
// Extrusão de z=0 até z=h, com chanfro b por dentro da altura.
export function bloco(shape, h, b = 0.04) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: h - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 4, curveSegments: 24 });
  g.translate(0, 0, b);
  const c = toCreasedNormals(g, 0.6), p = c.attributes.position, n = c.attributes.normal;
  // Faces planas ficam planas de verdade: sem isto o metal espelhado sai facetado
  for (let i = 0; i < p.count; i += 3) {
    const z = p.getZ(i);
    if (Math.abs(z - p.getZ(i + 1)) < 1e-5 && Math.abs(z - p.getZ(i + 2)) < 1e-5) for (let k = 0; k < 3; k++) n.setXYZ(i + k, 0, 0, z > h / 2 ? 1 : -1);
  }
  return c;
}
// Cilindro com eixo em z (padrão) ou entre dois pontos.
export function cil(r, h, seg = 36, r2 = r) {
  return new THREE.CylinderGeometry(r2, r, h, seg).rotateX(Math.PI / 2).translate(0, 0, h / 2);
}
export function vareta(a, b, r, mat) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const m = malha(new THREE.CylinderGeometry(r, r, d.length(), 10), mat);
  m.position.copy(A).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
}
export function mola(y0, y1, r, voltas, mat) {
  const pts = [];
  for (let i = 0; i <= voltas * 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, y0 + ((y1 - y0) * i) / (voltas * 14), Math.sin(a) * r));
  }
  return malha(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), voltas * 14, 0.035, 6), mat);
}
