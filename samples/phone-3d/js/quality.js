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

const KEY = "ice3d", VER = 21;
export function remember(v) {
  try { localStorage.setItem(KEY, JSON.stringify({ v: VER, t: Date.now(), ...v })); } catch (e) {}
}
export function recall(gpu) {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || "null");
    return o && o.v === VER && o.g === gpu && Date.now() - o.t < 3 * 864e5 ? o : null;                     // after three days it is measured again
  } catch (e) { return null; }
}

/* Keeps an even pace. rungs = how many quality levels the picture has (0 is the best), set(i) switches to one.
   A single hiccup changes nothing; only a picture that stays slow goes one down, and after some good seconds it tries to go up again. */
export function createPace({ rungs, start = 0, pace = 1, apple = false, set, onSettle }) {
  let step = start, n = 0, hz = 60, last = 0, beat = 0, bad = 0, ok = 0, every = pace, settledAt = 0, tries = start > 0 ? 1 : 2, best = 0, hold = 0;
  const T = [], gaps = [], last_ = rungs - 1, go = (i) => { step = Math.max(0, Math.min(last_, i)); set(step); bad = ok = 0; n = 0; };
  if (start) go(start);
  return {
    get step() { return step; }, get every() { return every; }, get lowest() { return step >= last_; }, go,
    /* true = leave this one out (screens refresh 60, 90 or 120 times a second; we draw an even share of that) */
    skip(now) {
      const d = now - (last || now); last = now;
      if (d > 0.003 && d < 0.1 && gaps.length < 90) {
        gaps.push(d);
        if (gaps.length % 30 === 0) { const q = gaps.slice().sort((a, b) => a - b)[Math.floor(gaps.length * 0.12)]; hz = q < 0.0098 ? 120 : q < 0.0131 ? 90 : 60; }
      }
      beat = (beat + 1) % every;
      return beat !== 0;
    },
    measure(dt) {
      if (FULL) return;
      T[n++] = dt; if (n < 30) return; n = 0;
      const l = T.slice(0, 30).sort((a, b) => a - b), avg = l.slice(0, 26).reduce((a, b) => a + b, 0) / 26, goal = every / hz, now = performance.now();          // the four slowest do not count: a hiccup is not a slow phone
      if (apple && l[2] > 0.0315 && l[25] < 0.0352) return;                       // an iPhone in battery saver draws 30 a second on purpose
      if (hz > 100 && every === 1 && avg > 0.0095) { every = 2; return; }          // cannot hold 120: an even 60 looks better than a jumpy 90
      if (avg > Math.max(goal * 1.22, 1 / 53)) {
        ok = 0; if (++bad < 2 && avg < 0.036) return;
        if (step < last_) { best = Math.max(best, step + 1); go(step + (avg > 0.045 ? 3 : avg > 0.028 ? 2 : 1)); hold = now + 9000; }
        else if (every / hz < 1 / 32 && bad > 2) { every++; bad = 0; }              // a steady 30 looks smoother than a jumpy 45
      } else {
        bad = 0; if (++ok < 8) return; ok = 0;
        if (step > 0 && tries > 0 && now > hold) { tries--; go(step - 1); hold = now + 9000; return; }
        if (now - settledAt > 4000) { settledAt = now; onSettle(step, every); }
      }
    }
  };
}
