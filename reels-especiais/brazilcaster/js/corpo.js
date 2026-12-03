// Corpo da Brazilcaster: frente verde com glitter, filete claro, laterais e fundo de pau-brasil. Escudo e símbolo EV.
import * as THREE from "three";
import { M, malha, grupo, curva, forma, retangulo, bloco, cil, original } from "./base.js";

const CORPO = curva([[1.15, 9.3], [1.5, 8.3], [2.4, 7.6], [3.4, 8.0], [4.2, 9.2], [5.0, 9.6], [5.6, 8.9], [5.5, 7.3], [4.85, 5.3], [4.5, 3.5], [4.85, 1.5], [5.75, -0.6], [6.3, -2.5],
  [6.0, -4.4], [4.6, -5.75], [1.8, -6.1], [-1.8, -6.1], [-4.6, -5.75], [-6.0, -4.4], [-6.3, -2.4], [-5.8, -0.4], [-4.9, 1.7], [-4.55, 3.7], [-4.85, 5.8], [-5.5, 7.7], [-5.5, 9.1],
  [-4.7, 10.0], [-3.2, 10.1], [-1.9, 9.75], [-1.15, 9.8]], 340);
const ESP = 1.75, REC = 0.7;
const furos = () => [retangulo(3.3, 1.35, 0.2, 0, 5.95), retangulo(2.9, 0.75, 0.2, 0, 1.45, 0.17), retangulo(0.9, 5.4, 0.3, 3.35, -1.2), retangulo(2.2, 2.3, 0.12, 0, 8.45)];

function glitter(base = [6, 112, 44]) { // flocos com cor e inclinação próprias: cada um brilha num ângulo
  const N = 1024, cor = new Uint8Array(N * N * 4), nor = new Uint8Array(N * N * 4);
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let y = 0; y < N; y += 4) for (let x = 0; x < N; x += 4) {
    const b = r(), k = b > 0.93 ? 1.9 : 0.6 + b * 0.55, nx = (r() - 0.5) * 120, ny = (r() - 0.5) * 120;
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const p = ((y + j) * N + x + i) * 4;
      cor.set([...base.map((v) => Math.min(255, v * k)), 255], p); nor.set([128 + nx, 128 + ny, 225, 255], p);
    }
  }
  const tex = (d, srgb) => { const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.11, 0.11);
    t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  return new THREE.MeshPhysicalMaterial({ map: tex(cor, true), normalMap: tex(nor), metalness: 0.55, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.06 });
}
function pauBrasil() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512; const x = c.getContext("2d");
  x.fillStyle = "#b23c14"; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 150; i++) { x.fillStyle = `rgba(${i % 3 ? "70,14,4" : "226,112,44"},${0.08 + 0.34 * Math.abs(Math.sin(i * 7.7))})`; x.fillRect(0, (i * 197) % 512, 512, 1 + 5 * Math.abs(Math.sin(i * 3.3))); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.1, 0.45); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.3 });
}
export function corpo() {
  const pau = pauBrasil(), verde = glitter(), vazada = () => { const f = forma(CORPO); f.holes.push(...furos().map((p) => new THREE.Path(p))); return f; };
  const preto = glitter([44, 46, 54]), lado = M.lados; // versão original: preto com brilho (Holo Flake)
  return grupo(original(malha(bloco(forma(CORPO), ESP - REC, 0.05), pau, 0, 0, -ESP), lado), original(malha(bloco(vazada(), REC - 0.2, 0.001), pau, 0, 0, -REC), lado),
    malha(bloco(vazada(), 0.08, 0.001), M.branco, 0, 0, -0.2), original(malha(bloco(vazada(), 0.12, 0.04), verde, 0, 0, -0.12), preto),
    malha(new THREE.ShapeGeometry(furos().map(forma)), M.miolo, 0, 0, -REC + 0.01));
}
export const ouro = new THREE.MeshStandardMaterial({ color: 0xffcc4d, metalness: 0.85, roughness: 0.15, envMapIntensity: 2.4, emissive: 0x6b4700, emissiveIntensity: 0.5 });
export function escudo() {
  const f = forma(curva([[1.16, 7.45], [1.75, 7.35], [2.5, 7.05], [3.4, 7.4], [4.2, 8.4], [4.85, 8.6], [4.95, 7.4], [4.3, 5.5], [3.95, 3.7], [3.8, 2.4], [2.9, 2.2], [0, 2.5], [-3.0, 2.6], [-3.5, 2.75],
    [-3.95, 4.4], [-3.75, 6.3], [-2.7, 7.7], [-1.5, 8.2], [-1.17, 8.1], [-1.16, 7.45]], 320));
  f.holes.push(new THREE.Path(retangulo(3.3, 1.35, 0.2, 0, 5.95)));
  const g = grupo(original(malha(bloco(f, 0.1, 0.03), ouro), M.branco));
  for (const [x, y] of [[-3.2, 3.0], [-3.6, 5.4], [-2.0, 7.7], [4.55, 8.2], [4.0, 5.4], [3.5, 2.6], [2.0, 6.95]]) g.add(malha(cil(0.11, 0.05, 20, 0.08), M.cromo, x, y, 0.1));
  return g;
}
// Símbolo EV, traçado da bandeira, do estojo e do close de Brasília: E e V cortados num anel, com um aro fino em volta.
// Fica em pé na posição de tocar, então aqui (braço pra cima) está girado 90 graus.
export function simbolo() {
  const azul = new THREE.MeshPhysicalMaterial({ color: 0x123fc4, roughness: 0.25, clearcoat: 1 }), K = 0.98 / 138, R = 118, r = 80;
  const V = (x, y) => new THREE.Vector2(x * K, y * K), g = (s) => (s * Math.PI) / 180;
  const arco = (raio, a, b) => [...Array(41)].map((_, i) => V(Math.cos(g(a + ((b - a) * i) / 40)) * raio, Math.sin(g(a + ((b - a) * i) / 40)) * raio));
  const e = [...arco(R, 37.6, 265.6), ...arco(r, 263.5, 190.8), V(-9, -15), V(-9, 19), ...arco(r, 166.3, 64.2)];
  const v = [V(13, 19), V(48, 19), V(50, -68), V(62, -55), V(74, -34), V(81, -10), V(82, 16), V(76, 46), ...arco(R, 23, -83.7)];
  const aro = forma(arco(138, 0, 351)); aro.holes.push(new THREE.Path(arco(129, 0, 351)));
  const s = grupo(malha(bloco(aro, 0.05, 0.008), M.preto), ...[e, v].map((p) => malha(bloco(forma(p), 0.06, 0.012), azul)));
  s.position.set(0, 3.95, 0.1); s.rotation.z = Math.PI / 2; s.userData.so = "br";
  return grupo(s);
}
