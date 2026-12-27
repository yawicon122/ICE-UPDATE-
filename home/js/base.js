/* shared helpers for the three product-style samples: smooth scroll (Lenis + GSAP), scroll progress, a WebGL background, CSS-3D boxes */
/* small things older phones do not know yet (an iPhone 7, for example) */
(function () {
  var C = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (C && !C.roundRect)
    C.roundRect = function (x, y, w, h, r) {
      if (r && r.length) r = r[0];
      r = Math.max(0, Math.min(r || 0, Math.abs(w) / 2, Math.abs(h) / 2));
      this.moveTo(x + r, y);
      this.arcTo(x + w, y, x + w, y + h, r);
      this.arcTo(x + w, y + h, x, y + h, r);
      this.arcTo(x, y + h, x, y, r);
      this.arcTo(x, y, x + w, y, r);
      this.closePath();
      return this;
    };
})();
window.P = (() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const ease = (x) => {
    x = clamp(x, 0, 1);
    return x * x * (3 - 2 * x);
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const back = (x) => {
    x = clamp(x, 0, 1);
    const c = 1.6;
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
  };
  const $ = (id) => document.getElementById(id);

  function smooth() {
    // phones scroll by themselves, and Lenis never smooths a finger anyway; its touch listeners would only make the phone wait for the
    // page before every scroll (27 Dec 2026, Ice: "I kinda feel it lagging even for a fast phone"). So Lenis is only for the mouse wheel.
    if (still || typeof Lenis === "undefined" || matchMedia("(pointer: coarse)").matches) return null;
    const l = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      l.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => l.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const r = (t) => {
        l.raf(t);
        requestAnimationFrame(r);
      };
      requestAnimationFrame(r);
    }
    return l;
  }
  const prog = (el) => {
    const r = el.getBoundingClientRect(),
      s = r.height - innerHeight;
    return s > 0 ? clamp(-r.top / s, 0, 1) : 0;
  };

  /* full-screen fragment shader; the page gives the body, we give uV (size), uT (time), uA (story progress), uP (pointer) */
  function shader(cv, body) {
    const gl = cv.getContext("webgl", { antialias: false });
    if (!gl) {
      const f = () => {};
      f.scale = () => {};
      return f;
    }
    const mk = (t, s) => {
      const x = gl.createShader(t);
      gl.shaderSource(x, s);
      gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(x));
      return x;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(
      pr,
      mk(
        gl.FRAGMENT_SHADER,
        "precision highp float;uniform vec2 uV;uniform float uT;uniform float uA;uniform vec2 uP;uniform float uS;uniform vec3 uK;\n" + body,
      ),
    );
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      const f = () => {};
      f.scale = () => {};
      return f;
    }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const l = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    const u = (n) => gl.getUniformLocation(pr, n),
      uV = u("uV"),
      uT = u("uT"),
      uA = u("uA"),
      uP = u("uP"),
      uS = u("uS"),
      uK = u("uK");
    let q = 0.7;
    const size = () => {
      const k = Math.min(1.5, devicePixelRatio || 1) * q;
      cv.width = Math.max(2, Math.round(cv.clientWidth * k));
      cv.height = Math.max(2, Math.round(cv.clientHeight * k));
      gl.viewport(0, 0, cv.width, cv.height);
    };
    size();
    addEventListener("resize", size);
    /* draw(time, story glow, scroll speed, [tap x, tap y, seconds since the tap]) */
    const draw = (t, a, s = 0, k = null) => {
      gl.uniform2f(uV, cv.width, cv.height);
      gl.uniform1f(uT, still ? 3 : t);
      gl.uniform1f(uA, a);
      gl.uniform2f(uP, ptr.x, ptr.y);
      gl.uniform1f(uS, s);
      if (k) gl.uniform3f(uK, k[0], k[1], k[2]);
      else gl.uniform3f(uK, 0, 0, 9);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    draw.scale = (v) => {
      q = v;
      size();
    };
    return draw;
  }

  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener(
    "pointermove",
    (e) => {
      ptr.tx = e.clientX / innerWidth - 0.5;
      ptr.ty = e.clientY / innerHeight - 0.5;
    },
    { passive: true },
  );

  /* one face of a 3D box, centred on its own origin */
  const face = (w, h, tf, style = "", html = "", cls = "") =>
    `<div class="f ${cls}" style="width:${w}px;height:${h}px;left:${-w / 2}px;top:${-h / 2}px;transform:${tf};${style}">${html}</div>`;
  /* a box; F has front/back/right/left/top/bottom (or all), each [style, html, cls] */
  function box(w, h, d, F) {
    const s = (k) => F[k] || F.all || [];
    return (
      face(w, h, `translateZ(${d / 2}px)`, ...s("front")) +
      face(w, h, `rotateY(180deg) translateZ(${d / 2}px)`, ...s("back")) +
      face(d, h, `rotateY(90deg) translateZ(${w / 2}px)`, ...s("right")) +
      face(d, h, `rotateY(-90deg) translateZ(${w / 2}px)`, ...s("left")) +
      face(w, d, `rotateX(90deg) translateZ(${h / 2}px)`, ...s("top")) +
      face(w, d, `rotateX(-90deg) translateZ(${h / 2}px)`, ...s("bottom"))
    );
  }
  const gold = (a, deg) =>
    `linear-gradient(${deg}deg,hsl(41,${62 + a * 10}%,${30 + a * 26}%),hsl(44,90%,${58 + a * 14}%) 45%,hsl(39,70%,${34 + a * 20}%) 75%,hsl(45,95%,${62 + a * 12}%))`;

  const show = (id, v, dy = 16) => {
    const e = $(id);
    if (!e) return;
    e.style.opacity = v;
    e.style.transform = `translateY(${(1 - v) * dy}px)`;
  };
  const win = (p, a, b, f = 0.04) => ease(seg(p, a, a + f)) * (1 - ease(seg(p, b - f, b)));

  function loop(fn) {
    let last = 0;
    const r = (now) => {
      const q = 1 - Math.exp(-Math.min(0.05, (now - (last || now)) / 1000) * 3.7);
      last = now;
      ptr.x += (ptr.tx - ptr.x) * q;
      ptr.y += (ptr.ty - ptr.y) * q;
      fn(now / 1000);
      requestAnimationFrame(r);
    };
    requestAnimationFrame(r);
  }

  /* real gold days from the replay data (5-minute candles) */
  const goldDays = () => (typeof replays !== "undefined" ? replays : []).filter((r) => r.sym === "XAUUSD");
  const dateOf = (t) => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });

  function band() {
    const el = $("band");
    if (!el || el.children.length) return;
    el.innerHTML = `<h2 class="serif">A free trading school, <i>run from Dubai.</i></h2>
  <p>Ice Update teaches beginners to read the market step by step: candlesticks, support and resistance, and protecting their money first.</p>
  <div class="grid">
    <div class="item"><b>Daily video lessons</b><span>Short lessons with the Ice bear on Telegram, WhatsApp and social media.</span></div>
    <div class="item"><b>Free PDF guides</b><span>Candlesticks, the 15 patterns, and support and resistance.</span></div>
    <div class="item"><b>Gold and forex updates</b><span>What the market is doing today, in the free channels.</span></div>
    <div class="item"><b>Risk first</b><span>How to protect your money before you try to grow it.</span></div>
  </div>
  <div class="steps">
    <div class="step"><em>1</em><div><b>Join the free channel</b><br><span>Telegram or WhatsApp. It costs nothing.</span></div></div>
    <div class="step"><em>2</em><div><b>Learn the basics</b><br><span>Lessons and guides at your own pace.</span></div></div>
    <div class="step"><em>3</em><div><b>Practise before you risk</b><br><span>A demo account before real money.</span></div></div>
  </div>
  <div class="cta"><a class="p" href="https://t.me/iceupdate100" target="_blank" rel="noopener">Join free on Telegram</a><a class="s" href="https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P" target="_blank" rel="noopener">WhatsApp channel</a></div>
  <p class="fine">Education only, not financial advice. Trading involves risk of loss. Charts use real gold prices from 2025.</p>`;
  }

  return { still, clamp, ease, lerp, seg, back, $, smooth, prog, shader, ptr, face, box, gold, show, win, loop, goldDays, dateOf, band };
})();
