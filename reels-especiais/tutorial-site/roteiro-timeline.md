# Tutorial do site, episódio 1: a Timeline

Vídeo narrado (ElevenLabs) mostrando o caminho real, do toque no link da bio até tocar, ler e aprender uma música.
Molde técnico: o mesmo do tutorial das bandas (`reels-especiais/tutorial-bandas/ferramentas/`): gravação real da
página no celular (390x844, DPR 2), voz por cena, trilha com ducking, legenda queimada, montagem em HyperFrames.

## 1. Formato

- Vertical 1080x1920, **cerca de 65 s** (cerca de 165 palavras a 160 por minuto, mais respiros). Cabe em Reels e Stories.
- **Série**: este é o episódio 1. Próximos: Cifras & Tabs, Agenda, Raridades, Fórum. Mesma abertura e mesmo fecho
  em todos (gravados uma vez, não gastam crédito de novo).
- **Show usado nas telas**: Pacaembu, 02/12/2005 (`pj-2005-12-02`). Primeiro show do Pearl Jam em São Paulo (a estreia no Brasil foi em Porto Alegre, 28/11/2005), abre com
  **Go**, tem 26 faixas de áudio no site. E o vídeo sai hoje, 02/12, 21 anos depois: o gancho vem de graça.
- Voz: **Jessica** (a aprovada de ouvido em 22/11), modelo `eleven_v4`, `language_code: pt`.
- Efeitos do ElevenLabs (Sound Effects, `/v1/sound-generation`): toque de tela, whoosh curto na troca de seção,
  papel deslizando quando a gaveta do show abre, chiado de vinil de 1 s na abertura. Volume baixo, nunca por cima da voz.
- Legenda queimada (a maioria assiste sem som). Áudio dos bootlegs entra só em trecho curto e baixo (ver seção 4).

## 2. Roteiro cena a cena

Texto depois de **NARRAÇÃO** é o texto exato da voz. **SFX** é efeito do ElevenLabs.

### Cena 1, gancho. 0:00 a 0:05

NARRAÇÃO:
> Dois de dezembro de 2005. Pacaembu. O primeiro show do Pearl Jam em São Paulo começou assim.

- Tela: card do show na Timeline, em close no "Go" do topo do setlist. Logo depois, a faixa já tocando (2 s de áudio).
- SFX: chiado de vinil de fundo, corta seco quando a música entra.
- Apoio: "PACAEMBU, 02/12/2005".

### Cena 2, o caminho. 0:05 a 0:13

NARRAÇÃO:
> E dá pra ouvir de novo, música por música. É só tocar no link da bio do Só mais um Fã e abrir a Timeline.

- Tela: perfil @smufdpj (print do perfil montado, não gravação do app do Instagram), dedo no link, site abrindo
  em Notícias, toque na aba **Timeline**.
- SFX: toque, whoosh na troca de aba.
- Apoio: "LINK NA BIO > TIMELINE".

### Cena 3, a Timeline. 0:13 a 0:21

NARRAÇÃO:
> Aqui estão vinte e cinco shows do Pearl Jam e do Eddie Vedder, ano a ano. Toca no show que você foi.

- Tela: rolagem pelos cards por ano (2005, 2011, 2013...), filtro Pearl Jam / Eddie Vedder, toque no card do Pacaembu.
- SFX: papel deslizando quando a gaveta abre.
- Apoio: "25 SHOWS. PJ E EDDIE".

### Cena 4, o setlist. 0:21 a 0:31

NARRAÇÃO:
> Abre o setlist completo. Do lado de cada música, quantas vezes o Pearl Jam já tocou ela na vida. Go, por exemplo: trezentas e cinquenta e cinco.

- Tela: gaveta com o setlist, zoom na linha 01 (a da sua imagem): GO, 355× EVER, ♪, LETRA/TRADUÇÃO, ANÁLISE, TAB, Vs.
- Apoio: seta no "355× EVER" com "QUANTO MENOR, MAIS RARA".

### Cena 5, ouvir. 0:31 a 0:38

NARRAÇÃO:
> Viu a notinha? Quer dizer que tem o áudio daquela noite. Um toque e ela toca.

- Tela: dedo na linha, player abrindo, 3 s da faixa.
- Apoio: seta no "♪".

### Cena 6, letra e tradução. 0:38 a 0:45

NARRAÇÃO:
> Em Letra e Tradução, você canta junto em inglês e entende cada verso em português.

- Tela: toque em LETRA/TRADUÇÃO, painel abrindo abaixo da faixa, rolagem lenta.

### Cena 7, análise. 0:45 a 0:51

NARRAÇÃO:
> Em Análise, a história da música: do que ela fala e de onde ela veio.

- Tela: toque em ANÁLISE, abas PT, EN e opinião.

### Cena 8, tab. 0:51 a 0:59

NARRAÇÃO:
> E se bater vontade de tocar, a cifra e a tablatura já estão ali. Tem uma seção inteira só disso, a Cifras e Tabs.

- Tela: toque em TAB, cifra abrindo; corte rápido (1 s) pra aba **Cifras & Tabs** no menu.
- SFX: whoosh no corte.
- Apoio: "TAMBÉM NA ABA CIFRAS & TABS".

### Cena 9, fecho. 0:59 a 1:05 [fixo da série]

NARRAÇÃO:
> Só mais um Fã de Pearl Jam. Link na bio. E me conta: qual foi o seu show?

- Tela: selo da marca, endereço somaisumfadepearljam.com.br, seta pra bio.
- SFX: chiado de vinil voltando e fechando.

**Total de narração: cerca de 165 palavras.**

## 3. Grafia pra voz (testar antes de gastar)

| Na tela | No texto da voz | Por quê |
|---|---|---|
| 2005 | dois mil e cinco | evita "vinte zero cinco" |
| 355× | trezentas e cinquenta e cinco vezes | número com × |
| Só mais um Fã | Só mais um Fã | já testado no reel da agenda |
| Vs. | (não falar) | lido como "vê ésse" |
| Tab | tablatura | "tab" sozinho sai em inglês |

## 4. Cuidados

- **Áudio do bootleg**: trechos de até 3 s, abaixo da voz. É gravação de show, mas o IG reconhece a música
  pelo áudio; mesmo cuidado do reel semanal (ver Gotchas no CLAUDE.md). Se o IG mutar, a versão B troca por trilha
  royalty-free e mostra só a onda do player.
- **Letra e cifra na tela**: rolagem rápida, sem parar em estrofe inteira legível (direito autoral).
- **Instagram**: nada de gravar o app do IG por automação. A cena 2 usa print do perfil montado como tela.

## 5. Produção (proposta, antes de mexer em código)

1. Gravar a voz das 9 falas (cerca de 900 caracteres, uma conta só dá conta) e ouvir antes de seguir.
2. Gerar os 5 efeitos no Sound Effects do ElevenLabs (cache em `assets/sfx/`).
3. Gravar as telas reais com o `grava.mjs` adaptado (blocos: timeline, setlist, letra, analise, tab).
4. `tempos.mjs` + `compor.mjs` + `audio.mjs` do tutorial das bandas, apontando pra esta pasta.
5. Render, conferir no celular, publicar.
