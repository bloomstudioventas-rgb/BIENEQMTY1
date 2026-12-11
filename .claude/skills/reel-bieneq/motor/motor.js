/* Motor de animación determinista para reels (estilo Framer Motion).
   Cada cuadro llama a window.at(t). Atributos en el HTML:
   data-s="1.2"  entra (s)      data-e="4.0"  sale (s)
   data-a="up|pop|l|r|card|fade|mask|stamp|drop"  tipo de entrada    data-y="120"  distancia (px)
   data-r="-4"   rotación fija en grados (collage: recortes, cintas, notas)
   data-wipe="1.5"  se dibuja de izquierda a derecha (marcador .hl i, reglas, cotas, divisores)
   data-draw="2.0"  trazo SVG que se dibuja (path/ellipse con pathLength="1")
   data-count="4500" data-cs="2.0"  contador de dinero   data-fmt="n" sin signo $
   data-split en un contenedor con data-s/data-e: parte su .big por <br> en líneas con máscara
   data-vis="3,6.5"  escena visible solo en ese rango (sin animación; para cambiar de estilo)
   <img data-clip="clip/%04d.jpg" data-fps="45" data-cs="2" data-n="180">  clip real cuadro a cuadro
   <canvas class="grano"></canvas>  grano de película que cambia 24 veces por segundo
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
  /** Tiempos de golpe de música: H.beats(bpm, desde, cuantos) → [t0, t1, …] (estilo tipográfico). */
  beats:(bpm,t0=0,n=16)=>[...Array(n)].map((_,i)=>+(t0+i*60/bpm).toFixed(3)),
  /** Sacudida que decae: suma a translate() de una capa. */
  shake(t,t0,amp=14,dur=.4){const d=t-t0;if(d<0||d>dur)return[0,0];const k=amp*(1-d/dur);return[Math.sin(d*90)*k,Math.cos(d*77)*k*.6]},
  money:n=>'$'+Math.round(n).toLocaleString('en-US'),
};
window.H=H;

// títulos con máscara: <div data-split data-s="2" data-e="5"><div class="big">Línea uno<br><em>línea dos</em></div></div>
document.querySelectorAll('[data-split]').forEach(cap=>{const s=+cap.dataset.s,e=cap.dataset.e||1e9,big=cap.querySelector('.big')||cap;
  big.innerHTML=big.innerHTML.split(/<br\s*\/?>/).map((l,i)=>`<span class="ml"><span class="mi" data-s="${(s+i*.08).toFixed(2)}" data-e="${(+e+i*.04).toFixed(2)}" data-a="mask">${l}</span></span>`).join('');
  cap.removeAttribute('data-s');cap.removeAttribute('data-e')});

// grano de película: 6 texturas precalculadas, deterministas
const granos=[...document.querySelectorAll('canvas.grano')].map(c=>{c.width=540;c.height=960;const x=c.getContext('2d');let s=11;const r=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
  const tex=[...Array(6)].map(()=>{const d=x.createImageData(540,960);for(let i=0;i<d.data.length;i+=4){const v=128+(r()-.5)*190;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}return d});return{x,tex}});

// clips reales: cuadros extraídos con ffmpeg (ver SKILL.md, estilo "pantalla dividida")
const clips=[...document.querySelectorAll('img[data-clip]')];
const pad=(n,f)=>f.replace(/%0(\d)d/,(_,w)=>String(n).padStart(+w,'0'));
window.esperar=()=>Promise.all(clips.map(i=>i.complete&&i.naturalWidth?Promise.resolve():i.decode().catch(()=>{})));

let els=null;
window.at=function(t){
  els=els||[...document.querySelectorAll('[data-s]')];
  for(const el of els){
    const s=+el.dataset.s,e=el.dataset.e?+el.dataset.e:1e9,a=el.dataset.a||'up',dy=+(el.dataset.y||120),r=+(el.dataset.r||0);
    const d=t-s,p=H.spring(d,1.5,.62),q=H.sm((t-e)/.3);
    let x=0,y=0,sc=1,op=d<0?0:H.eo(d/.28)*(1-q),bl=(d<0?18:(1-H.eo(d/.45))*18)+q*14;
    if(a==='up')y=(1-p)*dy;
    if(a==='pop')sc=.4+.6*p;
    if(a==='l')x=-(1-p)*380;
    if(a==='r')x=(1-p)*380;
    if(a==='card'){y=(1-p)*-80;sc=.92+.08*p}
    if(a==='drop'){y=-(1-H.spring(d,1.6,.45))*dy*4}
    if(a==='stamp'){sc=2.4-1.4*H.spring(d,2.4,.55);op=d<0?0:H.eo(d/.12)*(1-q);bl=d<0?0:(1-H.eo(d/.2))*10+q*14}
    if(a==='mask'){const h=el.offsetHeight*1.12;y=(1-H.spring(d,1.25,.82))*h-H.eo((t-e)/.4)*h;op=d<0||t>e+.4?0:1;bl=0}
    else{y-=q*60;sc*=1-q*.05}
    el.style.opacity=op;
    el.style.filter=bl>.05?`blur(${bl}px)`:'none';
    el.style.transform=`translate(${x}px,${y}px) scale(${sc})${r?` rotate(${r}deg)`:''}`;
  }
  document.querySelectorAll('[data-vis]').forEach(v=>{const[a,b]=v.dataset.vis.split(',').map(Number);v.style.display=t>=a&&t<b?'':'none'});
  document.querySelectorAll('[data-wipe]').forEach(i=>i.style.transform=`scaleX(${H.spring(t-+i.dataset.wipe,1.2,.8)})`);
  document.querySelectorAll('[data-draw]').forEach(p=>{p.style.strokeDasharray='1 1';p.style.strokeDashoffset=1-cl(H.eio((t-+p.dataset.draw)/(+p.dataset.dd||.7)))});
  document.querySelectorAll('[data-count]').forEach(c=>{const v=+c.dataset.count*H.eo((t-+c.dataset.cs)/1.1);c.textContent=c.dataset.fmt==='n'?Math.round(v).toLocaleString('en-US'):H.money(v)});
  // barra de progreso por capítulos: <div class="prog" data-ch="0,3.2,12,20,30"></div>
  document.querySelectorAll('.prog[data-ch]').forEach(pg=>{const c=pg.dataset.ch.split(',').map(Number);if(!pg.children.length)for(let i=0;i<c.length-1;i++)pg.insertAdjacentHTML('beforeend','<i><b></b></i>');[...pg.querySelectorAll('b')].forEach((b,i)=>b.style.transform=`scaleX(${cl((t-c[i])/(c[i+1]-c[i]))})`);pg.style.opacity=H.eo((t-.2)/.4)});
  granos.forEach(g=>g.x.putImageData(g.tex[Math.floor(t*24)%6],0,0));
  clips.forEach(i=>{const f=+(i.dataset.fps||45),n=+(i.dataset.n||1e9),k=Math.min(n,1+Math.max(0,Math.floor((t-+(i.dataset.cs||0))*f)));const src=pad(k,i.dataset.clip);if(!i.src.endsWith(src))i.src=src});
  if(window.escena)window.escena(t);
};
})();
