// Narração no ElevenLabs: Ana Alice (brasileira nativa), eleven_v4, pt, 192 kbps, com reações. Exige conta paga.
// Cache por voz+texto em voz-eleven/cache/; saída em voz-eleven/cena-NN.mp3. --conferir: não gasta crédito.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { checarFala } from '../../../scripts/lib/pronuncia.mjs';
import { duracao, nomeDoArquivo } from '../../../scripts/publish/agenda-reel/voz.mjs';
import { MODELO } from '../../../scripts/publish/narracao/elevenlabs.mjs';
import { RAIZ, VOZ_DIR, comReacao, falado, falas } from './falas.mjs';

const VOZ = 'ORgG8rwdAiMYRug8RJwR';
const CHAVE = process.env.ELEVEN_CHAVE || '/Users/andrehz/.elevenlabs-key-reserva3';
const SAIDA = VOZ_DIR, CACHE = RAIZ + 'voz-eleven/cache/';

const cenas = Object.entries(falas()).map(([n, t]) => ({ n: n.padStart(2, '0'), limpo: falado(t), texto: comReacao(n, falado(t)) }));
let bloqueada = false;
for (const c of cenas) {
  console.log(c.n, c.texto);
  for (const a of checarFala(c.limpo)) { console.log('  ', a.nivel, a.motivo); bloqueada ||= a.nivel === 'bloqueia'; }
}
if (bloqueada) process.exit(1);
if (process.argv.includes('--conferir')) process.exit(0);

async function gravar(texto, destino) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ}?output_format=mp3_44100_192`, {
    method: 'POST',
    headers: { 'xi-api-key': readFileSync(CHAVE, 'utf8').trim(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: texto, model_id: MODELO, language_code: 'pt' }),
    signal: AbortSignal.timeout(90000),
  });
  if (!r.ok) throw new Error(`ElevenLabs HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
  writeFileSync(destino, Buffer.from(await r.arrayBuffer()));
  return Number(r.headers.get('character-cost')) || 0;
}

mkdirSync(CACHE, { recursive: true }); mkdirSync(SAIDA, { recursive: true });
let gasto = 0, total = 0;
for (const c of cenas) {
  const arq = CACHE + nomeDoArquivo(VOZ, c.texto);
  if (!existsSync(arq)) gasto += await gravar(c.texto, arq);
  copyFileSync(arq, `${SAIDA}cena-${c.n}.mp3`);
  const d = duracao(arq); total += d;
  console.log(c.n, d.toFixed(2) + ' s');
}
console.log(`créditos gastos: ${gasto} · duração total: ${total.toFixed(1)} s`);
