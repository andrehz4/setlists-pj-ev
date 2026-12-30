# Cenário único: imagem pronta no fundo, boneco 3D na frente

Estudo de 30/12/2026, trazido do Terra Gentil (aprovado lá pelo Andre no mesmo dia). **Aqui ainda não foi testado nem gerado nada.**

## A ideia

O fundo não é modelado. É uma imagem do Google Flow, com o cenário inteiro e ninguém nele. O Blender renderiza só os
bonecos e a sombra deles, em PNG transparente, e um programa cola por cima da imagem.

| | Tudo em 3D | Cenário único |
|---|---|---|
| Render por quadro (medido lá) | 7,1 a 8,6 s | 0,7 s |
| História de 74 s (conta deles) | 3h30 a 4h15 | uns 22 min |
| Crédito do cenário | peças do Meshy | 0 (Flow) |

A nossa abertura do Black levou 14 min para 203 quadros (4 s cada). As resoluções das provas não são iguais: medir aqui antes de prometer tempo.

## Como eles fizeram

1. **Cena-alvo:** imagem vertical no Flow com cenário e personagens juntos, até o Andre aprovar o visual.
2. **Cenário vazio:** a mesma imagem, editada no Flow para tirar os bonecos e o que muda a cada história. 1530 x 2720.
3. **Câmera casada:** a câmera do Blender imita a da imagem (lente, altura, horizonte), para o pé pisar no chão certo.
4. **Chão invisível:** planos sem cor que só recebem a sombra. Sem eles o boneco flutua.
5. **Luz casada:** sol no mesmo lado e na mesma cor da imagem.
6. **Câmera que se mexe:** é um recorte da imagem, e a lente do 3D faz o mesmo recorte. Um cenário serve ao plano aberto e ao fechado.
7. **Fundo vivo:** nuvem anda, morcego voa, folha balança, e o fundo desfoca nos closes.

Código, só leitura, em `/Users/andrehz/Documents/Githubhz/instagram-terragentil/historinha-3d/elenco-novo/`: `prova_foto.py` (bonecos,
sombra, câmera), `compor.py` (colagem e fundo vivo), `olhar.py` (cabeça mirando quem escuta).
Prova: `/Users/andrehz/Documents/Githubhz/instagram-terragentil/saida/elenco-meshy/prova-tres/prova-cenario-foto.mp4`.

## Receita, respondida pela sessão que fez (30/12)

**Flow:** Nano Banana 3, 2K, 9:16, raciocínio Alto, 0 crédito. Saiu no primeiro pedido, com 2 opções (uma perdeu a porta da casa).
O pedido da cena-alvo se perdeu; o de esvaziar, com a cena-alvo como referência, segue esta forma:

> Edit this image: keep exactly the same camera, framing, light, sky, [cada coisa que fica]. Remove [cada personagem e objeto que
> sai]. Fill in what was behind the characters naturally: [o que há atrás]. No people, no characters, no text other than [a placa].

**Câmera:** conta com medidas lidas no olho, sem calibrar.
- Escolher na cena-alvo um personagem de altura conhecida e marcar pés e topo da cabeça. Supor a câmera a 1,75 m, na horizontal.
- Horizonte: altura da câmera / altura da pessoa = (y dos pés - y do horizonte) / altura da pessoa em pixels.
- Distância = foco em pixels x altura da pessoa / altura em pixels. Lente 42 com sensor vertical 36 foi escolha, não medida.
- A câmera fica reta e o horizonte se ajusta pelo `shift_y`, para as linhas verticais não tombarem.
- Casou para quem está nos pés medidos. **Em outra profundidade ninguém conferiu:** com a banda espalhada no palco, conferir cada um.

**Erros que já custaram tempo lá:**
- Sombra invisível: o valor de luz cheia (`L0`) tem de somar todas as luzes.
- Sombra longa passou por cima da cerca da imagem: sol mais alto e plano de sombra cortado antes do objeto.
- Pé na borda do canteiro: recuar o boneco.
- Juntar **fora** do Blender, com PNG transparente: a conversão de cor dele altera a imagem.
- Resplendor desligado com transparência (precaução, não testado). Limitar o recorte para não sair da imagem.

**Close:** desfoque de 3,2 px nas pessoas e 1,6 px no Gentileza, conferido só em quadros parados e reduzidos. Eles vão gerar
imagens próprias por ângulo: olhar o resultado antes de decidir o nosso.

**Peça na frente do boneco (ainda não feito lá):** pedir ao Flow a mesma cena com e sem a peça, tirar a máscara da diferença
e colar depois do boneco, com o mesmo recorte. Se alguém encosta na peça, ela é 3D.

## O limite

- A câmera aproxima, afasta e desliza, mas **não dá a volta** no personagem. Outro ângulo pede outra imagem.
- Boneco não passa por trás de coisa que está na imagem, a menos que essa coisa seja recortada em camada própria.
- Close grande amplia a imagem (lá, de 2,5 a 3,4 vezes): o desfoque ajuda a esconder.
- Luz que pisca ou muda de cor no fundo não ilumina o boneco sozinha: precisa mudar nos dois juntos.

## Adaptação para nós (proposta, a testar)

| Cenário | Para quê | Fundo vivo | Na frente do boneco |
|---|---|---|---|
| Palco | a banda tocando; serve a toda história | luzes, fumaça, plateia | retorno, pedestal |
| Posto de San Diego à noite | Black, cena 4 | letreiro piscando, mariposa | balcão com o gravador |
| Quarto com a parede de fotos | Black, cenas 1 e 6 | cortina, tinta escorrendo | nada |
| Rua com parque | Black, cena 7 | folhas, balanço | nada |

- **Fica em 3D:** boneco, guitarra, baixo, baqueta, microfone, pedestal e a bateria em que o Boom encosta. **Vira imagem:** o resto.
- **O palco é o caso mais difícil:** luz forte e colorida, fumaça e chão que reflete. O quintal deles tem sol fixo. Se a luz não
  casar, o boneco parece adesivo. Testar nele antes de adotar.
- **Pedido da imagem:** vertical, câmera reta na altura do peito, chão visível até a borda de baixo, espaço vazio onde os bonecos
  entram, luz com direção clara, ninguém no palco. Nenhuma marca no fundo: selo em um lugar só por cena.

## Teste mais barato, quando o Andre liberar

Um palco vazio no Flow (0 crédito), a guitarra e o Eddie que já temos, 5 s, um plano aberto e um close. Responde o que falta
saber: se a luz de palco casa, quanto a imagem aguenta de close e o tempo por quadro nosso. Não depende dos bonecos novos.
