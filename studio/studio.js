/* Ice Update · studio sample (23 Dec 2026). Built with the three GitHub tools from the TikTok Ice sent:
   GSAP (+ ScrollTrigger, SplitText) for the motion, Lenis for the smooth scroll, and two effects ported from React Bits
   (the Silk background and ClickSpark). The chart uses real 2025 gold prices (../preview/replays.js). */
(function () {
  "use strict";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasG = typeof gsap !== "undefined";
  if (hasG) gsap.registerPlugin(ScrollTrigger, SplitText);

  /* ---------- Lenis smooth scroll, driven by GSAP's clock so ScrollTrigger stays in step ---------- */
  var lenis = null;
  if (!still && typeof Lenis !== "undefined") {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 });
    if (hasG) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); }
    else { (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0); }
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) { var id = a.getAttribute("href"); if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -10 }); } });
    });
  }

  /* ---------- Silk background (ported from React Bits' Silk shader, simplified to one pass) ---------- */
  (function silk() {
    var cv = document.getElementById("silk"); if (!cv) return;
    var gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) { cv.style.background = "radial-gradient(120% 80% at 70% 20%,#1f6fd1,#071a33 60%,#030a14)"; return; }
    var VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
    var FS = "precision highp float;uniform vec2 uView;uniform float uTime;uniform vec2 uPointer;uniform float uTouch;" +
      "const float e=2.71828182845904523536;" +
      "float noise(vec2 c){vec2 r=(e*sin(e*c));return fract(r.x*r.y*(1.+c.x));}" +
      "vec2 rot(vec2 uv,float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c)*uv;}" +
      "void main(){vec2 vUv=gl_FragCoord.xy/uView;vec2 asp=vec2(uView.x/uView.y,1.);" +
      "vec2 off=(vUv-uPointer)*asp;vUv-=0.04*uTouch*off*exp(-dot(off,off)*6.);" +
      "float scale=1.1;vec2 uv=rot(vUv*scale,0.35);vec2 tex=uv*scale;float t=uTime*1.4;" +
      "tex.y+=0.03*sin(8.*tex.x-t);" +
      "float pat=0.6+0.4*sin(5.*(tex.x+tex.y+cos(3.*tex.x+5.*tex.y)+0.02*t)+sin(20.*(tex.x+tex.y-0.1*t)));" +
      "vec3 base=vec3(0.16,0.45,0.95);vec3 deep=vec3(0.01,0.04,0.09);" +
      "vec3 col=mix(deep,base,pow(pat,2.2))+vec3(0.55,0.85,1.)*pow(pat,9.)*0.55;" +
      "col-=noise(gl_FragCoord.xy)/18.;gl_FragColor=vec4(col,1.);}";
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.style.background = "#071a33"; return; }
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uV = gl.getUniformLocation(pr, "uView"), uT = gl.getUniformLocation(pr, "uTime"), uP = gl.getUniformLocation(pr, "uPointer"), uTo = gl.getUniformLocation(pr, "uTouch");
    var ptr = { x: .5, y: .5, tx: .5, ty: .5, touch: 0 }, t0 = performance.now(), visible = true;
    function size() { var d = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(cv.clientWidth * d * .75); cv.height = Math.round(cv.clientHeight * d * .75); gl.viewport(0, 0, cv.width, cv.height); }
    size(); addEventListener("resize", size);
    cv.parentElement.addEventListener("pointermove", function (e) { var r = cv.getBoundingClientRect(); ptr.tx = (e.clientX - r.left) / r.width; ptr.ty = 1 - (e.clientY - r.top) / r.height; ptr.touch = 1; }, { passive: true });
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(cv);
    (function frame(now) {
      if (visible) {
        ptr.x += (ptr.tx - ptr.x) * .06; ptr.y += (ptr.ty - ptr.y) * .06; ptr.touch *= .985;
        gl.uniform2f(uV, cv.width, cv.height); gl.uniform1f(uT, still ? 0 : (now - t0) / 1000); gl.uniform2f(uP, ptr.x, ptr.y); gl.uniform1f(uTo, ptr.touch);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      requestAnimationFrame(frame);
    })(t0);
  })();

  /* ---------- ClickSpark (ported from React Bits): little sparks wherever you tap ---------- */
  (function sparks() {
    var cv = document.getElementById("sparks"), g = cv.getContext("2d"), S = [], run = false;
    function size() { var d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; g.setTransform(d, 0, 0, d, 0, 0); }
    size(); addEventListener("resize", size);
    addEventListener("pointerdown", function (e) {
      if (still) return; var now = performance.now();
      for (var i = 0; i < 8; i++) S.push({ x: e.clientX, y: e.clientY, a: (2 * Math.PI * i) / 8, t: now });
      if (!run) { run = true; requestAnimationFrame(draw); }
    }, { passive: true });
    function draw(now) {
      g.clearRect(0, 0, innerWidth, innerHeight);
      S = S.filter(function (s) {
        var p = (now - s.t) / 420; if (p >= 1) return false;
        var e = p * (2 - p), d = e * 26, l = 12 * (1 - e);
        g.strokeStyle = "rgba(156,236,255," + (1 - p) + ")"; g.lineWidth = 2;
        g.beginPath(); g.moveTo(s.x + d * Math.cos(s.a), s.y + d * Math.sin(s.a)); g.lineTo(s.x + (d + l) * Math.cos(s.a), s.y + (d + l) * Math.sin(s.a)); g.stroke();
        return true;
      });
      if (S.length) requestAnimationFrame(draw); else { run = false; g.clearRect(0, 0, innerWidth, innerHeight); }
    }
  })();

  /* ---------- the real gold chart ---------- */
  var data = (typeof replays !== "undefined" && replays) || [];
  var gsvg = document.getElementById("goldSvg"), candles = [], line = null;
  (function chart() {
    var rep = data.filter(function (r) { return r.sym === "XAUUSD"; })[0]; if (!rep || !gsvg) return;
    var b = rep.b, lo = Infinity, hi = -Infinity; b.forEach(function (k) { lo = Math.min(lo, k[2]); hi = Math.max(hi, k[1]); });
    var W = 360, H = 200, n = b.length, cw = W / n, pad = (hi - lo) * .08;
    function y(v) { return H - (v - lo + pad) / (hi - lo + 2 * pad) * H; }
    var NS = "http://www.w3.org/2000/svg", pts = [];
    for (var gy = 1; gy < 4; gy++) { var l = document.createElementNS(NS, "line"); l.setAttribute("x1", 0); l.setAttribute("x2", W); l.setAttribute("y1", H * gy / 4); l.setAttribute("y2", H * gy / 4); l.setAttribute("stroke", "#ffffff12"); gsvg.appendChild(l); }
    b.forEach(function (k, i) {
      var up = k[3] >= k[0], col = up ? "#3dffb0" : "#ff6a86", x = i * cw + cw / 2, grp = document.createElementNS(NS, "g");
      var wk = document.createElementNS(NS, "line"); wk.setAttribute("x1", x); wk.setAttribute("x2", x); wk.setAttribute("y1", y(k[1])); wk.setAttribute("y2", y(k[2])); wk.setAttribute("stroke", col); wk.setAttribute("stroke-width", 1);
      var t = y(Math.max(k[0], k[3])), bt = y(Math.min(k[0], k[3])), r = document.createElementNS(NS, "rect");
      r.setAttribute("x", x - cw * .32); r.setAttribute("y", t); r.setAttribute("width", cw * .64); r.setAttribute("height", Math.max(1.2, bt - t)); r.setAttribute("fill", col); r.setAttribute("rx", .8);
      grp.appendChild(wk); grp.appendChild(r); grp.style.transformOrigin = x + "px " + ((t + bt) / 2) + "px"; grp.style.transformBox = "view-box";
      gsvg.appendChild(grp); candles.push(grp); pts.push(x + "," + y(k[3]).toFixed(1));
    });
    line = document.createElementNS(NS, "polyline"); line.setAttribute("points", pts.join(" ")); line.setAttribute("fill", "none"); line.setAttribute("stroke", "#9becff"); line.setAttribute("stroke-width", 1.4); line.setAttribute("stroke-opacity", .55);
    gsvg.appendChild(line);
    var d = new Date(rep.t);
    document.getElementById("goldSrc").textContent = "Real gold prices · " + d.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) + " · 5-minute candles";
  })();

  /* ---------- the patterns ---------- */
  var PATS = [
    { n: "Hammer", tag: "up", d: "A long lower wick: sellers pushed price down, buyers pushed it all the way back. Often seen at a floor.", c: [[60, 62, 30, 61]] },
    { n: "Shooting star", tag: "down", d: "A long upper wick: buyers tried, sellers slammed it back down. Often seen at a ceiling.", c: [[40, 72, 38, 39]] },
    { n: "Doji", tag: "flat", d: "Open and close almost the same: buyers and sellers are tied. The market is deciding.", c: [[50, 66, 34, 50.6]] },
    { n: "Bullish engulfing", tag: "up", d: "A green candle swallows the red one before it. Buyers took over.", c: [[56, 58, 46, 48], [46, 66, 44, 64]] },
    { n: "Bearish engulfing", tag: "down", d: "A red candle swallows the green one before it. Sellers took over.", c: [[44, 54, 42, 52], [54, 56, 34, 36]] },
    { n: "Marubozu", tag: "up", d: "No wicks at all: one side was in control from the first second to the last.", c: [[34, 68, 34, 68]] }
  ];
  (function patterns() {
    var tr = document.getElementById("hzTrack"); if (!tr) return;
    PATS.forEach(function (p) {
      var w = 160, h = 90, svg = '<svg viewBox="0 0 ' + w + " " + h + '" aria-hidden="true">', n = p.c.length;
      p.c.forEach(function (k, i) {
        var o = k[0], hi = k[1], lo = k[2], c = k[3], up = c >= o, col = up ? "#3dffb0" : "#ff6a86", x = w / 2 + (i - (n - 1) / 2) * 30;
        var Y = function (v) { return h - 6 - (v - 25) / 50 * (h - 12); };
        svg += '<line x1="' + x + '" x2="' + x + '" y1="' + Y(hi) + '" y2="' + Y(lo) + '" stroke="' + col + '" stroke-width="2"/>';
        svg += '<rect x="' + (x - 9) + '" y="' + Y(Math.max(o, c)) + '" width="18" height="' + Math.max(2, Y(Math.min(o, c)) - Y(Math.max(o, c))) + '" rx="2" fill="' + col + '"/>';
      });
      svg += "</svg>";
      var el = document.createElement("article"); el.className = "pat";
      el.innerHTML = svg + "<b>" + p.n + "</b><span>" + p.d + '</span><em class="tag ' + p.tag + '">' + (p.tag === "up" ? "BUYERS" : p.tag === "down" ? "SELLERS" : "UNDECIDED") + "</em>";
      tr.appendChild(el);
    });
  })();

  /* ---------- brokers belt ---------- */
  (function belt() {
    var B = [["Alchemy Markets", "alchemy-markets.png", "https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],
      ["Exness", "exness.png", "https://one.toexness.com/a/u7ri74yyki"], ["Ambitious Fincorp", "ambitious-fincorp.png", "https://trade.ambitiousfincorp.com/register?refcode=R3142067"],
      ["CPT Markets", "cpt-markets.png", "https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"], ["MH Markets", "mh-markets.png", "https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],
      ["GIFX Prime", "gifx-prime.png", "https://secure.gifxprime.com/register?refcode=G8033308"], ["Sthirix", "sthirix.png", "https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],
      ["TMGM", "tmgm.png", "https://portal.tmgm.com/register?r_code=IB1750392878A"]];
    var el = document.getElementById("belt"), h = "";
    for (var r = 0; r < 2; r++) B.forEach(function (x) { h += '<a href="' + x[2].replace(/&/g, "&amp;") + '" target="_blank" rel="noopener"' + (r ? ' aria-hidden="true" tabindex="-1"' : "") + '><img src="../preview/logos/' + x[1] + '" alt="' + (r ? "" : x[0]) + '" loading="lazy"></a>'; });
    el.innerHTML = h;
    if (hasG && !still) gsap.to(el, { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
  })();

  /* ---------- tilt + magnet ---------- */
  document.querySelectorAll(".tilt").forEach(function (c) {
    c.addEventListener("pointermove", function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      if (hasG) gsap.to(c, { rotateY: x * 14, rotateX: -y * 12, z: 10, duration: .4, ease: "power2.out" }); }, { passive: true });
    c.addEventListener("pointerleave", function () { if (hasG) gsap.to(c, { rotateY: 0, rotateX: 0, z: 0, duration: .6, ease: "elastic.out(1,.5)" }); });
  });
  if (hasG && matchMedia("(hover: hover)").matches) document.querySelectorAll(".magnet").forEach(function (m) {
    m.addEventListener("pointermove", function (e) { var r = m.getBoundingClientRect(); gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .3 }); });
    m.addEventListener("pointerleave", function () { gsap.to(m, { x: 0, y: 0, duration: .6, ease: "elastic.out(1,.4)" }); });
  });

  if (!hasG) return;
  if (still) { document.querySelectorAll(".st").forEach(function (s) { s.classList.add("on"); }); return; }

  /* ---------- the motion (GSAP + ScrollTrigger + SplitText) ---------- */
  var h1 = document.querySelector("h1.split");
  if (h1) { var sp = new SplitText(h1, { type: "words,chars", charsClass: "ch" });
    gsap.from(sp.chars, { yPercent: 120, rotate: 8, opacity: 0, duration: 1.1, stagger: .035, ease: "power4.out", delay: .15 }); }
  gsap.from(".hero .reveal-up", { y: 28, opacity: 0, duration: .9, stagger: .12, ease: "power3.out", delay: .55 });
  document.querySelectorAll("h2.split").forEach(function (h) {
    var s = new SplitText(h, { type: "words,chars", charsClass: "ch" });
    gsap.from(s.chars, { yPercent: 100, opacity: 0, duration: .8, stagger: .02, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 85%" } });
  });
  ScrollTrigger.batch(".fade", { start: "top 88%", onEnter: function (els) { gsap.from(els, { y: 34, opacity: 0, duration: .8, stagger: .12, ease: "power3.out" }); } });
  gsap.from(".cards .card", { y: 70, rotateX: 22, opacity: 0, duration: 1, stagger: .1, ease: "power3.out", scrollTrigger: { trigger: ".cards", start: "top 85%" } });
  gsap.from(".guides .guide", { y: 50, opacity: 0, duration: .8, stagger: .1, ease: "power3.out", scrollTrigger: { trigger: ".guides", start: "top 88%" } });
  gsap.to(".hero-in", { yPercent: -18, opacity: .2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // the gold chart draws itself as you scroll (the section is sticky; ScrollTrigger reads its progress)
  if (candles.length) {
    gsap.set(candles, { opacity: 0, scaleY: 0 });
    var len = line.getTotalLength ? line.getTotalLength() : 1000; line.style.strokeDasharray = len; line.style.strokeDashoffset = len;
    var steps = document.querySelectorAll(".st");
    ScrollTrigger.create({ trigger: "#chart", start: "top top", end: "bottom bottom", scrub: .6, onUpdate: function (self) {
      var p = self.progress, k = Math.floor(p * 1.25 * candles.length);
      candles.forEach(function (c, i) { var on = i < k; if (c._on !== on) { c._on = on; gsap.to(c, { opacity: on ? 1 : 0, scaleY: on ? 1 : 0, duration: .35, ease: on ? "back.out(2)" : "power2.in" }); } });
      line.style.strokeDashoffset = len * (1 - Math.min(1, p * 1.25));
      var si = p < .34 ? 0 : p < .67 ? 1 : 2; steps.forEach(function (s, i) { s.classList.toggle("on", i === si); });
    } });
  }
  // the patterns slide sideways while you scroll down
  var tr = document.getElementById("hzTrack");
  if (tr) {
    var dist = function () { return Math.max(0, tr.scrollWidth - innerWidth); };
    gsap.to(tr, { x: function () { return -dist(); }, ease: "none",
      scrollTrigger: { trigger: "#patterns", start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: .8, invalidateOnRefresh: true } });
    gsap.from(".pat", { scale: .9, opacity: 0, duration: .6, stagger: .08, scrollTrigger: { trigger: "#patterns", start: "top 70%" } });
  }
  addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
