# Bruno em 2D: molde parado no Flow, movimento por código

**Um comando por música** (cerca de 1 min e meio): `/Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/voce-esta-bem/2d/quadro.sh "Given to Fly"`
Sai em `/Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/voce-esta-bem/saida/`: `bruno-<id>.mp4` (com a música) e `bruno-<id>-sem-musica.mp4` (para ligar a faixa no Instagram).
Opcionais: 2º argumento = segundo do corte (0 = automático); 3º = duração (14).

| Arquivo | Faz |
|---|---|
| `base/2-luz-porta-fechada.jpg`, `base/4-mae-na-porta.jpg` | os dois moldes do Flow (0 crédito), encaixam ponto a ponto. Só no Mac, fora do git |
| `preparar.py` | lê a música em `../musicas.json`; pôster e vista da janela vêm das artes do kit 3D (`estudio-animacao/reels-3d/formatos/esta-bem`) |
| `rosto.py` | rosto do Bruno: brisa (aprovado), meio e fechado (piscada) |
| `mesa.py` | escreve no caderno, caneca, notebook e papelzinho (campo `mesa`, ou disco e ano automáticos) |
| `janela.py` | janela desenhada por código, com chuva, garoa ou noite limpa (campo `clima`) |
| `estados.py` | porta girando, bocas e expressões da mãe, pele dela no tom do Bruno |
| `acabar.py`, `cor.py` | luz, sombra macia, vinheta; pinta o quarto na cor da música (`paleta.parede`; Black fica no azul aprovado) |
| `animar.py`, `camadas.py`, `fita.py` | tempos, pergunta na luz da porta, corte em duas camadas, `pensamentos` na tela, respiração, fita velha |
| `voz-mae.mjs`, `som.py` | voz da mãe (aprovada: Dani, carioca), porta, chuva e a curva de volume da música |
| `momento.py` | acha no SSD o áudio e a frase cantada que cai no corte (`../som/musicas-locais.json`, fora do git; campo `momento` pode ser trocado à mão) |
| `fabrica/` | teste antigo do Bruno todo por código em 4 estilos |

Regras do Andre: Bruno com cara de brisa (sem sobrancelha, dois pontinhos, boca torta) e quase sem reação; mãe branca, rosto redondo, bocona aberta;
traço do ambiente fino; SMUFDPJ só na camiseta; sem letra de música na tela; a pergunta aparece sempre na luz da porta, sem balão.

Receita medida em 10 vídeos da referência (@areyouokaymiles): 14 s; porta em 1,2 s; música quase muda no começo, subindo até a fala (2,2 s); voz bem mais alta;
corte entre 3,3 e 3,9 s, logo depois da fala, com a música cheia; dali em diante só a letra troca (aqui, os pensamentos do Bruno).

Falta: áudio de Daughter e Indifference no SSD; ok do Andre nos trechos escolhidos. Risco: música embutida pode ser silenciada pelo Instagram; por isso existe a versão sem música.

## PADRÃO DO QUADRO (29/12/2026, medido no original segundo a segundo). Vale sobre o que estiver acima.
**Espírito: a mãe pergunta se ele está bem, ele não diz nada, e a letra da música responde.**
`/Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/voce-esta-bem/2d/quadro.sh "Black"` faz tudo e para se `conferir.py` achar regra quebrada.

1. Abertura: só instrumental, alto, com a voz retirada (`trecho.py`, módulo `reels-especiais/trecho-musica`).
2. 1,2 s: a porta já aparece aberta, sem animação. A mãe olha muda até 2,5 s (`P` em `animar.py` e `som.py`, sempre iguais).
3. "Bruno, você tá bem?", sempre a mesma frase e voz. Boca aberta e parada. A música só abaixa aqui. Muda a `cena`: porta, perto, ombro, fresta (`cenas.py`).
4. Corte seco para o Bruno; 0,35 s depois (`RESPIRO`) a voz cantada entra na parte mais ouvida da música.
5. A letra aparece frase por frase no tempo do canto (`letra.py`, texto de `media/letras/en.json`); a última fica até o fim.
6. Só o Bruno fica imóvel. Em volta dele sempre há vida, e o jeito muda por música (campo `vida`, `ambiente.py`): mãe, cachorro, vapor do café, abajur, janela, parede, ar.
   A legenda também muda (`legenda.py`: tom e entrada) e leva a tradução pequena entre parênteses. **Checklist de cada vídeo: `/Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/voce-esta-bem/CHECKLIST.md`.**
7. `luz` escurece o quarto e deixa a porta acesa (Black: 0.6).

Trocar o trecho: `trecho.py <id> 2` usa o segundo da lista e fixa. Letra e áudio ficam em `som/`, fora do git. Uma música por vez: três juntas travaram o Mac.
