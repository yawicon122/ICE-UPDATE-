/* The polar bear, drawn live by the graphics chip. He is one soft body made of round shapes that melt into each other (the same drawing as in his videos), so he is sharp at any size,
   moves with every picture of the screen and never has a see-through arm. A phone that cannot do this gets the picture sheets instead (bearkit.js).
   All numbers are in his own units: he is 760 tall, y goes down, 0,0 is between his feet. */
const S = Math.sin, C = Math.cos, PI = Math.PI, sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, mix = (a, b, m) => a + (b - a) * m, wink = (u, at) => Math.max(0, 1 - Math.abs(u - at) / 0.035);
const track = (u, k) => { for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return mix(k[i - 1][1], k[i][1], sm((u - k[i - 1][0]) / (k[i][0] - k[i - 1][0]))); return k[k.length - 1][1]; };

/* ---------- his moves. L, R: an arm as two angles: the upper arm (0 hangs down, 1.57 straight out, 3.14 up) and how far the elbow bends on ---------- */
const stand = () => ({ lean: 0, shift: 0, bob: 0, hop: 0, breath: 0, yaw: 0, tilt: 0, nod: 0, blink: 0, mouth: 0, joy: 0, turn: 0, belly: 0, hip: 1, L: [0.30, 0.12], R: [0.30, 0.12], fl: [0, 0], fr: [0, 0], mood: 0 });          // mood: 0 smile, 1 worried, 2 focus
const arms = (P, l, r) => { P.L = l; P.R = r || l.slice(); return P; };
const M = {
  cheer(u) {                                                      // a jump for joy: down, up with the arms swinging, down again
    const P = stand(), air = Math.max(0, Math.min(1, (u - 0.20) / 0.50)), hop = 4 * air * (1 - air), low = track(u, [[0, 0], [0.13, 1], [0.22, 0], [0.69, 0], [0.77, 0.85], [1, 0]]), phi = track(u, [[0, 0.30], [0.13, 0.52], [0.36, 2.66], [0.54, 2.66], [0.76, 0.62], [1, 0.30]]), bend = track(u, [[0, 0.12], [0.13, 0.62], [0.36, 0.20], [0.54, 0.24], [0.76, 0.70], [1, 0.12]]), up = track(u, [[0.16, 0], [0.36, 1], [0.54, 1], [0.74, 0]]), sway = 0.10 * S(6 * PI * u) * up;
    arms(P, [phi + sway, bend], [phi - sway, bend]); P.bob = -44 * low; P.hop = 132 * hop; P.tilt = 0.05 * S(2 * PI * u); P.nod = -hop + 0.7 * low; P.belly = 12 * low - 9 * hop; P.fl = [-12 * hop, 30 * hop]; P.fr = [12 * hop, 16 * hop]; P.joy = track(u, [[0, 0.75], [0.2, 1], [0.8, 1], [1, 0.75]]); P.mouth = 0.42 + 0.5 * up; return P;
  },
  wave(u) { const P = stand(), s = S(4 * PI * u), th = 0.16 + 0.40 * s, phi = 2.20 + 0.05 * s; arms(P, [0.33 + 0.03 * S(2 * PI * u), 0.16], [phi, PI - th - phi]); P.tilt = 0.055 * C(2 * PI * u); P.lean = -0.028 + 0.014 * S(2 * PI * u); P.bob = 3 * s; P.yaw = 0.06 * S(2 * PI * u); P.breath = S(2 * PI * u); P.joy = 0.30; P.mouth = 0.34 + 0.10 * s; P.blink = wink(u, 0.70); return P; },
  talk(u) { const P = stand(), a = S(2 * PI * u), b = S(4 * PI * u), d = S(4 * PI * u + 1.7); arms(P, [0.66 + 0.05 * a, 1.62 + 0.26 * d], [0.78 + 0.08 * a, 1.72 + 0.30 * b]); P.tilt = 0.045 * S(2 * PI * u + 0.8); P.lean = 0.022 * a; P.bob = 3 * b; P.yaw = 0.13 * S(2 * PI * u + 0.3); P.nod = 0.5 * b; P.breath = b; P.mouth = 0.10 + 0.42 * Math.abs(S(5 * PI * u)) * (0.6 + 0.4 * S(6 * PI * u)); P.joy = 0.12; P.blink = Math.max(wink(u, 0.30), wink(u, 0.86)); return P; },
  idle(u) { const P = stand(), a = S(2 * PI * u); arms(P, [0.30 + 0.02 * a, 0.12 + 0.03 * a]); P.tilt = 0.03 * a; P.lean = 0.012 * a; P.shift = 3 * a; P.bob = 2.5 * a; P.breath = a; P.yaw = 0.09 * a; P.blink = Math.max(wink(u, 0.22), wink(u, 0.74)); return P; },
  lift(u) { const P = stand(), e = sm(u); arms(P, [mix(1.12, 2.36, e), mix(2.02, 0.92, e)]); P.bob = -84 * (1 - e); P.nod = -0.9; P.tilt = 0.02 * S(9 * u); P.belly = 14 * (1 - e); P.fl = [-12 * (1 - e), 0]; P.fr = [12 * (1 - e), 0]; P.mood = u < 0.8 ? 2 : 0; P.joy = sm((u - 0.7) / 0.3); P.mouth = 0.25 + 0.5 * sm((u - 0.6) / 0.4); return P; },
  down(u) { const e = sm(u), P = M.lift(1 - u); P.mood = 1; P.joy = 0; P.mouth = 0.55; P.bob = -118 * e; P.nod = 0.9 * e; P.belly = 22 * e; P.fl = [-20 * e, 0]; P.fr = [20 * e, 0]; P.tilt = 0.05 * S(7 * u); P.lean = 0.10 * e; return P; },
  push(u) { const P = stand(), s = S(2 * PI * u), c = C(2 * PI * u), q = S(4 * PI * u); P.lean = 0.25 + 0.02 * q; P.shift = -26; P.bob = -14 + 5 * q; P.yaw = 0.70; P.turn = 0.92; P.tilt = -0.10; P.L = P.R = null; P.r = [74 + 3 * q, 34, 142 + 4 * q, -22]; P.l = [114 + 3 * q, 44, 214 + 4 * q, 30]; P.fl = [-40 + 30 * c, 26 * Math.max(0, s)]; P.fr = [-26 - 30 * c, 26 * Math.max(0, -s)]; P.mood = 2; P.mouth = 0.22 + 0.1 * q; P.nod = 0.4; return P; },
  walk(u) {                                                       // he strolls to the right: the foot that carries him stays where it is on the floor, the arms swing against the legs
    const P = stand(), s = S(2 * PI * u), c = C(2 * PI * u), q = C(4 * PI * u), foot = (t) => { t = ((t % 1) + 1) % 1; return t < 0.56 ? [mix(80, -80, t / 0.56), 0] : [mix(-80, 80, sm((t - 0.56) / 0.44)), 44 * S(PI * (t - 0.56) / 0.44)]; };
    P.lean = 0.05 + 0.010 * q; P.turn = 0.60; P.yaw = 0.50 + 0.04 * s; P.bob = -7 - 7 * q; P.tilt = -0.03 + 0.03 * s; P.shift = 2 * s; P.nod = 0.4 * q; P.fl = foot(u); P.fr = foot(u + 0.5); P.fl[0] += 78; P.fr[0] -= 78; P.hip = 0; P.L = P.R = null;
    const a = (x, b) => { const y = x + b; return [118 * S(x), 118 * C(x), 118 * S(x) + 104 * S(y), 118 * C(x) + 104 * C(y)]; }; P.l = a(-0.20 - 0.36 * c, 0.32 - 0.16 * c); P.r = a(0.32 + 0.34 * c, 0.42 + 0.16 * c); P.joy = 0.2; P.mouth = 0.16 + 0.06 * q; P.blink = wink(u % 1, 0.4); return P;
  },
  flop(u) { const P = M.down(1); P.lie = sm(u); P.yaw = 0.16 * P.lie; P.blink = sm((u - 0.45) / 0.4); P.mouth = 0.55 * (1 - P.lie) + 0.10 * P.lie; P.nod = 0; return P; }
};
const reach = (P, s) => { const a = P[s], q = P[s.toLowerCase()], g = s === "L" ? -1 : 1; if (!a) return q; const x = g * 118 * S(a[0]), y = 118 * C(a[0]); return [x, y, x + g * 104 * S(a[0] + a[1]), y + 104 * C(a[0] + a[1])]; };          // elbow and wrist, seen from the shoulder
const pair = (a, b, m) => a.map((v, i) => mix(v, b[i], m));
const into = (f) => (u) => { const A = stand(), Z = f(0), m = sm(u), P = stand(); for (const k in P) if (typeof P[k] === "number") P[k] = mix(A[k], Z[k], m); P.fl = pair(A.fl, Z.fl, m); P.fr = pair(A.fr, Z.fr, m); P.mood = m < 0.5 ? A.mood : Z.mood; if (Z.L) { P.L = pair(A.L, Z.L, m); P.R = pair(A.R, Z.R, m); } else { P.l = pair(reach(A, "L"), reach(Z, "L"), m); P.r = pair(reach(A, "R"), reach(Z, "R"), m); P.L = P.R = null; } return P; };
for (const k of ["wave", "talk", "push", "lift"]) M[k + "in"] = into(M[k]);

