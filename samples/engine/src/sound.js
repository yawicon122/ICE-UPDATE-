/* Sound, only if the visitor turns it on. Everything is made here from noise and sine waves: no files to download. */
export function createSound() {
  let ac = null, out = null, wet = null, on = false, pad = null, last = {};
  const nz = d => { const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; return b; };
  let N = null;
  function start() {
    ac = new (window.AudioContext || window.webkitAudioContext)(); const cp = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = .0001; out.connect(cp); cp.connect(ac.destination);
    const len = 2.6, ir = ac.createBuffer(2, ac.sampleRate * len, ac.sampleRate); for (let c = 0; c < 2; c++) { const x = ir.getChannelData(c); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 3.2); }
    const cv = ac.createConvolver(); cv.buffer = ir; wet = ac.createGain(); wet.gain.value = .3; wet.connect(cv); cv.connect(out); N = nz(2);
    pad = ac.createGain(); pad.gain.value = .035; const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 520; pad.connect(f); f.connect(out); f.connect(wet);
    [55, 82.5, 110.4, 164.6].forEach((q, i) => { const o = ac.createOscillator(); o.type = i % 2 ? "sine" : "sawtooth"; o.frequency.value = q; const g = ac.createGain(); g.gain.value = i % 2 ? .8 : .22; const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = .05 + i * .031; lg.gain.value = .15; l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(pad); o.start(); l.start(); });
  }
  const env = (g, t, a, d, v) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
  function noise(type, f0, f1, q, a, d, v, w = .5) { const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = N; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + a + d); env(g, t, a, d, v); s.connect(f); f.connect(g); g.connect(out); if (w) g.connect(wet); s.start(t, Math.random()); s.stop(t + a + d + .05); }
  function tone(f0, f1, a, d, v, type = "sine", dl = 0) { const t = ac.currentTime + dl, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + a + d); env(g, t, a, d, v); o.connect(g); g.connect(out); g.connect(wet); o.start(t); o.stop(t + a + d + .05); }
  const FX = {
    boom() { tone(120, 32, .005, 1.1, .8); noise("lowpass", 900, 90, .6, .005, .9, .5); },
    whoosh() { noise("bandpass", 260, 1500, 1.1, .22, .42, .28); },
    ding() { [880, 1318.5, 1760].forEach((f, i) => tone(f, f * .998, .004, .7 - i * .15, .1 / (i + 1), "sine", i * .05)); },
    crack() { noise("highpass", 2600, 5200, .8, .001, .09, .5); noise("bandpass", 3400, 1400, 4, .001, .16, .4); [2300, 3100, 4300].forEach((f, i) => tone(f, f * .97, .001, .22, .05, "triangle", .02 + i * .03)); },
    tinkle() { const f = 2200 + Math.random() * 2600; tone(f, f * .985, .001, .16 + Math.random() * .2, .035, "sine"); },
    zap() { noise("bandpass", 1800, 5200, 2.5, .002, .2, .3); tone(90, 60, .002, .18, .16, "sawtooth"); },
    charge() { tone(70, 420, .5, .5, .16, "sawtooth"); }
  };
  return {
    toggle() { if (!ac) start(); on = !on; ac.resume(); out.gain.cancelScheduledValues(ac.currentTime); out.gain.setTargetAtTime(on ? .8 : .0001, ac.currentTime, .12); return on; },
    hide(h) { if (ac) h || !on ? ac.suspend() : ac.resume(); },
    play(n, gap = .05) { if (!on || !ac) return; const t = ac.currentTime; if (t - (last[n] || -9) < gap) return; last[n] = t; try { FX[n](); } catch (e) {} }
  };
}
