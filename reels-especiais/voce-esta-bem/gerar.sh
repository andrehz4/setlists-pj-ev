#!/bin/bash
# Uso: gerar.sh "Black". Gera saida/<id>.mp4 e a folha de quadros.
exec /Users/andrehz/Documents/Githubhz/estudio-animacao/reels-3d/formatos/esta-bem/gerar.sh "$(cd "$(dirname "$0")" && pwd)" "${1:?Diga a música, por exemplo: Black}"
