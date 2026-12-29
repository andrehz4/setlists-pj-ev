#!/bin/bash
# Monta os estados e o video de um dia: ./quadro.sh "BLACK" "Bruno,|você tá bem?" 14 saida.mp4 [corte em segundos]
set -e; cd "$(dirname "$0")"; C=../saida/camadas; PY="uv run -q --with pillow,numpy,opencv-python-headless python"; mkdir -p $C/estados
export LARGURA=1536 SEM_LINHAS=1; MUS="$1"
$PY rosto.py base/2-luz-porta-fechada.jpg $C/r-fechada.png brisa
for j in brisa meio fechado; do $PY rosto.py base/4-mae-na-porta.jpg $C/r-$j.png $j; done
$PY mesa.py "$MUS" $C/r-fechada.png $C/r-brisa.png $C/r-meio.png $C/r-fechado.png
$PY estados.py $C/r-fechada.png $C/r-brisa.png $C
for j in meio fechado; do mkdir -p $C/x-$j; $PY estados.py $C/r-fechada.png $C/r-$j.png $C/x-$j; mv $C/x-$j/c-mae0.png $C/c-$j.png; done
for e in fechada p0 p1 p2 p3 mae0 mae1 mae2 meio fechado m_pisca m_olha m_duvida m_revira m_suspira; do $PY acabar.py $C/c-$e.png $C/estados/$e.png "$MUS" & done; wait
$PY animar.py $C/estados "$4" "$2" "$3" "$MUS" "${5:-3.6}"
