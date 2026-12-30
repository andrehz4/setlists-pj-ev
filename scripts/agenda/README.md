# scripts/agenda

Agenda de shows das bandas cover de Pearl Jam (POC desde 2026-10-04). Plano e perfis das bandas em
`docs/agenda/PLANO-AGENDA.md`. Workflow `agenda.yml` (diário 09:17 BRT).

| Arquivo | Papel |
|---|---|
| `ler-instagram.mjs` | Lê posts públicos pela API oficial da Meta (só legenda, data e link). |
| `extrair.mjs` | Funções puras: post "Agenda de MÊS" vira shows; post do dia completa casa e horário. A API tira o @ das menções, então a casa vem como palavra colada (`rocknbeerpub`). |
| `montar.mjs` | Junta os posts de uma banda numa lista de shows de hoje em diante. |
| `coletar.mjs` | Roda tudo, grava `media/agenda/shows.json`, gera `/agenda/` e avisa os novos no Telegram. |
| `pagina.mjs`, `sitemap.mjs` | Página estática com JSON-LD `MusicEvent` e a seção `agenda:start/end` do sitemap. |
| `vedder/` | Agenda Eddie Vedder cover: marca `formato: "vedder"` e post de quarta (README lá). |
| `poc-ig.mjs` | Avaliar banda nova (workflow manual `agenda-poc.yml`). |
| `arte/` | Agenda na ARTE do post. O coletor guarda a imagem reduzida em `media/news/agenda-arte/` e lista em `pendentes.json` (posts com "agenda" na legenda, imagem e até 21 dias). O curador (routine Claude, passo 1.5 de `scripts/news/routine-prompt.md`) lê e grava em `lidas.json`. No coletor seguinte a legenda manda e a arte só completa (data nova, hora, casa); a imagem lida sai do repo. |

Show que a banda informou por fora (site, e-mail, direct) e não está em post: uma linha em `media/agenda/manuais.json`
(`manuais.mjs`). Post da banda na mesma data manda; o manual só completa.

Banda nova: rodar `agenda-poc.yml` com a conta, conferir se a agenda dela é legível, acrescentar em
`media/agenda/bandas.json` e rodar `agenda-voz.yml` (grava as aberturas do story com o nome da banda; NÃO é automático).

## Casas de show (`casas/`, desde 13/11/2026)

Post de colaboração (casa + banda) só aparece no feed de quem publicou, e a API lê só o feed da própria conta. Por isso
a coleta também lê as casas de `media/agenda/casas.json` (@, cidade, UF) e entrega à banda os posts que citam o @ dela.
Post de casa só vira show como aviso solto, com casa, cidade e UF do cadastro. "Sábado tem" (sem data) vale o próximo
sábado a partir do post. Casa nova: acrescentar no JSON. Desliga com `AGENDA_CASAS=0`.

## Redes (`redes/`): story do dia e agenda da semana

Só publicam de verdade com a variável do repo `AGENDA_PUBLICAR=1` (Settings > Variables). Sem ela, geram a arte e
mostram no log o que sairia.

| Peça | Script | Workflow | Quando |
|---|---|---|---|
| Story "Alô, pessoal do RJ!" (um por estado com show hoje) | `redes/story-do-dia.mjs` | `agenda-story.yml` | todo dia 10:37 BRT |
| Story em vídeo por banda (com `AGENDA_STORY_VIDEO=1`, no lugar do de cima) | `redes/story-por-banda.mjs` | `agenda-story.yml` | todo dia 10:37 BRT |
| Post "Agenda da semana" (seg a dom, @ da banda e @ da casa) | `redes/post-semana.mjs` | `agenda-semana.yml` | segunda 10:07 BRT |

- Marcação: banda e casa entram em `user_tags`. Se o IG recusar a marcação, publica de novo sem ela e avisa no Telegram.
- Idempotência: `media/agenda/_story-log.json` (dia + estado) e `_semana-log.json` (semana ISO).
- Mapa do story por banda em rodízio diário (`redes/story-banda/variacao.mjs`): A pinos, B papel recortado, C rota de
  turnê. A rota só sai com 150 km ou mais e com as cidades achadas na lista do IBGE; senão, papel. `AGENDA_MAPA=C` força
  uma variação no teste. Desenho do Claude Design em `design-handoff/retorno/story-mapa/variacoes-2026-10-06/`.
- Bandas cover nunca entram no reel semanal: estas peças não passam pela fila de notícias.
- Testar no mock: `npm run mock:server`, depois `IG_API_BASE=http://localhost:8788 IG_USER_ID=x IG_ACCESS_TOKEN=x
  REPO_PUBLIC_BASE=http://localhost:8788/mock-media/.. AGENDA_PUBLICAR=1 node scripts/agenda/redes/post-semana.mjs --no-git`
  (falha injetável `storytags` simula a recusa da marcação no story).
