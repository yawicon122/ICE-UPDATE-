/* The moving parts of the advert under the story: the running words with the walking bear, guessing against a plan, the cards, the bear who pushes the button,
   and embers and far lightning behind it all. Every part only works while it is on the screen, so the page stays light. */
import BOLTS from "./bolts-data.js";
import { bars, NOW, hits, entry, stop, targets } from "./story.js";
import { MOVE, actor, at, drawBear, fit, load, stride } from "./bearkit.js";
import { createMoney } from "./money.js";
import { pic } from "./pic.js";

const $ = (id) => document.getElementById(id), still = P.still, R = Math.random, clamp = (v, a, b) => (v < a ? a : v > b ? b : v), IMG = (window.ICE_PAGE || {}).img || "img/", ease = (x) => ((x = clamp(x, 0, 1)), x * x * (3 - 2 * x)), out = (x) => 1 - (1 - clamp(x, 0, 1)) ** 3;

/* ---------- one clock for everything; a part sleeps while nobody can see it (off the screen, or under the next card). A slow phone draws every second time: an even 30 looks smoother than a jumpy 45 ---------- */
const COARSE = matchMedia("(pointer: coarse)").matches; const parts = []; let raf = 0, last = 0, lite = document.documentElement.classList.contains("lite"), mean = 1 / 60, checks = 0, saved = 0;
function run(el, fn) {
  if (!el) return null; const s = { on: false, t: 0, fn, card: el.closest(".card"), under: false }; parts.push(s); if (still) { s.t = 2; [30, 600, 2000, 5000].forEach((ms) => setTimeout(() => fn(0, 2), ms)); return s; }
  new IntersectionObserver((e) => { s.on = e[e.length - 1].isIntersecting; if (s.on && !raf) { last = 0; raf = requestAnimationFrame(tick); } }, { rootMargin: "40px" }).observe(el); return s;
}
function tick(now) {
  raf = 0; const raw = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60; last = now; mean += (raw - mean) * 0.03; if (!lite && mean > 1 / 47) { lite = true; mean = 1 / 60; }
  // On 120 Hz phones keep 60 fps for the canvas work. Carry skipped time
  // forward so the bear still walks at the same speed on slower displays.
  const interval = lite ? 1 / 32 : COARSE ? 1 / 64 : 0;
  if (raw + saved < interval) { saved += raw; raf = requestAnimationFrame(tick); return; }
  const dt = Math.min(0.06, raw + saved); saved = 0; vel += (clamp((scrollY - sy) / Math.max(dt, 0.004), -4000, 4000) - vel) * Math.min(1, dt * 9); sy = scrollY; let any = false;
  if (++checks % 6 === 1) for (const s of parts) if (s.on && s.card) { const next = s.card.nextElementSibling; s.under = !!next && next.getBoundingClientRect().top < s.card.getBoundingClientRect().top + 90; }
  for (const s of parts) if (s.on) { any = true; if (!s.under) { s.t += dt; s.fn(dt, s.t); } } if (any) raf = requestAnimationFrame(tick);
}
let sy = scrollY, vel = 0;                                          // how fast the page is being scrolled

