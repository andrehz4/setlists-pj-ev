// Grava telas curtas do site real pra Retrô 2026 (390x844, DPR 2): node ferramentas/grava-site.mjs [visao ...]
// Saída em gravacoes/<visao>/video.mp4. Visões: noticias, gerador e as abas do SPA (data-view).
import { rmSync } from 'node:fs';
import { abrir, dorme, montar } from '../../../tutorial-bandas/ferramentas/cdp.mjs';

const SITE = 'https://somaisumfadepearljam.com.br/';
const RAIZ = new URL('../', import.meta.url).pathname;
const ABAS = ['forum', 'ranking', 'rarity', 'deep', 'gallery', 'highlights', 'banda'];
const pedidas = process.argv.slice(2).length ? process.argv.slice(2) : ['noticias', 'gerador', ...ABAS];

async function grava(v) {
  const D = `${RAIZ}gravacoes/${v}`; rmSync(D, { recursive: true, force: true });
  const b = await abrir(D);
  await b.cmd('Network.enable');
  await b.cmd('Network.setBlockedURLs', { urls: ['*googletagmanager*', '*google-analytics*', '*cloudflareinsights*'] });
  if (v === 'gerador') { await b.ir(SITE + 'setlist-ibirapuera/'); await dorme(4000); }
  else { await b.ir(SITE); await dorme(4000); }
  if (ABAS.includes(v)) {
    await b.ev(`[...document.querySelectorAll('button.tab[data-view="${v}"]')].find(e=>e.offsetParent)?.click()`); await dorme(3000);
  }
  // Fórum: esconde a linha de autor (nunca mostrar o nome do Andre)
  if (v === 'forum') await b.ev(`(()=>{const st=document.createElement('style');document.head.append(st);
    const f=()=>document.querySelectorAll('body *').forEach(e=>{if(e.children.length<=2&&/^\\s*por\\s/i.test(e.textContent)&&e.textContent.length<80)e.style.visibility='hidden'});
    f();setInterval(f,100);})()`);
  // Fórum: esconde autor e foto (nunca mostrar o nome do Andre)
  // (o fórum roda num iframe de mesma origem: o estilo entra no documento dele)
  if (v === 'forum') await b.ev(`(() => { const d = document.getElementById('forum-iframe').contentDocument;
    const st = d.createElement('style'); st.textContent = '.thread-author,.thread-avatar,.preview-author{visibility:hidden!important}';
    d.head.append(st); return true; })()`);
  await b.ev('scrollTo(0,0)'); await b.gravar(); await dorme(700);
  const alto = v === 'noticias' ? 2600 : 900;
  await b.rola(`scrollY + ${alto}`, v === 'noticias' ? 110 : 50, 40); await dorme(500);
  await b.fechar(); montar(D); console.log('ok', v);
}
for (const v of pedidas) { try { await grava(v); } catch (e) { console.log('ERRO', v, e.message); } }
process.exit(0);
