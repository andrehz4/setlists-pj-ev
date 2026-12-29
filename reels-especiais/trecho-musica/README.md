# trecho-musica: acha a parte mais marcante de qualquer música

`/Users/andrehz/Documents/Githubhz/setlists-pj-ev/reels-especiais/trecho-musica/achar.sh "/caminho/da musica.mp3" "Pearl Jam Black"`

1. `marcante.py`: pega no YouTube o gráfico de "mais repetidos" do áudio oficial de mesma duração. Sem esse dado, usa os 20 s mais fortes.
2. `separar.py`: separa voz e instrumental (demucs) só em 80 s em volta do pico. Leva 1 a 2 min na primeira vez; depois fica em `cache/`.
3. `analise.py`: lista os começos de frase cantada, com nota (público, força, quanto cresce, repetição do refrão, canto contínuo).
4. Saída em `saida/`: `.json` e três prévias em mp3 (4,3 s só de instrumental e depois a voz). O ouvido do Andre decide.

Prova: em Black escolheu sozinho 3:37,6, a mesma frase do @areyouokaymiles. Teste com resposta conhecida: `uv run --with numpy python teste.py`.
"Refrão" aqui é repetição de harmonia, uma pista, não certeza. `cache/` e `saida/` ficam fora do git (áudio protegido).
