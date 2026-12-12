# Retrô 2026, roteiro v8 (12/12/2026)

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

## Blocos (v8, 12/12, site incluído a pedido do Andre, adaptado pelo Gemini 4 Carbon High)
Bloco 3 virou 3A (notícias, letras, Timeline) e 3B (Cifras e Tabs com som, fórum, gerador, stories). Voz a 1,14x (bloco 10 a 1,08x, mais calmo), ~94 s. VOZ APROVADA pelo Andre em 12/12: reels-especiais/retro-2026/voz/ (script voz.mjs), audição em audicao/retro-voz-v8.mp3.
Regravar: 1, 3A, 3B, 7, 8. Reaproveitar: 0, 2, 4, 5, 6, 9, 10 (gravados em 12/12, reels-especiais/retro-2026/voz/).

| Bloco | Tempo | Tela | Fala |
|---|---|---|---|
| **0** *(reaproveitar)* | 0 a 3 s | Cortes mudos da banda (< 1 s, com moldura) + flash rápido do Ibirapuera e da guitarra verde | "Que ano pra quem respira Pearl Jam no Brasil." |
| **1** *(regravar)* | 3 a 8 s | Fotos próprias do Ibirapuera em movimento + selo grande "15 ESPECIAIS" e rótulo "COBERTURA AO VIVO" | "O Eddie veio para o Ibirapuera: dois dias de cobertura ao vivo e quinze especiais." |
| **2** *(reaproveitar)* | 8 a 13,5 s | Foto/corte da guitarra verde no palco + carrossel real da Brazilcaster (23/11) | "No palco, a guitarra verde de Lukin e Wishlist era brasileira: a Brazilcaster, feita pelo Sérgio Vedder." |
| **3A** *(regravar, novo)* | 13,5 a 24 s | **13,5 a 16,5 s:** domínio `somaisumfadepearljam.com.br` + tela real com rótulo "NOTÍCIAS" no topo + contador "670" (selo menor "281 NO FEED"). **16,5 a 20 s:** tela real da seção com rótulo "LETRAS • 227 MÚSICAS" no topo, rolando tradução e interpretação. **20 a 24 s:** gravação real do tutorial com rótulo "TIMELINE • 25 SHOWS NO BRASIL" no topo e faixa "PORTO ALEGRE 2005 → IBIRAPUERA 2026 • SETLIST COMPLETO" | "Desde abril, o site reúne seiscentas e setenta notícias em português, duzentas e vinte e sete letras traduzidas e interpretadas, e a Timeline dos vinte e cinco shows no Brasil." |
| **3B** *(regravar, novo)* | 24 a 36,5 s | **24 a 30 s:** gravações reais dos tutoriais de Cifras e Tab com rótulo "CIFRAS & TABS" no topo, mostrando a TAB correndo, o mixer (volume, mudo e solo no baixo do Jeff) e o baterista da fase. **30 a 33 s:** cortes rápidos com telas reais e nome no topo ("FÓRUM • TÓPICOS SEMANAIS", "GERADOR DE SETLIST") + flash em grade das demais seções ("RANKING", "RARIDADES", "DEEP", "ÁLBUNS", "GALERIA", "DESTAQUES", "BANDA"). **33 a 36,5 s:** tira vertical acelerada dos tutoriais nos stories (Timeline, Cifras, Tab, Agenda) + número grande "183 DIAS DE STORIES" | "Tem Cifras e Tabs com som: dá para ouvir só o baixo do Jeff, com o baterista certo de cada fase. Tem fórum, gerador de setlist e tutorial nos cento e oitenta e três dias de stories." |
| **4** *(reaproveitar)* | 36,5 a 40,5 s | Grade viva dos carrosséis das cápsulas + número grande "93" | "Noventa e três cápsulas revirando a história e os bastidores do Pearl Jam." |
| **5** *(reaproveitar)* | 40,5 a 49,5 s | Vitrine Ato 1 (nome no topo + capas reais no beat da voz): 1) "ESPECIAIS" em leque com Montana Grind, Rodman e turnê do desarmamento (3 s); 2) "SHOW DA SEMANA" com fichas reais (2 s); 3) "MÚSICA EM 4 DÉCADAS" com capa de Better Man (2 s); 4) "SOM X LETRA" com capa de Black na frente e Jeremy/Daughter atrás (2 s) | "Nos Especiais, teve Montana Grind, Rodman e a turnê do desarmamento. Rolou Show da Semana, Better Man no Música em Quatro Décadas e Black no Som e Letra." |
| **6** *(reaproveitar)* | 49,5 a 54,5 s | Vitrine Ato 2 (1,5 a 2 s cada, sincronizado com a voz): 1) "QUIZ DE QUARTA" (artes nº 1 a 4); 2) "TOP 5 DA SEMANA" (capa mais forte); 3) "RESUMÃO DE DOMINGO" (mosaico vivo dos reels) | "Toda semana bateu ponto: Quiz de Quarta, Top Cinco da Semana e o Resumão de domingo." |
| **7** *(regravar)* | 54,5 a 60 s | **54,5 a 57 s:** capas lado a lado de "AGENDA DA SEMANA" e "AGENDA EDDIE VEDDER COVER" + corte rápido da tela real do tutorial "AGENDA" do site. **57 a 60 s:** mapa e cartazes das bandas + número grande "12" | "Teve Agenda da Semana com doze bandas tributo de Pearl Jam e Eddie Vedder pelo país." |
| **8** *(regravar)* | 60 a 66 s | *(0,3 s de respiro na entrada)* Título "HARD TO IMAGINE" + capa nítida da Natália à frente e as outras duas desfocadas atrás (ou Eddu e Rodrigo nítidos se sair após 21/12) | "Nosso quadro novo, Hard to Imagine, traz histórias reais de quem cruzou o caminho da banda." |
| **9** *(reaproveitar)* | 66 a 78,5 s | **66 a 67,5 s:** contagem seca "3, 2, 1" na bateria. **67,5 a 74,5 s:** cortes rápidos de palco + "2027: QUEM SABE A BANDA INTEIRA?". **74,5 a 78,5 s:** vira para "CADA SEGUNDO POR AQUI" | "Em dois mil e vinte e seis o Eddie veio. Quem sabe o Pearl Jam no Brasil em dois mil e vinte e sete? E se não vier, a gente noticia cada segundo." |
| **10** *(regravado 12/12, final do Andre)* | 77 a 94 s | Trilha baixa, só guitarra; fotos de fãs devagar (grade do Ibirapuera, bandeira da Natália, Eddu no palco, bonés do Rodrigo); perguntas escritas na tela no ritmo da fala; fecha no selo `@smufdpj` + `somaisumfadepearljam.com.br` | "De fã para fã: obrigado. E agora a gente quer ouvir você. O que achou desses primeiros meses do Só mais um fã do Pearl Jam? Foi o que você esperava? Tem alguma ideia? Deixa aqui nos comentários. E compartilha com aquele amigo que ama essa banda tanto quanto você." |

Legenda: marcar @sergiovedder, @naah_dmoura_ e as bandas (repost nos stories é o maior alcance).
Rumor da volta com baterista NÃO entra como fato.

## Pendências antes de gravar
- Andre aprovar a v5.
- Trilha APROVADA 12/12 (opção A): trilha-hz `hz-pj-01a` "HZ PJ 01 Rapido Claro" a partir de 24 s nos blocos 0 a 9; bloco 10 só a pista de guitarra do `hz-pj-05b` "Hino Lento" (stems no SSD, entrega-setlists.json). Suno Premier, uso comercial. Voz com pausas de 0,25 s dá 106 s (bloco 10 começa em 88,4 s). Audição: reels-especiais/retro-2026/audicao/retro-trilha-A.mp3.
- Se sair depois de 21/12, Eddu e Rodrigo já estarão postados: mostrar nítidos.
- Contar quizzes no perfil; conferir quantos especiais subiram à mão.
- Conferir se "nos dois dias" e o guitarra verde no palco + Sérgio batem com o que foi postado.
