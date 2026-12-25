# The 3D phone page

Live at https://iceupdate.com/samples/phone-3d/

This page is an advert. The message: **Ice Update teaches forex and gives live signals, both free.**
First the visitor lives one gold signal: the phone breaks out of the ice, money and gold coins fly out and splash into the water, a lesson, a news alarm and a live signal land on the phone,
they call it (target or stop loss), and the trade plays by itself on real gold candles until the win. Under that story comes the rest of the advert: guessing against a plan, the phone with the three messages,
the cards, the price (a gold 0), the honest answer about the catch, how to start, and the bear on the water with the button.
Fun, moving and professional.

Everything for this page is in this folder. There is **no build step**: change a file, push it, and the page updates
(browsers can keep the old files for about 10 minutes). `main` is live, so work on a branch and let Ice see it first.

## Where things are

| File | What it does |
| --- | --- |
| `index.html` | All the words. In the story, `data-a` and `data-b` say where in the scroll (0 to 1) a text is shown |
| `style.css` | Colours, text sizes, buttons, the layout on phones and on wide screens |
| `js/story.js` | **The story**: when each part starts (`AT`), how far people scroll for each part (`MAP`), how fast the trade plays by itself (`RUN`), the gold candles, the entry, the stop loss and the targets |
| `js/main.js` | The page around the 3D: words, buttons, the stop at the question, the answer, "Keep scrolling", "Challenge a friend", finger and mouse |
| `js/advert.js` | **The advert under the story**: running words with the walking bear, the chart you drag, the big phone, the six cards, the gold 0, the bear who pushes the button, the money over the Earth, the embers and far lightning behind it |
| `js/scene.js` | The 3D scene: where the phone stands in each part (`target()`), the opening, the strikes, the brokers |
| `js/phone.js` | The phone's screen and what is on it (lock screen, message, signal page, chart), and the light that runs around the edge |
| `js/body.js` | The body of the phone: matte metal frame, frosted glass back, the Ice crystal camera, the snowflake and the name |
| `js/studio.js` | Three soft lamps that move slowly, so light keeps sliding over the metal and the glass. This is what makes the phone look real |
| `js/shapes.js` | Small helpers that build the smooth shapes |
| `js/ice.js` | The block of ice, the flying pieces, the cold burst, frost and cracks on the glass |
| `js/fire.js` | The flames around the phone (a real gas simulation, `img/fire*.webp`) |
| `js/bolts.js`, `js/bolts-data.js` | Lightning, and its grown shapes |
| `js/gold.js` | Ice's gold coins and the sparks |
| `js/cash.js` | The paper money in the 3D: Ice Update's own notes (`img/note.webp`), out of the blast and from the sky at a win |
| `js/splash.js` | The splash when glass, coins or money land in the water (`img/splash.webp`, a simulated splash) |
| `js/money.js` | The same money and coins, drawn flat: for the old-phone version and the advert |
| `js/space.js` | The Earth at night, the sun, the storm clouds |
| `js/water.js` | The water and what it mirrors |
| `js/post.js` | The camera look: glow, film colours, a little sharpening |
| `js/film.js`, `js/film-data.js`, `img/film/` | The version for old phones: videos of the world, and the phone cut out for every place in the scroll, all recorded from the real 3D. Fire, lightning, coins, cards and the mirror image are drawn live. The trade that plays by itself is a video of the real 3D too (`*-trade.mp4`) |
| `js/quality.js` | Which version each phone gets, and the speed control |
| `js/pic.js` | Fetches a picture and unpacks it in the background, so nothing on the page ever waits for one. Use it for every picture that is drawn on a canvas |
| `js/bearlive.js` | The polar bear, drawn live by the graphics chip (the same drawing as in the videos), so he is sharp at any size and every picture of the screen shows him in a new place. All his moves are in here: cheer (the jump), wave, talk, idle, push, walk, lift, down, flop (falls over and lies flat). An arm is two angles, so a paw always swings on a natural arc |
| `js/bearkit.js`, `js/bear-data.js` | What the page uses to show him: `drawBear`, `actor` (say what he has to do, he finds a natural way from one move to the next) and the picture sheets (`img/bear-*.webp`) for a phone that cannot draw him live |
| `js/bear.js` | The bear in the story: he says a word in the corner, and jumps on the button at the win |
| `js/base.js` | Small helpers (and things older phones do not know yet) |
| `js/three.min.js` | three.js r188, **only the parts used here**. Do not edit. A part that is missing has to be added to it first |
| `img/` | The pictures: Earth (NASA, public domain), studio light (Poly Haven, CC0), and frost, ice burst, lightning, coin, notes, water, the bear, the big phone, the gold 0 and the Earth at the end, all made for this page |

Shared with the rest of the site: `../../studio/vendor/` (GSAP, ScrollTrigger, SplitText, Lenis), `../../preview/replays.js`
(real gold prices), `../../preview/assistant/bear-walk.webp` (the walking bear, only if he cannot be drawn live), `../logos/` (broker logos).
`../engine/` belongs to the gold coin page, not to this one.

## Easy changes

