// Monta index.html (HyperFrames) e grava ferramentas/sfx.json pro audio.mjs: node ferramentas/montar.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { HF, TOTAL } from './tempo.mjs';
import { H, J, SFX } from './prims.mjs';
import { abertura, site } from './cenas-a.mjs';
import { quadros, final } from './cenas-b.mjs';

abertura(); site(); quadros(); final();

const css = readFileSync(`${HF}ferramentas/estilo.css`, 'utf8');
const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Retrô 2026 SMUFDPJ</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<!-- GERADO por ferramentas/montar.mjs: editar cenas-a.mjs, cenas-b.mjs e estilo.css -->
<style>
${css}</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-width="1080" data-height="1920" data-duration="${TOTAL}">
<div id="fundo"></div>
${H.join('\n')}
<div id="flash"></div>
<div id="grao" data-layout-allow-overflow></div>
</div>
<script>
const tl = gsap.timeline({ paused: true });
tl.fromTo("#grao", { x: 0, y: 0 }, { x: 0, y: 0, duration: ${TOTAL}, ease: "none" }, 0);
for (let i = 0; i < ${Math.floor(TOTAL * 12)}; i++) tl.set("#grao", { x: (i * 37) % 200 - 100, y: (i * 61) % 200 - 100 }, i / 12);
${J.join('\n')}
window.__timelines["main"] = tl;
</script>
</body>
</html>
`;
writeFileSync(`${HF}index.html`, html);
writeFileSync(`${HF}ferramentas/sfx.json`, JSON.stringify(SFX.sort((a, b) => a[0] - b[0]).map(([t, e, db]) => [+t.toFixed(3), e, db])));
console.log('index.html:', H.length, 'peças,', J.length, 'animações,', SFX.length, 'efeitos, total', TOTAL, 's');