/* ---------- from a move to the places of all his joints ---------- */
const turnBy = (x, y, cx, cy, a) => [cx + (x - cx) * C(a) - (y - cy) * S(a), cy + (x - cx) * S(a) + (y - cy) * C(a)];
const limb = (sh, el, wr) => { const x = wr[0] - el[0], y = wr[1] - el[1], l = Math.max(32, Math.hypot(x, y)); return [sh, el, wr, [wr[0] + x / l * 16, wr[1] + y / l * 16], [x / l, y / l]]; };
const LIE = { head: [150, -88], ta: [62, -88], tb: [-104, -112], sh: [62, -84], be: [-60, -92], tilt: 0.14, L: limb([52, -78], [24, -48], [-34, -38]), R: limb([190, -76], [262, -52], [330, -40]), l: [[-168, -100], [-226, -60], [-256, -34]], r: [[-96, -90], [-118, -62], [-130, -34]] };          // lying flat on his belly
function bones(P) {
  const { lean, shift, breath: br, turn } = P, up = -P.bob - P.hop, U = (x, y) => { const q = turnBy(x, y, 0, -215, lean); return [q[0] + shift, q[1] + up]; }, w = C(turn);
  const K = { head: U(turn * 18, -672 + P.nod * 10 - br * 5), ta: U(0, -630), tb: U(0, -320), sh: U(0, -505 - br * 2), be: U(14 * turn, -248 + P.belly + 3 * br), tilt: lean + P.tilt, lean, lie: 0 };
  for (const [s, g] of [["L", -1], ["R", 1]]) {
    const sh = U(g * 100 * w - 26 * turn, -548 - br * 4 - g * turn * 12), a = reach(P, s), f = g < 0 ? P.fl : P.fr;
    K[s] = limb(sh, turnBy(sh[0] + a[0], sh[1] + a[1], sh[0], sh[1], lean * 0.6), turnBy(sh[0] + a[2], sh[1] + a[3], sh[0], sh[1], lean * 0.6)); K[s.toLowerCase()] = [U(g * 78 * C(turn * 0.65) * P.hip, -185), [g * 82 + f[0], -64 - f[1] - P.hop], [g * 84 + f[0], -33 - f[1] - P.hop]];
  }
  if (P.lie !== undefined) {                                      // he falls over: every joint goes to its place on the floor, on a little arc
    const m = P.lie, b = S(PI * m); for (const k of ["head", "ta", "tb", "sh", "be"]) K[k] = pair(K[k], LIE[k], m); for (const k of ["l", "r"]) K[k] = K[k].map((q, i) => pair(q, LIE[k][i], m));
    K.head[0] += 26 * b; K.head[1] -= 14 * b; K.tilt = mix(K.tilt, LIE.tilt, m); K.lean = mix(lean, 0, m); K.lie = m; for (const k of ["L", "R"]) { const q = K[k].map((v, i) => pair(v, LIE[k][i], m)); q[1][1] -= 24 * b; q[2][1] -= 30 * b; K[k] = limb(q[0], q[1], q[2]); }
  }
  return K;
}

