// Ritmo das séries diárias (cápsula, Show da Semana): post atrasado não sai junto com o do dia.
// Cada série tem disparo principal e cron de reserva; sem isto, a reserva publicava o próximo da fila.
export const HORAS_ENTRE_POSTS = 18; // menos que 24 pra atraso de um dia não empurrar o horário do outro

// Devolve quantas horas faltam pra poder postar de novo (0 = liberado).
export function horasDeEspera(fila, agora = new Date(), minimo = HORAS_ENTRE_POSTS) {
  const ultimo = Math.max(0, ...fila.map((p) => (p.postedAt ? new Date(p.postedAt).getTime() || 0 : 0)));
  const passou = (agora.getTime() - ultimo) / 3600000;
  return passou >= minimo ? 0 : Math.ceil(minimo - passou);
}
