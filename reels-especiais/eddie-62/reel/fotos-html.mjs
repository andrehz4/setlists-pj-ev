// Página das cenas de foto do reel (render quadro a quadro no Chrome): window.render(t) posiciona tudo no tempo t.
// Parallax em camadas com easing (fundo desfocado lento, foto em primeiro plano com push-in, luz passando),
// títulos revelados linha a linha, fusão entre fotos e clarão sutil de clipe do acervo nos cortes.
export function pagina({ cenas, ini, fim, flashes, up, fon }) {
  const css = `@font-face{font-family:Anton;src:url(${fon}Anton-Regular.ttf)}@font-face{font-family:Inter;font-weight:800;src:url(${fon}Inter-ExtraBold.ttf)}
*{box-sizing:border-box}html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#05090d}
.cena{position:absolute;inset:0;opacity:0;will-change:opacity}
.bg{position:absolute;inset:-120px;background-size:cover;background-position:center;filter:blur(30px) brightness(.4) saturate(.85)}
.card{position:absolute;overflow:hidden;border-radius:6px;box-shadow:0 40px 90px rgba(0,0,0,.75),0 0 0 1px rgba(255,255,255,.12)}
.card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:50% 50%}
.sweep{position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.22) 50%,transparent 65%);mix-blend-mode:screen}
.grad{position:absolute;inset:0;background:linear-gradient(rgba(5,9,13,.5) 0%,transparent 14%,transparent 55%,rgba(5,9,13,.88) 72%,rgba(5,9,13,.96) 100%)}
.txt{position:absolute;left:72px;right:80px;top:1200px}
.chip{display:inline-block;background:#4FC3F7;color:#08111A;font:800 36px Inter;letter-spacing:.1em;padding:11px 20px}
.t{margin-top:22px;font-family:Anton;text-transform:uppercase;color:#fff;font-size:132px;line-height:1.02;text-shadow:0 10px 40px rgba(0,0,0,.6)}
.l{display:block;overflow:hidden;padding-bottom:4px}.l>span{display:inline-block}
#vin{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,transparent 55%,rgba(0,0,0,.55) 100%);pointer-events:none}
#grao{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay}
#flash{position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover;mix-blend-mode:screen;opacity:0}`;
  const html = cenas.map((c, i) => {
    const [w, h, top, left] = c.vertical ? [640, 900, 250, 220] : [960, 620, 330, 60];
    const linhas = c.titulo.split("<br>").map((l) => `<span class="l"><span>${l}</span></span>`).join("");
    return `<div class="cena" id="c${i}"><div class="bg" style="background-image:url(${up}${c.foto})"></div>
      <div class="card" style="width:${w}px;height:${h}px;top:${top}px;left:${left}px"><img src="${up}${c.foto}" style="object-position:${c.pos}"><div class="sweep"></div></div>
      <div class="grad"></div><div class="txt"><div class="chip">${c.chip}</div><div class="t">${linhas}</div></div></div>`;
  }).join("");
  const js = `const C=${JSON.stringify(cenas.map((c) => ({ de: c.de, ate: c.ate })))},INI=${ini},FIM=${fim},F=${JSON.stringify(flashes)},X=0.24;
const cl=(v)=>Math.min(1,Math.max(0,v)),sine=(u)=>-(Math.cos(Math.PI*u)-1)/2,expo=(u)=>u>=1?1:1-Math.pow(2,-10*u),inq=(u)=>u*u*u;
const els=C.map((_,i)=>{const e=document.getElementById('c'+i);return{e,bg:e.querySelector('.bg'),card:e.querySelector('.card'),img:e.querySelector('.card img'),sw:e.querySelector('.sweep'),chip:e.querySelector('.chip'),txt:e.querySelector('.txt'),ls:[...e.querySelectorAll('.l>span')]}});
const fl=document.getElementById('flash'),gr=document.getElementById('grao');let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
window.render=(t)=>{C.forEach((c,i)=>{const s=els[i],abre=i>0,fecha=i<C.length-1;const a0=abre?c.de-X:c.de,a1=fecha?c.ate+X:c.ate;
 if(t<a0||t>a1){s.e.style.opacity=0;return}
 const fin=abre?sine(cl((t-a0)/(2*X))):1,fout=fecha?1-sine(cl((t-(c.ate-X))/(2*X))):1;s.e.style.opacity=Math.min(fin,fout);s.e.style.zIndex=abre&&fin<1?2:1;
 const u=cl((t-a0)/(a1-a0)),e=sine(u),loc=t-c.de,D=c.ate-c.de;
 s.bg.style.transform='scale('+(1.18+0.1*e)+') translate('+(22-44*e)+'px,'+(14-28*e)+'px)';
 const ent=1-fin;s.card.style.transform='translateY('+(46-92*e+ent*40)+'px) scale('+(1+0.035*e+ent*0.06)+')';s.card.style.filter='blur('+(ent*7)+'px)';
 s.img.style.transform='scale('+(1.05+0.09*e)+') translateX('+(-14*e)+'px)';
 const sw=cl((u-0.12)/0.6);s.sw.style.transform='translateX('+(-120+260*sine(sw))+'%)';s.sw.style.opacity=sw>0&&sw<1?1:0;
 const ac=expo(cl((loc-0.12)/0.55));s.chip.style.opacity=ac;s.chip.style.transform='translateY('+(26*(1-ac))+'px)';
 s.ls.forEach((l,j)=>{const a=expo(cl((loc-0.22-0.1*j)/0.75));l.style.transform='translateY('+(112*(1-a))+'%)'});
 const sai=fecha?inq(cl((loc-(D-0.28))/0.28)):0;s.txt.style.opacity=1-sai;s.txt.style.transform='translateY('+(-14*e-18*sai)+'px)';});
 let op=0,src=null;F.forEach((f)=>{const r=(t-(f.t-0.13))/0.3;if(r>=0&&r<1){op=0.55*Math.sin(Math.PI*r);src=f.dir+'/'+String(Math.min(f.n,Math.floor(r*f.n)+1)).padStart(2,'0')+'.jpg'}});
 fl.style.opacity=op;if(src&&fl.getAttribute('src')!==src)fl.setAttribute('src',src);
 gr.style.backgroundPosition=Math.floor(rnd()*400)+'px '+Math.floor(rnd()*400)+'px';};`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}
<img id="flash"><div id="vin"></div><div id="grao" style="background-image:url(camadas/grao.png)"></div><script>${js}</script></body></html>`;
}
