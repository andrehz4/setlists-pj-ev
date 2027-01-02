# Chamada pra legenda (cápsulas)

O leitor não percebia que o texto estava na legenda (pedido do Andre, 01/01/2027).

- `index.mjs`: slide final que imita a legenda do Instagram, com o começo do título real e o dedo no "mais".
- `rodape.mjs`: rodapé amarelo "A história continua na legenda" nos slides de citação (editorial e revista).
- `mao.mjs`: a mão em SVG (emoji depende de fonte do sistema).

Liga com `CAPSULA_CHAMADA=legenda` (em `.github/workflows/publish-capsula.yml`). Apagar a linha volta ao slide antigo.
Diz "a história continua", não "matéria completa": texto longo é cortado no limite de 2.200 caracteres da legenda.
