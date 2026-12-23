# Story-convite dos carrosséis de aniversário

Molde do story do Eddie 62 (23/12/2026) virado módulo: slides do carrossel com fundo desfocado e zoom lento, voz Ana
Alice, trilha do tutorial-gerador e tela final "NO FEED AGORA". Arquivos gerados ficam em `reels-especiais/<pasta>/story/`.

1. Roteiro em `roteiros.mjs` (slide do carrossel + trecho da fala, cor e fundo da paleta, 3 slides da tela final).
   Conferir com `checarFala` (`scripts/lib/pronuncia.mjs`): nada de "pro", números por extenso.
2. Voz pelo MCP do ElevenLabs (`creative_generate_speech`, eleven_v4, voz `ORgG8rwdAiMYRug8RJwR`, 1 geração, tag
   `[excited]` no começo, `[warmly]` no Glen). Custa metade do crédito da API direta. A resposta traz `words` com o
   `start` de cada palavra: pegar o da 1a palavra de cada trecho.
3. `node salvar-voz.mjs <pasta> <url do mp3> <inícios,...> <fim>` grava `voz.mp3` e `cenas.json`.
4. `PPTR=<pasta do puppeteer-core> node cta.mjs <pasta>...` gera `cta.png`.
5. `PPTR=... node render.mjs <pasta>...` renderiza o vídeo quadro a quadro no Chrome (`pagina.mjs`, uns 1,5 min por story)
   e `bash monta.sh <pasta>` junta voz e trilha em `story-<pasta>.mp4` (cerca de 40 s).
   NUNCA voltar pro zoompan do ffmpeg: ele arredonda a posição pra pixel inteiro e a imagem treme (reprovado pelo Andre
   em 23/12/2026; mesma correção do reel do Eddie 62, que também foi pro Chrome).
6. Subir: `npx wrangler r2 object put smufdpj-midia/especiais/story-<pasta>.mp4 --file ... --content-type video/mp4 --remote`.
7. TriggerAll: `story-avulso.yml`, inputs `{"imagem":"https://midia.somaisumfadepearljam.com.br/especiais/story-<pasta>.mp4","marcar":""}`,
   11h30 BRT. O story-avulso NÃO é idempotente: desligar a trigger depois de postar (o cron se repete no ano seguinte).

Série 2027 agendada em 23/12/2026: triggers #056 a #063 (Boom, Jeff, Mike, Glen, Stone, Josh, Matt, Eddie 63).
