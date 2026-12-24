# Notes for Claude / AI helpers working on iceupdate.com

Ice wants every change to this site to use GSAP, Lenis and React Bits (23 Dec 2026) so it looks premium, not template-like.

- GSAP + ScrollTrigger + SplitText and Lenis are already here: `/studio/vendor/` (gsap.min.js, ScrollTrigger.min.js, SplitText.min.js, lenis.min.js, lenis.css). Use these files, no CDNs.
- `motion.js` turns on Lenis smooth scrolling and letter-by-letter headings on the main page. Add new effects there or in a new small file loaded with `defer`.
- This site is plain HTML (no React): React Bits effects (reactbits.dev) must be ported to plain JS/CSS first, like the silk background and click sparks in `/studio/studio.js`.
- Pop-ups set `body.style.overflow = "hidden"`; Lenis must stop then (motion.js does). Mark inner scroll areas `data-lenis-prevent`.
- Respect `prefers-reduced-motion`. Animate transforms/opacity only, keep it fast on phones.
- `main` is live. Work on a branch and get Ice's OK before merging.
- `samples/phone-3d/` (the 3D phone page) is plain files with no build step and has its own README. Ice also lets ChatGPT edit it, so always start from the version in this repo, never from an older copy.
