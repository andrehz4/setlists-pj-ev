// Página do story renderizada quadro a quadro no Chrome (mesma correção do reel do Eddie 62: o zoompan do ffmpeg
// arredonda a posição pra pixel inteiro e a imagem treme; no Chrome o transform é subpixel e o movimento sai liso).
// window.render(t) posiciona tudo no tempo t: fundo desfocado do slide, slide com push-in suave, fusão entre cenas.
export function pagina({ cenas, total, fundo }) {
  const css = `*{box-sizing:border-box}html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:${fundo}}
.cena{position:absolute;inset:0;opacity:0;will-change:opacity}
.bg{position:absolute;inset:-80px;background-size:cover;background-position:center;filter:blur(40px) brightness(.62)}
.sl{position:absolute;left:40px;top:300px;width:1000px;height:1250px;box-shadow:0 30px 80px rgba(0,0,0,.6);transform-origin:50% 50%;will-change:transform}
.cta{position:absolute;inset:0;width:1080px;height:1920px;transform-origin:50% 50%;will-change:transform}`;
  const html = cenas.map((c, i) => c.cta
    ? `<div class="cena" id="c${i}"><img class="cta" src="${c.img}"></div>`
    : `<div class="cena" id="c${i}"><div class="bg" style="background-image:url(${c.img})"></div><img class="sl" src="${c.img}"></div>`).join("");
  const js = `const C=${JSON.stringify(cenas.map((c) => ({ ini: c.ini, fim: c.fim, cta: !!c.cta })))},T=${total},X=0.3;
const els=C.map((_,i)=>{const e=document.getElementById('c'+i);return{e,m:e.querySelector('.sl,.cta')}});
const cl=(v)=>Math.min(1,Math.max(0,v)),sine=(u)=>-(Math.cos(Math.PI*u)-1)/2;
window.render=(t)=>{C.forEach((c,i)=>{const {e,m}=els[i];
  const entra=i===0?1:cl((t-c.ini+X/2)/X),sai=i===C.length-1?1:1-cl((t-C[i+1].ini+X/2)/X);
  const op=Math.min(entra,sai);e.style.opacity=op;if(op<=0)return;
  const u=sine(cl((t-c.ini)/Math.max(0.5,c.fim-c.ini))),z=1+(c.cta?0.05:0.04)*u;
  m.style.transform='scale('+z.toFixed(5)+')';});};`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}<script>${js}</script></body></html>`;
}

// Tempos de cada cena a partir do cenas.json (mesma conta do monta.sh antigo: voz entra 0,4 s depois, 2 s de folga no fim).
export const OFF = 0.4;
export function linhaDoTempo(cenas) {
  const total = +(cenas.at(-1).ate + OFF + 2).toFixed(3);
  return { total, cenas: cenas.map((c, i) => ({ slide: c.slide, ini: i === 0 ? 0 : c.de + OFF, fim: i + 1 < cenas.length ? cenas[i + 1].de + OFF : total })) };
}
