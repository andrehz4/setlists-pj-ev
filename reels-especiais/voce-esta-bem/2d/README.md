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

## Padrão do Black (29/12/2026, medido no original)
- Frase fixa e voz única (`som/mae.mp3`). A cada música muda a `cena` da mãe: porta, perto, ombro ou fresta (`cenas.py`).
- A mãe aparece em 1,2 s, fica muda 0,65 s a mais e pergunta em 2,5 s (`P` em `animar.py` e `som.py`, sempre iguais).
- `luz` na fila escurece o quarto e deixa só a porta acesa (Black: 0.6; sem o campo, fica como está).
- Bruno não responde. `PENSAMENTOS=1` religa os textos.
- Gerar UMA música por vez: três juntas travaram o Mac.
