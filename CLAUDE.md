# Notes for Claude / AI helpers working on iceupdate.com

Ice wants every change to this site to use GSAP, Lenis and React Bits (23 Dec 2026) so it looks premium, not template-like.

- GSAP + ScrollTrigger + SplitText and Lenis are already here: `/studio/vendor/` (gsap.min.js, ScrollTrigger.min.js, SplitText.min.js, lenis.min.js, lenis.css). Use these files, no CDNs.
- `motion.js` turns on Lenis smooth scrolling and letter-by-letter headings on the main page. Add new effects there or in a new small file loaded with `defer`.
- This site is plain HTML (no React): React Bits effects (reactbits.dev) must be ported to plain JS/CSS first, like the silk background and click sparks in `/studio/studio.js`.
- Pop-ups set `body.style.overflow = "hidden"`; Lenis must stop then (motion.js does). Mark inner scroll areas `data-lenis-prevent`.
- Respect `prefers-reduced-motion`. Animate transforms/opacity only, keep it fast on phones.
- `main` is live. Work on a branch and get Ice's OK before merging.
- `samples/phone-3d/` (the 3D phone page) is plain files with no build step and has its own README. Ice also lets ChatGPT edit it, so always start from the version in this repo, never from an older copy.
- **The home page** (from 27 Dec 2026, Ice: "use this on the live website, delete the first website"): `index.html` is the "phone with powers" 3D story (`home/js/main.js`, a patched copy of the sample's) with the advert of the "phone" sample under it (`home/js/advert.js`, `story.js`, `bearkit.js`…, its bear sheets in `home/js/ad-bear-data.js` as `window.BD2` so they don't clash with the story bear's `window.BD`). `home/js/glue.js` sets `html.past` when the story is over and counts taps for Ice's visitor counter (`iuStat`; Telegram/WhatsApp taps are `join-…`). Styles: `home/style.css` (story first, then the advert under `#ad`). Keep the `iuStat` script at the top of the head: the CEO's health check looks for it. The old home page is in git history (before this change); its shared files (app.js, style.css…) are still used by other pages. The Ask Ice bear (`assistant/`) shows once the story is over, in the top bar on phones.
