/* The page around the 3D: which version this phone gets, the words, the buttons, the finger, the sounds.
   The story itself (what happens when) is in story.js. The 3D is in scene.js, the film for old phones in film.js. */
import { guessLevel, remember, recall, createPace, FULL } from "./quality.js";
import { AT, CHAPTERS, NOW, bars, targets, hits, state, clamp, seg, ease } from "./story.js";
import { createSound } from "./sound.js";
import { createBear } from "./bear.js";

const $ = (id) => document.getElementById(id), root = document.documentElement, still = P.still, QS = location.search;
const stage = $("stage"), view = $("view"), canvas = $("gl"), CFG = window.ICE_PAGE || {}, IMG = CFG.img || "img/", LOGOS = CFG.logos || "../logos/";
const BROKERS = [...document.querySelectorAll("#bgrid a")].map((a) => [a.getAttribute("aria-label"), a.dataset.logo, a.href]);

/* ---------- scrolling ---------- */
P.smooth(); let stageTop = 0, stageLen = 1;
const measureStage = () => { stageTop = stage.offsetTop; stageLen = Math.max(1, stage.offsetHeight - innerHeight); };
measureStage();
addEventListener("scroll", () => document.documentElement.classList.toggle("past", scrollY > stageTop + stageLen + innerHeight * 0.8), { passive: true });
const yOf = (p) => stageTop + p * stageLen, progress = () => clamp((scrollY - stageTop) / stageLen, 0, 1);
let auto = null;
function glide(y, secs, easing = (x) => x, done) {              // move the page by itself; any touch stops it
  stopGlide(); const from = scrollY, t0 = performance.now(); if (still) { scrollTo(0, y); if (done) done(); return; }
  auto = { live: true };                                         // (never LEN.stop() here: it locks the page and the picture would scroll away)
  const me = auto, step = (now) => { if (!me.live) return; const x = clamp((now - t0) / 1000 / secs, 0, 1); scrollTo(0, from + (y - from) * easing(x)); if (x < 1) requestAnimationFrame(step); else { stopGlide(); if (done) done(); } };
  requestAnimationFrame(step);
}
function stopGlide() { if (auto) { auto.live = false; auto = null; } }
["touchstart", "wheel", "keydown", "mousedown"].forEach((e) => addEventListener(e, stopGlide, { passive: true }));

/* ---------- the visitor's call, and the friend's challenge ---------- */
let answer = null; try { answer = sessionStorage.getItem("iceCall"); } catch (e) {}
const RESULT = { target: "You called it. Can a friend do it too?", stop: "You said stop loss. Not this time.", "": "Did you see it coming?" };
const setResult = () => { $("r-sub").textContent = RESULT[answer || ""]; document.querySelectorAll("#ask button").forEach((b) => b.classList.toggle("on", b.dataset.a === answer)); };
setResult();
$("ask").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return; answer = b.dataset.a; try { sessionStorage.setItem("iceCall", answer); } catch (x) {} setResult(); sound.play("pick"); buzz(12);
  setTimeout(() => glide(yOf(0.753), 12), 420);
});
if (/[?&]c\b/.test(QS)) { $("h-sub").textContent = "A friend dares you: can you call this gold signal?"; }
$("share").addEventListener("click", async () => {
  const url = location.origin + location.pathname + "?c", text = answer === "target" ? "I called this gold signal right. Target or stop loss: can you?" : "Target or stop loss? See if you can call this gold signal.";
  try { if (navigator.share) { await navigator.share({ title: "Ice Update", text, url }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text + " " + url); toast("Link copied. Send it to a friend."); } catch (e) { toast(url); }
});
let toastT = 0; const toast = (t) => { $("toast").textContent = t; $("toast").classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => $("toast").classList.remove("on"), 2600); };
const buzz = (n) => { try { if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(n); } catch (e) {} };

