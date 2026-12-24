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

## Próximas candidatas

Levantamento de 24/12/2026: 227 músicas com letra no site, 137 com alguma pista de origem nos cinco livros.
A leitura foi por trechos: **toda ficha nova ainda passa pela checagem completa**.

**Com cena ou fato concreto (14):** I Am Mine (feita), Alive, Better Man, Corduroy, Daughter, Immortality, Jeremy,
Life Wasted, Light Years, Long Road, Love Boat Captain, Red Mosquito, Wishlist, World Wide Suicide.

**Com origem em uma linha, precisa de pesquisa (9):** Army Reserve, Even Flow, Insignificance, Nothingman, Oceans,
Once e Footsteps, Porch, Sirens, Why Go.

- **Daughter** é a continuação de I Am Mine: ficou pela metade em Roskilde e voltou no show seguinte (Pearl Jam Live!, p. 242).
- **Immortality** serve pra desfazer um mito: foi escrita pouco antes da morte do Kurt Cobain (Pearl Jam Twenty, p. 156).
- **Jeremy** envolve suicídio de um adolescente real: só com muito cuidado, ou fora da série.
- **Black**: rumor, ver "O que não copiar" no estudo.
