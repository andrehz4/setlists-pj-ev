// Monta a agenda de UMA banda a partir dos posts lidos. Função pura, testada. Três formatos de post:
//   agenda em lista (uma linha por show) ou em blocos (várias linhas por show): o post mais recente vence para as
//   datas que ele traz (pode ter vários shows no mesmo dia);
//   post do dia: completa casa e horário de um show já conhecido;
//   aviso solto ("dia 10/10 no botecohelena em Suzano"): cria o show se a data ainda não está na agenda;
//   post de CASA de show que cita a banda (post.casaDona, ver scripts/agenda/casas/): só como aviso solto, com casa,
//   cidade e UF do cadastro da casa (a menção na legenda pode ser o artista da abertura);
//   arte do post (post.arte, lida pelo curador, ver scripts/agenda/arte/): por último, só COMPLETA a legenda:
//   show que a legenda já tem ganha o que faltou (hora, casa, cidade); data que ela não tem vira show novo.
// Banda com `soAgenda: true` (bandas.json, ex. Blaymorphed, que posta a agenda do mês certinha): só o post de agenda
//   cria show, e a agenda mais nova manda no MÊS inteiro (data que saiu dela some). Aviso solto, post de casa e arte
//   só completam. Bug 14/12/2026: "dia 17/12 tem mais stones_bar" (post de 13/11) virou show que não existia.
import { showsDoPostDeAgenda, detalhesDoPostDoDia } from "./extrair.mjs";
import { showsEmBlocos } from "./extrair-blocos.mjs";
import { showDoAvisoSolto } from "./extrair-solto.mjs";

const slug = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const idDoShow = (conta, s) => `${conta}-${s.data}-${slug(s.cidade || s.casa || "local")}`;

// Agenda do post (lista ou blocos). Bloco só vale se disser onde é (ou que é fechado): evita falso positivo.
// Blocos primeiro: "AGENDA NOVEMBRO" + "05. QUINTA / 🏠 casa" também parece lista e saía cidade ". QUINTA".
function agendaDoPost(p) {
  const blocos = showsEmBlocos(p.legenda, p.data);
  const temLocal = blocos && blocos.some((s) => s.casa || s.casaNome || s.cidade || s.fechado);
  if (temLocal && blocos.length >= 2) return blocos;
  return showsDoPostDeAgenda(p.legenda, p.data) || (temLocal ? blocos : null);
}

// "2026-11-31" não existe (legenda do The Homer: "31/11 Réveillon"): data inválida não vira show.
const dataExiste = (d) => { const [a, m, dia] = d.split("-").map(Number); return dia <= new Date(Date.UTC(a, m, 0)).getUTCDate(); };

// Mesma casa escrita de jeitos diferentes: "Mister Rock" (arte) e "misterrockinsampa" (@ na legenda).
const norma = (t) => slug(t).replace(/-/g, "");
const mesmaCasa = (a, b) => { const x = norma(a), y = norma(b); return !!x && !!y && (x.includes(y) || y.includes(x)); };
const casaDe = (s) => s.casa || s.casaNome;

// Show lido da arte: casa igual (ou o único do dia, se um dos dois não tem casa) recebe só os campos vazios.
function completarComArte(porData, a, link) {
  const dia = porData.get(a.data) || [];
  const igual = dia.find((s) => mesmaCasa(casaDe(s), casaDe(a)))
    || (dia.length === 1 && !(casaDe(dia[0]) && casaDe(a)) ? dia[0] : null);
  if (!igual) { porData.set(a.data, [...dia, { ...a, fonte: link }]); return; }
  for (const k of ["casa", "casaNome", "cidade", "uf", "hora", "observacao"]) igual[k] ||= a[k];
}

