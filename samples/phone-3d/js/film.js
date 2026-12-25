/* The same story for phones that cannot draw the 3D themselves, recorded from the real 3D scene (img/film/):
   a video of the world (the Earth turns, the water moves), and on top of it the phone, cut out, one picture for every place in the scroll.
   The trade that plays by itself is a video too (trade.mp4), so an old phone shows the real win: the lightning, the coins, the money.
   The phone floats, and its mirror image in the water, the fire, lightning, coins, sparks and broker cards are drawn live, so nothing ever stands still.
   To stay light it is made of layers: the videos, "back" (soft things: fire, glow, mirror image, far lightning), "cut" (the phone, sharp; it only moves, it is not drawn again), and the page's canvas in front (coins, money, sparks, near lightning, cards). */
import BOLTS from "./bolts-data.js";
import { AT, clamp, lerp, seg, ease, spring } from "./story.js";
import { FILM } from "./film-data.js";
import { createMoney } from "./money.js";
import { pic } from "./pic.js";

const R = Math.random, GLOW = [[13, 0.05], [8, 0.07], [4.5, 0.12]];
function parse(data) {                                          // the lightning shapes: [[x, y, when, brightness], ...] per branch
  const raw = atob(data), by = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) by[i] = raw.charCodeAt(i);
  const d = new DataView(by.buffer); let o = 0; const u = () => { const v = d.getUint16(o, true); o += 2; return v; }, T = [];
  for (let n = u(); n > 0; n--) { const P = []; for (let k = u(); k > 0; k--) { const m = u(), L = []; let b = 0; for (let i = 0; i < m; i++) { const q = d.getUint8(o + 5) / 255; b = Math.max(b, q); L.push(d.getInt16(o, true) / 20000, d.getInt16(o + 2, true) / 20000); o += 6; } if (b > 0.09) P.push([b, L]); } T.push(P); }
  return T;
}

