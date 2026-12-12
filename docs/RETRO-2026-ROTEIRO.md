# Retrô 2026, roteiro v7 (12/12/2026, para aprovar antes de gravar voz)

Vertical 1080x1920, ~72 s, voz Ana Alice, trilha própria, clipes sempre mudos. Contagem 3, 2, 1 só antes do bloco final.

## Números (conferidos no Instagram pela API em 12/12, cruzando cada ID com o git)
Fonte: workflow `ig-insights.yml` modo `inventario` (run 49008254057). 453 posts no feed de 13/05 a 12/12/2026, 1.022 seguidores.
Story não aparece na API (só 24 h): o número de story vem do git.

| Dado | Número exato | Como foi contado |
|---|---|---|
| Início do projeto | 29/04/2026 (1o post no IG 13/05) | 1o commit / inventário |
| Notícias no site | 670 | media/news/index.json |
| Posts de notícia no feed | 281 (214 fotos + 67 carrosséis "Destaques da edição") | inventário |
| Cápsulas do YouTube | 93 (todas carrossel, todas no feed) | ID do git batido com o feed |
| Resumão de domingo (reel) | 25 | ID do git batido com o feed |
| Especiais (carrossel/reel) | 21 no feed | ID do git batido com o feed |
| Cobertura do Ibirapuera | 15 especiais entre 16/11 e 30/11 + notícias | inventário |
| Show da Semana | 6 postados (#1 a #6), 26 fichas prontas | legenda "Show #N da série" |
| Uma IA ouviu (Som x Letra) | 4 (Black, Better Man, Daughter, Jeremy) | legenda |
| Top 5 da semana | 4 | legenda |
| Quiz de Quarta | 4 (nº 1 a 4, 28/10 a 18/11) | legenda |
| Música em 4 décadas | 1 (Better Man) | legenda |
| Agenda da semana (carrossel) | 10 + 2 da Agenda Eddie Vedder Cover + 1 reel | legenda |
| Hard to Imagine | 1 postado (Natália), 2 agendados (14/12 e 21/12) | legenda + PROGRESSO |
| Stories automáticos | 183 dias | git publish-story |
| Guitarra do Sérgio | carrossel 23/11: a guitarra verde de Lukin e Wishlist é a Brazilcaster, feita pelo Sérgio Vedder | legenda |

Em aberto: o perfil diz `media_count` 552, a lista da API devolve 453. A diferença (99) não foi explicada; antes de
pôr "450 posts" na tela, conferir o número que aparece no app.

## Blocos (v7, adaptada pelo Gemini 4 Carbon High ao pedido do Andre de mostrar TUDO, nomeando cada quadro)
Nada cortado: Cobertura ao vivo vai pro bloco 1; Tutorial e Stories (183 dias) pro bloco 3; as duas Agendas pro bloco 7.
Os outros 7 quadros viram vitrine FALADA em dois atos (2 a 3 s cada, nome no topo + capas no beat da voz).
"Uma IA ouviu" aparece como SOM X LETRA (sem "IA" na voz nem na tela). Efeito sonoro só na entrada do bloco 5 e na virada pro 6.
Respiro de 0,3 s antes do bloco 8. Voz a 1,05x/1,10x. ~72 s.

| Bloco | Tempo | Tela | Fala |
|---|---|---|---|
| 0 | 0 a 3 s | Cortes mudos da banda (< 1 s, com moldura) + flash rápido do Ibirapuera e da guitarra verde | "Que ano pra quem respira Pearl Jam no Brasil." |
| 1 | 3 a 9 s | Fotos próprias do Ibirapuera em movimento + selo grande "15 ESPECIAIS" e rótulo "COBERTURA AO VIVO" | "O Eddie veio pro Ibirapuera. A gente estava lá nos dois dias, com cobertura ao vivo e quinze especiais." |
| 2 | 9 a 15 s | Foto/corte da guitarra verde no palco + carrossel real da Brazilcaster (23/11) | "No palco, a guitarra verde de Lukin e Wishlist era brasileira: a Brazilcaster, feita pelo Sérgio Vedder." |
| 3 | 15 a 23 s | Corte 1 (15 a 19,5 s): contador "670" + selo "281 NO FEED" + tela rápida do "TUTORIAL DO SITE". Corte 2 (19,5 a 23 s): tira vertical acelerada de stories + número grande "183 DIAS DE STORIES" | "Desde abril, seiscentas e setenta notícias em português no site, com tutorial e tudo. Nos stories, cento e oitenta e três dias no ar." |
| 4 | 23 a 28 s | Grade viva dos carrosséis das cápsulas + número grande "93" | "Noventa e três cápsulas revirando a história e os bastidores do Pearl Jam." |
| 5 | 28 a 37 s | Vitrine Ato 1 (nome no topo + capas reais no beat da voz): 1) "ESPECIAIS" em leque com Montana Grind, Rodman e turnê do desarmamento (3 s); 2) "SHOW DA SEMANA" com fichas reais (2 s); 3) "MÚSICA EM 4 DÉCADAS" com capa de Better Man (2 s); 4) "SOM X LETRA" com capa de Black na frente e Jeremy/Daughter atrás (2 s) | "Nos Especiais, teve Montana Grind, Rodman e a turnê do desarmamento. Rolou Show da Semana, Better Man no Música em Quatro Décadas e Black no Som e Letra." |
| 6 | 37 a 43 s | Vitrine Ato 2 (2 s cada, sincronizado com a voz): 1) "QUIZ DE QUARTA" (artes nº 1 a 4); 2) "TOP 5 DA SEMANA" (capa mais forte); 3) "RESUMÃO DE DOMINGO" (mosaico vivo dos reels) | "Toda semana bateu ponto: Quiz de Quarta, Top Cinco da Semana e o Resumão de domingo." |
| 7 | 43 a 51 s | Corte 1 (43 a 46 s): capas lado a lado de "AGENDA DA SEMANA" e "AGENDA EDDIE VEDDER COVER". Corte 2 (46 a 51 s): mapa e cartazes das bandas + número grande "12" | "Abrimos a Agenda da Semana pras doze bandas tributo de Pearl Jam e Eddie Vedder pelo país. Que façam muito mais shows em 2027." |
| 8 | 51 a 58 s | Título "HARD TO IMAGINE" + capa nítida da Natália à frente e as outras duas desfocadas atrás (ou Eddu e Rodrigo nítidos se sair após 21/12) | "Nosso quadro novo é o Hard to Imagine, com histórias reais de quem cruzou o caminho da banda. A gente adora receber as histórias de vocês." |
| 9 | 58 a 67 s | 58 a 59,5 s: contagem seca "3, 2, 1" na bateria. 59,5 a 64 s: cortes rápidos de palco + "2027: QUEM SABE A BANDA INTEIRA?". 64 a 67 s: vira para "CADA SEGUNDO POR AQUI" | "Em 2026 o Eddie veio. Quem sabe o Pearl Jam no Brasil em 2027? E se não vier, a gente noticia cada segundo." |
| 10 | 67 a 72 s | Selo @smufdpj na área central segura + chamada curta "CONTA SUA HISTÓRIA PRA GENTE" | "De fã pra fã, obrigado. Tem uma história com a banda? Conta pra gente." |

Legenda: marcar @sergiovedder, @naah_dmoura_ e as bandas (repost nos stories é o maior alcance).
Rumor da volta com baterista NÃO entra como fato.

## Pendências antes de gravar
- Andre aprovar a v5.
- Trilha com guitarra e bateria marcada (nada com cara de institucional).
- Se sair depois de 21/12, Eddu e Rodrigo já estarão postados: mostrar nítidos.
- Contar quizzes no perfil; conferir quantos especiais subiram à mão.
- Conferir se "nos dois dias" e o guitarra verde no palco + Sérgio batem com o que foi postado.
