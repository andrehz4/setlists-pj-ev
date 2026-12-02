// Episódio 2 (Cifras): grava o site real com Black, um bloco por vez: node ferramentas/grava-cifras.mjs <bloco>
// Saída em gravacoes/cifras-ep/<bloco>/: video.mp4, toques.json e som.webm (o som que a própria cifra toca, pelo grampo no WebAudio).
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { abrir, dorme, montar } from '../../tutorial-bandas/ferramentas/cdp.mjs';
import { RAIZ } from './falas.mjs';

const bloco = process.argv[2], D = `${RAIZ}gravacoes/cifras-ep/${bloco}`;
const ABA = `[...document.querySelectorAll('button.tab[data-view="tabs"]')].find(e=>e.offsetParent)`;
// Grampo: tudo que vai pro alto-falante vai também pra um gravador.
const GRAMPO = `(() => { const c = AudioNode.prototype.connect; window.__g = [];
  AudioNode.prototype.connect = function (d, ...r) { if (d instanceof AudioDestinationNode) { let g = window.__g.find((x) => x.ctx === this.context);
    if (!g) { g = { ctx: this.context, d: this.context.createMediaStreamDestination() }; window.__g.push(g); } c.call(this, g.d); } return c.call(this, d, ...r); }; })()`;

rmSync(D, { recursive: true, force: true });
setTimeout(() => { console.log('TIMEOUT'); process.exit(1); }, 110000);
const b = await abrir(D, { antes: GRAMPO });
await b.cmd('Network.enable');
await b.cmd('Network.setBlockedURLs', { urls: ['*googletagmanager*', '*google-analytics*', '*cloudflareinsights*'] });

let somIni = null;
async function gravar() {
  await b.gravar();
  const tem = await b.ev(`(() => { const g = window.__g.at(-1); if (!g) return false; window.__p = []; window.__r = new MediaRecorder(g.d.stream, { audioBitsPerSecond: 192000 });
    window.__r.ondataavailable = (e) => window.__p.push(e.data); window.__r.start(); return true; })()`);
  if (tem) somIni = b.agora();
}
async function salvarSom() {
  if (somIni === null) return;
  const s = await b.ev(`new Promise((ok) => { window.__r.onstop = () => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.readAsDataURL(new Blob(window.__p)); }; window.__r.stop(); })`);
  writeFileSync(D + '/som.webm', Buffer.from(s, 'base64')); b.marcas.som = somIni; console.log('som a partir de', somIni.toFixed(2));
}
// Ponto dentro de um controle deslizante (0 a 1 da largura).
const noPonto = (sel, f) => `js:(() => { const e = document.querySelector('${sel}'), r = e.getBoundingClientRect(); return { scrollIntoView() {}, getBoundingClientRect: () => ({ x: r.x + r.width * ${f}, y: r.y, width: 0, height: r.height }) }; })()`;
const chip = (i) => `js:document.querySelectorAll('.cifra-surface .chord-chip')[${i}]`;
const ate = (sel, topo) => `document.querySelector('${sel}').getBoundingClientRect().top + scrollY - ${topo}`;
async function abrirBlack() {
  await b.ir('https://somaisumfadepearljam.com.br/'); await dorme(3000);
  await b.ev(`${ABA}.click()`); await dorme(3500);
  await b.ev(`[...document.querySelectorAll('.cat-item')].find((e) => /\\bBlack\\b/.test(e.innerText) && /TEN/i.test(e.innerText)).click()`); await dorme(3000);
  // Aquece os três instrumentos (amostras de som) e para.
  for (const i of ['ukulele', 'piano', 'violao']) { await b.ev(`document.querySelector('.cifra-instr-btn[data-cifra-inst="${i}"]').click()`); await dorme(200);
    await b.ev(`document.querySelector('.cifra-mode-play').click()`); await dorme(2500); await b.ev(`document.querySelector('.cifra-mode-prev').click()`); await dorme(500); }
  await dorme(2000); // a parada do tocador só termina no acorde seguinte; play antes disso é derrubado
  await b.ev(`document.querySelector('.cifra-surface').scrollTop = 0`);
}
const rolaLista = async (px, passos) => { const y = await b.ev(`document.querySelector('.catalog-list').scrollTop`);
  for (let i = 1; i <= passos; i++) { await b.ev(`document.querySelector('.catalog-list').scrollTop = ${y + (px - y) * (1 - Math.cos(Math.PI * i / passos)) / 2}`); await dorme(35); } };
const TOPO = ate('.alphatab-transport-top', 70), RODAPE = ate('.alphatab-transport-bottom', 620);

