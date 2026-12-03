// Títulos e etiquetas presas às peças 3D.
const $ = (id) => document.getElementById(id), NS = "http://www.w3.org/2000/svg";
const r = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a))), sai = (x) => 1 - (1 - x) ** 3, z = (o, d = 0) => o.position.z + d;
// texto, entrada, saída, âncora 3D, posição na tela
const ETIQ = [
  ["Cordas", 3.5, 6.2, (P) => [0, 20, z(P.cordas, 0.4)], [70, 500]],
  ["Escala", 3.75, 6.2, (P) => [0, 22.5, z(P.escala, 0.2)], [300, 420]],
  ["Tarraxas", 4.0, 6.2, () => [-4.6, 30.2, -0.8], [800, 420]],
  ["Braço", 4.25, 6.2, () => [0.7, 21, -0.2], [850, 600]],
  ["Tensor", 4.5, 6.2, (P) => [0, 14.2, z(P.tensor)], [850, 770]],
  ["Ponte", 4.75, 6.2, (P) => [-1.2, -0.7, z(P.ponte, 0.1)], [70, 1690]],
  ["Escudo", 5.0, 6.2, (P) => [-3.2, 5.8, z(P.escudo, 0.1)], [250, 1690]],
  ["Captador", 5.25, 6.2, (P) => [1.3, 5.5, z(P.captador, 0.2)], [450, 1690]],
  ["Corpo", 5.5, 6.2, () => [1, -4.8, 0], [700, 1690]],
];
const itens = ETIQ.map(([txt]) => {
  const d = document.createElement("div"); d.className = "etq"; d.textContent = txt; $("etiquetas").append(d);
  const l = document.createElementNS(NS, "line"), c = document.createElementNS(NS, "circle"); c.setAttribute("r", 9); $("linhas").append(l, c);
  return { d, l, c };
});
const at = (e, o) => Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v));
function bloco(id, t, a, b) {
  const e = sai(r(t, a, a + 0.5)), el = $(id);
  el.style.opacity = (a < 0 ? 1 : Math.min(1, e * 2)) * (1 - r(t, b, b + 0.25));
  el.querySelectorAll(".sobe").forEach((n, i) => (n.style.transform = `translateY(${(1 - sai(r(t, a + i * 0.1, a + 0.5 + i * 0.1))) * 110}%)`));
  const f = el.querySelector(".fio"); if (f) f.style.transform = `scaleX(${sai(r(t, a + 0.2, a + 0.9))})`;
}
export function textos(t, projeta, P) {
  bloco("t1", t, -0.6, 6.3); bloco("t2", t, 7.2, 9.0); bloco("t3", t, 9.7, 11.5); bloco("t4", t, 12.2, 14.1); bloco("t5", t, 15.4, 99);
  $("veu").style.opacity = r(t, 6.9, 7.3) * (1 - r(t, 14.1, 14.5));
  ETIQ.forEach(([, a, b, anc, [x, y]], i) => {
    const { d, l, c } = itens[i], e = sai(r(t, a, a + 0.35)), op = (t < a ? 0 : 1) * (1 - r(t, b, b + 0.2));
    d.style.opacity = op * e; d.style.transform = `translate(${x}px,${y}px) scale(${0.7 + 0.3 * e})`;
    const [px, py] = projeta(...anc(P)), w = d.offsetWidth, h = d.offsetHeight;
    const cx = Math.min(x + w, Math.max(x, px)), cy = py < y ? y : py > y + h ? y + h : y + h / 2;
    at(l, { x1: px, y1: py, x2: px + (cx - px) * e, y2: py + (cy - py) * e, opacity: op }); at(c, { cx: px, cy: py, opacity: op });
  });
}
