/* Sound and music, only if the visitor turns them on. Everything is made here from noise and waves: no files to download.
   The music follows the story (more layers further down the page) and tells the page when the beat hits. */
export function createSound(Ctx) {
  let ac = null,
    out = null,
    wet = null,
    on = false,
    N = null,
    mus = null,
    duck = null,
    dly = null,
    last = {},
    timer = 0,
    next = 0,
    step = 0,
    level = 0;
  const kicks = [];
  const nz = (d) => {
    const b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate),
      x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
    return b;
  };
  function start(given) {
    ac = given || new (Ctx || window.AudioContext || window.webkitAudioContext)();
    const cp = ac.createDynamicsCompressor();
    cp.threshold.value = -16;
    cp.ratio.value = 5;
    cp.attack.value = 0.004;
    cp.release.value = 0.18;
    out = ac.createGain();
    out.gain.value = given ? 1.3 : 0.0001;
    out.connect(cp);
    const sh = ac.createWaveShaper(),
      cv0 = new Float32Array(1025);
    for (let i = 0; i < 1025; i++) {
      const x = i / 512 - 1;
      cv0[i] = Math.abs(x) < 0.6 ? x : Math.sign(x) * (0.6 + 0.36 * Math.tanh((Math.abs(x) - 0.6) / 0.36));
    }
    sh.curve = cv0;
    cp.connect(sh);
    sh.connect(ac.destination);
    const len = 2.8,
      ir = ac.createBuffer(2, ac.sampleRate * len, ac.sampleRate);
    for (let c = 0; c < 2; c++) {
      const x = ir.getChannelData(c);
      for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 3);
    }
    const cv = ac.createConvolver();
    cv.buffer = ir;
    wet = ac.createGain();
    wet.gain.value = 0.32;
    wet.connect(cv);
    cv.connect(out);
    N = nz(2);
    mus = ac.createGain();
    mus.gain.value = 0.5;
    mus.connect(out);
    duck = ac.createGain();
    duck.connect(mus);
    dly = ac.createDelay(1);
    dly.delayTime.value = (60 / BPM) * 0.75;
    const fb = ac.createGain(),
      lp = ac.createBiquadFilter();
    fb.gain.value = 0.42;
    lp.frequency.value = 2600;
    dly.connect(lp);
    lp.connect(fb);
    fb.connect(dly);
    lp.connect(duck);
    next = ac.currentTime + 0.08;
  }
  const env = (g, t, a, d, v) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  };
  function noise(type, f0, f1, q, a, d, v, w = 0.5, dl = 0, to = null) {
    const t = ac.currentTime + dl,
      s = ac.createBufferSource(),
      f = ac.createBiquadFilter(),
      g = ac.createGain();
    s.buffer = N;
    s.loop = true;
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(f1, t + a + d);
    env(g, t, a, d, v);
    s.connect(f);
    f.connect(g);
    g.connect(to || out);
    if (w && !to) g.connect(wet);
    s.start(t, Math.random());
    s.stop(t + a + d + 0.05);
  }
  function tone(f0, f1, a, d, v, type = "sine", dl = 0) {
    const t = ac.currentTime + dl,
      o = ac.createOscillator(),
      g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + a + d);
    env(g, t, a, d, v);
    o.connect(g);
    g.connect(out);
    g.connect(wet);
    o.start(t);
    o.stop(t + a + d + 0.05);
  }

  /* ---- the music: A minor, four chords, 104 beats a minute ---- */
  const BPM = 104,
    S16 = 60 / BPM / 4,
    hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const CH = [
      [57, 60, 64, 67, 71],
      [53, 57, 60, 64, 67],
      [48, 55, 60, 64, 67],
      [55, 59, 62, 67, 69],
    ],
    BASS = [33, 29, 36, 31],
    ARP = [0, 2, 4, 3, 1, 4, 2, 3, 0, 3, 4, 1, 2, 4, 3, 2],
    LEAD = [
      [0, 76],
      [6, 79],
      [12, 83],
      [24, 81],
      [32, 79],
      [38, 76],
      [48, 74],
      [56, 71],
    ];
  function note(t, f, d, v, type, cut, dest, res = 1, det = 0) {
    const o = ac.createOscillator(),
      g = ac.createGain(),
      l = ac.createBiquadFilter();
    o.type = type;
    o.frequency.value = f;
    o.detune.value = det;
    l.type = "lowpass";
    l.Q.value = res;
    l.frequency.setValueAtTime(cut, t);
    l.frequency.exponentialRampToValueAtTime(Math.max(120, cut * 0.3), t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(l);
    l.connect(g);
    dest.forEach((x) => g.connect(x));
    o.start(t);
    o.stop(t + d + 0.03);
  }
  function pad(t, c, d, v) {
    c.forEach((m, i) =>
      [-7, 7].forEach((det) => {
        const o = ac.createOscillator(),
          g = ac.createGain(),
          l = ac.createBiquadFilter();
        o.type = "sawtooth";
        o.frequency.value = hz(m);
        o.detune.value = det + i;
        l.type = "lowpass";
        l.frequency.setValueAtTime(420 + 500 * level, t);
        l.frequency.linearRampToValueAtTime(700 + 1300 * level, t + d * 0.6);
        l.frequency.linearRampToValueAtTime(420 + 400 * level, t + d);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(v, t + d * 0.22);
        g.gain.linearRampToValueAtTime(0.0001, t + d * 1.12);
        o.connect(l);
        l.connect(g);
        g.connect(duck);
        g.connect(wet);
        o.start(t);
        o.stop(t + d * 1.14);
      }),
    );
  }
  function seq(t) {
    const bar = (step >> 4) & 3,
      s = step & 15,
      c = CH[bar],
      l = level;
    if (!s) pad(t, c, S16 * 16, 0.021);
    if (l > 0.06 || !(s & 1))
      note(t, hz(c[ARP[s] % 5] + 12), 0.22, 0.05 + 0.025 * l, "triangle", 1500 + 2600 * l + 700 * Math.sin(step * 0.13), [duck, dly], 3);
    if (l > 0.16 && !(s & 1)) note(t, hz(BASS[bar] + (s === 14 ? 12 : 0)), S16 * 1.7, 0.2, "sawtooth", 260 + 420 * l, [duck], 5);
    if (l > 0.16 && !(s & 3)) {
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.frequency.setValueAtTime(150, t);
      o.frequency.exponentialRampToValueAtTime(43, t + 0.11);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.62, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(g);
      g.connect(mus);
      o.start(t);
      o.stop(t + 0.32);
      duck.gain.setValueAtTime(0.38, t);
      duck.gain.linearRampToValueAtTime(1, t + S16 * 3);
      kicks.push(t);
      if (kicks.length > 12) kicks.shift();
    }
    const dl = t - ac.currentTime;
    if (l > 0.4 && (s & 3) === 2) noise("highpass", 7800, 9000, 0.7, 0.001, 0.05, 0.075, 0, dl, mus);
    if (l > 0.4 && l < 2 && s & 1) noise("highpass", 9500, 9800, 0.7, 0.001, 0.022, 0.03, 0, dl, mus);
    if (l > 0.4 && (s === 4 || s === 12)) {
      noise("bandpass", 1900, 1500, 0.8, 0.001, 0.16, 0.2, 0, dl, mus);
      noise("highpass", 4200, 3000, 0.5, 0.001, 0.09, 0.08, 0, dl, mus);
    }
    if (l > 0.7)
      LEAD.forEach(([p, m]) => {
        if (p === (step & 63)) {
          note(t, hz(m), 0.9, 0.075, "sine", 5200, [duck, dly, wet]);
          note(t, hz(m + 12), 0.35, 0.03, "sine", 6000, [dly]);
        }
      });
    step++;
  }
  function run(ahead = 0.2) {
    if (!ac) return;
    const lim = ac.currentTime + ahead;
    if (next < ac.currentTime - 0.3) next = ac.currentTime + 0.05;
    while (next < lim) {
      seq(next);
      next += S16;
    }
  }
  const FX = {
    boom() {
      tone(120, 30, 0.005, 1.2, 0.8);
      noise("lowpass", 900, 80, 0.6, 0.005, 1, 0.5);
    },
    whoosh() {
      noise("bandpass", 260, 1500, 1.1, 0.22, 0.42, 0.7);
    },
    ding() {
      [880, 1318.5, 1760].forEach((f, i) => tone(f, f * 0.998, 0.004, 0.7 - i * 0.15, 0.17 / (i + 1), "sine", i * 0.05));
    },
    crack() {
      noise("highpass", 2600, 5200, 0.8, 0.001, 0.09, 0.5);
      noise("bandpass", 3400, 1400, 4, 0.001, 0.16, 0.4);
      [2300, 3100, 4300].forEach((f, i) => tone(f, f * 0.97, 0.001, 0.22, 0.05, "triangle", 0.02 + i * 0.03));
      tone(150, 60, 0.002, 0.12, 0.3);
    },
    tinkle() {
      const f = 2200 + Math.random() * 2600;
      tone(f, f * 0.985, 0.001, 0.16 + Math.random() * 0.2, 0.08);
    },
    zap() {
      noise("bandpass", 1800, 5200, 2.5, 0.002, 0.2, 0.8);
      tone(90, 60, 0.002, 0.18, 0.24, "sawtooth");
    },
    charge() {
      tone(70, 420, 0.5, 0.5, 0.14, "sawtooth");
    },
    pick() {
      tone(520, 1040, 0.004, 0.16, 0.2, "triangle");
      tone(1560, 2080, 0.004, 0.22, 0.09, "sine", 0.05);
    },
    thunder() {
      noise("highpass", 3200, 900, 0.6, 0.001, 0.12, 0.75);
      noise("lowpass", 1500, 60, 0.5, 0.004, 1.9, 0.8);
      tone(70, 26, 0.004, 1.6, 0.55);
      for (let i = 0; i < 5; i++) noise("lowpass", 500, 90, 0.7, 0.01, 0.25 + Math.random() * 0.3, 0.3, 0.5, 0.15 + Math.random() * 0.9);
    },
    far() {
      noise("lowpass", 320, 50, 0.6, 0.35, 2.4, 0.7);
    },
    fire() {
      noise("lowpass", 380, 1500, 0.8, 0.1, 0.9, 0.4);
      noise("bandpass", 900, 420, 0.7, 0.16, 1.1, 0.2);
      for (let i = 0; i < 9; i++) noise("highpass", 2500, 3500, 1, 0.001, 0.02, 0.22, 0.1, 0.1 + Math.random() * 1.1);
    },
    freeze() {
      noise("highpass", 7000, 3400, 1.2, 0.05, 0.7, 0.16);
      for (let i = 0; i < 9; i++) {
        const f = 1700 + i * 330 + Math.random() * 160;
        tone(f, f * 1.01, 0.002, 0.4, 0.028, "sine", i * 0.035);
      }
    },
    grav() {
      tone(46, 118, 0.5, 0.35, 0.4, "sine");
      tone(92, 30, 0.3, 0.8, 0.22, "sawtooth");
      noise("bandpass", 200, 2200, 3, 0.6, 0.12, 0.2);
    },
    nova() {
      noise("lowpass", 7000, 120, 0.6, 0.003, 1.8, 0.7);
      tone(210, 24, 0.003, 1.9, 0.7);
      [523, 784, 1046, 1568].forEach((f, i) => tone(f, f * 0.5, 0.003, 1.4, 0.04, "sine", i * 0.02));
    },
    chime() {
      [1046.5, 1318.5, 1568, 2093, 2637].forEach((f, i) => {
        tone(f, f, 0.002, 0.9 - i * 0.1, 0.075, "sine", i * 0.055);
        tone(f * 2.76, f * 2.76, 0.001, 0.2, 0.014, "sine", i * 0.055);
      });
    },
    splash() {
      noise("bandpass", 700, 2100, 0.9, 0.008, 0.26, 0.62);
      noise("highpass", 2400, 5200, 0.7, 0.03, 0.34, 0.2);
    },
    rise2() {
      [440, 660, 880, 1320].forEach((f, i) => {
        tone(f, f * 1.5, 0.01, 0.34, 0.09, "sawtooth", i * 0.07);
      });
      noise("highpass", 3000, 9000, 0.8, 0.3, 0.3, 0.2);
    },
    rise() {
      tone(55, 330, 2.6, 0.3, 0.2, "sawtooth");
      noise("bandpass", 200, 5200, 1.4, 2.7, 0.2, 0.22);
    },
  };
  return {
    toggle() {
      if (!ac) start();
      on = !on;
      ac.resume();
      out.gain.cancelScheduledValues(ac.currentTime);
      out.gain.setTargetAtTime(on ? 1.3 : 0.0001, ac.currentTime, 0.12);
      clearInterval(timer);
      if (on) {
        next = ac.currentTime + 0.06;
        timer = setInterval(run, 60);
      }
      return on;
    },
    hide(h) {
      if (ac) h || !on ? ac.suspend() : ac.resume();
    },
    level(v) {
      level += (v - level) * 0.03;
    },
    /* 1 on the beat, falling to 0: the page pulses with it */
    beat() {
      if (!on || !ac) return 0;
      const t = ac.currentTime;
      let b = 0;
      for (const q of kicks) if (q <= t) b = Math.max(b, Math.exp(-(t - q) * 7));
      return b;
    },
    play(n, gap = 0.05) {
      if (!on || !ac || !FX[n]) return;
      const t = ac.currentTime;
      if (t - (last[n] || -9) < gap) return;
      last[n] = t;
      try {
        FX[n]();
      } catch (e) {}
    },
    _test(ctx, lv, secs, fx) {
      start(ctx);
      level = lv;
      on = true;
      while (next < secs) {
        seq(next);
        next += S16;
      }
      if (fx) FX[fx]();
    },
  };
}