// hoje: "AAAA-MM-DD" (BRT). Só entram shows de hoje em diante.
export function montarAgenda(banda, posts, hoje) {
  const porData = new Map(); // data -> [shows]
  const ordenados = [...posts].sort((a, b) => a.data.localeCompare(b.data)); // antigo -> recente
  const avisos = [];
  for (const p of ordenados) {
    const shows = p.casaDona ? null : agendaDoPost(p); // agenda de casa lista outras bandas: nunca vira lista
    if (!shows) { avisos.push(p); continue; }
    const novos = new Map();
    for (const s of shows) (novos.get(s.data) || novos.set(s.data, []).get(s.data)).push({ ...s, hora: s.hora || null, fonte: p.link });
    const completa = shows.length >= 2; // agenda de verdade: o post mais novo manda no dia inteiro
    if (banda.soAgenda && completa) { // agenda do mês: apaga o que havia nos meses que ela cobre
      const meses = new Set(shows.map((s) => s.data.slice(0, 7)));
      for (const d of [...porData.keys()]) if (meses.has(d.slice(0, 7))) porData.delete(d);
    }
    for (const [data, lista] of novos) {
      const antes = porData.get(data) || [];
      if (completa) {
        // o post mais recente vence, mas não apaga o que um post anterior já sabia (casa, nome do teatro)
        if (lista.length === 1 && antes.length === 1) {
          lista[0].casa ||= antes[0].casa;
          lista[0].casaNome ||= antes[0].casaNome;
        }
        porData.set(data, lista);
        continue;
      }
      // anúncio de um show só (em bloco): atualiza o show igual (mesma casa ou cidade) e não mexe nos outros do dia
      const s = lista[0];
      const igual = antes.find((a) => (s.casa && a.casa === s.casa) || (s.cidade && a.cidade === s.cidade));
      if (igual) Object.assign(igual, Object.fromEntries(Object.entries(s).filter(([, v]) => v)));
      else porData.set(data, [...antes, s]);
    }
  }
  for (const p of avisos) {
    const d = p.casaDona ? null : detalhesDoPostDoDia(p.legenda, p.data, [banda.conta]);
    const conhecidos = d && porData.get(d.data);
    // post do dia: completa casa e horário (nunca troca a cidade). Casa diferente da conhecida = outro show no dia.
    const alvo = conhecidos && (conhecidos.find((s) => d.casa && mesmaCasa(casaDe(s), d.casa))
      || (conhecidos.length === 1 && !(d.casa && casaDe(conhecidos[0])) ? conhecidos[0] : null));
    if (alvo) {
      if (!alvo.casa && d.casa) alvo.casa = d.casa;
      if (!alvo.hora && d.hora) alvo.hora = d.hora;
      alvo.detalhe = p.link;
      continue;
    }
    if (conhecidos && !d.casa) continue;
    if (banda.soAgenda) continue; // só o post de agenda cria show
    const solto = showDoAvisoSolto(p.legenda, p.data, banda);
    if (!solto) continue;
    if (p.casaDona) Object.assign(solto, { casa: p.casaDona.conta, casaNome: p.casaDona.nome || null,
      cidade: p.casaDona.cidade || solto.cidade, uf: p.casaDona.uf || solto.uf });
    const ja = porData.get(solto.data) || [];
    const mesmo = ja.find((s) => !casaDe(s) || !solto.casa || mesmaCasa(casaDe(s), solto.casa));
    if (mesmo) { // dois avisos do mesmo show: junta o que cada um sabe
      for (const k of ["casa", "cidade", "hora"]) mesmo[k] ||= solto[k];
      continue;
    }
    porData.set(solto.data, [...ja, { ...solto, fonte: p.link }]);
  }
  for (const p of ordenados) for (const a of p.arte || []) if (!banda.soAgenda || porData.has(a.data)) completarComArte(porData, a, p.link);
  return [...porData.values()].flat()
    .filter((s) => s.data >= hoje && dataExiste(s.data))
    .sort((a, b) => a.data.localeCompare(b.data) || String(a.hora || "").localeCompare(String(b.hora || "")))
    // cidade sem estado ("Barreiro"): vale o estado da banda, que quase sempre toca perto de casa
    .map((s) => ({ id: idDoShow(banda.conta, s), banda: banda.conta, nome: banda.nome, ...s,
      uf: s.uf || (s.cidade && banda.uf) || null }));
}
