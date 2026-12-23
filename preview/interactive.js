/* Interactive scenes (23 Dec 2026, Ice)
   1. #descent: the Burj Khalifa dive is steered by your scroll (real footage, frame by frame)
   2. #assemble: 3D candles float in space, then line up into a real gold chart as you scroll; tap one to read it
   3. pattern cards tilt under your finger */
(function () {
  "use strict";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function progress(sec) { var r = sec.getBoundingClientRect(), span = r.height - innerHeight; return span > 0 ? clamp(-r.top / span, 0, 1) : 0; }
  function near(sec, m) { var r = sec.getBoundingClientRect(); return r.bottom > -m && r.top < innerHeight + m; }

  /* ---------- 1. the dive ---------- */
  var dive = document.getElementById("descent"), cv = document.getElementById("diveCv");
  var D = null;
  if (dive && cv) {
    var N = +cv.dataset.frames || 244, frames = new Array(N), loaded = 0, asked = false;
    var g = cv.getContext("2d"), lines = [].slice.call(dive.querySelectorAll(".dv-line")), copy = dive.querySelector(".dv-copy"),
        alt = dive.querySelector(".dv-alt b"), spd = dive.querySelector(".dv-alt em"), bar = dive.querySelector(".dv-bar i"), hint = dive.querySelector(".dv-hint");
    function src(i) { return "dive/f" + String(i + 1).padStart(3, "0") + ".webp"; }
    function load(i) { if (frames[i]) return; var im = new Image(); im.decoding = "async"; im.onload = function () { loaded++; D.dirty = true; }; im.src = src(i); frames[i] = im; }
    function askAll() {   // first every 8th frame (so scrubbing works at once), then fill in the rest
      if (asked) return; asked = true;
      for (var s = 8; s >= 1; s = s >> 1) for (var i = 0; i < N; i += s) load(i);
    }
    load(0);
    function size() { var d = Math.min(2, devicePixelRatio || 1), r = cv.getBoundingClientRect(); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); D.dirty = true; }
    function best(i) { if (frames[i] && frames[i].complete && frames[i].naturalWidth) return frames[i];
      for (var k = 1; k < N; k++) { var a = frames[i - k], b = frames[i + k]; if (a && a.complete && a.naturalWidth) return a; if (b && b.complete && b.naturalWidth) return b; } return null; }
    var cur = 0, lastT = 0, vel = 0;
    function ok(im) { return im && im.complete && im.naturalWidth; }
    function paint(im, a, W, H, zoom) {
      var s = Math.max(W / im.naturalWidth, H / im.naturalHeight) * zoom, w = im.naturalWidth * s, h = im.naturalHeight * s;
      g.globalAlpha = a; g.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
    }
    D = { dirty: true, askAll: askAll, draw: function (now) {
      var p = progress(dive), target = p * (N - 1), dt = Math.min(.05, lastT ? (now - lastT) / 1000 : .016); lastT = now;
      var prev = cur;
      cur += (target - cur) * (still ? 1 : 1 - Math.exp(-dt * 7));          // the dive glides after your finger, never jumps
      if (Math.abs(target - cur) < .002) { if (cur !== target) D.dirty = true; cur = target; }
      vel += ((cur - prev) / Math.max(dt, .001) - vel) * .15;
      if (D.dirty || Math.abs(cur - prev) > .0005) {
        var moving = Math.abs(target - cur) > .04, i = moving ? Math.floor(cur) : Math.round(cur), f = moving ? cur - i : 0;
        var A0 = ok(frames[i]) ? frames[i] : best(i), A1 = frames[i + 1];
        var W = cv.width, H = cv.height, zoom = 1.06 + .05 * Math.sin(p * Math.PI);
        if (A0) { paint(A0, 1, W, H, zoom); if (f > .01 && ok(A1)) paint(A1, f, W, H, zoom); g.globalAlpha = 1; D.dirty = false; }
      }
      copy.style.opacity = (1 - ease((p - .05) / .08)).toFixed(3);
      copy.style.transform = "translateY(" + (-ease((p - .02) / .1) * 40).toFixed(1) + "px) scale(" + (1 + ease((p - .02) / .1) * .08).toFixed(3) + ")";
      var at = [[.14, .38], [.42, .66], [.7, 1.01]];
      lines.forEach(function (el, k) { el.classList.toggle("on", p > at[k][0] && p < at[k][1]); });
      var m = 828 * (1 - cur / (N - 1)), ms = Math.abs(vel) * 828 / (N - 1);
      alt.textContent = Math.round(m) + " m";
      spd.textContent = ms > 3 ? (vel > 0 ? "↓ " : "↑ ") + Math.round(ms) + " m/s" : "";
      bar.style.height = (cur / (N - 1) * 100).toFixed(1) + "%";
      hint.style.opacity = p < .03 ? ".85" : "0";
    } };
    addEventListener("resize", size); size();
  }

  /* ---------- 2. 3D candles that build a real gold chart ---------- */
  var asec = document.getElementById("assemble"), A = null;
  var data = (typeof replays !== "undefined" && replays) || window.REPLAYS || [];
  if (asec && data.length) {
    var rep = data.filter(function (r) { return r.sym === "XAUUSD"; })[0] || data[0];
    var bars = rep.b.slice(-14), n = bars.length;
    var scene = asec.querySelector(".as-scene"), stage = asec.querySelector(".as-stage"), tip = asec.querySelector(".as-tip"),
        acopy = asec.querySelector(".as-copy"), asrc = asec.querySelector(".as-src");
    var lo = Infinity, hi = -Infinity; bars.forEach(function (b) { lo = Math.min(lo, b[2]); hi = Math.max(hi, b[1]); });
    var C = [], tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    function shade(hex, k) { var v = parseInt(hex.slice(1), 16), r = v >> 16, g2 = v >> 8 & 255, b = v & 255;
      function c(x) { return clamp(Math.round(x * k), 0, 255); } return "rgb(" + c(r) + "," + c(g2) + "," + c(b) + ")"; }
    function face(w, h, tf, col) { var f = document.createElement("div"); f.className = "f";
      f.style.cssText = "width:" + w + "px;height:" + h + "px;left:" + (-w / 2) + "px;top:" + (-h / 2) + "px;background:" + col + ";transform:" + tf; return f; }
    function build() {
      scene.innerHTML = ""; C = [];
      var W = stage.clientWidth, H = stage.clientHeight, cw = Math.min(W * .74, 700), sp = cw / n, bw = Math.max(9, sp * .62), d = bw * .9,
          ch = Math.min(H * .38, 340), y = function (v) { return (hi + lo) / 2 - v; }, k = ch / (hi - lo);
      bars.forEach(function (b, i) {
        var o = b[0], h = b[1], l = b[2], c = b[3], up = c >= o, col = up ? "#3dffb0" : "#ff6a86";
        var top = Math.max(o, c), bot = Math.min(o, c), bh = Math.max(4, (top - bot) * k), mid = (top + bot) / 2;
        var el = document.createElement("div"); el.className = "cdl"; el.setAttribute("role", "button"); el.setAttribute("aria-label", (up ? "Bullish" : "Bearish") + " candle " + (i + 1));
        el.appendChild(face(bw, bh, "translateZ(" + d / 2 + "px)", shade(col, 1)));
        el.appendChild(face(bw, bh, "rotateY(180deg) translateZ(" + d / 2 + "px)", shade(col, .55)));
        el.appendChild(face(d, bh, "rotateY(90deg) translateZ(" + bw / 2 + "px)", shade(col, .72)));
        el.appendChild(face(d, bh, "rotateY(-90deg) translateZ(" + bw / 2 + "px)", shade(col, .72)));
        el.appendChild(face(bw, d, "rotateX(90deg) translateZ(" + bh / 2 + "px)", shade(col, 1.18)));
        el.appendChild(face(bw, d, "rotateX(-90deg) translateZ(" + bh / 2 + "px)", shade(col, .45)));
        var wk = document.createElement("div"), wh = Math.max(bh, (h - l) * k), wy = (mid - (h + l) / 2) * k;
        wk.className = "wk"; wk.style.cssText = "width:2px;height:" + wh + "px;left:-1px;top:" + (wy - wh / 2) + "px";
        wk.innerHTML = '<i style="background:' + shade(col, .9) + '"></i><i style="background:' + shade(col, .7) + ';transform:rotateY(90deg)"></i>';
        el.insertBefore(wk, el.firstChild);
        scene.appendChild(el);
        var rnd = function (a, b) { return a + Math.random() * (b - a); };
        C.push({ el: el, bar: b, up: up, i: i,
          fx: -cw / 2 + sp * (i + .5), fy: y(mid) * k,
          sx: rnd(-W * .42, W * .42), sy: rnd(-H * .34, H * .26), sz: rnd(-420, 240),
          rx: rnd(-180, 180), ry: rnd(-180, 180), rz: rnd(-90, 90), ph: rnd(0, 6.28), spin: 0 });
      });
      A.dirty = true;
    }
    function tipFor(c) {
      var b = c.bar, t = new Date(rep.t + (rep.b.length - n + c.i) * 300000), dp = rep.sym === "XAUUSD" ? 2 : 5;
      var hh = String(t.getUTCHours()).padStart(2, "0") + ":" + String(t.getUTCMinutes()).padStart(2, "0");
      tip.innerHTML = "<b>" + (c.up ? "🟢 Buyers won these 5 minutes" : "🔴 Sellers won these 5 minutes") + "</b>" +
        "Opened " + b[0].toFixed(dp) + ", closed " + b[3].toFixed(dp) + ".<br>Highest " + b[1].toFixed(dp) + ", lowest " + b[2].toFixed(dp) + ".<br>" +
        "<small>Gold · " + hh + " UTC · real price</small>";
      tip.classList.add("on"); clearTimeout(tip._t); tip._t = setTimeout(function () { tip.classList.remove("on"); }, 4200);
    }
    scene.addEventListener("click", function (e) { var el = e.target.closest(".cdl"); if (!el) return;
      var c = C.filter(function (x) { return x.el === el; })[0]; if (!c) return; c.spin = performance.now(); tipFor(c); });
    stage.addEventListener("pointermove", function (e) { var r = stage.getBoundingClientRect();
      tilt.tx = ((e.clientX - r.left) / r.width - .5) * 2; tilt.ty = ((e.clientY - r.top) / r.height - .5) * 2; }, { passive: true });
    stage.addEventListener("pointerleave", function () { tilt.tx = tilt.ty = 0; });
    A = { dirty: true, draw: function (now) {
      var p = progress(asec), t = now / 1000;
      tilt.x += (tilt.tx - tilt.x) * .08; tilt.y += (tilt.ty - tilt.y) * .08;
      var line = ease((p - .1) / .55);
      scene.style.transform = "rotateX(" + (8 - tilt.y * 10 - (1 - line) * 6).toFixed(2) + "deg) rotateY(" + (lerp(-34, -6, line) + tilt.x * 16).toFixed(2) + "deg)";
      C.forEach(function (c) {
        var a = still ? (p > .3 ? 1 : 0) : ease((p - .08 - c.i * .022) / .5), fl = (1 - a);
        var bob = still ? 0 : Math.sin(t * .9 + c.ph) * 14 * fl;
        var x = lerp(c.sx, c.fx, a), y = lerp(c.sy, c.fy, a) + bob, z = lerp(c.sz, 0, a);
        var sp = c.spin ? clamp((now - c.spin) / 800, 0, 1) : 1; if (sp >= 1) c.spin = 0;
        var ry = c.ry * fl + (still ? 0 : t * 12 * fl) + ease(sp) * 360 * (c.spin ? 1 : 0);
        c.el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px," + z.toFixed(1) + "px) rotateX(" + (c.rx * fl).toFixed(1) + "deg) rotateY(" + ry.toFixed(1) + "deg) rotateZ(" + (c.rz * fl).toFixed(1) + "deg)";
      });
      var done = p > .62; acopy.classList.toggle("done", done); asrc.classList.toggle("on", done);
    } };
    build(); var bt; addEventListener("resize", function () { clearTimeout(bt); bt = setTimeout(build, 200); });
  }

  /* ---------- 3. pattern cards tilt under your finger ---------- */
  [].forEach.call(document.querySelectorAll("#deck .card"), function (card) {
    card.addEventListener("pointermove", function (e) { var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = "perspective(700px) rotateX(" + (-y * 14).toFixed(1) + "deg) rotateY(" + (x * 16).toFixed(1) + "deg) translateZ(10px)"; }, { passive: true });
    card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    card.addEventListener("pointerup", function () { card.style.transform = ""; });
  });

  /* ---------- one loop, only while a scene is on screen ---------- */
  function loop(now) {
    if (D && near(dive, innerHeight * 1.2)) D.askAll();
    if (D && near(dive, 0)) D.draw(now);
    if (A && near(asec, 0)) A.draw(now);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
