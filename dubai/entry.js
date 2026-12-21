// Opening sequence from /preview/. The Dubai page owns the frame loop and video playback.
function previewEntry(stage){
"use strict";
var reduce=false;
function clamp(v,a,b){ return v < a ? a : v > b ? b : v; }
function sm(a,b,v){ var x = clamp((v-a)/(b-a),0,1); return x*x*(3-2*x); }
function windowVis(a,b,p){ var f = .05; var vin = a <= 0 ? 1 : sm(a-f,a+f,p), vout = b >= 1 ? 1 : 1 - sm(b-f,b+f,p); return Math.min(vin,vout); }
function phase(el,p){
  var a = +el.dataset.a, b = +el.dataset.b, v = windowVis(a,b,p), dir = p < (a+b)/2 ? 1 : -1;
  if(reduce)v=(a===0?p<.32:a<.5?p>=.32&&p<.65:p>=.65)?1:0;
  el.style.opacity = v.toFixed(3);
  el.style.transform = "translateY(" + ((1-v)*40*dir).toFixed(1) + "px)";
  el.style.filter = v < .99 ? "blur(" + ((1-v)*10).toFixed(1) + "px)" : "none";
}

/* ---------- 1. hero particles: 3D ice cube -> candle chart ---------- */
var cv = document.getElementById("field"), cx = cv.getContext("2d");
var W = 0, H = 0, parts = [], A = null, ptr = {x:-9999,y:-9999};
var C = [[.30,.36,.40,.27],[.36,.33,.41,.30],[.33,.42,.45,.31],[.42,.39,.47,.36],[.39,.48,.51,.37],[.48,.45,.53,.42],
         [.45,.40,.47,.36],[.40,.47,.50,.38],[.47,.56,.59,.45],[.56,.52,.60,.49],[.52,.61,.65,.50],[.61,.58,.66,.55],
         [.58,.68,.72,.56],[.68,.66,.73,.62],[.66,.76,.80,.64]];
var SUP = .33, COL = ["170,215,255","92,219,255","61,255,176","255,120,150","210,235,255"];
function hsize(){
  var r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio||1);
  W = r.width; H = r.height; cv.width = Math.round(W*d); cv.height = Math.round(H*d); cx.setTransform(d,0,0,d,0,0);
  var wide = W > 900;
  A = wide ? {x0:W*.40,x1:W*.95,y0:H*.14,y1:H*.62, cx:W*.68, cy:H*.40, s:Math.min(W,H)*.2}
           : {x0:W*.06,x1:W*.94,y0:H*.13,y1:H*.50, cx:W*.5, cy:H*.32, s:Math.min(W,H)*.21};
  build(); placeLabels(); makeFrost();
}
var fr = document.getElementById("frost"), fx = fr.getContext("2d");
function makeFrost(){
  var r = fr.getBoundingClientRect(), d = Math.min(1.5, devicePixelRatio||1), w = r.width, h = r.height;
  fr.width = Math.round(w*d); fr.height = Math.round(h*d); fx.setTransform(d,0,0,d,0,0); fx.clearRect(0,0,w,h);
  fx.fillStyle = "rgba(205,232,255,.30)"; fx.fillRect(0,0,w,h);
  var g = fx.createRadialGradient(w/2,h*.4,Math.min(w,h)*.15,w/2,h*.4,Math.max(w,h)*.75);
  g.addColorStop(0,"rgba(230,245,255,0)"); g.addColorStop(1,"rgba(230,245,255,.55)"); fx.fillStyle = g; fx.fillRect(0,0,w,h);
  for (var i = 0; i < 2600; i++){ fx.fillStyle = "rgba(255,255,255," + (Math.random()*.5).toFixed(2) + ")"; var s = Math.random()*1.6+.3; fx.fillRect(Math.random()*w, Math.random()*h, s, s); }
  fx.strokeStyle = "rgba(255,255,255,.45)"; fx.lineCap = "round";
  function branch(x, y, a, len, depth){
    if (depth <= 0 || len < 3) return;
    var x2 = x + Math.cos(a)*len, y2 = y + Math.sin(a)*len;
    fx.lineWidth = Math.max(.4, depth*.35); fx.beginPath(); fx.moveTo(x,y); fx.lineTo(x2,y2); fx.stroke();
    branch(x2, y2, a + (Math.random()-.5)*.5, len*.78, depth-1);
    if (Math.random() < .7) branch(x2, y2, a + (Math.random() < .5 ? -1 : 1)*(.6 + Math.random()*.5), len*.55, depth-1);
  }
  for (var k = 0; k < 46; k++){
    var edge = Math.floor(Math.random()*4), x = edge === 0 ? 0 : edge === 1 ? w : Math.random()*w, y = edge === 2 ? 0 : edge === 3 ? h : Math.random()*h;
    var a = Math.atan2(h*.4 - y, w/2 - x) + (Math.random()-.5)*1.1;
    branch(x, y, a, 26 + Math.random()*40, 7);
  }
}
var bgin = document.getElementById("bgin"), dimEl = document.getElementById("dim"), heroMelt = 0;
function videoFrost(p){
  var melt = reduce ? 1 : sm(0, .38, p); heroMelt = melt;
  var mask = "radial-gradient(circle at 50% 40%, transparent " + (melt*130).toFixed(1) + "%, #000 " + (melt*130 + 22).toFixed(1) + "%)";
  fr.style.webkitMaskImage = mask; fr.style.maskImage = mask; fr.style.opacity = (1 - sm(.28,.45,p)).toFixed(3);
}
function px(i){ return A.x0 + (i+.5)/C.length*(A.x1-A.x0); }
function py(v){ return A.y1 - (v-.22)/.62*(A.y1-A.y0); }
function build(){
  var n = W > 900 ? 2600 : 1600, cw = (A.x1-A.x0)/C.length;
  var wts = C.map(function(c){ return Math.abs(py(c[0])-py(c[1]))+16; }), tot = wts.reduce(function(a,b){return a+b},0);
  parts = [];
  for (var k = 0; k < n; k++){
    var p = {free:0}, roll = Math.random();
    /* cube point: on a face, edges denser */
    var f = Math.floor(Math.random()*6), u = Math.random()*2-1, v = Math.random()*2-1;
    if (Math.random() < .35){ if (Math.random() < .5) u = u < 0 ? -1 : 1; else v = v < 0 ? -1 : 1; }
    var ax = f>>1, sgn = f&1 ? 1 : -1, q = [0,0,0]; q[ax] = sgn; q[(ax+1)%3] = u; q[(ax+2)%3] = v;
    p.c3 = q; p.edge = (Math.abs(u) === 1 || Math.abs(v) === 1) ? 1 : 0;
    if (roll < .08){ p.tx = A.x0 + Math.random()*(A.x1-A.x0); p.ty = py(SUP) + (Math.random()-.5)*2; p.col = 1; p.dl = .7; }
    else if (roll < .17){ p.free = 1; p.tx = Math.random()*W; p.ty = Math.random()*H; p.col = 0; p.dl = 0; }
    else {
      var r = Math.random()*tot, ci = 0; while (ci < C.length-1 && r > wts[ci]){ r -= wts[ci]; ci++; }
      var c = C[ci], x = px(ci), top = py(Math.max(c[0],c[1])), bot = py(Math.min(c[0],c[1]));
      if (Math.random() < .78){ p.tx = x + (Math.random()-.5)*cw*.56; p.ty = top + Math.random()*Math.max(3,bot-top); }
      else { var hi = py(c[2]), lo = py(c[3]); p.tx = x + (Math.random()-.5)*2; p.ty = hi + Math.random()*(lo-hi); }
      p.col = c[1] >= c[0] ? (ci === C.length-1 ? 2 : 1) : 3; p.dl = ci/C.length;
    }
    p.x = Math.random()*W; p.y = H + Math.random()*H*.5; p.ph = Math.random()*6.28; p.a = .4 + Math.random()*.6; p.s = Math.random() < .1 ? 2.2 : 1.4;
    parts.push(p);
  }
}
var LBL = {}; [].forEach.call(stage.querySelectorAll(".lbl"), function(el){ LBL[el.dataset.at] = el; });
function placeLabels(){
  var last = C.length-1;
  pos(LBL.last, px(last) - 150, py(C[last][2]) - 30); pos(LBL.support, A.x0, py(SUP) + 12);
  pos(LBL.top, px(3), py(.62) - 40); pos(LBL.first, px(0), py(C[0][2]) - 60);
  function pos(el,x,y){ el.style.left = clamp(x, 12, W-170) + "px"; el.style.top = Math.max(60, y) + "px"; }
}
var phs = [].slice.call(stage.querySelectorAll(".ph"));
var arrival=document.getElementById("arrival"),rail=stage.querySelector(".rail"),join=stage.querySelector(".entry-join");
var previous=-1;
function position(p){
  if(previous===p)return;
  previous=p;
  videoFrost(p);
  phs.forEach(function(el){phase(el,p)});
  var cta=Math.max(1-sm(.14,.24,p),sm(.8,.9,p));
  arrival.style.opacity=cta;
  arrival.inert=cta<.5;
  rail.style.opacity=1-sm(.02,.10,p);
  rail.inert=p>.06;
  join.classList.toggle("show",p>.35&&p<.84);
  join.inert=p<=.35||p>=.84;
  stage.classList.toggle("mid-entry",p>.35&&p<.84);
  var lv=sm(.62,.72,p);
  for(var key in LBL)LBL[key].style.opacity=lv;
  var blur=reduce?0:(1-heroMelt)*12;
  bgin.style.filter=blur>.2?"blur("+blur.toFixed(1)+"px) brightness("+(.6+.4*heroMelt).toFixed(2)+")":"none";
  bgin.style.transform=reduce?"none":"scale("+(1+p*.16)+")";
  dimEl.style.opacity=.1+.32*sm(.55,1,p);
}
function drawHero(t, p){
  var intro = reduce ? 1 : sm(0, 1.4, t), m = sm(.16, .6, p), zoom = 1 + .16*sm(.62, 1, p);
  var ay = (reduce ? 0 : t*.35) + p*6.2, axr = -.55, ca = Math.cos(ay), sa = Math.sin(ay), cb = Math.cos(axr), sb = Math.sin(axr);
  var zx = (A.x0+A.x1)/2, zy = (A.y0+A.y1)/2;
  cx.clearRect(0,0,W,H);
  cx.globalCompositeOperation = "lighter";
  for (var i = 0; i < parts.length; i++){
    var P = parts[i], tx, ty, col, al;
    if (P.free){ tx = P.tx + Math.sin(t*.6+P.ph)*8; ty = (P.ty - t*10) % H; if (ty < 0) ty += H; col = 0; al = .35; }
    else {
      var q = P.c3, x1 = q[0]*ca + q[2]*sa, z1 = -q[0]*sa + q[2]*ca, y1 = q[1]*cb - z1*sb, z2 = q[1]*sb + z1*cb;
      var per = 3.4/(3.4 + z2), sx = A.cx + x1*A.s*per, sy = A.cy + y1*A.s*per;
      var mi = sm(0, 1, (m - P.dl*.45)/.55);
      var ex = zx + (P.tx - zx)*zoom, ey = zy + (P.ty - zy)*zoom;
      tx = sx + (ex - sx)*mi; ty = sy + (ey - sy)*mi;
      col = mi > .5 ? P.col : (P.edge ? 4 : 0);
      al = mi > .5 ? 1 : (.45 + .55*(1 - (z2+1.8)/3.6)) * (P.edge ? 1.25 : .8);
    }
    var jit = reduce ? 0 : .8; tx += Math.sin(t*1.3+P.ph)*jit; ty += Math.cos(t*1.1+P.ph)*jit;
    var k = reduce ? 1 : intro < 1 ? .05 + intro*.2 : .32;
    P.x += (tx - P.x)*k; P.y += (ty - P.y)*k;
    var dx = P.x - ptr.x, dy = P.y - ptr.y, d2 = dx*dx + dy*dy;
    if (!reduce && d2 < 6400){ var fr = (6400-d2)/6400*9, dl = Math.sqrt(d2)||1; P.x += dx/dl*fr; P.y += dy/dl*fr; }
    var tw = reduce ? 1 : .7 + .3*Math.sin(t*2.2+P.ph*3);
    cx.fillStyle = "rgba(" + COL[col] + "," + Math.min(1, P.a*tw*al*1.28).toFixed(3) + ")";
    cx.fillRect(P.x, P.y, P.s, P.s);
  }
  cx.globalCompositeOperation = "source-over";
 }
stage.addEventListener("pointermove", function(e){ var r = cv.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; });
stage.addEventListener("pointerleave", function(){ ptr.x = ptr.y = -9999; });
stage.addEventListener("touchend", function(){ ptr.x = ptr.y = -9999; }, {passive:true});


stage.addEventListener("pointercancel",function(){ptr.x=ptr.y=-9999});
return {
 resize(){hsize();previous=-1},
 draw(t,p,still){
   if(reduce!==still){reduce=still;previous=-1}
   position(p);
   drawHero(still?0:t,p);
 }
};
}
