# Brazilcaster por dentro

POC vertical para mandar ao Sérgio Vedder. **NÃO publicado; só postar com o ok dele.**
- **v3 (atual): `renders/brazilcaster-v3.mp4` (77,2 s), com narração da Ana Alice** entre as falas do Sérgio; `-v3-celular.mp4` é a leve.
- v1: `renders/brazilcaster.mp4` (18 s). v2: `renders/brazilcaster-v2.mp4` (48,4 s) e `-v2-celular.mp4` (leve). Renders fora do git.

## Narração
Textos em `ferramentas/falas.mjs`, gravação em `ferramentas/voz.mjs` (conta paga, cache em `assets/voz/`, fora do git). Início de cada fala e
cortes em `js/tempo.js`. Mudou um dado: trocar a fala e o texto da tela, gravar, ajustar `VOZ` e `C`, som.mjs, render.

## Roteiro da v2 e da v3
Cartão do Sérgio (5 s), Eddie tocando, a Telecaster original em preto com os dados, giro que troca para a Brazilcaster, vista explodida,
bandeira e close do escudo, símbolo EV, estrelas, foto e pau-brasil, estojo, montagem final, cartão do Sérgio (5 s). Cortes em `js/tempo.js`.

## Colocar o Sérgio
1. `node ferramentas/tempos.mjs <segundos da abertura> <segundos do fechamento>`.
2. Vídeo dele: em `index.html`, trocar a div `sergio-abre` (e `sergio-fim`) por `<video class="clip real" muted playsinline>` com os mesmos
   `data-*`, mais um `<audio>` com `id` para a voz. Só áudio: manter o cartão, mudar o texto e acrescentar o `<audio>`.
3. `node ferramentas/som.mjs` e `npx hyperframes@0.8.114 render --output renders/brazilcaster-v4.mp4 --fps 30`.

## Dados da guitarra ORIGINAL do Eddie (nunca apresentar como da Brazilcaster)
| Na tela | Fontes |
|---|---|
| 1963 (ano atribuído, sem número de série) | guitarworld.com (troféu Vedder Cup, 26/08/2025); guitarlobby.com; o Sérgio fala em "réplica de 1963" |
| Holo Flake, preto com brilho | guitarlobby.com; thepaintedplayer.co.uk (loja de réplicas) |
| P-90 no braço | guitarlobby.com; thepaintedplayer.co.uk; equipboard.com (não garante que é a mesma guitarra) |

Fora por ter uma fonte só, ou nenhuma: captador da ponte, escala, trastes, madeira, escudo branco (no 3D, o branco segue o guitarlobby.com).
O 3D preto é ilustração: faltam o corte de madeira aparente, os adesivos e a fita da guitarra real.

## Imagens reais (mudas, com crédito na tela): `zsh ferramentas/recortes.sh`
- Reinaldo Mendes, Brasília 17/11/2015 (gif4ejUtssY): fundo, Eddie tocando, close do escudo. Fernando Bartelle (kT2CqCsHTLc): bandeira.
- Entrevista ao canal Aléxia Loren (he_0EtAXtSE): foto e estojo. O fotógrafo da foto impressa não foi identificado.

## Conferência
- Símbolo EV traçado da bandeira, do estojo e do close. Fica em pé na posição de tocar (girado 90 graus no modelo).
- Aproximado, sem foto: traseira, interior, tensor, logotipo, casas das estrelas, tipo dos captadores.
- `check`: roda com `data-no-timeline` na raiz (o movimento vem do `hf-seek`).
