# Briefing pro Claude Design: molde "em números" (@smufdpj)

> Virou estilo compartilhado em 14/12/2026: /Users/andrehz/Documents/Githubhz/design/estilos/numeros-wrapped (spec completa, molde por JSON, exemplo). Use de lá; esta pasta é só o primeiro teste.

## O que é
Um molde de carrossel do Instagram (1080x1350, 4:5) pra posts especiais com números: balanço do ano, marco de
seguidores, números de turnê, agenda das bandas tributo. Cada slide traz um número grande. Página fan-to-fan de
Pearl Jam, brasileira, tudo em PT-BR.

## Referência de estilo
O "Rock Hall 2026 Wrapped" do Rock and Roll Hall of Fame (13 slides, prints em `referencia/01.png` a `13.png`, não vão
pro git). Queremos a LINGUAGEM, não a arte: nada de logo, foto ou texto deles.

O que faz o estilo funcionar:
1. Título no topo é nome de música com reticências ("CEREMONY...", "A SONG FOR YOU..."). No nosso caso, sempre
   música do Pearl Jam ou do Eddie, com ligação com o número ("EVEN FLOW..." pra quantidade de posts).
2. O número é o herói: grotesca bold enorme, entrelinha apertada e tracking negativo.
3. Dígitos redondos (0, 3, 6, 8, 9) "fatiados": uma tira fina no topo e outra na base, levemente deslocadas e
   esticadas. É o detalhe que dá a assinatura.
4. Abaixo do número vem um rótulo em caixa alta, curto, às vezes com uma linha pequena de complemento em caixa baixa.
5. O fundo de cada slide muda: cor chapada saturada (amarelo, laranja, verde-limão, azul, rosa, preto) ou foto
   escurecida. Tinta só preta ou branca.
6. Variações de layout:
   - ícone chapado grande (pessoas, avião);
   - mapa em silhueta com etiqueta de borda arredondada e lista;
   - quatro fotos nos cantos com o número no meio;
   - faixa de foto na metade de cima;
   - número gigante vazando pelas bordas, com o rótulo numa faixa que corta os dígitos;
   - desenho em traço fino atrás do número (o deles é o troféu; o nosso pode ser um disco ou uma guitarra).
7. A marca fica sempre embaixo, no centro, pequena. A nossa entra como texto serifado "SÓ MAIS UM FÃ / DE PEARL JAM".
   O selo colorido não combina com cor chapada.

## Teste já feito (números FICTÍCIOS)
`saida/slide-01.png` a `08.png` e `saida/folha-ficticio.jpg`, gerados por `gera.mjs` + `estilo.css` (HTML no Chrome
headless, fonte Inter, mapa do Brasil a partir de `media/agenda/geo/ufs.json`). Pode mandar junto como ponto de partida.

## O que pedir ao Claude Design
- Um sistema de 8 a 10 tipos de slide nesse molde, com a paleta e a tipografia definidas como tokens.
- Uma versão melhor do dígito fatiado (no teste é recorte por CSS clip-path; pode ser SVG).
- Uma marca/rodapé nosso que funcione sobre cor chapada e sobre foto.
- Um slide de capa e um de fecho com chamada ("qual número te surpreendeu?").
- Entregar em HTML com o texto de cada slide em variável, pra eu trocar números e títulos por código.

## Restrições
- Nunca usar foto de pessoa gerada por IA. Foto real só com crédito.
- Sem travessão nos textos. PT-BR. Número no padrão brasileiro (1.248; 4,6 MIL).
- Título em inglês (nome da música) e o resto em português.
