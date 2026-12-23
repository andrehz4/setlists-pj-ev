# Testes de regressão

Todo bug que chegou ao ar (ou quase) ganha um teste aqui, pra não voltar. Regra: cada arquivo prova os dois lados,
a regra antiga reproduzindo o erro e o código atual fazendo o certo. Roda junto com `npm test`.

| Arquivo | Bug | Data |
|---|---|---|
| `recorte-rosto.test.mjs` | story e reel com o rosto cortado fora (fotos reais em `fixtures/`) | 18/10/2026 |
| `reel-sem-fantasma.test.mjs` | reel com fundo "CLIPE" e selo "CLIPE · MUDO" em notícia sem foto | 18/10/2026 |
| `card-letra-cortada.test.mjs` | card do reel comendo a última letra da manchete ("ENTROI") | 18/10/2026 |
| `selo-mudo.test.mjs` | selo "CLIPE · MUDO" na abertura de um reel que tem som | 18/10/2026 |
| `pronuncia-narracao.test.mjs` | voz lendo "Fá" (frase começando com Fã) e "Mungo" (mundo Pearl Jam) | 18/10/2026 |
| `selo-final-animado.test.mjs` | selo animado do final virando PNG parado com ffmpeg 8+ (-vsync removido) | 18/10/2026 |
| `fala-sobreposta.test.mjs` | narração da manchete longa cortada pela próxima fala (teto de 9 s) | 18/10/2026 |
| `agenda-arte-semana.test.mjs` | agenda: data vermelha sumindo no fundo vermelho, "+ N shows" no rodapé, cidade grudada no @ | 18/10/2026 |
| `voz-acima-da-musica.test.mjs` | reel narrado com a música 2,3 dB acima da voz (mede com as 16 trilhas) | 19/10/2026 |
| `narracao-chave-reserva.test.mjs` | reel ia sair mudo com crédito sobrando em outra conta (principal, reserva, agenda + interruptor) | 19/10/2026 |
| `agenda-lost-dogs-datas.test.mjs` | agenda: data por extenso perdida, 2 shows no dia viravam 1, banda do line-up como casa, preço lido como hora | 09/11/2026 |
| `agenda-pj90-homer.test.mjs` | agenda: blocos da PJ 90 lidos como lista (cidade ". SEXTA"), The Homer com show em 31/11 | 09/11/2026 |
| `agenda-homer-iron-rock.test.mjs` | agenda: "28/11 Iron Rock" (casa) saía como cidade no story; correção manual em `media/agenda/correcoes.json` | 14/11/2026 |
| `r2-chave-repetida.test.mjs` | agenda da semana republicada saiu com as imagens antigas (mesma chave no R2, cache de 4 h no domínio público) | 23/11/2026 |
| `tab-som-csp.test.mjs` | TAB muda em produção: CSP sem `worker-src` bloqueava o Worker (blob) do sintetizador | 02/12/2026 |
| `tab-mudo-solo.test.mjs` | M e S da mesa da TAB só mexiam na partitura, o som continuava | 02/12/2026 |
| `tab-baterista.test.mjs` | TAB mostrava Matt Cameron em toda bateria e o card não reconhecia o Dave Abbruzzese | 02/12/2026 |
| `tab-braco-baixo.test.mjs` | braço da TAB com as cordas de cabeça pra baixo, nota do topo cortada e TAMANHO sem efeito no celular | 02/12/2026 |
| `reel-segunda-nao-posta.test.mjs` | dois resumões semanais: cron de reserva atrasado rodou segunda 00:43 BRT e postou a W51 (trava de domingo dependia de variável que não existia) | 14/12/2026 |
| `agenda-show-cancelado.test.mjs` | agenda mostrava Blaymorphed 17/12 no Stones Bar, show desmarcado sem post novo (`cancelado: true` no correcoes.json) | 14/12/2026 |
| `agenda-blay-so-agenda.test.mjs` | Blaymorphed: aviso solto de 13/11 criou show em 17/12 fora da Agenda de DEZEMBRO (flag `soAgenda`) | 14/12/2026 |
| `zine-tira-cobre-linha.test.mjs` | capa zine: tira branca da linha com acento cobria o pé das letras da linha de cima (cápsula do Bono) | 23/12/2026 |
| `manchete-card-igual-site.test.mjs` | card, capa e story do Instagram com a manchete curta (`title_ig`), sem a fonte e o gancho que a do site tinha | 23/12/2026 |
| `agenda-black-circle-cidade-casa.test.mjs` | Black Circle "Brasília/DF Temporâneo" virava cidade inteira com UF RJ (da banda) no site e no carrossel | 14/12/2026 |
