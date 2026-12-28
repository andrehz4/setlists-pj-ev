# Versão em inglês: mesmos cortes, só muda fala, legenda, plaquinha e o tempo dos closes.
from cenas import *
import cenas
PASTA_VOZ = "voz-en"
_t = {13.3: 13.12, 13.98: 13.52, 14.58: 14.02, 15.25: 14.6, 18.6: 17.9}
CENAS = [(n, a, b, _t.get(i, i), _t.get(f, f), *r) for n, a, b, i, f, *r in cenas.CENAS]
CORTE_SECO = {_t.get(x, x) for x in cenas.CORTE_SECO}
VOZ = {1: (.85, 1), 2: (10.6, 1), 3: (20.6, 1), 4: (28.9, 1), 5: (34.0, 1.03), 6: (46.4, 1), 7: (56.25, 1), 8: (68.4, 1)}
PLACAS = [(0.6, 3.4, "HOLLAND, 1992"), (10.7, 13.12, "SEATTLE, 1990"), (24.6, 27.0, "SAN DIEGO, 1990"), (56.5, 59.6, "OCTOBER 22, 1990")]
PERGUNTA = ("WHICH ONE IS YOURS?", "ALIVE, ONCE OR FOOTSTEPS")
LINHAS = {1: [-2, 5, 3, 1, 3, 3], 2: [-2, 4, 6, 5, 3], 3: [2, 2, 3, 4, 4, 3, 2, 2], 4: [3, 4, 3, 3], 5: [3, 2, 3, 3, 3],
          6: [2, 2, 2, 2, 3, 3, 5, 3], 7: [-3, 4, 3, 5], 8: [2, 3, 4, 3]}
# no surfe a fala em inglês sumia sob a música e o mar
VOLUME = [(28.2, .16) if v == (28.2, .25) else v for v in cenas.VOLUME]
VOLUME.insert(VOLUME.index((33.4, .5)), (33.1, .16))
AMBIENTE = [(n, a, b, .2 if n.startswith("04") else g) for n, a, b, g in cenas.AMBIENTE]
