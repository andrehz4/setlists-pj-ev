// Episódio 3 (TAB): grava o site real com Dissident, um bloco por vez: node ferramentas/grava-tab.mjs <bloco>
// Saída em gravacoes/tab-ep/<bloco>/: video.mp4, toques.json e som.webm (o som que o próprio site toca).
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { abrir, dorme, montar } from '../../tutorial-bandas/ferramentas/cdp.mjs';
import { RAIZ } from './falas.mjs';

const bloco = process.argv[2], D = `${RAIZ}gravacoes/tab-ep/${bloco}`;
const SITE = process.env.SITE || 'https://somaisumfadepearljam.com.br/';
// Grampo: o alphaTab cria contextos de áudio depois, então junta todos num gravador só.
const GRAMPO = `(() => { const c = AudioNode.prototype.connect; window.__g = [];
  AudioNode.prototype.connect = function (d, ...r) { if (d instanceof AudioDestinationNode) { let x = window.__g.find((y) => y.ctx === this.context);
    if (!x) { x = { ctx: this.context, d: this.context.createMediaStreamDestination() }; window.__g.push(x); window.__liga && window.__liga(x); } c.call(this, x.d); } return c.call(this, d, ...r); };
  window.__grava = () => { const m = new AudioContext(), o = m.createMediaStreamDestination(); window.__liga = (x) => c.call(m.createMediaStreamSource(x.d.stream), o); window.__g.forEach(window.__liga);
    window.__p = []; window.__r = new MediaRecorder(o.stream, { audioBitsPerSecond: 192000 }); window.__r.ondataavailable = (e) => window.__p.push(e.data); window.__r.start(); }; })()`;

rmSync(D, { recursive: true, force: true });
setTimeout(() => { console.log('TIMEOUT'); process.exit(1); }, 110000);
// Sem alto-falante: o som do Mac travou em 02/12/2026 e o tocador ficava parado. O grampo grava do mesmo jeito.
const b = await abrir(D, { antes: GRAMPO, flags: ['--disable-audio-output'] });
await b.cmd('Network.enable');
await b.cmd('Network.setBlockedURLs', { urls: ['*googletagmanager*', '*google-analytics*', '*cloudflareinsights*'] });

const vis = (s) => `[...document.querySelectorAll('${s}')].find((e) => e.offsetParent)`;
const ABA = vis('button.tab[data-view="tabs"]'), FOLHA = vis('.alphatab-surface:not(.cifra-surface)');
const PLAY = vis('.alphatab-transport-top .alphatab-play:not(.cifra-mode-play)'), BTAB = `[...document.querySelectorAll('.cifra-detail-wrap .lyric-lang-btn')].find((e) => e.textContent.trim() === 'Tab')`;
const musico = (n) => `[...document.querySelectorAll('.mixer-track')].find((e) => /${n}/i.test(e.innerText))`;
const braco = (i) => 'js:' + vis(`.fretboard-tab[data-inst="${i}"]`);
const ate = (el, topo) => `${el}.getBoundingClientRect().top + scrollY - ${topo}`;
const DISS = `[...document.querySelectorAll('.cat-item')].find((e) => /Dissident/.test(e.innerText))`;
const rolaLista = async (px, passos) => { const y = await b.ev(`document.querySelector('.catalog-list').scrollTop`);
  for (let i = 1; i <= passos; i++) { await b.ev(`document.querySelector('.catalog-list').scrollTop = ${y + (px - y) * (1 - Math.cos(Math.PI * i / passos)) / 2}`); await dorme(35); } };
