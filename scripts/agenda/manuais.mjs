// Show que a própria banda informou (site dela, e-mail, direct) e ainda não está num post do Instagram.
// Fica em media/agenda/manuais.json: { "shows": [{ banda, data, casa, casaNome, cidade, uf, hora, fonte }] }.
// Post da banda sempre manda: se já há show dela na mesma data, o manual só completa o que faltou.
// Show que já passou fica inerte. Desmarcou: apagar a linha.
import { naRaiz } from "../config.mjs";
import { lerEstado } from "../lib/estado.mjs";
import { idDoShow } from "./montar.mjs";

export const MANUAIS = naRaiz("media/agenda/manuais.json");
const COMPLETA = ["casa", "casaNome", "cidade", "uf", "hora", "observacao"];

// Função pura: agenda lida dos posts + shows informados -> agenda da banda, em ordem de data.
export function juntarManuais(agenda, manuais, banda, hoje) {
  const out = agenda.map((s) => ({ ...s }));
  for (const m of manuais.filter((x) => x.banda === banda.conta && x.data >= hoje)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(m.data) || !m.fonte) throw new Error(`manuais.json: show de ${m.banda} sem data ou fonte`);
    const doDia = out.filter((s) => s.data === m.data);
    if (doDia.length === 1) for (const k of COMPLETA) doDia[0][k] ||= m[k] || null;
    if (doDia.length) continue;
    out.push({ id: idDoShow(banda.conta, m), banda: banda.conta, nome: banda.nome, data: m.data, casa: m.casa || null,
      casaNome: m.casaNome || null, cidade: m.cidade || null, uf: m.uf || banda.uf || null, fechado: false,
      observacao: m.observacao || null, hora: m.hora || null, fonte: m.fonte });
  }
  return out.sort((a, b) => a.data.localeCompare(b.data));
}

// Quem confere a data do manual é quem escreveu a linha: não passa pela prova da data no post.
export const idsManuais = (agenda, manuais) => agenda.filter((s) => manuais.some((m) => m.banda === s.banda && m.fonte === s.fonte)).map((s) => s.id);

export async function lerManuais(caminho = MANUAIS) {
  return (await lerEstado(caminho, { shows: [] })).shows || [];
}
