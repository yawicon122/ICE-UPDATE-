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
   const source=v.src;
   v.play().catch(()=>{if(v.src===source&&v.paused)active.delete(v)});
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
   if(target===stage){inTop=isIntersecting;if(!inTop)leave(stage)}
   else if(target===outro){inEnd=isIntersecting;if(!inEnd)leave(outro)}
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
 cities=[];stopShow();syncFilms();oldFocus=-1;invalidate()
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
 const sh=mobile?Math.max(.627*H,.90*W):Math.max(.98*H,.53*W);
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
 if(show)show.sign=buildSign(show.owner);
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
// Horizontal gestures move the view. Vertical gestures belong to the browser.
const layers=all('#stage .skyline img,#stage .skyline video');
const dial=one('#look'),hint=one('#hint');
let pointer=null,dropClick=false,view=0,desired=0,descent=0,pose='';
const limit=v=>Math.max(-1,Math.min(1,v));
function aim(v){
 if(v&&show?.owner===stage)leave(stage);
 desired=limit(v);
 const home=Math.abs(desired)<.035;
 const label=home?(matchMedia('(pointer:coarse)').matches?'Swipe skyline':'Drag skyline'):'Center Burj Khalifa';
 if(hint.textContent!==label)hint.textContent=label;
 invalidate()
}
stage.addEventListener('pointerdown',e=>{
 dropClick=false;
 if(!e.isPrimary||e.button!==0||e.target.closest('a,button:not(#look)'))return;
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY,start:view,moved:false};
});
stage.addEventListener('pointermove',e=>{
 if(pointer?.id!==e.pointerId)return;
 const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
 if(!pointer.moved){
   if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;
   if(Math.abs(dy)>Math.abs(dx)){pointer=null;return}
   pointer.moved=dropClick=true;
   stage.setPointerCapture(e.pointerId);stage.classList.add('panning');
 }
 aim(pointer.start+dx/Math.min(480,w*.71))
});
function release(e){
 if(pointer?.id!==e.pointerId)return;
 if(pointer.moved&&Math.abs(desired)<.06)aim(0);
 stage.classList.remove('panning');pointer=null
}
for(const name of ['pointercancel','lostpointercapture','pointerup','pointerleave'])stage.addEventListener(name,release);
dial.onclick=e=>{if(!dropClick||!e.detail)aim(Math.abs(desired)<.035?.83:0)};
dial.onkeydown=e=>{
 const k=e.key;
 if(['ArrowLeft','ArrowRight','Home','Escape'].includes(k)){
   e.preventDefault();aim(k==='ArrowLeft'?desired+.3:k==='ArrowRight'?desired-.3:0)
 }
};
function camera(dt){
 view=still||Math.abs(view-desired)<.0005?desired:mix(view,desired,1-Math.exp(-dt*(pointer?24:6)));
 const shift=Math.abs(view);
 const t=show?.owner===stage?(still?3:clock-show.start):0;
 const lift=smooth(0,1.1,t)*(1-smooth(5.5,7,t));
 const zoom=1+shift*.26+descent*.16;
 // Stay inside the actual panorama at either edge, even on a wide monitor.
 const reach=view<0?Math.max(0,Math.min(w*.40,origin+skyH*.518*zoom-w)):Math.min(w*.92,skyH*1.475*zoom-origin);
 const dx=reach*view;
 const dy=lift*skyH*.27+descent*skyH*.19-(zoom-1)*skyH*.27;
 const x=origin+dx,y=topY+dy,H=skyH*zoom;
 const key=[x,y,H].map(a=>a.toFixed(2)).join();
 if(pose!==key){
   pose=key;
   for(const [i,layer] of layers.entries()){
     const offset=i?.41*skyH*1.02*.5625:skyH*1.48;
     layer.style.transform='translate3d('+(dx-offset*(zoom-1))+'px,'+(dy-(i?.027*skyH*(zoom-1):0))+'px,0) scale('+zoom+')'
   }
   dial.style.setProperty('--needle',(-view*22)+'px')
 }
 return {x,y,H}
}

