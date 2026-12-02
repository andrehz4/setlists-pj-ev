# scripts/agenda/vedder

Agenda **Eddie Vedder cover** (desde 02/12/2026): shows tributo à carreira solo do Eddie (Sergio Vedder solo da
Blaymorphed, Into the Wild do Eddu da Lost Dogs, Eddu Vedder Symphonic...). Módulo apartado.

| Arquivo | Papel |
|---|---|
| `classificar.mjs` | `falaDeVedder(texto)` e `marcarVedder(shows, postsPorLink)`: grava `formato: "vedder"` no show. Chamado pelo `coletar.mjs` antes das correções manuais. |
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
