# Guitarra por dentro (piloto)

Vídeo vertical de 15 s: a guitarra abre, a câmera entra no captador e tudo se remonta. Prova de conceito, não publicado.
Referência de formato: Unboxing na Lata, youtube.com/watch?v=2nGincpYh1M, de 1:40 a 2:15.

- `js/base.js` materiais e formas; `js/corpo.js`, `js/braco.js`, `js/ferragens.js` as peças; `js/cena.js` câmera e abertura;
  `js/textos.js` títulos, etiquetas, contador e ondas. Tudo é função do tempo, sem relógio nem sorteio.
- Som: `node ferramentas/som.mjs` (trilha livre do repo, efeitos do tutorial-site, acorde sintetizado).
- Vídeo: `npx hyperframes@0.8.114 render --output renders/guitarra-desmontada.mp4 --fps 30` (cerca de 2 min).

Pendências: o `check` acusa `missing_timeline_registry` (three.js anima pelo `hf-seek`, sem linha do tempo GSAP), então
layout e contraste não são auditados e o render espera 45 s à toa. Não registrar linha do tempo vazia só para calar o erro.
"8.000 voltas" é valor aproximado sem fonte citada: confirmar antes de publicar.
