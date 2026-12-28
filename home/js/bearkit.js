/* Ice's polar bear. Every phone that can draws him live (bearlive.js); the others show him from his picture sheets (bear-data.js, img/bear-*.webp).
   Moves that loop: cheer (a jump), wave, talk, idle, push, walk. Moves that go from 0 to 1: lift, down (pushed down), flop (falls and lies flat), and wavein, talkin, pushin, liftin (from standing into that move). */
import { live, paint } from "./bearlive.js";
import { pic } from "./pic.js";

const D = window.BD2, P_ = window.ICE_PAGE || {}, HERE = P_.img || "img/", THERE = P_.bear || "/preview/assistant/", sheets = [];
const sheet = (i) => { return sheets[i] || (sheets[i] = pic(i < D.atlas.length ? HERE + D.atlas[i] : THERE + D.walk)); };
export const MOVE = D || { n: {}, once: [], lift: [1], down: [1], flop: [1], reach: 0.4, step: 0.4 }, load = (name) => D && live(name) === null ? sheet(D.f[name + 0][0]) : null, ready = (name) => { const l = live(name); if (l !== null) return l; const s = load(name); return !!s && !!s.bit; };
/* how far one round of his walk goes (1 = his height) */
export const stride = () => live("walk") ? 0.376 : MOVE.step;
/* a list of numbers, read between its places */
export const at = (list, u) => { const a = Math.max(0, Math.min(1, u)) * (list.length - 1), i = Math.min(list.length - 2, Math.floor(a)); return list.length < 2 ? list[0] : list[i] + (list[i + 1] - list[i]) * (a - i); };
let mix = null;
/* x, y: where his feet stand, h: how tall he is, u: how far the move is (looping moves: 1 = once round) */
export function drawBear(g, name, u, x, y, h, o = {}) {
  if (!ready(name)) return false; if (live(name)) return paint(g, name, u, x, y, h, g.px || 1, o); const { flip = 1, sx = 1, sy = 1, alpha = 1 } = o, n = D.n[name], once = D.once.includes(name), a = once ? Math.max(0, Math.min(1, u)) * (n - 1) : (((u % 1) + 1) % 1) * n, i = Math.min(once ? n - 2 : n - 1, Math.floor(a)), q = a - i, m = name === "idle" || name === "walk" ? q : q < 0.5 ? 0 : 1,          // breathing melts; every other move has a picture for every moment instead, so an arm is never half there
     A = D.f[name + i], B = D.f[name + (once ? i + 1 : (i + 1) % n)], im = sheet(A[0]).bit, k = h / D.tall[A[0]];
  const one = (c, f, o) => { c.globalAlpha = o; c.drawImage(im, f[1], f[2], f[3], f[4], -f[5] * k, -f[6] * k, f[3] * k, f[4] * k); };
  g.save(); g.translate(x, y); g.scale(flip * sx, sy);
  if (m < 0.04 || m > 0.96) one(g, m < 0.5 ? A : B, alpha);
  else {                                                          // two neighbouring pictures, added up on a sheet of their own, so he never gets see-through
    const s = g.getTransform ? Math.hypot(g.getTransform().b, g.getTransform().d) || 1 : 2, w = Math.ceil(h * 1.5 * s), H = Math.ceil(h * 1.62 * s); mix = mix || document.createElement("canvas"); if (mix.width < w || mix.height < H) { mix.width = Math.max(mix.width, w); mix.height = Math.max(mix.height, H); }
    const c = mix.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, w, H); c.globalCompositeOperation = "lighter"; c.setTransform(s, 0, 0, s, w / 2, H - h * 0.06 * s); one(c, A, 1 - m); one(c, B, m);
    g.globalAlpha = alpha; g.drawImage(mix, 0, 0, w, H, -w / 2 / s, -H / s + h * 0.06, w / s, H / s);
  }
  g.restore(); return true;
}
/* An actor: only say what he has to do. Every move starts and ends where he stands with his arms down, so he goes from one to the next like a real body: nothing jumps, no arm fades away.
   loops: how many rounds of this move are done. */
const PACE = { cheer: 1 / 0.98, wave: 1 / 1.7, talk: 1 / 3, idle: 1 / 3.2, push: 1.3 }, WAY = { wave: 0.28, talk: 0.24, push: 0.32 };
export function actor() {
  let now = null, u = 0, w = 1, off = false;
  const start = (m) => { now = m; u = 0; off = false; w = WAY[m] ? 0 : 1; };
  return {
    get now() { return now; }, get u() { return u; }, get loops() { return Math.floor(u); },
    draw(g, want, x, y, h, dt, o) {
      if (!ready(want) && !now) return; if (!now) { start(want); if (want === "push") w = 1; } if (want !== now && ready(want)) off = true; else if (want === now) off = false;
      if (!off) { if (w < 1) w = Math.min(1, w + dt / WAY[now]); else u += dt * PACE[now]; }
      else if (!WAY[now]) { const b = u; u += dt * PACE[now]; if (now === "idle" || Math.floor(u) > Math.floor(b)) start(want); }                        // a jump is always finished first
      else if (w === 1 && u % 0.5 > 1e-6) { const b = u; u += dt * PACE[now] * 2.2; if (Math.floor(u * 2) > Math.floor(b * 2)) u = Math.floor(u * 2) / 2; }        // to the point where the arm can go down
      else { w -= dt / (WAY[now] * 0.85); if (w <= 0) start(want); }
      if (w < 1) drawBear(g, now + "in", w, x, y, h, o); else drawBear(g, now, u, x, y, h, o);
    }
  };
}
/* A canvas in its real size, cleared and ready to draw on. The size is remembered, asking the page for it every time costs a lot. */
const sizes = new WeakMap(), watch = window.ResizeObserver ? new ResizeObserver((l) => l.forEach((e) => { const s = sizes.get(e.target); if (s) { s[0] = e.target.clientWidth; s[1] = e.target.clientHeight; } })) : null;
const sizeOf = (c) => { if (!watch) return [c.clientWidth, c.clientHeight]; let s = sizes.get(c); if (!s) { s = [c.clientWidth, c.clientHeight]; sizes.set(c, s); watch.observe(c); } return s; };
const touchScreen = matchMedia("(pointer: coarse)").matches;
export function fit(c, most = 3) {
  const [w, h] = sizeOf(c);
  // Keep small sprites sharp and cap the area of each large backing canvas.
  const d = Math.min(most, devicePixelRatio || 1, Math.max(1, Math.sqrt((touchScreen ? 440000 : 1100000) / Math.max(1, w*h))));
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext("2d"); g.px = d; g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, w, h); return [g, w, h]; }