/* ---------- the drawing ---------- */
const FS = `precision highp float;
uniform vec4 V, T, A, F; uniform vec2 Z, J[21], Q[11]; uniform vec3 E[2]; uniform vec2 Y;
const vec3 FUR = vec3(248., 241., 228.) / 255., SHADE = vec3(229., 219., 202.) / 255., LINE = vec3(33., 28., 30.) / 255., DARK = vec3(24., 21., 24.) / 255.;
float ell(vec2 p, vec2 c, vec2 r, float a) { p -= c; float x = cos(a), y = sin(a); p = vec2(p.x * x + p.y * y, p.y * x - p.x * y); float k = length(p / r); return k * (k - 1.) / max(length(p / (r * r)), 1e-6); }
float ell(vec2 p, vec2 c, vec2 r) { p -= c; float k = length(p / r); return k * (k - 1.) / max(length(p / (r * r)), 1e-6); }
float cone(vec2 p, vec2 a, float ra, vec2 b, float rb) { p -= a; b -= a; float h = dot(b, b), e = ra - rb; if (h <= e * e + 1e-6) return min(length(p) - ra, length(p - b) - rb); vec2 q = vec2(abs(p.x * b.y - p.y * b.x), dot(p, b)) / h, c = vec2(sqrt(h - e * e), e); float k = c.x * q.y - c.y * q.x, n = dot(q, q); return k < 0. ? sqrt(h * n) - ra : k > c.x ? sqrt(max(h * (n + 1. - 2. * q.y), 0.)) - rb : dot(c, q) - ra; }
float seg(vec2 p, vec2 a, vec2 b, float w) { p -= a; b -= a; return length(p - b * clamp(dot(p, b) / max(dot(b, b), 1e-6), 0., 1.)) - w; }
float melt(float a, float b, float k) { k = max(k, 1e-4); float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float cov(float d, float o) { return clamp(.5 - (d * V.x + o * V.x), 0., 1.); }
float headD(vec2 p) { return melt(melt(ell(p, J[0], vec2(101., 84.), T.x), length(p - E[0].xy) - E[0].z, 7.), length(p - E[1].xy) - E[1].z, 7.); }
float bodyD(vec2 p) {
  float d = melt(cone(p, J[1], A.x, J[2], A.y), ell(p, J[0], vec2(101., 84.), T.x), 60.); d = melt(d, ell(p, J[3], Z, T.y), 70.); d = melt(d, ell(p, J[4], A.zw, T.y * .5), 60.);
  if (p.y < J[0].y + 60.) d = melt(melt(d, length(p - E[0].xy) - E[0].z, 7.), length(p - E[1].xy) - E[1].z, 7.);
  float l = min(melt(cone(p, J[15], 64., J[16], 55.), ell(p, J[17], vec2(64., 33.)), 26.), melt(cone(p, J[18], 64., J[19], 55.), ell(p, J[20], vec2(64., 33.)), 26.)); return melt(d, l, 30.);
}
float upD(vec2 p, vec2 s, vec2 e) { return cone(p, s, 50., e, 44.); }
float foreD(vec2 p, vec2 e, vec2 w, vec2 h) { return melt(cone(p, e, 44., w, 38.), length(p - h) - 41., 14.); }
float root(vec2 p, vec2 s) { return 34. * clamp(1. - (length(p - s) - 30.) / 85., 0., 1.); }
float allD(vec2 p) { float d = melt(bodyD(p), melt(upD(p, J[5], J[6]), foreD(p, J[6], J[7], J[8]), 10.), root(p, J[5])); return melt(d, melt(upD(p, J[10], J[11]), foreD(p, J[11], J[12], J[13]), 10.), root(p, J[10])); }
vec3 face(vec2 p, vec3 c) {
  c = mix(c, vec3(176., 171., 166.) / 255., clamp(.5 - ell(p, Q[0], vec2(33. * (.8 + .2 * cos(T.z)), 25.)) / 2.5, 0., 1.) * .8);
  float shut = max(F.x, F.z), open = F.y + (1. - F.y) * F.z * .52;
  for (int i = 0; i < 2; i++) {
    vec2 e = i == 0 ? Q[1] : Q[2], b0 = i == 0 ? Q[3] : Q[5], b1 = i == 0 ? Q[4] : Q[6]; float f = i == 0 ? Q[7].x : Q[7].y; if (f < .15) continue;
    vec2 q = vec2(p.x, p.y + F.z * (4. - .065 * (p.x - e.x) * (p.x - e.x))); c = mix(c, DARK, cov(ell(q, e, vec2(7.6 * (.55 + .45 * f) + 2. * shut, 9.6 * (1. - .68 * shut))), 0.)); c = mix(c, vec3(1.), cov(length(p - e - vec2(2.2 * f, -3.6 * (1. - shut))) - 2.5, 0.) * (1. - shut)); if (F.w > .5) c = mix(c, LINE, cov(seg(p, b0, b1, 2.6), 0.));
  }
  vec2 n = Q[8], s = n + vec2(0., 10.), m = Q[9]; c = mix(c, DARK, cov(melt(ell(p, n - vec2(0., 2.), vec2(19., 11.5)), length(p - n - vec2(0., 6.)) - 7., 8.), 0.)); c = mix(c, vec3(1.), cov(ell(p, n - 5., vec2(5., 2.4)), 0.) * .7);
  if (open > .025) { vec2 r = vec2(12. + 6. * open + 5. * F.z, 1. + 18. * open), o = m + vec2(0., r.y * .55); float d = ell(p, o, r); c = mix(c, LINE, cov(d, -1.9)); c = mix(c, vec3(128., 40., 52.) / 255., cov(d, 2.2)); c = mix(c, vec3(236., 124., 136.) / 255., cov(max(d, ell(p, o + vec2(0., r.y * .55), r * vec2(.6, .45))), 2.2)); }
  else { vec2 a = abs(p - m) * vec2(1., 0.) + vec2(0., p.y - m.y); float g = F.w > 1.5 ? .4 : 1.; float d = F.w > .5 && F.w < 1.5 ? min(seg(a, vec2(12., 7.), vec2(5., 2.), 2.4), seg(a, vec2(5., 2.), vec2(0., 2.), 2.4)) : min(min(seg(a, vec2(0.), vec2(6., 4. * g), 2.4), seg(a, vec2(6., 4. * g), vec2(12., 3. * g), 2.4)), seg(a, vec2(12., 3. * g), vec2(16., -g), 2.4)); c = mix(c, LINE, cov(d, 0.)); }
  return mix(c, LINE, cov(seg(p, s, m, 2.4), 0.));
}
vec3 arm(vec2 p, vec3 c, vec3 fur, vec2 s, vec2 e, vec2 w, vec2 h, vec2 v, float under, float whole) {
  float u = upD(p, s, e), f = foreD(p, e, w, h), d = melt(u, f, 10.); if (d > 24.) return c; float ds = length(p - s), over = under * max(smoothstep(-5., 5., u - f), smoothstep(64., 108., ds));
  c = mix(c, vec3(91., 76., 77.) / 255., (1. - smoothstep(0., 22., d)) * over * .30);
  if (d < 6.) {
    vec2 g = vec2(melt(upD(p + vec2(3., 0.), s, e), foreD(p + vec2(3., 0.), e, w, h), 10.), melt(upD(p + vec2(0., 3.), s, e), foreD(p + vec2(0., 3.), e, w, h), 10.)) - d; float k = smoothstep(-32., -6., d) * clamp(dot(g, vec2(.55, .83)) / (length(g) + 1e-5), 0., 1.);
    c = mix(c, fur - k * (FUR - SHADE), cov(d, 3.25) * over); c = mix(c, LINE, clamp(.5 - (abs(d) - 3.25) * V.x, 0., 1.) * over); c = mix(c, LINE, clamp(.5 - (abs(f) - 3.25) * V.x, 0., 1.) * cov(u, 7.8) * smoothstep(52., 78., length(p - e)));
    if (length(p - h) < 54.) { float q = 1e3; for (int i = 0; i < 3; i++) { float o = float(i - 1) * .55; vec2 n = vec2(v.x * cos(o) - v.y * sin(o), v.x * sin(o) + v.y * cos(o)); q = min(q, seg(p, h + n * 32., h + n * 42., 3.2)); } c = mix(c, LINE, cov(q, 0.) * whole * dot(v, v)); }
  }
  return c;
}
void main() {
  vec2 p = vec2(gl_FragCoord.x - V.y, V.w - gl_FragCoord.y - V.z) / (V.x * Y); gl_FragColor = vec4(0.);
  float body = bodyD(p), dl = melt(upD(p, J[5], J[6]), foreD(p, J[6], J[7], J[8]), 10.), dr = melt(upD(p, J[10], J[11]), foreD(p, J[11], J[12], J[13]), 10.), d = melt(melt(body, dl, root(p, J[5])), dr, root(p, J[10])); if (d * V.x > .6) return;
  float a = cov(d, 0.), light = 0.;
  if (d > -56.) { vec2 g = vec2(allD(p - vec2(13., 0.)) - allD(p + vec2(13., 0.)), allD(p - vec2(0., 13.)) - allD(p + vec2(0., 13.))); light = clamp(2.3 / (1. + exp(-1.7 * d / 18.)), 0., 1.) * dot(g, vec2(.66, .75)) / (length(g) + 1e-5) * smoothstep(0., 9., length(g)); }
  vec3 fur = FUR - vec3(46., 36., 17.) / 255. * clamp(.13 + .00033 * (p.y + 510.) - .68 * light, -.21, 1.), c = mix(LINE, fur, cov(d, 6.5)), ear = vec3(214., 203., 189.) / 255.;
  for (int i = 0; i < 2; i++) c = mix(c, ear, cov(length(p - E[i].xy) - E[i].z * .55, 0.) * cov(d, 6.5));
  if (length(p - J[0]) < 118.) c = face(p, c);
  float inside = cov(body, 7.8); c = arm(p, c, fur, J[5], J[6], J[7], J[8], J[9], max(inside, cov(dr, 7.8)), a); c = arm(p, c, fur, J[10], J[11], J[12], J[13], J[14], max(inside, cov(dl, 7.8)), a);
  for (int i = 0; i < 2; i++) { vec2 f = i == 0 ? J[17] : J[20]; if (length(p - f) < 60.) { float q = 1e3; for (int j = 0; j < 4; j++) { float x = -33. + 21. * float(j); q = min(q, seg(p, f + vec2(x, 18.), f + vec2(x * 1.05, 29.), 3.4)); } c = mix(c, LINE, cov(q, 0.) * a); } }
  if (T.w > 0.) { float h = headD(p); if (h * V.x < .6) { vec3 k = mix(LINE, FUR - vec3(46., 36., 17.) / 255. * clamp(.13 + .00033 * (p.y + 510.) + .30 * clamp((p.y - J[0].y) / 90., 0., 1.), -.2, 1.), cov(h, 6.5)); for (int i = 0; i < 2; i++) k = mix(k, ear, cov(length(p - E[i].xy) - E[i].z * .55, 0.) * cov(h, 6.5)); k = face(p, k); c = mix(c, k, cov(h, 0.) * T.w); } }
  gl_FragColor = vec4(c * a, a);
}`;
let gl = null, can = null, prog = null, at = {}, state = 0, par = null, born = 0;                   // state: 0 not asked yet, 1 the drawing is being prepared, 2 ready, 3 not on this phone
const off = () => { state = 3; gl = null; };
export function prepare() {
  if (state) return; state = 1; born = performance.now();
  try {
    can = document.createElement("canvas"); can.width = can.height = 2; const o = { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false, failIfMajorPerformanceCaveat: !/[?&]soft\b/.test(location.search) };
    gl = can.getContext("webgl", o); if (!gl) return off(); can.addEventListener("webglcontextlost", off); par = gl.getExtension("KHR_parallel_shader_compile");
    const s = (t, x) => { const q = gl.createShader(t); gl.shaderSource(q, x); gl.compileShader(q); gl.attachShader(prog, q); }; prog = gl.createProgram(); s(gl.VERTEX_SHADER, "attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }"); s(gl.FRAGMENT_SHADER, FS); gl.linkProgram(prog);
  } catch (e) { off(); }
}
/* true as soon as he can be drawn live, false while it is being prepared, null if this phone needs the pictures */
export function live(name) {
  if (state === 3 || !M[name]) return null; if (state === 2) return true; prepare(); if (state !== 1) return null; if (par ? !gl.getProgramParameter(prog, par.COMPLETION_STATUS_KHR) : performance.now() - born < 500) return false;          // asking too early would make the page wait
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { if (window.ICE_LOG) console.log(gl.getShaderInfoLog(gl.getAttachedShaders(prog)[1])); off(); return null; }
  gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(gl.getAttribLocation(prog, "a"), 2, gl.FLOAT, false, 0, 0);
  for (const k of ["V", "T", "A", "F", "Z", "J", "Q", "E", "Y"]) at[k] = gl.getUniformLocation(prog, k); state = 2; return true;
}
const J = new Float32Array(42), Q = new Float32Array(22), E = new Float32Array(6);
/* x, y: his feet, h: his height, px: real pixels per unit of g. sway: he leans a little (for a pose he keeps for a while) */
export function paint(g, name, u, x, y, h, px, { flip = 1, sx = 1, sy = 1, alpha = 1, sway = 0 } = {}) {
  const P = M[name](/in$|^lift$|^down$|^flop$/.test(name) ? Math.max(0, Math.min(1, u)) : ((u % 1) + 1) % 1); if (sway) { P.lean += sway; P.tilt -= sway * 0.6; }
  const K = bones(P), m = K.lie, k = h * px / 760, W = Math.ceil(h * px * 1.26), H = Math.ceil(h * px * 1.36), bx = Math.floor(x * px - W / 2), by = Math.floor(y * px - H * 0.965), yaw = P.yaw, c = C(K.tilt), s = S(K.tilt);
  [K.head, K.ta, K.tb, K.sh, K.be, ...K.L, ...K.R, ...K.l, ...K.r].forEach((q, i) => { J[i * 2] = q[0]; J[i * 2 + 1] = q[1]; });
  const on = (fx, d, w) => { const a = Math.asin(Math.max(-1, Math.min(1, fx / 96))) + w; return [(96 + d) * S(a), C(a)]; }, spot = (i, fx, fy, d = 0) => { const q = on(fx, d, yaw)[0]; Q[i * 2] = K.head[0] + q * c - fy * s; Q[i * 2 + 1] = K.head[1] + q * s + fy * c; }, bt = P.mood === 1 ? -0.38 : 0.18;
  [-1, 1].forEach((d, i) => { const q = on(d * 80, 0, yaw * 0.7); E[i * 3] = K.head[0] + q[0] * c + 55 * s; E[i * 3 + 1] = K.head[1] + q[0] * s - 55 * c; E[i * 3 + 2] = 27 * (0.82 + 0.18 * q[1]); spot(1 + i, d * 37, -22); spot(3 + i * 2, d * 27, -40 + bt * 7); spot(4 + i * 2, d * 47, -40 - bt * 7); Q[14 + i] = on(d * 37, 0, yaw)[1]; }); spot(0, 0, 24, 14); spot(8, 0, 2, 16); spot(9, 0, 26, 14);
  if (can.width < W || can.height < H || can.width > W * 2.2) { can.width = W; can.height = H; } gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform4f(at.V, k, x * px - bx, y * px - by, H); gl.uniform2f(at.Y, flip * sx, sy); gl.uniform4f(at.T, K.tilt, K.lean, yaw, m ? sm((m - 0.22) / 0.4) : 0); gl.uniform4f(at.A, mix(97, 84, m), mix(150, 112, m), mix(149, 160, m), mix(112, 88, m)); gl.uniform2f(at.Z, mix(128, 118, m), mix(86, 80, m)); gl.uniform4f(at.F, P.blink, P.mouth, P.joy, P.mood); gl.uniform2fv(at.J, J); gl.uniform2fv(at.Q, Q); gl.uniform3fv(at.E, E); gl.drawArrays(gl.TRIANGLES, 0, 3);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = alpha; g.drawImage(can, 0, can.height - H, W, H, bx, by, W, H); g.restore(); return true;
}
