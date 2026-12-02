// Quem toca a bateria da tablatura. Vale o nome escrito na faixa do arquivo; sem nome, o baterista do disco.
// No Ten o nome do Abbruzzese não vale (gravação do Krusen). Raridade, cover, Eddie solo ou disco desconhecido: só "Bateria", sem nome e sem foto.
// Usado pelo card (voice-picker) e pela mesa, pra os dois concordarem.
// Teste: scripts/regressao/tab-baterista.test.mjs
// Matt fica sem `foto` aqui: usa a foto dele que a mesa e o card já usam. foto vazia = visual sem foto.
const BATERISTAS = {
  krusen: { id: 'krusen', label: 'Dave Krusen', role: 'Bateria', foto: 'media/band/retratos/dave-krusen-1.jpg' },
  abbruzzese: { id: 'abbruzzese', label: 'Dave Abbruzzese', role: 'Bateria', foto: 'media/band/retratos/dave-abbruzzese-1.jpg' },
  irons: { id: 'irons', label: 'Jack Irons', role: 'Bateria', foto: 'media/band/retratos/jack-irons-1.jpg' },
  chamberlain: { id: 'chamberlain', label: 'Matt Chamberlain', role: 'Bateria', foto: '' },
  matt: { id: 'matt', label: 'Matt Cameron', role: 'Bateria' },
};
const BATERIA_SEM_NOME = { id: 'bateria', label: 'Bateria', role: '', foto: '' };

// Os arquivos trazem o sobrenome com grafias variadas (Abruzzese, Abruzzesse, Krussen).
const BATERISTA_NO_NOME = [
  [/krus+en/i, 'krusen'],
  [/ab+ruz+es+e/i, 'abbruzzese'],
  [/\birons\b/i, 'irons'],
  [/chamberlain/i, 'chamberlain'],
  [/cameron/i, 'matt'],
];
const BATERISTA_DO_DISCO = {
  ten: 'krusen',
  vs: 'abbruzzese', vitalogy: 'abbruzzese',
  nocode: 'irons', yield: 'irons',
  binaural: 'matt', riotact: 'matt', pj2006: 'matt', backspacer: 'matt',
  lightningbolt: 'matt', gigaton: 'matt', darkmatter: 'matt',
};

function bateristaDaFaixa(nomeDaFaixa, discoId) {
  const noNome = BATERISTA_NO_NOME.find(([re]) => re.test(String(nomeDaFaixa || '')));
  let quem = noNome ? noNome[1] : BATERISTA_DO_DISCO[discoId];
  // Quem gravou o Ten foi o Krusen; o Abbruzzese entrou depois, mas alguns arquivos trazem o nome dele.
  if (discoId === 'ten' && quem === 'abbruzzese') quem = 'krusen';
  return BATERISTAS[quem] || BATERIA_SEM_NOME;
}