- a word: `index.html`
- when something happens in the scroll: `AT` in `js/story.js` (and the `data-a` / `data-b` of the text that goes with it)
- how far people scroll for each part: `MAP` in `js/story.js`. If the last number changes, `.stage` in `style.css` has to be that many screens plus one
- the trade that plays by itself after the answer: `RUN` in `js/story.js` (seconds, candles). The film for old phones has the same timing, so record it again after a change
- the stop at the question: `hold()` and `follow()` in `js/main.js`. The page is held for a moment, waits about a second, and then lets people scroll on
- the signs that say "Keep scrolling": `.hint` and `#cue` in `index.html`; `tell()` in `js/main.js` decides when `#cue` shows
- what the page says at the win: `RESULT` (under the headline) and `CHEER` (the bear) in `js/main.js`
- how big the phone is and how it stands: `target()` in `js/scene.js`
- the opening blast: `opening()` in `js/scene.js`
- the strike that wakes the phone, the crack when the price drops, the gold at a target: `wake()`, `lowPoint()`, `hitTarget()` in `js/scene.js`
- the colour of the phone: `metal` (the frame) and `back` (the glass, two colours: bottom and top) in `js/body.js`
- when the phone turns to show its back: `spinT` (seconds between two turns) in `js/scene.js`
- the lock-screen picture: `img/wall.webp` (900 x 1906, keep it sharp and dark at the top, where the clock is)
- how strong the phone burns in each part: `fire` in `js/story.js`
- the colour of the light that runs around the phone: `ICE`, `RED`, `GREEN`, `GOLD` and `light()` in `js/story.js`
- how fast the Earth turns: `space.update(` in `js/scene.js` (the number after `t *`, in degrees a second)
- the storm behind the phone: `farStrike()` in `js/scene.js`, and `boltT` for how often it strikes
- the lightning that follows the finger: `trail()` in `js/scene.js`
- the words on the phone's screen: `drawLock()`, `drawNote()`, `drawPage()` in `js/phone.js`
- what the bear says: `bearTalk` in `js/main.js`; his small lesson, the messages and the questions on the cards: `js/advert.js`
- how much money flies out of the blast: `cash.burst(` and `gold.toss(` in `opening()` in `js/scene.js`; at the win: `cash.rain(` in `hitTarget()`
- the picture people see when the link is shared: `img/share.jpg` (1200 x 630)

## It has to be smooth on every phone

- `js/quality.js` picks a version for each phone. Old ones (an iPhone 7) get the film, the others the live 3D (1 small, 2 good, 3 everything).
  The page measures itself, steps down when a phone is slow, and switches to the film when even that is not enough.
- How sharp the picture is: `RUNGS` in `js/scene.js` (dots per css pixel, best first). Strong phones draw at their full resolution. Never lower the first number: Ice wants it sharp, not blurry.
- Add `?film`, `?q=1`, `?q=2` or `?q=3` to the address to see each version. `?full` keeps the best one, whatever the speed.
- The film shows the 3D as it was when it was recorded. After a visible change to the 3D it has to be recorded again (Ice's helper does that), or old phones keep seeing the look from before.
- The advert has one clock (`run()` in `js/advert.js`): a part rests while nobody can see it, and a slow phone draws every second time. Put new moving parts in there, not in a loop of their own.
- No shadows or blur made with CSS `filter`, and no CSS masks on big moving things: they make weak phones slow. Put soft edges in the picture itself.
- Write JavaScript that iOS 15 can read (an iPhone 7): no `static { }` blocks, no newer array helpers.
- Never use `lenis.stop()` on this page: it locks the page and the picture scrolls away.
- If something breaks, the page shows `img/hero.jpg` and all the words instead of a black screen (`nogl` in `style.css`).

## What Ice wants kept

- It has to sell: teach forex + live signals, free. Short words that everybody understands, one clear message at a time.
- Fun but professional: dark, real gold and ice, always something moving, nothing boring.
- The page stops at the question so nobody flies past it, and after an answer the trade plays by itself, fast. Nobody has to scroll to see it.
- Everywhere people must see that they can keep scrolling, most of all at the question and after the win.
- The money is Ice Update's own paper money and Ice's gold coin, never real notes.
- When something lands in the water, the water answers.
- No sound.
- The blast when the page opens (with paper money and gold coins), the phone on fire, the lightning that strikes behind it, and the lightning that follows your finger when you scroll.
- Nothing stands still: the phone floats, sways and now and then turns all the way round; the Earth turns, clouds drift, small storms flash, shooting stars pass.
- It is Ice's own phone design (one big lens in a cut ice crystal, the snowflake on the back). Do not turn it into a copy of a real brand's phone or put a brand's logo on it.
- The camera stays still (a moving or shaking camera makes people dizzy). Not too bright, and always smooth.
- Everyone sees the animation, also people with an old phone.
- No rain, no black hole, nothing to choose between powers.
- His polar bear is the only character. No flag emojis.
- Only true claims. These are true and can be used: free, no card, no trial; every target and stop loss that is hit is posted; all results of the week every Sunday, wins and losses;
  a warning about 15 minutes before big news; never more than 8 signals a day; 3 PDF guides; 8 brokers; Ice may earn a commission from the broker links. No win rates, no invented members or reviews.
- Honest: gold prices are real (`replays.js`), the example is called an example, and the page says that not every trade wins.
  Never invent prices, results or win rates.

## Try it before it goes live

From the top folder of the site: `python3 -m http.server`, then open `http://localhost:8000/samples/phone-3d/`.
Check a small phone (360 x 640), a bigger one (390 x 844) and a computer.
