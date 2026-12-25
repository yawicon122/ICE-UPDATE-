/* The phone: metal frame, glass, cameras, and what is on its screen (lock screen, the message, the signal page with its chart).
   Everything is built once in its own small units (172 wide, 356 high) and then only moved and scaled. */
import {
  Group, Mesh, InstancedMesh, Object3D, BufferGeometry, Float32BufferAttribute, PlaneGeometry, BoxGeometry, CircleGeometry,
  MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, CanvasTexture, Color, SRGBColorSpace, LinearFilter,
  CustomBlending, OneFactor, OneMinusSrcColorFactor, DynamicDrawUsage
} from "./three.min.js";
import { outline, sweep, cap } from "./shapes.js";
import { LAMPS } from "./studio.js";
import { createBody } from "./body.js";
import { bars, NOW, NEXT, entry, stop, targets, inside, clamp, lerp, ease } from "./story.js";

export const PW = 172, PH = 356, D = 15;
const SW = PW - 7.4, SH = PH - 7.4, ZF = D / 2;                  // the lit part of the screen, and how far the front is from the middle
const OUT = "\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n";
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
export const GREEN = "#35e39b", RED = "#ff5d74", WHITE = "#eef2ff";

export function createPhone({ level, aniso, flake, wall, lensTex, studio }) {
  const g = new Group(), body = new Group(), scr = new Group(); g.add(body, scr); scr.position.z = ZF;
  const gold = { value: 0 }, path = outline(PW, PH, 35, level > 1 ? 18 : 12);

  const shell = createBody({ level, aniso, flake, path, gold, studio, PW, PH, D }), logo = shell.logo; body.add(shell.group);
  /* the light line: a thin light that runs around the edge of the phone, its colour follows the trade (see glow in story.js) */
  const lineU2 = { uC: { value: new Color(0.35, 0.72, 1) }, uT: { value: 0 }, uP: { value: 1 }, uL: { value: path[path.length - 1].l } };
  const glowLine = new ShaderMaterial({ uniforms: lineU2, vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 vUv;uniform vec3 uC;uniform float uT;uniform float uP;uniform float uL;void main(){float s=fract(vUv.x/uL-uT*.17),q=fract(vUv.x/uL*2.+uT*.11);float run=pow(s,9.)*1.7+pow(1.-abs(q*2.-1.),6.)*.35;vec3 c=uC*(.62+run*1.6)+vec3(1.)*pow(s,26.)*1.3;gl_FragColor=vec4(min(c*uP,vec3(2.4)),1.);${OUT}}` });
  body.add(new Mesh(sweep(path, [[[2.1, ZF + 0.02], [1.45, ZF - 0.1], [1.15, 7.1]]]), glowLine));
  const seam = new Mesh(sweep(path, [[[-0.05, -0.55], [-0.05, 0.55]]].map((S) => S.slice().reverse())), glowLine); body.add(seam);
  // the same light runs in a ring around the big lens
  const ringLine = new ShaderMaterial({ uniforms: { ...lineU2, uL: { value: Math.PI * 47 } }, vertexShader: glowLine.vertexShader, fragmentShader: glowLine.fragmentShader });
  shell.cam.add(new Mesh(sweep(shell.circ(23.7), [[[1.5, 4.75], [0.75, 4.95], [0, 4.75], [0, 4.4]]]), ringLine));

  /* ---------- what is on the screen ---------- */
  const Q = level > 2 ? 5.4 : 3.6, cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.round(w * Q); c.height = Math.round(h * Q); const x = c.getContext("2d"); x.scale(Q, Q); return [c, x]; };
  const tx = (c, mip = true) => { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = aniso; if (!mip) { t.generateMipmaps = false; t.minFilter = LinearFilter; } return t; };
  const font = (x, w, s) => (x.font = `${w} ${s}px ${FONT}`), rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
  const snow = (x, cx2, cy2, r, col) => { x.save(); x.strokeStyle = col; x.lineWidth = r * 0.2; x.lineCap = "round"; for (let i = 0; i < 6; i++) { x.save(); x.translate(cx2, cy2); x.rotate((i * Math.PI) / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r); x.moveTo(-r * 0.32, -r * 0.8); x.lineTo(0, -r * 0.5); x.lineTo(r * 0.32, -r * 0.8); x.stroke(); x.restore(); } x.restore(); };
  const clock = () => window.ICE_CLOCK || [new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }), new Date().toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" })];
  const status = (x) => { x.fillStyle = "#fff"; x.textBaseline = "middle"; font(x, 600, 7.6); x.textAlign = "left"; x.fillText(clock()[0], 17, 15); for (let i = 0; i < 4; i++) { rr(x, 121 + i * 3.3, 17.6 - 2 - i * 1.3, 2.2, 2 + i * 1.3, 0.5); x.globalAlpha = i < 3 ? 1 : 0.4; x.fill(); } x.globalAlpha = 1; x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 0.7; rr(x, 137, 12, 11.5, 6, 1.8); x.stroke(); rr(x, 138.2, 13.2, 7.4, 3.6, 0.9); x.fill(); };
  const S = { lock: cv(SW, SH), page: cv(SW, SH), note: cv(150, 50), next: cv(150, 50), less: cv(150, 50), news: cv(150, 50), pl: cv(74, 18), rows: cv(149, 100), tags: cv(64, 64), num: cv(120, 14) };
  const T = {}; for (const n in S) T[n] = tx(S[n][0], n !== "num");
  const IMG = flake.image, WALL = wall && wall.image;
  function drawLock() {
    const [c, x] = S.lock; x.fillStyle = "#081226"; x.fillRect(0, 0, SW, SH); if (WALL && WALL.width) { x.imageSmoothingQuality = "high"; x.drawImage(WALL, 0, 0, SW, SH); }
    const gr = x.createLinearGradient(0, 0, 0, 120); gr.addColorStop(0, "rgba(4,8,20,.42)"); gr.addColorStop(1, "rgba(4,8,20,0)"); x.fillStyle = gr; x.fillRect(0, 0, SW, 120);
    status(x); x.textAlign = "center"; x.textBaseline = "alphabetic"; x.fillStyle = "rgba(255,255,255,.85)"; font(x, 600, 9.5); x.fillText(clock()[1], SW / 2, 53);
    x.fillStyle = "#fff"; font(x, 600, 41); x.fillText(clock()[0], SW / 2, 91); x.fillStyle = "rgba(255,255,255,.8)"; rr(x, SW / 2 - 24, SH - 9, 48, 2.2, 1.1); x.fill(); T.lock.needsUpdate = true;
  }
  /* a message on the lock screen. kind: the signal has the snowflake, a lesson a play button, news a bell */
  const KIND = { s: ["#79c9ff", "#1a4d9e"], l: ["#ffe09a", "#c98a1e"], n: ["#ffb08a", "#d4502a"] };
  function drawNote(n, title, line, kind = "s", when = "now") {
    const [c, x] = S[n], [c0, c1] = KIND[kind]; x.clearRect(0, 0, 150, 50); rr(x, 0.5, 0.5, 149, 49, 13); x.fillStyle = "rgba(236,243,255,.94)"; x.fill();
    const gr = x.createLinearGradient(9, 9, 40, 41); gr.addColorStop(0, c0); gr.addColorStop(1, c1); rr(x, 9, 9, 32, 32, 8.5); x.fillStyle = gr; x.fill();
    if (kind === "s") snow(x, 25, 25, 10, "#fff"); else if (kind === "l") { x.fillStyle = "#fff"; x.beginPath(); x.moveTo(20.5, 16.5); x.lineTo(34, 25); x.lineTo(20.5, 33.5); x.closePath(); x.lineJoin = "round"; x.lineWidth = 3; x.strokeStyle = "#fff"; x.stroke(); x.fill(); }
    else { x.strokeStyle = "#fff"; x.lineWidth = 2.1; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(16.5, 30); x.quadraticCurveTo(19, 28, 19, 22.5); x.arc(25, 22.5, 6, Math.PI, 0); x.quadraticCurveTo(31, 28, 33.5, 30); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(23, 33.6); x.quadraticCurveTo(25, 35.6, 27, 33.6); x.stroke(); }
    x.textAlign = "left"; x.textBaseline = "alphabetic"; x.fillStyle = "#4e5a74"; font(x, 600, 7); x.fillText("ICE UPDATE", 49, 15.5); x.textAlign = "right"; font(x, 500, 7); x.fillText(when, 141, 15.5); x.textAlign = "left"; x.fillStyle = "#0b1326"; font(x, 700, 9); x.fillText(title, 49, 28, 93); x.fillStyle = "#3a455e"; font(x, 500, 7.2); x.fillText(line, 49, 39, 93); T[n].needsUpdate = true;
  }
  /* how the example trade stands right now, in pips */
  let plKey = "";
  function drawPl(v, won) {
    const key = v + (won ? "w" : ""); if (key === plKey) return; plKey = key; const [c, x] = S.pl, t = (v > 0 ? "+" : v < 0 ? "-" : "") + Math.abs(v) + " pips"; x.clearRect(0, 0, 74, 18); font(x, 800, 8.8); const s = won ? "WIN +" + v : t, w = Math.min(73, x.measureText(s).width + 13);
    rr(x, 73.5 - w, 0.5, w, 17, 6); x.fillStyle = won ? "#ffd777" : v > 0 ? GREEN : v < 0 ? RED : "#2a3654"; x.fill(); x.fillStyle = v || won ? "#04120b" : "#c4d0ea"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, 73.5 - w / 2, 9.4, 70); T.pl.needsUpdate = true;
  }
  const CH = { x: 7, y: 97, w: SW - 14, h: 140 }, RW = { x: (SW - 149) / 2, y: 245, h: 18 };
  function drawPage() {
    const [c, x] = S.page, gr = x.createLinearGradient(0, 0, 0, SH); gr.addColorStop(0, "#0d1730"); gr.addColorStop(0.5, "#080e1e"); gr.addColorStop(1, "#060a16"); x.fillStyle = gr; x.fillRect(0, 0, SW, SH); status(x);
    snow(x, 21, 37, 5.4, "#a9dcff"); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#dfe8ff"; font(x, 600, 9); x.fillText("Ice Update", 30, 37.4);
    rr(x, SW - 60, 30, 48, 14, 7); x.fillStyle = "rgba(243,201,105,.16)"; x.fill(); x.fillStyle = "#ffd777"; font(x, 700, 6.6); x.textAlign = "center"; x.fillText("FREE SIGNAL", SW - 36, 37.4);
    x.textAlign = "left"; x.fillStyle = "#fff"; font(x, 700, 15); x.fillText("Gold", 15, 60); x.fillStyle = "#8d9ab8"; font(x, 600, 8); x.fillText("XAU/USD", 54, 61.4);
    rr(x, SW - 41, 52, 29, 16, 5); x.fillStyle = GREEN; x.fill(); x.fillStyle = "#03150d"; font(x, 800, 9); x.textAlign = "center"; x.fillText("BUY", SW - 26.5, 60.4);
    x.strokeStyle = "rgba(255,255,255,.055)"; x.lineWidth = 0.6; for (let i = 0; i <= 4; i++) { const y = CH.y + (CH.h * i) / 4; x.beginPath(); x.moveTo(CH.x, y); x.lineTo(CH.x + CH.w, y); x.stroke(); }
    x.fillStyle = "rgba(255,255,255,.8)"; rr(x, SW / 2 - 24, SH - 6, 48, 2, 1); x.fill(); T.page.needsUpdate = true;
  }
  const ROWS = [["Target 3", targets[2], GREEN], ["Target 2", targets[1], GREEN], ["Target 1", targets[0], GREEN], ["Entry", entry, WHITE], ["Stop loss", stop, RED]];
  function drawRows() {
    const [c, x] = S.rows; x.clearRect(0, 0, 149, 100);
    ROWS.forEach(([n, v, col], i) => { const y = i * 20; rr(x, 0.5, y + 1, 148, 18, 6); x.fillStyle = "#121c34"; x.fill(); rr(x, 6, y + 6.5, 3, 7, 1.5); x.fillStyle = col; x.fill(); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#e6ecff"; font(x, 600, 8.6); x.fillText(n, 14, y + 10.6); x.textAlign = "right"; x.fillStyle = "#fff"; font(x, 700, 9); x.fillText(v.toFixed(2), 126, y + 10.6); });
    T.rows.needsUpdate = true;
  }
  function drawTags() {                                          // small labels at the end of the chart lines, and the tick
    const [c, x] = S.tags; x.clearRect(0, 0, 64, 64); [["3", GREEN], ["2", GREEN], ["1", GREEN], ["Entry", WHITE], ["Stop", RED]].forEach(([n, col], i) => { rr(x, 0.5, i * 10 + 0.5, 25, 9, 3); x.fillStyle = col; x.fill(); x.fillStyle = "#04070f"; font(x, 700, 6.6); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(i < 3 ? "Target " + n : n, 13, i * 10 + 5.3, 23); });
    x.fillStyle = GREEN; x.beginPath(); x.arc(44, 14, 12, 0, 7); x.fill(); x.strokeStyle = "#03150d"; x.lineWidth = 3.4; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(38.5, 14.5); x.lineTo(42.6, 18.6); x.lineTo(50, 9.8); x.stroke(); T.tags.needsUpdate = true;
  }
  const DIG = "0123456789.$";
  function drawNum() { const [c, x] = S.num; x.clearRect(0, 0, 120, 14); x.fillStyle = "#fff"; font(x, 700, 12.6); x.textAlign = "center"; x.textBaseline = "alphabetic"; [...DIG].forEach((d, i) => x.fillText(d, i * 10 + 5, 11.6)); T.num.needsUpdate = true; }
  const redraw = () => { drawLock(); drawNote("note", "Live signal: Gold", "Entry, stop loss and targets"); drawNote("less", "Your forex lesson", "What is a stop loss?", "l", "2 min"); drawNote("news", "Big news in 15 min", "Careful: gold can jump", "n", "1 min"); drawNote("next", "Your next live signal", "Join free and get it here"); plKey = ""; drawPl(0, false); drawPage(); drawRows(); drawTags(); drawNum(); }; redraw();

  /* ---------- the screen, layer by layer ---------- */
  const on = { value: 0 }, flat = "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";
  const inner = cap(path, 3.7, 0, 1, SW, SH), pageU = { a: { value: T.lock }, b: { value: T.page }, m: { value: 0 }, on, red: { value: 0 } };
  const pages = new Mesh(inner, new ShaderMaterial({ uniforms: pageU, vertexShader: flat, fragmentShader: `varying vec2 vUv;uniform sampler2D a;uniform sampler2D b;uniform float m;uniform float on;uniform float red;
    void main(){float s=.90+.10*m;vec2 u=(vUv-.5)/s+.5;vec3 A=texture2D(a,(vUv-.5)*(1.-.10*m)+.5).rgb*(1.-m),B=texture2D(b,u).rgb;float in_=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);vec3 c=mix(A,B,in_*smoothstep(.0,.7,m));
      vec2 e=abs(vUv-.5)*2.;c+=vec3(1.,.08,.10)*red*(pow(e.x,5.)+pow(e.y,9.))*.55;gl_FragColor=vec4(c*on,1.);${OUT}}` }));
  pages.position.z = 0.06; scr.add(pages);
  const V = (ux, uy) => [ux - SW / 2, SH / 2 - uy];                                                                                      // screen position (from the top left) to scene position
  const plane = (w, h, map, z, order) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map, transparent: true, depthWrite: false, opacity: 0 })); m.position.z = z; m.renderOrder = order; scr.add(m); return m; };
  const notes = [plane(150, 50, T.less, 1.0, 3), plane(150, 50, T.news, 1.2, 3), plane(150, 50, T.note, 1.4, 3)]; notes.forEach((n) => (n.visible = false));                    // the newest one lies on top
  const pl = plane(74, 18, T.pl, 0.45, 4); { const [x, y] = V(SW - 12 - 37, 81.5); pl.position.x = x; pl.position.y = y; pl.visible = false; }
  // price digits: one picture with ten numbers, no redrawing while it counts
  const ND = 8, numP = [], numU = new Float32BufferAttribute(new Float32Array(ND * 8), 2); { const p = [], ix = []; for (let i = 0; i < ND; i++) { const [x, y] = V(15 + i * 8.7 - (i === 5 ? 2.3 : i > 5 ? 4.6 : 0), 90.5), w = 10, h = 14; p.push(x - 1, y, 0, x - 1 + w, y, 0, x - 1 + w, y + h, 0, x - 1, y + h, 0); ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); } const G = new BufferGeometry(); G.setAttribute("position", new Float32BufferAttribute(p, 3)); G.setAttribute("uv", numU); G.setIndex(ix); numP[0] = new Mesh(G, new MeshBasicMaterial({ map: T.num, transparent: true, depthWrite: false, opacity: 0 })); numP[0].position.z = 0.3; numP[0].renderOrder = 4; numP[0].frustumCulled = false; scr.add(numP[0]); }
  let shownP = "";
  function setPrice(v) { const s = "$" + v.toFixed(2); if (s === shownP) return; shownP = s; for (let i = 0; i < ND; i++) { const k = DIG.indexOf(s[i] || " "), a = k < 0 ? -1 : k / 12, b = k < 0 ? -1 : (k + 1) / 12; numU.array.set([a, 0, b, 0, b, 1, a, 1], i * 8); } numU.needsUpdate = true; }

  /* ---------- the chart: real little candles standing on the glass ---------- */
  const lo = Math.min(stop, ...bars.map((b) => b[2])) - 0.35, hi = Math.max(targets[2], ...bars.map((b) => b[1])) + 0.3, X = (i) => CH.x + 3 + ((i + 0.5) * (CH.w - 34)) / bars.length, Y = (v) => CH.y + ((hi - v) / (hi - lo)) * CH.h, cw = ((CH.w - 34) / bars.length) * 0.62;
  const boxG = new BoxGeometry(1, 1, 1); boxG.translate(0, 0, 0.5);
  const cm = level > 1 ? new MeshStandardMaterial({ color: 0xffffff, roughness: 0.28, metalness: 0.1, envMapIntensity: 0.9 }) : new MeshBasicMaterial({ color: 0xffffff });
  if (level > 1) cm.onBeforeCompile = (s) => { s.uniforms.uOn = chartOn; s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uOn;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.62*uOn;"); };
  const chartOn = { value: 1 }, candles = new InstancedMesh(boxG, cm, bars.length * 2); candles.instanceMatrix.setUsage(DynamicDrawUsage); candles.frustumCulled = false; candles.visible = false; candles.renderOrder = 5; scr.add(candles);
  const O = new Object3D(), cUp = new Color(GREEN), cDn = new Color(RED), hide = () => { O.position.set(0, 0, -5); O.scale.setScalar(0.0001); O.updateMatrix(); };
  bars.forEach((b, i) => { const c = b[3] >= b[0] ? cUp : cDn; candles.setColorAt(i * 2, c); candles.setColorAt(i * 2 + 1, c); });
  let lastQ = -9;
  function setCandle(i, o, h, l, c, grow) {
    const [x, yo] = V(X(i), Y(o)), yc = V(0, Y(c))[1], yh = V(0, Y(h))[1], yl = V(0, Y(l))[1], top = Math.max(yo, yc), bot = Math.min(yo, yc);
    if (grow <= 0) { hide(); candles.setMatrixAt(i * 2, O.matrix); candles.setMatrixAt(i * 2 + 1, O.matrix); return; }
    O.rotation.set(0, 0, 0); O.position.set(x, (top + bot) / 2, 0.1); O.scale.set(cw, Math.max(0.7, top - bot), 2.6 * grow); O.updateMatrix(); candles.setMatrixAt(i * 2, O.matrix);
    O.position.set(x, (yh + yl) / 2, 0.9 * grow); O.scale.set(0.75, Math.max(0.7, yh - yl), 0.8 * grow); O.updateMatrix(); candles.setMatrixAt(i * 2 + 1, O.matrix);
  }
  function setChart(q, show) {
    const key = q + show * 7; if (key === lastQ) return; lastQ = key;
    bars.forEach((b, i) => {
      const k = i - NOW - 1;
      if (k < 0) setCandle(i, b[0], b[1], b[2], b[3], clamp(show * 2.2 - (i / NOW) * 1.2, 0, 1));
      else if (q >= k + 1) setCandle(i, ...b, 1);
      else if (q > k) { const s = inside(b, q - k); setCandle(i, b[0], s.hi, s.lo, s.price, 1); candles.setColorAt(i * 2, s.price >= b[0] ? cUp : cDn); candles.setColorAt(i * 2 + 1, s.price >= b[0] ? cUp : cDn); candles.instanceColor.needsUpdate = true; }
      else setCandle(i, ...b, 0);
      if (k >= 0 && q >= k + 1) { const c = b[3] >= b[0] ? cUp : cDn; candles.setColorAt(i * 2, c); candles.setColorAt(i * 2 + 1, c); candles.instanceColor.needsUpdate = true; }
    });
    candles.instanceMatrix.needsUpdate = true;
  }
  // the lines with their labels, the coloured zones, the rows under the chart: one drawing each
  const LV = [targets[2], targets[1], targets[0], entry, stop], arr = (n) => ({ value: new Array(n).fill(0) });
  const lineU = { t: { value: T.tags }, o: arr(5), hit: arr(5), uT: { value: 0 }, uOn: { value: 1 } }; {
    const p = [], u = [], d = [], ix = []; let n = 0; const quad = (x0, y0, x1, y1, uv, id, kind) => { p.push(x0, y1, 0, x1, y1, 0, x1, y0, 0, x0, y0, 0); u.push(uv[0], uv[3], uv[2], uv[3], uv[2], uv[1], uv[0], uv[1]); for (let i = 0; i < 4; i++) d.push(id, kind); ix.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4; };
    const xE = X(NOW), xR = CH.x + CH.w - 27, F = ([x, y]) => [x, y];
    const [zx0, zy0] = V(xE, Y(targets[2])), [zx1, zy1] = V(xR, Y(entry)), [, zy2] = V(0, Y(stop)); quad(zx0, zy0, zx1, zy1, [0, 0, 1, 1], 2, 2); quad(zx0, zy1, zx1, zy2, [0, 0, 1, 1], 4, 2);
    LV.forEach((v, i) => { const [x0, y] = V(i === 3 ? CH.x : xE, Y(v)), [x1] = V(xR, 0); quad(x0, y + 0.5, x1, y - 0.5, [x0, 0, x1, 1], i, 0); const [tx0] = V(xR, 0); quad(tx0, y + 4.8, tx0 + 26, y - 4.8, [0.2 / 64, 1 - (i * 10 + 0.2) / 64, 25.8 / 64, 1 - (i * 10 + 9.8) / 64], i, 1); });
    const G = new BufferGeometry(); G.setAttribute("position", new Float32BufferAttribute(p, 3)); G.setAttribute("uv", new Float32BufferAttribute(u, 2)); G.setAttribute("d", new Float32BufferAttribute(d, 2)); G.setIndex(ix);
    const m = new Mesh(G, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: lineU, vertexShader: "attribute vec2 d;uniform float o[5];uniform float hit[5];varying vec2 vUv;varying float vO;varying float vK;varying float vH;varying float vI;void main(){vUv=uv;int i=int(d.x+.5);vO=o[i];vH=hit[i];vK=d.y;vI=d.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 vUv;varying float vO;varying float vK;varying float vH;varying float vI;uniform sampler2D t;uniform float uT;uniform float uOn;void main(){if(vO<.004)discard;vec3 g=vec3(.036,.768,.327),r=vec3(1.,.110,.174),w=vec3(.86,.89,1.);vec3 c=vI<2.5?g:vI<3.5?w:r;vec4 k;
        if(vK<.5){float dash=vI>2.5&&vI<3.5?1.:step(.42,fract(vUv.x*.16));k=vec4(c*(1.+vH*2.),dash*.9);}else if(vK<1.5){k=texture2D(t,vUv);k.rgb*=1.+vH*1.6;}else k=vec4(c,(vI>3.5?.17:.10)*(vI>3.5?1.-vUv.y*.6:.35+.65*vUv.y));
        gl_FragColor=vec4(k.rgb*uOn,k.a*vO);${OUT}}` })); m.position.z = 0.35; m.renderOrder = 4; m.visible = false; scr.add(m); lineU.mesh = m; }
  const rowU = { t: { value: T.rows }, k: { value: T.tags }, o: arr(5), hit: arr(5), uOn: { value: 1 } }; {
    const p = [], u = [], d = [], ix = []; let n = 0; const quad = (x0, y0, x1, y1, uv, id, kind) => { p.push(x0, y1, 0, x1, y1, 0, x1, y0, 0, x0, y0, 0); u.push(uv[0], uv[3], uv[2], uv[3], uv[2], uv[1], uv[0], uv[1]); for (let i = 0; i < 4; i++) d.push(id, kind); ix.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4; };
    for (let i = 0; i < 5; i++) { const [x0, y0] = V(RW.x, RW.y + i * RW.h); quad(x0, y0, x0 + 149, y0 - 18, [0, 1 - (i * 20 + 1) / 100, 1, 1 - (i * 20 + 19) / 100], i, 0); quad(x0 + 131, y0 - 2.5, x0 + 144, y0 - 15.5, [31.5 / 64, 1 - 1.5 / 64, 56.5 / 64, 1 - 26.5 / 64], i, 1); }
    const G = new BufferGeometry(); G.setAttribute("position", new Float32BufferAttribute(p, 3)); G.setAttribute("uv", new Float32BufferAttribute(u, 2)); G.setAttribute("d", new Float32BufferAttribute(d, 2)); G.setIndex(ix);
    const m = new Mesh(G, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: rowU, vertexShader: "attribute vec2 d;uniform float o[5];uniform float hit[5];varying vec2 vUv;varying float vO;varying float vK;varying float vH;void main(){vUv=uv;int i=int(d.x+.5);vO=o[i];vH=hit[i];vK=d.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 vUv;varying float vO;varying float vK;varying float vH;uniform sampler2D t;uniform sampler2D k;uniform float uOn;void main(){vec4 c;if(vK<.5){c=texture2D(t,vUv);c.rgb+=vec3(.02,.35,.16)*vH*.35;c.a=max(c.a,vH*.14);c.a*=vO;}else{c=texture2D(k,vUv);c.a*=vH;}if(c.a<.004)discard;gl_FragColor=vec4(c.rgb*uOn,c.a);${OUT}}` })); m.position.z = 0.35; m.renderOrder = 4; m.visible = false; scr.add(m); rowU.mesh = m; }

  /* ---------- glass over everything: it mirrors the room; frost and cracks sit on it ---------- */
  const glassU = { uG: { value: 1 }, ...studio.U };
  const glass = new Mesh(cap(path, 1.6, 0, 1, SW, SH), new ShaderMaterial({ transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcColorFactor, uniforms: glassU,
    vertexShader: "varying vec3 vW;varying vec3 vN;void main(){vec4 p=modelMatrix*vec4(position,1.);vW=p.xyz;vN=mat3(modelMatrix)*vec3(0.,0.,1.);gl_Position=projectionMatrix*viewMatrix*p;}",
    fragmentShader: `varying vec3 vW;varying vec3 vN;uniform float uG;${LAMPS}void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float n=clamp(dot(N,V),0.,1.);vec3 c=lamps(vW,reflect(-V,N),.012)*(.030*uG+.9*pow(1.-n,5.));c/=1.+c*4.;gl_FragColor=vec4(c,1.);${OUT}}` }));      // a lamp mirrored in the glass may shine a little, but never hide the screen
  glass.position.z = 3.2; glass.renderOrder = 12; scr.add(glass);
  const cam = new Mesh(new CircleGeometry(3.1, 24), new MeshBasicMaterial({ color: 0x010102 })); { const [x, y] = V(SW / 2, 14.5); cam.position.set(x, y, 0.5); } cam.renderOrder = 6; scr.add(cam);
  const camDot = new Mesh(new CircleGeometry(1.1, 16), new MeshBasicMaterial({ color: 0x0c1830 })); camDot.position.copy(cam.position); camDot.position.z = 0.55; camDot.renderOrder = 7; scr.add(camDot);

  if (document.fonts && document.fonts.load) Promise.all([600, 700, 800, 500].map((w) => document.fonts.load(`${w} 20px Inter`))).then(redraw, () => {});
  let minute = new Date().getMinutes();
  return {
    glassU, group: g, body, scr, pages, glass, gold, on, inner, T, V, SW, SH, CH, metal: shell.metal, X, Y, redraw, textures: [...Object.values(T), ...shell.textures],
    /* s = the story's numbers, k = small extras */
    update(s, t, on_) {
      lineU2.uT.value = t; const G = s.glow, e = 0.12; lineU2.uC.value.r += (G[0] - lineU2.uC.value.r) * e; lineU2.uC.value.g += (G[1] - lineU2.uC.value.g) * e; lineU2.uC.value.b += (G[2] - lineU2.uC.value.b) * e; lineU2.uP.value = (0.25 + 0.75 * on_) * (0.85 + 0.15 * Math.sin(t * 2.1) + s.beat); logo.material.emissive.copy(lineU2.uC.value);
      on.value = on_; const m = new Date().getMinutes(); if (m !== minute) { minute = m; drawLock(); drawPage(); }
      pageU.m.value = s.page; pageU.red.value = s.fear * (0.75 + 0.25 * Math.sin(t * 7));
      const away = 1 - ease(s.page * 1.6), want = s.join > 0.01 ? T.next : T.note; if (notes[2].material.map !== want) notes[2].material.map = want;
      let push = 0; for (let i = 2; i >= 0; i--) {                                              // a new message slides in from above and pushes the others down
        const m = notes[i], n = clamp(s.notes[i], 0, 1.1); m.visible = n > 0.01 && s.page < 0.98; if (m.visible) { const [x, y] = V(SW / 2, lerp(60, 131, n) + push * 55 - s.page * 60); m.position.x = x; m.position.y = y; m.scale.setScalar(lerp(0.72, 1, n) * (1 + s.page * 0.12) * (1 - 0.018 * push)); m.material.opacity = clamp(n * 1.8 - 0.1, 0, 1) * away * on_ * (1 - 0.06 * push); } push += clamp(n, 0, 1);
      }
      const v = s.page > 0.5 && on_ > 0.02 ? ease((s.page - 0.5) * 2) : 0, vis = v > 0.01; numP[0].visible = candles.visible = lineU.mesh.visible = rowU.mesh.visible = vis; pl.visible = vis && s.q > 0.02; if (pl.visible) { drawPl(s.pips, s.hit[2] > 0); pl.material.opacity = v * clamp(s.q * 8, 0, 1); const big = 1 + 0.10 * s.gold + (s.hit[2] ? 0.03 * Math.sin(t * 5) : 0); pl.scale.setScalar(big); }
      if (vis) {
        setPrice(s.price); numP[0].material.opacity = v; setChart(s.q, v); chartOn.value = on_; lineU.uT.value = t; lineU.uOn.value = rowU.uOn.value = on_;
        const L = [s.targets[2], s.targets[1], s.targets[0], s.entry, s.stop], H = [s.hit[2], s.hit[1], s.hit[0], 0, 0];
        for (let i = 0; i < 5; i++) { const dim = i < 4 ? 1 - 0.72 * s.honest : 1; lineU.o.value[i] = L[i] * v * dim; rowU.o.value[i] = L[i] * v * dim; const h = lineU.hit.value[i]; lineU.hit.value[i] = H[i] ? Math.max(0.35, h ? h - 0.02 : 2.2) : 0; rowU.hit.value[i] += ((H[i] ? 1 : 0) - rowU.hit.value[i]) * 0.2; }
      }
    }
  };
}
