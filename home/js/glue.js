/* The new home page (27 Dec 2026) is two samples in one: the 3D story of "phone with powers" (main.js) and the advert of "phone" under it (advert.js).
   This small file is what holds them together: it says when the story is over (html.past: the bar gets its dark back, the button bar comes up,
   the story's bear goes and the Ask Ice bear comes), and it counts up the numbers of the "why" strip. */
(function () {
  var root = document.documentElement, stage = document.getElementById("stage");
  if (!stage) return;
  function past() { root.classList.toggle("past", stage.getBoundingClientRect().bottom < innerHeight * 0.2); }
  addEventListener("scroll", past, { passive: true }); addEventListener("resize", past); past();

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