async function gravar() { await b.gravar(); await b.ev('window.__grava()'); b.marcas.som = b.agora(); await dorme(1200); }
async function abrirTab() {
  await b.ir(SITE); await dorme(3000); await b.ev(`${ABA}.click()`); await dorme(4000);
  await b.ev(`${DISS}.click()`); await dorme(3000); await b.ev(`${BTAB}.click()`); await dorme(9000);
  console.log('mesa:', await b.ev(`[...document.querySelectorAll('.mixer-track-name')].map((e) => e.title).join(' | ')`));
}
// Toca do ponto pedido (ms). Aquece antes: o primeiro play demora a soar.
const ponto = async (ms) => { await b.ev(`_activeAlphaTabApi.timePosition = ${ms}`); await dorme(500); };
const tocar = async (ms) => { await ponto(ms); await b.ev(`${PLAY}.click()`); };
const info = async (n) => console.log(n, await b.ev(`JSON.stringify({ y: scrollY, t: _activeAlphaTabApi.timePosition | 0, estado: _activeAlphaTabApi.playerState })`));
// Leva o controle deslizante aos poucos, como um dedo arrastando.
const arrasta = async (el, de, para, passos = 22) => { for (let i = 1; i <= passos; i++) { await b.ev(`(() => { const e = ${el}; e.value = ${de + (para - de) * i / passos}; e.dispatchEvent(new Event('input', { bubbles: true })); })()`); await dorme(45); } };
const alca = (el, f) => `js:(() => { const r = ${el}.getBoundingClientRect(); return { scrollIntoView() {}, getBoundingClientRect: () => ({ x: r.x + r.width * ${f}, y: r.y, width: 0, height: r.height }) }; })()`;
const MEIO = 37000; // trecho com a banda toda

