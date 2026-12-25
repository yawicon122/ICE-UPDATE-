/* The phone: metal frame, glass, cameras, and what is on its screen (lock screen, the message, the signal page with its chart).
   Everything is built once in its own small units (172 wide, 356 high) and then only moved and scaled. */
import {
  Group, Mesh, InstancedMesh, Object3D, BufferGeometry, Float32BufferAttribute, PlaneGeometry, BoxGeometry, CircleGeometry, RoundedBoxGeometry,
  MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial, ShaderMaterial, CanvasTexture, Color, SRGBColorSpace, LinearFilter,
  CustomBlending, OneFactor, OneMinusSrcColorFactor, DynamicDrawUsage
} from "./three.min.js";
import { bars, NOW, NEXT, entry, stop, targets, inside, clamp, lerp, ease } from "./story.js";

export const PW = 172, PH = 356, D = 15;
const SW = PW - 7.4, SH = PH - 7.4, ZF = D / 2;                  // the lit part of the screen, and how far the front is from the middle
const OUT = "\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n";
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
export const GREEN = "#35e39b", RED = "#ff5d74", WHITE = "#eef2ff";

/* ---------- shapes ---------- */
/* a rounded rectangle with soft corners (they bend in slowly, like on a real phone) */
function outline(w, h, r, n = 18) {
  const P = [], m = 2 / 2.5, x0 = w / 2 - r, y0 = h / 2 - r;
  for (let q = 0; q < 4; q++) {
    const [sx, sy, sw] = [[1, 1, 0], [-1, 1, 1], [-1, -1, 0], [1, -1, 1]][q];
    for (let i = 0; i <= n; i++) {
      const t = ((sw ? n - i : i) / n) * Math.PI * 0.5, c = Math.max(0, Math.cos(t)), s = Math.max(0, Math.sin(t));
      const nx = Math.pow(c, 2 - m), ny = Math.pow(s, 2 - m), l = Math.hypot(nx, ny);
      P.push({ x: sx * (x0 + r * Math.pow(c, m)), y: sy * (y0 + r * Math.pow(s, m)), nx: (sx * nx) / l, ny: (sy * ny) / l });
    }
  }
  P.push({ ...P[0] }); let L = 0; P.forEach((p, i) => { if (i) L += Math.hypot(p.x - P[i - 1].x, p.y - P[i - 1].y); p.l = L; });
  return P;
}
const geo = (pos, nor, uv, idx) => { const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g; };
/* run a cross-section [inset, z] around the outline; edges between strips stay sharp, inside a strip they are smooth */
function sweep(path, strips) {
  const pos = [], nor = [], uv = [], idx = [];
  strips.forEach((S) => {
    const base = pos.length / 3, m = S.length;
    path.forEach((p) => S.forEach(([i, z], j) => {
      const a = S[Math.max(0, j - 1)], b = S[Math.min(m - 1, j + 1)], no = -(b[1] - a[1]), nz = -(b[0] - a[0]), l = Math.hypot(no, nz) || 1;
      pos.push(p.x - p.nx * i, p.y - p.ny * i, z); nor.push((p.nx * no) / l, (p.ny * no) / l, nz / l); uv.push(p.l, z);
    }));
    for (let i = 0; i < path.length - 1; i++) for (let j = 0; j < m - 1; j++) { const a = base + i * m + j, d = a + m; idx.push(a, a + 1, d + 1, a, d + 1, d); }
  });
  return geo(pos, nor, uv, idx);
}
function cap(path, inset, z, dir, w, h) {
  const pos = [0, 0, z], nor = [0, 0, dir], uv = [0.5, 0.5], idx = [];
  path.forEach((p, i) => { const x = p.x - p.nx * inset, y = p.y - p.ny * inset; pos.push(x, y, z); nor.push(0, 0, dir); uv.push(x / w + 0.5, y / h + 0.5); if (i) dir > 0 ? idx.push(0, i, i + 1) : idx.push(0, i + 1, i); });
  return geo(pos, nor, uv, idx);
}
function merge(list) {
  const pos = [], nor = [], uv = [], idx = [];
  list.forEach((g) => { const o = pos.length / 3, a = g.attributes; for (const x of a.position.array) pos.push(x); for (const x of a.normal.array) nor.push(x); if (a.uv) for (const x of a.uv.array) uv.push(x); else for (let i = 0; i < a.position.count; i++) uv.push(0, 0); if (g.index) for (const i of g.index.array) idx.push(i + o); else for (let i = 0; i < a.position.count; i++) idx.push(i + o); });
  return geo(pos, nor, uv, idx);
}

