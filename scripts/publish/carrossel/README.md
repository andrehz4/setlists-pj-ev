# Módulo de carrossel

Do tema ao post no Instagram e no Facebook. Dois jeitos de montar, um jeito só de publicar.

| Jeito | Quando | Exemplos em `reels-especiais/` |
|---|---|---|
| **Peças** (`pecas.mjs`), o padrão | história com fotos e fontes | `montana-grind` (capa pelas peças), `rodman-black` (molde de origem) |
| **Modelo do Claude Design** (`media/carrossel/ranking/modelo.html`) | dados, barras, ranking | `eddie-ranking-solo` |

História real de fã (quadro **Hard to Imagine**): molde próprio, `npm run historia:nova`, guia em `hard-to-imagine/README.md`.

Fora daqui: o carrossel diário de notícias (`scripts/publish/feed/`) e o Show da Semana (`../show-da-semana/`).

## Carrossel novo, passo a passo

1. **Criar:** `npm run carrossel:novo -- meu-tema azul` (paletas: amarelo, laranja, vermelho, verde, verde-forte, azul, rosa).
   Nasce `reels-especiais/meu-tema/` com `gera.mjs`, `legenda.txt`, selo e `.gitignore` (imagens nunca entram no git).
2. **Pesquisar:** ver o que o site já publicou (`media/news/items/`), depois a fonte original. Cada número e cada fala
   precisa de fonte lida. O que só foi anunciado se escreve "foi programado"; o que não confirmou fica fora.
3. **Imagens** em `design/uploads/`: material oficial (trailer com `yt-dlp`, quadro com `ffmpeg -ss`), Wikimedia Commons com
   licença, ou foto própria. Foto de agência (AP, Getty) não. Só escrever o nome da pessoa ou do lugar na foto se a
   origem disser quem ou onde é. Crédito no slide e na legenda.
4. **Escrever os slides** no `gera.mjs` com as peças abaixo. De 2 a 20 slides (a API do Instagram aceita 20 desde 2025).
5. **Ver:** `npm run carrossel:ver -- meu-tema azul` gera, renderiza em `saida/` e abre. Olhar slide por slide: título em
   cima da foto, texto no rodapé, rosto cortado, crédito faltando.
6. **Legenda** em `legenda.txt`: PT-BR, sem travessão, até 2200 caracteres, créditos, fontes e uma pergunta no fim.
7. **Aprovação do Andre** (slides e legenda). Sem o ok dele, para aqui.
8. **Subir:** `npm run carrossel:subir -- meu-tema "03/12 15:30 BRT"` manda pro R2, confere byte a byte e escreve o
   `publicar.json`. Não posta. Mudou um slide depois? Roda de novo: ele usa pasta nova (`-v2`), porque o Cloudflare
   guarda a imagem antiga por horas. O agendamento continua valendo, porque aponta pra pasta do repo.
9. **Commit e push** (o workflow lê da main) e **teste seco:**
   `gh workflow run publish-reel-especial.yml -f pasta=meu-tema -f dry-run=true`. O log tem que dizer `[especial] meu-tema: N imagens`.
10. **Agendar** no TriggerAll (https://triggerall.vercel.app, "Nova Trigger", pelo navegador): GitHub Action, `andrehz4`,
    `setlists-pj-ev`, `publish-reel-especial.yml`, `main`, variável Railway `GITHUB_ACTION`, inputs `{"pasta": "meu-tema"}`,
    cron em UTC (BRT + 3 h; 03/12 15:30 = `30 18 3 12 *`). **Nunca "Disparar agora" com a pasta certa: posta na hora.**
    Receita completa: `/Users/andrehz/Documents/Githubhz/fabrica-quiz/docs/AGENDAR-PUBLICACAO.md`.
    **Tem story-convite? Agenda junto, na mesma hora** (regra de 27/12/2026: nada de "o Andre sobe no Business Suite",
    o de 20/12 e o de 27/12 não saíram assim): vídeo no R2 `especiais/story-<pasta>-<AAAAMMDD>.mp4` e trigger do
    `story-avulso.yml` com o link no input `imagem` (passos 6 e 7 de `scripts/publish/story-aniversario/README.md`).
11. **Conferir depois:** `publicado` aparece no `publicar.json` e chega aviso no Telegram. Não posta duas vezes.

## Peças (`pecas.mjs`)

`capaCheia` (capa de impacto), `slide`, `pagina`, e pro corpo: `em(top, html)`, `foto(arq, larg, alt, giro)`, `texto`,
`titulo`, `grande`, `aspas`, `caixa`, `tag`, `linha`.

- **Capa:** uma imagem só, de borda a borda, com ação ou rosto, e título de 3 linhas. Foto pequena emoldurada de gente de
  costas foi reprovada (Montana Grind, 02/12/2026). `pos` escolhe o recorte; `altura` menor dá menos zoom. Mostrar 2 opções.
- **Título do slide:** uma linha, até uns 18 caracteres em 124 px. Com duas, entra na foto.
- **Tema sensível:** nunca citar método; fechar com o CVV (188). Ver `rodman-black`.

## Arquivos

| Arquivo | Papel |
|---|---|
| `novo.mjs`, `ver.mjs`, `subir.mjs` | Os três comandos. |
| `pecas.mjs` | Peças de HTML. |
| `paletas.mjs` | Cores (`--destaque`, `--fundo`, `--alerta`, `--papel`, `--papel2`, `--claro`). Cor inválida derruba. |
| `render.mjs` | Cada `data-screen-label` vira um JPG 1080x1350 pelo Chrome (`CHROME_BIN` troca o caminho). Tenta 3 vezes: com o Mac cheio o Chrome às vezes cai ao fechar. |
| `especial.mjs` | Publica no IG e espelha no FB. Chamado por `scripts/publish/reel/especial.mjs` quando o `publicar.json` traz `imagens`. |

## Modelo do Claude Design (dados e barras)

Copiar `media/carrossel/ranking/modelo.html` e `support.js` (runtime do Design, NÃO editar) pra `reels-especiais/<tema>/design/`,
trocar textos e fotos (dados das barras no `<script type="text/x-dc">` do fim) e renderizar com
`node scripts/publish/carrossel/render.mjs <pasta>/modelo.html <pasta>/saida azul`. A paleta também aceita JSON parcial:
`'{"destaque":"#00E5FF"}'`. Daí em diante, passos 5 a 11. Mudar o layout: devolver o HTML ao Claude Design.
Precisa do Google Chrome e de internet (fontes do Google Fonts).
