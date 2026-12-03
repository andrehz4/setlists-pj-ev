// Cena da Brazilcaster: tudo é função do tempo t (segundos), sem relógio nem sorteio.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { grupo } from "./base.js";
import { corpo, escudo, simbolo } from "./corpo.js";
import { braco, escala, tensor, tarraxas } from "./braco.js";
import { captador, ponte, controles, placa, cordas } from "./ferragens.js";
import { textos } from "./textos.js";

const L = 1080, A = 1920;
const rampa = (t, a, b) => THREE.MathUtils.clamp((t - a) / (b - a), 0, 1);
const suave = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2);
const mola = (x) => (x >= 1 ? 1 : 1 + 1.9 * (x - 1) ** 3 + 0.9 * (x - 1) ** 2);

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("tres"), alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(L, A, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = 0.75;
const luz = new THREE.DirectionalLight(0xfff1dc, 2.1);
luz.position.set(-22, 42, 48); luz.target.position.set(0, 12, 4); luz.castShadow = true;
luz.shadow.mapSize.set(4096, 4096); luz.shadow.bias = -0.0006; luz.shadow.normalBias = 0.03; luz.shadow.radius = 5;
Object.assign(luz.shadow.camera, { left: -26, right: 26, top: 30, bottom: -30, near: 5, far: 130 });
const contra = new THREE.DirectionalLight(0xffe0c0, 0.9); contra.position.set(50, 12, 10);
scene.add(luz, luz.target, contra);
const cam = new THREE.PerspectiveCamera(26, L / A, 4, 400);

const P = { corpo: corpo(), escudo: escudo(), simbolo: simbolo(), captador: captador(), controles: controles(), placa: placa(), ponte: ponte(),
  braco: braco(), escala: escala(), tensor: tensor(), cordas: cordas() };
const tarr = tarraxas();
scene.add(grupo(...Object.values(P), ...tarr));

// Peça: [afastamento x, y, z; atraso na abertura]
const ABRE = { cordas: [0, 0, 13, 0], ponte: [0, 0, 10, 0.08], simbolo: [0, 0, 8.4, 0.16], escudo: [0, 0, 6.2, 0.22], controles: [0, 0, 4.4, 0.3], captador: [0, 0, 2.9, 0.36], corpo: [0, 0, 0, 0],
  placa: [0, 0, -6, 0.15], escala: [0, 2.6, 5, 0.22], tensor: [0, 2.6, 2.6, 0.32], braco: [0, 2.6, 0.2, 0.4] };
const z0 = { escala: 0.02, tensor: -0.15, escudo: 0.01, simbolo: 0.01 };
const FECHA = 14.2;

// Câmera: tempo, alvo xyz, giro, altura, distância; "l" = passeio lento e constante até o próximo ponto
const CAM = [[0, 0, 15.8, 0, -0.42, 0.04, 121, "l"], [1.7, 0, 17, 0, -0.12, 0.05, 124], [3.7, 0, 17.2, 1.4, 0.86, 0.14, 136, "l"], [6.4, 0, 17.2, 1.4, 1.0, 0.17, 132],
  [7.6, 1.9, 6.8, 7, 0.5, 0.1, 54, "l"], [9.0, 1.3, 6.6, 7, 0.24, 0.05, 50], [10.0, 0, 21.8, 5, 0.42, -0.12, 36, "l"], [11.5, 0, 24.2, 5, 0.62, -0.05, 36],
  [12.6, 4, 3.4, -0.8, 1.12, 0.1, 52, "l"], [14.1, 4, 3.0, -0.8, 1.3, 0.14, 49], [15.9, 0, 15.8, 0, 0.12, 0.03, 124, "l"], [18.1, 0, 15.8, 0, -0.2, 0.03, 119]];
function camera(t) {
  const i = Math.min(CAM.length - 1, Math.max(1, CAM.findIndex((k) => k[0] > t))), a = CAM[i - 1], b = CAM[i], x = rampa(t, a[0], b[0]), q = a[7] ? x : suave(x);
  const [, tx, ty, tz, g, h, d] = a.slice(0, 7).map((v, k) => v + (b[k] - v) * q);
  cam.position.set(tx + Math.sin(g) * Math.cos(h) * d, ty + Math.sin(h) * d, tz + Math.cos(g) * Math.cos(h) * d);
  cam.lookAt(tx, ty, tz); cam.updateMatrixWorld();
}
const abertura = (t, at) => mola(rampa(t, 1.7 + at, 3.1 + at)) * (1 - suave(rampa(t, FECHA + (0.4 - at) * 0.8, FECHA + 1.1 + (0.4 - at) * 0.8)));
function projeta(x, y, z) {
  const v = new THREE.Vector3(x, y, z).project(cam);
  return [((v.x + 1) * L) / 2, ((1 - v.y) * A) / 2];
}
function quadro(t) {
  for (const [n, [x, y, z, at]] of Object.entries(ABRE)) { const e = abertura(t, at); P[n].position.set(x * e, y * e, z * e + (z0[n] || 0)); }
  // Nas cenas de detalhe, cordas e ponte saem da frente
  P.cordas.visible = P.ponte.visible = !(t > 7.0 && t < 14.3);
  tarr.forEach((g, i) => { const e = abertura(t, 0.1 + i * 0.05); g.position.set(-2.4 * e, 2.6 * e, 0); });
  camera(t); renderer.render(scene, cam);
  textos(t, projeta, P);
}
window.addEventListener("hf-seek", (e) => quadro(e.detail.time));
document.fonts.load('900 100px "BS"').then(() => quadro(window.__hfThreeTime || 0));
quadro(window.__hfThreeTime || 0);
