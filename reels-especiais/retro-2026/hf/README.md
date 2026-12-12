# Retrô 2026, montagem HyperFrames (reel 1080x1920, ~111 s)

Roteiro: `/Users/andrehz/Documents/Githubhz/setlists-pj-ev/docs/RETRO-2026-ROTEIRO.md` (v8). Voz: `../voz/`.

1. `ferramentas/prep.sh`: junta o material em `assets/` (fora do git): trechos mudos do Ibirapuera (celular do Andre),
   telas do site (`tutorial-site/gravacoes` + `gravacoes/` daqui), slides dos carrosséis, fontes e efeitos.
2. `node ferramentas/grava-site.mjs [visao]`: grava telas do site real (noticias, gerador, abas). Fórum esconde autor e foto.
3. Capas do IG: rodar o workflow `ig-insights.yml` com modo `inventario`, baixar o artefato para `assets/ig/inventario.json`,
   baixar cada `img` em `assets/ig/<id>.jpg` e rodar `python3 -I ferramentas/catalogo.py` (separa por quadro).
4. Tempos das palavras: mlx_whisper `--word-timestamps True` de cada `../voz/bXX.mp3` em `assets/tempos/`.
5. `ferramentas/render.sh <rótulo>`: `montar.mjs` (index.html a partir de `cenas-a.mjs`, `cenas-b.mjs`, `estilo.css`),
   `audio.mjs` (voz + trilha A + golpes, -14 LUFS) e render em `renders/retro-2026-<rótulo>.mp4`.

Tempos: `tempo.mjs` (respiro antes de cada bloco, contagem 3, 2, 1 antes do b09). Cada cena se ancora numa palavra
da fala com `w('b03a', '670')`. Peças: `prims.mjs` (V vídeo, D bloco, TAG, BIG, NUM, FLASH).
