# Cópia diária do fórum

O Supabase grátis não tem backup e quem modera pode apagar tópicos. Todo dia às 12h30 o Mac baixa tópicos e respostas
pela API pública e guarda um JSON por dia, em `/Users/andrehz/Library/Application Support/smufdpj/forum-copia/copias/`.

- Instalar ou atualizar: `zsh scripts/forum-copia/instalar.sh`. Log: `/Users/andrehz/Library/Logs/smufdpj-forum-copia.log`.
- Fica fora de `Documents` porque o macOS barra tarefa agendada lá dentro ("can't open input file").
- Cada cópia é um arquivo novo; nada antigo é apagado ou trocado. As cópias nunca vão pro git (podem ter o que foi apagado).
- Não guarda e-mail, perfil, curtidas de cada pessoa nem nada do Terra Gentil.
- Recuperar algo apagado: achar o texto no JSON do dia anterior e publicar de novo (ou inserir pelo editor SQL do Supabase).
