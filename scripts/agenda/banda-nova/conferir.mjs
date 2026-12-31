// Confere o checklist das bandas (README desta pasta). Só lê o disco: não publica, não grava, não gasta crédito.
//   npm run banda:conferir                  resumo de todas
//   npm run banda:conferir -- bugspearljam  lista completa de uma (sai com 1 se faltar algo obrigatório)
import { conferirBanda, pendencias } from "./itens.mjs";
import { lerContexto } from "./contexto.mjs";
import { cantoresSolo, conferirSolo } from "./solo.mjs";

const conta = (process.argv[2] || "").replace(/^@/, "");
const { bandas, ctx } = await lerContexto();
if (conta) {
  const b = bandas.find((x) => x.conta === conta);
  if (!b) { console.error(`@${conta} não está em media/agenda/bandas.json: começar pelo passo 1 do README.`); process.exit(1); }
  const r = conferirBanda(b, ctx);
  console.log(`${b.nome} (@${b.conta})\n`);
  for (const i of r) console.log(`${i.ok ? "✅" : i.opcional ? "➖" : i.aviso ? "⚠️ " : "❌"} ${i.nome}${i.info ? `: ${i.info}` : ""}${i.ok || i.opcional ? "" : `  -> passo ${i.passo}`}`);
  const p = pendencias(r).length;
  console.log(p ? `\nFaltam ${p}. Passos em scripts/agenda/banda-nova/README.md` : "\nCompleta.");
  process.exit(p ? 1 : 0);
}
for (const b of bandas.filter((x) => !x.artista)) {
  const p = pendencias(conferirBanda(b, ctx));
  console.log(`${p.length ? "❌" : "✅"} ${b.nome}${p.length ? `: ${p.map((i) => i.nome.toLowerCase()).join(", ")}` : ""}`);
}
console.log("\nCantores solo (tributo ao Eddie Vedder)");
for (const c of cantoresSolo(bandas)) {
  const r = conferirSolo(c, ctx), p = r.filter((i) => !i.ok && !i.aviso), av = r.filter((i) => !i.ok && i.aviso);
  console.log(`${p.length ? "❌" : av.length ? "⚠️ " : "✅"} ${c.nome}${[...p, ...av].map((i) => `\n     ${i.nome.toLowerCase()}: ${i.info || "falta"}`).join("")}`);
}
