// Títulos, etiquetas presas às peças 3D, contador e ondas.
const $ = (id) => document.getElementById(id), NS = "http://www.w3.org/2000/svg";
const r = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a))), sai = (x) => 1 - (1 - x) ** 3;
// texto, entrada, saída, âncora(peças) -> xyz, posição da etiqueta na tela, lado em que a linha encosta
const z = (o, d = 0) => o.position.z + d;
const ETIQ = [
  ["Cordas", 3.5, 6.3, ({ P }) => [0, 20, z(P.cordas, 0.4)], [70, 500]],
  ["Escala", 3.75, 6.3, ({ P }) => [0, 22.5, z(P.escala, 0.2)], [300, 420]],
  ["Tarraxas", 4.0, 6.3, ({ P }) => [-4.6, 30.2, -0.8], [800, 420]],
  ["Braço", 4.25, 6.3, () => [0.7, 21, -0.2], [850, 600]],
  ["Tensor", 4.5, 6.3, ({ P }) => [0, 14.2, z(P.tensor)], [850, 770]],
  ["Escudo", 4.75, 6.3, ({ P }) => [-3.4, 4, z(P.escudo, 0.2)], [70, 1690]],
  ["Captadores", 5.0, 6.3, ({ caps }) => [1.4, 1.6, z(caps[2])], [270, 1690]],
  ["Corpo", 5.25, 6.3, () => [-3, -3.8, 0], [560, 1690]],
  ["Molas", 5.5, 6.3, ({ P }) => [0.8, 0.6, z(P.molas, -1.4)], [770, 1690]],
  ["Cordas", 8.3, 11.1, ({ P }) => [0, 7, z(P.cordas, 0.4)], [330, 560]],
  ["Capa", 8.5, 11.1, ({ caps }) => [0, 3.55, z(caps[1], 2.8)], [80, 1330]],
  ["Ímãs", 8.7, 11.1, ({ caps }) => [1, 3.85, z(caps[1], 1.0)], [260, 1330]],
  ["Bobina de cobre", 8.9, 11.1, ({ caps }) => [1, 3.65, z(caps[1], -0.5)], [430, 1330]],
  ["Base", 9.1, 11.1, ({ caps }) => [1.4, 3.6, z(caps[1], -2.3)], [810, 1330]],
];
const itens = ETIQ.map(([txt]) => {
  const d = document.createElement("div"); d.className = "etq"; d.textContent = txt; $("etiquetas").append(d);
  const l = document.createElementNS(NS, "line"), c = document.createElementNS(NS, "circle"); c.setAttribute("r", 9); $("linhas").append(l, c);
  return { d, l, c };
});
const ondas = [...Array(5)].map(() => { const e = document.createElementNS(NS, "path"); $("ondas").append(e); return e; });
const at = (e, o) => Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v));

function bloco(id, t, a, b) { // título que sobe de trás de uma linha
  const e = sai(r(t, a, a + 0.5)), s = r(t, b, b + 0.25), el = $(id);
  el.style.opacity = a < 0 ? 1 - s : Math.min(1, e * 2) * (1 - s);
  el.querySelectorAll(".sobe").forEach((n, i) => (n.style.transform = `translateY(${(1 - sai(r(t, a + i * 0.1, a + 0.5 + i * 0.1))) * 110}%)`));
  const f = el.querySelector(".fio"); if (f) f.style.transform = `scaleX(${sai(r(t, a + 0.2, a + 0.9))})`;
}
export function textos(t, projeta, pecas) {
  bloco("t1", t, -0.35, 6.4); bloco("t2", t, 7.5, 11.2); bloco("t3", t, 12.7, 99);
  ETIQ.forEach(([, a, b, anc, [x, y]], i) => {
    const { d, l, c } = itens[i], e = sai(r(t, a, a + 0.35)), op = (t < a ? 0 : 1) * (1 - r(t, b, b + 0.2));
    d.style.opacity = op * e; d.style.transform = `translate(${x}px,${y}px) scale(${0.7 + 0.3 * e})`;
    const [px, py] = projeta(...anc(pecas)), w = d.offsetWidth, h = d.offsetHeight;
    const cx = Math.min(x + w, Math.max(x, px)), cy = py < y ? y : py > y + h ? y + h : y + h / 2;
    at(l, { x1: px, y1: py, x2: px + (cx - px) * e, y2: py + (cy - py) * e, opacity: op }); at(c, { cx: px, cy: py, opacity: op });
  });
  $("veu").style.opacity = r(t, 7.2, 7.8) * (1 - r(t, 11.2, 11.6));
  const n = sai(r(t, 9.1, 10.5)) * 8000;
  $("num").textContent = Math.round(n / 10) * 10 >= 1000 ? `${Math.floor(Math.round(n / 10) / 100)}.${String((Math.round(n / 10) * 10) % 1000).padStart(3, "0")}` : String(Math.round(n / 10) * 10);
  $("conta").style.opacity = r(t, 9.0, 9.2) * (1 - r(t, 11.1, 11.3));
  // Ondas: círculos 3D no plano do captador, saindo dos ímãs
  ondas.forEach((o, k) => {
    const f = ((t - 8.9) / 1.5 + k / 5) % 1, R = 0.5 + f * 2.6, zc = z(pecas.caps[1], 1.5);
    let p = "";
    for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI * 2, [x, y] = projeta(Math.cos(a) * R * 1.15, 3.9 + Math.sin(a) * R, zc); p += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }
    at(o, { d: p, opacity: t < 8.9 + ((k * 0.3) % 1.5) * 0.4 ? 0 : (1 - f) * 0.85 * r(t, 8.9, 9.2) * (1 - r(t, 11, 11.3)) });
  });
}
