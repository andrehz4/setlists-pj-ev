#!/bin/bash
# prova: fotos dos porta-retratos e 2 quadros por plano, pela fila comum
cd "$(dirname "$0")" || exit 1; . ./onde.sh
R=/Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/blender.sh; export R3D_ESCALA=60
"$R" abertura_nova.py fotos && for p in "A 2,60" "B 12,40" "C 10,45"; do set -- $p; "$R" abertura_nova.py "$1" "$2" || exit 1; done; echo PRONTO
