# Checklist de cada "Bruno, você tá bem?"

O comando `/Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/voce-esta-bem/2d/quadro.sh "Música"` confere sozinho os itens com [auto] e para se um falhar.

## Antes: ficha da música em `musicas.json`
- [ ] `titulo`, `disco`, `ano`, `mesa` e `paleta` da música (cor do quarto, pôster, notebook, caderno)
- [ ] `mesa`: a primeira linha do caderno é a data da postagem, `dd/mm`, igual à do `publicar.json`; mudou a data, refaz o vídeo
- [ ] `chave` (só se precisar): nome da música em `media/letras/en.json`, quando é diferente do `titulo` do pôster
- [ ] `clima`: chuva, garoa ou limpo
- [ ] `cena` da mãe diferente da véspera: porta, perto, ombro, fresta
- [ ] [auto] `luz`: quarto escuro, porta acesa (0.55 a 0.72)
- [ ] [auto] `vida`: combinação pensada pelo tema e diferente das vizinhas
  - `janela`: raio, estrelas, cadente, aviao, fogos, lua (cheia), eclipse, nada. **Se o caderno fala do ceu (lua cheia, eclipse), a janela tem que mostrar**
  - `parede`: farol, agua, nuvem, sirene, brasa, nada
  - `abajur`: respira, falha, vela
  - `ar`: poeira, plumas, fagulhas, nada
  - `cafe`: fervendo, fino
  - `mae`: aflita, desconfiada, cansada, carinhosa
  - `cachorro`: assustado, curioso, sonhador, dorminhoco (`gestos.py`)
  - `cao`: [segundos por respiração, força]
- [ ] [auto] `legenda`: entrada da letra, sobe, escreve, chuva, respira ou treme (o tom vem de `paleta.tinta`)
- [ ] Áudio da música em `som/musicas-locais.json`

## O que nunca muda
- [ ] [auto] Frase "Bruno, você tá bem?", sempre a Dani; a emoção (preocupada, carinhosa, aflita) segue o humor `mae` da ficha
- [ ] [auto] Abertura só com instrumental, voz retirada
- [ ] [auto] Trecho perto do mais ouvido pelo público
- [ ] [auto] Corte seco entre 3,6 e 5 s, e o canto entra logo depois
- [ ] [auto] Letra na tela, no tempo do canto; a última frase fica até o fim
- [ ] [auto] Letra em ritmo de canto (mais de 0,45 s entre frases)
- [ ] Música nova: `2d/letras.sh <id>`, ler frase por frase e gravar a versão revisada em `som/letra-fixa/<id>.json`; cada frase com a tradução só do pedaço cantado
- [ ] [auto] Tradução pequena, entre parênteses, embaixo de cada frase (`media/letras/pt.json`)
- [ ] [auto] Bruno imóvel depois do corte

## O que sempre tem vida (o jeito muda, a presença não)
- [ ] [auto] Mãe pisca e muda de expressão
- [ ] [auto] Cachorro respira e abre o olho de vez em quando, também no plano de perto
- [ ] [auto] Vapor sai do café
- [ ] [auto] Abajur oscila
- [ ] [auto] Chuva ou garoa, quando o clima pede
- [ ] [auto] Efeitos de `janela` e `parede` da ficha

## Olho e ouvido (ninguém confere por nós)
- [ ] A frase da letra responde mesmo à pergunta da mãe? Senão, `trecho.py <id> 2` (ou 3) e gerar de novo
- [ ] A letra bate com o canto e não tapa a mãe
- [ ] Nenhum efeito rouba a cena da cara do Bruno
- [ ] A música entra no ponto certo, ouvida com fone
- [ ] Capa: imagem separada (`capa.py`), nunca dentro do vídeo; frase legível, nome da música em cor viva
- [ ] Data comemorativa no dia? Música, janela (fogos) e legenda combinando
- [ ] Ok do Andre antes de publicar

## Trocar um vídeo que já está agendado
- [ ] Nome novo no `publicar.json` (`-v4`, `-v5`), nunca por cima do antigo: o endereço antigo fica em cache
- [ ] `2d/subir.sh <ids>` sempre com os ids escritos: sem ids ele sobe tudo que passou no lote
- [ ] Só dar push do `publicar.json` depois que o `subir.sh` conferir o tamanho no ar
