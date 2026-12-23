# Manchete de card

Regra única da manchete em qualquer card do Instagram (feed, capa, story, cápsula e os que vierem).
Nasceu em 23/12/2026: o card usava um título curto que perdia a fonte e o gancho da notícia.

## A regra

1. **Qual texto**: a manchete do site (`title_pt`). A curta (`title_ig`, `title_capa`) é só reserva.
   `MANCHETE_CARD=curta` no workflow volta ao comportamento antigo.
2. **Nunca cortar**: manchete longa reduz a letra e ganha linhas (até 5; story até 8).
3. **O bloco não cresce**: a altura nunca passa (folga de 7%) da que tinha com 3 linhas no corpo máximo.
   É isso que impede o texto de invadir a foto ou a tarja.
4. **Largura medida de verdade** (renderiza e mede), não estimada por caractere.
5. **Acento**: com maiúscula acentuada da segunda linha em diante, a entrelinha abre para 1,08.

## Card novo: como usar

```js
import { mancheteDoCard } from "../manchete/index.mjs";

const m = await mancheteDoCard(item, { maxW: 968, fsMax: 78, fsMin: 50, lh: 0.95, letterSpacing: 0.39 });
// m = { fs, lines, lh, cortou }  ->  desenhe as linhas de BAIXO pra cima:
const primeira = ultimaBaseline - (m.lines.length - 1) * m.lh;
m.lines.forEach((l, i) => desenha(l, primeira + i * m.lh, m.fs));
```

- Ancore a manchete pela **última linha** (baseline fixa) e deixe crescer pra cima.
- Tarja e foto se posicionam a partir do topo da manchete (`primeira - m.fs * 0.78`), nunca em número fixo.
- Reserve acima da manchete a altura de 3 linhas no corpo máximo mais 20%.
- Outra fonte que não o Anton: use `ajustarManchete(texto, spec, medir)` passando a sua função de medida.
- Nunca escreva `item.title_ig || item.title_pt` num card: use `headlineOf(item)`. O teste barra.

## Layout com tira ou fundo por linha (ex.: zine)

Bug de 23/12/2026 (cápsula do Bono): a tira da linha de baixo cobriu o pé das letras da linha de cima.
- Desenhe TODOS os fundos primeiro e TODOS os textos depois, nunca linha a linha.
- Linha girada: com 4 ou 5 linhas, reduza o giro (as pontas se cruzam) e abra a entrelinha quando houver acento.
- Teste: `scripts/regressao/zine-tira-cobre-linha.test.mjs`.

## Arquivos

| Arquivo | Papel |
|---|---|
| `regra.mjs` | qual texto (`headlineOf`), quantas linhas por corpo (`linhasNoCorpo`), entrelinha com acento. Sem dependência |
| `ajuste.mjs` | escolhe corpo e linhas com largura medida (`ajustarManchete`, `fitMeasured`) |
| `medida.mjs` | medida real do Anton (carrega o sharp) |
| `index.mjs` | porta de entrada (`mancheteDoCard`) |

## Quem já usa

`slide/card02.mjs` e `slide/capa.mjs` (via `fitManchete`), `cover-styles.mjs` (poster, zine, ingresso),
`story/card.mjs`, `run-publish-capsula.mjs` (capa da cápsula).

## Provas

`manchete.test.mjs` (aqui) e `scripts/regressao/manchete-card-igual-site.test.mjs` (manchetes reais de 75 a
184 caracteres em todos os layouts). Layout novo: acrescente o seu no teste de regressão.

O que fica de fora de propósito: post do X da cápsula (título longo estoura 280 caracteres) e aviso do Telegram.
