// Voz da mae (ElevenLabs). Aprovada pelo Andre em 28/12/2026: Dani, carioca (MAE). Usar sempre a mesma.
// Gerar: node voz-mae.mjs <id-musica> mae "[worried] <fala>" [sufixo] | Listar outras: node voz-mae.mjs --listar
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { MODELO } from '../../../scripts/publish/narracao/elevenlabs.mjs';
const h = { 'xi-api-key': readFileSync('/Users/andrehz/.elevenlabs-key-reserva3', 'utf8').trim(), 'Content-Type': 'application/json' }, api = 'https://api.elevenlabs.io/v1';
const MAE = 'PznTnBc8X6pvixs9UkQm', [id, quem, fala, suf = ''] = process.argv.slice(2), voz = quem === 'mae' ? MAE : quem;
if (id === '--listar') {
  const r = await (await fetch(`${api}/shared-voices?language=pt&gender=female&age=middle_aged&page_size=40&sort=usage_character_count_1y`, { headers: h })).json();
  for (const v of r.voices ?? []) if (/brazil/i.test(v.accent ?? '') || /pt-BR/i.test(v.locale ?? '')) console.log(v.voice_id, '|', v.name, '|', v.descriptive, '|', v.use_case, '|', (v.description ?? '').slice(0, 110));
} else {
  const pasta = new URL('../som/', import.meta.url); if (!existsSync(pasta)) mkdirSync(pasta);
  const r = await fetch(`${api}/text-to-speech/${voz}?output_format=mp3_44100_192`, { method: 'POST', headers: h, body: JSON.stringify({ text: fala, model_id: MODELO, language_code: 'pt' }), signal: AbortSignal.timeout(60000) });
  if (!r.ok) throw new Error(`ElevenLabs HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
  writeFileSync(new URL(`mae-${id}${suf}.mp3`, pasta), Buffer.from(await r.arrayBuffer())); console.log(`mae-${id}${suf}.mp3 ok, creditos`, r.headers.get('character-cost'));
}
