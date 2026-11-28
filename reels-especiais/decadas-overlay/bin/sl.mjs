import {setlistFm} from '/Users/andrehz/Documents/Githubhz/setlists-pj-ev/scripts/publish/show-da-semana/acervo.mjs';
for (const d of process.argv.slice(2)) {
  try { const r = await setlistFm('/Users/andrehz/Documents/Githubhz/setlists-pj-ev','Pearl Jam',d);
    const s = JSON.stringify(r); console.log(d, s.length>1500? s.slice(0,1500):s); } catch(e) { console.log(d,'ERRO',e.message) }
}
