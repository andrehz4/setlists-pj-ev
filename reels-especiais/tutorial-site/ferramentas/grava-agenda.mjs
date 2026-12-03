// Episódio 4 (Agenda): grava o site real, um bloco por vez: node ferramentas/grava-agenda.mjs <bloco>
// Saída em gravacoes/agenda-ep/<bloco>/: video.mp4 e toques.json. A Agenda não tem som próprio, então não há som.webm.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { abrir, dorme, montar } from '../../tutorial-bandas/ferramentas/cdp.mjs';
import { RAIZ } from './falas.mjs';

const bloco = process.argv[2], D = `${RAIZ}gravacoes/agenda-ep/${bloco}`;
const SITE = process.env.SITE || 'https://somaisumfadepearljam.com.br/';
rmSync(D, { recursive: true, force: true });
setTimeout(() => { console.log('TIMEOUT'); process.exit(1); }, 90000);
const b = await abrir(D, { flags: ['--disable-audio-output'] });
await b.cmd('Network.enable');
await b.cmd('Network.setBlockedURLs', { urls: ['*googletagmanager*', '*google-analytics*', '*cloudflareinsights*'] });

const ate = (el, topo) => `${el}.getBoundingClientRect().top + scrollY - ${topo}`;
// Show pelo texto (banda e lugar), no dia pedido.
const show = (dia, txt) => `[...document.querySelectorAll('#ag-${dia} .ag-show')].find((e) => /${txt}/i.test(e.innerText))`;
const FOFINHO = show('2026-12-04', 'Fofinho'), EDDU = show('2026-12-03', 'Eddu');
const agenda = async () => { await b.ir(SITE + 'agenda/'); await dorme(2500); };
// Caixas em coordenadas da tela, pras molduras do episódio.
const caixas = async (el, sels) => console.log('caixas', await b.ev(`JSON.stringify(${JSON.stringify(sels)}.map((s) => { const e = ${el}.querySelector(s); if (!e) return [s, null]; const r = e.getBoundingClientRect(); return [s, r.x | 0, r.y | 0, r.width | 0, r.height | 0]; }))`));
// Link de âncora: o pulo do navegador é seco; desliza até o mesmo ponto, como um dedo faria.
const ancora = async (sel, rotulo, passos = 22) => {
  const alvo = await b.ev(`(() => { const a = document.querySelector('${sel}'); a.addEventListener('click', (e) => e.preventDefault(), { once: true }); return a.getAttribute('href').slice(1); })()`);
  await b.toca(sel, rotulo); await dorme(150); await b.rola(ate(`document.getElementById('${alvo}')`, 72), passos, 30); b.marca('chegou'); };

const BLOCOS = {
  async lista() { await agenda(); await b.rola(ate(`document.querySelector('#ag-2026-12-03')`, 120), 6); await dorme(500);
    await b.gravar(); await dorme(500); await b.rola('scrollY + 2600', 130, 35); await dorme(800); },
  async abre() { await b.ir(SITE); await dorme(5000); await b.gravar(); await dorme(1200);
    await b.toca('a.tab[href="/agenda/"]', 'aba'); b.marca('abriu'); await dorme(3500); },
  async proximo() { await agenda(); await b.rola('scrollY + 260', 6); await dorme(500); await b.gravar(); await dorme(1200); await ancora('.ag-prox a', 'proximo'); await dorme(2500); },
  async estado() { await agenda(); await b.rola(ate(`document.querySelector('.ag-filtro')`, 130), 6); await dorme(500); await b.gravar(); await dorme(1200);
    await b.toca('label[for="ag-uf-MG"]', 'MG'); b.marca('filtrou'); await dorme(1200); await b.rola('scrollY + 320', 40); await dorme(1500); },
  async show() { await agenda(); await b.rola(ate(FOFINHO, 330), 6); await dorme(500); await caixas(FOFINHO, ['.ag-show-banda', '.ag-casa', '.ag-cidade', '.ag-tag--hora', '.ag-post']); await b.gravar(); await dorme(2500); },
  // O toque é real, mas o Instagram não abre: o vídeo não mostra página de terceiro.
  async post() { await agenda(); await b.rola(ate(FOFINHO, 330), 6); await b.ev(`document.addEventListener('click', (e) => e.target.closest('.ag-post') && e.preventDefault(), true)`);
    await dorme(500); await b.gravar(); await dorme(1500); await b.toca(`js:${FOFINHO}.querySelector('.ag-post')`, 'post'); await dorme(2500); },
  async eddie() { await agenda(); await b.rola(ate(EDDU, 330), 6); await dorme(500);
    console.log(await b.ev(`JSON.stringify([...${EDDU}.querySelectorAll('.ag-tag')].map((e) => { const r = e.getBoundingClientRect(); return [e.innerText, r.x | 0, r.y | 0, r.width | 0, r.height | 0]; }))`)); await b.gravar(); await dorme(2500); },
  async bandas() { await agenda(); await b.ev(`document.querySelectorAll('img').forEach((i) => (i.loading = 'eager'))`); await dorme(2500); await b.gravar(); await dorme(1000);
    await ancora('.ag-atalhos a[href="#bandas"]', 'bandas', 26); await dorme(500); await b.rola('scrollY + 1700', 110, 35); await dorme(1000); },
  async oficial() { await agenda(); await b.gravar(); await dorme(1000); await ancora('.ag-atalhos a[href="#oficial"]', 'oficial', 18); await dorme(2500); },
};
if (!BLOCOS[bloco]) { console.log('blocos:', Object.keys(BLOCOS).join(' ')); process.exit(1); }
await BLOCOS[bloco]();
await b.fechar();
// Quadros trocados por milésimos: força a ordem, senão o ffmpeg recusa a duração negativa.
const j = JSON.parse(readFileSync(D + '/toques.json')); let ant = -1;
j.frames = j.frames.map((t) => (ant = Math.max(t, ant + 0.001)));
writeFileSync(D + '/toques.json', JSON.stringify(j, null, 1));
montar(D); process.exit(0);
