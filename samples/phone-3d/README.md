# Pocket gold (3D)

Calm edition (24 Dec 2026). After Ice said the first 3D version made him dizzy, was too bright and was not smooth:
- No camera shake or drift, no tilt from scroll speed, no warp streaks, no moving floor grid, no colour fringes.
- The scroll story is eased, and the spin pauses on the back of the phone.
- About a third of the glow, and a darker studio.
- Resolution adapts to the phone. Shaders and textures are prepared before scrolling, and the page avoids per-frame layout work.
- New details:
  - A Dynamic Island that opens with the live replay price.
  - A status bar, antenna bands, the port and speaker, and a polished metal logo.
  - A soft light beam with floating dust that your finger pushes away.
  - Real 3D gold coins that fall and settle at the end.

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

## Blast edition (24 Dec 2026)

Ice found the calm edition boring, so the blasts are back, without moving the camera:

- Big-bang opening: streaks of light pour into the middle, burst, and the phone comes out with a cyan and a gold ring.
- Sparks are now comets (a bright head with a fading tail along the way they fly).
- Every new part: a ring of light, a spray of sparks, a wave across the floor, a light sweep on the glass, the rays flare.
- Embers always rise from the floor; notifications, hologram candles and broker cards pop with sparks; fireworks and coins at the end; taps make sparks.
- Slow phones get 40% of the sparks; reduced motion gets none.

## Follow Ice (24 Dec 2026)

- At the end, five glossy 3D tiles (Instagram, Facebook, YouTube, WhatsApp, Telegram) fly out of the phone one by one, land with sparks in their own colour, then circle it slowly. Tap a tile to open that channel.
- A "Follow Ice" row of the same five sits under the Join buttons (plain links, always tappable).
- Links come from the site's `config.js` (socials) and icons from the site's `social-icons.js`, so they match iceupdate.com.
- More realistic: sparks reflect in the glossy floor, the gold coins have a stamped face and a ridged edge, the tiles have a clear-coat shine.