/* ---------- the running words; they speed up with your scroll, and the bear walks on top of them ---------- */
const mq = $("mq"); if (mq) {
  const rows = [...mq.querySelectorAll(".mr")].map((el, i) => { const one = el.innerHTML; el.innerHTML = one; const w = () => { const n = el.children.length; return (el.children[n - 1].offsetLeft + el.children[n - 1].offsetWidth - el.children[0].offsetLeft + parseFloat(getComputedStyle(el).columnGap || 0)); }; let W = w(); for (let k = Math.ceil((innerWidth * 1.2) / W) + 1; k > 0; k--) el.insertAdjacentHTML("beforeend", one); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { const n = el.children.length, m = one.split("<span>").length - 1; W = el.children[m].offsetLeft - el.children[0].offsetLeft; }); return { el, x: 0, dir: i ? 1 : -1, get W() { return W; } }; });
  const wk = $("walker"); setTimeout(() => { load("walk"); }, 2500); new IntersectionObserver((e, io) => { if (e[0].isIntersecting) { load("lift"); load("talk"); load("cheer"); io.disconnect(); } }).observe(mq);                    // his pictures are fetched before he is needed
  let bx = -40, ph = 0;
  run(mq, (dt) => {
    for (const r of rows) { r.x = (r.x + r.dir * (46 + Math.abs(vel) * 0.35) * dt) % r.W; if (r.x > 0) r.x -= r.W; r.el.style.transform = `translate3d(${r.x.toFixed(1)}px,0,0)`; }
    const [g, w, h] = fit(wk), H = h * 0.94, sp = (30 + Math.min(260, Math.abs(vel) * 0.16)) * dt; bx += sp; ph += sp / (stride() * H); if (bx > w + 60) bx = -60; drawBear(g, "walk", ph, still ? w * 0.5 : bx, h - 1, H);
  });
}

/* ---------- the same chart twice: guessing, and with a plan. Drag the line ---------- */
const cmp = $("cmp"); if (cmp) {
  const sig = cmp.querySelector(".sig"), a = sig.cloneNode(true); a.removeAttribute("role"); a.removeAttribute("aria-label"); a.setAttribute("aria-hidden", "true"); a.classList.add("go", "lost"); a.querySelectorAll(".ln,.gain,.risk").forEach((e) => e.remove()); a.querySelectorAll("g[style]").forEach((e, i) => { if (i > NOW) e.remove(); });
  a.insertAdjacentHTML("beforeend", '<g class="maybe"><path d="M322 280C360 200 400 150 470 92"/><path d="m448 88 26 1-8 25"/><path class="dn" d="M322 292c40 40 80 56 148 74"/><path class="dn" d="m450 346 22 21-28 9"/></g><g class="qs"><text x="392" y="120">?</text><text x="545" y="230">?</text><text x="430" y="300">?</text><text x="560" y="80">?</text><text x="565" y="352">?</text></g>'); $("guess").appendChild(a);
  const b = cmp.querySelector(".side.b"), inn = b.querySelector(".in"), hd = $("hd"); let x = 0.5, to = 0.5, held = false, idle = 0;
  const put = () => { const w = cmp.clientWidth, px = x * w; b.style.transform = `translate3d(${px}px,0,0)`; inn.style.transform = `translate3d(${-px}px,0,0)`; hd.style.transform = `translate3d(${px}px,0,0)`; };
  const grab = (e) => { const r = cmp.getBoundingClientRect(), c = e.touches ? e.touches[0] : e; to = clamp((c.clientX - r.left) / r.width, 0.03, 0.97); idle = 5; };
  hd.addEventListener("pointerdown", (e) => { held = true; if (hd.setPointerCapture) hd.setPointerCapture(e.pointerId); grab(e); }); hd.addEventListener("pointermove", (e) => held && grab(e)); ["pointerup", "pointercancel"].forEach((n) => hd.addEventListener(n, () => (held = false)));
  cmp.addEventListener("click", (e) => { if (e.target.closest("#hd")) return; grab(e); }); hd.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") { to = clamp(to - 0.1, 0.03, 0.97); idle = 5; } if (e.key === "ArrowRight") { to = clamp(to + 0.1, 0.03, 0.97); idle = 5; } });
  run(cmp, (dt, t) => { if (!held) idle -= dt; if (idle < 0) to = 0.5 - 0.36 * Math.sin(t * 0.9 + 0.4); x += (to - x) * (still ? 1 : 1 - Math.exp(-dt * (held ? 26 : 5))); put(); }); put();
}

/* A one-question lesson using the same replay levels as the chart.
   No sign-in or saved score. Feedback replaces the prompt in place. */
