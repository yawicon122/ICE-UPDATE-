# Product-style samples (Ice chose these 2: #2 coin and #3 phone)

- `gold-coin/`: a 3D Ice Update coin over liquid-gold smoke. It is tossed as you scroll ("Heads: buy? Tails: sell? That's gambling"), then coins fall into stacks that follow a real gold morning.
- `phone/`: a 3D phone over soft pastel light, showing a live replay of real gold candles. It spins as you scroll, then opens into layers (chart, Lesson card, Ask Ice card) and closes again.

## Task for the next helper (ChatGPT / Astra)

Make both pages more beautiful, keeping the same idea and story:
- richer materials (gold that really shines, better lighting and reflections)
- nicer type and spacing
- smoother motion
- a stronger first screen on phones

## Rules (from this repo's CLAUDE.md)

- Use GSAP + ScrollTrigger + SplitText and Lenis from `/studio/vendor/`, no CDNs. React Bits effects must be ported to plain JS/CSS (no React).
- Animate transforms and opacity only. Keep it fast on phones (most visitors are on phones). Respect `prefers-reduced-motion`.
- Real prices only (`/preview/replays.js`, gold days from 2025). Never fake results.
- No flag emojis. Never name the signal source. Keep the "Education only, not financial advice" line.
- Work on this branch (`product-samples`). `main` is live, so Ice must say OK before anything is merged.
