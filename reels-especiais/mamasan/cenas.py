# Roteiro de montagem do reel Mamasan: tempos em segundos do reel.
TOTAL = 79.2
FECHO = 75.3  # entra o selo com a pergunta
# (fonte, de, ate, inicio, fim, zoom_ini, zoom_fim, centro_x, centro_y)
CENAS = [
  ("01-pulo.mp4", 0, 6, 0, 6.2, 1, 1, .5, .5),
  ("01-pulo.mp4", 5.95, 5.95, 6.2, 8.9, 1, 1.12, .5, .55),        # congela no "Peraí"
  ("01-pulo.mp4", 5.9, 0, 8.9, 10.4, 1, 1, .5, .5),               # rebobina
  ("02-ensaio.mp4", 0, 2.0, 10.4, 13.3, 1, 1.03, .5, .5),
  ("02-ensaio.jpg", 0, 0, 13.3, 13.98, 2.1, 2.2, .49, .37),       # Stone
  ("02-ensaio.jpg", 0, 0, 13.98, 14.58, 2.1, 2.2, .82, .38),      # Jeff
  ("02-ensaio.jpg", 0, 0, 14.58, 15.25, 2.1, 2.2, .20, .38),      # Mike
  ("02-ensaio.mp4", 2.0, 6, 15.25, 18.6, 1, 1, .5, .5),
  ("02-ensaio.jpg", 0, 0, 18.6, 20.5, 2.6, 3.3, .67, .37),        # microfone vazio
  ("03-posto.mp4", 0, 6, 20.5, 28.5, 1, 1.05, .4, .6),
  ("04-surfe.mp4", 0, 6, 28.5, 35.2, 1, 1, .5, .5),
  ("05-gravacao.mp4", 0, 1.6, 35.2, 38.9, 1, 1.1, .6, .6),
  ("05-gravacao.mp4", 1.6, 6, 38.9, 46.2, 1.1, 1.0, .6, .4),
  ("06-fita.mp4", 0, 3.0, 46.2, 53.0, 1, 1.06, .35, .4),
  ("06-fita.mp4", 3.0, 6, 53.0, 56.1, 1.06, 1, .4, .6),
  ("07-primeiro-show.mp4", 0, 6, 56.1, 64.2, 1, 1, .5, .5),
  ("01-pulo.mp4", 1.6, 5.9, 64.2, 67.5, 1, 1, .5, .5),
  ("08-final.jpg", 0, 0, 67.5, 75.6, 1.32, 1.0, .5, .62),
]
CORTE_SECO = {8.9, 10.4, 13.3, 13.98, 14.58, 15.25, 38.9, 53.0, 6.2}
# numero da fala: (entra em, velocidade)
VOZ = {1: (.15, 1), 2: (10.55, 1.08), 3: (20.6, 1.08), 4: (28.9, 1), 5: (34.1, 1),
       6: (46.4, 1.05), 7: (56.25, 1), 8: (68.3, 1)}
# trechos de Alive: (no disco, entra, sai)
MUSICA = [(208.0, 0, 6.35), (1.65, 10.4, 56.1), (121.2, 56.1, TOTAL)]
# volume da musica ao longo do reel (tempo, ganho)
VOLUME = [(0, .5), (6.2, .5), (6.35, 0), (10.35, 0), (10.4, .26), (20.4, .26), (28.2, .25), (33.4, .5), (34.1, .26), (38.8, .26),
          (39.1, .95), (46.1, .95), (46.5, .2), (55.8, .2), (56.1, .26), (62.8, .26), (63.2, .95), (67.7, .95), (68.1, .12),
          (73.8, .12), (74.2, .9), (78.3, .9), (TOTAL, 0)]
# efeitos: (arquivo, de, dura, entra, ganho)
EFEITOS = [("rewind", 0.3, 1.6, 8.85, .7), ("botao", 0, 1, 38.75, .9), ("swoosh", 0, 1.4, 28.2, .35), ("crash", 0, 4, 56.05, .3),
           ("crash", 0, 2, 67.45, .15), ("swoosh", 0, 1.4, 75.0, .5)]
AMBIENTE = [("01-pulo.mp4", 0, 6.2, .55), ("02-ensaio.mp4", 10.4, 16.4, .10), ("03-posto.mp4", 20.5, 26.5, .25),
            ("04-surfe.mp4", 28.5, 34.5, .45), ("07-primeiro-show.mp4", 56.1, 62.1, .25), ("01-pulo.mp4", 64.2, 67.9, .45)]
PLACAS = [(0.5, 3.4, "HOLANDA, 1992"), (10.7, 13.3, "SEATTLE, 1990"), (24.0, 26.8, "SAN DIEGO, 1990"), (56.5, 59.8, "22 DE OUTUBRO DE 1990")]
# legenda: quantas palavras em cada linha; número negativo = não mostra (a plaquinha já diz)
LINHAS = {1: [-2, 3, 5, 2, 1, 3, 3], 2: [-2, 4, 4, 2, 2, 4, 3], 3: [2, 3, 3, 3, 4, 3, 3, 2], 4: [2, 4, 3, 2], 5: [4, 3, 2, 4],
          6: [2, 3, 2, 2, 3, 2, 4, 3], 7: [-7, 5, 3], 8: [4, 3, 3, 3]}
PASTA_VOZ = "voz"
PERGUNTA = ("QUAL DAS TRÊS É A SUA?", "ALIVE, ONCE OU FOOTSTEPS")
