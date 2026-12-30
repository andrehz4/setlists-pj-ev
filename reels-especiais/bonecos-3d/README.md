# bonecos-3d: a banda em 3D, da arte ao boneco que fala

Módulo apartado: nada do site nem dos robôs depende dele. Nasceu em 30/12/2026, do que o Terra Gentil já testou, da
documentação do Meshy e do nosso Eddie. **Boneco novo começa por aqui.**

## Fonte única (ler lá, não copiar para cá)

| Assunto | Arquivo |
|---|---|
| Ferramentas do MCP, preços, limites, erros | `/Users/andrehz/Documents/Githubhz/instagram-terragentil/meshy-mcp/README.md` |
| Esqueleto e movimento, clique a clique | `/Users/andrehz/Documents/Githubhz/instagram-terragentil/meshy-mcp/ESQUELETO-E-MOVIMENTO.md` |
| Rosto: boca, dentes, pálpebra, olhar, sobrancelha | `/Users/andrehz/Documents/Githubhz/instagram-terragentil/historinha-3d/elenco-novo/README.md` |
| Procurar movimento (804, sem crédito) | `node /Users/andrehz/Documents/Githubhz/instagram-terragentil/meshy-mcp/cli.mjs procurar walk` |

O `rosto.py` de lá está em uso por outra sessão: só ler. Para usar aqui, copiar a versão já commitada, nunca editar lá.

**Cenário:** imagem do Flow no fundo e boneco 3D na frente, estudo em `CENARIO.md` (ainda não testado aqui).

## O caminho

| # | Passo | Onde | Crédito |
|---|---|---|---|
| 1 | Arte em pose T, conferida na lista abaixo | Google Flow | 0 |
| 2 | Gerar: Meshy 7.5, T-Pose, textura 8K, melhoria de imagem desligada, licença Privado | site do Meshy | 35 |
| 3 | Defeito de sorte (dedo colado, textura borrada): seta circular, até 4 vezes | site | 0 |
| 4 | Rig: aceitar a redução para 300.000 triângulos, depois Rig de novo, Humanoide | site | 0 |
| 5 | Movimentos da biblioteca, num arquivo só (glb, Mixamo) | site | 0 |
| 6 | `python3 -I conferir_glb.py boneco.glb --boneco` | Mac | 0 |
| 7 | Medir o rosto, criar a ficha, abrir a boca, prancha de 16 expressões | Blender | 0 |
| 8 | Prancha conferida e mandada ao Andre, só então cena | | 0 |

**Um boneco vai até o passo 8 antes de gerar o próximo.** Crédito só com ok do Andre.

## A arte antes de gastar (passo 1)

- Rosto neutro, olhos abertos, **boca reta com os lábios encostados**. O `rosto.py` corta a boca na linha dos lábios; boca
  já aberta não tem linha para cortar. Sorriso e fala entram depois.
- Pose T de frente, corpo inteiro, um personagem só, sem base nem objeto na mão.
- Axila livre, pernas afastadas, dedos separados. O que encosta no corpo gruda na malha e estica ao mexer.
- Cabelo comprido sem encostar no ombro (Eddie jovem): encostado, ele vai junto com o braço.
- Estampa já na imagem, com o texto certo. Imagem original em 2K, nunca captura de tela (cursor e aviso entram na textura).
- Instrumento é modelo separado, preso na mão pelo Blender.

## O que decidimos diferente do Terra Gentil

- **Sem malha Ultra em boneco com esqueleto.** Ela soma 5 créditos, pode passar de 10 milhões de faces, e o esqueleto só
  aceita 380 mil: o detalhe pago é jogado fora na redução. Ultra só para objeto que aparece de perto e não dobra.
- **Movimento de palco não existe na biblioteca** (nada de guitarra, bateria ou canto). Vem de vídeo real: `video_to_motion`,
  5 créditos por segundo, de 2 a 60 s, uma pessoa só no quadro. Já funcionou com 5 s do Pinkpop 1992. O resultado
  some em 3 dias: aplicar logo. Aquele teste foi pelo site; pelo MCP, `animate_model` só aceita esqueleto feito por `rig_model` (5).
- **Barba e óculos** pedem cuidado no rosto: a boca do Eddie de hoje, do Jeff e do Boom fica dentro da barba (caso que o
  Terra Gentil não teve); os óculos do Stone seguem o caminho da ruiva de lá (`OCULOS=True`).

## Onde fica cada coisa

- Elenco, estado e `task_id`: `elenco.json`. Link de download vence e é assinado: nunca gravar no git.
- Modelos: `/Volumes/SSD Terra Gentil/setlists-pj-ev/reels-especiais/historinha/black/saida/meshy/modelos/`.
- Conta do Meshy dividida com o Terra Gentil: não apagar o que não é nosso. `list_tasks` sempre com `page_size` até 5.
- Blender: a fila é dividida com o Terra Gentil, nunca furar.

## O que ainda não sabemos

- Se a guitarra do Eddie aguenta close: baixou com textura 2K. Refazer só a textura em 8K custa 15.
- Se o esqueleto do site acerta os dedos dos nossos bonecos (acertou nos dois humanos de lá). O passo 6 responde.
- Se a licença sai Privado: lá alguns modelos ainda apareciam como CC BY 4.0. Conferir antes de publicar.
