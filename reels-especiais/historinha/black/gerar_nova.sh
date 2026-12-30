#!/bin/bash
# Abertura com o Eddie de 29/12: quadros pela fila comum (retoma de onde parou) e montagem. Uso: gerar_nova.sh
cd "$(dirname "$0")" || exit 1
R=/Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/blender.sh; export R3D_ESCALA=${R3D_ESCALA:-67}
for p in "A 0-78" "C 0-68" "B 0-54"; do set -- $p; "$R" abertura_nova.py "$1" "$2" || exit 1; done
QUADROS=saida/novo python3 monta_abertura.py saida/novo/abertura-eddie-novo.mp4 && ffprobe -v error -show_entries format=duration,size -of csv=p=0 saida/novo/abertura-eddie-novo.mp4
