/* The new home page (27 Dec 2026) is two samples in one: the 3D story of "phone with powers" (main.js) and the advert of "phone" under it (advert.js).
   This small file is what holds them together: it says when the story is over (html.past: the bar gets its dark back, the button bar comes up,
   the story's bear goes and the Ask Ice bear comes), tells people there is more below when they stop scrolling, and counts up the numbers of
   the "why" strip. Nothing here measures the page while you scroll (that is what made scrolling stutter): the places are measured once and
   again only when the page changes size. */
(function () {
  var root = document.documentElement, stage = document.getElementById("stage"), last = document.getElementById("last");
  if (!stage) return;
  var endOfStory = 0, endOfPage = 0, wasPast = null;
  function measure() {
    var y = window.scrollY || 0;
    endOfStory = stage.getBoundingClientRect().bottom + y;
    endOfPage = last ? last.getBoundingClientRect().top + y : document.documentElement.scrollHeight;
  }
  var wasTop = null;
  /* How far down people get (28 Dec 2026, for Ice HQ's "How far down they scroll"): each part is sent once per visit, as "seen-…".
     The story uses the places measured above (nothing is measured while scrolling); the parts under it use an IntersectionObserver. */
  var seen = {};
  function saw(k) { if (seen[k]) return; seen[k] = 1; if (window.iuStat) iuStat("seen-" + k); }
  function past() {
    if (endOfStory > innerHeight && scrollY > (endOfStory - innerHeight) * 0.5) saw("story-half");
    var on = scrollY > endOfStory - innerHeight * 0.2; if (on !== wasPast) { wasPast = on; root.classList.toggle("past", on); if (on) saw("story-end"); }
    var top = scrollY < 60; if (top !== wasTop) { wasTop = top; root.classList.toggle("attop", top); }       // the first screen: Join on WhatsApp + "Scroll down"
  }
  measure(); past();
  addEventListener("resize", function () { measure(); past(); });
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { saw(e.target.id); io.unobserve(e.target); } }); }, { threshold: 0.2 });
    ["get", "start", "brokers", "last"].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }
  addEventListener("load", function () { measure(); past(); });
  if (window.ResizeObserver) new ResizeObserver(function () { measure(); past(); }).observe(document.body);

  /* "Scroll to see more": it comes up when people stop scrolling for a moment, and goes the moment they scroll again.
     At the top it says "Scroll to see more", in the story "Keep scrolling", under it "Keep scrolling, there's more". Not at the very end. */
  /* In the story the cue takes turns with the bear's speech bubble (they share the bottom of the screen): 4.5 s the cue, 3.5 s the bear. */
  var cue = document.getElementById("more"), words = cue && cue.querySelector("span"), quiet = 0, turn = 0, said = "", down = false;
  function show(on, story) { cue.classList.toggle("on", on); root.classList.toggle("cue", on && story); }
  function idle() {
    if (!cue) return;
    var y = scrollY, story = y < endOfStory - innerHeight, atEnd = y + innerHeight > endOfPage + innerHeight * 0.35, t = y < 40 ? "Scroll to see more" : story ? (stage.dataset.next || "Keep scrolling") : "Keep scrolling";
    if (t !== said) { said = t; words.textContent = t; }
    var on = y >= 60 && !atEnd && !down && !document.querySelector(".pa.open"); show(on, story);          // on the first screen "Scroll down" is already there
    if (on && story) turn = setTimeout(function () { show(false, true); turn = setTimeout(idle, 3500); }, 4500);
  }
  function moved() { if (!cue) return; clearTimeout(turn); clearTimeout(quiet); if (cue.classList.contains("on")) show(false, false); quiet = setTimeout(idle, scrollY < 40 ? 1800 : 2600); }
  addEventListener("scroll", function () { past(); moved(); }, { passive: true });
  addEventListener("pointerdown", function () { down = true; if (cue) { clearTimeout(turn); show(false, false); } }, { passive: true });          // a finger on the 3D phone (holding it fills the power bar): no cue
  addEventListener("pointerup", function () { down = false; moved(); }, { passive: true });
  addEventListener("pointercancel", function () { down = false; moved(); }, { passive: true });
  moved();

  /* Ice's visitor counter (the iuStat beacon in the page head): every tap, like on the old home page. Taps on Telegram and WhatsApp
     are "join-telegram-…" / "join-whatsapp-…" with the part of the page, so the CEO dashboard counts them as joins. */
  document.addEventListener("click", function (e) {
    if (!window.iuStat || !e.target.closest) return;
    var t = e.target.closest("[data-track]"); if (t) return iuStat(t.dataset.track);
    var el = e.target.closest("a,button,[role=button],summary"); if (!el) return;
    var href = el.getAttribute("href") || "", box = el.closest("[id]"), where = box ? box.id : "page";
    if (where === "h-c") where = "story-end"; if (el.closest("nav")) where = "nav";
    if (/t\.me\//.test(href)) return iuStat("join-telegram-" + where);
    if (/whatsapp\.com\/channel/.test(href)) return iuStat("join-whatsapp-" + where);
    var w = (el.getAttribute("aria-label") || el.textContent || el.getAttribute("title") || "").replace(/\s+/g, " ").trim();
    if (w) iuStat("tap:" + w.replace(/[^\w\- .:/]/g, "").slice(0, 50));
  }, true);

  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nums = [].slice.call(document.querySelectorAll(".trust b[data-n]"));
  if (still || !window.IntersectionObserver) return;
  nums.forEach(function (b) {
    var n = +b.dataset.n, pre = b.dataset.pre || "", post = b.dataset.post || "", from = n === 0 ? 100 : 0;
    b.textContent = pre + from + post;
    var io = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return; io.disconnect();
      var t0 = performance.now(), T = 1600;
      (function step(now) { var q = Math.min(1, (now - t0) / T), k = 1 - Math.pow(1 - q, 3); b.textContent = pre + Math.round(from + (n - from) * k) + post; if (q < 1) requestAnimationFrame(step); })(t0);
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(b);
  });
})();
