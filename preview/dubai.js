'use strict';
(()=>{
const stage=one('#stage'),outro=one('.outro'),inspect=one('#inspect'),probe=one('#probe');
const dust=one('#dust'),ctx=dust.getContext('2d'),sparks=one('#sparks'),fx=sparks.getContext('2d');
const points=one('#points'),pen=points.getContext('2d'),progress=one('#journey'),nav=all('#links a');
const phone=matchMedia('(max-width:740px),(max-aspect-ratio:4/5)');
const clamp=n=>Math.min(1,Math.max(n,0));
const mix=(a,b,f)=>a+(b-a)*f;
function smooth(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
let still=reduced.matches||!!navigator.connection?.saveData;
let w,h,mobile,origin,topY,skyH,raf=0,dirty=true,last=0,clock=0,seed=42;
let width,height,geom=[],particles=[],scatter=[],readyAt=-1,oldFocus=-1;
let inTop=false,inEnd=false,inGold=false,panX=0,tx=0;
let cities=[],lastLaunch=-10;
const films=all('[data-film]'),seen=new Map(),active=new Set();
function invalidate(){dirty=true;if(!raf&&!document.hidden)raf=requestAnimationFrame(paint)}
// A frame from the actual clip fills each space before the film is ready.
function syncFilms(){
 const visible=films.filter(v=>seen.get(v)>0).sort((a,b)=>seen.get(b)-seen.get(a));
 const next=still||document.hidden?[]:visible.slice(0,2);
 for(const v of active)if(!next.includes(v)){v.pause();active.delete(v)}
 for(const v of next){
   if(active.has(v))continue;
   active.add(v);v.muted=true;v.defaultMuted=true;v.controls=false;
   v.play().catch(()=>active.delete(v));
 }
}
function load(v){
  if(v.hasAttribute('src')||still)return;
  v.preload='auto';v.src=v.dataset.film+'.mp4';
}
const nearby=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting)load(target);
},{rootMargin:'300px 0px'});
const visible=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting,intersectionRatio} of entries){
   if(target===stage)inTop=isIntersecting;
   else if(target===outro){inEnd=isIntersecting;if(!inEnd)cities=[]}
   else if(target===inspect){
     if(intersectionRatio>=.5&&!inGold){readyAt=clock;oldFocus=-1;inGold=true}
     if(!isIntersecting)inGold=false;
   }else{
     seen.set(target,isIntersecting?intersectionRatio:0);
     if(isIntersecting)load(target);
   }
 }
 syncFilms();invalidate()
},{threshold:[0,.01,.25,.5,.75,1]});
for(const v of films){nearby.observe(v);visible.observe(v)}
for(const el of [stage,inspect,outro])visible.observe(el);
document.documentElement.classList.toggle('still',still);
reduced.addEventListener('change',e=>{
 still=e.matches||!!navigator.connection?.saveData;
 document.documentElement.classList.toggle('still',still);
 for(const v of films)if(seen.get(v)>0)load(v);
 cities=[];syncFilms();oldFocus=-1;invalidate()
});
document.addEventListener('visibilitychange',()=>{
 syncFilms();
 if(document.hidden){cancelAnimationFrame(raf);raf=0}
 else invalidate()
});
addEventListener('pointerdown',syncFilms,{passive:true});
function buffer(canvas,width,height){
 const ratio=Math.min(devicePixelRatio,mobile?1.6:1.32);
 canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
 canvas.getContext('2d').setTransform(ratio,0,0,ratio,0,0)
}
function city(el,canvas){
 const W=el.clientWidth,H=el.clientHeight;
 buffer(canvas,W,H);
 const sh=mobile?Math.max(.627*H,.51*W):Math.max(.98*H,.5*W);
 const sy=mobile?H*.043:Math.min(H*.064,H*.175-sh*.12),x=W*(mobile?.54:.737);
 const vh=sh*1.02,vw=vh*.5625;
 const metrics={sw:sh*2,sh,sy,sx:x-sh*1.48,vh,vw,vx:x-.41*vw,vy:sy-.027*sh};
 for(const [prop,val] of Object.entries(metrics))el.style.setProperty('--'+prop,val+'px');
 return {W,H,x,sh,sy}
}
const bars=replays[0].b.slice(16), high=Math.max(...bars.map(c=>c[1])),low=Math.min(...bars.map(c=>c[2]));
function quoteCandle(){
 if(inGold){readyAt=clock-2;oldFocus=-1}
 const i=Number(probe.value),[o,hi,lo,c]=bars[i],time=new Date(replays[0].t+(16+i)*300000).toISOString().slice(11,16);
 one('#ohlc').innerHTML='<strong>'+time+' UTC · XAU/USD</strong><br>O '+o.toFixed(2)+' &nbsp;H '+hi.toFixed(2)+' &nbsp;L '+lo.toFixed(2)+' &nbsp;C '+c.toFixed(2);
 probe.setAttribute('aria-valuetext',time+' UTC, open '+o+', high '+hi+', low '+lo+', close '+c);
 invalidate();
}
probe.oninput=quoteCandle;
probe.onpointermove=e=>{if(e.pointerType==='mouse'){let box=probe.getBoundingClientRect();probe.value=Math.floor(15*(e.clientX-box.left)/box.width);quoteCandle()}};
function random(){seed=seed*16807%2147483647;return seed/2147483647}

