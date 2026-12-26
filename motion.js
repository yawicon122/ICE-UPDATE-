/* GSAP + Lenis on the main page (23 Dec 2026, from the TikTok Ice sent; files in /studio/vendor/).
   Smooth scrolling + headings that rise in letter by letter. Safe with the page's pop-ups:
   scrolling stops behind an open pop-up, and lists inside pop-ups still scroll. Off for "reduce motion". */
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  var lenis = null;
  if (window.Lenis) {
    document.documentElement.style.scrollBehavior = "auto";          // the page's CSS smooth scroll would fight Lenis
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -90 }, allowNestedScroll: true,
      prevent: function (n) { return !!(n.closest && n.closest("[data-lenis-prevent], dialog, [role=dialog], .modal, .iu-row, .vrail")); } });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    var sync = function () {                                           // a pop-up locks the page (body overflow hidden): pause Lenis
      var locked = document.body.style.overflow === "hidden" || document.documentElement.classList.contains("iu-pdfopen");
      locked ? lenis.stop() : lenis.start();
    };
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ["style"] });
    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.iuLenis = lenis;
  }
  if (!window.SplitText) return;
  gsap.registerPlugin(SplitText);
  document.querySelectorAll("main h2, section h2").forEach(function (h) {
    if (h.id === "goldTitle" || h.closest("[hidden], dialog, .modal")) return;      // goldTitle's text is changed by the chart
    h.classList.remove("reveal"); h.classList.add("in");             // the old fade-in would hide it twice
    var s = new SplitText(h, { type: "words,chars" });               // words first: a word never breaks over two lines
    // a letter that moves is painted by itself, and the heading's gradient doesn't reach it: the words were gone. Every letter gets its own piece of the gradient
    var cs = getComputedStyle(h), box = h.getBoundingClientRect(); if (/text/.test(cs.webkitBackgroundClip || cs.backgroundClip || "")) s.chars.map(function (c) { return c.getBoundingClientRect().left - box.left; }).forEach(function (x, i) { s.chars[i].style.cssText += ";background-image:" + cs.backgroundImage + ";background-size:" + box.width + "px 100%;background-position:" + (-x) + "px 0;background-repeat:no-repeat;-webkit-background-clip:text;background-clip:text;color:transparent;padding-bottom:.14em;margin-bottom:-.14em"; });
    gsap.from(s.chars, { yPercent: 100, opacity: 0, stagger: 0.02, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: h, start: "top 85%", once: true } });
  });
})();
