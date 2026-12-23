/* Shared by the 3 design samples (23 Dec 2026). Tools: GSAP + ScrollTrigger + SplitText, Lenis (../../studio/vendor),
   shader backgrounds ported from React Bits (LightRays, GridScan / DotGrid, SoftAurora ideas; MIT + Commons Clause, David Haz).
   Real data only: the charts use real 2025 prices from ../../preview/replays.js. */
window.IU = (function () {
  "use strict";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var links = { telegram: "https://t.me/iceupdate100", whatsapp: "https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P" };
  var brokers = [["Alchemy Markets", "alchemy-markets.png", "https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],
    ["Exness", "exness.png", "https://one.toexness.com/a/u7ri74yyki"], ["Ambitious Fincorp", "ambitious-fincorp.png", "https://trade.ambitiousfincorp.com/register?refcode=R3142067"],
    ["CPT Markets", "cpt-markets.png", "https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"], ["MH Markets", "mh-markets.png", "https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],
    ["GIFX Prime", "gifx-prime.png", "https://secure.gifxprime.com/register?refcode=G8033308"], ["Sthirix", "sthirix.png", "https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],
    ["TMGM", "tmgm.png", "https://portal.tmgm.com/register?r_code=IB1750392878A"]];
  var guides = [["Candlestick Charts Explained", "candlestick-guide", "4 pages"], ["15 Candlestick Patterns", "candlestick-patterns", "16 pages"], ["Support & Resistance", "support-and-resistance", "20 pages"]];
  var esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };

  function brokersHTML(cls) {
    return brokers.map(function (b) { return '<a class="' + (cls || "bk") + '" href="' + esc(b[2]) + '" target="_blank" rel="noopener"><img src="../../preview/logos/' + b[1] + '" alt="' + esc(b[0]) + '" loading="lazy"><span>' + esc(b[0]) + "</span></a>"; }).join("");
  }
  function guidesHTML(cls) {
    return guides.map(function (g) { return '<a class="' + (cls || "gd") + '" href="../../' + g[1] + '.pdf" target="_blank" rel="noopener"><img src="../../' + g[1] + '-thumb.jpg" alt="" loading="lazy"><span><b>' + esc(g[0]) + "</b><small>" + g[2] + " · free PDF</small></span></a>"; }).join("");
  }

  /* smooth scroll + GSAP clock */
  function motion() {
    if (typeof gsap === "undefined") return null;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    if (still || typeof Lenis === "undefined") return null;
    var lenis = new Lenis({ duration: 1.15, touchMultiplier: 1.4 });
    lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) { a.addEventListener("click", function (e) { var id = a.getAttribute("href"); if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -10 }); } }); });
    addEventListener("load", function () { ScrollTrigger.refresh(); });
    return lenis;
  }
  function splitIn(sel, opts) {
    if (typeof gsap === "undefined" || still) return;
    document.querySelectorAll(sel).forEach(function (h, i) {
      var s = new SplitText(h, { type: "words,chars", charsClass: "ch" });
      gsap.from(s.chars, Object.assign({ yPercent: 110, opacity: 0, duration: .8, stagger: .02, ease: "power3.out" },
        opts && opts.now && i === 0 ? { delay: .15 } : { scrollTrigger: { trigger: h, start: "top 86%" } }, (opts && opts.from) || {}));
    });
  }

  /* a full-screen shader background: frag gets uView, uTime, uPointer (0..1), uTouch */
  function shader(cv, frag, fallback) {
    var gl = cv && cv.getContext("webgl", { antialias: false });
    if (!gl) { if (cv) cv.style.background = fallback || "#000"; return; }
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, "precision highp float;uniform vec2 uView;uniform float uTime;uniform vec2 uPointer;uniform float uTouch;\n" + frag));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); cv.style.background = fallback || "#000"; return; }
    gl.useProgram(pr);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var l = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ["uView", "uTime", "uPointer", "uTouch"].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
    var P = { x: .5, y: .5, tx: .5, ty: .5, t: 0 }, vis = true, t0 = performance.now();
    function size() { var d = Math.min(1.5, devicePixelRatio || 1) * .7; cv.width = Math.max(2, Math.round(cv.clientWidth * d)); cv.height = Math.max(2, Math.round(cv.clientHeight * d)); gl.viewport(0, 0, cv.width, cv.height); }
    size(); addEventListener("resize", size);
    (cv.parentElement || document).addEventListener("pointermove", function (e) { var r = cv.getBoundingClientRect(); P.tx = (e.clientX - r.left) / r.width; P.ty = 1 - (e.clientY - r.top) / r.height; P.t = 1; }, { passive: true });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(cv);
    (function f(now) {
      if (vis) { P.x += (P.tx - P.x) * .06; P.y += (P.ty - P.y) * .06; P.t *= .985;
        gl.uniform2f(U.uView, cv.width, cv.height); gl.uniform1f(U.uTime, still ? 2 : (now - t0) / 1000); gl.uniform2f(U.uPointer, P.x, P.y); gl.uniform1f(U.uTouch, P.t);
        gl.drawArrays(gl.TRIANGLES, 0, 3); }
      requestAnimationFrame(f);
    })(t0);
  }

  /* a real candle chart in an <svg>: returns {groups, line, rep} so a page can animate it */
  function chart(svg, opts) {
    opts = opts || {};
    var data = (typeof replays !== "undefined" && replays) || [];
    var rep = data.filter(function (r) { return r.sym === (opts.sym || "XAUUSD"); })[opts.pick || 0] || data[0];
    if (!svg || !rep) return null;
    var b = rep.b.slice(0, opts.count || rep.b.length), lo = Infinity, hi = -Infinity; b.forEach(function (k) { lo = Math.min(lo, k[2]); hi = Math.max(hi, k[1]); });
    var W = opts.w || 360, H = opts.h || 200, n = b.length, cw = W / n, pad = (hi - lo) * .08, NS = "http://www.w3.org/2000/svg", G = [], pts = [];
    svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("preserveAspectRatio", "none");
    function y(v) { return H - (v - lo + pad) / (hi - lo + 2 * pad) * H; }
    if (opts.grid) for (var g = 1; g < 4; g++) { var gl_ = document.createElementNS(NS, "line"); gl_.setAttribute("x1", 0); gl_.setAttribute("x2", W); gl_.setAttribute("y1", H * g / 4); gl_.setAttribute("y2", H * g / 4); gl_.setAttribute("stroke", opts.grid); svg.appendChild(gl_); }
    b.forEach(function (k, i) {
      var up = k[3] >= k[0], col = up ? (opts.up || "#3dffb0") : (opts.down || "#ff6a86"), x = i * cw + cw / 2, grp = document.createElementNS(NS, "g");
      var wk = document.createElementNS(NS, "line"); wk.setAttribute("x1", x); wk.setAttribute("x2", x); wk.setAttribute("y1", y(k[1])); wk.setAttribute("y2", y(k[2])); wk.setAttribute("stroke", col); wk.setAttribute("stroke-width", 1);
      var t = y(Math.max(k[0], k[3])), bt = y(Math.min(k[0], k[3])), r = document.createElementNS(NS, "rect");
      r.setAttribute("x", x - cw * .32); r.setAttribute("y", t); r.setAttribute("width", cw * .64); r.setAttribute("height", Math.max(1.2, bt - t)); r.setAttribute("fill", col); r.setAttribute("rx", .8);
      grp.appendChild(wk); grp.appendChild(r); grp.style.transformOrigin = x + "px " + ((t + bt) / 2) + "px"; grp.style.transformBox = "view-box";
      svg.appendChild(grp); G.push(grp); pts.push(x.toFixed(1) + "," + y(k[3]).toFixed(1));
    });
    var line = null;
    if (opts.line) { line = document.createElementNS(NS, "polyline"); line.setAttribute("points", pts.join(" ")); line.setAttribute("fill", "none"); line.setAttribute("stroke", opts.line); line.setAttribute("stroke-width", 1.4); svg.appendChild(line); }
    return { groups: G, line: line, rep: rep, bars: b };
  }
  function dateOf(rep) { return new Date(rep.t).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }); }

  /* the visitor counter (same as iceupdate.com): Ice HQ shows each sample by its own address */
  (function counter() {
    var U = "https://ice-autopost.nanayawasmahannan.workers.dev/t", v = "", n = 0;
    try { v = localStorage.getItem("iu_vid"); if (!v) { v = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("iu_vid", v); n = 1; } } catch (e) { v = v || Math.random().toString(36).slice(2); }
    var me = false; try { me = localStorage.getItem("iu-owner") === "1"; } catch (e) {}
    function stat(e, d) { if (me) return; try { var b = JSON.stringify({ e: e || "view", p: location.pathname, r: document.referrer, q: location.search, v: v, n: n, h: location.hostname, d: d, w: navigator.webdriver ? 1 : 0, z: (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (_) { return ""; } })() });
      if (navigator.sendBeacon && navigator.sendBeacon(U, b)) return; fetch(U, { method: "POST", body: b, keepalive: true, mode: "no-cors" }); } catch (e) {} }
    stat("view");
    var on = !document.hidden, last = Date.now(), ms = 0, sent = 0, tk = function () { var t = Date.now(); if (on) ms += t - last; last = t; }, fl = function () { tk(); var s = Math.floor(ms / 1000); if (s - sent >= 1) { stat("time", s - sent); sent = s; } };
    document.addEventListener("visibilitychange", function () { tk(); on = !document.hidden; if (!on) fl(); }); addEventListener("pagehide", fl); setInterval(function () { if (!document.hidden) fl(); }, 30000);
    var acted = 0, act = function () { if (acted) return; acted = 1; stat("act"); }; ["pointerdown", "touchstart", "keydown", "wheel"].forEach(function (t) { addEventListener(t, act, { passive: true, once: true }); });
  })();

  return { still: still, links: links, brokersHTML: brokersHTML, guidesHTML: guidesHTML, motion: motion, splitIn: splitIn, shader: shader, chart: chart, dateOf: dateOf };
})();
