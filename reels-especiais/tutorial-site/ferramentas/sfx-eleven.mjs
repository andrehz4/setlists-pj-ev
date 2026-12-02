// Efeitos do Sound Effects do ElevenLabs (conta paga). Cache: efeito que já existe em assets/sfx/ não é gerado de novo.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { RAIZ } from './falas.mjs';
const CHAVE = process.env.ELEVEN_CHAVE || '/Users/andrehz/.elevenlabs-key-reserva3';
const DIR = RAIZ + 'assets/sfx/';
// nome: [descrição, duração em segundos (mínimo da API: 0,5)]
const EFEITOS = {
  toque: ['single soft finger tap on a smartphone screen, short, clean, close, no reverb, no music', 0.5],
  whoosh: ['short soft airy whoosh transition, fast, subtle, no impact, no music', 0.6],
  papel: ['sheet of paper sliding quickly across a wooden table, short, dry, no music', 0.9],
  vinil: ['vinyl record surface crackle and hiss, needle in the groove, no music', 1.0],
};
mkdirSync(DIR, { recursive: true });
for (const [nome, [text, duration_seconds]] of Object.entries(EFEITOS)) {
  const arq = `${DIR}${nome}.mp3`;
  if (existsSync(arq)) { console.log(nome, 'cache'); continue; }
  const r = await fetch('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192', {
    method: 'POST',
    headers: { 'xi-api-key': readFileSync(CHAVE, 'utf8').trim(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, duration_seconds, prompt_influence: 0.6 }),
    signal: AbortSignal.timeout(90000),
  });
  if (!r.ok) throw new Error(`${nome}: HTTP ${r.status} ${(await r.text()).slice(0, 200)}`);
  writeFileSync(arq, Buffer.from(await r.arrayBuffer()));
  console.log(nome, 'ok, créditos:', r.headers.get('character-cost'));
}