/* ---------- the words: one clear message at a time ---------- */
const h = hits.map((x) => x), caps = [...document.querySelectorAll(".cap")].map((el) => {
  const o = { el, on: false, words: null, a: +el.dataset.a, b: +el.dataset.b, qa: el.dataset.qa, qb: el.dataset.qb }; return o;
});
const Q = { low: 0.1, turn: 0.62, t1: h[0], t2: h[1], t3: h[2], end: 99 };
function capOn(c, p, q) { return c.qa ? p >= AT.play && p < AT.honest && q >= Q[c.qa] && q < Q[c.qb] : p >= c.a && p < c.b && !(c.b > AT.play && c.b < AT.honest && q >= Q.low); }
function showCap(c, v) {
  if (c.on === v) return; c.on = v; c.el.classList.toggle("on", v);
  if (!v || still || !window.gsap) return;
  if (!c.words && window.SplitText) { const t = c.el.querySelector("h1,h2"); if (t) c.words = new SplitText(t, { type: "words", aria: "none" }).words; }
  if (c.words) gsap.fromTo(c.words, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: "power3.out", overwrite: true });
}
const dots = $("chap"); CHAPTERS.forEach(([n, p]) => { const b = document.createElement("button"); b.setAttribute("aria-label", n); b.title = n; b.onclick = () => glide(yOf(p), 1.1, ease); dots.appendChild(b); });
let chap = -1;
function words(p, q) {
  for (const c of caps) showCap(c, capOn(c, p, q));
  $("ask").classList.toggle("on", p >= AT.call && p < AT.play + 0.004 && q < Q.low); $("share-box").classList.toggle("on", q >= Q.t3 && p < AT.honest - 0.006); $("bk").classList.toggle("on", p > AT.brokers + 0.022 && p < AT.join - 0.028); $("start-cta").classList.toggle("on", p < 0.085); $("end").classList.toggle("on", p > AT.join + 0.012);
  let i = 0; CHAPTERS.forEach(([, a], k) => { if (p >= a - 0.012) i = k; }); if (i !== chap) { chap = i; [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i)); }
  $("prog").style.transform = `scaleX(${p.toFixed(4)})`;
}

/* ---------- sound, only when switched on ---------- */
const sound = createSound(); $("snd").addEventListener("click", () => { const on = sound.toggle(); $("snd").classList.toggle("on", on); $("snd").setAttribute("aria-pressed", on); if (on) sound.play("ding"); });
document.addEventListener("visibilitychange", () => sound.hide(document.hidden));
const FXN = { strike: "thunder", blast: "boom", crack: "crack", zap: "zap", far: "far", splash: "splash", fire: "fire" };
const onEvent = (n, i) => { if (n === "target") { sound.play(i === 2 ? "chime" : "ding"); buzz(i === 2 ? [30, 40, 60] : 20); } else { sound.play(FXN[n], n === "zap" ? 0.14 : 0.05); if (n === "blast") { sound.play("tinkle"); buzz(40); } } };

/* ---------- things that happen once when the story passes them ---------- */
let eng = null, lp = -1, lq = 0, lastT = {};
const once = (k, fn) => { const n = performance.now(); if (n - (lastT[k] || -9e3) < 900) return; lastT[k] = n; fn(); };
function moments(p, q, age) {
  if (lp >= 0 && Math.abs(p - lp) < 0.12 && age > 2.2) {
    const up = (a) => lp < a && p >= a, uq = (a) => lq < a && q >= a;
    if (up(AT.strike)) once("w", () => eng.wake()); if (up(AT.buzz)) once("b", () => { sound.play("ding"); buzz([22, 50, 22]); }); if (up(AT.page)) once("p", () => sound.play("whoosh"));
    if (up(AT.entry) || up(AT.stop) || up(AT.targets)) once("e" + p.toFixed(1), () => sound.play("pick"));
    if (uq(0.36)) once("l", () => eng.lowPoint(bars[NOW + 1][2], NOW + 1)); hits.forEach((x, n) => { if (uq(x)) once("t" + n, () => eng.hitTarget(n, targets[n], NOW + 1 + Math.floor(x))); }); if (up(AT.join + 0.01)) once("j", () => sound.play("ding"));
  }
  lp = p; lq = q;
}

