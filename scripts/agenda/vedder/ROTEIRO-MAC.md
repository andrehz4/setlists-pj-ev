# Roteiro pra sessão do Mac: ligar a agenda Eddie Vedder

Para o Claude Code no terminal do Mac. Feito em 02/12/2026 numa sessão na nuvem, que não podia gravar em
`.github/workflows/` nem gravar voz. Seguir em ordem, mostrando cada resultado ao Andre. **Nada é publicado no
Instagram sem o Andre dizer "pode".** Contexto do módulo: `scripts/agenda/vedder/README.md`.

Urgente: tem show do Eddu Vedder em **03/12 (Osasco, 21h)**. Para o story desse dia sair no nome do artista, os
passos 1 a 6 precisam estar feitos antes das **10:37 BRT** (horário do `agenda-story.yml`). Sem eles, o show sai no
story normal da Lost Dogs; nada quebra.

## 1. Pegar a branch

```
git fetch origin ccr-e1df4fec-aoyf8g
git checkout ccr-e1df4fec-aoyf8g
npm ci
npm run fontes:mac        # sem isso os slides saem com fonte genérica no Mac
npm test                  # esperado: só 6 falhas em recorte-rosto.test.mjs, que já falham na main
```

## 2. Workflow do post de quarta (o motivo de usar o Mac)

A sessão na nuvem não tinha permissão de `workflow` no GitHub. O arquivo está pronto:

```
git mv scripts/agenda/vedder/agenda-vedder.yml.pendente .github/workflows/agenda-vedder.yml
```

Tirar do `scripts/agenda/vedder/README.md` a linha da tabela que fala do `.pendente`. Commit e push na mesma branch.

## 3. Vozes do story (48 falas, ~2.700 caracteres do ElevenLabs)

```
node scripts/agenda/redes/gravar-voz.mjs --dry-run      # lista o que falta
```

- Com `ELEVENLABS_API_KEY` no Mac: `node scripts/agenda/redes/gravar-voz.mjs --no-git`, depois tocar pro Andre
  (`afplay <arquivo>`) uma abertura de cada artista, nas duas vozes (Bella e Chris). Os arquivos estão em
  `media/agenda/voz/`; o nome sai de `arquivoDaFala(texto, voz)` em `scripts/agenda/redes/voz.mjs`.
  - Pronúncia ruim ("Eddu" lido como "Edu", "Vedder" estranho)? Ajustar o mapa `FALADO` em `voz.mjs`
    (ex: `"Eddu Vedder": "Édu Véder"`), apagar só os mp3 daquele artista e gravar de novo.
  - Aprovado: commit de `media/agenda/voz/` e push.
- Sem a chave no Mac: depois do passo 5, `gh workflow run agenda-voz.yml` (grava no GitHub e commita sozinho).

## 4. Prévia com o acervo real (não publica nada)

```
node scripts/agenda/vedder/previa.mjs --dia 2026-12-03 --inicio 2026-12-02 \
  --vedder pearljamsp-2026-12-03-osasco,pearljamsp-2026-12-04-alphaville,blaymorphed-2026-12-07-maua
open media/agenda/_previa/
```

Gera o carrossel de quarta e o story de cada artista no dia (clipes reais do acervo, foto real, vozes gravadas).
O `--vedder` só é preciso até a próxima coleta marcar os shows sozinha. Mostrar ao Andre e ajustar o que ele pedir.

## 5. Levar pra main (o Andre aprova)

Abrir PR da `ccr-e1df4fec-aoyf8g` pra `main` (`gh pr create`), mostrar o resumo e mesclar quando o Andre disser.
O site publica sozinho no push da main. A coleta seguinte (`agenda.yml`, 09:17 BRT) já marca os shows Vedder,
credita o artista, lê o perfil do Lenny e gera as fotos a partir dos `*-manual.jpg`.

## 6. Ligar

```
gh variable set AGENDA_VEDDER --body 1
gh variable list | grep AGENDA        # conferir se AGENDA_PUBLICAR já é 1 (se for, o post de quarta publica de verdade)
gh workflow run agenda-vedder.yml -f dry-run=true     # 1o teste: só gera e mostra no log
```

## 7. Gatilho no TriggerAll (quarta 10:07 BRT)

O cron do YAML (`7 13 * * 3`) é só reserva: o GitHub atrasa horas. Cadastrar no TriggerAll (repo
`andrehz4/triggerall`, painel no Vercel; ver `PIPELINE.md` seção 7) um gatilho igual ao do `agenda-semana.yml`,
apontando pro workflow `agenda-vedder.yml`, quarta 10:07 BRT (13:07 UTC). Se o Mac não tiver o TriggerAll, passar
o passo a passo pro Andre fazer no painel.

## 8. Pendências pequenas (perguntar ao Andre)

- Show da Lost Dogs em 04/12: a coleta leu `nirvanacoverbrasil` como casa (é a outra banda da noite). Corrigir
  pelo `media/agenda/correcoes.json` (chave = id do show em `media/agenda/shows.json`).
- Story Vedder usa os clipes gerais do acervo. Se o Andre quiser, preferir trechos com o Eddie
  (`clipesDoStory` em `scripts/agenda/redes/story-banda/dados.mjs`, filtro por tag de b-roll).

## 9. Fechar a sessão

Atualizar `PROGRESSO.md` (o que foi ligado, o que ficou), commit e push, como manda o `CLAUDE.md`.