const BLOCOS = {
  async lista() {
    await b.ir('https://somaisumfadepearljam.com.br/'); await dorme(3000);
    await b.ev(`${ABA}.click()`); await dorme(4000); await rolaLista(11000, 60); await dorme(1500); await rolaLista(0, 10); // capas em cache
    await b.ev(`document.querySelector('button.tab[data-view="news"]').click(); scrollTo(0, 0)`); await dorme(1500);
    await gravar(); await dorme(1200);
    await b.toca('js:' + ABA, 'aba'); b.marca('cifras'); await dorme(2200);
    await rolaLista(10600, 170); b.marca('fim'); await dorme(500); await rolaLista(0, 12); await dorme(500);
    await b.toca('.catalog-search', 'busca'); b.marca('busca'); await dorme(300); await b.digita('', 'Black', 190); b.marca('digitou'); await dorme(600);
    await b.toca(`js:[...document.querySelectorAll('.cat-item')].find((e) => e.offsetParent)`, 'musica'); b.marca('abriu'); await dorme(2500);
  },
  async play() { await abrirBlack(); await b.rola(TOPO, 8); await dorme(800); await gravar(); await dorme(1200); await b.toca('.cifra-mode-play', 'play'); b.marca('play'); await dorme(9000); },
  async instrumentos() { await abrirBlack(); await b.rola(TOPO, 8); await dorme(800); await gravar(); await dorme(1200);
    for (const i of ['ukulele', 'piano']) { await b.toca(`.cifra-instr-btn[data-cifra-inst="${i}"]`, i); b.marca(i); await dorme(1500); } },
  async acorde() { await abrirBlack(); await b.rola(TOPO, 8); await dorme(800); await gravar(); await dorme(1200); await b.toca(chip(4), 'acorde'); b.marca('acorde'); await dorme(4000); },
  async visual() { await abrirBlack(); await b.ev(`document.querySelector('.cifra-mode-play').click()`); await dorme(2500);
    await b.rola(ate('.cifra-fretboard', 420), 10); await dorme(600); await gravar(); await dorme(3800);
    await b.toca('.cifra-fretboard .fretboard-tab[data-inst="piano"]', 'piano'); b.marca('piano'); await dorme(4500); },
  async loop() { await abrirBlack(); await b.rola(RODAPE, 8); await dorme(800); await gravar(); await dorme(1200);
    await b.toca(noPonto('.cifra-mode-speed', 0.27), 'speed'); b.marca('speed'); await dorme(1200);
    await b.toca('.alphatab-transport-bottom .cifra-mode-loop', 'loop'); b.marca('loop'); await dorme(500);
    const v = await b.ev(`[...document.querySelectorAll('.cifra-surface .chord-chip')].map((e, i) => [i, e.getBoundingClientRect().y]).filter(([i, y]) => y > 60 && y < 270).map((x) => x[0]).join()`);
    console.log('acordes visíveis', v); const n = v.split(',').map(Number);
    await b.toca(chip(n[0]), 'ini'); await dorme(400); await b.toca(chip(n.at(-1)), 'fim'); b.marca('ativo'); await dorme(2500);
    if (await b.ev(`document.querySelector('.cifra-mode-loop').dataset.state`) !== 'on') { console.log('LOOP NÃO LIGOU'); process.exit(1); } },
  async metronomo() { await abrirBlack(); await b.ev(`document.querySelector('.cifra-mode-play').click()`); await dorme(1500); await b.rola(RODAPE, 8); await dorme(500); await gravar(); await dorme(1000);
    await b.toca('.alphatab-transport-bottom .cifra-mode-metronome', 'metronomo'); b.marca('metronomo'); await dorme(4500); },
  async batida() { await abrirBlack(); await b.rola(TOPO, 8); await dorme(800); await gravar(); await dorme(3000);
    await b.toca(noPonto('.cifra-text-zoom-slider', 0.85), 'zoom'); b.marca('zoom'); await dorme(2500);
    console.log(await b.ev(`JSON.stringify(document.querySelector('.cifra-strumming-row').getBoundingClientRect())`)); },
  async versoes() { await abrirBlack(); await b.rola(TOPO, 8); await dorme(800); await gravar(); await dorme(1200);
    await b.toca('.cifra-version-select', 'versao'); await dorme(350);
    await b.ev(`(() => { const s = document.querySelector('.cifra-version-select'); s.value = s.options[1].value; s.dispatchEvent(new Event('change', { bubbles: true })); s.blur(); })()`); b.marca('versao'); await dorme(1800); },
  async letra() { await abrirBlack(); await b.rola(ate('.cifra-context-chips', 170), 8); await dorme(800); await gravar(); await dorme(1200);
    for (const c of ['lyric', 'translation', 'analise']) { await b.toca(`.cifra-context-chip[data-context="${c}"]`, c); b.marca(c); await dorme(500); await b.rola('scrollY + 150', 24, 35); await b.rola('scrollY - 150', 8, 30); } await dorme(1200); },
};
if (!BLOCOS[bloco]) { console.log('blocos:', Object.keys(BLOCOS).join(' ')); process.exit(1); }
await BLOCOS[bloco](); await salvarSom(); await b.fechar();
// O Chrome às vezes entrega dois quadros trocados por milésimos: força a ordem, senão o ffmpeg recusa a duração negativa.
const j = JSON.parse(readFileSync(D + '/toques.json')); let ant = -1;
j.frames = j.frames.map((t) => (ant = Math.max(t, ant + 0.001)));
writeFileSync(D + '/toques.json', JSON.stringify(j, null, 1));
montar(D); process.exit(0);
