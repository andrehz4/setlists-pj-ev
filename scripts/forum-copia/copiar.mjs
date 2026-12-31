// Cópia de segurança do fórum: baixa pela API pública todos os tópicos e respostas e guarda um JSON por dia.
// Sem senha e sem dado privado (e-mail não sai na API). Arquivo sozinho de propósito: o instalar.sh leva só ele
// para fora de Documents, onde o macOS deixa a tarefa agendada rodar.
//   node copiar.mjs [pasta de destino]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const API = "https://perpetual-energy-production-1a69.up.railway.app";
const ORIGEM = "https://somaisumfadepearljam.com.br";

async function pegar(rota, buscar) {
  const r = await buscar(API + rota, { headers: { Origin: ORIGEM }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${rota}: HTTP ${r.status}`);
  return r.json();
}

export async function baixar(buscar = fetch) {
  const lista = [];
  for (let page = 1, total = 1; lista.length < total; page++) {
    const d = await pegar(`/forum/topics?per_page=50&page=${page}`, buscar);
    total = d.total;
    if (!d.items.length) break;
    lista.push(...d.items);
  }
  const topicos = [];
  for (const t of lista) {
    const posts = [];
    let topic = t;
    for (let page = 1, total = 1; posts.length < total; page++) {
      const d = await pegar(`/forum/topics/${t.id}?per_page=100&page=${page}`, buscar);
      topic = d.topic;
      total = d.total_posts;
      if (!d.posts.length) break;
      posts.push(...d.posts);
    }
    topicos.push({ ...topic, posts });
  }
  return topicos;
}

// Nunca grava por cima de um dia com uma cópia menor: o que foi apagado hoje continua no arquivo da manhã.
export function gravar(pasta, topicos, agora = new Date()) {
  if (!topicos.length) throw new Error("fórum veio vazio, não gravo");
  fs.mkdirSync(pasta, { recursive: true, mode: 0o700 });
  const dia = agora.toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
  let arq = path.join(pasta, `forum-${dia}.json`);
  if (fs.existsSync(arq)) arq = path.join(pasta, `forum-${dia}-${agora.getTime()}.json`);
  const texto = JSON.stringify({ em: agora.toISOString(), topicos }, null, 1);
  fs.writeFileSync(arq + ".tmp", texto, { mode: 0o600 });
  fs.renameSync(arq + ".tmp", arq);
  return arq;
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const pasta = process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), "copias");
  try {
    const t = await baixar();
    console.log(`${new Date().toISOString()} ok: ${t.length} tópicos, ${t.reduce((n, x) => n + x.posts.length, 0)} respostas -> ${gravar(pasta, t)}`);
  } catch (e) {
    console.error(`${new Date().toISOString()} FALHA: ${e.message}`);
    process.exit(1);
  }
}
