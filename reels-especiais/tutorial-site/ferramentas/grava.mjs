// Grava o site real (390x844, DPR 2), um bloco por vez: node ferramentas/grava.mjs <bloco>
// Saída em gravacoes/<bloco>/ (video.mp4 + toques.json com os toques e as marcas). Analytics bloqueado.
import { rmSync } from 'node:fs';
import { abrir, dorme, montar } from '../../tutorial-bandas/ferramentas/cdp.mjs';
import { RAIZ } from './falas.mjs';

const SITE = 'https://somaisumfadepearljam.com.br/';
const SHOW = 'pj-2005-12-02';
const bloco = process.argv[2], D = `${RAIZ}gravacoes/${bloco}`;
const GO = `document.querySelector('#drawer-setlist li[data-song="Go"]')`;
const aba = (v) => `js:[...document.querySelectorAll('button.tab[data-view="${v}"]')].find(e=>e.offsetParent)`;
const card = `document.querySelector('.show-card[data-id="${SHOW}"],.show-card[data-show-id="${SHOW}"]')`;

rmSync(D, { recursive: true, force: true });
setTimeout(() => { console.log('TIMEOUT'); process.exit(1); }, 120000);
const b = await abrir(D);
await b.cmd('Network.enable');
await b.cmd('Network.setBlockedURLs', { urls: ['*googletagmanager*', '*google-analytics*', '*cloudflareinsights*'] });

// Rola a gaveta (o rolo é do contêiner, não da página).
async function rolaGaveta(px, passos = 40, ms = 40) {
  const el = `(() => { let e = ${GO}; while (e && !(e.scrollHeight > e.clientHeight + 5 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; return e; })()`;
  const y0 = await b.ev(`${el}.scrollTop`);
  for (let i = 1; i <= passos; i++) { await b.ev(`${el}.scrollTop = ${y0 + px * (1 - Math.cos(Math.PI * i / passos)) / 2}`); await dorme(ms); }
}
async function noShow() {
  await b.ir(SITE); await dorme(3500);
  await b.ev(`openDrawer('${SHOW}')`); await dorme(2500);
}

const BLOCOS = {
  async timeline() {
    await b.ir(SITE); await dorme(4000); await b.gravar(); await dorme(1500);
    await b.toca(aba('timeline'), 'aba'); b.marca('timeline'); await dorme(1800);
    const y = await b.ev('scrollY');
    await b.rola(`${y} + 3600`, 70, 40); b.marca('rolou'); await dorme(500);
    await b.rola(`document.querySelector('.filter-bar').getBoundingClientRect().top + scrollY - 70`, 36); await dorme(500);
    await b.toca('.filter-chip[data-value="Eddie Vedder"]', 'eddie'); b.marca('eddie'); await dorme(1400);
    await b.toca('.filter-chip[data-value="Pearl Jam"]', 'pj'); b.marca('pj'); await dorme(1200);
    await b.rola(`${card}.getBoundingClientRect().top + scrollY - 130`, 24); await dorme(600);
    await b.toca(`js:${card}`, 'card'); b.marca('gaveta'); await dorme(3000);
  },
  async setlist() { await noShow(); await b.gravar(); await dorme(2000); await rolaGaveta(900, 60); b.marca('fim'); await dorme(500); await rolaGaveta(-900, 40); b.marca('go'); await dorme(5000); },
  async audio() { await noShow(); await b.gravar(); await dorme(1200); await b.toca(`js:${GO}.querySelector('.ap-note')`, 'nota'); b.marca('play'); await dorme(7000); },
  // Letra: deixa EN/PT escolhido antes de gravar e já abre rolando (nunca parar numa estrofe inteira legível).
  async letra() {
    await noShow();
    await b.ev(`${GO}.querySelector('.lyric-toggle').click()`); await dorme(500);
    await b.ev(`[...document.querySelectorAll('.lyric-row .lyric-lang-btn')].find(e=>e.offsetParent && e.textContent.trim()==='EN/PT').click()`);
    // Palavrão da letra desfocado na própria página (só na gravação).
    console.log('desfocadas', await b.ev(`(() => { let n = 0; const w = document.createTreeWalker(document.querySelector('li.lyric-open + .lyric-row'), NodeFilter.SHOW_TEXT), ts = [];
      while (w.nextNode()) ts.push(w.currentNode);
      for (const t of ts) if (/fuck|porra/i.test(t.data)) { const s = document.createElement('span'); s.innerHTML = t.data.replace(/</g, '&lt;').replace(/fuck\\w*|porra/gi, (m) => '<i style="filter:blur(5px);display:inline-block">' + m + '</i>'); t.replaceWith(s); n++; }
      return n; })()`));
    await b.ev(`${GO}.querySelector('.lyric-toggle').click()`); await dorme(500);
    await b.gravar(); await dorme(1000);
    await b.toca(`js:${GO}.querySelector('.lyric-toggle')`, 'letra'); b.marca('abriu');
    await rolaGaveta(1300, 100, 30); b.marca('fim');
  },
  async analise() {
    await noShow(); await b.gravar(); await dorme(1000);
    await b.toca(`js:${GO}.querySelector('.interp-toggle')`, 'analise'); b.marca('abriu'); await dorme(1800);
    for (const t of ['en', 'tr']) { await b.toca(`.interp-row .lyric-lang-btn[data-tab="${t}"]`, t); b.marca(t); await dorme(1300); }
  },
  // Tab: abre e fecha antes de gravar pra cifra já estar carregada; rola só até os acordes da introdução.
  async tab() {
    await noShow();
    await b.ev(`${GO}.querySelector('.tab-toggle').click()`); await dorme(4000);
    await b.ev(`(() => { const t = ${GO}.querySelector('.tab-toggle'); t.click(); t.click(); })()`); await dorme(800); // fecha só com toque duplo
    await b.gravar(); await dorme(1000);
    await b.toca(`js:${GO}.querySelector('.tab-toggle')`, 'tab'); b.marca('abriu'); await dorme(1000);
    await rolaGaveta(430, 80, 35); b.marca('fim'); await dorme(300);
  },
  // Cifras: visita a aba antes pras capas dos discos já estarem em cache.
  async cifras() {
    await b.ir(SITE); await dorme(3000);
    await b.ev(`${aba('tabs').slice(3)}.click()`); await dorme(6000);
    await b.ev(`${aba('news').slice(3)}.click(); scrollTo(0, 0)`); await dorme(1500);
    await b.gravar(); await dorme(1000);
    await b.toca(aba('tabs'), 'aba'); b.marca('cifras'); await dorme(1500);
    await b.rola('scrollY + 330', 40); await dorme(800);
  },
};
if (!BLOCOS[bloco]) { console.log('blocos:', Object.keys(BLOCOS).join(' ')); process.exit(1); }
await BLOCOS[bloco]();
const medidas = await b.ev(`JSON.stringify(Object.fromEntries(['.rarity-chip', '.ap-note', '.lyric-toggle', '.interp-toggle', '.tab-toggle'].map((c) => { const r = ${GO}?.querySelector(c)?.getBoundingClientRect(); return [c, r && [r.x, r.y, r.width, r.height].map(Math.round)]; })))`);
console.log(medidas);
await b.fechar(); montar(D); process.exit(0);
