/* Sound and music, only if the visitor turns them on. Everything is made here from noise and waves: no files to download.
   The music follows the story (more layers further down the page) and tells the page when the beat hits. */
export function createSound(Ctx) {
  let ac = null, out = null, wet = null, on = false, N = null, mus = null, duck = null, dly = null, last = {}, timer = 0, next = 0, step = 0, level = 0; const kicks = [];
  const nz = d => { const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; return b; };
  function start(given) {
    ac = given || new (Ctx || window.AudioContext || window.webkitAudioContext)(); const cp = ac.createDynamicsCompressor(); cp.threshold.value = -16; cp.ratio.value = 5; cp.attack.value = .004; cp.release.value = .18;
    out = ac.createGain(); out.gain.value = given ? 1.3 : .0001; out.connect(cp); const sh = ac.createWaveShaper(), cv0 = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; cv0[i] = Math.abs(x) < .6 ? x : Math.sign(x) * (.6 + .36 * Math.tanh((Math.abs(x) - .6) / .36)); } sh.curve = cv0; cp.connect(sh); sh.connect(ac.destination);
    const len = 2.8, ir = ac.createBuffer(2, ac.sampleRate * len, ac.sampleRate); for (let c = 0; c < 2; c++) { const x = ir.getChannelData(c); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 3); }
    const cv = ac.createConvolver(); cv.buffer = ir; wet = ac.createGain(); wet.gain.value = .32; wet.connect(cv); cv.connect(out); N = nz(2);
    mus = ac.createGain(); mus.gain.value = .5; mus.connect(out); duck = ac.createGain(); duck.connect(mus);
    dly = ac.createDelay(1); dly.delayTime.value = 60 / BPM * .75; const fb = ac.createGain(), lp = ac.createBiquadFilter(); fb.gain.value = .42; lp.frequency.value = 2600; dly.connect(lp); lp.connect(fb); fb.connect(dly); lp.connect(duck); next = ac.currentTime + .08;
  }
  const env = (g, t, a, d, v) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
  function noise(type, f0, f1, q, a, d, v, w = .5, dl = 0, to = null) { const t = ac.currentTime + dl, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = N; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + a + d); env(g, t, a, d, v); s.connect(f); f.connect(g); g.connect(to || out); if (w && !to) g.connect(wet); s.start(t, Math.random()); s.stop(t + a + d + .05); }
  function tone(f0, f1, a, d, v, type = "sine", dl = 0) { const t = ac.currentTime + dl, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + a + d); env(g, t, a, d, v); o.connect(g); g.connect(out); g.connect(wet); o.start(t); o.stop(t + a + d + .05); }

  /* ---- the music: A minor, four chords, 104 beats a minute ---- */
  const BPM = 104, S16 = 60 / BPM / 4, hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const CH = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 67], [48, 55, 60, 64, 67], [55, 59, 62, 67, 69]], BASS = [33, 29, 36, 31], ARP = [0, 2, 4, 3, 1, 4, 2, 3, 0, 3, 4, 1, 2, 4, 3, 2], LEAD = [[0, 76], [6, 79], [12, 83], [24, 81], [32, 79], [38, 76], [48, 74], [56, 71]];
  function note(t, f, d, v, type, cut, dest, res = 1, det = 0) { const o = ac.createOscillator(), g = ac.createGain(), l = ac.createBiquadFilter(); o.type = type; o.frequency.value = f; o.detune.value = det; l.type = "lowpass"; l.Q.value = res; l.frequency.setValueAtTime(cut, t); l.frequency.exponentialRampToValueAtTime(Math.max(120, cut * .3), t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(l); l.connect(g); dest.forEach(x => g.connect(x)); o.start(t); o.stop(t + d + .03); }
  function pad(t, c, d, v) { c.forEach((m, i) => [-7, 7].forEach(det => { const o = ac.createOscillator(), g = ac.createGain(), l = ac.createBiquadFilter(); o.type = "sawtooth"; o.frequency.value = hz(m); o.detune.value = det + i; l.type = "lowpass"; l.frequency.setValueAtTime(420 + 500 * level, t); l.frequency.linearRampToValueAtTime(700 + 1300 * level, t + d * .6); l.frequency.linearRampToValueAtTime(420 + 400 * level, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + d * .22); g.gain.linearRampToValueAtTime(.0001, t + d * 1.12); o.connect(l); l.connect(g); g.connect(duck); g.connect(wet); o.start(t); o.stop(t + d * 1.14); })); }
  function seq(t) {
    const bar = (step >> 4) & 3, s = step & 15, c = CH[bar], l = level;
    if (!s) pad(t, c, S16 * 16, .021);
    if (l > .06 || !(s & 1)) note(t, hz(c[ARP[s] % 5] + 12), .22, .05 + .025 * l, "triangle", 1500 + 2600 * l + 700 * Math.sin(step * .13), [duck, dly], 3);
    if (l > .16 && !(s & 1)) note(t, hz(BASS[bar] + (s === 14 ? 12 : 0)), S16 * 1.7, .2, "sawtooth", 260 + 420 * l, [duck], 5);
    if (l > .16 && !(s & 3)) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(43, t + .11); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.62, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + .3); o.connect(g); g.connect(mus); o.start(t); o.stop(t + .32); duck.gain.setValueAtTime(.38, t); duck.gain.linearRampToValueAtTime(1, t + S16 * 3); kicks.push(t); if (kicks.length > 12) kicks.shift(); }
    const dl = t - ac.currentTime;
    if (l > .4 && (s & 3) === 2) noise("highpass", 7800, 9000, .7, .001, .05, .075, 0, dl, mus); if (l > .4 && l < 2 && (s & 1)) noise("highpass", 9500, 9800, .7, .001, .022, .03, 0, dl, mus);
    if (l > .4 && (s === 4 || s === 12)) { noise("bandpass", 1900, 1500, .8, .001, .16, .2, 0, dl, mus); noise("highpass", 4200, 3000, .5, .001, .09, .08, 0, dl, mus); }
    if (l > .7) LEAD.forEach(([p, m]) => { if (p === (step & 63)) { note(t, hz(m), .9, .075, "sine", 5200, [duck, dly, wet]); note(t, hz(m + 12), .35, .03, "sine", 6000, [dly]); } });
    step++;
  }
  function run(ahead = .2) { if (!ac) return; const lim = ac.currentTime + ahead; if (next < ac.currentTime - .3) next = ac.currentTime + .05; while (next < lim) { seq(next); next += S16; } }
  const FX = {
    boom() { tone(120, 30, .005, 1.2, .8); noise("lowpass", 900, 80, .6, .005, 1, .5); }, whoosh() { noise("bandpass", 260, 1500, 1.1, .22, .42, .7); }, ding() { [880, 1318.5, 1760].forEach((f, i) => tone(f, f * .998, .004, .7 - i * .15, .17 / (i + 1), "sine", i * .05)); },
    crack() { noise("highpass", 2600, 5200, .8, .001, .09, .5); noise("bandpass", 3400, 1400, 4, .001, .16, .4); [2300, 3100, 4300].forEach((f, i) => tone(f, f * .97, .001, .22, .05, "triangle", .02 + i * .03)); tone(150, 60, .002, .12, .3); }, tinkle() { const f = 2200 + Math.random() * 2600; tone(f, f * .985, .001, .16 + Math.random() * .2, .08); },
    zap() { noise("bandpass", 1800, 5200, 2.5, .002, .2, .8); tone(90, 60, .002, .18, .24, "sawtooth"); }, charge() { tone(70, 420, .5, .5, .14, "sawtooth"); }, pick() { tone(520, 1040, .004, .16, .2, "triangle"); tone(1560, 2080, .004, .22, .09, "sine", .05); },
    thunder() { noise("highpass", 3200, 900, .6, .001, .12, .75); noise("lowpass", 1500, 60, .5, .004, 1.9, .8); tone(70, 26, .004, 1.6, .55); for (let i = 0; i < 5; i++) noise("lowpass", 500, 90, .7, .01, .25 + Math.random() * .3, .3, .5, .15 + Math.random() * .9); }, far() { noise("lowpass", 320, 50, .6, .35, 2.4, .7); },
    fire() { noise("lowpass", 380, 1500, .8, .1, .9, .4); noise("bandpass", 900, 420, .7, .16, 1.1, .2); for (let i = 0; i < 9; i++) noise("highpass", 2500, 3500, 1, .001, .02, .22, .1, .1 + Math.random() * 1.1); }, freeze() { noise("highpass", 7000, 3400, 1.2, .05, .7, .16); for (let i = 0; i < 9; i++) { const f = 1700 + i * 330 + Math.random() * 160; tone(f, f * 1.01, .002, .4, .028, "sine", i * .035); } },
    grav() { tone(46, 118, .5, .35, .4, "sine"); tone(92, 30, .3, .8, .22, "sawtooth"); noise("bandpass", 200, 2200, 3, .6, .12, .2); }, nova() { noise("lowpass", 7000, 120, .6, .003, 1.8, .7); tone(210, 24, .003, 1.9, .7); [523, 784, 1046, 1568].forEach((f, i) => tone(f, f * .5, .003, 1.4, .04, "sine", i * .02)); },
    chime() { [1046.5, 1318.5, 1568, 2093, 2637].forEach((f, i) => { tone(f, f, .002, .9 - i * .1, .075, "sine", i * .055); tone(f * 2.76, f * 2.76, .001, .2, .014, "sine", i * .055); }); }, splash() { noise("bandpass", 700, 2100, .9, .008, .26, .62); noise("highpass", 2400, 5200, .7, .03, .34, .2); }, rise() { tone(55, 330, 2.6, .3, .2, "sawtooth"); noise("bandpass", 200, 5200, 1.4, 2.7, .2, .22); }
  };
  return {
    toggle() { if (!ac) start(); on = !on; ac.resume(); out.gain.cancelScheduledValues(ac.currentTime); out.gain.setTargetAtTime(on ? 1.3 : .0001, ac.currentTime, .12); clearInterval(timer); if (on) { next = ac.currentTime + .06; timer = setInterval(run, 60); } return on; },
    hide(h) { if (ac) h || !on ? ac.suspend() : ac.resume(); }, level(v) { level += (v - level) * .03; },
    /* 1 on the beat, falling to 0: the page pulses with it */
    beat() { if (!on || !ac) return 0; const t = ac.currentTime; let b = 0; for (const q of kicks) if (q <= t) b = Math.max(b, Math.exp(-(t - q) * 7)); return b; },
    play(n, gap = .05) { if (!on || !ac || !FX[n]) return; const t = ac.currentTime; if (t - (last[n] || -9) < gap) return; last[n] = t; try { FX[n](); } catch (e) {} },
    _test(ctx, lv, secs, fx) { start(ctx); level = lv; on = true; while (next < secs) { seq(next); next += S16; } if (fx) FX[fx](); }
  };
}
