#!/usr/bin/env node
/* Render de reels: HTML → cuadros (Playwright) → MP4 (FFmpeg).
   node render.js escenas.html --dur 30 [--fps 45] [--workers 4] [--audio musica.mp3] [--portada 2.1] [--out video.mp4]
   node render.js escenas.html --cuadros 1.2,4,9      (solo cuadros de prueba t_*.png) */
const fs=require('fs'),path=require('path'),{execFileSync,spawn}=require('child_process');
const args=process.argv.slice(2),html=path.resolve(args[0]||'escenas.html'),opt=k=>{const i=args.indexOf('--'+k);return i>=0?args[i+1]:undefined};
const FPS=+(opt('fps')||45),DUR=+(opt('dur')||30),W=+(opt('workers')||4),OUT=path.resolve(opt('out')||'video.mp4'),dir=path.dirname(html);
const RAIZ=path.resolve(__dirname.includes('.claude')?__dirname.split('/.claude/')[0]:(process.env.RAIZ||'/home/user/BIENEQMTY1'));
const raiz=fs.existsSync(path.join(RAIZ,'public/logo.png'))?RAIZ:'/home/user/BIENEQMTY1';
// prepara copia con {{RAIZ}} resuelto
const tmp=path.join(dir,'.render.html');
fs.writeFileSync(tmp,fs.readFileSync(html,'utf8').replaceAll('{{RAIZ}}','file://'+raiz));
const css=path.join(dir,'base.css');if(fs.existsSync(css))fs.writeFileSync(path.join(dir,'.base.css'),fs.readFileSync(css,'utf8').replaceAll('{{RAIZ}}','file://'+raiz));
fs.writeFileSync(tmp,fs.readFileSync(tmp,'utf8').replace('href="base.css"','href=".base.css"'));

async function worker(from,to,shots){
  const {chromium}=require('playwright');const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:1080,height:1920}});
  await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
  if(shots){for(const t of shots){await p.evaluate(t=>at(t),t);await p.screenshot({path:path.join(dir,`t_${t}.png`)})}}
  else{fs.mkdirSync(path.join(dir,'f'),{recursive:true});for(let i=from;i<to;i++){await p.evaluate(t=>at(t),i/FPS);await p.screenshot({path:path.join(dir,'f',String(i).padStart(5,'0')+'.jpg'),type:'jpeg',quality:93})}}
  await b.close();
}
(async()=>{
  if(process.env.REEL_WORKER){const [a,b]=process.env.REEL_WORKER.split(',').map(Number);await worker(a,b);return}
  if(opt('cuadros')){await worker(0,0,opt('cuadros').split(',').map(Number));console.log('cuadros listos en',dir);return}
  const N=Math.round(FPS*DUR);fs.rmSync(path.join(dir,'f'),{recursive:true,force:true});
  const per=Math.ceil(N/W);console.log(`Renderizando ${N} cuadros a ${FPS} fps con ${W} procesos…`);
  await Promise.all([...Array(W)].map((_,k)=>new Promise((res,rej)=>{const a=k*per,b=Math.min(N,(k+1)*per);if(a>=b)return res();
    const c=spawn(process.execPath,process.argv.slice(1),{env:{...process.env,REEL_WORKER:`${a},${b}`},stdio:'inherit'});c.on('exit',x=>x?rej(new Error('worker '+k)):res())})));
  const ff=['-y','-loglevel','error','-framerate',String(FPS),'-i',path.join(dir,'f/%05d.jpg')];
  const au=opt('audio');if(au)ff.push('-i',path.resolve(au));
  ff.push('-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','slow','-profile:v','high','-r',String(FPS));
  if(au)ff.push('-c:a','aac','-b:a','192k','-shortest');
  ff.push('-movflags','+faststart',OUT);execFileSync('ffmpeg',ff,{stdio:'inherit'});
  const pt=+(opt('portada')||Math.min(2,DUR/2));
  execFileSync('ffmpeg',['-y','-loglevel','error','-ss',String(pt),'-i',OUT,'-frames:v','1',path.join(path.dirname(OUT),'portada.png')]);
  console.log('Listo:',OUT,'y portada.png');
})().catch(e=>{console.error(e);process.exit(1)});
