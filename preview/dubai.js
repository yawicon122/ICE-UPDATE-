'use strict';
// The camera follows native scrolling. No scroll locks or input interception.
(()=>{
const stage=one('#stage'),tour=one('#levels-tour'),exit=one('#join');
const cinema=one('#cinema'),media=one('#media'),films=one('#films'),motion=one('#motion'),dock=one('.scenes');
const intro=one('#arrival'),cube=one('#cube'),tape=one('#tape'),inspect=one('#inspect'),probe=one('#probe');
const dust=one('#dust'),ctx=dust.getContext('2d'),sparks=one('#sparks'),fx=sparks.getContext('2d');
const progress=one('#journey'),layers=all('.chapter');
const clamp=n=>Math.min(1,Math.max(n,0));
const mix=(a,b,f)=>a+(b-a)*f;
function smooth(a,b,x){const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const phone=matchMedia('(max-width:740px),(max-aspect-ratio:4/5)');
const thin=matchMedia('(max-height:540px)');
let still=reduced.matches||!!navigator.connection?.saveData,manual='',showing='',film=null;
let w,h,mobile,origin,topY,skyH,px,py,seed=21,raf=0,dirty=true,last=0,clock=0;
let panX=0,panY=0,tx=0,ty=0,heroP=0,finalP=0,inTop=true,inEnd=false;
let heroH=0,bursts=[],lastBurst=0,particles=[],scatter=[];
const views={auto:'Follow scroll',dubai1:'Dubai',dubai2:'Celebration',lamboA:'Day drive',lamboB:'Sunset drive',lamboC:'Midnight',crystals:'Diamond',gold:'Gold',dubai3:'Neon Dubai',dubai4:'Finale',glacier:'Glacier'};
const modal=one('#backgrounds'),reel=one('#reel'),full=one('#dubai-film');
const dismiss=one('#reel .ring'),chapters=all('.reel-strip button');
let clip=0;
function playClip(n){
  clip=n;
  full.src='dubai'+(n+1)+'.mp4';
  chapters.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
  full.play().catch(()=>{}); // Native controls stay available.
}
one('#reel-open').onclick=()=>{
  reel.showModal();
  all('#films video').forEach(v=>v.pause());
  cancelAnimationFrame(raf);raf=0;
  playClip(showing.startsWith('dubai')?Number(showing.at(-1))-1:0);
};
full.onended=()=>{if(reel.open&&clip<3)playClip(clip+1)};
chapters.forEach((b,i)=>b.onclick=()=>playClip(i));
dismiss.onclick=()=>reel.close();
reel.addEventListener('click',e=>{if(e.target===reel)reel.close()});
reel.onclose=()=>{
  full.pause();full.removeAttribute('src');full.load();
  play(film);invalidate()
};

function invalidate(){dirty=true;if(!raf&&!document.hidden&&!reel.open)raf=requestAnimationFrame(paint)}
function play(v){
  if(!v||!v.play||still||document.hidden||reel.open)return;
  v.play().catch(()=>{}); // A still of the scene remains visible if autoplay is unavailable.
}
function change(name){
  name=manual||name;
  if(name===showing)return;
  showing=name;
  one('#scene').textContent=views[name];
  const city=name.startsWith('dubai');
  const v=document.createElement(name==='glacier'?'img':'video');
  v.className=city?'city':name.startsWith('lambo')?'car':'shine';
  v.dataset.scene=name;
  function reveal(){
    if(showing!==name||v.parentNode!==films){v.pause?.();v.remove();return}
    cinema.classList.toggle('night',!city);
    const prev=film;film=v;
    v.classList.add('on');
    if(prev&&prev!==v){
      prev.pause?.();prev.classList.replace('on','leaving');
      setTimeout(()=>{prev.remove();if(prev.play){prev.removeAttribute('src');prev.load()}},930);
    }
    play(v);
  }
  for(const stale of [...films.children]){
    if(stale!==film&&!stale.classList.contains('on')){stale.pause?.();stale.remove()}
  }
  films.append(v);
  if(name==='glacier'){v.onload=reveal;v.src='glacier.webp';return}
  v.muted=true;v.playsInline=true;v.loop=true;v.preload='auto';v.tabIndex=-1;v.disablePictureInPicture=true;
  v.onloadeddata=reveal;
  v.onerror=()=>{if(!v.isConnected||showing!==name)return;v.remove();cinema.classList.remove('night');film?.pause?.();film?.classList.remove('on')};
  v.src=name+'.mp4';
  // Some mobile browsers only deliver the first frame after a muted play request.
  if(!still&&!reel.open&&!document.hidden&&!film)v.play().catch(()=>{});
}
for(const [name,label] of Object.entries(views)){
  const b=document.createElement('button');b.textContent=label;b.dataset.scene=name;
  b.onclick=()=>{manual=name==='auto'?'':name;modal.close();invalidate()};
  one('#choices').append(b);
}
one('#view').onclick=()=>{
  all('#choices button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scene===(manual||'auto'))));
  modal.showModal();
};
one('#backgrounds .ring').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
function pause(state){
  still=state;document.documentElement.classList.toggle('still',still);
  motion.setAttribute('aria-label',still?'Play motion':'Pause motion');
  motion.setAttribute('aria-pressed',String(still));
  motion.innerHTML=still?'<svg viewBox="0 0 24 24"><use href="#play"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6v12m6-12v12"/></svg>';
  if(still){for(const v of all('#films video'))v.pause();bursts=[];fx.clearRect(0,0,w,h)}
  else play(film);
  invalidate()
}
motion.onclick=()=>pause(!still);
reduced.addEventListener('change',e=>pause(e.matches));
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){full.pause();for(const v of all('#films video'))v.pause();cancelAnimationFrame(raf);raf=0}
  else{play(film);invalidate()}
});
one('#continue').onclick=()=>{
  if(heroP>.68)one('#patterns').scrollIntoView();
  else scrollTo({top:heroH*(heroP<.24?.36:.86),behavior:still?'instant':'smooth'});
};
const bars=replays[0].b.slice(16), high=Math.max(...bars.map(c=>c[1])),low=Math.min(...bars.map(c=>c[2]));
let geom;
function quoteCandle(){
 const i=Number(probe.value),[o,hi,lo,c]=bars[i],time=new Date(replays[0].t+(16+i)*300000).toISOString().slice(11,16);
 one('#ohlc').innerHTML='<strong>'+time+' UTC · XAU/USD</strong><br>O '+o.toFixed(2)+' &nbsp;H '+hi.toFixed(2)+' &nbsp;L '+lo.toFixed(2)+' &nbsp;C '+c.toFixed(2);
 probe.setAttribute('aria-valuetext',time+' UTC, open '+o+', high '+hi+', low '+lo+', close '+c);
 invalidate();
}
probe.oninput=quoteCandle;
probe.onpointermove=e=>{if(e.pointerType==='mouse'){let box=probe.getBoundingClientRect();probe.value=Math.floor(15*(e.clientX-box.left)/box.width);quoteCandle()}};
function random(){seed=seed*16807%2147483647;return seed/2147483647}
function size(){
 needsMeasure=true;
 mobile=phone.matches;w=stage.clientWidth;h=stage.clientHeight;
 heroH=Math.max(1,topScene.offsetHeight-h);
 const dpr=Math.min(devicePixelRatio,mobile?1.55:1.3);
 for(const c of [dust,sparks]){c.width=w*dpr;c.height=h*dpr;c.getContext('2d').setTransform(dpr,0,0,dpr,0,0)}
 skyH=mobile?Math.max(.627*h,.51*w):Math.max(.98*h,.5*w);
 topY=mobile?h*.043:Math.min(h*.064,h*.175-skyH*.12);
 origin=w*(mobile?.54:.737);
 const vh=skyH*1.02, vw=vh*.5625;
 const metrics={tower:origin,sw:skyH*2,sh:skyH,sy:topY,sx:origin-skyH*1.48,vh,vw,vx:origin-.41*vw,vy:topY-.027*skyH};
 for(const [prop,val] of Object.entries(metrics))media.style.setProperty('--'+prop,val+'px');
 px=w*(mobile?.5:.735);py=h*(mobile?.28:.47);
 const rect=inspect.getBoundingClientRect(),stageRect=stage.getBoundingClientRect();
 const x=rect.left, y=rect.top-stageRect.top,span=rect.width/15;
 const Y=v=>y+rect.height*(.94-.88*(v-low)/(high-low));
 geom=bars.map(([o,hi,lo,c],i)=>({x:x+span*(i+.5),y:Y(Math.max(o,c)),hi:Y(hi),lo:Y(lo),height:Math.max(3,Math.abs(Y(c)-Y(o))),width:span*.56,color:c>o?'#60e6ff':'#ff85ab'}));
 seed=42;
 particles=Array.from({length:mobile?1050:1950},(_,i)=>{
   const f=i%3,v=[0,0,0],edge=random()<.46;
   v[f]=i%2?1:-1;v[(f+1)%3]=edge?(random()>.5?1:-1):random()*2-1;v[(f+2)%3]=random()*2-1;
   const j=i%15,b=geom[j],wick=random()<.27;
   return {v,edge,j,x:b.x+(random()-.5)*(wick?1:b.width),y:wick?mix(b.hi,b.lo,random()):b.y+random()*b.height,
     u:random(),r:random(),a:random()*6.28,sz:random()>.88?2:1.15};
 });
 scatter=Array.from({length:mobile?55:120},()=>[random(),random(),random()]);
 invalidate()
}
// Three-dimensional orbits, projected cube faces and real OHLC targets share one point cloud.
function drawHero(t,p){
 const fold=smooth(.055,.305,p),unfold=smooth(.4,.72,p),solid=smooth(.59,.78,p);
 const spin=t*.28+p*5.7+panX*.72,ca=Math.cos(spin),sa=Math.sin(spin),scale=mobile?Math.min(w*.21,h*.092):Math.min(w*.131,h*.194);
 const tilt=-.48+panY*.24,cb=Math.cos(tilt),sb=Math.sin(tilt);
 ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
 if(solid<1){
   for(const [x,y,r] of scatter){
     ctx.fillStyle='#83dbff';ctx.globalAlpha=(1-solid)*(.18+.25*r);ctx.fillRect(x*w,(y*h-t*(3+4*r)+h*1000)%h,1+r,1+r);
   }
 }
 // Light winds around the spire. Skip the part of each turn behind the building.
 const baseX=origin+panX*8,baseY=topY+skyH*.129;
 const radius=skyH*(mobile?.186:.16),span=skyH*(mobile&&h<760?.505:.59);
 if(fold<1){
   for(let k=0;k<4;k++){
     ctx.lineWidth=k===0?1.55:.66;
     ctx.globalAlpha=(1-fold)*(k===0?.84:.52);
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
 }
 if(fold>.06&&unfold<.95){
   // Project the edges and the inner glass faces using the same camera as the particles.
   const shape=[];
   for(let i=0;i<8;i++){
     const x=i&1?1:-1,y=i&2?1:-1,z=i&4?1:-1;
     const side=-sa*x+ca*z,k=scale*3.9/(4.3+sb*y+cb*side);
     shape.push([k*(ca*x+sa*z),k*(cb*y-sb*side)])
   }
   ctx.save();ctx.translate(px,py);
   const opacity=smooth(.3,.97,fold)*(1-smooth(.03,.53,unfold));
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
 for(let i=0;i<particles.length;i+=fold===0?3:1){
   const pt=particles[i];
   const {v,u,r,a,j}=pt,theta=u*15+t*.38+r*.43;
   const rad=radius*(.1+u)*(.97+r*.16);
   const dx=Math.cos(theta)*rad;
   if(!fold&&Math.sin(theta)<0&&Math.abs(dx)<skyH*(.012+.026*u))continue;
   const orbitX=baseX+dx+Math.sin(a+t*.4)*r*14,orbitY=baseY+span*u+Math.sin(theta)*radius*.19*u+Math.cos(a+t)*r*8;
   const x1=ca*v[0]+sa*v[2],z=ca*v[2]-sa*v[0],y1=cb*v[1]-sb*z,z2=sb*v[1]+cb*z;
   const unit=scale*3.9/(4.3+z2);
   const m=smooth(.01,.96,fold+r*.15-.08),n=smooth(0,.73,unfold-.25*j/15);
   const spray=Math.sin(m*Math.PI)*r+Math.sin(n*Math.PI)*r*.6;
   let x=mix(mix(orbitX,px+x1*unit,m),pt.x,n)+Math.cos(a)*scale*spray;
   let y=mix(mix(orbitY,py+y1*unit,m),pt.y,n)+Math.sin(a)*scale*spray;
   if(!still&&hot>.01&&n<1){const xd=x-pointerX,yd=y-pointerY,d=Math.hypot(xd,yd)||1,k=Math.max(0,1-d/90)*hot*26/d;x+=xd*k;y+=yd*k}
   ctx.fillStyle=n>.55?geom[j].color:pt.edge?'#cdf4ff':r>.52?'#5edaff':'#9aafff';
   ctx.globalAlpha=Math.min(1,(1-solid)*(.37+.26*Math.sin(t*1.6+a)+.19*r)*(pt.edge?1:.64)*(1+fold*.56));
   ctx.fillRect(x,y,pt.sz,pt.sz);
 }
 }
 ctx.globalCompositeOperation='source-over';
 if(solid>0){
   const focus=geom[+probe.value];
   ctx.globalAlpha=solid;ctx.fillStyle='#96e2ff14';ctx.fillRect(focus.x-focus.width*.82,h*(mobile?.12:.23),focus.width*1.64,h*(mobile?.28:.5));
   for(const b of geom){
     ctx.fillStyle=b.color;ctx.shadowColor=b.color;ctx.shadowBlur=b===focus?19:6;
     ctx.fillRect(b.x-.9,b.hi,1.8,b.lo-b.hi);
     ctx.beginPath();ctx.roundRect(b.x-b.width/2,b.y,b.width,b.height,2);ctx.fill();
   }
   ctx.shadowBlur=0
 }
 ctx.globalAlpha=1;
 if(bursts.length&&inTop&&!still)drawBursts(ctx);
}
stage.addEventListener('pointerdown',e=>{
 if(!still&&heroP<.5&&!e.target.closest('a,button,input')){
   burst(e.clientX,e.clientY,true);invalidate();
 }
});
let pointerX=-100,pointerY=-100,hot=0;
addEventListener('pointermove',e=>{if(still)return;tx=e.clientX/w-.5;ty=e.clientY/h-.5;pointerX=e.clientX;pointerY=e.clientY;hot=1;if(inTop)invalidate()},{passive:true});
// A real intraday range. The last candles briefly trade above the ceiling.
const levels=replays[2].b,levelsSvg=one('#history'),levelButtons=all('.level-foot button');
const levelCopy=[
 ['Find the <i>floor.</i>','Several dips stalled near $2,917. Buyers stepped in around the same price. That area acted as support.'],
 ['Test the <i>ceiling.</i>','Look near $2,921. Sellers pushed price back several times. That area acted as resistance.'],
 ['Watch it <i>break.</i>','The last candles pushed above $2,922, then slipped back. A level is an area to watch. It can break in either direction.']
];
let levelMode=-1,override=null,fixedAt=0;
levelsSvg.setAttribute('viewBox','0 0 930 300');
const Y=v=>300-(v-2915.5)/8*300;
levelsSvg.innerHTML=levels.map(([o,hi,lo,c],i)=>{
 const x=i*30+15;
 return '<g fill="'+(c>o?'#73e4ff':'#ff8aa9')+'"><rect x="'+(x-1)+'" y="'+Y(hi)+'" width="2" height="'+(Y(lo)-Y(hi))+'"/><rect x="'+(x-9)+'" y="'+Y(Math.max(o,c))+'" width="18" height="'+Math.max(2,Math.abs(Y(c)-Y(o)))+'" rx="1.5"/></g>'
}).join('');
for(const [sel,v,name] of [['#lower',2917,'Support'],['#upper',2921,'Resistance']]){
 const l=one(sel);l.style.top=Y(v+.25)/3+'%';l.style.height='6.25%';l.innerHTML='<span>'+name+' · $'+v.toLocaleString('en-US')+'</span>'
}
levelButtons.forEach((b,i)=>b.onclick=()=>{override=i;fixedAt=scrollY;invalidate()});
function renderLevels(){
 const p=clamp((camera-positions[tour.id])/Math.max(1,heights[tour.id]-h));
 if(Math.abs(scrollY-fixedAt)>h*.1)override=null;
 const part=override??(p<.34?0:p<.69?1:2);
 if(part!==levelMode){
   levelMode=part;
   levelButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===part)));
   one('#level-title').innerHTML=levelCopy[part][0];one('#lesson').textContent=levelCopy[part][1];
   one('#upper').style.opacity=part===0?0:1;one('#lower').style.opacity=part===1?0:1;
 }
 const reveal=override===null&&!still?mix(.51,1,smooth(0,.82,p)):1;
 levelsSvg.style.clipPath='inset(0 '+((1-reveal)*100)+'% 0 0)'
}
function gate(el,a,dy=0){
 el.style.opacity=a;if(el.inert!==(a<.51))el.inert=a<.51;
 if(el!==inspect)el.style.transform='translateY(calc('+(mobile||thin.matches?'0px':'-50%')+' + '+dy+'px))';
}
// Only the artwork eases toward the scroll position. The page always follows the browser.
let needsMeasure=true,travel=1,camera=scrollY,active='',wasPast=false;
const positions={},heights={},navLinks=all('#links a'),outro=one('.outro'),labGlass=one('#lab .cx'),cue=one('#continue b');
function measure(){
  for(const section of sections){
    const r=section.getBoundingClientRect();
    positions[section.id]=r.top+scrollY;heights[section.id]=r.height;
  }
  travel=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  needsMeasure=false;
}
const changed=new ResizeObserver(()=>{needsMeasure=true;invalidate()});
for(const s of [...sections,document.body])changed.observe(s);
function layout(){
 const y=scrollY,finish=heights.top-y,endY=positions.join-camera;
 const card=Math.round(deck.scrollLeft/cardSize());
 const here=sections.filter(s=>positions[s.id]<y+h*.36).at(-1)?.id;
 const focus=sections.filter(s=>positions[s.id]<y+h*.58).at(-1)?.id;
 if(active!==here){
   active=here;
   navLinks.forEach(a=>a.classList.toggle('active',a.hash==='#'+here))
 }
 header.classList.toggle('solid',finish<innerHeight+110);
 heroP=thin.matches?0:clamp(camera/heroH);
 finalP=clamp(-endY/Math.max(1,heights.join-h));
 inTop=finish>0;inEnd=endY<h&&endY+heights.join>0;
 if(inTop){
 const f=smooth(.09,.26,heroP),g=smooth(.43,.63,heroP);
 const a=still?+(heroP<.2):1-smooth(.095,.173,heroP);
 const b=still?+(heroP>=.2&&heroP<.54):smooth(.168,.245,heroP)*(1-smooth(.44,.535,heroP));
 const c=still?+(heroP>=.54):smooth(.53,.62,heroP);
 gate(intro,a,-f*48);gate(cube,b,48*(1-f)-g*48);gate(tape,c,46*(1-g));gate(inspect,smooth(.64,.76,heroP));
 if(still&&heroP>=.54)gate(inspect,1);
 stage.style.setProperty('--fade',f*.57);
 const label=heroP>.68?'See patterns':'Scroll down';
 if(cue.textContent!==label)cue.textContent=label;
 }
 const past=finish<100;
 if(past!==wasPast){
   document.body.classList.toggle('past',past);
   if(past)one('.join-btn').after(motion);else dock.append(motion);
   wasPast=past
 }
 cinema.classList.toggle("reading",focus==="lab");
 change(({top:heroP<.45?'dubai1':'dubai2',patterns:card<6?'lamboA':card<12?'lamboB':'lamboC','levels-tour':'crystals',lab:'dubai3',challenge:'glacier',tools:'gold',join:'dubai4'})[focus]||'dubai1');
 progress.style.transform='scaleX('+clamp(y/travel)+')';
 for(const l of layers){
    const r={top:positions[l.id]-camera},reveal=still?1:smooth(1,.59,r.top/h);
    l.style.setProperty('--rise',(1-reveal)*52+'px');l.style.setProperty('--reveal',.15+.85*reveal);
    if(l.id==='patterns'){
      const n=still?1:smooth(.68,.15,r.top/h);
      deck.style.transform='perspective(1200px) translateY('+(1-n)*98+'px) rotateX('+(1-n)*22+'deg)';
      deck.style.opacity=.23+n*.77;
    }
    if(l.id==='lab'){
      const scene=still?1:smooth(.99,.45,r.top/h);
      labGlass.style.transform='perspective(950px) rotateX('+(1-scene)*21+'deg) translateY('+(1-scene)*88+'px)';
    }
 }
 renderLevels();
 const arrival=still?1:smooth(.88,.12,endY/h);
 outro.style.setProperty('--rise',(1-arrival)*85+'px');outro.style.setProperty('--reveal',arrival);

}
function burst(x,y,force=false){
 const color=['#baeaff','#acacff','#5edbff','#ffe1b4','#f8afff'][Math.floor(random()*5)];
 const size=(mobile?100:155)*(.5+random()*.65);
 for(let i=0;i<56;i++){
   const a=random()*Math.PI*2,d=size*Math.sqrt(random());
   bursts.push({x,y,u:Math.cos(a)*d,v:Math.sin(a)*d,color,born:clock,life:1+random()*.8,force});
 }
 if(bursts.length>780)bursts.splice(0,bursts.length-780)
}
one('#celebrate').onclick=()=>{
 if(still){
   fx.clearRect(0,0,w,h);
   for(let i=0;i<8;i++)burst(w*(.28+.6*random()),h*(.12+.36*random()),true);
   bursts.forEach(b=>b.born=clock-b.life*.24);drawBursts(fx);bursts=[];return;
 }
 for(let i=0;i<4;i++)burst(w*(.2+.62*random()),h*(.15+.4*random()),true);
 invalidate()
};
exit.addEventListener('pointerdown',e=>{if(!still&&!e.target.closest('a,button')){burst(e.clientX,e.clientY);invalidate()}});
function drawEnd(){
 fx.clearRect(0,0,w,h);
 if(still)return;
 if(clock-lastBurst>1.12-finalP*.48){
   burst(origin+(.5-random())*skyH*.41,topY+skyH*(.1+random()*.39));lastBurst=clock
 }
 drawBursts(fx)
}
function drawBursts(fx){
 fx.globalCompositeOperation='lighter';
 bursts=bursts.filter(b=>{
   const f=(clock-b.born)/b.life;if(f>=1)return false;
   const r=1-(1-f)**3,q=1-(1-Math.max(0,f-.038))**3;
   fx.globalAlpha=(1-f)**1.25;fx.strokeStyle=b.color;fx.lineWidth=b.force?2:1.4;
   fx.beginPath();fx.moveTo(b.x+b.u*q,b.y+b.v*q+f*f*58);fx.lineTo(b.x+b.u*r,b.y+b.v*r+f*f*60);fx.stroke();
   return true
 });
 fx.globalAlpha=1;fx.globalCompositeOperation='source-over'
}
function paint(now){
 raf=0;if(document.hidden||reel.open)return;
 if(!dirty&&now-last<15.5){raf=requestAnimationFrame(paint);return}
 const dt=Math.min(.08,(now-last)/1000);
 last=now;
 if(!still)clock+=dt;
 if(needsMeasure)measure();
 const gap=scrollY-camera;
 if(still||Math.abs(gap)<.45||Math.abs(gap)>h*.8)camera=scrollY;
 else camera+=gap*(1-Math.exp(-dt/.057));
 const dirtyFrame=dirty||gap;
 if(dirtyFrame){layout();dirty=false}
 panX+=.1*(tx-panX);panY+=.1*(ty-panY);hot*=.94;
 const zoom=inTop?1.015+smooth(.04,.55,heroP)*.09:inEnd?1.045-.03*finalP:1.045;
 media.style.transform='translate3d('+(panX*9)+'px,'+(panY*7)+'px,0) scale('+zoom+')';
 if(inTop&&(dirtyFrame||heroP<.8||bursts.length))drawHero(still?0:clock,still?(heroP<.2?0:heroP<.54?.36:1):heroP);
 if(inEnd)drawEnd();
 if(!still&&(camera!==scrollY||(inTop&&(heroP<.8||bursts.length))||inEnd||Math.abs(tx-panX)+Math.abs(ty-panY)>.006))raf=requestAnimationFrame(paint)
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
addEventListener('scroll',invalidate,{passive:true});deck.addEventListener('scroll',invalidate,{passive:true});
addEventListener('resize',()=>{
  if(w!==stage.clientWidth||h!==stage.clientHeight||mobile!==phone.matches)size();
  needsMeasure=true;invalidate();
});
document.fonts.ready.then(size);
size();quoteCandle();pause(still);
})();
