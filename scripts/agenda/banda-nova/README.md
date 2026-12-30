# Banda nova: checklist

Tudo que uma banda cover precisa ter no projeto. A referência é a Blaymorphed, a mais completa.

```
npm run banda:conferir                  # todas as bandas, o que falta em cada uma
npm run banda:conferir -- bugspearljam  # uma banda, item por item, com o passo daqui que resolve
```

**Para a IA:** entrou banda nova, rodar o conferidor, fazer os passos na ordem e rodar de novo até fechar. Não perguntar o
que falta: está aqui. Parar só no que tem 🔒 (gasta crédito, baixa arquivo ou manda mensagem: precisa do ok do Andre).

## 1. Cadastro

1. Ler a conta: `gh workflow run agenda-poc.yml -f conta=<conta>` e ver o log. Ler também o site da banda, se houver.
2. Linha em `media/agenda/bandas.json`: `conta`, `nome`, `cidade`, `uf`, `desde`, `resumo` (2 ou 3 frases, só fato com
   fonte, sem comparar com o Pearl Jam) e `site`. Banda que posta a agenda do mês certinha: `soAgenda: true`.
3. Nome que a voz erra (sigla, número, inglês): `FALADO` em `scripts/agenda/redes/voz.mjs`.

## 2. Shows

1. Passar os posts reais pelo `montarAgenda` e comparar data, **hora**, casa e cidade com a legenda. Leu errado: corrigir o
   extrator com teste em `scripts/regressao/` (na Bugs, a abertura do bar virava a hora do show).
2. Show que está só no site ou veio por mensagem: linha em `media/agenda/manuais.json`.
3. Casa que posta junto com a banda: `media/agenda/casas.json`.
4. Subir e rodar `gh workflow run agenda.yml`. Ele grava os shows, baixa a foto de perfil e refaz `/agenda/`.

## 3. Página de setlist

O fonte mora no repositório privado `fabrica-quiz`, ramo `main`, em `geradores/setlist` (usar uma worktree de `origin/main`: o
Mac costuma estar em outro ramo). Precisa da foto do passo 2.

1. Linha em `bandas.mjs`: `slug`, `conta`, `nome`, `de` (da ou do, como a própria banda fala), `cab` e `casas` (nome bonito).
2. `QUIZ_SITE=/Users/andrehz/Documents/Githubhz/setlists-pj-ev node geradores/setlist/ferramentas/material-banda.mjs <slug> --so-logo`
3. Sem vídeo ainda: fundo com o logo escurecido (`fundo-banda.mp4` 540x960 mudo e `fundo-banda-quadro.jpg`). Com vídeo, passo 4.
4. `node geradores/setlist/publicar.mjs <slug>` (com o mesmo `QUIZ_SITE`) e os testes de lá.
5. Abrir no navegador, sortear e **olhar a folha**: logo, casa e data.

## 4. Vídeos da banda 🔒

Servem para o fundo da página e para o reel da agenda.

1. Vídeo do YouTube só pelo Baixa ClipeHZ, **um por vez**, nunca `yt-dlp` direto (na Bugs, três juntos fizeram o YouTube pedir
   prova de robô). A IA entrega este comando pronto, com `!` na frente, e **o Andre roda**, porque ele usa o login dele:
   `/Users/andrehz/Documents/Githubhz/instagram-terragentil/baixar-video/baixar.sh "<link>" /Users/andrehz/Documents/Githubhz/setlists-pj-ev/media/reels-clips/covers/_brutos/<conta>`
   Limite do comando: 5 vídeos a cada 5 minutos e 2 horas de descanso após falha. Outra saída: a banda manda o original.
2. Escolher no olho e cortar com `media/reels-clips/covers/cortar.mjs <lista.json>` (modelo em
   `media/reels-clips/covers/_specs/`). No mínimo 6 trechos. Só a banda, rosto no terço de cima, **nunca público em close**.
3. `node scripts/publish/agenda-reel/covers-r2.mjs subir`
4. Refazer o fundo: `material-banda.mjs <slug> --trechos a,b,c` e publicar a página de novo.

## 5. Voz do story 🔒

46 falas com o nome da banda (23 aberturas, duas vozes) e a do estado, se for novo. Gasta crédito do ElevenLabs uma vez só.
Ver antes o que falta e quantos caracteres: `gh workflow run agenda-voz.yml -f dry-run=true`. Gravar: o mesmo sem `dry-run`.
**Antes do primeiro show da banda.** Ouvir a pronúncia do nome.

## 6. Vídeo tutorial 🔒

`reels-especiais/tutorial-bandas/bandas/<slug>.json` (copiar o de uma banda parecida) e
`reels-especiais/tutorial-bandas/ferramentas/banda.sh <slug>`. A narração gasta crédito. Sai o arquivo `-dm.mp4`, que cabe no direct.

## 7. Mensagem 🔒

Rascunho em `reels-especiais/tutorial-bandas/mensagem-<slug>.txt` e no clipboard. **Quem envia é o Andre.** Com tutorial pronto,
`mensagem.mjs` gera o texto padrão; se a banda escreveu primeiro, responder o que ela disse.

- Assina "Só mais um fã do Pearl Jam (@smufdpj)", nunca o nome do Andre.
- Nunca brincar com o jeito da pessoa escrever. Nunca sugerir que o show da cover vale menos.
- Dizer só o que já está no ar. Telefone e e-mail da pessoa não vão para o git: o repositório é público.
- Modelo de post para a banda (testado no nosso leitor):

```
📅 18/03, quinta-feira
📍 @divinacomediapoa, Porto Alegre/RS
🕙 Show às 22h
```

## 8. Show solo do vocalista (só se existir)

Vocalista com tributo ao Eddie Vedder: campo `vedder` em `bandas.json`. Regras em `scripts/agenda/vedder/README.md`.

## Mexeu no checklist?

Peça nova que uma banda ganhar entra em `itens.mjs` e aqui, no mesmo commit. O teste confere que a Blaymorphed segue completa e
que todo item aponta para um passo deste arquivo.