const BLOCOS = {
  async lista() {
    await b.ir(SITE); await dorme(3000); await b.ev(`${ABA}.click()`); await dorme(4000); await rolaLista(9000, 60); await dorme(1500); await rolaLista(0, 10);
    const alvo = await b.ev(`(() => { const l = document.querySelector('.catalog-list'), e = ${DISS}; return e.getBoundingClientRect().top - l.getBoundingClientRect().top + l.scrollTop - 150; })()`);
    await gravar(); await rolaLista(9000, 110); b.marca('fim'); await dorme(400); await rolaLista(alvo, 30); await dorme(600);
    await b.toca('js:' + DISS, 'musica'); b.marca('abriu'); await dorme(2500);
    await b.rola(ate(BTAB, 260), 14); await dorme(500); await b.toca('js:' + BTAB, 'tab'); b.marca('tab'); await dorme(7000); },
  async musicos() { await abrirTab(); await b.rola(ate(vis('.voice-tab'), 200), 8); await dorme(800); await gravar();
    const r = `document.querySelector('.voice-picker:not([hidden])')`; console.log(await b.ev(`JSON.stringify([${r}.scrollWidth, ${r}.clientWidth, [...document.querySelectorAll('.voice-tab')].map((e) => { const q = e.getBoundingClientRect(); return [e.innerText.replace(/\\s+/g, ' '), q.x | 0, q.y | 0, q.width | 0, q.height | 0]; })])`));
    const m = await b.ev(`${r}.scrollWidth - ${r}.clientWidth`); for (let i = 1; i <= 80 && m > 0; i++) { await b.ev(`${r}.scrollLeft = ${m * (1 - Math.cos(Math.PI * i / 80)) / 2}`); await dorme(35); } await dorme(1500); },
  async play() { await abrirTab(); await ponto(MEIO); await b.rola(ate(PLAY, 110), 8); await dorme(800); await gravar(); await b.toca('js:' + PLAY, 'play'); b.marca('play'); await dorme(9000); await info('play'); },
  async braco() { await abrirTab(); await b.ev(`${vis('.fretboard-tab[data-inst="guitar"]')}.click()`); await tocar(MEIO); await dorme(2500); await gravar(); await dorme(8000); await info('braco'); },
  async bateria() { await abrirTab(); await b.ev(`${musico('Abbruzzese')}.querySelector('.s').click()`); await b.ev(`${vis('.fretboard-tab[data-inst="guitar"]')}.click()`);
    await tocar(MEIO); await dorme(2500); await gravar(); await b.toca(braco('drums'), 'drums'); b.marca('drums'); await dorme(9000); await info('bateria'); },
  async solo() { await abrirTab(); await b.ev(`${vis('.fretboard-tab[data-inst="bass"]')}.click()`); await tocar(125000); await dorme(500);
    await b.rola(ate(musico('Jeff'), 300), 6); await dorme(400); await gravar(); await dorme(1800); await b.toca(`js:${musico('Jeff')}.querySelector('.s')`, 'solo'); b.marca('solo'); await dorme(3000);
    await b.rola(ate(FOLHA, 130), 16); b.marca('folha'); await dorme(7000); await info('solo'); },
  async mudo() { await abrirTab(); await tocar(MEIO); await dorme(1000); await b.rola(ate(musico('Mike'), 300), 6); await dorme(400); await gravar(); await dorme(1000);
    await b.toca(`js:${musico('Mike')}.querySelector('.m')`, 'mudo'); b.marca('mudo'); await dorme(6000); },
  async volume() { await abrirTab(); await tocar(MEIO); await dorme(1000); const s = `${musico('Stone')}.querySelector('.mixer-track-slider')`;
    await b.rola(ate(musico('Stone'), 300), 6); await dorme(400); await gravar(); await b.toca(alca(s, 0.66), 'volume'); b.marca('volume'); await arrasta(s, 1, 0.25); await dorme(2500); },
  async treino() { await abrirTab(); await tocar(MEIO); await dorme(1500); await b.ev(`${PLAY}.click()`); await b.rola(ate(vis('.alphatab-transport-bottom'), 560), 8); await dorme(800);
    await gravar(); const s = vis('.alphatab-speed');
    await b.toca(alca(s, 0.6), 'speed'); b.marca('speed'); await arrasta(s, 1, 0.6, 14); await dorme(900);
    await b.toca('js:' + vis('.alphatab-transport-bottom .alphatab-loop:not(.cifra-mode-loop)'), 'loop'); b.marca('loop'); await dorme(1500);
    for (const [n, fx, fy] of [['ini', 0.3, 0.5], ['fim', 0.8, 0.5]]) {
      console.log(n, await b.ev(`(() => { const r = ${FOLHA}.getBoundingClientRect(), x = r.x + r.width * ${fx}, y = r.y + r.height * ${fy}; return [x | 0, y | 0, document.elementFromPoint(x, y)?.className?.baseVal ?? document.elementFromPoint(x, y)?.className].join(); })()`));
      await b.toca(alca(FOLHA, fx), n); await dorme(1500); console.log(await b.ev(`${vis('.alphatab-transport-top .alphatab-loop:not(.cifra-mode-loop)')}.textContent`)); }
    b.marca('ativo'); await dorme(600);
    await b.toca('js:' + vis('.alphatab-metronome:not(.cifra-mode-metronome)'), 'metronomo'); b.marca('metronomo'); await dorme(2500); },
};
if (!BLOCOS[bloco]) { console.log('blocos:', Object.keys(BLOCOS).join(' ')); process.exit(1); }
await BLOCOS[bloco]();
const s = await b.ev(`new Promise((ok) => { window.__r.onstop = () => { const f = new FileReader(); f.onload = () => ok(f.result.split(',')[1]); f.readAsDataURL(new Blob(window.__p)); }; window.__r.stop(); })`);
writeFileSync(D + '/som.webm', Buffer.from(s, 'base64')); await b.fechar();
// Quadros trocados por milésimos: força a ordem, senão o ffmpeg recusa a duração negativa.
const j = JSON.parse(readFileSync(D + '/toques.json')); let ant = -1;
j.frames = j.frames.map((t) => (ant = Math.max(t, ant + 0.001)));
writeFileSync(D + '/toques.json', JSON.stringify(j, null, 1));
montar(D); process.exit(0);
