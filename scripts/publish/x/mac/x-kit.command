#!/bin/zsh
# Aberto pelo agendador do Mac às 11h, dentro do Terminal. Fica instalado FORA de Documents: o macOS barra tarefa
# agendada que lê Documents, mas o Terminal pode. Com o arquivo "teste" ao lado, só confere o acesso.
KIT=/Users/andrehz/Documents/Githubhz/setlists-pj-ev/scripts/publish/x/mac/x-kit.sh
TESTE="${0:A:h}/teste"
if [ -e "$TESTE" ]; then rm "$TESTE"; exec /bin/zsh "$KIT" --teste; fi
exec /bin/zsh "$KIT"
