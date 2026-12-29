# Quadro diário "Bruno, você tá bem?" (nome de trabalho)

O Bruno ouve Pearl Jam no quarto, a mãe abre a porta e pergunta algo diferente a cada dia. Ele nunca responde.
O arquivo sai sem música: o Andre liga a música no aplicativo do Instagram.

## Gerar
`/Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/voce-esta-bem/gerar.sh "Black"`
Sai em `saida/<id>.mp4`, com a folha de quadros ao lado. Se parar no meio, o mesmo comando continua.

## Arquivos
- `musicas.json`: a fila de 14 músicas. Por dia mudam pergunta, o que a mãe traz (`cafe`, `prato`, `cobertor`, `chinelo`),
  close da mãe (`close_mae`), frase, arte do pôster, clima da janela, objeto e a paleta do quarto inteiro.
- `bruno.py`: o personagem. `marca.json`: artista, SMUFDPJ no peito da camiseta (único lugar) e duração.
- `som/mae-<id>.wav`: voz da mãe, quando houver (fora do git). Entra sozinha ao gerar de novo, sem refazer os quadros.

## Regras
- Sem letra de música na tela ou em arquivo, nem traduzida. A frase é nossa, sobre o sentimento.
- Título, disco e ano saem do catálogo do site. Conferir depois de mexer na fila (Python com pillow):
  `python3 /Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/formatos/esta-bem/conferir.py /Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/voce-esta-bem/musicas.json /Users/andrehz/Documents/Githubhz/setlists-pj-ev/dados/albums.js`

O motor (quarto, mãe, cachorro, montagem) fica em
`/Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/formatos/esta-bem`.
