// Fotografa a cena: node foto.mjs toon pontos papel
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
const raiz = '/Users/andrehz/Documents/Githubhz', aqui = new URL('.', import.meta.url).pathname;
const { chromium } = createRequire(raiz + '/estudio-animacao/package.json')('playwright');
const kit = raiz + '/lemo-opuscar', saida = aqui + '../../saida/fabrica/'; mkdirSync(saida, { recursive: true });
const nav = await chromium.launch({ channel: 'chrome' });
for (const e of process.argv.slice(2)) {
  const p = await nav.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', x => { console.error(e, x.message); process.exitCode = 1; }); p.on('console', m => m.type() === 'error' && console.error(e, m.text()));
  await p.route('http://bruno.test/**', r => {
    const u = new URL(r.request().url()).pathname;
    if (u === '/') return r.fulfill({ contentType: 'text/html', body: '<body style="margin:0"><script type="module" src="/main.js"></script>' });
    if (u === '/favicon.ico') return r.fulfill({ status: 204 });
    const arq = u === '/toon.js' ? kit + '/styles/scifi-toon/demo/toon.js' : u.startsWith('/core/') ? kit + u : aqui + u.slice(1);
    return r.fulfill({ contentType: 'text/javascript', body: readFileSync(arq) });
  });
  await p.goto('http://bruno.test/?estilo=' + e); await p.waitForFunction(() => document.title === 'pronto', null, { timeout: 20000 });
  await p.screenshot({ path: saida + e + '.png' }); console.log(saida + e + '.png'); await p.close();
}
await nav.close();
