/* Ice's polar bear, drawn from his picture sheets (bear-data.js, img/bear-*.webp). He melts from one picture into the next, so every move is smooth.
   Moves: cheer, wave, talk, idle, push, walk (they loop), lift, down (from 0 to 1). */
import { pic } from "./pic.js";

const D = window.BD, P_ = window.ICE_PAGE || {}, HERE = P_.img || "img/", THERE = P_.bear || "../../preview/assistant/", sheets = [];
const sheet = (i) => { return sheets[i] || (sheets[i] = pic(i < D.atlas.length ? HERE + D.atlas[i] : THERE + D.walk)); };
export const MOVE = D || { n: {}, lift: [1], down: [1], reach: 0.4, step: 0.4 }, load = (name) => D && sheet(D.f[name + 0][0]), ready = (name) => { const s = load(name); return !!s && !!s.bit; };
/* a list of numbers, read between its places */
export const at = (list, u) => { const a = Math.max(0, Math.min(1, u)) * (list.length - 1), i = Math.min(list.length - 2, Math.floor(a)); return list.length < 2 ? list[0] : list[i] + (list[i + 1] - list[i]) * (a - i); };
let mix = null;
/* x, y: where his feet stand, h: how tall he is, u: how far the move is (looping moves: 1 = once round) */
export function drawBear(g, name, u, x, y, h, { flip = 1, sx = 1, sy = 1, rot = 0, alpha = 1 } = {}) {
  if (!ready(name)) return false; const n = D.n[name], once = name === "lift" || name === "down", a = once ? Math.max(0, Math.min(1, u)) * (n - 1) : (((u % 1) + 1) % 1) * n, i = Math.min(once ? n - 2 : n - 1, Math.floor(a)), q = a - i, m = name === "cheer" || name === "push" ? Math.max(0, Math.min(1, (q - 0.32) / 0.36)) : q, A = D.f[name + i], B = D.f[name + (once ? i + 1 : (i + 1) % n)], im = sheet(A[0]).bit, k = h / D.tall[A[0]];
  const one = (c, f, o) => { c.globalAlpha = o; c.drawImage(im, f[1], f[2], f[3], f[4], -f[5] * k, -f[6] * k, f[3] * k, f[4] * k); };
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(flip * sx, sy);
  if (m < 0.04 || m > 0.96) one(g, m < 0.5 ? A : B, alpha);
  else {                                                          // two neighbouring pictures, added up on a sheet of their own, so he never gets see-through
    const s = g.getTransform ? Math.hypot(g.getTransform().b, g.getTransform().d) || 1 : 2, w = Math.ceil(h * 1.5 * s), H = Math.ceil(h * 1.62 * s); mix = mix || document.createElement("canvas"); if (mix.width < w || mix.height < H) { mix.width = Math.max(mix.width, w); mix.height = Math.max(mix.height, H); }
    const c = mix.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, w, H); c.globalCompositeOperation = "lighter"; c.setTransform(s, 0, 0, s, w / 2, H - h * 0.06 * s); one(c, A, 1 - m); one(c, B, m);
    g.globalAlpha = alpha; g.drawImage(mix, 0, 0, w, H, -w / 2 / s, -H / s + h * 0.06, w / s, H / s);
  }
  g.restore(); return true;
}
/* remembers what he was doing, so a new move grows out of the old one */
export function actor() {
  let cur = null, old = null, f = 1;
  return (g, name, u, x, y, h, dt, o = {}) => {
    if (!ready(name)) { if (cur) drawBear(g, cur.name, cur.u, x, y, h, cur.o); return; }
    if (cur && cur.name !== name) { old = cur; f = 0; } cur = { name, u, o }; f = Math.min(1, f + dt / 0.17); if (f < 1 && old) drawBear(g, old.name, old.u, x, y, h, { ...old.o, alpha: Math.min(1, (1 - f) * 2) }); drawBear(g, name, u, x, y, h, f < 1 ? { ...o, alpha: Math.min(1, f * 2) } : o);
  };
}
/* A canvas in its real size, cleared and ready to draw on. The size is remembered, asking the page for it every time costs a lot. */
const sizes = new WeakMap(), watch = window.ResizeObserver ? new ResizeObserver((l) => l.forEach((e) => { const s = sizes.get(e.target); if (s) { s[0] = e.target.clientWidth; s[1] = e.target.clientHeight; } })) : null;
const sizeOf = (c) => { if (!watch) return [c.clientWidth, c.clientHeight]; let s = sizes.get(c); if (!s) { s = [c.clientWidth, c.clientHeight]; sizes.set(c, s); watch.observe(c); } return s; };
export function fit(c, most = 3) { const d = Math.min(most, devicePixelRatio || 1), [w, h] = sizeOf(c); if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, w, h); return [g, w, h]; }
