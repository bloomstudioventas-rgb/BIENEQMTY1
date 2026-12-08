/* Motor de animación determinista para reels (estilo Framer Motion).
   Cada cuadro llama a window.at(t). Atributos en el HTML:
   data-s="1.2"  entra (s)      data-e="4.0"  sale (s)
   data-a="up|pop|l|r|card|fade"  tipo de entrada        data-y="120"  distancia (px)
   data-wipe="1.5"  marcador que se dibuja (en un <i> dentro de .hl)
   data-count="4500" data-cs="2.0"  contador de dinero   data-fmt="n" sin signo $
   Lo especial (cámara, foco, SVG) va en window.escena = t => { ... }  */
(function(){
const cl=x=>x<0?0:x>1?1:x;
const H={
  cl, eo:x=>1-Math.pow(1-cl(x),3), sm:x=>{x=cl(x);return x*x*(3-2*x)},
  eio:x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},
  lerp:(a,b,u)=>a+(b-a)*u,
  /** Resorte amortiguado: 0→1 desde s=0. f = frecuencia (Hz), z = amortiguamiento. */
  spring(s,f=1.5,z=.6){if(s<=0)return 0;const w=2*Math.PI*f,wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*s)*(Math.cos(wd*s)+z*w/wd*Math.sin(wd*s))},
  /** Interpola llaves [[t, ...valores]] con resorte entre cada par (cámara). */
  keys(K,t,f=1.1,z=.78){if(t<=K[0][0])return K[0].slice(1);for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(t<b[0]){const k=Math.min(H.spring(t-a[0],f,z),1.04);return a.slice(1).map((v,j)=>v+(b[j+1]-v)*k)}}return K[K.length-1].slice(1)},
  money:n=>'$'+Math.round(n).toLocaleString('en-US'),
};
window.H=H;
let els=null;
window.at=function(t){
  els=els||[...document.querySelectorAll('[data-s]')];
  for(const el of els){
    const s=+el.dataset.s,e=el.dataset.e?+el.dataset.e:1e9,a=el.dataset.a||'up',dy=+(el.dataset.y||120);
    const d=t-s,p=H.spring(d,1.5,.62),o=H.eo(d/.28),bl=(1-H.eo(d/.45))*18,q=H.sm((t-e)/.3);
    let x=0,y=0,sc=1;
    if(a==='up')y=(1-p)*dy;
    if(a==='pop')sc=.4+.6*p;
    if(a==='l')x=-(1-p)*380;
    if(a==='r')x=(1-p)*380;
    if(a==='card'){y=(1-p)*-80;sc=.92+.08*p}
    y-=q*60;sc*=1-q*.05;
    el.style.opacity=d<0?0:o*(1-q);
    el.style.filter=`blur(${(d<0?18:bl)+q*14}px)`;
    el.style.transform=`translate(${x}px,${y}px) scale(${sc})`;
  }
  document.querySelectorAll('[data-wipe]').forEach(i=>i.style.transform=`scaleX(${H.spring(t-+i.dataset.wipe,1.2,.8)})`);
  document.querySelectorAll('[data-count]').forEach(c=>{const v=+c.dataset.count*H.eo((t-+c.dataset.cs)/1.1);c.textContent=c.dataset.fmt==='n'?Math.round(v).toLocaleString('en-US'):H.money(v)});
  // barra de progreso por capítulos: <div class="prog" data-ch="0,3.2,12,20,30"></div>
  document.querySelectorAll('.prog[data-ch]').forEach(pg=>{const c=pg.dataset.ch.split(',').map(Number);if(!pg.children.length)for(let i=0;i<c.length-1;i++)pg.insertAdjacentHTML('beforeend','<i><b></b></i>');[...pg.querySelectorAll('b')].forEach((b,i)=>b.style.transform=`scaleX(${cl((t-c[i])/(c[i+1]-c[i]))})`);pg.style.opacity=H.eo((t-.2)/.4)});
  if(window.escena)window.escena(t);
};
})();
