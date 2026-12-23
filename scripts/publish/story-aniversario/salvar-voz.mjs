// Salva a voz gerada pelo MCP do ElevenLabs e o tempo de cada cena do story.
// Uso: node salvar-voz.mjs <pasta> <url do mp3> <inícios separados por vírgula> <fim da fala>
// Os inícios são o "start" da 1a palavra de cada trecho de roteiros.mjs, na mesma ordem.
import { mkdirSync, writeFileSync } from "node:fs";
import { ROTEIROS } from "./roteiros.mjs";
import { dirStory } from "./caminhos.mjs";

const [pasta, url, iniciosTxt, fimTxt] = process.argv.slice(2);
const r = ROTEIROS[pasta];
if (!r || !url || !iniciosTxt || !fimTxt) throw new Error("uso: node salvar-voz.mjs <pasta> <url> <inícios> <fim>");
const inicios = iniciosTxt.split(",").map(Number);
if (inicios.length !== r.trechos.length) throw new Error(`${pasta}: ${inicios.length} inícios para ${r.trechos.length} trechos`);
const fim = Number(fimTxt);
const resp = await fetch(url, { signal: AbortSignal.timeout(60000) });
if (!resp.ok) throw new Error(`download da voz: HTTP ${resp.status}`);
const dir = dirStory(pasta);
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/voz.mp3`, Buffer.from(await resp.arrayBuffer()));
const cenas = r.trechos.map(([slide], i) => ({ slide, de: inicios[i], ate: i + 1 < inicios.length ? inicios[i + 1] - 0.05 : fim }));
writeFileSync(`${dir}/cenas.json`, JSON.stringify(cenas, null, 1));
console.log(`${pasta}: voz.mp3 + cenas.json (${cenas.length} cenas, ${fim}s)`);
