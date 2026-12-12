# Retrô 2026 do @smufdpj (ideia, 12/12/2026)

Reel de retrospectiva do ano do projeto, no molde da Retro 2026 do RH da adidas que fizemos em 10/12.

## A ideia do Andre
Mapear tudo que o projeto fez em 2026 e mostrar num reel: notícias postadas, reels diferentes, quadros
(Show da Semana, Hard to Imagine, Som x Letra, cápsulas, tutorial), quiz de quarta, agenda das bandas cover,
cobertura do show do Eddie Vedder no Ibirapuera e o momento em que o Sérgio Vedder entregou a guitarra pro Eddie.

## Molde (Retro adidas)
Pasta: /Users/andrehz/Movies/video-pamela-2026-12-09 (PROGRESSO.md tem tudo; gerador hyperframes/ferramentas/montar_v5.py).
- HyperFrames 0.8.114, cortes no beat, fotos de 0,8 a 2 s, sons em cada acento, contagem 3, 2, 1 entre blocos.
- Vozes ElevenLabs eleven_v4 aceleradas 1,25x no ffmpeg; música 17 dB abaixo na fala e 10 dB nas pausas.
- Destaques de foto variados (luz, pan, polaroid, máscara, foco seletivo, parallax 2.5D), nunca cobrindo rosto.
- Números grandes em painel ("31 GRUPOS | 270 PESSOAS").

## Diferenças pro Instagram
- Vertical 1080x1920, 60 a 90 s (não 4 min), abertura forte nos 3 s (memória reel-abertura-forte-sons).
- Voz: Ana Alice (padrão do tutorial) ou outra brasileira da conta paga; trilha royalty-free do trilha-hz.
- Clipe oficial sempre mudo; nada de meme de série/filme com áudio (direito autoral no IG).
- Quiz: só contar quantos foram e mostrar a arte publicada; nada do repo privado fabrica-quiz vem pra cá.

## Fontes dos números (contar na sessão, conferir antes de pôr na tela)
- Notícias: media/news/index.json (670 hoje) + archive/; posts no IG pelo git log "publish-ig" (a fila é podada).
- Cápsulas: git log "publish-capsula:.*postado" (93 até 12/12).
- Reels especiais: reels-especiais/ (66 pastas), reel semanal, Som x Letra, drops.
- Show da Semana: media/show-da-semana/fichas/ (26).
- Agenda: media/agenda/shows.json + bandas.json; cobertura ao vivo: reels-especiais/show-ibirapuera, guitarra-sergio.
- Início do projeto: 29/04/2026 (primeiro commit).

## Próximo passo
Sessão nova: levantar os números, montar roteiro de blocos (notícias, reels, quadros, quiz, agenda, show do Eddie,
guitarra do Sérgio, fecho "que venha 2027") pro Andre aprovar antes de gravar voz.
