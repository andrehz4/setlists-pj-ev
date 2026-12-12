# Retrô 2026, roteiro v6 (12/12/2026, para aprovar antes de gravar voz)

Vertical 1080x1920, ~68 s, voz Ana Alice, trilha própria, clipes sempre mudos. Contagem 3, 2, 1 só antes do bloco final.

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

## Blocos (v5, depois da revisão do Gemini 4 Carbon High em docs/RETRO-2026-REVISAO-GEMINI.md)
Mudanças: emoção primeiro (Ibirapuera e Brazilcaster logo depois do gancho), 55 a 60 s, números pequenos fora
(nem falados nem na tela), nada de "IA" na voz, sem "E..." abrindo frase, chamada do Hard to Imagine vai pro fecho.
Voz a 1,05x/1,10x (1,25x soa robô); ganhar tempo cortando respiro. Clipe oficial mudo em cortes < 1 s, com moldura.
Na tela só números grandes: 670, 281, 93, 15, 12.

| # | Tempo | Tela | Fala |
|---|---|---|---|
| 0 | 0 a 3 s | cortes da banda (mudos) + flash do Ibirapuera e da guitarra verde | "Que ano pra quem respira Pearl Jam no Brasil." |
| 1 | 3 a 9 s | fotos do Ibirapuera, "15 ESPECIAIS" | "O Eddie veio pro Ibirapuera. A gente estava lá, nos dois dias." |
| 2 | 9 a 16 s | guitarra verde no palco, carrossel da Brazilcaster | "No palco, a guitarra verde de Lukin e Wishlist era brasileira. A Brazilcaster, feita pelo Sérgio Vedder." |
| 3 | 16 a 21 s | contador 670 + selo "281 NO FEED" | "Desde abril, seiscentas e setenta notícias no site. Todas em português." |
| 4 | 21 a 26 s | grade de cápsulas, "93" | "Noventa e três cápsulas revirando a história e os bastidores do Pearl Jam." |
| 5 | 26 a 38 s | RAJADA DOS QUADROS: cada quadro 0,8 s no beat, nome grande + a capa mais forte, um efeito sonoro em cada (ordem abaixo) | "E teve quadro pra todo gosto." (a voz para e a rajada fala sozinha, só nome na tela e som) |
| 6 | 38 a 43 s | capa nítida da Natália, as outras desfocadas atrás | "Estreou o Hard to Imagine, com histórias reais de fãs que cruzaram o caminho da banda." |
| 7 | 43 a 50 s | mapa e cartazes das 12 bandas, "12" | "Abrimos a agenda pras doze bandas que mantêm esse som vivo nos palcos do país. Em 2027, que venham muito mais shows." |
| 8 | 50 a 60 s | 3, 2, 1 + "2027: FALTA A BANDA INTEIRA" | "Em 2026 o Eddie veio. Pra 2027, a torcida é ver o Pearl Jam inteiro no Brasil. Até lá, cada segundo passa por aqui." |
| 9 | 60 a 68 s | selo @smufdpj | "De fã pra fã, obrigado. Tem uma história com a banda? Conta pra gente." |

Rajada dos quadros (bloco 5), na tela, nome do quadro + capa real postada:
1. Resumão de domingo  2. Show da Semana  3. Uma IA ouviu (capa do Black)  4. Top 5 da semana  5. Quiz de Quarta
6. Música em 4 décadas (Better Man)  7. Agenda da semana  8. Agenda Eddie Vedder Cover  9. Tutorial do site
10. Stories todo dia  11. Cobertura ao vivo (Ibirapuera)  12. Especiais (Montana Grind, Rodman, turnê do desarmamento)
Sem número nos quadros pequenos: o nome e a capa já valorizam. Hard to Imagine fica de fora da rajada porque tem bloco próprio (6).

Legenda: marcar @sergiovedder, @naah_dmoura_ e as 12 bandas (repost nos stories é o maior alcance).
Rumor da volta com baterista NÃO entra como fato.

## Pendências antes de gravar
- Andre aprovar a v5.
- Trilha com guitarra e bateria marcada (nada com cara de institucional).
- Se sair depois de 21/12, Eddu e Rodrigo já estarão postados: mostrar nítidos.
- Contar quizzes no perfil; conferir quantos especiais subiram à mão.
- Conferir se "nos dois dias" e o guitarra verde no palco + Sérgio batem com o que foi postado.
