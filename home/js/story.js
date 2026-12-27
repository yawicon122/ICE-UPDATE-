/* THE STORY. One free signal, from the buzz to the last target. Everything on the page (3D, film, words, sounds) follows the numbers in here.
   p is how far the visitor has scrolled through the story: 0 at the top, 1 at the end. */
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
export const ease = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
export const ease5 = (x) => { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };
export const spring = (x, c = 1.3) => { x = clamp(x, 0, 1); return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
/* 1 between a and b, soft at both ends */
export const win = (p, a, b, f = 0.015) => ease(seg(p, a, a + f)) * (1 - ease(seg(p, b - f, b)));

/* where each part starts (scroll 0..1) */
export const AT = {
  strike: 0.098,                        // the lightning hits the phone and wakes it
  buzz: 0.125, page: 0.215,             // the message, then the signal opens
  entry: 0.27, stop: 0.32, targets: 0.37,
  call: 0.43, ask: 0.462, play: 0.5, done: 0.755, win: 0.757,   // the question (the page waits at "ask"), the candles, the last target
  honest: 0.775, brokers: 0.855, join: 0.94
};
export const CHAPTERS = [["Start", 0], ["The buzz", AT.buzz + 0.01], ["The signal", AT.entry], ["Your call", AT.call + 0.02], ["Watch it", AT.play + 0.01], ["The truth", AT.honest + 0.02], ["Brokers", AT.brokers + 0.03], ["Join", 1]];

/* How far the visitor scrolls for each part: [screens, place in the story]. The story waits at the question and at the win. Between them nobody has to scroll: the trade plays by itself. */
export const MAP = [[0, 0], [3.4, AT.ask], [4.4, AT.ask], [4.4, AT.win], [5.0, AT.win], [7.2, 1]], SCREENS = 7.2;
export const placeOf = (x) => { let p = 0; for (let i = 1; i < MAP.length; i++) { const [a, pa] = MAP[i - 1], [b, pb] = MAP[i]; if (x >= a) p = b > a ? lerp(pa, pb, seg(x, a, b)) : pb; } return p; };
export const screenOf = (p) => { for (let i = 1; i < MAP.length; i++) { const [a, pa] = MAP[i - 1], [b, pb] = MAP[i]; if (pb > pa && p <= pb + 1e-9) return b > a ? lerp(a, b, seg(p, pa, pb)) : p >= pb ? b + 0.05 : a; } return SCREENS; };
/* The trade plays by itself: [seconds, candles]. A little slower at the scary moment and at each target. */
const RUN = [[0, 0], [0.2, 0], [0.95, 0.36], [1.2, 0.44], [1.75, 1.3], [2.05, 1.66], [2.3, 1.85], [2.9, 4.5], [3.1, 4.78], [3.35, 5], [3.95, 6.6], [4.1, 6.72], [4.7, 8]];
export const RUN_S = 4.7;

/* real gold, 7 January 2025, 5-minute candles (replays.js). The levels are an example drawn on it: entry at the close of candle 15. */
const day = (typeof replays !== "undefined" ? replays : []).filter((r) => r.sym === "XAUUSD")[0];
const E = 15, FROM = 3, TO = 24;
export const bars = day.b.slice(FROM, TO);            // [open, high, low, close]
export const NOW = E - FROM;                           // the candle where the trade starts
const low = Math.min(...day.b.slice(E - 8, E + 1).map((b) => b[2]));
export const entry = day.b[E][3], stop = +(low - 1).toFixed(2), risk = entry - stop;
export const targets = [1, 2, 3].map((n) => +(entry + n * risk).toFixed(2));
export const NEXT = bars.length - 1 - NOW;             // how many candles play
/* when (counted in candles after the entry) price first reaches each target; inside a candle price goes open, low, high, close (or high first when it falls) */
const path = ([o, h, l, c]) => (c >= o ? [[0, o], [0.36, l], [0.8, h], [1, c]] : [[0, o], [0.3, h], [0.78, l], [1, c]]);
export function inside(bar, t) {
  const s = path(bar); let v = s[0][1], hi = v, lo = v;
  for (let i = 1; i < s.length; i++) {
    const [t0, a] = s[i - 1], [t1, b] = s[i]; if (t <= t0) break;
    v = lerp(a, b, ease(seg(t, t0, t1))); hi = Math.max(hi, v); lo = Math.min(lo, v);
  }
  return { price: v, hi, lo };
}
export const hits = targets.map((T) => { for (let q = 0; q < NEXT; q += 0.01) if (inside(bars[NOW + 1 + Math.floor(q)], q % 1).hi >= T) return q; return NEXT; });
/* the scary moment: the first candle falls almost to the stop loss, so it gets more scroll than the others */
const PACE = [[0, 0], [0.2, 0.36], [0.31, 1], [1, NEXT]];
export function candleAt(p) {
  const x = seg(p, AT.play, AT.done);
  for (let i = 1; i < PACE.length; i++) if (x <= PACE[i][0]) return lerp(PACE[i - 1][1], PACE[i][1], seg(x, PACE[i - 1][0], PACE[i][0]));
  return NEXT;
}
/* where in the story the trade is, so many seconds after the visitor made the call (from: where it started) */
export function runAt(t, from = AT.ask) {
  let q = NEXT; for (let i = 1; i < RUN.length; i++) if (t <= RUN[i][0]) { q = lerp(RUN[i - 1][1], RUN[i][1], seg(t, RUN[i - 1][0], RUN[i][0])); break; }
  if (t >= RUN_S) return AT.win; if (q <= 0) return lerp(from, AT.play, ease(t / RUN[1][0])); let x = 1; for (let i = 1; i < PACE.length; i++) if (q <= PACE[i][1]) { x = lerp(PACE[i - 1][0], PACE[i][0], seg(q, PACE[i - 1][1], PACE[i][1])); break; }
  return lerp(AT.play, AT.done, x);
}
/* the colour of the light around the phone: ice blue, red when it gets scary, green after a target, gold after the last one */
const ICE = [0.30, 0.68, 1.0], RED = [1.0, 0.10, 0.14], GREEN = [0.10, 1.0, 0.45], GOLD = [1.0, 0.62, 0.16], blend = (a, b, m) => a.map((v, i) => lerp(v, b[i], m));
function light(q, p, fear) {
  let c = blend(ICE, RED, fear); const n = hits.filter((h) => q > 0 && q >= h).length; if (n) c = blend(c, n === 3 ? GOLD : GREEN, n === 3 ? 1 : 0.9);
  if (p > AT.honest) c = blend(c, ICE, ease(seg(p, AT.honest, AT.honest + 0.03))); return p > AT.join - 0.02 ? blend(c, GOLD, ease(seg(p, AT.join - 0.02, AT.join + 0.02))) : c;
}
/* everything the pictures need to know at p */
export function state(p) {
  const q = candleAt(p), i = Math.min(NEXT - 1, Math.floor(q)), now = q <= 0 ? { price: entry, hi: entry, lo: entry } : q >= NEXT ? { price: bars[bars.length - 1][3] } : inside(bars[NOW + 1 + i], q - i);
  const close = ease5(seg(p, 0.1, 0.165)) * (1 - ease5(seg(p, AT.honest - 0.02, AT.honest + 0.025)));
  const honest = win(p, AT.honest - 0.01, AT.brokers + 0.01, 0.03), brokers = ease(seg(p, AT.brokers, AT.brokers + 0.04)) * (1 - ease(seg(p, AT.join - 0.04, AT.join - 0.005))), join = ease(seg(p, AT.join - 0.015, AT.join + 0.025));
  const fear = q > 0 && q < 1.2 ? ease(seg(q, 0.04, 0.34)) * (1 - ease(seg(q, 0.5, 1.05))) : 0;
  const buzz = seg(p, AT.buzz - 0.004, AT.buzz + 0.05);
  return {
    glow: light(q, p, fear), beat: buzz > 0 && buzz < 1 ? Math.sin(buzz * Math.PI * 6) ** 2 * (1 - buzz) * 1.4 : 0,
    p, q, price: now.price, pips: Math.round(((q >= hits[2] ? targets[2] : now.price) - entry) / 0.1), close, honest, brokers, join, fear,
    fire: clamp(1 - 0.45 * close * (1 - ease(seg(q, hits[2] - 0.3, hits[2] + 0.6))) - 0.55 * honest - 0.35 * brokers + 0.35 * fear, 0.2, 1),      // how strong the phone burns
    notes: p > AT.brokers ? [0, 0.012, 0.026].map((d) => spring(seg(p, AT.join + 0.004 + d, AT.join + 0.024 + d), 1.1)) : [0, 0.02, 0.042].map((d) => spring(seg(p, AT.buzz - 0.004 + d, AT.buzz + 0.014 + d), 1.1)), page: ease5(seg(p, AT.page, AT.page + 0.032)) * (1 - ease5(seg(p, AT.join - 0.02, AT.join + 0.008))),   // at the end the lock screen is back, with the next message
    entry: ease(seg(p, AT.entry, AT.entry + 0.02)), stop: ease(seg(p, AT.stop, AT.stop + 0.02)), targets: [0, 1, 2].map((n) => ease(seg(p, AT.targets + n * 0.012, AT.targets + 0.02 + n * 0.012))),
    hit: hits.map((h) => (q >= h && q > 0 ? 1 : 0)), gold: Math.max(ease(seg(q, hits[2], hits[2] + 0.9)) * (1 - ease(seg(p, AT.honest - 0.01, AT.honest + 0.03))), ease(seg(p, AT.join - 0.01, AT.join + 0.035)))
  };
}
