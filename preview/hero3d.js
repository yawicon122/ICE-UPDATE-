/* The hook on the first screen (23 Dec 2026, Ice: "if someone opens it he will feel bored and skip").
   Second 0: real candles float in 3D over Dubai and follow your finger / the tilt of your phone.
   Tap: they snap into a real chart.  Then: "Up or down next?"  Tap: the real next candle flies in and you see if you were right.
   A different real chart (gold, EUR/USD, GBP/USD from 2025) each time. No waiting, no long scroll. */
(function () {
  "use strict";
  var data = (typeof replays !== "undefined" && replays) || window.REPLAYS || [];
  var stage = document.getElementById("stage"); if (!stage || !data.length) return;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function back(x) { x = clamp(x, 0, 1); var c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function nice(s) { return s === "XAUUSD" ? "Gold" : s.slice(0, 3) + "/" + s.slice(3); }

  stage.classList.add("h3-on");
  var wrap = document.createElement("div"); wrap.className = "h3"; wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML = '<div class="h3-scene"></div>';
  stage.insertBefore(wrap, stage.querySelector("h1"));
  var scene = wrap.querySelector(".h3-scene");
  var ui = document.createElement("div"); ui.className = "h3-ui";
  ui.innerHTML = '<p class="h3-say"><span class="h3-tap">👆</span> <b>Tap the candles.</b> They\'re real.</p>' +
    '<div class="h3-ask" hidden><p class="h3-q"></p><div class="h3-btns"><button type="button" class="h3-up">▲ Up</button><button type="button" class="h3-down">▼ Down</button></div></div>' +
    '<div class="h3-res" hidden><p class="h3-verdict"></p><p class="h3-why"></p><div class="h3-btns"><button type="button" class="h3-again">Play again</button><a class="h3-learn" href="#descent">Learn to read them ↓</a></div><a class="h3-tg" href="https://t.me/iceupdate100" target="_blank" rel="noopener">Join free on Telegram →</a></div>';
  stage.appendChild(ui);
  var say = ui.querySelector(".h3-say"), ask = ui.querySelector(".h3-ask"), res = ui.querySelector(".h3-res");

  var rep, bars, nextBar, C = [], NB = null, state = "float", t0 = 0, tilt = { x: 0, y: 0, tx: 0, ty: 0 }, dims;
  function shade(hex, k) { var v = parseInt(hex.slice(1), 16); function c(x) { return clamp(Math.round(x * k), 0, 255); }
    return "rgb(" + c(v >> 16) + "," + c(v >> 8 & 255) + "," + c(v & 255) + ")"; }
  function face(w, h, tf, col) { var f = document.createElement("div"); f.className = "f";
    f.style.cssText = "width:" + w + "px;height:" + h + "px;left:" + (-w / 2) + "px;top:" + (-h / 2) + "px;background:" + col + ";transform:" + tf; return f; }
  function candle(b, k, bw, d, mid0) {
    var o = b[0], h = b[1], l = b[2], c = b[3], up = c >= o, col = up ? "#3dffb0" : "#ff6a86";
    var top = Math.max(o, c), bot = Math.min(o, c), bh = Math.max(4, (top - bot) * k), mid = (top + bot) / 2;
    var el = document.createElement("div"); el.className = "cdl";
    var wk = document.createElement("div"), wh = Math.max(bh, (h - l) * k), wy = (mid - (h + l) / 2) * k;
    wk.className = "wk"; wk.style.cssText = "width:2px;height:" + wh + "px;left:-1px;top:" + (wy - wh / 2) + "px";
    wk.innerHTML = '<i style="background:' + shade(col, .95) + '"></i><i style="background:' + shade(col, .75) + ';transform:rotateY(90deg)"></i>';
    el.appendChild(wk);
    el.appendChild(face(bw, bh, "translateZ(" + d / 2 + "px)", shade(col, 1)));
    el.appendChild(face(bw, bh, "rotateY(180deg) translateZ(" + d / 2 + "px)", shade(col, .55)));
    el.appendChild(face(d, bh, "rotateY(90deg) translateZ(" + bw / 2 + "px)", shade(col, .72)));
    el.appendChild(face(d, bh, "rotateY(-90deg) translateZ(" + bw / 2 + "px)", shade(col, .72)));
    el.appendChild(face(bw, d, "rotateX(90deg) translateZ(" + bh / 2 + "px)", shade(col, 1.18)));
    el.appendChild(face(bw, d, "rotateX(-90deg) translateZ(" + bh / 2 + "px)", shade(col, .45)));
    return { el: el, up: up, fy: (mid0 - mid) * k };
  }
  function pick() {
    rep = data[Math.floor(Math.random() * data.length)];
    bars = rep.b.slice(16, 30); nextBar = rep.b[30];
  }
  function build() {
    scene.innerHTML = ""; C = []; NB = null;
    var W = stage.clientWidth, H = stage.clientHeight, n = bars.length + 1;
    var lo = Infinity, hi = -Infinity; bars.concat([nextBar]).forEach(function (b) { lo = Math.min(lo, b[2]); hi = Math.max(hi, b[1]); });
    var cw = Math.min(W * .8, 640), sp = cw / n, bw = Math.max(9, sp * .62), d = bw * .9, ch = Math.min(H * .3, 300), k = ch / (hi - lo), mid0 = (hi + lo) / 2;
    dims = { W: W, H: H, cw: cw, sp: sp };
    bars.forEach(function (b, i) {
      var c = candle(b, k, bw, d, mid0); scene.appendChild(c.el);
      c.i = i; c.fx = -cw / 2 + sp * (i + .5);
      c.sx = rnd(-W * .46, W * .46); c.sy = rnd(-H * .3, H * .14); c.sz = rnd(-380, 260);
      c.rx = rnd(-180, 180); c.ry = rnd(-180, 180); c.rz = rnd(-80, 80); c.ph = rnd(0, 6.28); c.spd = rnd(.6, 1.3);
      C.push(c);
    });
    NB = candle(nextBar, k, bw, d, mid0); NB.fx = -cw / 2 + sp * (n - .5); NB.el.classList.add("h3-next"); scene.appendChild(NB.el);
    var q = document.createElement("div"); q.className = "h3-slot"; q.style.cssText = "width:" + (bw + 8) + "px;height:" + (ch * .9) + "px;left:" + (NB.fx - bw / 2 - 4) + "px;top:" + (-ch * .45) + "px";
    q.innerHTML = "<span>?</span>"; scene.appendChild(q); dims.slot = q;
  }
  function setState(s) {
    state = s; t0 = performance.now(); stage.dataset.h3 = s;
    say.hidden = s !== "float"; ask.hidden = s !== "ask"; res.hidden = s !== "result";
    if (s === "ask") ui.querySelector(".h3-q").innerHTML = "<b>" + nice(rep.sym) + ", 5-minute candles.</b> Will the next one close <b>up</b> or <b>down</b>?";
  }
  function answer(up) {
    var real = nextBar[3] >= nextBar[0], ok = up === real, dp = rep.sym === "XAUUSD" ? 2 : 5;
    ui.querySelector(".h3-verdict").innerHTML = ok ? "🎯 <b>You called it.</b>" : "😮 <b>The market fooled you.</b>";
    ui.querySelector(".h3-why").textContent = "It went " + (real ? "up" : "down") + ": opened " + nextBar[0].toFixed(dp) + ", closed " + nextBar[3].toFixed(dp) +
      ". Real " + nice(rep.sym) + " price, " + new Date(rep.t).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) + ".";
    setState("reveal");
    setTimeout(function () { setState("result"); }, 900);
  }
  wrap.addEventListener("click", function () { if (state === "float") setState("assemble"); });
  say.addEventListener("click", function () { if (state === "float") setState("assemble"); });
  ui.querySelector(".h3-up").addEventListener("click", function () { answer(true); });
  ui.querySelector(".h3-down").addEventListener("click", function () { answer(false); });
  ui.querySelector(".h3-again").addEventListener("click", function () { pick(); build(); setState("float"); setTimeout(function () { if (state === "float") setState("assemble"); }, 700); });
  ui.querySelector(".h3-learn").addEventListener("click", function (e) { e.preventDefault(); var s = document.getElementById("descent"); if (s) s.scrollIntoView({ behavior: "smooth" }); });

  stage.addEventListener("pointermove", function (e) { var r = stage.getBoundingClientRect();
    tilt.tx = ((e.clientX - r.left) / r.width - .5) * 2; tilt.ty = ((e.clientY - r.top) / r.height - .5) * 2; }, { passive: true });
  addEventListener("deviceorientation", function (e) { if (e.gamma == null) return;
    tilt.tx = clamp(e.gamma / 25, -1, 1); tilt.ty = clamp((e.beta - 45) / 25, -1, 1); }, { passive: true });

  function frame(now) {
    var r = stage.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) {
      var t = now / 1000, el = (now - t0) / 1000;
      tilt.x += (tilt.tx - tilt.x) * .07; tilt.y += (tilt.ty - tilt.y) * .07;
      var a = state === "float" ? 0 : state === "assemble" ? (still ? 1 : back(el / 1.1)) : 1;
      if (state === "assemble" && el > 1.25) setState("ask");
      scene.style.transform = "rotateX(" + (6 - tilt.y * 12).toFixed(2) + "deg) rotateY(" + (lerp(-28, -8, ease(a)) + tilt.x * 22).toFixed(2) + "deg)";
      C.forEach(function (c) {
        var ai = state === "float" ? 0 : state === "assemble" ? (still ? 1 : back((el - c.i * .035) / 1)) : 1, fl = 1 - clamp(ai, 0, 1);
        var bob = still ? 0 : Math.sin(t * c.spd + c.ph) * 16 * fl, spin = still ? 0 : t * 22 * c.spd * fl;
        var x = lerp(c.sx, c.fx, ai), y = lerp(c.sy, c.fy, ai) + bob, z = lerp(c.sz, 0, ai);
        c.el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px," + z.toFixed(1) + "px) rotateX(" + (c.rx * fl).toFixed(1) + "deg) rotateY(" + (c.ry * fl + spin).toFixed(1) + "deg) rotateZ(" + (c.rz * fl).toFixed(1) + "deg)";
      });
      if (NB) {
        var show = state === "reveal" || state === "result", na = show ? back(el / .8) : 0;
        if (state === "result") na = 1;
        NB.el.style.opacity = show ? 1 : 0;
        NB.el.style.transform = "translate3d(" + NB.fx.toFixed(1) + "px," + lerp(-dims.H * .45, NB.fy, na).toFixed(1) + "px," + lerp(300, 0, na).toFixed(1) + "px) rotateY(" + ((1 - clamp(na, 0, 1)) * 540).toFixed(1) + "deg)";
        dims.slot.style.opacity = state === "ask" ? 1 : 0;
      }
    }
    requestAnimationFrame(frame);
  }
  pick(); build(); setState("float");
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { build(); if (state !== "float") setState("ask"); }, 200); });
  requestAnimationFrame(frame);
})();
