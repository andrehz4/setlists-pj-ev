// Cena: tudo é função do tempo t (segundos), sem relógio nem sorteio.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { grupo } from "./base.js";
import { corpo, escudo, tampa, CAPTADORES } from "./corpo.js";
import { braco, escala, tensor, tarraxas } from "./braco.js";
import { captador, ponte, molas, botoes, eletrica, saida, cordas } from "./ferragens.js";
import { textos } from "./textos.js";

const L = 1080, A = 1920;
export const rampa = (t, a, b) => THREE.MathUtils.clamp((t - a) / (b - a), 0, 1);
export const suave = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2);
const mola = (x) => (x >= 1 ? 1 : 1 + 1.9 * (x - 1) ** 3 + 0.9 * (x - 1) ** 2); // passa um pouco do ponto

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("tres"), alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(L, A, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = 0.6;
const luz = new THREE.DirectionalLight(0xfff1dc, 2.1);
luz.position.set(-22, 42, 48); luz.target.position.set(0, 12, 4); luz.castShadow = true;
luz.shadow.mapSize.set(4096, 4096); luz.shadow.bias = -0.0006; luz.shadow.normalBias = 0.03; luz.shadow.radius = 5;
Object.assign(luz.shadow.camera, { left: -26, right: 26, top: 30, bottom: -30, near: 5, far: 130 });
scene.add(luz, luz.target);
const cam = new THREE.PerspectiveCamera(26, L / A, 4, 400);

const P = { corpo: corpo(), escudo: escudo(), tampa: tampa(), braco: braco(), escala: escala(), tensor: tensor(), ponte: ponte(), molas: molas(),
  botoes: botoes(), eletrica: eletrica(), saida: saida(), cordas: cordas() };
const caps = CAPTADORES.map(captador), tarr = tarraxas();
const guitarra = grupo(...Object.values(P), ...caps, ...tarr);
scene.add(guitarra);

// Peça: [afastamento x, y, z; atraso na abertura]
const ABRE = { cordas: [0, 0, 13, 0], botoes: [0, 0, 10.6, 0.1], escudo: [0, 0, 8.4, 0.18], ponte: [0, -2.2, 5.2, 0.26], eletrica: [0, 0, 3, 0.4], saida: [1, -1.2, 2, 0.4],
  corpo: [0, 0, 0, 0], molas: [0, 0, -7, 0.2], tampa: [0, 0, -10.5, 0.1], escala: [0, 2.6, 5, 0.22], tensor: [0, 2.6, 2.6, 0.32], braco: [0, 2.6, 0.2, 0.4] };
const z0 = { escala: 0.02, tensor: -0.15 };

// Câmera: tempo, alvo xyz, giro, altura, distância
const CAM = [[0, 0, 15.8, 0, -0.42, 0.04, 121], [1.7, 0, 15.8, 0, -0.12, 0.05, 124], [3.7, 0, 17.2, 1.4, 0.86, 0.14, 136], [6.5, 0, 17.2, 1.4, 1.0, 0.17, 132],
  [8.0, 0, 3.2, 23.4, 0.95, 0.24, 37], [11.4, 0, 3.2, 23.4, 0.72, 0.17, 34], [13.2, 0, 15.8, 0, 0.1, 0.03, 124], [15, 0, 15.8, 0, -0.16, 0.03, 120]];
function camera(t) {
  let i = CAM.findIndex((k) => k[0] > t); i = i < 0 ? CAM.length - 1 : i;
  const a = CAM[i - 1], b = CAM[i], longo = [1, 4, 5, 7].includes(i) && i !== 4, x = rampa(t, a[0], b[0]), q = longo ? x : suave(x);
  const [, tx, ty, tz, g, h, d] = a.map((v, k) => v + (b[k] - v) * q);
  cam.position.set(tx + Math.sin(g) * Math.cos(h) * d, ty + Math.sin(h) * d, tz + Math.cos(g) * Math.cos(h) * d);
  cam.lookAt(tx, ty, tz); cam.updateMatrixWorld();
}
export const abertura = (t, atraso) => mola(rampa(t, 1.7 + atraso, 3.1 + atraso)) * (1 - suave(rampa(t, 11.5 + (0.4 - atraso) * 0.8, 12.6 + (0.4 - atraso) * 0.8)));
export function projeta(x, y, z) {
  const v = new THREE.Vector3(x, y, z).project(cam);
  return [((v.x + 1) * L) / 2, ((1 - v.y) * A) / 2];
}
export function quadro(t) {
  for (const [n, [x, y, z, at]] of Object.entries(ABRE)) { const e = abertura(t, at); P[n].position.set(x * e, y * e, z * e + (z0[n] || 0)); }
  const foco = suave(rampa(t, 6.5, 7.9)) * (1 - suave(rampa(t, 11.3, 12.3)));
  caps.forEach((c, i) => {
    c.position.z = 0.2 + 5.6 * abertura(t, 0.3) + (i === 1 ? 16 * foco : 0);
    const f = i === 1 ? mola(rampa(t, 7.4, 8.5)) * (1 - suave(rampa(t, 11.2, 12.0))) : 0;
    c.partes.capa.position.z = 2.6 * f; c.partes.imas.position.z = 1.15 * f; c.partes.bobina.position.z = -0.5 * f; c.partes.base.position.z = -1.9 * f;
  });
  P.cordas.position.z += 13.2 * foco;
  tarr.forEach((g, i) => { const e = abertura(t, 0.1 + i * 0.05); g.position.set(-2.4 * e, 2.6 * e, 0); });
  P.cordas.vibrar(t > 8.9 ? 0.16 * Math.exp(-(t - 8.9) * 0.75) * rampa(t, 8.9, 8.95) * (1 - rampa(t, 11, 11.4)) : 0, t);
  camera(t); renderer.render(scene, cam);
  textos(t, projeta, { P, caps });
}
window.addEventListener("hf-seek", (e) => quadro(e.detail.time));
document.fonts.load('900 100px "BS"').then(() => quadro(window.__hfThreeTime || 0));
quadro(window.__hfThreeTime || 0);
