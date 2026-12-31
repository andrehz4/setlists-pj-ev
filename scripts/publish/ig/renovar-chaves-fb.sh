#!/bin/bash
# Renova IG_LEITURA_TOKEN e FB_PAGE_TOKEN de uma vez (rodar no app Terminal, nunca pelo "!" do Claude).
# Antes: no Graph API Explorer (app Setlists PJ EV Bot), "Generate Access Token" com as permissões
# pages_show_list, business_management, instagram_basic, instagram_manage_insights,
# pages_read_engagement, pages_manage_posts; depois no Depurador de token, "Estender token de acesso"
# e copiar o token longo. Este script lê o token da área de transferência e nunca o mostra.
set -euo pipefail
cd /Users/andrehz/Documents/Githubhz/setlists-pj-ev
PAGINA=1119493787910103
U="$(pbpaste | tr -d '[:space:]')"
[ ${#U} -gt 100 ] || { echo "área de transferência não tem token (${#U} caracteres)"; exit 1; }

# Confere que é de usuário e não expira
INFO=$(curl -s "https://graph.facebook.com/v21.0/debug_token?input_token=$U&access_token=$U")
echo "$INFO" | python3 -c 'import json,sys; d=json.load(sys.stdin).get("data",{}); print("tipo:",d.get("type"),"| expira:",d.get("expires_at"),"(0 = nunca) | válido:",d.get("is_valid"))'

# Página: token permanente vindo do token de usuário longo
P=$(curl -s "https://graph.facebook.com/v21.0/$PAGINA?fields=access_token&access_token=$U" \
  | python3 -c 'import json,sys; print(json.load(sys.stdin).get("access_token",""))')
[ ${#P} -gt 100 ] || { echo "não veio o token da Página (confira pages_show_list)"; exit 1; }

printf %s "$U" | gh secret set IG_LEITURA_TOKEN && echo "IG_LEITURA_TOKEN salvo: ${#U} caracteres"
# A mesma chave de leitura serve ao fabrica-quiz (privado); falha lá não impede a da Página
printf %s "$U" | gh secret set IG_LEITURA_TOKEN -R andrehz4/fabrica-quiz && echo "IG_LEITURA_TOKEN salvo no fabrica-quiz" || echo "AVISO: não salvou no fabrica-quiz"
printf %s "$P" | gh secret set FB_PAGE_TOKEN && echo "FB_PAGE_TOKEN salvo: ${#P} caracteres"
