# Hard to Imagine (histórias reais de fãs)

Um carrossel por história, contada em primeira pessoa por quem viveu. Assinatura: "Difícil de imaginar. Mas aconteceu comigo."
Padrão aprovado pelo Andre em 03/12/2026: 7 slides, paleta `verde-forte`, nome na letra dos setlists, chamada no último slide.

1. O Andre comenta no post da pessoa, manda a DM e traz o briefing (áudio, prints, fotos, quem tirou cada foto).
   Ao pedir fotos, explicar o porquê: é carrossel, quanto mais fotos ilustrando cada passagem, mais
   gente arrasta e lê até o fim.
   **Áudio, print e conversa nunca entram no git** (repo público).
2. `npm run historia:nova -- <pasta> <numero> <@fa>` cria `reels-especiais/<pasta>/` com o `gera.mjs` pronto pra preencher.
3. Preencher com as palavras da pessoa: pode cortar, não pode inventar nem enfeitar. `frase` é citação exata. Conferir data,
   local e música; o que só a pessoa viu fica como relato dela. Outras pessoas na foto não precisam de aprovação (quadro não comercial, decisão do Andre 15/12).
4. `npm run carrossel:ver -- <pasta> verde-forte`. O Andre aprova, depois a pessoa aprova.
5. Com o "pode publicar" por escrito (história, fotos, nome e @): `autorizado: true` e `carrossel:ver` de novo.
   Sem isso os slides saem carimbados e o `carrossel:subir` recusa.
6. Colaboradora: `"colaboradores": ["fa"]` no `publicar.json` (convite de colaboração pela API; rendeu
   muito mais com a @pearljamsp). Se a API recusar, o post sai sem convite e o Andre convida pelo app.
6. Legenda com o @ da pessoa, créditos e a mesma pergunta do último slide. Daí em diante, passos 8 a 11 do README de cima.
7. **Story da véspera (domingo 17h): programar no TriggerAll junto com o carrossel, nunca deixar pra subir à mão.** MP4 no R2
   (`especiais/story-<pasta>.mp4`), workflow `story-avulso.yml`, e anotar no campo `story` do `publicar.json`. Sem isso o
   `vigia-story.yml` avisa no Telegram a partir de 5 dias antes do post.

Cenas: padrão de 4 (começo, susto, frase, virada); mudar chapéu e quantidade conforme a história, até 7 cenas.
`nome.mjs` desenha o nome a partir do PNG do gerador oficial, que só existe no Mac (`reels-especiais/letra-eddie/`).
Exemplo: `reels-especiais/hard-to-imagine-piloto/` (história FICTÍCIA, nunca publicar).
