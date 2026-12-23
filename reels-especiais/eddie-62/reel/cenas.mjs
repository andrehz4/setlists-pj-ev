// Reel do aniversário do Eddie 62 (sem trilha: o Andre põe a música do Eddie no app). Cenas sincronizadas com a voz
// (voz.mp3, Ana Alice eleven_v4 pelo MCP, tempos por palavra). tipo foto = parallax em 3 camadas; clipe = acervo R2.
export const CENAS = [
  { de: 0, ate: 4.72, tipo: "abertura", clipes: ["even-flow-t11", "jeremy-capa1", "roma-2018-capa29", "ten-show-2016-capa5"] },
  { de: 4.72, ate: 7.88, tipo: "foto", foto: "crianca.jpg", pos: "50% 30%", chip: "1964 · EVANSTON", titulo: "Nasce<br>Edward" },
  { de: 7.88, ate: 11.32, tipo: "foto", foto: "guitarra-teen.jpg", pos: "50% 35%", chip: "12 ANOS", titulo: "A primeira<br>guitarra", vertical: true },
  { de: 11.32, ate: 13.46, tipo: "foto", foto: "jovem.jpg", pos: "50% 30%", chip: "ANOS 80 · SAN DIEGO", titulo: "Mar e<br>surfe" },
  { de: 13.46, ate: 18.67, tipo: "foto", foto: "fita.jpg", pos: "50% 50%", chip: "1990", titulo: "A fita de<br>Seattle" },
  { de: 18.67, ate: 21.2, tipo: "clipe", clipes: ["even-flow-acao1", "alive-t16"], chip: "1990", titulo: "Nasce o<br>Pearl Jam" },
  { de: 21.2, ate: 22.36, tipo: "clipe", clipes: ["jeremy-capa1"], chip: "1991", titulo: "Ten" },
  { de: 22.36, ate: 26.64, tipo: "foto", foto: "ramones-camera.jpg", pos: "50% 40%", chip: "1996 · BRASIL", titulo: "Disfarçado,<br>com os Ramones" },
  { de: 26.64, ate: 29.95, tipo: "foto", foto: "bandeira-2005.jpg", pos: "50% 40%", chip: "2005", titulo: "Enfim,<br>o Pearl Jam aqui" },
  { de: 29.95, ate: 31.84, tipo: "foto", foto: "2008-solo-chicago.jpg", pos: "50% 30%", chip: "2007", titulo: "Into<br>the Wild" },
  { de: 31.84, ate: 33.48, tipo: "foto", foto: "glen.jpg", pos: "50% 35%", chip: "O AMIGO", titulo: "Glen<br>Hansard" },
  { de: 33.48, ate: 35.12, tipo: "foto", foto: "cubs.jpg", pos: "50% 40%", chip: "2016 · CHICAGO", titulo: "Cubs<br>campeões!" },
  { de: 35.12, ate: 37.54, tipo: "foto", foto: "2024-msg.jpg", pos: "50% 35%", chip: "NOVEMBRO DE 2026", titulo: "Ibirapuera" },
  { de: 37.54, ate: 41.88, tipo: "clipe", clipes: ["pj20-trailer-eddie-jovem-sorriso", "single-video-theory-eddie-rindo"], lento: 1.4, chip: "PARABÉNS, EDDIE!", titulo: "Quem<br>diria?" },
  // Fim pedido pelo Andre: o doido do mosh dos anos 90 chegou aos 62 na tranquilidade.
  { de: 41.88, ate: 46.28, tipo: "clipe", clipes: ["even-flow-stage-dive", "pj20-rafters-eddie-escalando", "pj20-rafters-eddie-pendurado", "pj20-rafters-eddie-surfando-publico", "even-flow-eddie-giro", "pj20-rafters-eddie-sobre-publico"] },
  { de: 46.28, ate: 49.96, tipo: "clipe", clipes: ["lightning-bolt-curta-eddie-violao-entardecer"], lento: 2.5, chip: "62 ANOS", titulo: "Paz e<br>violão" },
  { de: 49.96, ate: 54.2, tipo: "final", clipes: ["lightning-bolt-curta-eddie-violao-mar"], lento: 2.8 },
];
// Flash de clipe do acervo nas trocas entre fotos (0,35 s por cima do corte).
export const FLASH = ["porch-unplugged-eddie-pulando", "dance-of-the-clairvoyants-eddie-close-vermelho", "pj20-lollapalooza-eddie-sorriso-1992",
  "dark-matter-setting-sun-eddie-braco-erguido", "lightning-bolt-curta-eddie-paddle-silhueta", "pj20-momma-son-eddie-ukulele", "even-flow-t11", "moline-2014-capa12"];