export function createPhone({ level, aniso, flake, wall, lensTex }) {
  const g = new Group(), body = new Group(), scr = new Group(); g.add(body, scr); scr.position.z = ZF;
  const gold = { value: 0 }, path = outline(PW, PH, 35, level > 1 ? 18 : 12);

  /* ---------- metal and glass ---------- */
  const goldSkin = (m) => { m.onBeforeCompile = (s) => {
    s.uniforms.uGold = gold; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vGp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvGp=position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uGold;varying vec3 vGp;")
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nfloat gE=(vGp.y+178.)/356.+sin(vGp.x*.09+vGp.y*.05)*.03;float gA=smoothstep(uGold*1.16,uGold*1.16-.10,gE)*step(.001,uGold);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.64,.20),gA);metalnessFactor=mix(metalnessFactor,1.,gA);roughnessFactor=mix(roughnessFactor,.17,gA);")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.55,.14)*exp(-pow((gE-uGold*1.16+.05)/.035,2.))*1.6*step(.001,uGold)*step(uGold,.999);")
      .replace("#include <opaque_fragment>", "#include <opaque_fragment>\ngl_FragColor.rgb=min(gl_FragColor.rgb,vec3(2.));");     // a blinding edge would look jagged
  }; m.customProgramCacheKey = () => "gold"; return m; };
  const metal = goldSkin(new MeshStandardMaterial({ color: 0xaab2bd, metalness: 1, roughness: 0.27, envMapIntensity: 1.15 }));
  const polish = goldSkin(new MeshStandardMaterial({ color: 0xdfe5ec, metalness: 1, roughness: 0.07, envMapIntensity: 1.25 }));
  const back = level > 1 ? new MeshPhysicalMaterial({ color: 0x87a9c6, roughness: 0.46, metalness: 0.12, clearcoat: 0.4, clearcoatRoughness: 0.22, envMapIntensity: 1.1 }) : new MeshStandardMaterial({ color: 0x87a9c6, roughness: 0.4, metalness: 0.15 });
  const dark = new MeshStandardMaterial({ color: 0x030405, roughness: 0.32, metalness: 0.2 });
  // frame: polished edge, satin side, polished edge
  const btn = (h, x, y) => { const b = new RoundedBoxGeometry(2.2, h, 5, 3, 1); b.translate(x, y, 0); return b; };
  body.add(new Mesh(merge([sweep(path, [[[0.28, 6.3], [0.04, 5.6], [0, 4.6], [0, -4.6], [0.04, -5.6], [0.28, -6.3]]]), btn(34, PW / 2 + 0.3, 58), btn(23, -PW / 2 - 0.3, 88), btn(23, -PW / 2 - 0.3, 58)]), metal));
  body.add(new Mesh(sweep(path, [[[1.3, 7.15], [0.8, 6.95], [0.28, 6.3]], [[0.28, -6.3], [0.8, -6.95], [1.3, -7.15]]]), polish));
  body.add(new Mesh(merge([sweep(path, [[[4.2, ZF], [2.4, ZF - 0.04], [1.6, ZF - 0.16], [1.3, 7.15]]]), sweep(path, [[[9, ZF], [4.2, ZF]]])]), dark));          // the black glass around the screen (the screen itself covers the middle)
  body.add(new Mesh(merge([sweep(path, [[[1.3, -7.15], [1.7, -7.36], [2.8, -ZF], [4.6, -ZF - 0.02]]]), cap(path, 4.6, -ZF - 0.02, -1, PW, PH)]), back));
  /* the light line: a thin light that runs around the edge of the phone, its colour follows the trade (see glow in story.js) */
  const lineU2 = { uC: { value: new Color(0.35, 0.72, 1) }, uT: { value: 0 }, uP: { value: 1 }, uL: { value: path[path.length - 1].l } };
  const glowLine = new ShaderMaterial({ uniforms: lineU2, vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 vUv;uniform vec3 uC;uniform float uT;uniform float uP;uniform float uL;void main(){float s=fract(vUv.x/uL-uT*.17),q=fract(vUv.x/uL*2.+uT*.11);float run=pow(s,9.)*1.7+pow(1.-abs(q*2.-1.),6.)*.35;vec3 c=uC*(.62+run*1.6)+vec3(1.)*pow(s,26.)*1.3;gl_FragColor=vec4(c*uP,1.);${OUT}}` });
  body.add(new Mesh(sweep(path, [[[2.1, ZF + 0.02], [1.45, ZF - 0.1], [1.15, 7.1]]]), glowLine));
  const seam = new Mesh(sweep(path, [[[-0.05, -0.55], [-0.05, 0.55]]].map((S) => S.slice().reverse())), glowLine); body.add(seam);
  // cameras: a raised glass island with three lenses
  const cx = PW / 2 - 36, cy = PH / 2 - 66, isl = outline(38, 98, 19, 14).map((p) => ({ ...p, x: p.x, y: p.y }));
  const at = (geom, x, y, z = 0) => { geom.translate(x, y, z); return geom; };
  body.add(new Mesh(at(merge([sweep(isl, [[[0, -ZF], [0, -ZF - 1.5]], [[0, -ZF - 1.5], [0.35, -ZF - 2.0], [1.1, -ZF - 2.25]]]), cap(isl, 1.1, -ZF - 2.25, -1, 38, 98)]), cx, cy), back));
  const ringG = [], eyeG = [], LY = [31, 0, -31];
  LY.forEach((y) => { const c = outline(26, 26, 13, 12); ringG.push(at(sweep(c, [[[0, -ZF - 2.2], [0, -ZF - 4.1]], [[0, -ZF - 4.1], [0.4, -ZF - 4.6], [1, -ZF - 4.75], [1.8, -ZF - 4.6]], [[1.8, -ZF - 4.6], [2.3, -ZF - 3.6]]]), cx, cy + y)); eyeG.push(at(cap(c, 2.2, -ZF - 3.7, -1, 26, 26), cx, cy + y)); });
  body.add(new Mesh(merge(ringG), polish));
  const lens = new ShaderMaterial({ uniforms: { uS: { value: lensTex } }, vertexShader: "varying vec2 vP;varying vec3 vE;varying vec3 vR;void main(){vP=(uv-.5)*2.;vec4 m=modelViewMatrix*vec4(position,1.);mat3 n=mat3(normalMatrix);vec3 V=normalize(-m.xyz);vE=vec3(dot(V,normalize(n*vec3(1.,0.,0.))),dot(V,normalize(n*vec3(0.,1.,0.))),dot(V,normalize(n*vec3(0.,0.,-1.))));vR=mat3(modelMatrix)*reflect(-vE*vec3(1.,1.,-1.),vec3(0.,0.,-1.));gl_Position=projectionMatrix*m;}",
    fragmentShader: `varying vec2 vP;varying vec3 vE;varying vec3 vR;uniform sampler2D uS;
      float ring(float r,float a,float w){return smoothstep(w,0.,abs(r-a));}
      void main(){vec2 o=vE.xy/max(vE.z,.25);float r0=length(vP),r1=length(vP+o*.10),r2=length(vP+o*.24),r3=length(vP+o*.42);
        vec3 c=vec3(.004,.005,.007)+vec3(.05)*ring(r0,.90,.03)+vec3(.022,.024,.03)*smoothstep(.86,.62,r1)*smoothstep(.40,.62,r1)+vec3(.09,.10,.12)*ring(r1,.62,.02)+vec3(.05,.05,.06)*ring(r2,.44,.018);
        c+=vec3(.05,.02,.13)*smoothstep(.44,.0,r2)+vec3(.0,.05,.10)*ring(r3,.20,.05)+vec3(.02,.07,.05)*ring(r2,.30,.09);c*=.6+.4*vE.z;
        vec3 R=normalize(vR);vec2 e=vec2(atan(R.z,R.x)/6.28318+.5,asin(clamp(R.y,-1.,1.))/3.14159+.5);vec3 s=texture2D(uS,e).rgb;s=(exp2(s*8.59)-1.)/24.;float f=.05+.95*pow(1.-clamp(vE.z,0.,1.),5.);
        c+=s*mix(vec3(.55,.35,1.),vec3(.35,1.,.75),smoothstep(-.4,.5,vP.x+vP.y))*(f+.045)*smoothstep(1.,.96,r0);gl_FragColor=vec4(c,1.);${OUT}}` });
  body.add(new Mesh(merge(eyeG), lens));
  const fl = new Mesh(new CircleGeometry(4.2, 20), new MeshStandardMaterial({ color: 0xfff1d6, roughness: 0.35, emissive: 0x3a2c14 })); fl.rotation.y = Math.PI; fl.position.set(cx - 32, cy + 31, -ZF - 0.2); body.add(fl);
  const logo = new Mesh(new PlaneGeometry(46, 46), new MeshStandardMaterial({ color: 0xf2f7ff, metalness: 1, roughness: 0.12, envMapIntensity: 1.3, map: flake, alphaTest: 0.5 })); logo.rotation.y = Math.PI; logo.position.set(0, -6, -ZF - 0.12); body.add(logo);
  logo.material.emissive.setRGB(0.35, 0.72, 1); logo.material.emissiveIntensity = 0.55;

  /* ---------- what is on the screen ---------- */
  const Q = level > 2 ? 4.4 : 3.2, cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.round(w * Q); c.height = Math.round(h * Q); const x = c.getContext("2d"); x.scale(Q, Q); return [c, x]; };
  const tx = (c, mip = true) => { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = aniso; if (!mip) { t.generateMipmaps = false; t.minFilter = LinearFilter; } return t; };
  const font = (x, w, s) => (x.font = `${w} ${s}px ${FONT}`), rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
  const snow = (x, cx2, cy2, r, col) => { x.save(); x.strokeStyle = col; x.lineWidth = r * 0.2; x.lineCap = "round"; for (let i = 0; i < 6; i++) { x.save(); x.translate(cx2, cy2); x.rotate((i * Math.PI) / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r); x.moveTo(-r * 0.32, -r * 0.8); x.lineTo(0, -r * 0.5); x.lineTo(r * 0.32, -r * 0.8); x.stroke(); x.restore(); } x.restore(); };
  const clock = () => window.ICE_CLOCK || [new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }), new Date().toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" })];
  const status = (x) => { x.fillStyle = "#fff"; x.textBaseline = "middle"; font(x, 600, 7.6); x.textAlign = "left"; x.fillText(clock()[0], 17, 15); for (let i = 0; i < 4; i++) { rr(x, 121 + i * 3.3, 17.6 - 2 - i * 1.3, 2.2, 2 + i * 1.3, 0.5); x.globalAlpha = i < 3 ? 1 : 0.4; x.fill(); } x.globalAlpha = 1; x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 0.7; rr(x, 137, 12, 11.5, 6, 1.8); x.stroke(); rr(x, 138.2, 13.2, 7.4, 3.6, 0.9); x.fill(); };
  const S = { lock: cv(SW, SH), page: cv(SW, SH), note: cv(150, 50), next: cv(150, 50), rows: cv(149, 100), tags: cv(64, 64), num: cv(120, 14) };
  const T = {}; for (const n in S) T[n] = tx(S[n][0], n !== "num");
  const IMG = flake.image, WALL = wall && wall.image;
  function drawLock() {
    const [c, x] = S.lock; x.fillStyle = "#081226"; x.fillRect(0, 0, SW, SH); if (WALL && WALL.width) { x.imageSmoothingQuality = "high"; x.drawImage(WALL, 0, 0, SW, SH); }
    const gr = x.createLinearGradient(0, 0, 0, 120); gr.addColorStop(0, "rgba(4,8,20,.42)"); gr.addColorStop(1, "rgba(4,8,20,0)"); x.fillStyle = gr; x.fillRect(0, 0, SW, 120);
    status(x); x.textAlign = "center"; x.textBaseline = "alphabetic"; x.fillStyle = "rgba(255,255,255,.85)"; font(x, 600, 9.5); x.fillText(clock()[1], SW / 2, 53);
    x.fillStyle = "#fff"; font(x, 600, 41); x.fillText(clock()[0], SW / 2, 91); x.fillStyle = "rgba(255,255,255,.8)"; rr(x, SW / 2 - 24, SH - 9, 48, 2.2, 1.1); x.fill(); T.lock.needsUpdate = true;
  }
  function drawNote(n, title, line) {
    const [c, x] = S[n]; x.clearRect(0, 0, 150, 50); rr(x, 0.5, 0.5, 149, 49, 13); x.fillStyle = "rgba(236,243,255,.94)"; x.fill();
    const gr = x.createLinearGradient(9, 9, 40, 41); gr.addColorStop(0, "#79c9ff"); gr.addColorStop(1, "#1a4d9e"); rr(x, 9, 9, 32, 32, 8.5); x.fillStyle = gr; x.fill(); snow(x, 25, 25, 10, "#fff");
    x.textAlign = "left"; x.textBaseline = "alphabetic"; x.fillStyle = "#4e5a74"; font(x, 600, 7); x.fillText("ICE UPDATE", 49, 15.5); x.textAlign = "right"; font(x, 500, 7); x.fillText("now", 141, 15.5); x.textAlign = "left"; x.fillStyle = "#0b1326"; font(x, 700, 9); x.fillText(title, 49, 28); x.fillStyle = "#3a455e"; font(x, 500, 6.9); x.fillText(line, 49, 39); T[n].needsUpdate = true;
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
  const redraw = () => { drawLock(); drawNote("note", "New free signal: Gold", "Entry, stop loss and targets"); drawNote("next", "Your next free signal", "Join free and get it here"); drawPage(); drawRows(); drawTags(); drawNum(); }; redraw();

  /* ---------- the screen, layer by layer ---------- */
  const on = { value: 0 }, flat = "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";
  const inner = cap(path, 3.7, 0, 1, SW, SH), pageU = { a: { value: T.lock }, b: { value: T.page }, m: { value: 0 }, on, red: { value: 0 } };
  const pages = new Mesh(inner, new ShaderMaterial({ uniforms: pageU, vertexShader: flat, fragmentShader: `varying vec2 vUv;uniform sampler2D a;uniform sampler2D b;uniform float m;uniform float on;uniform float red;
    void main(){float s=.90+.10*m;vec2 u=(vUv-.5)/s+.5;vec3 A=texture2D(a,(vUv-.5)*(1.-.10*m)+.5).rgb*(1.-m),B=texture2D(b,u).rgb;float in_=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);vec3 c=mix(A,B,in_*smoothstep(.0,.7,m));
      vec2 e=abs(vUv-.5)*2.;c+=vec3(1.,.08,.10)*red*(pow(e.x,5.)+pow(e.y,9.))*.55;gl_FragColor=vec4(c*on,1.);${OUT}}` }));
  pages.position.z = 0.06; scr.add(pages);
  const V = (ux, uy) => [ux - SW / 2, SH / 2 - uy];                                                                                      // screen position (from the top left) to scene position
  const plane = (w, h, map, z, order) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map, transparent: true, depthWrite: false, opacity: 0 })); m.position.z = z; m.renderOrder = order; scr.add(m); return m; };
  const note = plane(150, 50, T.note, 1.2, 3); note.visible = false;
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
  const glassU = { tE: { value: lensTex }, uR: { value: 0 }, uG: { value: 1 } };
  const glass = new Mesh(cap(path, 1.6, 0, 1, SW, SH), new ShaderMaterial({ transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcColorFactor, uniforms: glassU,
    vertexShader: "varying vec3 vR;varying float vC;uniform float uR;void main(){vec4 p=modelMatrix*vec4(position,1.);vec3 N=normalize(mat3(modelMatrix)*vec3(0.,0.,1.)),V=normalize(cameraPosition-p.xyz);vC=dot(N,V);vec3 r=reflect(-V,N);float c=cos(uR),s=sin(uR);r.xz=mat2(c,-s,s,c)*r.xz;vR=r;gl_Position=projectionMatrix*viewMatrix*p;}",
    fragmentShader: `varying vec3 vR;varying float vC;uniform sampler2D tE;uniform float uG;void main(){vec3 d=normalize(vR);vec2 e=vec2(atan(d.z,d.x)/6.28318+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5);vec3 c=(exp2(texture2D(tE,e,.5).rgb*8.59)-1.)/24.;c*=.0042*uG+.95*pow(1.-clamp(vC,0.,1.),5.);c/=1.+c*4.;gl_FragColor=vec4(c,1.);${OUT}}` }));      // a lamp mirrored in the glass may shine a little, but never hide the screen
  glass.position.z = 3.2; glass.renderOrder = 12; scr.add(glass);
  const cam = new Mesh(new CircleGeometry(3.1, 24), new MeshBasicMaterial({ color: 0x010102 })); { const [x, y] = V(SW / 2, 14.5); cam.position.set(x, y, 0.5); } cam.renderOrder = 6; scr.add(cam);
  const camDot = new Mesh(new CircleGeometry(1.1, 16), new MeshBasicMaterial({ color: 0x0c1830 })); camDot.position.copy(cam.position); camDot.position.z = 0.55; camDot.renderOrder = 7; scr.add(camDot);

  if (document.fonts && document.fonts.load) Promise.all([600, 700, 800, 500].map((w) => document.fonts.load(`${w} 20px Inter`))).then(redraw, () => {});
  let minute = new Date().getMinutes();
  return {
    glassU, group: g, body, scr, pages, glass, gold, on, inner, T, V, SW, SH, CH, metal, X, Y, redraw, textures: Object.values(T),
    /* s = the story's numbers, k = small extras */
    update(s, t, on_) {
      lineU2.uT.value = t; const G = s.glow, e = 0.12; lineU2.uC.value.r += (G[0] - lineU2.uC.value.r) * e; lineU2.uC.value.g += (G[1] - lineU2.uC.value.g) * e; lineU2.uC.value.b += (G[2] - lineU2.uC.value.b) * e; lineU2.uP.value = (0.25 + 0.75 * on_) * (0.85 + 0.15 * Math.sin(t * 2.1) + s.beat); logo.material.emissive.copy(lineU2.uC.value);
      on.value = on_; const m = new Date().getMinutes(); if (m !== minute) { minute = m; drawLock(); drawPage(); }
      pageU.m.value = s.page; pageU.red.value = s.fear * (0.75 + 0.25 * Math.sin(t * 7));
      note.visible = s.note > 0.01 && s.page < 0.98; if (note.visible) { const nt = s.join > 0.01 ? T.next : T.note; if (note.material.map !== nt) note.material.map = nt; const n = clamp(s.note, 0, 1.1), [x, y] = V(SW / 2, lerp(-30, 136, n) - s.page * 60); note.position.x = x; note.position.y = y; note.scale.setScalar(lerp(0.7, 1, n) * (1 + s.page * 0.12)); note.material.opacity = clamp(n * 1.6, 0, 1) * (1 - ease(s.page * 1.6)) * on_; }
      const v = s.page > 0.5 && on_ > 0.02 ? ease((s.page - 0.5) * 2) : 0, vis = v > 0.01; numP[0].visible = candles.visible = lineU.mesh.visible = rowU.mesh.visible = vis;
      if (vis) {
        setPrice(s.price); numP[0].material.opacity = v; setChart(s.q, v); chartOn.value = on_; lineU.uT.value = t; lineU.uOn.value = rowU.uOn.value = on_;
        const L = [s.targets[2], s.targets[1], s.targets[0], s.entry, s.stop], H = [s.hit[2], s.hit[1], s.hit[0], 0, 0];
        for (let i = 0; i < 5; i++) { const dim = i < 4 ? 1 - 0.72 * s.honest : 1; lineU.o.value[i] = L[i] * v * dim; rowU.o.value[i] = L[i] * v * dim; const h = lineU.hit.value[i]; lineU.hit.value[i] = H[i] ? Math.max(0.35, h ? h - 0.02 : 2.2) : 0; rowU.hit.value[i] += ((H[i] ? 1 : 0) - rowU.hit.value[i]) * 0.2; }
      }
    }
  };
}
