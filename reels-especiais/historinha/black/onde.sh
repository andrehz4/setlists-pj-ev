# Usar com: . ./onde.sh   (define SAIDA no SSD; desligado = para com aviso, nunca cai de volta no Mac)
SSD="/Volumes/SSD Terra Gentil"
mount | grep -q " on $SSD (" || { echo "PAROU: o SSD Terra Gentil está desligado. Ligue o SSD e rode de novo (nada foi gravado no Mac)." >&2; exit 1; }
SAIDA="$SSD/setlists-pj-ev/reels-especiais/historinha/black/saida"