/* ---------- finger and mouse ---------- */
let spin = 0, sv = 0, ringA = 0.35, ringV = 0, F = null, moved = false, cur = 0;
const uv = (x, y) => { const r = view.getBoundingClientRect(); return [(x - r.left) / r.width, 1 - (y - r.top) / r.height]; };
view.addEventListener("touchstart", (e) => { const t = e.touches[0]; F = { x: t.clientX, y: t.clientY, x0: t.clientX, y0: t.clientY, t: e.timeStamp, dir: 0 }; moved = false; if (eng) eng.liftFinger(); }, { passive: true });
view.addEventListener("touchmove", (e) => {
  if (!F || !eng) return; const t = e.touches[0], dt = Math.max(0.004, (e.timeStamp - F.t) / 1000), [u, v] = uv(t.clientX, t.clientY), [u0, v0] = uv(F.x, F.y), dx = t.clientX - F.x;
  if (!F.dir && Math.hypot(t.clientX - F.x0, t.clientY - F.y0) > 7) { F.dir = Math.abs(t.clientX - F.x0) > Math.abs(t.clientY - F.y0) * 1.1 ? 1 : 2; moved = true; }
  if (F.dir === 1) turn(dx, dt); eng.trail(u, v, u - u0, v - v0, dt); F.x = t.clientX; F.y = t.clientY; F.t = e.timeStamp;
}, { passive: true });
const lift = () => { F = null; if (eng) eng.liftFinger(); }; view.addEventListener("touchend", lift, { passive: true }); view.addEventListener("touchcancel", lift, { passive: true });
function turn(dx, dt) { if (cur > AT.brokers && cur < AT.join - 0.01) { ringA -= dx * 0.008; ringV = (-dx * 0.008) / dt; } else { spin += dx * 0.55; sv = (dx * 0.55) / dt; } }
let M = null; view.addEventListener("mousedown", (e) => { M = { x: e.clientX, t: e.timeStamp, x0: e.clientX }; moved = false; }); addEventListener("mouseup", () => (M = null));
addEventListener("mousemove", (e) => { if (!M) return; if (Math.abs(e.clientX - M.x0) > 5) moved = true; if (moved) turn(e.clientX - M.x, Math.max(0.004, (e.timeStamp - M.t) / 1000)); M.x = e.clientX; M.t = e.timeStamp; });
view.addEventListener("click", (e) => { if (moved || !eng || e.target.closest("a,button")) return; const r = eng.tap(...uv(e.clientX, e.clientY)); if (r && r.url) { const a = document.createElement("a"); a.href = r.url; a.target = "_blank"; a.rel = "noopener sponsored"; a.click(); } });
let my = [0.5, 0.5]; addEventListener("mousemove", (e) => (my = uv(e.clientX, e.clientY)), { passive: true });
addEventListener("wheel", (e) => { if (eng && cur < 1) { const d = clamp(e.deltaY / 900, -0.12, 0.12); my[1] = clamp(my[1] - d * 0.4, 0.15, 0.85); eng.trail(clamp(my[0], 0.1, 0.9), my[1], 0, -d, 0.05); } }, { passive: true });

/* ---------- the bear says a word in two places ---------- */
const bear = createBear({ dir: CFG.bear || "../../preview/assistant/", still });
const bearTalk = (p) => { if (p > AT.honest + 0.02 && p < AT.brokers - 0.012) bear.say("Always use your stop loss."); else if (p > AT.brokers + 0.03 && p < AT.join - 0.03) bear.say("Demo first. Real money later."); else bear.hide(); };

/* ---------- start ---------- */
const G = guessLevel(), MEM = G.forced ? null : recall(G.gpu); let film = !G.gl2 || (G.level === 0 && !G.forced) || !!(MEM && MEM.film) || /[?&]film\b/.test(QS);
let age = 0, lastNow = 0, t = 0, bk = -1, pace = null, slowN = 0;
const size = () => { measureStage(); if (eng) eng.resize(view.clientWidth, view.clientHeight); };
let sw = innerWidth; addEventListener("resize", () => { if (innerWidth !== sw || Math.abs(view.clientHeight - (size.h || 0)) > 1) { sw = innerWidth; size.h = view.clientHeight; size(); } });

