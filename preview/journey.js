/* The Ice journey (23 Dec 2026, Ice): honest hooks that make people want to stay and come back.
   7 small missions across the page, XP and levels, "next up" nudges, a daily streak, and a real reward at the end
   (the free candlestick guide). Progress is saved on the visitor's own phone, so it carries on next visit. */
(function () {
  "use strict";
  var KEY = "iu-journey-v1", GUIDE = "https://iceupdate.com/candlestick-patterns.pdf",
      WA = "https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P";
  var M = [
    { id: "dive", sec: "descent", icon: "🏙", t: "Dive the Burj Khalifa", s: "Scroll all the way down" },
    { id: "chaos", sec: "assemble", icon: "✨", t: "Line up the gold chart", s: "Watch the 3D candles land" },
    { id: "read", sec: "assemble", icon: "👆", t: "Read a candle", s: "Tap any 3D candle" },
    { id: "patterns", sec: "patterns", icon: "🃏", t: "Flip through 5 patterns", s: "Swipe the pattern cards" },
    { id: "levels", sec: "levels-tour", icon: "📏", t: "Find support and resistance", s: "Tap Support or Resistance" },
    { id: "build", sec: "lab", icon: "🕯", t: "Build your own candle", s: "Move a slider or pick a shape" },
    { id: "game", sec: "challenge", icon: "🎯", t: "Call 5 candles", s: "Play the five-round challenge" }
  ];
  var LV = [[0, "Rookie"], [40, "Candle Spotter"], [80, "Chart Reader"], [140, "Ice Trader"]];
  var S = { done: {}, streak: { day: "", n: 0 }, rewarded: false };
  try { var raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function day(d) { return d.toISOString().slice(0, 10); }
  var today = day(new Date()), yest = day(new Date(Date.now() - 864e5)), returning = !!S.streak.day && S.streak.day !== today;
  if (S.streak.day !== today) { S.streak.n = S.streak.day === yest ? S.streak.n + 1 : 1; S.streak.day = today; save(); }

  function count() { return M.filter(function (m) { return S.done[m.id]; }).length; }
  function xp() { return count() * 20; }
  function level() { var x = xp(), l = LV[0]; LV.forEach(function (v) { if (x >= v[0]) l = v; }); return l; }
  function nextLevel() { var x = xp(); for (var i = 0; i < LV.length; i++) if (LV[i][0] > x) return LV[i]; return null; }
  function nextMission() { for (var i = 0; i < M.length; i++) if (!S.done[M[i].id]) return M[i]; return null; }

  /* ---------- the UI: a small pill, a mission sheet, toasts, the reward ---------- */
  var pill = el("button", "jr-pill"); pill.type = "button"; pill.setAttribute("aria-label", "Your learning journey");
  var sheet = el("div", "jr-sheet"); sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "Your journey");
  var toast = el("div", "jr-toast"); toast.setAttribute("aria-live", "polite");
  var fx = el("canvas", "jr-fx"); fx.setAttribute("aria-hidden", "true");
  document.body.append(pill, sheet, toast, fx);
  function el(tag, cls) { var e = document.createElement(tag); e.className = cls; return e; }

  function drawPill() {
    var n = count(), l = level();
    pill.innerHTML = '<span class="jr-ring" style="--p:' + (n / M.length * 100).toFixed(0) + '"><b>' + n + '</b></span>' +
      '<span class="jr-txt"><b>' + l[1] + '</b><small>' + (n === M.length ? "All missions done 🏆" : n + " of " + M.length + " missions · " + xp() + " XP") + '</small></span>' +
      (S.streak.n > 1 ? '<span class="jr-fire">🔥' + S.streak.n + '</span>' : "");
  }
  function drawSheet() {
    var n = count(), nl = nextLevel(), x = xp();
    var h = '<div class="jr-grab"></div><div class="jr-head"><div><div class="jr-kick">YOUR JOURNEY</div><h3>' + level()[1] + '</h3>' +
      '<p>' + (nl ? (nl[0] - x) + " XP to <b>" + nl[1] + "</b>" : "You reached the top level") + (S.streak.n > 1 ? " · 🔥 " + S.streak.n + "-day streak" : "") + '</p></div>' +
      '<button class="jr-x" type="button" aria-label="Close">✕</button></div>' +
      '<div class="jr-bar"><i style="width:' + (n / M.length * 100).toFixed(0) + '%"></i></div><ol class="jr-list">';
    M.forEach(function (m) {
      var d = !!S.done[m.id];
      h += '<li class="' + (d ? "done" : "") + '"><button type="button" data-go="' + m.sec + '"><span class="jr-ic">' + (d ? "✓" : m.icon) + '</span>' +
        '<span><b>' + m.t + '</b><small>' + (d ? "+20 XP" : m.s) + '</small></span><span class="jr-go">' + (d ? "" : "Go ↓") + '</span></button></li>';
    });
    h += '</ol><div class="jr-prize ' + (n === M.length ? "open" : "") + '">' +
      (n === M.length ? '🎁 <b>Your free candlestick guide is unlocked.</b> <a href="' + GUIDE + '" target="_blank" rel="noopener">Open the guide</a>'
                      : '🔒 Finish all ' + M.length + ' missions to unlock the free <b>candlestick guide</b>.') + '</div>';
    sheet.innerHTML = h;
  }
  function openSheet() { drawSheet(); sheet.classList.add("on"); document.documentElement.classList.add("jr-open"); }
  function closeSheet() { sheet.classList.remove("on"); document.documentElement.classList.remove("jr-open"); }
  pill.addEventListener("click", function () { sheet.classList.contains("on") ? closeSheet() : openSheet(); });
  sheet.addEventListener("click", function (e) {
    if (e.target.closest(".jr-x")) return closeSheet();
    var b = e.target.closest("[data-go]"); if (b) { closeSheet(); go(b.dataset.go); }
  });
  function go(id) { var s = document.getElementById(id); if (s) s.scrollIntoView({ behavior: "smooth", block: "start" }); }

  var tt;
  function say(html, btn, ms) {
    toast.innerHTML = html + (btn ? '<button type="button" data-go="' + btn.sec + '">' + btn.label + '</button>' : "");
    toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove("on"); }, ms || 5200);
  }
  toast.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (b) { toast.classList.remove("on"); go(b.dataset.go); } });

  function complete(id) {
    if (S.done[id]) return;
    var before = level()[1];
    S.done[id] = Date.now(); save(); drawPill(); pill.classList.remove("pop"); void pill.offsetWidth; pill.classList.add("pop");
    var nx = nextMission(), up = level()[1] !== before, m = M.filter(function (x) { return x.id === id; })[0];
    if (count() === M.length) { reward(); return; }
    burst(up ? 70 : 26);
    say((up ? '<b>⬆ Level up: ' + level()[1] + '!</b>' : '<b>+20 XP</b> · ' + m.t + ' ✓') +
        (nx ? '<small>Next up: ' + nx.t + '</small>' : ""), nx ? { sec: nx.sec, label: "Go ↓" } : null);
  }
  function reward() {
    if (S.rewarded) return; S.rewarded = true; save(); burst(160);
    var r = el("div", "jr-win");
    r.innerHTML = '<div class="jr-card"><div class="jr-trophy">🏆</div><div class="jr-kick">ALL 7 MISSIONS DONE</div><h3>You are an <i>Ice Trader.</i></h3>' +
      '<p>You can now read candles, spot patterns and find support and resistance. Your free candlestick guide is unlocked.</p>' +
      '<a class="jr-cta" href="' + GUIDE + '" target="_blank" rel="noopener">🎁 Open my free guide</a>' +
      '<a class="jr-cta2" href="' + WA + '" target="_blank" rel="noopener">Keep learning free on WhatsApp</a>' +
      '<button type="button" class="jr-close">Back to the site</button></div>';
    document.body.appendChild(r); requestAnimationFrame(function () { r.classList.add("on"); });
    r.addEventListener("click", function (e) { if (e.target === r || e.target.closest(".jr-close")) { r.classList.remove("on"); setTimeout(function () { r.remove(); }, 400); } });
  }

  /* little bursts of light when you finish something */
  var g = fx.getContext("2d"), P = [], raf = 0;
  function burst(n) {
    var r = pill.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    fx.width = innerWidth * d; fx.height = innerHeight * d; g.setTransform(d, 0, 0, d, 0, 0);
    var cols = ["#72e2ff", "#3dffb0", "#ffd36b", "#ffffff", "#ff8fb1"];
    for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (Math.random() - .5) * 2.2, v = 4 + Math.random() * 7;
      P.push({ x: r.left + r.width / 2, y: r.top, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: cols[i % cols.length], s: 2 + Math.random() * 3 }); }
    if (!raf) raf = requestAnimationFrame(step);
  }
  function step() {
    g.clearRect(0, 0, innerWidth, innerHeight);
    P = P.filter(function (p) { p.x += p.vx; p.y += p.vy; p.vy += .22; p.vx *= .985; p.l -= .016; if (p.l <= 0) return false;
      g.globalAlpha = p.l; g.fillStyle = p.c; g.fillRect(p.x, p.y, p.s, p.s * 1.6); return true; });
    g.globalAlpha = 1; raf = P.length ? requestAnimationFrame(step) : 0;
  }

  /* ---------- how each mission is noticed ---------- */
  function prog(sec) { var r = sec.getBoundingClientRect(), span = r.height - innerHeight; return span > 0 ? Math.max(0, Math.min(1, -r.top / span)) : 0; }
  var dive = document.getElementById("descent"), asm = document.getElementById("assemble");
  var seenCards = {}, deck = document.getElementById("deck"), calls = 0, shown = false;
  addEventListener("scroll", function () {
    var past = scrollY > innerHeight * .6; if (past !== shown) { shown = past; pill.classList.toggle("on", past); }
    if (dive && prog(dive) > .95) complete("dive");
    if (asm && prog(asm) > .62) complete("chaos");
  }, { passive: true });
  if (asm) asm.addEventListener("click", function (e) { if (e.target.closest(".cdl")) complete("read"); });
  if (deck) deck.addEventListener("scroll", function () {
    var c = deck.querySelector(".card:not([hidden])"); if (!c) return;
    var i = Math.round(deck.scrollLeft / (c.offsetWidth + 18)); seenCards[i] = 1;
    if (Object.keys(seenCards).length >= 5) complete("patterns");
  }, { passive: true });
  var lv = document.getElementById("levels-tour"); if (lv) lv.addEventListener("click", function (e) { if (e.target.closest("button")) complete("levels"); });
  var lab = document.getElementById("lab");
  if (lab) { lab.addEventListener("input", function (e) { if (e.target.matches("input[type=range]")) complete("build"); });
             lab.addEventListener("click", function (e) { if (e.target.closest("#cxPresets button")) complete("build"); }); }
  var opts = document.getElementById("options");
  if (opts) opts.addEventListener("click", function (e) { if (e.target.closest(".up,.down")) { calls++; if (calls >= 5) complete("game"); } });

  /* hide the pill while the Ask Ice chat is open */
  new MutationObserver(function () { pill.classList.toggle("hide", document.documentElement.classList.contains("pa-open")); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  drawPill();
  /* a returning visitor picks up where they left off */
  if (returning && count() > 0 && count() < M.length) {
    var nx = nextMission();
    setTimeout(function () { say('<b>Welcome back' + (S.streak.n > 1 ? " · 🔥 " + S.streak.n + "-day streak" : "") + '</b><small>' + count() + " of " + M.length + " done. Next up: " + nx.t + '</small>', { sec: nx.sec, label: "Continue ↓" }, 7000); }, 1800);
  } else if (count() === 0) {
    var once = false;
    addEventListener("scroll", function first() {
      if (once || scrollY < innerHeight * .6) return; once = true; removeEventListener("scroll", first);
      say('<b>🎯 7 missions. 1 free guide.</b><small>Finish them all to unlock the candlestick guide. Tap the badge to see them.</small>', null, 6500);
    }, { passive: true });
  }
})();