const check = $("quick-check");
if (check) {
  const price = value => "$" + value.toFixed(2);
  const levels = { entry, stop, target: targets[0] };
  const hints = {
    entry: "That’s the entry. For this buy, look for a price below it.",
    target: "That’s the first target. Look below the entry for the stop.",
    stop: "Exactly. A stop below the entry helps limit a loss if gold falls.",
  };
  const answers = [...check.querySelectorAll("[data-level]")];
  const feedback = $("check-result");
  $("check-entry").textContent = price(entry);
  for (const button of answers) {
    const level = button.dataset.level;
    button.textContent = price(levels[level]);
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      for (const answer of answers) answer.setAttribute("aria-pressed", String(button === answer));
      feedback.textContent = hints[level];
      check.classList.toggle("correct", level === "stop");
      if (!still && window.gsap) {
        gsap.fromTo(feedback, { y: 4, opacity: .5 }, { y: 0, opacity: 1, duration: .25, overwrite: true });
      }
    });
  }
  check.hidden = false;
}

/* ---------- card 1: signals land one after the other (times and pips are the real ones of the example) ---------- */
const feed = $("feed"); if (feed) {
  const M = [...feed.querySelectorAll(".msg")], mins = (n) => Math.ceil(hits[n]) * 5, at = [0.5, 3.0, 4.7, 6.4], END = 10.6; let shown = -1;
  [0, 1, 2].forEach((n) => { $("f" + (n + 1)).textContent = mins(n) + " min later"; $("g" + (n + 1)).textContent = `+${Math.round((targets[n] - entry) / 0.1)} pips, at ${targets[n].toFixed(2)}`; });
  const lay = (n) => { let y = 0; for (let i = M.length - 1; i >= 0; i--) { const m = M[i], on = i < n; m.classList.toggle("in", on); m.style.transform = on ? `translate3d(0,${y}px,0) scale(${1 - Math.min(0.09, (n - 1 - i) * 0.03)})` : `translate3d(0,${n ? -90 : -40}px,0) scale(.86)`; m.style.opacity = on ? Math.max(0.35, 1 - (n - 1 - i) * 0.2) : 0; m.style.zIndex = i; if (on) y += m.offsetHeight + 9; } };
  run(feed, (dt, t) => { const x = still ? 9 : t % END, n = x > END - 0.7 ? 0 : at.filter((k) => x >= k).length; if (n !== shown) { shown = n; lay(n); if (n) { const i = M[n - 1].querySelector(".app"); i.classList.remove("buzz"); void i.offsetWidth; i.classList.add("buzz"); } } });
}

