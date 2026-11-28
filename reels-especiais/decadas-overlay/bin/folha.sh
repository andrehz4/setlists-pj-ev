#!/bin/zsh
# folha.sh video inicio fim passo saida.jpg [colunas] [largura]
v="$1"; a=$2; b=$3; p=$4; o="$5"; c=${6:-10}; w=${7:-192}
d=$(python3 -c "print($b-$a)")
n=$(python3 -c "import math;print(math.ceil(($b-$a)/$p))")
r=$(python3 -c "import math;print(math.ceil($n/$c))")
ffmpeg -v error -y -ss $a -t $d -i "$v" -vf "fps=1/$p,scale=$w:-2,drawtext=text='%{eif\:t+$a\:d}':x=3:y=3:fontsize=18:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=${c}x${r}" -frames:v 1 -q:v 5 "$o"
