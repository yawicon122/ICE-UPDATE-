# Pocket gold (3D)

The real-3D version of the phone sample. It is rendered with WebGL (three.js r188), using:
- a titanium body with rounded edges
- glass and lenses that reflect a purple and cyan studio
- glow (bloom) on bright parts, and a mirror floor
- the hologram, notifications, broker cards and candles all placed in 3D

The text, bear, buttons and chapter dots are normal HTML on top.

- `pocket3d.js` is the built file the page loads (three.js is bundled inside it, no CDN).
- `src/main.js` is the source.
- To rebuild after changing it:
  1. Put three.js r188 at `node_modules/three`.
  2. Run `bun build src/main.js --minify --format=iife --outfile=pocket3d.js`.
- Phones without WebGL 2 are sent to `../phone-night/` (the CSS version).
- Slower phones switch to a lighter mode by themselves: no glow, no reflection, lower resolution.
- three.js is MIT licensed (Copyright 2010-2026 three.js authors). Its licence header is kept in `pocket3d.js`.