/* ---------- card 2: a lesson. The bear throws the price up: a green candle. Then the price falls on him, he flops over and lies flat: a red one ---------- */
const les = $("lesson"); if (les) {
  const say = $("les"), first = say.textContent, done = [], top = MOVE.lift[MOVE.lift.length - 1]; let up = true, T = 0, v = 0, vv = 0, n = 0;
  const flip = () => { done.unshift({ v: up ? 1 : -1, k: 0 }); if (done.length > 7) done.pop(); up = !up; T = 0; v = 0; vv = 0; n++; say.textContent = up ? "Buyers push the price up: a green candle." : "Sellers push the price down: a red candle."; };
  les.addEventListener("click", () => { if (up ? T > (n ? 1.5 : 1.1) : T > 1.2) flip(); });
  run(les, (dt, t) => {
    const [g, w, h] = fit(les), gy = h - 8, H = Math.min(150, h * 0.54), y0 = gy - H * top, len = Math.min(y0 - 14, H * 0.72), cx = w * 0.30, cw = Math.min(46, w * 0.13), wake = n ? 0.80 : 0.42;
    T += dt; if (T > (up ? wake + 3.1 : 3.7) && !still) flip(); g.strokeStyle = "rgba(255,255,255,.16)"; g.setLineDash([5, 6]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(8, y0); g.lineTo(w - 8, y0); g.stroke(); g.setLineDash([]); g.strokeStyle = "rgba(255,255,255,.2)"; g.beginPath(); g.moveTo(8, gy); g.lineTo(w - 8, gy); g.stroke();
    const candle = (x, q, k, a) => { const L = Math.abs(q) * len * k, ya = q > 0 ? y0 - L : y0, yb = q > 0 ? y0 : y0 + L, ww = cw * k; g.globalAlpha = a; const c = q > 0 ? ["#7ff5c6", "#22c883"] : ["#ff93a2", "#ef4a64"]; g.fillStyle = c[1]; g.fillRect(x - 1.4, ya - 13 * k, 2.8, yb - ya + (q > 0 ? 13 : 26) * k); const gr = g.createLinearGradient(x - ww / 2, 0, x + ww / 2, 0); gr.addColorStop(0, c[1]); gr.addColorStop(0.32, c[0]); gr.addColorStop(1, c[1]); g.fillStyle = gr; g.beginPath(); g.roundRect(x - ww / 2, ya, ww, Math.max(2, yb - ya), 5 * k); g.fill(); g.globalAlpha = 1; };
    // the finished candles line up on the right and make a chart
    const room = Math.floor((w - (cx + cw * 1.9)) / (cw * 0.72)); done.forEach((d, i) => { d.k = Math.min(1, d.k + dt * 2.4); if (i < room) { const e = out(d.k), px = w - cw * 0.5 - i * cw * 0.72; candle(cx + (px - cx) * e, d.v * (0.72 + 0.28 * Math.sin((n - i) * 2.4)), 1 - 0.52 * e, 1 - 0.09 * i); } });
    if (still) { drawBear(g, "lift", 1, cx, gy, H); candle(cx, 1, 1, 1); return; }
    if (up) {                                                     // he gets up (or bends his knees), and throws the candle up
      const a = (T - wake) / 0.5; if (a < 0) { if (n) drawBear(g, "flop", 1 - ease(T / wake), cx, gy, H); else if (T < 0.2) drawBear(g, "idle", 0, cx, gy, H); else drawBear(g, "liftin", (T - 0.2) / 0.22, cx, gy, H); } else drawBear(g, "lift", ease(a), cx, gy, H, { sway: 0.028 * Math.sin((T - wake) * 3.1) * ease((a - 1) / 1.5) });
      vv += (ease((T - wake - 0.12) / 0.55) - v) * dt * 150 - vv * dt * 17; v += vv * dt; if (T > wake) candle(cx, Math.max(0.02, v * (1 + ease((a - 1) / 2) * (0.055 * Math.sin(t * 4.3) + 0.035 * Math.sin(t * 7.9)))), 1, 1);           // a living price: it never stands still
      if (T > wake + 0.5) { g.fillStyle = "rgba(53,227,155,.9)"; for (let i = 0; i < 5; i++) { const q = (t * 0.6 + i * 0.2) % 1; g.globalAlpha = (1 - q) * 0.8; g.fillRect(cx - 34 + ((i * 37) % 68), y0 - len * v - 10 - q * 34, 2, 7); } g.globalAlpha = 1; }
    } else {                                                      // the candle comes down on his paws, he bends, falls over and lies flat
      const a = (T - 0.42) / 0.2, b = clamp((T - 0.62) / 0.42, 0, 1) ** 1.5, q = T - 1.04, hit = q > 0 ? Math.exp(-q * 7) * Math.cos(q * 26) * 0.13 : 0, sy = 1 - hit + (q > 0.8 ? 0.012 * Math.sin(t * 2.4) : 0), rest = b > 0 ? at(MOVE.flop, b) * sy : a > 0 ? at(MOVE.down, a) : top;
      if (b > 0) drawBear(g, "flop", b, cx, gy, H, { sy, sx: 1 / Math.sqrt(sy) }); else if (a > 0) drawBear(g, "down", a, cx, gy, H); else drawBear(g, "lift", 1, cx, gy, H);
      candle(cx, -Math.max(0.10 * ease(T / 0.3), (gy - rest * H - y0) / len) - 0.001, 1, ease(T / 0.18));
      if (q > 0.15) for (let i = 0; i < 3; i++) { const o = t * 3.4 + i * 2.09, x = cx + H * 0.20 + Math.cos(o) * H * 0.17, y = gy - H * 0.33 + Math.sin(o) * H * 0.035, r = 4.4 + Math.sin(o); g.globalAlpha = Math.min(1, (q - 0.15) * 4); g.fillStyle = "#ffd777"; g.beginPath(); for (let k = 0; k < 10; k++) { const z = (k / 10) * 6.283 - 1.571 + o * 0.4, l = k & 1 ? r * 0.45 : r; g.lineTo(x + Math.cos(z) * l, y + Math.sin(z) * l); } g.fill(); g.globalAlpha = 1; }      // he sees stars
    }
    if (T === 0 && !n) say.textContent = first;
  });
}

/* ---------- card 3: wins and losses turn over, all of them ---------- */
const tiles = $("tiles"); if (tiles) for (let i = 0; i < 12; i++) tiles.insertAdjacentHTML("beforeend", `<i style="--d:${(-((i * 5) % 12) * 0.42).toFixed(2)}s"><b><svg viewBox="0 0 24 24"><path d="m5.5 12.6 4.3 4.3 8.7-9.4"/></svg></b><b><svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg></b></i>`);

/* ---------- card 4: the news alarm ---------- */
const al = $("alarm"); if (al) { const ring = $("ring"), cd = $("cd"), sub = $("cds"); let s0 = ""; run(al, (dt, t) => { const x = still ? 1 : t % 7.5, q = clamp(x / 5, 0, 1), left = Math.round(1800 * (1 - q * q)), s = left ? String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0") : "News!"; ring.style.strokeDashoffset = (528 * q * q).toFixed(1); if (s !== s0) { s0 = s; cd.textContent = s; al.classList.toggle("now", !left); sub.textContent = left ? "to the news" : "You were ready."; } }); }

/* ---------- card 6: ask the bear ---------- */
const chat = $("chat"); if (chat) {
  const QA = [["What is a pip?", "The small step a price moves in. For gold, 0.10 is one pip."], ["What is a stop loss?", "The price where a losing trade closes by itself, so the loss stays small."], ["What does BUY mean?", "You think the price will go up."], ["What is XAU/USD?", "Gold, priced in US dollars. One ounce."]], me = chat.querySelector(".me"), ice = chat.querySelector(".ice"), bc = $("askbear"), him = actor(); let k = -1;
  run(chat, (dt, t) => { const L = 7.4, i = Math.floor(t / L) % QA.length, x = still ? 9 : t % L, [q, a] = QA[i]; if (i !== k) { k = i; me.classList.remove("in"); ice.classList.remove("in"); } const nq = clamp(Math.floor(x * 24), 0, q.length), na = clamp(Math.floor((x - 2.1) * 34), 0, a.length); if (me.textContent.length !== nq) me.textContent = q.slice(0, nq); me.classList.toggle("in", nq > 0 && x < L - 0.4); ice.classList.toggle("in", x > 1.35 && x < L - 0.4); ice.classList.toggle("think", x > 1.35 && x < 2.1); if (x >= 2.1) { const s = a.slice(0, na); if (ice.textContent !== s) ice.textContent = s; } else if (ice.textContent !== "...") ice.textContent = "...";
    const [g, w, h] = fit(bc), H = h * 0.80; him.draw(g, x > 2.1 && na < a.length ? "talk" : x > L - 2.1 && x < L - 0.5 ? "wave" : "idle", w / 2, h - 3, H, dt); });
}

/* ---------- the big phone: the light that slides over it starts when it comes near ---------- */
if ($("show")) new IntersectionObserver((e, io) => { if (e[0].isIntersecting) { $("show").classList.add("near"); io.disconnect(); } }, { rootMargin: "200px" }).observe($("show"));

/* ---------- the price: a real gold 0 that turns, and coins that jump out of it ---------- */
const zero = $("zero"); if (zero) {
  const money = createMoney(IMG); let im = null, T = 0;
  run(zero, (dt, t) => {
    if (!im) { im = pic(IMG + "zero.webp"); money.load(); } const [g, w, h] = fit(zero); if (!im.bit) return; T -= dt;
    const n = 16, a = (0.5 - 0.5 * Math.cos((still ? 2.2 : t) * 0.95)) * (n - 1), i = Math.min(n - 2, Math.floor(a)), m = a - i, cw = im.bit.width / 4, ch = im.bit.height / 4, z = Math.min(h - 26, (w - 56) * 1.36), x = (z * cw) / ch, y0 = h - z - 14, cell = (q, o) => { g.globalAlpha = o; g.drawImage(im.bit, (q % 4) * cw, Math.floor(q / 4) * ch, cw, ch, w / 2 - x / 2, y0 + (still ? 0 : Math.sin(t * 1.3) * 3), x, z); };
    g.globalCompositeOperation = "lighter"; cell(i, 1 - m); cell(i + 1, m); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; if (!still) { if (T < 0) { T = 3.4; money.toss(w / 2, y0 + z * 0.5, 9, w * 1.5, h, { size: 1.05, wide: 0.55, up: 0.95 }); } money.draw(g, dt, w, h); }
  });
}

/* ---------- the end: the bear pushes the button into its place, and is proud of it ---------- */
const push = $("push"); if (push) {
  const c = $("pusher"), b = push.querySelector(".btn"), him = actor(); let x = still ? 1 : 0, T = 0, go = still, px = 0;
  if (!still) new IntersectionObserver((e) => { if (e[0].isIntersecting) go = true; }, { threshold: 0.9 }).observe(push);
  run(push, (dt, t) => {
    if (go && x < 1) x = Math.min(1, x + dt / 2.3); T = x >= 1 ? T + dt : 0; const q = x < 1 ? x + Math.sin(x * 19) * 0.012 : 1, off = (1 - ease(q * 0.98 + 0.02)) * -(push.clientWidth * 0.9); b.style.transform = c.style.transform = `translate3d(${off.toFixed(1)}px,0,0)`;
    const [g, w, h] = fit(c), H = h * 0.62; px += ((x < 1 ? w - 14 - MOVE.reach * H : w * 0.5) - px) * (px ? 1 - Math.exp(-dt * 9) : 1);          // he shoves, jumps three times, then waves now and then
    if (still) { drawBear(g, "wave", 0.1, w * 0.5, h - 3, H); return; } him.draw(g, x < 1 ? "push" : T < 3.4 ? "cheer" : (T - 3.4) % 8 < 3.4 ? "wave" : "idle", px, h - 3, H, dt);
  });
}

/* ---------- over the Earth: money and gold keep falling, slowly ---------- */
const rain = $("rain"); if (rain) { const money = createMoney(IMG); let W0 = 0; run(rain, (dt) => { const [g, w, h] = fit(rain, lite ? 1 : COARSE ? 1.6 : 2.4); if (w !== W0) { W0 = w; money.clear(); const k = clamp(w / 390, 1, 2.6); money.rain(Math.round(10 * k), w, h, { size: 0.86, again: true, slow: 0.42, coins: Math.round(9 * k), spread: 1.2 }); if (still) money.draw(g, 3, w, h); } money.draw(g, still ? 0 : dt, w, h); }); }

/* ---------- far behind: embers rise, and now and then lightning strikes. Under the words, never over them ---------- */
const sky = $("sky"); if (sky && !still) {
  const trees = (() => { const raw = atob(BOLTS), by = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) by[i] = raw.charCodeAt(i); const d = new DataView(by.buffer); let o = 0; const u = () => { const v = d.getUint16(o, true); o += 2; return v; }, T = []; for (let n = u(); n > 0 && T.length < 8; n--) { const L = []; for (let k = u(); k > 0; k--) { const m = u(), q = []; let b = 0; for (let i = 0; i < m; i++) { b = Math.max(b, d.getUint8(o + 5) / 255); q.push(d.getInt16(o, true) / 20000, d.getInt16(o + 2, true) / 20000); o += 6; } if (b > 0.14) L.push([b, q]); } T.push(L); } return T; })();
  const E = Array.from({ length: 34 }, () => ({ x: R(), y: R(), v: 0.03 + 0.06 * R(), s: 0.7 + 1.5 * R(), p: R() * 6.3, c: R() < 0.7 }));
  const dot = (c) => { const k = document.createElement("canvas"); k.width = k.height = 48; const x = k.getContext("2d"), q = x.createRadialGradient(24, 24, 0, 24, 24, 24); q.addColorStop(0, "#fff"); q.addColorStop(0.10, `rgba(${c},1)`); q.addColorStop(0.3, `rgba(${c},.22)`); q.addColorStop(1, `rgba(${c},0)`); x.fillStyle = q; x.fillRect(0, 0, 48, 48); return k; }, glowA = dot("255,170,76"), glowB = dot("140,200,255"); let b = null, wait = 2.5, dirty = false;
  const main = parts.push({ on: false, t: 0, fn: draw }) - 1; const see = () => { const on = document.documentElement.classList.contains("past"), s = parts[main]; if (on !== s.on) { s.on = on; sky.classList.toggle("on", on); if (on && !raf) { last = 0; raf = requestAnimationFrame(tick); } } }; addEventListener("scroll", see, { passive: true }); setTimeout(see, 500);
  function draw(dt, t) {
    const [g, w, h] = fit(sky, lite || COARSE ? 1 : 1.5); g.globalCompositeOperation = "lighter";
    for (const e of E) { e.y -= (e.v + Math.abs(vel) * 0.00006) * dt; e.x += Math.sin(t * 0.7 + e.p) * 0.012 * dt; if (e.y < -0.03) { e.y = 1.03; e.x = R(); } const z = e.s * 13; g.globalAlpha = clamp((0.34 + 0.3 * Math.sin(t * 3 + e.p * 5)) * Math.min(1, (1.03 - e.y) * 5), 0, 1); g.drawImage(e.c ? glowA : glowB, e.x * w - z / 2, e.y * h - z / 2, z, z); }
    g.globalAlpha = 1;
    wait -= dt; if (wait < 0) { wait = 3 + 4.5 * R(); const x = R() < 0.5 ? 0.02 + 0.2 * R() : 0.78 + 0.2 * R(); b = { x0: x + (R() - 0.5) * 0.3, x1: x, y1: 0.45 + 0.45 * R(), t: 0, f: R() < 0.5 ? -1 : 1, k: (R() * trees.length) | 0 }; }
    if (b) { b.t += dt; const q = b.t; if (q > 0.8) b = null; else { const on = Math.min(1, Math.exp(-q * 7) + (q > 0.14 ? 0.8 * Math.exp(-(q - 0.14) * 9) : 0)) * 0.5, x0 = b.x0 * w, dx = b.x1 * w - x0, dy = b.y1 * h + 30; g.lineJoin = "round"; for (const [m, L] of trees[b.k]) { g.beginPath(); for (let i = 0; i < L.length; i += 2) { const px = x0 + dx * L[i + 1] - dy * L[i] * b.f, py = -30 + dy * L[i + 1] + dx * L[i] * b.f; i ? g.lineTo(px, py) : g.moveTo(px, py); } if (m > 0.5) { g.strokeStyle = `rgba(110,125,255,${0.16 * on})`; g.lineWidth = 11; g.stroke(); } g.strokeStyle = `rgba(200,210,255,${on * m})`; g.lineWidth = Math.max(0.5, 1.9 * m); g.stroke(); } g.fillStyle = `rgba(90,105,220,${on * 0.10})`; g.fillRect(0, 0, w, h); } }
  }
}

/* ---------- gold buttons: sparks fly when you tap one ---------- */
if (!still) document.addEventListener("pointerdown", (e) => {
  const b = e.target.closest && e.target.closest(".btn.gold,.join"); if (!b) return; for (let i = 0; i < 12; i++) { const s = document.createElement("i"), a = (i / 12) * 6.283 + R() * 0.4, d = 34 + 34 * R(); s.className = "spk"; s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;transform:rotate(${a}rad) translateX(8px)`; document.body.appendChild(s); requestAnimationFrame(() => requestAnimationFrame(() => { s.style.transform = `rotate(${a}rad) translateX(${d}px) scaleX(.2)`; s.style.opacity = 0; })); setTimeout(() => s.remove(), 620); }
}, { passive: true });

/* ---------- things slide in, the cards stack up ---------- */
if (window.gsap && window.ScrollTrigger && !still) {
  gsap.registerPlugin(ScrollTrigger); let hh = 0; const st = $("stage"); if (window.ResizeObserver && st) new ResizeObserver(() => { const h = st.offsetHeight; if (Math.abs(h - hh) > 60) { hh = h; ScrollTrigger.refresh(); } }).observe(st);
  document.querySelectorAll(".band h2, .catch h3").forEach((el) => { const w = window.SplitText ? new SplitText(el, { type: "words", aria: "none" }).words : [el]; gsap.from(w, { yPercent: 90, rotate: 5, opacity: 0, duration: 0.8, stagger: 0.06, ease: "back.out(1.7)", scrollTrigger: { trigger: el, start: "top 88%", once: true } }); });
  gsap.utils.toArray(".band > p, .step, .bgrid a, .faq details, .catch p, .trust div").forEach((el, i) => gsap.from(el, { y: 30, opacity: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
  const cards = gsap.utils.toArray(".card"); cards.forEach((c, i) => { const inn = c.querySelector(".in"), nx = cards[i + 1]; if (!nx) return; const d = document.createElement("div"); d.className = "dim"; inn.appendChild(d); const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: nx, start: "top 88%", end: "top 16%", scrub: true } }); tl.to(inn, { scale: 0.92 }, 0).to(d, { opacity: 0.72 }, 0); });
  if ($("fan")) gsap.set("#fan img", { xPercent: -50, yPercent: -50, x: 0, y: 40, rotate: 0 }), gsap.to("#fan img", { rotate: (i) => (i - 1) * 13, x: (i) => (i - 1) * 74, y: (i) => Math.abs(i - 1) * 12, ease: "back.out(1.6)", duration: 1, stagger: 0.08, scrollTrigger: { trigger: "#fan", start: "top 82%", toggleActions: "play none none reverse" } });
  if ($("zero")) gsap.from("#zero", { scale: 0.3, opacity: 0, duration: 1.1, ease: "elastic.out(1,.55)", scrollTrigger: { trigger: "#zero", start: "top 86%", once: true } });
  if ($("show")) gsap.fromTo("#show", { y: 90, rotate: 9, scale: 0.9 }, { y: -30, rotate: -3, scale: 1, ease: "none", scrollTrigger: { trigger: "#show", start: "top 100%", end: "bottom 20%", scrub: 0.5 } });              // the phone comes in while you scroll
  gsap.fromTo(".earth", { y: 70 }, { y: 0, ease: "none", scrollTrigger: { trigger: "#last", start: "top 100%", end: "bottom 100%", scrub: 0.5 } });
  ScrollTrigger.create({ trigger: "#cmp", start: "top 82%", once: true, onEnter: () => document.querySelector("#cmp .side.b .sig").classList.add("go") });
} else document.querySelectorAll(".sig").forEach((s) => s.classList.add("go"));
/* the button at the bottom of the screen: there while you read, gone when a big one is in sight */
{ const see = new Set(), io = new IntersectionObserver((e) => { e.forEach((x) => (x.isIntersecting ? see.add(x.target) : see.delete(x.target))); document.documentElement.classList.toggle("atlast", see.size > 0); }, { rootMargin: "0px 0px -40px 0px" }); document.querySelectorAll(".band .row, #push").forEach((x) => io.observe(x)); }
