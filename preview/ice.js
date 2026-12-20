'use strict';
const one = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const header=one('header'), menu=one('.menu');
function showMenu(open){
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>showMenu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && header.classList.contains('open')){showMenu(false);menu.focus()}});
const sections=all('main>section');
const deck=one('#deck'),cards=all('.card');
function cardSize(){return deck.querySelector('.card:not([hidden])').offsetWidth+18}
function counter(){
  const total=cards.filter(c=>!c.hidden).length, start=Math.round(deck.scrollLeft/cardSize())+1;
  one('#count').textContent=start+' / '+total;
  one('.back').disabled=deck.scrollLeft<2;
  one('.forward').disabled=deck.scrollWidth-deck.clientWidth-deck.scrollLeft<2;
}
for(const b of all('#patterns .filters button')){
  b.onclick=()=>{
    all('#patterns .filters button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    cards.forEach(c=>c.hidden=b.textContent!=='All'&&b.textContent!==c.dataset.type);
    deck.scrollLeft=0;counter();
  };
}
function browse(dir){
  deck.scrollBy({left:dir*cardSize(),behavior:reduced.matches?'instant':'smooth'});
}
one('.back').onclick=()=>browse(-1);
one('.forward').onclick=()=>browse(1);
deck.addEventListener('scroll',counter,{passive:true});counter();

// Historical sessions with a concealed thirty-first bar. No order entry.
const chart=one('#plot'),next=one('#next'),guide=one('#guides');
let rounds,current,hits,picked,guided=false;
const game=()=>rounds[current];
const quote=n=>n.toFixed(game().sym==='XAUUSD'?3:5);
function newGame(){
  let pool=replays.slice();rounds=[];
  while(rounds.length<5)rounds.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  current=0;hits=0;begin();
}
function details(i){
  const [o,h,l,c]=game().b[i];
  const time=new Date(game().t+300000*i).toISOString().slice(11,16);
  one('#price').textContent=time+' UTC  ·  '+['O','H','L','C'].map((v,j)=>v+' '+quote([o,h,l,c][j])).join('  ');
}
function drawChart(){
  const bars=game().b.slice(0,picked?31:30);
  const w=chart.clientWidth,h=chart.clientHeight;
  const high=Math.max(...bars.map(c=>c[1])),low=Math.min(...bars.map(c=>c[2]));
  const y=n=>20+(h-40)*(high-n)/(high-low), dx=w/31;
  let svg='';
  if(guided)for(const [index,color] of [[1,'#ff8ca2'],[2,'#62ebcf']]){
    const values=bars.slice(0,30).map(c=>c[index]);
    const v=index===1?Math.max(...values):Math.min(...values);
    svg+='<path stroke="'+color+'" stroke-dasharray="6 3" d="M0 '+y(v)+' H'+w+'"/>';
  }
  for(let i=0;i<bars.length;i++){
    const [o,hi,lo,c]=bars[i],x=(i+.5)*dx,color=c>o?'#56ebc2':c<o?'#ff738d':'#cee6ff';
    svg+='<g fill="'+color+'"><path stroke="'+color+'" stroke-width="1.4" d="M'+x+' '+y(hi)+' V'+y(lo)+'"/><rect x="'+(x-.32*dx)+'" width="'+.64*dx+'" y="'+y(Math.max(o,c))+'" height="'+Math.max(1.6,Math.abs(y(c)-y(o)))+'" rx="1"/></g>';
  }
  svg+='<rect x="'+30*dx+'" y="0" width="'+dx+'" height="'+h+'" fill="#7adaff21"/>';
  if(!picked)svg+='<text x="'+30.5*dx+'" y="'+h/2+'" fill="#a1e6ff" font-weight="600" text-anchor="middle">?</text>';
  chart.innerHTML=svg;details(bars.length-1);
  chart.setAttribute('aria-label',one('#symbol').textContent+', '+bars.length+' historical candles. '+one('#price').textContent);
}
function score(){
  one('#round').textContent='Round '+(current+1)+'/5 · '+hits+' correct';
}
function begin(){
  picked=false;one('.arena').dataset.result='';
  one('#symbol').textContent=game().sym.slice(0,3)+'/'+game().sym.slice(3)+' · 5 min';
  one('#date').textContent=new Date(game().t).toLocaleDateString('en-GB',{dateStyle:'long',timeZone:'UTC'})+' · Historical replay';
  one('#prompt').textContent='Higher or lower?';
  next.hidden=true;one('.up').hidden=one('.down').hidden=false;
  score();drawChart();
}
function guess(up){
  if(picked)return;
  picked=true;
  const [o,,,c]=game().b[30],correct=(c>o)===up;
  if(correct)hits++;
  one('#prompt').textContent=(correct?'Correct. ':'Missed it. ')+'It closed '+(c>o?'higher.':'lower.')+(current===4?' Score '+hits+'/5.':'');
  one('#date').textContent='Open '+quote(o)+' · Close '+quote(c);
  next.textContent=current===4?'Play again':'Next round';
  next.hidden=false;one('.up').hidden=one('.down').hidden=true;score();drawChart();
  next.focus({preventScroll:true});
  one('.arena').dataset.result=correct?'right':'wrong';
}
one('.up').onclick=()=>guess(true);one('.down').onclick=()=>guess(false);
next.onclick=()=>{if(!picked)return;if(current===4)newGame();else{current++;begin()}one('.up').focus({preventScroll:true})};
guide.onclick=()=>{guided=!guided;guide.setAttribute('aria-pressed',String(guided));guide.textContent=guided?'Hide guides':'Show guides';drawChart()};
chart.addEventListener('pointermove',e=>details(Math.max(0,Math.min(picked?30:29,Math.floor((e.clientX-chart.getBoundingClientRect().left)*31/chart.clientWidth)))));
chart.onpointerleave=()=>details(picked?30:29);
newGame();addEventListener('resize',()=>{counter();drawChart()});
one('.ask').onclick=()=>{showMenu(false);one('.pa-launch')?.click()};