let sky;
function size(){
 mobile=phone.matches;w=stage.clientWidth;h=stage.clientHeight;
 const first=city(stage,dust);
 skyH=first.sh;origin=first.x;topY=first.sy;
 sky=city(outro,sparks);
 width=inspect.clientWidth;height=inspect.clientHeight;
 buffer(points,width,height);
 const span=width/15;
 const Y=v=>height*(.94-.88*(v-low)/(high-low));
 geom=bars.map(([o,hi,lo,c],i)=>({x:span*(i+.5),y:Y(Math.max(o,c)),hi:Y(hi),lo:Y(lo),height:Math.max(3,Math.abs(Y(c)-Y(o))),width:span*.56,color:c>o?'#60e6ff':'#ff85ab'}));
 seed=42;oldFocus=-1;
 particles=Array.from({length:mobile?1030:1590},(_,i)=>{
   const f=i%3,v=[0,0,0],edge=random()<.46;
   v[f]=i%2?1:-1;v[(f+1)%3]=edge?(random()>.5?1:-1):random()*2-1;v[(f+2)%3]=random()*2-1;
   const j=i%15,b=geom[j],wick=random()<.27;
   return {v,edge,j,x:b.x+(random()-.5)*(wick?1:b.width),y:wick?mix(b.hi,b.lo,random()):b.y+random()*b.height,
     r:random(),a:random()*6.28,sz:random()>.88?2:1.15};
 });
 scatter=Array.from({length:mobile?55:120},()=>[random(),random(),random()]);
 invalidate()
}
function drawTower(t){

 ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
 for(const [x,y,r] of scatter){
     ctx.fillStyle='#83dbff';ctx.globalAlpha=.18+.25*r;ctx.fillRect(x*w,(y*h-t*(3+4*r)+h*1000)%h,1+r,1+r);
 }
 // Light winds around the spire. Skip the part of each turn behind the building.
 const baseX=origin+panX*8,baseY=topY+skyH*.129;
 const radius=skyH*(mobile?.186:.16),span=skyH*(mobile&&h<760?.505:.59);
 for(let k=0;k<4;k++){
     ctx.lineWidth=k===0?1.55:.66;
     ctx.globalAlpha=k===0?.84:.52;
     ctx.shadowBlur=k===0?12:4;ctx.shadowColor='#25cbff';
     ctx.strokeStyle=['#95e9ff','#8dbdff','#47ccff','#ffd3b4'][k];
     ctx.beginPath();
     let move=true;
     for(let i=0;i<=255;i++){
       const u=i/255,angle=u*15+t*.38+.115*k;
       const dx=Math.cos(angle)*radius*(.1+u)*(1+.024*k);
       if(Math.sin(angle)<0&&Math.abs(dx)<skyH*(.012+.026*u)){move=true;continue}
       const x=baseX+dx,y=baseY+span*u+Math.sin(angle)*radius*.19*u;
       if(move)ctx.moveTo(x,y);else ctx.lineTo(x,y);move=false
     }
     ctx.stroke();
   }
 ctx.shadowBlur=0;
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 if(!still&&inTop)renderFireworks(ctx,stage)
}
// A cube of ice crystals becomes 15 historical candles on entering the gold lesson.
function drawChartCloud(t,elapsed){
 const ctx=pen,w=width,h=height,px=w*.5,py=h*.5;
 const unfold=smooth(.42,1.62,elapsed),solid=smooth(1.26,1.84,elapsed);
 const spin=t*.52+elapsed*.78,ca=Math.cos(spin),sa=Math.sin(spin),scale=Math.min(w*.22,h*.27);
 const tilt=-.48,cb=Math.cos(tilt),sb=Math.sin(tilt);
 ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation="lighter";
 if(unfold<.95){
   // Project the edges and the inner glass faces using the same camera as the particles.
   const shape=[];
   for(let i=0;i<8;i++){
     const x=i&1?1:-1,y=i&2?1:-1,z=i&4?1:-1;
     const side=-sa*x+ca*z,k=scale*3.9/(4.3+sb*y+cb*side);
     shape.push([k*(ca*x+sa*z),k*(cb*y-sb*side)])
   }
   ctx.save();ctx.translate(px,py);
   const opacity=1-smooth(.03,.53,unfold);
   ctx.globalAlpha=opacity;
   const aura=ctx.createRadialGradient(0,0,0,0,0,scale*2);
   aura.addColorStop(0,'#18aaff63');aura.addColorStop(.45,'#1665ff39');aura.addColorStop(1,'#002aff00');
   ctx.fillStyle=aura;ctx.fillRect(-scale*2,-scale*2,scale*4,scale*4);
   for(const ratio of [1,.80,.4]){
     ctx.save();ctx.scale(ratio,ratio);
     ctx.lineWidth=ratio===1?1.2:1;ctx.strokeStyle=ratio===1?'#78dbffce':'#38acff7a';
     ctx.shadowColor='#00cdff';ctx.shadowBlur=13;
     for(let i=0;i<8;i++)for(const bit of [1,2,4])if(!(i&bit)){
       ctx.beginPath();ctx.moveTo(...shape[i]);ctx.lineTo(...shape[i|bit]);ctx.stroke();
     }
     ctx.restore()
   }
   ctx.restore()
 }
 if(solid<1){

 for(const pt of particles){
  const {v,r,a,j}=pt;
  const x1=ca*v[0]+sa*v[2],z=ca*v[2]-sa*v[0],y1=cb*v[1]-sb*z,z2=sb*v[1]+cb*z;
  const unit=scale*3.9/(4.3+z2);
  const n=smooth(0,.73,unfold-.25*j/15),spray=Math.sin(n*Math.PI)*r*.6;
  const x=mix(px+x1*unit,pt.x,n)+Math.cos(a)*scale*spray;
  const y=mix(py+y1*unit,pt.y,n)+Math.sin(a)*scale*spray;
   ctx.fillStyle=n>.55?geom[j].color:pt.edge?'#cdf4ff':r>.52?'#5edaff':'#9aafff';
   ctx.globalAlpha=Math.min(1,(1-solid)*(.37+.26*Math.sin(t*1.6+a)+.19*r)*(pt.edge?1:.64)*1.56);
   ctx.fillRect(x,y,pt.sz,pt.sz);
 }
 }
 ctx.globalCompositeOperation='source-over';
 if(solid>0){
   const focus=geom[+probe.value];
   ctx.globalAlpha=solid;ctx.fillStyle='#96e2ff14';ctx.fillRect(focus.x-focus.width*.82,0,focus.width*1.64,h);
   for(const b of geom){
     ctx.fillStyle=b.color;ctx.shadowColor=b.color;ctx.shadowBlur=b===focus?19:6;
     ctx.fillRect(b.x-.9,b.hi,1.8,b.lo-b.hi);
     ctx.beginPath();ctx.roundRect(b.x-b.width/2,b.y,b.width,b.height,2);ctx.fill();
   }
   ctx.shadowBlur=0
 }
 ctx.globalAlpha=1;

 oldFocus=Number(probe.value);
}
addEventListener('pointermove',e=>{if(!still&&inTop)tx=e.clientX/w-.5},{passive:true});
// A real intraday range. The last candles briefly trade above the ceiling.
const levels=replays[2].b,levelsSvg=one('#history'),levelButtons=all('.level-foot button');
const levelCopy=[
 ['Find the <i>floor.</i>','Several dips stalled near $2,917. Buyers stepped in around the same price. That area acted as support.'],
 ['Test the <i>ceiling.</i>','Look near $2,921. Sellers pushed price back several times. That area acted as resistance.'],
 ['Watch it <i>break.</i>','The last candles pushed above $2,922, then slipped back. A level is an area to watch. It can break in either direction.']
];
let levelMode=-1;
levelsSvg.setAttribute('viewBox','0 0 930 300');
const Y=v=>300-(v-2915.5)/8*300;
levelsSvg.innerHTML=levels.map(([o,hi,lo,c],i)=>{
 const x=i*30+15;
 return '<g fill="'+(c>o?'#73e4ff':'#ff8aa9')+'"><rect x="'+(x-1)+'" y="'+Y(hi)+'" width="2" height="'+(Y(lo)-Y(hi))+'"/><rect x="'+(x-9)+'" y="'+Y(Math.max(o,c))+'" width="18" height="'+Math.max(2,Math.abs(Y(c)-Y(o)))+'" rx="1.5"/></g>'
}).join('');
for(const [sel,v,name] of [['#lower',2917,'Support'],['#upper',2921,'Resistance']]){
 const l=one(sel);l.style.top=Y(v+.25)/3+'%';l.style.height='6.25%';l.innerHTML='<span>'+name+' · $'+v.toLocaleString('en-US')+'</span>'
}
levelButtons.forEach((b,i)=>b.onclick=()=>renderLevels(i));
function renderLevels(part){
 if(part!==levelMode){
   levelMode=part;
   levelButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===part)));
   one('#level-title').innerHTML=levelCopy[part][0];one('#lesson').textContent=levelCopy[part][1];
   one('#upper').style.opacity=part===0?0:1;one('#lower').style.opacity=part===1?0:1;
 }
 levelsSvg.style.clipPath='inset(0 '+[49,14,0][part]+'% 0 0)';
}
renderLevels(0);
// Short launches with a ballistic coast, air drag and fading ember trails.
const colors=['#ffe2a0','#98ebff','#ffb398','#d7c7ff','#fff2d2'];
function launch(owner,x,y,delay=0,instant=false){
 if(cities.length>=13)cities.shift();
 const base=owner===stage?{H:h,W:w,sh:skyH,sy:topY,x:origin}:sky;
 const span=Math.min(base.sh,base.W*1.36);
 const radius=span*(.116+random()*.09),count=mobile?64:96;
 const hue=colors[Math.floor(random()*colors.length)];
 const startX=base.x+(random()-.5)*span*.21;
 const startY=Math.max(y+span*.19,base.sy+base.sh*.72);
 const flight=.54+random()*.25;
 const stars=Array.from({length:count},(_,i)=>{
   const a=i*2.39996,z=2*i/count-1,len=Math.sqrt(1-z*z)*radius*(.78+random()*.32);
   return {dx:Math.cos(a)*len,dy:Math.sin(a)*len,life:.9+random()*.96,phase:random()*6.28,weight:.75+random()*1.3};
 });
 cities.push({owner,x,y,startX,startY,radius,hue,stars,flight,born:clock+delay-(instant?flight+.34:0)});
 invalidate()
}
function light(ctx,x,y,r,color,alpha){
 if(r<=0)return;
 const g=ctx.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,color);g.addColorStop(1,color+'00');
 ctx.globalAlpha=alpha;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
}
function renderFireworks(c,owner){
 c.save();c.globalCompositeOperation='lighter';
 for(const b of cities){
   if(b.owner!==owner||clock<b.born)continue;
   const {x,y,radius,hue,stars}=b;
   const t=clock-b.born-b.flight;
   if(t<0){
     const p=1+t/b.flight;
     for(let k=0;k<12;k++){
       const j=Math.max(0,p-k*.012);
       c.fillStyle=hue;c.globalAlpha=(1-k/12)**2;
       c.fillRect(mix(b.startX,x,j)+Math.sin(j*12)*1.2,mix(b.startY,y,1-(1-j)**1.8),2,4)
     }
     light(c,mix(b.startX,x,p),mix(b.startY,y,1-(1-p)**1.8),8,hue,.8);continue
   }
   if(t>1.9)continue;
   light(c,x,y,radius*1.5,hue,.19*Math.exp(-t*2));
   light(c,x,y,radius*.36,'#fff0cd',.85*Math.exp(-t*10));
   const reach=1-Math.exp(-2.95*t);
   c.lineCap='round';
   for(const star of stars){
     if(t>=star.life)continue;
     const {dx,dy,phase,weight}=star;
     const headX=x+dx*reach+radius*.025*t,headY=y+dy*reach+radius*.31*t*t;
     const tail=Math.max(0,t-.097),d=1-Math.exp(-2.95*tail);
     const fade=(1-t/star.life)**1.4;
     c.globalAlpha=fade*.65;c.strokeStyle=hue;c.lineWidth=weight*.78;
     c.beginPath();c.moveTo(x+dx*d+radius*.025*tail,y+dy*d+radius*.31*tail*tail);c.lineTo(headX,headY);c.stroke();
     c.fillStyle='#fff7da';c.globalAlpha=fade*(.72+.28*Math.sin(phase+t*25));c.fillRect(headX,headY,weight,weight)
   }
 }
 c.restore();
}
function fireAt(el,e){
 if(e.target.closest('a,button')||still)return;
 const r=el.getBoundingClientRect();launch(el,e.clientX-r.left,e.clientY-r.top,0,true)
}
for(const el of [stage,outro])el.addEventListener('click',e=>fireAt(el,e));
one('#celebrate').onclick=()=>{
 const span=Math.min(sky.W,sky.sh),n=still?4:8;
 lastLaunch=clock+2;
 for(let i=0;i<n;i++){
   const x=Math.max(35,Math.min(sky.W-35,sky.x+span*(random()-.5)*.78));
   const y=sky.sy+sky.sh*(.13+random()*.36);
   launch(outro,x,y,still?0:i*.28,still)
 }
 if(still){fx.clearRect(0,0,sky.W,sky.H);renderFireworks(fx,outro);cities=[]}
};
function ending(){
 fx.clearRect(0,0,sky.W,sky.H);
 if(clock-lastLaunch>1.4){
   launch(outro,sky.x+(.5-random())*sky.sh*.38,sky.sy+sky.sh*(.14+random()*.26));lastLaunch=clock
 }
 renderFireworks(fx,outro)
}
const panels=all('.panorama');
const entering=new IntersectionObserver(entries=>{
 for(const e of entries)e.target.classList.toggle('near',e.isIntersecting)
},{rootMargin:'12% 0px'});
for(const p of panels)entering.observe(p);
function layout(){
 const y=scrollY,viewport=innerHeight,travel=Math.max(1,document.documentElement.scrollHeight-viewport);
 const current=sections.filter(s=>s.getBoundingClientRect().top<viewport*.39).at(-1);
 const moves=panels.filter(el=>el.classList.contains('near')).map(el=>{
   const rect=el.getBoundingClientRect();
   return [el,clamp((viewport-rect.top)/(viewport+rect.height))]
 });
 header.classList.toggle('solid',y>45);
 document.body.classList.toggle('past',y>h*.72);
 for(const a of nav)a.classList.toggle('active',a.hash==='#'+current?.id);
 progress.style.transform='scaleX('+clamp(y/travel)+')';
 for(const [panel,p] of moves){
   panel.style.setProperty('--flow',still?'0px':(p-.5)*36+'px');
   panel.style.setProperty('--lift',still?'0px':(1-smooth(.15,.58,p))*38+'px')
 }
}
function paint(now){
 raf=0;if(document.hidden)return;
 if(!dirty&&now-last<15.5){raf=requestAnimationFrame(paint);return}
 const dt=Math.min(.08,(now-last)/1000);last=now;
 if(!still)clock+=dt;
 if(dirty){layout();dirty=false}
 cities=cities.filter(b=>clock-b.born<b.flight+2);
 if(inTop){panX+=(tx-panX)*.1;drawTower(clock)}
 const elapsed=still?2:clock-readyAt;
 if(inGold&&(elapsed<1.95||oldFocus!==+probe.value))drawChartCloud(clock,elapsed);
 if(inEnd&&!still)ending();
 if(!raf&&!still&&(inTop||inEnd||(inGold&&elapsed<1.95)))raf=requestAnimationFrame(paint)
}
const memory=one('#memory');
memory.onclick=()=>{
  const hidden=deck.classList.toggle('recall');
  memory.setAttribute('aria-pressed',String(hidden));
  memory.textContent=hidden?'Show names':'Hide names';
  for(const card of cards){
    card.classList.remove('solved');card.querySelector('.flip').hidden=!hidden;card.querySelector('.flip').textContent='Reveal pattern';
    card.querySelector('.art+div').setAttribute('aria-hidden',String(hidden));
  }
};
for(const card of cards){
 const flip=document.createElement('button');flip.className='flip';flip.textContent='Reveal pattern';flip.hidden=true;
 flip.onclick=()=>{
    const solved=card.classList.toggle('solved');flip.textContent=solved?'Hide pattern':'Reveal pattern';
    card.querySelector('.art+div').setAttribute('aria-hidden',String(!solved));
 };
 card.append(flip);
 card.addEventListener('pointermove',e=>{
   if(still||e.pointerType!=='mouse')return;
   const box=card.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
   card.style.setProperty('--mx',x+'px');card.style.setProperty('--my',y+'px');
   card.style.transform='rotateY('+((x/box.width-.5)*14)+'deg) rotateX('+((.5-y/box.height)*9)+'deg) translateY(-5px)';
 });
 card.addEventListener('pointerleave',()=>{card.style.transform='';card.style.removeProperty('--mx');card.style.removeProperty('--my')})
}

addEventListener('scroll',invalidate,{passive:true});
new ResizeObserver(size).observe(stage);
new ResizeObserver(size).observe(inspect);
new ResizeObserver(size).observe(outro);
size();quoteCandle();invalidate();
})();
