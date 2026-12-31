// Checklist dos cantores solo (tributo ao Eddie Vedder), campo `vedder` em bandas.json. Um cantor aparece uma vez só,
// mesmo cadastrado na banda e com perfil próprio (Lenny Prado, Daniel Lima). Só lê o disco, como o itens.mjs.
import { ABERTURAS_VEDDER } from "../vedder/voz-vedder.mjs";
import { slugArtista } from "../vedder/artista.mjs";
import { separarCantores } from "../vedder/perfis.mjs";
import { VOZES, arquivoDaFala, nomeFalado } from "../redes/voz.mjs";

const DIAS_LEITURA = 3;

export function cantoresSolo(bandas) {
  const out = new Map();
  for (const b of bandas) if (b.vedder) {
    const c = out.get(b.vedder.nome) || { nome: b.vedder.nome, conta: b.vedder.conta || null, banda: null, perfil: false };
    if (b.artista) c.perfil = true; else Object.assign(c, { banda: b.nome, contaBanda: b.conta });
    out.set(c.nome, c);
  }
  return [...out.values()];
}

// aviso = não depende de nós (conta pessoal a API não lê; o show então vem pelos posts da banda e das casas)
export function conferirSolo(c, ctx) {
  const falas = VOZES.flatMap((v) => ABERTURAS_VEDDER.map((f) => arquivoDaFala(f(nomeFalado(c.nome)), v)));
  const faltam = falas.filter((f) => !ctx.temAbs(f)).length;
  const lido = c.perfil && ctx.infos[c.conta]?.lidoEm;
  const dias = lido ? Math.floor((ctx.agora - Date.parse(lido)) / 864e5) : null;
  const meus = ctx.shows.filter((s) => s.artista === c.nome && !s.fechado);
  const ruins = meus.filter((s) => !(s.casa || s.casaNome) || !s.cidade || !s.hora);
  return [
    { id: "voz", nome: "Voz do story", ok: !faltam, info: faltam ? `faltam ${faltam} de ${falas.length} falas` : `${falas.length} falas` },
    { id: "foto", nome: "Foto real", ok: ctx.tem(`media/agenda/fotos/${slugArtista(c.nome)}.jpg`), info: "" },
    { id: "card", nome: "Card no site", ok: separarCantores(ctx.bandas || []).cantores.some((x) => x.nome === c.nome), info: "falta resumo" },
    { id: "marcacao", nome: "Marcação no story", ok: Boolean(c.conta || c.contaBanda), info: `@${c.conta || c.contaBanda}${c.conta ? "" : " (da banda)"}` },
    { id: "leitura", nome: "Perfil lido", aviso: true, ok: dias !== null && dias <= DIAS_LEITURA,
      info: dias === null ? `sem leitura própria, vem pelos posts da banda ${c.banda || "?"}` : dias > DIAS_LEITURA ? `parado há ${dias} dias, vem pelos posts da banda ${c.banda || "?"}` : "em dia" },
    { id: "shows", nome: "Shows na agenda", aviso: true, ok: !ruins.length, info: meus.length ? `${meus.length} marcado(s)${ruins.length ? ", com dado faltando" : ""}` : "nenhum marcado" },
  ];
}
