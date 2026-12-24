// Procura um termo nos livros de apoio e mostra o trecho com a página.
// Uso: DECIFRA_LIVROS=<pasta> node scripts/publish/decifra/buscar.mjs "I Am Mine"
import fs from "node:fs";
import path from "node:path";

const PAGINA = /=== (?:PAG|PDF p\.)\s*(\d+)/;

export function buscarNoTexto(texto, termo, volta = 3) {
  const linhas = texto.split("\n");
  const alvo = termo.toLowerCase();
  const achados = [];
  let pagina = null;
  let livreAPartirDe = 0;
  linhas.forEach((linha, i) => {
    const m = linha.match(PAGINA);
    if (m) pagina = Number(m[1]);
    // Junta a linha seguinte: o termo pode quebrar no meio.
    const junto = `${linha} ${linhas[i + 1] || ""}`.toLowerCase();
    if (i < livreAPartirDe || !junto.includes(alvo)) return;
    const trecho = linhas.slice(Math.max(0, i - volta), i + volta + 2).filter((l) => !PAGINA.test(l));
    achados.push({ pagina, trecho: trecho.join(" ").replace(/\s+/g, " ").trim() });
    livreAPartirDe = i + volta + 1;
  });
  return achados;
}

if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) {
  const pasta = process.env.DECIFRA_LIVROS;
  const termo = process.argv[2];
  if (!pasta || !termo) {
    console.error('Uso: DECIFRA_LIVROS=<pasta> node scripts/publish/decifra/buscar.mjs "termo"');
    process.exit(1);
  }
  for (const livro of fs.readdirSync(pasta).sort()) {
    const dir = path.join(pasta, livro);
    if (!fs.statSync(dir).isDirectory()) continue;
    // As partes têm o marcador de página; o arquivo único de alguns livros não tem.
    const partes = fs.readdirSync(dir).filter((f) => /^parte-\d+\.txt$/.test(f)).sort();
    const texto = partes.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
    const achados = buscarNoTexto(texto, termo);
    console.log(`\n## ${livro}: ${achados.length} trecho(s)`);
    achados.forEach((a) => console.log(`p. ${a.pagina ?? "?"}: ${a.trecho}`));
  }
}
