# scripts/agenda/vedder

Agenda **Eddie Vedder cover** (desde 02/12/2026): shows tributo à carreira solo do Eddie (Sergio Vedder solo da
Blaymorphed, Into the Wild do Eddu da Lost Dogs, Eddu Vedder Symphonic...). Módulo apartado.

| Arquivo | Papel |
|---|---|
| `classificar.mjs` | `falaDeVedder(texto)` e `marcarVedder(shows, postsPorLink)`: grava `formato: "vedder"` no show. Chamado pelo `coletar.mjs` antes das correções manuais. |
| `artista.mjs` | Crédito do ARTISTA: show Vedder sai como "Sérgio Vedder" (não Blaymorphed), com o @ dele. Cadastro `vedder: { nome, conta }` na banda em `bandas.json` (conta null = marca o @ da banda); `soVedder: true` = artista solo, todo show é Vedder. |
| `voz-vedder.mjs` | 8 aberturas do story com o nome do artista ("Hoje tem tributo ao Eddie Vedder com Sérgio Vedder!"). Gravar com `agenda-voz.yml`. |
| `foto.mjs` | Foto de perfil do @ do artista na coleta (ou `media/agenda/fotos/<conta>-manual.jpg`). |
| `post.mjs` | Seleção (próximos 14 dias, sem show fechado) e legenda. Reaproveita `redes/semana.mjs` e `redes/arte-semana.mjs`. |
| `post-vedder.mjs` | Post de feed de quarta (workflow `agenda-vedder.yml`, TriggerAll quarta 10:07 BRT, cron de reserva). |
| `agenda-vedder.yml.pendente` | O workflow pronto. A sessão na nuvem não pode gravar em `.github/workflows/`: mover à mão com `git mv scripts/agenda/vedder/agenda-vedder.yml.pendente .github/workflows/agenda-vedder.yml`. |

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
Sem foto do artista, o story usa a da banda.