function drawTower(t,dt){
 const frame=camera(dt),skyH=frame.H,origin=frame.x,topY=frame.y;

 ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
 for(const [x,y,r] of scatter){
     ctx.fillStyle='#83dbff';ctx.globalAlpha=.18+.25*r;ctx.fillRect((x*w+view*r*64+w)%w,(y*h-t*(3+4*r)+h*1000)%h,1+r,1+r);
 }
 // Light winds around the spire. Skip the part of each turn behind the building.
 const baseX=origin+panX*8,baseY=topY+skyH*.129;
 const radius=skyH*(mobile?.186:.16),span=skyH*(mobile&&h<760?.505:.59);
 const lit=show?.owner===stage;
 const spin=lit?smooth(0,7,t-show.start)*Math.PI*2:0;
 for(let k=0;k<4;k++){
     ctx.lineWidth=k===0?1.55:.66;
     ctx.globalAlpha=k===0?.84:.52;
     ctx.shadowBlur=k===0?12:4;ctx.shadowColor=lit?palette[k]:'#25cbff';
     ctx.strokeStyle=lit?palette[[0,2,3,4][k]]:['#95e9ff','#8dbdff','#47ccff','#ffd3b4'][k];
     ctx.beginPath();
     let move=true;
     for(let i=0;i<=255;i++){
       const u=i/255,angle=u*15+t*.38+.115*k+spin;
       const dx=Math.cos(angle)*radius*(.1+u)*(1+.024*k);
       if(Math.sin(angle)<0&&Math.abs(dx)<skyH*(.012+.026*u)){move=true;continue}
       const x=baseX+dx,y=baseY+span*u+Math.sin(angle)*radius*.19*u;
       if(move)ctx.moveTo(x,y);else ctx.lineTo(x,y);move=false
     }
     ctx.stroke();
   }
 ctx.shadowBlur=0;
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 drawShow(ctx,stage);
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
function launch(owner,x,y,delay=0,instant=false,color){
 if(cities.length>=13)cities.shift();
 const base=owner===stage?{H:h,W:w,sh:skyH,sy:topY,x:origin}:sky;
 const span=Math.min(base.sh,base.W*1.36);
 const radius=span*(.116+random()*.09),count=mobile?78:112;
 const hue=color||colors[Math.floor(random()*colors.length)];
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
   light(c,x,y,radius*1.5,hue,.32*Math.exp(-t*2));
   light(c,x,y,radius*.36,'#fff0cd',.85*Math.exp(-t*10));
   const reach=1-Math.exp(-2.95*t);
   c.lineCap='round';
   for(const star of stars){
     if(t>=star.life)continue;
     const {dx,dy,phase,weight}=star;
     const headX=x+dx*reach+radius*.025*t,headY=y+dy*reach+radius*.31*t*t;
     const tail=Math.max(0,t-.132),d=1-Math.exp(-2.95*tail);
     const fade=(1-t/star.life)**1.4;
     c.globalAlpha=fade*.97;c.strokeStyle=hue;c.lineWidth=weight*1.04;
     c.beginPath();c.moveTo(x+dx*d+radius*.025*tail,y+dy*d+radius*.31*tail*tail);c.lineTo(headX,headY);c.stroke();
     c.fillStyle='#fff7da';c.globalAlpha=fade*(.72+.28*Math.sin(phase+t*25));c.fillRect(headX,headY,weight,weight);
     if(phase<2.6){
       // Gold embers persist on the curved path after the bright tip passes.
       for(let i=1;i<=6;i++){
         const age=t-i*.043;
         if(age<0)break;
         const q=1-Math.exp(-2.95*age);
         c.globalAlpha=fade*(7-i)*.115;
         c.fillRect(x+dx*q+radius*.025*age,y+dy*q+radius*.31*age*age,1.28,1.28)
       }
     }
   }
 }
 c.restore();
}
// Sample the actual glyphs once. Each illuminated point has a launch path,
// a place in the constellation and its own drift as the finale dissolves.
let show=null;
const cube=one('.brand img');
const palette=['#56edff','#659fff','#ba79ff','#ff77cb','#ffb44c','#fff2a0'];
function buildSign(owner){
 const {W,H,x}=owner===stage?{W:w,H:h,x:origin}:sky;
 const cx=mobile?W*.5:x;
 const ceiling=mobile?78:91;
 const available=mobile?(owner===stage?dial:one('.outro .bound')).getBoundingClientRect().top-owner.getBoundingClientRect().top:Math.min(H*.51,480);
 const space=Math.max(82,available-ceiling);
 const span=Math.min(W*(mobile?.842:.412),space*2.05,670);
 const cy=ceiling+space*(mobile?.59:.63);
 const side=Math.min(span*.25,space*.38,142);
 const iconY=cy-.095*span-side*.5;
 const mask=document.createElement('canvas'),m=mask.getContext('2d',{willReadFrequently:true});
 mask.width=680;mask.height=99;
 m.font='900 100px Geist,Arial,sans-serif';m.textAlign='center';
 m.letterSpacing='4px';m.fillText('ICE UPDATE',340,85,662);
 const data=m.getImageData(0,0,680,99).data;
 const stars=[];
 for(let j=0;j<99;j+=4)for(let i=0;i<680;i+=4){
   if(data[(680*j+i)*4+3]<120)continue;
   const u=(i-340)/680,v=(j-49)/680;
   stars.push({u,v,glint:random(),phase:random()*6.28,color:palette[Math.min(5,Math.floor(i/114))]})
 }
 return {cx,cy,side,span,iconY,stars}
}
function stopShow(){
 if(!show)return;
 show.owner.classList.remove('lit');show=null;invalidate()
}
function leave(owner){
 if(show?.owner===owner)stopShow();
 cities=cities.filter(b=>b.owner!==owner)
}
function celebrate(owner){
 leave(owner);stopShow();
 if(owner===stage)aim(0);
 const sign=buildSign(owner);
 show={owner,start:clock,sign};owner.classList.add('lit');
 const {span,cx,cy}=sign;
 // Fan out on both sides of the tower, followed by the crown and a second wave.
 const pattern=[[-.33,-.06,0,0],[.33,-.06,0,3],[0,-.19,.24,1],
 [-.49,.21,.64,2],[.49,.21,.67,4],[-.35,-.20,1.45,3],[.35,-.20,1.55,0],
 [-.24,.29,2.5,4],[.24,.29,2.56,2],[-.38,-.19,3.33,0],[.38,-.19,3.38,3],
 [0,.24,4.55,4]];
 for(const [u,v,delay,index] of pattern){
   if(still&&delay>1)break;
   launch(owner,cx+u*span,cy+v*span,still?0:delay,still,palette[index]);
 }
 lastLaunch=clock+5;
 invalidate()
}
one('#ignite').onclick=()=>celebrate(stage);
one('#celebrate').onclick=()=>celebrate(outro);
function drawShow(c,owner){
 if(show?.owner!==owner){renderFireworks(c,owner);return}
 const t=still?3:clock-show.start;
 if(t>7){stopShow();return}
 const {cx,cy,span,side,iconY,stars}=show.sign;
 const level=smooth(.05,.84,t)*(1-smooth(5.3,6.94,t));
 c.save();
 // A midnight wash makes room above the tower, without shading the city.
 c.translate(cx,cy);
 c.save();c.scale(1,.64);
 light(c,0,-span*.12,span*.89,'#010722',.97*level);
 light(c,0,-span*.1,span*.58,'#020529',level);
 c.restore();
 c.globalCompositeOperation='lighter';
 const px=span/680;
 // Slowly sweeping shafts, with their source just below the top of the tower.
 if(owner===stage){
   const from=span*(mobile?.64:.82);
   const beam=c.createLinearGradient(0,from,0,-span*.39);
   beam.addColorStop(0,'#9adeff00');beam.addColorStop(.24,'#45beff');beam.addColorStop(1,'#7985ff00');
   c.fillStyle=beam;c.globalAlpha=level*.14;
   for(const direction of [-1,1]){
     for(const arc of [.35,.6]){
       const d=direction*span*(arc+.19*Math.sin(t*1.55+arc*8));
       c.beginPath();c.moveTo(0,from);c.lineTo(d-14,-span*.45);c.lineTo(d+14,-span*.45);c.fill()
     }
   }
 }
 for(let i=0;i<6;i++)light(c,(i-2.5)*span/6,0,.19*span,palette[i],.16*level);
 c.restore();
 renderFireworks(c,owner);
 if(t<.52)return;
 c.save();c.translate(cx,cy);c.globalCompositeOperation='lighter';
 const appear=smooth(.69,1.68,t),hold=appear*(1-smooth(5.1,5.98,t));
 const lift=iconY-cy+(1-appear)*side*.61+Math.sin(t*2)*2;
 light(c,0,lift,side*1.1,'#19acff',.53*hold);
 const size=side*(.32+.68*appear);
 c.globalCompositeOperation='source-over';c.globalAlpha=hold;
 if(cube.complete&&cube.naturalWidth)c.drawImage(cube,-size/2,lift-size/2,size,size);
 c.globalCompositeOperation='lighter';
 for(const {u,v,glint,phase,color} of stars){
   const progress=smooth(.58,.58+.8+glint*.5,t);
   const end=smooth(5.05+glint*.7,6.72,t);
   const scatter=Math.sin(progress*Math.PI)*(.09+glint*.19)+end*.28;
   const x=span*(mix(Math.round(u*3)/3,u,progress)+Math.cos(phase)*scatter);
   const y=span*(mix(-.10,v,progress)+Math.sin(phase)*scatter+end*end*.36);
   const twinkle=.5+.5*Math.sin(t*6+phase);
   const r=px*(1.45+twinkle*.47);
   c.globalAlpha=(1-end)*(.45+twinkle*.5)*smooth(.55,.99,t);
   c.fillStyle=color;c.fillRect(x-r,y-r,2*r,2*r);
   c.fillStyle='#fffaf0';c.fillRect(x-r*.6,y-r*.6,1.2*r,1.2*r);
   if(glint>.984&&twinkle>.8){
     c.fillRect(x-4*r,y-.45,8*r,.9);c.fillRect(x-.45,y-4*r,.9,8*r)
   }
 }
 c.restore()
}
function fireAt(el,e){
 if(e.target.closest('a,button')||still||(el===stage&&dropClick))return;
 const r=el.getBoundingClientRect();launch(el,e.clientX-r.left,e.clientY-r.top,0,true)
}
for(const el of [stage,outro])el.addEventListener('click',e=>fireAt(el,e));
function ending(){
 fx.clearRect(0,0,sky.W,sky.H);
 if(!still&&clock-lastLaunch>1.4){
   launch(outro,sky.x+(.5-random())*sky.sh*.38,sky.sy+sky.sh*(.14+random()*.26));lastLaunch=clock
 }
 drawShow(fx,outro)
}
const panels=all('.panorama');
// Change only the requested background. The outgoing frame covers the new
// poster while it decodes. Reuse the same player and the two-film budget.
const drives=[
 ['lamboA','Day','<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>'],
 ['lamboB','Sunset','<path d="M2 16h20M5 20h14M7 16a5 5 0 0 1 10 0M12 4v3M3 9l2 2m16-2-2 2"/>'],
 ['lamboC','Night','<path d="M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z"/><path d="M18 4v5m-2.5-2.5h5"/>']
];
function drive(scene,film){
 const chooser=document.createElement('div');
 chooser.className='time';chooser.setAttribute('role','group');chooser.setAttribute('aria-label','Lamborghini scene');
 scene.append(chooser);
 let current=drives.findIndex(([id])=>id===film.dataset.film);
 const buttons=drives.map(([,name,path],i)=>{
   const button=document.createElement('button');
   button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg>'+name;
   button.onclick=()=>select(i);
   chooser.append(button);return button
 });
 function mark(){
   chooser.style.setProperty('--selected',current);
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(current===j)))
 }
 function select(i){
   if(current===i)return;
   current=i;mark();
   const cover=document.createElement('canvas');
   cover.width=film.videoWidth;cover.height=film.videoHeight;
   if(!still&&film.readyState>=2&&cover.width){
     cover.getContext('2d').drawImage(film,0,0);cover.className='outgoing';
     film.parentElement.querySelector('.outgoing')?.remove();film.after(cover);
     cover.animate([{opacity:1},{opacity:1,offset:.22},{opacity:0,transform:'scale(1.11)'}],{duration:570,easing:'ease-out'}).finished.then(()=>cover.remove())
   }
   const name=drives[i][0];
   active.delete(film);film.pause();film.removeAttribute('src');
   film.dataset.film=name;film.poster='stills/'+name+'.webp';
   if(still)film.load();else load(film);
   syncFilms()
 }
 mark();
 let swipe;
 scene.addEventListener('pointerdown',e=>{
   if(e.isPrimary&&e.button===0&&!e.target.closest('button'))swipe={x:e.clientX,y:e.clientY,id:e.pointerId}
 });
 scene.addEventListener('pointercancel',()=>swipe=null);
 scene.addEventListener('pointerup',e=>{
   if(swipe?.id!==e.pointerId)return;
   const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
   if(Math.abs(dx)>Math.max(42,Math.abs(dy)*1.45))select((current+(dx<0?1:2))%3);
   swipe=null
 });
}
for(const panel of panels){
 const film=panel.querySelector('video');
 const bg=document.createElement('div');
 bg.className='cinema';film.before(bg);bg.append(film);
 if(film.dataset.film.startsWith('lambo'))drive(panel,film);
}
// Viewport travel drives the reveal in both directions. No wheel handling,
// page snapping, fixed scroll distances or timers between chapters.
function sceneTravel(panel,rect,viewport){
 const enter=still?1:smooth(0,.72,(viewport-rect.top)/Math.min(rect.height,viewport));
 const leave=still?0:smooth(.03,.93,-rect.top/rect.height);
 const crop=1-enter;
 const set=(key,value)=>panel.style.setProperty('--'+key,value);
 set('flow',((enter-1)*3.2+leave*3.2)+'%');
 set('lift',crop*58+'px');
 set('distance',Math.max(0,-rect.top)*(still?0:.70)+'px');
 set('exposure',1-.90*leave);
 set('zoom',1+crop*.23+leave*.12);
 set('inset',crop*19+'%');
 set('curve',crop*70+'px');
 set('bank',(panel.classList.contains('gold')?-1:1)*crop*4+'deg')
}
const entering=new IntersectionObserver(entries=>{
 for(const e of entries)e.target.querySelector('.panorama').classList.toggle('near',e.isIntersecting);
 invalidate()
},{rootMargin:'12% 0px'});
for(const p of panels)entering.observe(p.parentElement);
function layout(){
 const y=scrollY,viewport=innerHeight,travel=Math.max(1,document.documentElement.scrollHeight-viewport);
 const current=sections.filter(s=>s.getBoundingClientRect().top<viewport*.39).at(-1);
 const moves=panels.filter(el=>el.classList.contains('near')).map(el=>{
   const rect=el.getBoundingClientRect();
   return [el,rect]
 });
 descent=still?0:smooth(0,h*.94,y);
 header.classList.toggle('solid',y>45);
 document.body.classList.toggle('past',y>h*.72);
 for(const a of nav)a.classList.toggle('active',a.hash==='#'+current?.id);
 progress.style.transform='scaleX('+clamp(y/travel)+')';
 for(const [panel,rect] of moves)sceneTravel(panel,rect,viewport)
}
function paint(now){
 raf=0;if(document.hidden)return;
 if(!dirty&&now-last<(mobile?23:15.5)&&!pointer){raf=requestAnimationFrame(paint);return}
 const dt=Math.min(.08,(now-last)/1000);last=now;
 if(!still)clock+=dt;
 if(dirty){layout();dirty=false}
 cities=cities.filter(b=>clock-b.born<b.flight+2);
 if(inTop){panX+=(tx-panX)*.1;drawTower(clock,dt)}
 const elapsed=still?2:clock-readyAt;
 if(inGold&&(elapsed<1.95||oldFocus!==+probe.value))drawChartCloud(clock,elapsed);
 if(inEnd)ending();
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
size();aim(0);quoteCandle();invalidate();
})();
