# Reel de aniversário (molde aprovado pelo Andre em 23/12/2026, Eddie 62)

Ordem pra rodar (de dentro desta pasta; PPTR = pasta onde está o puppeteer-core):
1. `cenas.mjs`: roteiro (tempo de cada cena casado com as palavras da voz, foto ou clipe do acervo, chip e título).
2. Voz: ElevenLabs pelo MCP (Ana Alice `ORgG8rwdAiMYRug8RJwR`, eleven_v4, com tags de emoção); a resposta traz o tempo de cada palavra. `voz-final.mp3` = corpo + final + CTA.
3. `node camadas.mjs` (texto das cenas de clipe) e `PPTR=... node render-fotos.mjs` (fotos com parallax no Chrome, quadro a quadro).
4. `PPTR=... node colagem.mjs` (20 fotos caindo + "20 momentos no feed" + animação de alguém comentando PARABÉNS).
5. `node monta.mjs` (clipes do acervo R2 + junta) e `node musica.mjs` (Even Flow na abertura, Present Tense recortada, abaixa sob a voz).

6. `node logo.mjs <selo-smufdpj.jpg>` + overlay de camadas/logo.png (selo + @smufdpj no rodapé, some quando sobe a caixa de comentários) gera `reel-eddie-62-final.mp4`, o arquivo de postar.

Música embutida: o Andre posta pelo app marcando a mesma faixa da biblioteca do IG quase muda.
Final aprovado: mosh dos anos 90 ("quem diria...") + Eddie calmo no violão + colagem + CTA "comemora nos comentários".
PRÓXIMO PASSO: virar módulo genérico em scripts/publish/reel-aniversario/ (roteiro por integrante), ver PROGRESSO.md.
