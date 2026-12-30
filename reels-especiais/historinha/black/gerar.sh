#!/bin/bash
# Renderiza os quadros da abertura. Retoma de onde parou (não refaz quadro pronto).
cd "$(dirname "$0")" || exit 1; . ./onde.sh
R=${R3D_NUCLEO:-/Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/nucleo}/../blender.sh
export R3D_ESCALA=${R3D_ESCALA:-67}
for p in "A 0-78" "C 0-68" "B 0-54"; do set -- $p; "$R" abertura.py "$1" "$2"; done
