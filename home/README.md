# The home page of iceupdate.com (27 Dec 2026)

`/index.html` uses the files in this folder. It is two samples in one:

1. **The 3D story** at the top: the phone with powers (fire, water, lightning). Its words are in `/index.html` (the `stage` section), its moving parts in `js/main.js` (a copy of `samples/phone-3d/js/main.js` that also works without the old plain sections under it).
2. **The advert** under it, copied from the "phone" sample: the running words with the walking bear, the four facts, guessing against a plan, Ice's phone and the six cards, the 0, the three steps, the brokers, the questions and the Earth at the end. Its words are in `/index.html` (inside `<main id="ad">`), its moving parts in `js/advert.js`.

`js/glue.js` holds the two together: it says when the story is over (`html.past`: the button bar comes up, the story's bear goes and the Ask Ice bear comes) and counts taps for Ice's visitor counter.

Change any word in `/index.html`. Only true things: every number on the page is what the bots really do (8 signals a day at most, the week's results every Sunday, news warnings 30 minutes before).

Join buttons: WhatsApp first (on top), Telegram under it (Ice, 27 Dec 2026). On phones there is no Lenis: phones scroll by themselves, smoother.
