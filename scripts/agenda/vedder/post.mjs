// Post "Agenda Eddie Vedder cover" (quarta de manhã): seleção e legenda. Funções puras, testadas.
// Janela de 14 dias (show solo é raro: semana sozinha costuma vir vazia). Sem show, não sai post.
import { showsDaSemana, legendaSemana, dm } from "../redes/semana.mjs";
import { ehVedder } from "./classificar.mjs";

export const DIAS = 14;
export const showsVedder = (shows, hoje) => showsDaSemana(shows.filter(ehVedder), hoje, DIAS);

// Carrossel de ingressos da agenda (redes/carrossel/), com os textos da agenda Vedder e sem o slide "Toca Pearl Jam?".
export const ROT_VEDDER = { titulo: "AGENDA", sub: "EDDIE VEDDER COVER", periodo: "PERÍODO", faixa: "AGENDA EDDIE VEDDER",
  aoVivo: "EDDIE VEDDER AO VIVO" };
export const OPCOES_CARROSSEL = { rot: ROT_VEDDER, chamada: false };

export const legendaVedder = (lista, inicio) => legendaSemana(lista, inicio, {
  dias: DIAS,
  titulo: (i, f) => `🎤 AGENDA EDDIE VEDDER COVER: tributos à carreira solo do Eddie no Brasil (${dm(i)} a ${dm(f)})`,
  aviso: "Confirme sempre no perfil do artista antes de sair de casa.",
  hashtags: "#eddievedder #eddieveddercover #intothewild #pearljam #agendadeshows #smufdpj",
});
