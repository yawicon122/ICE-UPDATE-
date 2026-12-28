# The 3D phone page

Live at https://iceupdate.com/samples/phone-3d/

Everything for this page is in this folder. There is **no build step**: change a file, push it, and the page updates
(browsers can keep the old files for about 10 minutes). `main` is live, so work on a branch and let Ice see it first.

## Where things are

| File | What it does |
| --- | --- |
| `index.html` | All the words (what Ice Update is, the free signals, how a signal works, the questions), the links, and the easy settings at the bottom (`window.ICE_POWER`) |
| `img/poster.jpg` | The picture people see until the 3D is ready, or when a phone cannot show 3D |
| `style.css` | Colours, text sizes, buttons, the power bar (`#pwr`) |
| `js/powers.js` | **The supercharge**: taps, swipes, hold and let go, the power bar, the supernova |
| `js/main.js` | The scene, the phone, the story that follows the scroll, the touch handling, the bear |
| `js/fx.js` | The sky, the star particles, the light ribbons, the glow around the phone, the bear made of stars |
| `js/fx2.js` | The water floor, frost, cracks, ice pieces, small lightning, the last picture filter |
| `js/bolts.js` | The big lightning strikes |
| `js/fluid.js` | Flames, smoke and mist (a real fluid simulation) |
| `js/water.js` | The waves, and the ice that grows on the water |
| `js/parts.js` | The inside of the phone (tap twice to open it) |
| `js/sound.js` | Music and sounds, made in code |
| `js/base.js`, `js/bear-data.js` | Small helpers, and the frames of the bear's pictures |
| `js/three.min.js` | three.js r188 plus the add-ons used here. Import from `"./three.min.js"`. Do not edit |

Shared with the rest of the site: `../../studio/vendor/` (GSAP, ScrollTrigger, SplitText, Lenis), `../../preview/replays.js`
(real gold prices), `../../preview/assistant/` (the bear's pictures), `../logos/` (broker logos).
`../engine/` belongs to the gold coin page, not to this one.

## Easy changes

In `index.html`, `window.ICE_POWER` sets how strong the ice, fire, lightning, gold, weather and flashes are
(0 = off, 1 = normal, 2 = double), how fast the bar fills, and the words at the end of the supernova.

More of them in the code:

- colours of each part of the story: `MOOD` at the top of `js/fx.js`; the ice and fire sides: `SIDES` just below it
- the lightning that follows the finger: `trail()` in `js/powers.js`
- what a tap does: `onPhone()`, `onWater()`, `onSky()`, `onThing()` in `js/powers.js`
- the charge and the blast: `holding()` and `release()`; the supernova: `ultimate()`
- the parts of the story and when they start: `CH`, `H0`, `H1` in `js/main.js`
- what the bear says: search for `HINTS` and `bear.set(` in `js/main.js`

## It has to work on every phone

- `LEVEL` in `js/main.js` guesses how strong a phone is before anything heavy starts; weak phones get a light version at once. The page remembers what worked.
- Add `?lite` to the address to see the light version, `?q=1` or `?q=2` for the steps in between.
- Write JavaScript that iOS 15 can read (an iPhone 7): no `static { }` blocks, no newer array helpers, `roundRect` comes from `js/base.js`.
- If something breaks, the page shows `img/poster.jpg` and all the words instead of a black screen (`nogl` in `style.css`).

## What Ice wants kept

- The page explains Ice Update, and says that the signals are free.
- One power, nothing to choose. Every touch mixes ice, fire, lightning and gold.
- The lightning that follows your finger when you scroll or swipe.
- No rain and no black hole.
- The camera stays still (a moving or shaking camera makes people dizzy). Not too bright, and always smooth.
- The explosion when the page opens.
- His polar bear is the only character. No flag emojis.
- Gold prices are real (`replays.js`). Never invent prices or results.

## Try it before it goes live

From the top folder of the site: `python3 -m http.server`, then open `http://localhost:8000/samples/phone-3d/`.

- Add `?full` to the address to stop the page from lowering its own quality on a slow machine.
- With `?full`, the console has `__pow.gain(1)` (fills the bar) and `__pow.ultimate()` (plays the supernova).
- Check a narrow phone (360 x 700), a bigger one (390 x 844) and a computer.
- Phones do the drawing here, so be careful with new full-screen effects and with more particles. The page uses the device tier and saved settings at startup
  (`startQuality()`), then measures visible frames and reduces the work if needed (`adapt()`, `slower()`).
