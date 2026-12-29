# Bruno em 2D: molde parado no Flow, movimento por código

Gerar: `/Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/voce-esta-bem/2d/quadro.sh "BLACK" "Bruno,|você tá bem?" 16 saida.mp4` (menos de 1 min de Mac).

| Arquivo | Faz |
|---|---|
| `base/2-luz-porta-fechada.jpg`, `base/4-mae-na-porta.jpg` | os dois moldes do Flow (0 crédito), encaixam ponto a ponto. Só no Mac, fora do git |
| `rosto.py` | rosto do Bruno: brisa (aprovado), meio e fechado (piscada) |
| `estados.py` | porta girando, bocas da mãe (0 fechada, 1 meia, 2 bocona), pele dela no tom do Bruno, expressões (pisca, olha, duvida, revira, suspira) |
| `mesa.py` | escreve no caderno, caneca, notebook e papelzinho; muda pela música (campo `mesa` do `../musicas.json`, ou disco e ano automáticos) |
| `acabar.py` | pôster da música, azul do quarto, clarão, sombra macia, vinheta (`TRACO=1` engrossa o contorno) |
| `animar.py` | tempos, pergunta na porta (fonte `fontes/YanoneKaffeesatz.ttf`, a mais parecida com a da referência, licença OFL; sem balão), corte aos 4 s, piscada, reação da mãe (`MAE`), respiração do Bruno e do cachorro, linhas de TV |
| `fabrica/` | teste do Bruno todo por código em 4 estilos do kit lemo-opuscar (toon, pontos, papel, mangá) |

Regras do Andre: Bruno com cara de brisa (sem sobrancelha, dois pontinhos, boca torta) e quase sem reação; mãe branca, rosto redondo, bocona aberta;
traço do ambiente fino; SMUFDPJ só na camiseta; sem letra de música na tela;
a pergunta aparece sempre na luz da porta, sem balão.

Falta: ok no teste; versão no HyperFrames; voz da mãe e som da porta; cor do quarto e pôster por música (`../musicas.json`; hoje a arte e o azul são fixos de Black);
32 s; mudar mais uma coisa grande no quarto antes de publicar (sugestão: janela com chuva), porque a pose e os móveis ainda lembram a referência (@areyouokaymiles, que já fez um de "Black").
