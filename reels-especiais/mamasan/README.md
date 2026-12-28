# Reel "Mamasan" (3D no Google Flow), em teste desde 28/12/2026

Projeto no Flow (conta eng.andrehz): https://flow.google.com/project/bd1a8071-8a46-4f3d-a7e6-bd9923e762be

- Estilo: personagem de filme de animação, caricatura reconhecível, feita a partir de fotos reais. O primeiro (massinha genérica) foi reprovado.
- Marca em UM lugar só por cena (camiseta OU prancha). Faixa e placa dizem PEARL JAM. Banda toda junta: só um com SMUFDPJ.
- Receita: 1) fotos + selo como anexo no Nano Banana 3, descrevendo traço por traço; 2) editar o resultado pedindo caricatura
  (cabeça 35% maior, olhos grandes, formas simples). Imagem custa 0 crédito; vídeo de 6 s em 360p custa 6.
- Fotos do Eddie: `eddie-62/design/uploads/jovem.jpg`, `mike-61/design/uploads/pj-inicio.jpg` (recorte) e Pinkpop 1992 aos 12:04 e 17:00.
- O pulo da grua no Pinkpop: cerca de 31:30 a 32:50 do arquivo do SSD.

Fatos: Pearl Jam Twenty p. 39, 41, 42; Pearl Jam Live p. 57 e 58; 100 Things p. 30, 37, 71; Five Against One p. 85.
Baterista do primeiro show (22/10/1990): Dave Krusen. No Pinkpop 1992: Dave Abbruzzese.

## Estado em 28/12/2026 (02h): FINAL PRONTO, o Andre posta pelo app

- **Final: `saida/mamasan-FINAL.mp4`** (79 s, clipes em 720p, no celular do Andre em Movies/). Teste antigo: `saida/mamasan-teste.mp4` (79 s, 1080x1920) e `saida/mamasan-celular.mp4` (leve).
- Montar: `python monta.py` (precisa de opencv, pillow, numpy, ffmpeg). Tempos, falas, música e legendas em `cenas.py`.
- Fecho em `fecho.py`: selo, "Qual das três é a sua?" e @SMUFDPJ nos 4 s finais.
- Voz: Ana Alice (ElevenLabs v4), 8 falas. Música: Alive do disco; a introdução sem voz corre do ensaio até o REC e o canto entra no REC.
- Postagem: Andre põe a música licenciada pelo app, com volume zero. Legenda em `legenda.txt`.
- O pulo no Pinkpop foi durante Porch (índice do SSD).
- Cena final: o Flow recusou animar ("may include a prominent person"). Não driblar o filtro: usamos a imagem parada, câmera e confete nossos.
- Dave Krusen: sem foto da época, aparece só em silhueta na bateria.
- Flow: vídeo volta sempre para 720p/8 s (24 créditos); conferir 360p/6 s antes de enviar. O "@" no pedido abre menu e corta o texto.
- 720p sem refazer: no Flow, Baixar > "720p Aprimorada" melhora o MESMO clipe em cerca de 1 min (um por vez). Gerar em 360p e aprimorar só os aprovados.
- Tradução da Meta: com a música licenciada no reel, o app acusou "no original audio"; e ela não aceita canto. Reel vai sem tradução.
- Versão em inglês (28/12, 02h15): `python monta.py saida/mamasan-FINAL-en.mp4 en` (`cenas_en.py`, voz Emma da ElevenLabs, `legenda-en.txt`). Ainda NÃO postada.
  `saida/faixa-ingles-facebook.m4a` é o áudio em inglês para subir como faixa extra no reel do Facebook (Business Suite, legendas e traduções).
- 28/12: o Andre avisou que programou o reel em português pelo app (tela dele mostrava 28/12 11h).
- 28/12, 02h30, conferido no Business Suite (nada publicado): a Página NÃO tem a opção de faixa de áudio dublada, só legenda .srt. O Facebook tem 14 seguidores
  e a Meta fala em 1.000 para tradução. A checagem de direitos autorais do Facebook no vídeo em português deu "nenhum problema". Inglês fica como reel separado.