async function start() {
  const args = { canvas: $("gl"), img: IMG, logos: LOGOS, brokers: BROKERS, still, onEvent, pack: CFG.pack };
  if (film) eng = await (await import("./film.js")).createFilm(args); else eng = await (await import("./scene.js")).createScene({ ...args, level: G.level });
  size(); if (eng.warm) await eng.warm(); if (!film) pace = createPace({ rungs: eng.rungs, set: eng.quality, start: MEM ? MEM.s : FULL || G.forced ? 0 : eng.choose(), pace: MEM && MEM.p ? MEM.p : 1, apple: /iP(hone|ad|od)|Mac/.test(navigator.userAgent), onSettle: (s, p) => remember({ g: G.gpu, s, p }) });
  if (progress() > 0.07) age = 3; root.classList.remove("nogl"); requestAnimationFrame(loop);
}
let shown = false;
function loop(now) {
  requestAnimationFrame(loop); const p = (cur = progress()), s0 = state(p); if (p !== loop.p) { loop.p = p; words(p, s0.q); bearTalk(p); }
  if (scrollY > stageTop + stageLen + innerHeight * 1.1) { lastNow = 0; return; }                   // the story is out of sight: rest
  if (pace && pace.skip(now / 1000)) return;
  const raw = lastNow ? (now - lastNow) / 1000 : 1 / 60, dt = Math.min(raw, 1 / 20); lastNow = now; t += dt; if (shown) age += dt;
  P.ptr.x += (P.ptr.tx - P.ptr.x) * 0.06; P.ptr.y += (P.ptr.ty - P.ptr.y) * 0.06;
  if (!(F && F.dir === 1) && !(M && moved)) { const goal = Math.round((spin + sv * 0.22) / 360) * 360; sv += ((goal - spin) * 26 - sv * 7.5) * dt; spin += sv * dt; if (Math.abs(goal - spin) < 0.05 && Math.abs(sv) < 0.5) { spin = 0; sv = 0; } ringV *= Math.exp(-dt * 2.2); ringA += (still ? 0 : 0.32 + ringV) * dt; }
  moments(p, s0.q, age); s0.ring = ringA; const r = eng.frame({ t, dt, age, s: s0, ptr: { x: P.ptr.x, y: -P.ptr.y }, spin }); bear.frame(dt); sound.level(0.12 + 0.2 * s0.close);
  if (r && r.front >= 0 && r.front !== bk && s0.brokers > 0.5) { bk = r.front; const n = $("bkn"); n.textContent = BROKERS[bk][0]; $("bk").href = BROKERS[bk][2]; if (window.gsap && !still) gsap.fromTo(n, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3 }); }
  if (!shown) { shown = true; root.classList.add("on3d"); }
  if (pace && age > 3.4 && raw < 0.5) { pace.measure(raw); if (pace.lowest && G.level < 2 && !G.forced) { slowN = raw > 0.05 ? slowN + 1 : Math.max(0, slowN - 1); if (slowN > 70) { remember({ g: G.gpu, film: 1 }); location.reload(); } } }
}
words(progress(), 0);
start().catch((e) => { console.warn(e); if (!film) { film = true; pace = null; const c = canvas.cloneNode(); canvas.replaceWith(c); start().catch(() => window.ICE_STILL()); } else window.ICE_STILL(); });

/* ---------- the plain part of the page: things slide in once ---------- */
if (window.gsap && window.ScrollTrigger && !still) {
  gsap.utils.toArray(".band h2, .band > p, .item, .step, .bgrid a, .faq details").forEach((el) => gsap.from(el, { y: 26, opacity: 0, duration: 0.7, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }));
  ScrollTrigger.create({ trigger: ".sig", start: "top 80%", once: true, onEnter: () => document.querySelector(".sig").classList.add("go") });
} else document.querySelectorAll(".sig").forEach((s) => s.classList.add("go"));
