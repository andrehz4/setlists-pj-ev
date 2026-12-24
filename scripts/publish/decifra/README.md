# Decifra: a história por trás de uma frase, em reel de ~1 minuto

Um reel por música: a narração conta de onde veio a frase, para no momento exato, a música sobe e o próprio
Eddie canta. Desenho feito à mão (quadro branco) por cima. Módulo apartado (Regra 0): nada aqui posta sozinho.

- `ESTUDO-DECIFRAHITS.md`: estudo dos vídeos que inspiraram o formato (o que copiar, o que não copiar).
- `FONTES.md`: bibliografia e ordem de confiança. **Ler antes de escrever qualquer frase.**
- `fichas/<musica>.json`: roteiro com a fonte de cada frase. Modelo: `fichas/i-am-mine.json`.
- `buscar.mjs <termo>`: procura nos livros e devolve o trecho com a página.
- `conferir.mjs [ficha]`: barra frase sem fonte. Sem ficha aprovada aqui, não se grava voz.

## A regra que manda: não inventar

1. Toda frase narrada é `fato` ou `interpretacao`. Não existe terceira opção.
2. `fato` precisa de uma fonte forte (livro ou fala direta), ou de duas fontes de imprensa.
3. `interpretacao` é a nossa leitura do verso. Nunca diz o que o Eddie sentiu, pensou, quis ou entendeu.
4. Detalhe de cena também é fato: objeto, clima, hora, se estava sozinho. Sem fonte, sai.
5. O que caiu na checagem fica em `descartado`, com o motivo, pra ninguém trazer de volta.
6. Rumor não vira fato por ser repetido. Se for usar, a frase diz que é rumor.

## O molde (60 a 72 s)

| Bloco | Tempo | O que acontece |
|---|---|---|
| Cena | 0 a 30 s | Introdução instrumental. A narração abre numa cena concreta, nunca em data ou currículo |
| Verso | uns 16 s | Narração para. A música sobe, ele canta a frase, a mão escreve a tradução |
| Leitura | uns 18 s | De volta ao violão, música baixa. O que a frase diz e como a história terminou |
| Final | uns 10 s | Ele canta de novo, um segundo verso curto. O desenho aparece completo |

- **A última frase da cena chama o verso** ("escreveu isso aqui"). Quem responde é ele cantando.
- **A narração nunca passa por cima da voz dele.** Os tempos vêm da música, não do texto.
- Emenda de música só no compasso, e conferida no ouvido.
- Fecho sem pergunta e sem pedido falado. O pedido de envio fica escrito na tela.
- Ritmo: até 2,6 palavras por segundo (o `conferir.mjs` mede).

## Passo a passo

1. Escolher a frase (uma só) e buscar a origem: `node scripts/publish/decifra/buscar.mjs "I Am Mine"`.
2. Preencher a ficha com as fontes. Rodar `node scripts/publish/decifra/conferir.mjs`.
3. Andre aprova o texto (`status: "aprovado"`; só ele muda).
4. Marcar os tempos na música (whisper dá o esboço e pula versos; medir de novo em janelas curtas, o ouvido decide) e montar **só o áudio** (modelo: `reels-especiais/decifra-i-am-mine/monta.py`).
5. Áudio aprovado, aí sim o desenho, em cima do ritmo.
6. Postar pelo app do Instagram, marcando a faixa na biblioteca. Isso reduz o risco de silenciar, não elimina.

## Próximas candidatas (só ideia, nada checado além do indicado)

- **Daughter**: em Roskilde ela ficou pela metade; no show de volta ele pediu pra plateia cantar alto
  (Pearl Jam Live!, p. 242). É a continuação natural de I Am Mine.
- **Alive**: ele chamava o verso de maldição, e o público "quebrou a maldição" (Pearl Jam Twenty; Pearl Jam Live!).
- **Present Tense**, **Better Man**: falta apurar a origem.
- **Black**: cuidado, ver "O que não copiar" no estudo.
