// Contas da ElevenLabs em ordem de uso. Automático: principal -> reserva -> reserva2 -> reserva7 -> agenda, pulando a que tem saldo curto ou
// falha por crédito no meio. Interruptor: ELEVENLABS_CHAVE=principal|reserva|reserva2|reserva7|agenda (variável do repo) força uma.
// A reserva tem permissão só de gerar fala: não informa saldo (saldo null = tenta no escuro).
export const CONTAS = [
  ["paga", "ELEVENLABS_API_KEY_PAGA"], // 20/12/2026, conta Creator (vozes brasileiras); só entra com REEL_VOZ
  ["principal", "ELEVENLABS_API_KEY"],
  ["reserva", "ELEVENLABS_API_KEY_RESERVA"],
  ["reserva2", "ELEVENLABS_API_KEY_RESERVA2"], // 14/11/2026, conta free com 10 mil por mês
  ["reserva7", "ELEVENLABS_API_KEY_RESERVA7"], // 18/11/2026, conta free com 10 mil por mês
  ["agenda", "ELEVENLABS_API_KEY_AGENDA"],
];

export function chavesEmOrdem(env = process.env) {
  // A paga só gasta quando a rodada pede voz da biblioteca (REEL_VOZ); senão as free seguem na ordem de sempre.
  const comPaga = Boolean(String(env.REEL_VOZ || "").trim());
  const todas = CONTAS.map(([nome, variavel]) => ({ nome, chave: env[variavel] }))
    .filter((c) => c.chave && (c.nome !== "paga" || comPaga));
  const forcar = String(env.ELEVENLABS_CHAVE || "").trim().toLowerCase();
  return forcar ? todas.filter((c) => c.nome === forcar) : todas;
}

// Erro que vale tentar na próxima conta (crédito, plano, chave recusada).
export const erroDeConta = (e) => /quota|credit|insufficient|exceed|paid_plan|40[12]\b|unauthorized/i.test(String(e?.message || e));
