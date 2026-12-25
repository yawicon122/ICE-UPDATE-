/* Every phone gets a version it can keep smooth.
   0 the film (film.js: pictures and videos of the real 3D, always smooth) · 1 small 3D · 2 good · 3 everything.
   The first guess comes from the graphics chip, then the page measures itself, steps down when it is too slow and remembers what worked. */
const QS = location.search;
export const FULL = /[?&]full\b/.test(QS);

export function guessLevel() {
  let gpu = "", gl2 = false;
  try {
    const c = document.createElement("canvas"), gl = c.getContext("webgl2");
    if (gl) {
      gl2 = true;
      const e = gl.getExtension("WEBGL_debug_renderer_info");
      gpu = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
      const x = gl.getExtension("WEBGL_lose_context");
      if (x) x.loseContext();
    }
  } catch (e) {}
  const level = () => {
    if (FULL) return 3;
    const q = QS.match(/[?&]q=(\d)/);
    if (q) return Math.min(3, +q[1]);
    if (/[?&]lite\b/.test(QS)) return 0;
    const num = (r) => { const m = gpu.match(r); return m ? +m[1] : 0; };
    const ad = num(/Adreno[^0-9]*(\d{3})/i), ma = num(/Mali-G(\d+)/i), xc = num(/Xclipse\s*(\d+)/i);
    const mem = navigator.deviceMemory || 4, cores = navigator.hardwareConcurrency || 4;
    // iPhones only say "Apple GPU", so go by their iOS: 15 is the last one for the 6s and 7, 16 for the 8 and X
    const ios = (navigator.userAgent.match(/iP(?:hone|ad|od).*? OS (\d+)/) || [])[1];
    if (ios) return ios < 16 ? 0 : ios < 17 ? 1 : 3;
    let l = 3;
    if (/SwiftShader|llvmpipe|Mali-T|Mali-4|PowerVR.*(GE|GM|GX|SGX)|Videocore/i.test(gpu)) l = 0;
    else if (ad) l = ad >= 725 || ad === 690 ? 3 : ad >= 720 || (ad >= 630 && ad < 690) ? 2 : (ad >= 619 && ad < 630) || ad === 710 || ad === 540 ? 1 : 0;
    else if (/Immortalis/i.test(gpu)) l = 3;
    else if (ma) l = ma >= 700 ? 3 : ma >= 600 || (ma >= 76 && ma < 100) ? 2 : ma === 68 || ma === 71 || ma === 72 ? 1 : 0;
    else if (xc) l = xc >= 900 ? 3 : 2;
    else if (/PowerVR|IMG/i.test(gpu)) l = /DXT|D-Series/i.test(gpu) ? 2 : 1;
    else if (/Intel.*(HD|UHD)/i.test(gpu)) l = 1;
    if (mem <= 2 || cores <= 2) l = 0;
    else if (mem <= 3 || cores <= 4) l = Math.min(l, 1);
    return l;
  };
  return { gpu, gl2, level: level(), forced: FULL || /[?&](q=|lite)/.test(QS) };
}

const KEY = "ice3d", VER = 20;
export function remember(v) {
  try { localStorage.setItem(KEY, JSON.stringify({ v: VER, ...v })); } catch (e) {}
}
export function recall(gpu) {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || "null");
    return o && o.v === VER && o.g === gpu ? o : null;
  } catch (e) { return null; }
}

/* Keeps an even pace. steps = things that can be switched down, one after the other. */
export function createPace({ steps, start = 0, pace = 1, apple = false, onSettle }) {
  let step = 0, n = 0, hz = 60, last = 0, beat = 0, drops = 0, ok = 0, every = pace, settledAt = 0;
  const T = [], gaps = [];
  const lower = (k = 1) => { while (k-- > 0 && step < steps.length) steps[step++](); };
  lower(start);
  return {
    get step() { return step; }, get every() { return every; },
    /* true = leave this one out (screens refresh 60, 90 or 120 times a second; we draw an even share of that) */
    skip(now) {
      const d = now - (last || now); last = now;
      if (d > 0.003 && d < 0.1 && gaps.length < 90) {
        gaps.push(d);
        if (gaps.length % 30 === 0) { const q = gaps.slice().sort((a, b) => a - b)[Math.floor(gaps.length * 0.12)]; hz = q < 0.0098 ? 120 : q < 0.0131 ? 90 : 60; }
      }
      const m = Math.max(every, hz > 100 && step > 0 ? 2 : 1);
      beat = (beat + 1) % m;
      return beat !== 0;
    },
    measure(dt) {
      if (FULL) return;
      T[n++] = dt; if (n < 24) return; n = 0;
      const l = T.slice().sort((a, b) => a - b), avg = l.reduce((a, b) => a + b, 0) / l.length, mid = l[12], m = Math.max(every, hz > 100 && step > 0 ? 2 : 1), goal = m / hz;
      if (apple && l[2] > 0.0315 && l[21] < 0.0352) return;                       // an iPhone in battery saver draws 30 a second on purpose
      if (avg > Math.max(goal * 1.22, 1 / 52)) {
        ok = 0; drops++;
        if (step < steps.length) lower(mid > 0.045 ? 3 : mid > 0.028 ? 2 : 1);
        else if (m / hz < 1 / 32 && drops > 2) { every = m + 1; drops = 0; }     // a steady 30 looks smoother than a jumpy 45
      } else if (++ok >= 4) {
        ok = 0; const now = performance.now();
        if (now - settledAt > 4000) { settledAt = now; onSettle(step, every); }
      }
    }
  };
}
