// Aviso SOLTO: post que anuncia um show só, em texto corrido (Lost Dogs, The Homer). Função pura, testada:
//   "ALÔ SUZANO E REGIÃO / Neste sábado dia 10/10 estaremos ... no botecohelena em Suzano. O show começa às 22h"
//   "Alô galera de contagem e região, dia 17/08 ... no ironrockpub_oficial"
//   "📍DIA 19 DE NOVEMBRO 21H" (data por extenso, hora logo depois)
//   "Sábado tem espetáculo da ... loveboat_tribute" (dia da semana, sem data: o próximo a partir do post, em BRT)
// Só vale data de hoje em diante em relação ao post (relato de show passado não vira show). Cidade: "Alô X",
// "Atenção X", "X e região" ou "em X"; UF: "Cidade/UF" ou "-UF" no texto, senão a da banda.
import { casaNaLegenda, horaNaLegenda } from "./extrair.mjs";
import { tituloCidade } from "./extrair-blocos.mjs";

const iso = (a, m, d) => `${a}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const MESES = ["janeiro", "fevereiro", "marco", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const semAcento = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "");
const ESTADOS = new Set(["Minas Gerais", "Santa Catarina", "Rio Grande do Sul", "Rio Grande do Norte", "Mato Grosso",
  "Mato Grosso do Sul", "Espírito Santo", "Bahia", "Pernambuco", "Ceará", "Paraíba", "Alagoas", "Sergipe"]);
const NAO_CIDADE = /^(galera|pessoal|povo|zona|atencao|atenção|gente|turma|amigos|todos|voces|vocês|vcs)\b/i;
const fmt = (h, m) => `${String(h).padStart(2, "0")}:${m || "00"}`;

function cidadeDoTexto(t) {
  const alo = t.match(/(?:al[ôo]|aten[çc][ãa]o)[ \t]+(?:galera|pessoal|povo)?\s*(?:de|do|da)?\s*([A-Za-zÀ-ú][A-Za-zÀ-ú ]{2,30}?)(?:\s+e\s+regi[ãa]o|\s*[,!.\n]|$)/i);
  if (alo && !NAO_CIDADE.test(alo[1].trim())) return tituloCidade(alo[1].trim());
  const em = t.match(/\bem\s+([A-ZÀ-Ú][a-zà-ú]+(?:\s+(?:d[aeo]s?\s+)?[A-ZÀ-Ú][a-zà-ú]+){0,3})/);
  return em && !ESTADOS.has(em[1]) ? em[1] : null;
}

// Data: "10/10" ou por extenso ("dia 19 de novembro", "30 de Outubro"). Devolve também onde ela termina no texto.
function dataDoTexto(t) {
  // ano junto ("31/10/2020") vale como ano: antes virava "31/1" e um tbt de ensaio de 2020 virou show em jan/2027
  const dm = t.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{4}|\d{2}))?(?![\d/])/);
  if (dm) return { dia: +dm[1], mes: +dm[2], ano: dm[3] ? +dm[3].padStart(4, "20") : undefined, fim: dm.index + dm[0].length };
  const ext = semAcento(t).match(new RegExp(`\\b(\\d{1,2})\\s+de\\s+(${MESES.join("|")})\\b`, "i"));
  if (ext) return { dia: +ext[1], mes: MESES.indexOf(ext[2].toLowerCase()) + 1, fim: ext.index + ext[0].length };
  return null;
}

// Dia da semana falando do FUTURO ("neste sábado", "Sábado tem", "sexta-feira teremos"): "sábado foi incrível" não vale.
// Data do post em BRT; mesmo dia da semana do post = o próprio dia. Post do Studio Rock Café de 09/11/2026 (bug: show
// da Love Boat de 14/11 não entrou porque a legenda só dizia "Sábado tem").
const SEMANA = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"];
const DIA = `(${SEMANA.join("|")})(?:[\\s-]*feira)?`;
const FUTURO = new RegExp(`\\b(?:(?:neste|nesse|nesta|nessa|este|esse|esta|essa|proximo|proxima)\\s+${DIA}|${DIA},?\\s+(?:tem|teremos|vai ter|rola|estaremos|vamos)\\b)`, "i");
export function dataDoDiaDaSemana(t, dataPost) {
  const m = semAcento(t).match(FUTURO);
  if (!m) return null;
  const alvo = SEMANA.indexOf((m[1] || m[2]).toLowerCase());
  const post = new Date(new Date(dataPost).getTime() - 3 * 3600e3); // BRT
  const d = new Date(post.getTime() + ((alvo - post.getUTCDay() + 7) % 7) * 864e5);
  return { dia: d.getUTCDate(), mes: d.getUTCMonth() + 1, ano: d.getUTCFullYear(), fim: m.index + m[0].length };
}

// Hora. Linha com preço ("após às 22h R$40") é de ingresso, não de show. Ordem: hora colada na data
// ("NOVEMBRO 21H", "Outubro SEX 19h"), linha com o nome da banda ("Lost Dogs Pearl Jam cover 17h"), "às 22h".
function horaDoTexto(t, fimData, nome) {
  const colada = t.slice(fimData).match(/^\s*(?:[A-Za-zÀ-ú]{3}\.?\s+)?(\d{1,2})\s*[hH](\d{2})?\b/);
  if (colada && +colada[1] <= 23) return fmt(colada[1], colada[2]);
  const linhas = t.split("\n").filter((l) => !/R\$|ingresso/i.test(l));
  const daBanda = nome && linhas.find((l) => l.toLowerCase().includes(nome.toLowerCase()));
  const hb = daBanda && daBanda.match(/(?:^|\s)(\d{1,2})(?::(\d{2}))?\s*h\b/i);
  if (hb && +hb[1] <= 23) return fmt(hb[1], hb[2]);
  // (?:^|\s) e não \b: o \b do JS não enxerga o "à" acentuado como letra
  const acha = (ls) => ls.join("\n").match(/(?:^|\s)(?:[àa]s|a partir das|in[íi]cio:?|show:?)\s*(\d{1,2})\s*(?:h|:)\s*(\d{2})?/i);
  // "Horário de abertura do bar às 19 horas" (Bugs, 12/2026) é a porta: só vale se não houver a hora do show
  const h = acha(linhas.filter((l) => !/abertura d[aeo]|abre\b/i.test(l) || /show/i.test(l))) || acha(linhas);
  return h && +h[1] <= 23 ? fmt(h[1], h[2]) : null;
}

// "Amanhã, sábado (19/02)" num post de 18/12: o mês saiu errado (The Homer, 12/2026) e criava show em fevereiro.
// Com "amanhã" no começo do aviso, a data tem que cair até 2 dias depois do post (folga pro fuso).
const amanhaErrado = (t, data, dataPost) => /^\W*amanha\b/i.test(semAcento(t))
  && Date.parse(data) - Date.parse(dataPost.slice(0, 10)) > 2 * 864e5;

// legenda + data do post + banda ({conta, nome, uf}) -> show ou null
export function showDoAvisoSolto(legenda, dataPost, banda) {
  const texto = String(legenda);
  const d = dataDoTexto(texto) || dataDoDiaDaSemana(texto, dataPost);
  if (!d) return null;
  const post = new Date(dataPost);
  if (d.mes < 1 || d.mes > 12 || d.dia < 1 || d.dia > 31) return null;
  const ano = d.ano || (d.mes < post.getUTCMonth() + 1 - 1 ? post.getUTCFullYear() + 1 : post.getUTCFullYear());
  const data = iso(ano, d.mes, d.dia);
  if (data < dataPost.slice(0, 10)) return null; // falando de show que já passou
  if (amanhaErrado(texto, data, dataPost)) return null;
  const ufTexto = texto.match(/[A-Za-zÀ-ú]\s*[/-]\s*([A-Z]{2})\b/);
  return {
    data, casa: casaNaLegenda(texto, [banda.conta]), casaNome: null, cidade: cidadeDoTexto(texto),
    uf: ufTexto ? ufTexto[1] : banda.uf || null, fechado: /evento fechado/i.test(texto), observacao: null,
    hora: horaDoTexto(texto, d.fim, banda.nome) || horaNaLegenda(texto),
  };
}
