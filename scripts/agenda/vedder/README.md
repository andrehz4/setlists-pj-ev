# scripts/agenda/vedder

> **Ligar em produção:** seguir `ROTEIRO-MAC.md` (sessão no Mac). Prévia sem publicar: `previa.mjs`.

Agenda **Eddie Vedder cover** (desde 02/12/2026): shows tributo à carreira solo do Eddie (Sergio Vedder solo da
Blaymorphed, Into the Wild do Eddu da Lost Dogs, Eddu Vedder Symphonic...). Módulo apartado.

| Arquivo | Papel |
|---|---|
| `classificar.mjs` | `falaDeVedder(texto)` e `marcarVedder(shows, postsPorLink)`: grava `formato: "vedder"` no show. Chamado pelo `coletar.mjs` antes das correções manuais. |
| `artista.mjs` | Crédito do ARTISTA: show Vedder sai como "Sérgio Vedder" (não Blaymorphed), com o @ dele. Cadastro `vedder: { nome, conta }` na banda em `bandas.json` (conta null = marca o @ da banda); `soVedder: true` = artista solo, todo show é Vedder. |
| `perfis.mjs` | Seção "Os cantores solo" da `/agenda/`. Cantor sem perfil lido ganha o card pelo `vedder.resumo` da banda (só fato com fonte). |
| `voz-vedder.mjs` | 8 aberturas do story com o nome do artista ("Hoje tem tributo ao Eddie Vedder com Sérgio Vedder!"). Gravar com `agenda-voz.yml`. |
| `foto.mjs` | Foto REAL do artista (carrossel e story, no lugar do logo da banda): `media/agenda/fotos/<slug>.jpg`, gerada na coleta de `<slug>-manual.jpg` (prioridade) ou da foto de perfil do @ dele. Slugs: `eddu-vedder`, `sergio-vedder`, `lenny-prado`. Sem foto: logo da banda. |
| `post.mjs` | Seleção (próximos 14 dias, sem show fechado), legenda e textos do carrossel. Usa o carrossel de ingressos da agenda (`redes/carrossel/`): capa "AGENDA / EDDIE VEDDER COVER" + 1 slide por artista, sem o slide "Toca Pearl Jam?". |
| `previa.mjs` | Prévia sem publicar (carrossel + story com clipes reais do acervo) em `media/agenda/_previa/`. Uso no topo do arquivo. |
| `post-vedder.mjs` | Post de feed de quarta (workflow `agenda-vedder.yml`, TriggerAll quarta 10:07 BRT, cron de reserva). |

- **Regra de reconhecimento**: o nome "Vedder" sozinho NÃO basta (Sergio Vedder e Eddu cantam Pearl Jam também). Vale
  termo forte (`Into the Wild`, `tributo ao Eddie Vedder`, `Eddie Vedder solo/cover`, `SV Solo`, `#eddieveddercover`)
  ou "Vedder solo" / "show solo" junto de Vedder. Agenda do mês com vários shows: só a observação da linha conta.
- **Corrigir à mão**: `media/agenda/correcoes.json`, campo `formato` (`"vedder"` marca, `"pj"` desmarca).
- **Apelidos** (`apelidos` em `media/agenda/bandas.json`): casa de show que cita "Sérgio Vedder" sem o @ da banda
  (Red Show, Santo André) entrega o post à Blaymorphed. Data só por dia da semana ("neste domingo") fica SEGURADA pela
  prova da data (vai pro Telegram; liberar em `aprovados.json`).
- **Flags**: `AGENDA_VEDDER=1` liga o post; `AGENDA_PUBLICAR=1` publica de verdade (sem ela, só arte + legenda no log).
  Sem show Vedder na janela, não sai post. Idempotente por semana ISO (`media/agenda/_vedder-log.json`).
- Site: show Vedder ganha a etiqueta "Eddie Vedder" na `/agenda/` (`pagina-mes.mjs`).
- Testar: `AGENDA_VEDDER=1 AGENDA_DIA=2026-12-02 node scripts/agenda/vedder/post-vedder.mjs --dry-run --no-git`.

## Story com voz (desde 02/12/2026)

No dia do show, o `agenda-story.yml` (story em vídeo por banda) faz um story SEPARADO do artista: nome dele na tela,
etiqueta "EDDIE VEDDER" no lugar do "DESDE", @ dele marcado e abertura Vedder na voz. Só liga quando as 8 aberturas
do artista estão gravadas nas duas vozes (Bella e Chris); antes disso o show segue no story da banda, como sempre.
Artista novo: cadastrar `vedder` na banda e rodar `agenda-voz.yml` (só grava o que falta).
Sem foto do artista, o story usa a da banda. Foto de pessoa real: só foto de verdade, nunca gerada por IA.

## Perfis dos artistas (lidos pela API em 02/12/2026, `agenda-poc.yml`)

| Artista | Banda | Perfil próprio | Como entra |
|---|---|---|---|
| Lenny Prado | Black Circle (RJ) | @lennypradoofficial. Desde 13/12/2026 a API responde "Invalid user id" (como o Sérgio): os shows vêm pela Black Circle | Fonte própria (`artista: true`): só os shows Vedder dele entram; família, turnê no Reino Unido e show da Black Circle ficam fora. Show da Black Circle com tributo ao Eddie também sai no nome dele. |
| Sérgio Vedder | Blaymorphed (Santo André) | @sergiovedder: "Invalid user id" (conta pessoal, a API não lê) | Pelos posts da Blaymorphed e das casas (apelido "Sérgio Vedder"). Se ele virar conta profissional (Criador, grátis), é só pôr `artista: true` nele como o Lenny. |
| Eddu Vedder | Lost Dogs (SP) | nenhum @ achado nos 50 últimos posts da Lost Dogs ("nosso vocal Eddu") | Pelos posts da Lost Dogs; marca @pearljamsp. |

- Mesmo show lido do artista e da banda vira um só (`juntarVedder`), o do perfil do artista, completado com o outro.
- `#eddieveddercoveroficial` não conta como sinal: a Lost Dogs usa até em show da banda completa.