export async function createFilm({ canvas, img, logos, brokers, still, onEvent, pack }) {                     // pack: all pictures in one file (only for a stand-alone copy)
  const front = canvas.getContext("2d"), dir = img + "film/", TREES = parse(BOLTS), view = canvas.parentNode; let g = front;
  let W = 360, H = 640, D = 1, B1 = 1, shape = null, F = null, ox = 0, oy = 0, sc = 1, cur = -1, alpha = 0, vidOn = !still;
  const ok = (i) => !!i && i.ok;
  const cards = brokers.map(([, f, url]) => ({ im: pic(logos + f + ".jpg"), url })), money = createMoney(img), blaze = pic(dir + "fire.webp");

  /* ---------- the two short videos: the blast, then the phone floating ---------- */
  const mk = () => { const v = document.createElement("video"); v.muted = true; v.playsInline = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.preload = "auto"; v.className = "vid"; view.insertBefore(v, canvas); return v; };
  const intro = still ? null : mk(), loop = still ? null : mk(), world = mk(), trade = still ? null : mk(); world.loop = true; world.style.opacity = 0; let started = false, ended = still, said = 0;
  if (loop) loop.loop = true; if (trade) trade.style.opacity = 0; let tv = 0, tvT = 0, tvA = 0;                   // the trade: 0 off, 1 asked for, 2 on the screen, 3 going away
  const layer = (name) => { const c = document.createElement("canvas"); c.className = "gl " + name; view.insertBefore(c, canvas); return c; }, back = layer("back"), cut = layer("cut"), bg = back.getContext("2d"), cg = cut.getContext("2d"); cut.style.cssText = "width:auto;height:auto;transform-origin:0 0;will-change:transform,opacity;opacity:0"; let drawn = null, dirty = true, backOn = false, calm = 0, lazy = 0, beat = 0;
  const play = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => { vidOn = false; ended = true; }); };
  if (intro) {
    intro.addEventListener("ended", () => { ended = true; play(loop); });
    loop.style.visibility = "hidden"; loop.addEventListener("playing", () => { loop.style.visibility = ""; intro.style.visibility = "hidden"; }, { once: true });
    intro.addEventListener("timeupdate", () => { const t = intro.currentTime; [0.25, 0.46, 0.63].forEach((a, i) => { if (t >= a && said === i) { said++; onEvent("crack"); } }); if (t >= 0.8 && said < 4) { said = 4; onEvent("strike"); onEvent("blast"); setTimeout(() => onEvent("fire"), 700); } });
    addEventListener("touchend", () => { if (!vidOn && cur <= 0) { vidOn = true; play(ended ? loop : intro); } }, { once: true, passive: true });
  }

  function choose() {
    const n = W / H > 0.6 ? "s" : "t"; if (n === shape) return; shape = n; const Q = FILM[n], mine = (F = { w: Q.w, h: Q.h, p: Q.p, m: Q.m, im: [], n: 0 }); cut.width = Q.w; cut.height = Q.h; drawn = null; world.poster = dir + n + "-bg.jpg";
    // first a few pictures from everywhere, then the ones in between
    const order = []; for (const k of [16, 8, 4, 2, 1]) for (let i = 0; i < F.p.length; i += k) if (!order.includes(i)) order.push(i);
    let box = null, on = false; const next = () => { if (mine !== F || !order.length) return; const i = order.shift(), im = pic(box ? "data:image/webp;base64," + box[i] : `${dir}${n}-${String(i).padStart(3, "0")}.webp`, true); im.no = i; mine.im[i] = im; im.done.then(() => { mine.n++; next(); }); };
    const go = () => { for (let i = 0; i < 4; i++) next(); }, rest = () => { if (on || mine !== F) return; on = true; if (loop && !loop.src) loop.src = dir + n + "-loop.mp4"; world.src = dir + n + "-bg.mp4"; if (trade) trade.src = dir + n + "-trade.mp4"; if (pack) fetch(dir + n + ".json").then((r) => r.json()).then((j) => { box = j; go(); }); else go(); };
    if (intro && !started) { intro.src = dir + n + "-intro.mp4"; intro.addEventListener("canplaythrough", rest, { once: true }); setTimeout(rest, 1800); } else rest();              // the blast gets the line for itself first, then the rest comes
  }
  /* Pictures are unpacked before they are needed, two at a time, the nearest first. When somebody scrolls fast, the nearest one that is ready is shown: the page never waits for a picture. */
  let busy = 0, dir_ = 1; const bits = [];
  function unpack(k) {
    for (const o of [0, 1, 2, -1, 3, 4, -2, 5, 6, -3]) {
      if (busy > 1) return; const im = F.im[k + o * dir_]; if (!ok(im) || im.bit || im.wait) continue; im.wait = true; busy++;
      im.unpack().then(() => { busy--; im.wait = false; bits.push(im); if (bits.length > 26) { const far = bits.reduce((a, x) => (Math.abs(x.no - cur) > Math.abs(a.no - cur) ? x : a)); bits.splice(bits.indexOf(far), 1); if (far !== F.im[cur]) far.drop(); } });
    }
  }
  const X = (u) => ox + u * F.w * sc, Y = (v) => oy + (1 - v) * F.h * sc;                 // a place in the picture (0..1) to a place on the screen

  /* ---------- drawn on top ---------- */
  const bolts = [], sparks = [], embers = []; let flash = 0, pulse = 0, red = 0, last = null, travel = 0, ring = [];
  const strike = (x1, y1, x0 = x1 + (R() - 0.5) * W * 0.4, y0 = -20, o = {}) => bolts.push({ x0, y0, x1, y1, w: o.w || 2.6, d: o.d || 0.55, t: 0, tree: (R() * 8) | 0, f: R() < 0.5 ? -1 : 1, arc: !!o.arc, a: o.a || 1, n: 0 });
  function burst(x, y, n, sp, cold) { for (let i = 0; i < n; i++) { const a = R() * 6.28, v = sp * (0.2 + 0.8 * R()); sparks.push({ x, y, g: 420, u: Math.cos(a) * v, v: Math.sin(a) * v - sp * 0.25, t: 0, d: 0.35 + R() * 0.9, c: R() < cold ? "190,225,255" : "255,196,96", s: 0.7 + R() * 1.4 }); } if (sparks.length > 160) sparks.splice(0, sparks.length - 160); }
  function drawBolt(b) {
    const P = b.arc ? TREES[8 + (b.tree % (TREES.length - 8))] : TREES[b.tree], dx = b.x1 - b.x0, dy = b.y1 - b.y0, l = Math.hypot(dx, dy) || 1, sx = (-dy / l) * l * b.f, sy = (dx / l) * l * b.f, x = b.t / b.d, on = b.arc ? (1 - x) * (0.55 + 0.45 * R()) : b.t < 0.07 ? 0.12 : Math.max(0.05, Math.min(1, Math.exp(-(b.t - 0.07) * 9) + (b.t > 0.17 ? 0.9 * Math.exp(-(b.t - 0.17) * 11) : 0) + (b.t > 0.3 ? 0.6 * Math.exp(-(b.t - 0.3) * 16) : 0))) * Math.min(1, (1 - x) * 4);
    g.lineCap = "round"; g.lineJoin = "round";
    for (const [q, L] of P) { const k = q * q; if (on * q < 0.05) continue; g.beginPath(); for (let i = 0; i < L.length; i += 2) { const px = b.x0 + dx * L[i + 1] + sx * L[i], py = b.y0 + dy * L[i + 1] + sy * L[i]; i ? g.lineTo(px, py) : g.moveTo(px, py); }
      if (q > 0.25) for (const [m, c] of GLOW) { g.strokeStyle = `rgba(110,125,255,${c * on * k * b.a})`; g.lineWidth = b.w * q * m; g.stroke(); } g.strokeStyle = `rgba(${lerp(195, 255, on) | 0},${lerp(205, 250, on) | 0},255,${Math.min(1, on * (0.45 + 1.1 * q)) * b.a})`; g.lineWidth = Math.max(0.6, b.w * (q * 0.8 + 0.05)); g.stroke(); }
  }
  function drawCards(s, front) {
    const q = F.m[cur], cx = X((q.b[0][0] + q.b[2][0]) / 2), cy = Y((q.b[0][1] + q.b[2][1]) / 2), rr = Math.min(W * 0.46, 210), kk = Math.min(W / 390, H / 800, 1.55); if (!front) ring = [];
    cards.forEach((c, i) => {
      const a = (i / cards.length) * Math.PI * 2 - s.ring, z = Math.cos(a); if (z > 0.05 !== front || !c.im.bit) return; const e = spring(seg(s.brokers, i * 0.05, i * 0.05 + 0.6), 1), k = (1 + z * 0.16) * lerp(0.2, 0.74 + 0.42 * Math.max(0, z) ** 3, e) * kk, w = 100 * k * Math.max(0.25, Math.cos(Math.sin(a) * 0.5)), h = 60 * k, x = cx + Math.sin(a) * rr * e * (1 + z * 0.1), y = cy - z * 12 * kk, r = 9 * k;
      g.globalAlpha = clamp(e * 1.5, 0, 1) * (front ? 0.78 + 0.22 * z : 0.45); g.save(); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, r); g.clip(); g.drawImage(c.im.bit, x - w / 2, y - h / 2, w, h); g.fillStyle = `rgba(4,6,12,${front ? 0.12 : 0.5})`; g.fillRect(x - w / 2, y - h / 2, w, h); g.restore(); g.globalAlpha = 1; if (front) ring.push([x - w / 2, y - h / 2, w, h, c.url, z, i]);
    });
  }
  /* the glow of the light that runs around the phone: one soft shape, painted in the colour of the trade */
  const GW = 96, GH = 160, glowC = document.createElement("canvas"), glowM = document.createElement("canvas"); glowC.width = glowM.width = GW; glowC.height = glowM.height = GH; {
    const x = glowM.getContext("2d"), I = x.createImageData(GW, GH), hw = GW * 0.3125, hh = GH * 0.3875, r = 11;                      // the phone is 60 x 124 of the 96 x 160
    for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { const a = Math.abs(i + 0.5 - GW / 2) - hw + r, b = Math.abs(j + 0.5 - GH / 2) - hh + r, d = Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r, e = Math.min(1, Math.min(i, j, GW - 1 - i, GH - 1 - j) / 9), k = (j * GW + i) * 4; I.data[k] = I.data[k + 1] = I.data[k + 2] = 255; I.data[k + 3] = 255 * e * (0.62 * Math.exp(-Math.abs(d) / 1.9) + 0.30 * Math.exp(-Math.abs(d) / 7)); }
    x.putImageData(I, 0, 0);
  }
  function drawGlow(s, t, a) {
    const m = mark(), G = s.glow, x = glowC.getContext("2d"), v = (n) => Math.round(255 * Math.min(1, Math.sqrt(G[n]))), cx = X((m.b[0][0] + m.b[1][0] + m.b[2][0] + m.b[3][0]) / 4), cy = Y((m.b[0][1] + m.b[1][1] + m.b[2][1] + m.b[3][1]) / 4), pw = Math.abs(X(m.b[1][0]) - X(m.b[0][0]) + X(m.b[2][0]) - X(m.b[3][0])) / 2, ph = (Y(m.b[3][1]) - Y(m.b[0][1]) + Y(m.b[2][1]) - Y(m.b[1][1])) / 2, w = (pw * GW) / 60, h = (ph * GH) / 124;
    x.globalCompositeOperation = "copy"; x.drawImage(glowM, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = `rgb(${v(0)},${v(1)},${v(2)})`; x.fillRect(0, 0, GW, GH);
    g.globalAlpha = Math.min(1, a * ((0.42 + 0.44 * clamp(Math.abs(G[0] - 0.3) * 3, 0, 1)) * (1 + 0.14 * Math.sin(t * 2.1)) + 0.4 * (s.beat || 0))); g.drawImage(glowC, cx - w / 2, cy - h / 2, w, h); g.globalAlpha = 1;
  }
  /* the fire: the same simulated flames as in the 3D, drawn around the phone (never over its screen) */
  let boltT = 2, emb = 0, up = 0;
  function drawFire(s, t, dt, a) {
    if (!blaze.bit) return; const m = mark(), cx = X((m.b[0][0] + m.b[1][0] + m.b[2][0] + m.b[3][0]) / 4), cy = Y((m.b[0][1] + m.b[1][1] + m.b[2][1] + m.b[3][1]) / 4), pw = (X(m.b[1][0]) - X(m.b[0][0]) + X(m.b[2][0]) - X(m.b[3][0])) / 2, ph = (Y(m.b[3][1]) - Y(m.b[0][1]) + Y(m.b[2][1]) - Y(m.b[1][1])) / 2;
    const w = (pw * 288) / 172, h = (ph * 558) / 356, x = cx - w / 2, y = cy - (ph * 354) / 356, f = (t * 24) % 48, i = Math.floor(f), k = f - i, near = s.close, cell = (n, al) => { g.globalAlpha = al; g.drawImage(blaze.bit, (n % 8) * 184, Math.floor(n / 8) * 358, 184, 358, x, y, w, h); };
    up = Math.min(1, up + dt); const B = s.fire * up * a * (1 - 0.3 * near); g.save();                                 // (the flames have see-through edges: the canvas lies over a video)
    const wx = X((m.b[2][0] + m.b[3][0]) / 2), wy = Y(m.b[3][1]) + H * 0.02; const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, `rgba(255,110,25,${0.30 * B})`); gr.addColorStop(1, "rgba(255,90,10,0)"); g.save(); g.translate(wx, wy); g.scale(w * 0.85, H * 0.42); g.fillStyle = gr; g.fillRect(-1, -1, 2, 2); g.restore();
    cell(i, B * (1 - k)); cell((i + 1) % 48, B * k); g.restore();
    g.globalAlpha = 1;
    emb += dt * 12 * B; while (emb > 1) { emb--; embers.push({ x: cx + (R() - 0.5) * pw, y: cy - ph * (0.5 - 0.3 * R() * R()), u: (R() - 0.5) * 40, v: -90 - 130 * R(), g: -50, t: 0, d: 0.7 + R(), c: "255,150,60", s: 0.6 + R() }); }
    boltT -= dt; if (boltT < 0) { boltT = (0.9 + 2 * R()) * (1 + near); const u = R() < 0.5 ? 0.05 + 0.27 * R() : 0.68 + 0.27 * R(); bolts.push({ x0: u * W + (R() - 0.5) * W * 0.5, y0: -20, x1: u * W, y1: Y(m.z - 0.02), w: 1.7, d: 0.7, t: 0, tree: (R() * 8) | 0, f: R() < 0.5 ? -1 : 1, arc: false, a: 0.95, n: 0, far: true }); setTimeout(() => { flash = Math.max(flash, 0.45); onEvent("far"); }, 80); }
  }

  function drawSparks(L, dt) {
    g.lineCap = "round"; for (let n = L.length - 1; n >= 0; n--) { const q = L[n]; q.t += dt; if (q.t > q.d) { L.splice(n, 1); continue; } const e = Math.exp(-dt * 1.7); q.u *= e; q.v = q.v * e + q.g * dt; q.x += q.u * dt; q.y += q.v * dt; const a = 1 - q.t / q.d; g.strokeStyle = `rgba(${q.c},${a.toFixed(3)})`; g.lineWidth = q.s; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.x - q.u * 0.018, q.y - q.v * 0.018); g.stroke(); }
  }

  /* ---------- what the page asks for ---------- */
  const mark = () => F.m[Math.max(0, cur)];
  return {
    kick() {}, dispose() {},
    /* the visitor made the call: play the trade. clock(): how far it is in seconds (-1: no video, the pictures show it) */
    play() { if (!trade || !vidOn || !trade.src || trade.readyState < 1) return; tv = 1; tvT = 0; try { trade.currentTime = 0; } catch (e) {} const p = trade.play(); if (p && p.catch) p.catch(() => (tv = 0)); },
    rest() { [intro, loop, world, trade].forEach((v) => { if (v && !v.paused) v.pause(); }); if (intro && started) ended = true; tv = tvA = 0; if (trade) trade.style.opacity = 0; if (intro) intro.style.visibility = "hidden"; },
    clock() { return tv === 2 ? trade.currentTime : -1; },
    resize(w, h) { W = w; H = h; D = Math.min(devicePixelRatio || 1, lazy > 1 ? 1.3 : 2); B1 = lazy > 1 ? 0.75 : 1; canvas.width = Math.round(w * D); canvas.height = Math.round(h * D); back.width = Math.round(w * B1); back.height = Math.round(h * B1); dirty = true; choose(); sc = Math.max(W / F.w, H / F.h); ox = (W - F.w * sc) / 2; oy = (H - F.h * sc) / 2; },
    async warm() {                                              // ready when the blast can play, or when the first picture is there
      const t0 = performance.now(), wait = (f) => new Promise((yes) => { const k = () => (f() || performance.now() - t0 > 9000 ? yes() : setTimeout(k, 60)); k(); });
      if (intro) { intro.load(); await wait(() => intro.readyState >= 3 || !vidOn); } await wait(() => ok(F.im[0]) || (intro && intro.readyState >= 3));
    },
    liftFinger() { last = null; travel = 0; },
    wake() { const m = mark(), x = X(m.t[0]), y = Y(m.t[1]); strike(x, y); setTimeout(() => { flash = 0.9; pulse = 1; burst(x, y, 34, 260, 0.75); onEvent("strike"); }, 70); },
    lowPoint() { if (tv === 2) { onEvent("crack"); return; } const m = mark(); red = 1; pulse = -0.8; const x = X(m.l[0]), y = Y(m.l[1]); burst(x, y, 22, 150, 1); for (let i = 0; i < 3; i++) { const a = R() * 6.28; strike(x + Math.cos(a) * 60, y + Math.sin(a) * 60, x, y, { arc: true, w: 1.3, d: 0.3 }); } onEvent("crack"); },
    hitTarget(n) { if (tv === 2) { onEvent("target", n); return; } const m = mark(), x = X(m.h[n][0]), y = Y(m.h[n][1]); pulse = n === 2 ? 1.4 : 0.6; burst(x, y, n === 2 ? 70 : 30, n === 2 ? 340 : 210, 0.1); money.toss(x, y, n === 2 ? 26 : 4 + n * 2, W, H); if (n === 2) money.rain(16, W, H); if (n === 2) strike(X(m.t[0]) + 20, Y(m.t[1])); onEvent("target", n); },
    trail(u, v, du, dv, dt) {
      if (still || dt <= 0) return; const a = W / H, sp = Math.hypot(du * a, dv) / dt; if (sp < 0.28) { travel *= 0.9; return; } const x = u * W, y = (1 - v) * H; travel += Math.hypot(du * a, dv);
      if (travel > 0.075) { if (last && Math.hypot(x - last[0], y - last[1]) < H * 0.5) { strike(x, y, last[0], last[1], { arc: true, w: 1.9, d: 0.26 }); burst(x, y, 3, 90, 0.9); flash = Math.max(flash, 0.1); onEvent("zap"); } last = [x, y]; travel = 0; }
    },
    tap(u, v) {
      const x = u * W, y = (1 - v) * H; const c = ring.slice().sort((a, b) => b[5] - a[5]).find((q) => x > q[0] && x < q[0] + q[2] && y > q[1] && y < q[1] + q[3]); if (c) return { url: c[4] }; if (still) return null;
      burst(x, y, 24, 200, 0.8); for (let i = 0; i < 3; i++) { const a = R() * 6.28, l = 40 + R() * 50; strike(x + Math.cos(a) * l, y + Math.sin(a) * l, x, y, { arc: true, w: 1.4, d: 0.24 }); } pulse = -0.5; onEvent("crack"); return { phone: true };
    },
    frame({ t, dt, s }) {
      if (intro && !started && intro.readyState >= 2) { started = true; if (s.p > 0.02) { ended = true; intro.style.visibility = "hidden"; } else play(intro); }
      // the picture that belongs to this place in the scroll
      const P = F.p, was = cur; let i = 0; while (i < P.length - 1 && (P[i] + P[i + 1]) / 2 < s.p) i++; let k = i, d = 0; const near_ = (f) => { for (d = 0; d < P.length; d++) { if (f(F.im[i - d])) return i - d; if (f(F.im[i + d])) return i + d; } return -1; };
      k = near_((q) => ok(q) && q.bit); if (k < 0) k = near_(ok); if (k < 0) k = i; if (i !== was) dir_ = i < was ? -1 : 1; cur = k; unpack(i);
      const want = s.p > 0.006 || !vidOn ? 1 : 0; alpha = want ? Math.min(1, alpha + dt * 9) : Math.max(0, alpha - dt * 5); if (loop && vidOn) { if (alpha >= 1 && !loop.paused) loop.pause(); else if (alpha < 1 && ended && loop.paused) play(loop); }
      if (trade) {                                                // the trade video comes in under the picture of the phone, then the picture goes; at the end the other way round
        if (!tv && s.p > 0.3 && s.p < AT.win && trade.readyState < 1 && trade.preload !== "metadata") { trade.preload = "metadata"; trade.load(); money.load(); }
        if (tv) { tvT += dt; if (tv === 1 && trade.readyState > 2 && !trade.paused && trade.currentTime > 0.02) tv = 2; if (tv < 3 && (s.p < AT.call - 0.01 || s.p > AT.win + 0.004 || trade.ended || (tv === 1 && tvT > 0.8))) tv = 3; if (tv === 3 && tvA <= 0) { tv = 0; trade.pause(); } }
        tvA = clamp(tvA + (tv === 2 ? dt * 7 : -dt * 3.2), 0, 1.6); trade.style.opacity = Math.min(1, tvA); if (tvA >= 1.6 && !world.paused) world.pause();
      }
      const seen = 1 - clamp((tvA - 1) / 0.6, 0, 1), a = alpha * seen, im = F.im[k], m0 = mark(), near = s.close, amp = still ? 0 : 1 - 0.7 * near; pulse *= Math.exp(-dt * 5);
      const dy = Math.sin(t * 1.44) * 5 * amp, dx = Math.sin(t * 0.72) * 3 * amp, tilt = Math.sin(t * 0.72 + 2) * 0.016 * amp, z = 1 + pulse * 0.014 + 0.004 * Math.sin(t * 0.9) * amp, cx0 = X((m0.b[0][0] + m0.b[2][0]) / 2), cy0 = Y((m0.b[0][1] + m0.b[2][1]) / 2);
      if (world.paused && alpha > 0 && tvA < 1.6 && vidOn && !still) play(world); else if (!world.paused && alpha <= 0) world.pause(); world.style.opacity = alpha;
      // the phone: drawn when the picture changes, then it only moves
      if (a > 0 && ok(im)) { if (drawn !== im && im.bit) { drawn = im; cg.clearRect(0, 0, F.w, F.h); cg.drawImage(im.bit, Math.round(m0.c[0] * F.w), Math.round(m0.c[1] * F.h)); } cut.style.transform = `translate3d(${(cx0 + dx).toFixed(2)}px,${(cy0 + dy).toFixed(2)}px,0) rotate(${tilt.toFixed(5)}rad) scale(${(z * sc).toFixed(5)}) translate(${((ox - cx0) / sc).toFixed(2)}px,${((oy - cy0) / sc).toFixed(2)}px)`; }
      cut.style.opacity = ok(im) ? a : 0;

      // behind the phone: far lightning, the mirror image, fire and glow, the cards at the back. On a slow phone every second time (the flames have 24 pictures a second anyway)
      calm += (dt - calm) * 0.04; beat++; if (dt < 0.05 && t > 4 && calm > (lazy ? 1 / 32 : 1 / 46) && lazy < 2) { lazy++; calm = 1 / 60; if (lazy > 1) this.resize(W, H); }
      if (a > 0.01 && ok(im)) {
        if (!lazy || beat & 1 || !backOn) {
          const step = lazy && backOn ? dt * 2 : dt; backOn = true; g = bg; g.setTransform(B1, 0, 0, B1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, W, H);
          const wy = Y(m0.y), py = oy + m0.c[1] * F.h * sc, px = ox + m0.c[0] * F.w * sc, pw = m0.c[2] * F.w * sc, ph = m0.c[3] * F.h * sc; if (wy < H - 4 && !still && im.bit) {                     // the mirror image, broken up by the waves
            const src = im.bit, iw = src.width, ih = src.height, hh = Math.min(ph, H - wy), n = Math.min(lazy ? 34 : 64, Math.ceil(hh / 4)), y0 = 2 * wy - (py + ph) - dy, at = (j) => Math.round((y0 + (j / n) * hh) * B1) / B1, sh = (ih * (hh / ph)) / n;
            for (let j = 0; j < n; j++) { const f = j / n, a0 = at(j), a1 = at(j + 1); if (a0 > H) break; if (a1 <= a0) continue; const wob = (0.5 + f * 6) * (Math.sin(f * 17 - t * 2.6) + 0.5 * Math.sin(f * 38 + t * 3.7)); g.globalAlpha = 0.36 * (1 - f) ** 1.3; g.setTransform(B1, 0, 0, -B1, (px + dx + wob) * B1, a1 * B1); g.drawImage(src, 0, Math.max(0, ih - (j + 1) * sh), iw, sh, 0, 0, pw, a1 - a0); }
            g.setTransform(B1, 0, 0, B1, 0, 0); g.globalAlpha = 1;
          }
          if (!still) { g.globalCompositeOperation = "lighter"; bolts.forEach((b) => b.far && drawBolt(b)); g.save(); g.translate(cx0 + dx, cy0 + dy); g.rotate(tilt); g.scale(z, z); g.translate(-cx0, -cy0); drawFire(s, t, step, 1); drawGlow(s, t, 1); g.restore(); drawSparks(embers, step); g.globalCompositeOperation = "source-over"; }
          if (s.brokers > 0.01) drawCards(s, false); back.style.opacity = a;
        }
      } else if (backOn) { backOn = false; back.style.opacity = 0; embers.length = 0; }

      // in front: the cards, light, coins, money, sparks, lightning. Nothing there: nothing to draw
      g = front; let first = -1; flash *= Math.exp(-dt * 9); red *= Math.exp(-dt * 3); const cardsOn = s.brokers > 0.01 && ok(im); if (!cardsOn) ring = [];
      for (let n = bolts.length - 1; n >= 0; n--) { const b = bolts[n]; b.t += dt; if (b.t > b.d) bolts.splice(n, 1); else if (b.arc && (b.n += dt) > 0.045) { b.n = 0; b.tree = (R() * 40) | 0; b.f = -b.f; } }
      const some = cardsOn || flash > 0.01 || red > 0.02 || money.busy || sparks.length || bolts.some((b) => !b.far); if (some || dirty) { g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, W, H); } if (some !== dirty || beat < 3) canvas.style.visibility = some ? "" : "hidden"; dirty = some; if (!some) return { front: first };              // an empty sheet over the whole screen still costs a weak phone time
      if (cardsOn) { drawCards(s, true); let bz = -9; for (const q of ring) if (q[5] > bz) { bz = q[5]; first = q[6]; } }
      g.globalCompositeOperation = "lighter"; if (flash > 0.01) { g.fillStyle = `rgba(120,130,235,${flash * 0.38})`; g.fillRect(0, 0, W, H); } if (red > 0.02) { g.fillStyle = `rgba(150,10,30,${red * 0.22})`; g.fillRect(0, 0, W, H); }
      g.globalCompositeOperation = "source-over"; money.draw(g, dt, W, H); g.globalCompositeOperation = "lighter"; drawSparks(sparks, dt); bolts.forEach((b) => !b.far && drawBolt(b)); g.globalCompositeOperation = "source-over"; return { front: first };
    }
  };
}
