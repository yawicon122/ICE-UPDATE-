/* The live 3D picture. main.js tells it how far the story is (story.js) and what the finger does; this file moves the phone, the light, the water and the effects. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, ShaderMaterial, MeshStandardMaterial, Texture, Vector2, Vector3, Raycaster, PMREMGenerator,
  DirectionalLight, PointLight, SRGBColorSpace, NoColorSpace, RepeatWrapping, BackSide, LinearFilter, LinearMipmapLinearFilter, BufferGeometry, Float32BufferAttribute
} from "./three.min.js";
import { createSpace } from "./space.js";
import { createWater } from "./water.js";
import { createStudio } from "./studio.js";
import { createPhone, PW, PH } from "./phone.js";
import { createIce } from "./ice.js";
import { createBolts } from "./bolts.js";
import BOLTS from "./bolts-data.js";
import { createGold } from "./gold.js";
import { createFire } from "./fire.js";
import { createCash } from "./cash.js";
import { createSplash } from "./splash.js";
import { createPost } from "./post.js";
import { FULL } from "./quality.js";
import { AT, clamp, lerp, seg, ease, ease5, spring } from "./story.js";

const DEG = Math.PI / 180, FOV = 32, R = Math.random;

export async function createScene({ canvas, level, img, logos, brokers, still, onEvent, dprMax }) {
  const renderer = new WebGLRenderer({ canvas, antialias: level <= 1, alpha: false, stencil: false, powerPreference: "high-performance" });
  renderer.debug.checkShaderErrors = FULL; renderer.setClearColor(0x000000, 1); renderer.getContext().getExtension("EXT_color_buffer_half_float");
  const ANI = Math.min(level > 1 ? 8 : 4, renderer.capabilities.getMaxAnisotropy());

  /* ---------- pictures ---------- */
  const load = async (f, { srgb = false, repeat = false, mip = true, from = img } = {}) => {
    const t = new Texture(); t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace; t.anisotropy = ANI; t.minFilter = mip ? LinearMipmapLinearFilter : LinearFilter; t.generateMipmaps = mip; if (repeat) t.wrapS = t.wrapT = RepeatWrapping;
    const i = new Image(); i.crossOrigin = "anonymous"; i.src = from + f; try { await i.decode(); } catch (e) { await new Promise((ok) => { if (i.complete) ok(); else i.onload = i.onerror = ok; }); }
    if (i.naturalWidth) { t.image = i; t.needsUpdate = true; } return t;
  };
  const [night, clouds, storm, stormA, studio, sea, flake, frost, crack, boom, move, day, coinA, coinB, wall, fire, fireFront, fireMove, money, spl] = await Promise.all([
    load("earth-night.webp", { srgb: true, repeat: true }), load("earth-clouds.jpg", { repeat: true }), load("storm.jpg", { repeat: true }), load("storm-a.jpg", { repeat: true }), load("studio.jpg"), load("sea.jpg", { repeat: true }), load("flake.webp"), load("frost.jpg"), load("crack.jpg"),
    load("boom.webp"), load("boom-move.png", { mip: false }), load("earth-day.jpg", { srgb: true, repeat: true }), load("coin-a.jpg"), load("coin-b.jpg"), load("wall.webp", { srgb: true, mip: false }), load("fire.webp", { mip: false }), load("fire-front.webp", { mip: false }), load("fire-move.png", { mip: false }), load("note.webp", { srgb: true }), load("splash.webp", { mip: false })]);
  const tex = { night, day, clouds, storm, stormA, studio, sea, flake, frost, crack, boom, move, coinA, coinB, fire, fireFront, fireMove, money }; studio.wrapS = RepeatWrapping;

  const scene = new Scene(), camera = new PerspectiveCamera(FOV, 1, 5, 40000);
  /* ---------- light: a real photo studio, turned down to night; metal and glass mirror it ---------- */
  const pm = new PMREMGenerator(renderer), env = new Scene();
  env.add(new Mesh(new SphereGeometry(50, 40, 20), new ShaderMaterial({ side: BackSide, depthWrite: false, toneMapped: false, uniforms: { t: { value: studio } }, vertexShader: "varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "varying vec3 vD;uniform sampler2D t;void main(){vec3 d=normalize(vD);vec2 e=vec2(atan(d.z,d.x)/6.28318+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5);vec3 c=(exp2(texture2D(t,e,-8.).rgb*8.59)-1.)/24.;c+=vec3(.10,.26,.70)*.55*exp(-pow((d.y+.02)/.20,2.))*smoothstep(.1,-.6,d.z);gl_FragColor=vec4(c,1.);}" })));
  scene.environment = pm.fromScene(env, 0, 0.1, 200, { size: level > 1 ? 256 : 128 }).texture; env.children[0].geometry.dispose();
  const key = new DirectionalLight(0xdfeaff, 0.55), flashL = new DirectionalLight(0x9fb0ff, 0), goldL = new PointLight(0xffb84a, 0, 0, 0), sunL = new DirectionalLight(0xffd9a8, 0.5); key.position.set(-300, 500, 700); sunL.position.set(700, 260, -160); flashL.position.set(-100, 900, 200); scene.add(key, flashL, goldL, sunL);

  const space = createSpace({ renderer, tex, level }), water = createWater({ renderer, scene, camera, sea, space, level }); scene.add(space.back, space.storm, space.fly);
  const lights = createStudio(), phone = createPhone({ level, aniso: ANI, flake, wall, studio: lights }), pg = phone.group; pg.rotation.order = "YXZ"; scene.add(pg);
  const ice = createIce({ scene, phone, tex, space, water, level }), bolts = createBolts({ scene, data: BOLTS }), gold = createGold({ scene, tex, water, level }), flames = createFire({ scene, tex, level }), cash = createCash({ scene, tex: money, water, level }), splash = createSplash({ scene, tex: spl, gold, level }); water.splash = (x, y, z, a) => splash.hit(x, y, z, a, k, clamp(1 - Math.abs(x - pg.position.x) / (260 * k), 0, 1));
  const post = createPost({ renderer, scene, camera, level });

  /* ---------- the brokers: real cards in a slow ring around the phone ---------- */
  const ring = new Group(); ring.visible = false; scene.add(ring); const cards = [];
  { const w = 100, h = 60, r = 9, pos = [0, 0, 0], uv = [0.5, 0.5], idx = []; let n = 0; for (let q = 0; q < 4; q++) for (let i = 0; i <= 8; i++) { const a = (q + i / 8) * Math.PI * 0.5, x = (q === 0 || q === 3 ? 1 : -1) * (w / 2 - r) + Math.cos(a) * r, y = (q < 2 ? 1 : -1) * (h / 2 - r) + Math.sin(a) * r; pos.push(x, y, 0); uv.push(x / w + 0.5, y / h + 0.5); n++; if (n > 1) idx.push(0, n - 1, n); } idx.push(0, n, 1);
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    brokers.forEach(([name, file, url], i) => { const m = new Mesh(g, new MeshStandardMaterial({ color: 0x8a8d94, roughness: 0.22, metalness: 0.05, envMapIntensity: 0.35, emissive: 0xffffff, emissiveIntensity: 0.4, transparent: true })); m.userData = { url, i }; ring.add(m); cards.push(m); load(file + ".jpg", { srgb: true, from: logos }).then((t) => { m.material.map = m.material.emissiveMap = t; m.material.needsUpdate = true; }); }); }

  /* ---------- size ---------- */
  let W = 360, H = 700, dpr = 1, k = 1, FY = -200, camZ = 1200, rung = 0;
  /* the quality levels: how sharp (dots per css pixel), and what is left out: 1 a smaller mirror in the water, 2 no mirror, 3 no camera glow */
  const RUNGS = dprMax ? [[dprMax, 0]] : (() => { const D = Math.max(1, devicePixelRatio || 1), out = []; for (const [d, o] of [[[1.5, 0], [1.25, 1], [1, 2]], [[2, 0], [1.75, 0], [1.5, 0], [1.25, 1], [1, 2]], [[2.25, 0], [1.9, 0], [1.6, 1], [1.35, 1], [1.15, 2], [1, 3]], [[3, 0], [2.5, 0], [2.1, 0], [1.8, 0], [1.5, 1], [1.25, 1], [1, 3]]][level]) { const v = Math.min(d, D), L = out[out.length - 1]; if (!L || L[0] !== v || L[1] !== o) out.push([v, o]); } return out; })();
  const Q0 = water.st.q, E0 = water.st.every, M0 = water.st.mirror;
  function setDpr(v) { dpr = v; renderer.setPixelRatio(v); renderer.setSize(W, H, false); post.resize(W * v, H * v); space.resize(W * v, H * v); water.resize(W * v, H * v); gold.setDpr(v); }
  function quality(i) { rung = i; const [d, o] = RUNGS[Math.min(i, RUNGS.length - 1)]; water.st.mirror = M0 && o < 2; water.st.q = o ? 0.3 : Q0 * Math.min(1, 2.2 / d); water.st.every = o ? 3 : E0; post.setSamples(o || d > 2.4 || level < 3 ? 2 : 4); post.st.bloomOn = o < 3; post.st.sharp = Math.min(0.9, 0.28 + 0.3 * Math.max(0, Math.min(3, devicePixelRatio || 1) - d)); setDpr(d); }
  function resize(w, h) { W = w; H = h; k = Math.min(W / 390, H / 800, 1.55); camZ = H / (2 * Math.tan((FOV / 2) * DEG)); camera.aspect = W / H; camera.updateProjectionMatrix(); camera.position.set(0, 0, camZ); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(); quality(rung); }

  /* ---------- where the phone stands in each part ---------- */
  const pose = { x: null, v: [0, 0, 0, 0, 0, 0] }, kick = (i, a) => { if (!still && pose.x) pose.v[i] += a; };        // 0 pitch, 1 turn, 2 lean, 3 left-right, 4 height, 5 size
  function target(s, t, ptr) {
    const wob = still ? 0 : 1, wide = W >= 900 && W >= H, a = PH * k, X = wide ? W * 0.2 : 0, top = wide ? H * 0.09 : Math.max(138, 0.205 * H), big = wide ? (H * 0.84) / a : Math.min((W * 0.74) / (PW * k), (H * 1.045 - top) / a), Y = (from, sc) => H * 0.5 - from - (a * sc) / 2;   // Y: from = how far the top of the phone is from the top of the picture
    const hero = [5 - ptr.y * 7 + Math.sin(t * 0.72 + 1) * 2.4 * wob, -20 + Math.sin(t * 0.72) * 15 * wob + ptr.x * 20, Math.sin(t * 0.72 + 2) * 1.6 * wob, X, (wide ? Y(H * 0.15, 1.1) : Y(Math.max(0.315 * H, 206), 0.92)) + Math.sin(t * 1.44) * 7 * k * wob, wide ? 1.1 : 0.92];
    const near = [1.5 - ptr.y * 4, Math.sin(t * 0.5) * 2.4 * wob + ptr.x * 9, 0, X, Y(top, big), big];
    const honest = [4 - ptr.y * 6, 22 + Math.sin(t * 0.72) * 13 * wob + ptr.x * 18, 0, X, wide ? Y(H * 0.15, 1.1) : Y(0.30 * H, 0.9), wide ? 1.1 : 0.9];
    const brok = [6 - ptr.y * 6, Math.sin(t * 0.4) * 5 * wob + ptr.x * 12, 0, X, wide ? Y(H * 0.26, 0.86) : Y(0.31 * H, 0.66), wide ? 0.86 : 0.66];
    const join = [5 - ptr.y * 6, -18 + Math.sin(t * 0.72) * 15 * wob + ptr.x * 18, 0, X, wide ? Y(H * 0.15, 1.1) : Y(Math.max(66, 0.095 * H), clamp((H * 0.42 - 66) / a, 0.5, 0.86)), wide ? 1.1 : clamp((H * 0.42 - 66) / a, 0.5, 0.86)];
    const mix = (A, B, m) => A.map((v, i) => lerp(v, B[i], m)); let P = mix(hero, near, s.close); P = mix(P, honest, s.honest * (1 - s.close)); P = mix(P, brok, s.brokers); P = mix(P, join, s.join); if (s.fear > 0.02) { P[0] += Math.sin(t * 31) * s.fear * 0.35; P[2] += Math.sin(t * 27) * s.fear * 0.45; } return P;
  }

  /* ---------- things that happen ---------- */
  const A = new Vector3(), B = new Vector3(), C = new Vector3(), ray = new Raycaster(), ndc = new Vector2(), last = new Vector3(); let flash = 0, flashU = 0.5, ts = 1, tsT = -1, travel = 0, warm = 0, farT = 7, shockT = 9;
  const world = (u, v, out, z = 0) => { out.set(u * 2 - 1, v * 2 - 1, 0.5).unproject(camera).sub(camera.position).normalize(); const d = (z - camera.position.z) / out.z; return out.multiplyScalar(d).add(camera.position); };
  const wet = (u, v, out, least = 0.03) => { out.set(u * 2 - 1, v * 2 - 1, 0.5).unproject(camera).sub(camera.position).normalize(); if (out.y > -least) return null; const d = (FY - camera.position.y) / out.y; return out.multiplyScalar(d).add(camera.position); };
  const onScreen = (p) => { C.copy(p).project(camera); return [C.x * 0.5 + 0.5, C.y * 0.5 + 0.5]; };
  const doFlash = (u, a) => { flash = Math.max(flash, a); if (u > -9 && u < 9) flashU = u; }, shock = (u, v, a) => { post.st.shock.set(u, v, 0, a); shockT = 0; };
  const slow = () => { tsT = 0; };
  /* lightning from the clouds to p */
  function strike(p, { power = 1, w = 3.2, hit = null, quiet = false } = {}) { const to = p.clone(), [u] = onScreen(to); A.set(to.x + (R() - 0.5) * 0.34 * W, H * 0.56, to.z - 160 * k); bolts.strike(A, to, { w: w * k, power, hit: () => { doFlash(u, 0.95 * power); if (!quiet) onEvent("strike"); if (hit) hit(); } }); }
  /* a strike far behind the phone, from the clouds down to the water */
  function farStrike() {
    const u = R() < 0.5 ? 0.05 + 0.27 * R() : 0.68 + 0.27 * R(), w = wet(u, water.U.uH.value - 0.012 - 0.03 * R(), new Vector3(), 0.002); if (!w) return; const far = (camZ - w.z) / camZ; A.set(w.x + (R() - 0.5) * 0.5 * W * far, H * 0.62 * far, w.z);
    bolts.strike(A, w, { w: 2.1 * k * far, d: 0.75, power: 0.85, hit: () => { doFlash(u, 0.42 + R() * 0.3); water.ring(w.x, w.z, 1); onEvent(R() < 0.5 ? "far" : "strike"); } }); if (R() < 0.3) setTimeout(() => boltT = Math.min(boltT, 0.12), 160);
  }
  let lit0 = false, boltT = 3.4, spinT = 5.4, spinX = -1, show = 0, emb = 0;
  const phoneTop = (out, x = 0) => { out.set(x, PH / 2, 0); pg.updateMatrixWorld(); return pg.localToWorld(out); };
  function wake() { strike(phoneTop(B, (R() - 0.5) * 60), { hit: () => { const p = phoneTop(new Vector3()); gold.sparks(p, 70, { speed: 420, life: [0.35, 1.1], cold: 0.75, up: 60 }, k); kick(0, 60); kick(1, 130); kick(4, -260 * k); water.ring(0, 40 * k, 1); } }); }
  function chartPoint(v, i, out) { const [x, y] = phone.V(phone.X(i), phone.Y(v)); out.set(x, y, PW * 0.05 + 7.5); pg.updateMatrixWorld(); return pg.localToWorld(out); }
  function lowPoint(v, i) { const [x, y] = phone.V(phone.X(i), phone.Y(v)); ice.crack(x / phone.SW + 0.5, y / phone.SH + 0.5); chartPoint(v, i, B); gold.sparks(B, 26, { speed: 170, cold: 1, life: [0.3, 0.8] }, k); kick(0, -50); kick(5, -0.25); onEvent("crack"); }
  function hitTarget(n, v, i) {
    chartPoint(v, i, B); const at = B.clone(); warm = n === 2 ? 1.4 : 0.8; gold.sparks(at, n === 2 ? 170 : 70, { speed: n === 2 ? 520 : 300, life: [0.4, 1.4], up: 90 }, k); gold.toss(at, n === 2 ? 34 : 4 + n * 2, n === 2 ? { speed: 330, up: 620, size: [8, 13] } : { speed: 170, up: 430, size: [8, 10] }, k); kick(5, n === 2 ? 0.9 : 0.4);
    if (n === 2) { strike(phoneTop(B, 20), { power: 0.9, quiet: true }); cash.rain(cash.N, { width: W * 1.5, top: H * 0.55, depth: 520 * k, hurry: rec ? 1.5 : 1 }, k); } onEvent("target", n);
  }
  function trail(u, v, du, dv, dt) {                             // the lightning that follows a finger while it scrolls
    if (still || dt <= 0) return; const a = W / H, sp = Math.hypot(du * a, dv) / dt; if (sp < 0.28) { travel *= 0.9; return; } world(u, v, B, 34 * k); travel += Math.hypot(du * a, dv);
    if (travel > 0.075) { if (last.lengthSq() && last.distanceTo(B) < 0.55 * H) { bolts.arc(last, B, { w: 2.0 * k, d: 0.26, power: 1 }); if (R() < 0.4) { const q = R() * 6.28, l = (50 + 80 * R()) * k; A.set(B.x + Math.cos(q) * l, B.y + Math.sin(q) * l, B.z); bolts.arc(B, A, { w: 1.3 * k, d: 0.16, power: 0.7 }); } gold.sparks(B, 3, { speed: 90, cold: 0.9, life: [0.25, 0.7], size: [0.9, 1.8] }, k); doFlash(u, 0.10 + 0.05 * Math.min(2, sp)); onEvent("zap"); } last.copy(B); travel = 0; }
  }
  function tap(u, v) {
    ndc.set(u * 2 - 1, v * 2 - 1); ray.setFromCamera(ndc, camera);
    if (ring.visible) { const h = ray.intersectObjects(cards, false)[0]; if (h && h.object.material.opacity > 0.5) return { url: h.object.userData.url }; }
    if (still) return null; const h = ray.intersectObject(phone.pages, false)[0] || ray.intersectObjects(phone.body.children, false)[0];
    if (h) { if (h.object === phone.pages) ice.crack(h.uv.x, h.uv.y); world(u, v, B, 60 * k); gold.sparks(B, 30, { speed: 220, cold: 0.8, life: [0.25, 0.8] }, k); ice.shatter(B, 9, { w: 20 * k, h: 20 * k, speed: 260, size: [2, 6] }, k); kick(1, (u - 0.5) * 300); kick(0, (0.5 - v) * 200); kick(5, -0.5); onEvent("crack"); return { phone: true }; }
    const w = wet(u, v, new Vector3()); if (w && v < 0.46) { water.ring(w.x, w.z, 1); gold.sparks(w, 26, { speed: 150, up: 230, grav: 800, cold: 1, life: [0.3, 0.8] }, k); onEvent("splash"); return { water: true }; }
    world(u, 0.5, B, -900 * k); B.y = FY; strike(B.clone(), { power: 0.8, w: 3.4 }); return { sky: true };
  }

  /* ---------- the opening: a phone in a block of ice, then one clean blast ---------- */
  let step_ = -1, rec = false; const CR = [0.55, 0.76, 0.93], T0 = 1.1;
  function opening(age) {
    if (still) { ice.frost(0); return 1; }
    if (step_ < 0 && age > 2.5) step_ = 4;                         // came back to the middle of the page: no blast
    if (step_ < 0) { step_ = 0; ice.block.visible = true; ice.frost(1.02); ice.cracks(0); }
    if (step_ < 3 && age > CR[step_]) { step_++; doFlash(0.35 + 0.2 * step_, 0.16 + 0.06 * step_); kick(0, -14 * step_); kick(1, 22 * step_ * (step_ % 2 ? 1 : -1)); onEvent("crack"); }
    if (step_ < 4) ice.cracks(step_ ? lerp([0, 0.34, 0.66, 1.15][step_ - 1], [0, 0.34, 0.66, 1.15][step_], ease5(seg(age, CR[step_ - 1], CR[step_ - 1] + 0.12))) : 0);
    if (age > T0 && step_ < 4) {
      step_ = 4; ice.block.visible = false; pg.getWorldPosition(C); const c = C.clone(), q = k * pose.x[5]; ice.shatter(c, 200, { w: ice.BX * q, h: ice.BY * q, speed: 860, size: [5, 25], up: 110, life: rec ? 0.68 : 1 }, k); ice.burst(c, 660 * k, k);
      gold.sparks(c, level > 1 ? 420 : 160, { speed: 980, life: [0.4, 1.9], size: [0.4, 1.9], cold: 0.8, w: PW * q, h: PH * q }, k); doFlash(0.5, 1.4); shock(...onScreen(c), 0.3); water.ring(0, 0, 1.6); water.U.uChop.value = 1; ice.hurry(rec); setTimeout(() => water.ring(0, 20 * k, 1.5), 260); setTimeout(() => water.ring(0, 0, 1.3), 620); slow(); kick(5, 1.1); kick(1, 240); strike(phoneTop(B, -30), { quiet: true });
      cash.burst(c, level > 2 ? 36 : level > 1 ? 24 : 14, { w: PW * q, h: PH * q, hurry: rec ? 1.65 : 1 }, k); gold.toss(c, level > 2 ? 30 : level > 1 ? 20 : 12, { speed: 620, up: 560, size: [8, 13], z: 0.8, d: 2.4 }, k); onEvent("blast");       // paper money and gold coins fly out of the ice
    }
    if (age < 2.6) ice.frost(step_ > 3 ? 1.02 * (1 - ease(seg(age, T0 + 0.12, 2.55))) : 1.02); return step_ > 3 ? 1 : 0;
  }

  /* ---------- every picture ---------- */
  let sunV = 0, screen = 0, yaw = 0; const hide = [space.back, space.storm, space.fly];
  function frame({ t, dt, age, s, ptr, spin = 0, film = false, calm = false }) {    // film, calm: only used to record the pictures for film.js
    if (tsT >= 0) { tsT += dt; ts = tsT < 0.09 ? 1 - ease(tsT / 0.09) * 0.88 : tsT < 0.45 ? 0.12 : lerp(0.12, 1, ease5(seg(tsT, 0.45, 1.25))); if (tsT > 1.25) { tsT = -1; ts = 1; } }
    if (film && !rec) spinT = 6.3; rec = film; const T = target(s, t, ptr); if (!pose.x) pose.x = T.slice(); const lit = opening(age), K = [[10, 0.62], [8.5, 0.66], [10, 0.6], [10, 0.7], [9.5, 0.72], [10, 0.7]]; yaw = spin;
    if (still) { pose.x = T.slice(); pose.v.fill(0); } else for (let q = 0; q < 2; q++) for (let i = 0; i < 6; i++) { const h = dt / 2; pose.v[i] += ((T[i] - pose.x[i]) * K[i][0] * K[i][0] - 2 * K[i][1] * K[i][0] * pose.v[i]) * h; pose.x[i] += pose.v[i] * h; }
    const [rx, ry, rz, px, py, sc] = pose.x;
    // now and then it turns round slowly: to its back, a moment there while the light slides over the metal and the lens, and on to the front
    if (!still && !calm) { const free = s.close < 0.02 && s.brokers < 0.02 && s.honest < 0.05 && Math.abs(spin) < 1 && age > 4.2; if (spinX < 0) { spinT -= dt; if (spinT < 0 && free) { spinX = 0; spinT = 7.5; } } else { spinX += (dt / 5.4) * (free ? 1 : 4); if (spinX >= 1) spinX = -1; } }
    const sx = Math.max(0, spinX); show = ease(seg(sx, 0.10, 0.32)) * (1 - ease(seg(sx, 0.70, 0.93))); if (sx > 0) yaw += 168 * ease(seg(sx, 0, 0.32)) + 26 * ease(seg(sx, 0.24, 0.78)) + 166 * ease(seg(sx, 0.68, 1));
    pg.position.set(px, py, 0); pg.rotation.set((rx + show * 9 * Math.sin((sx - 0.5) * 7)) * DEG, (ry + yaw) * DEG, rz * DEG); pg.scale.setScalar(k * Math.max(0.01, sc) * (1 + 0.07 * show));
    FY = Math.min(py - PH * k * sc * 0.5 - 30 * k, -0.2 * H); water.place(FY, k); water.horizon();
    screen += ((lit ? ease(seg(age, T0 + 0.1, T0 + 0.8)) : 0) - screen) * (1 - Math.exp(-dt * 8)); if (still) screen = 1;
    phone.gold.value = s.gold; phone.update(s, t, screen);
    if (!still && s.fear > 0 && age > 2.4) ice.frost(s.fear * 0.72, 0); else if (age > 2.4) ice.frost(0);
    // light
    flash *= Math.exp(-dt * (7 + 7 * R())); if (flash < 0.004) flash = 0; space.flash.set(flashU, 0.93, flash, 0); water.U.uFl.value.set(flashU, 0, flash, 0); flashL.intensity = flash * 5.5; flashL.position.set((flashU - 0.5) * 1600, 900, 260); ice.light(Math.min(1, flash));
    warm = Math.max(0, warm - dt * 0.8); goldL.intensity = warm * 2.2 + s.gold * 0.8 + (calm ? s.fire * 1.5 : flames.burn * (1.5 + 0.35 * Math.sin(t * 17) * Math.sin(t * 7.3))); goldL.color.setHex(warm > 0.2 ? 0xffb84a : 0xff8a3a); goldL.position.set(40 * k, py - (1 - Math.min(1, warm)) * 150 * k, 230 * k);
    sunV += (clamp(seg(s.p, 0, 1) * 0.62 + s.join * 0.38, 0, 1) - sunV) * (1 - Math.exp(-dt * 3)); sunL.intensity = 0.5 + sunV * 1.7; space.update(t, sunV, 24 + s.p * 40 + (still ? 0 : t * 3.2));
    scene.environmentRotation.set(0, (still ? 0.6 : 0.6 + Math.sin(t * 0.17) * 0.5) + s.p * 3.4 + ptr.x * 0.7, 0); phone.glassU.uG.value = 1 - 0.7 * s.close; lights.update(still ? 1.2 : t, H, px, py, sunV, 1, show, sx);
    if (shockT < 2) { shockT += dt; const sh = post.st.shock; sh.z = shockT * 0.95; sh.w *= Math.exp(-dt * 3.2); if (shockT >= 2) sh.w = 0; }
    // fire around the phone, its light, its sparks
    const want = still || calm || age < T0 + 0.55 ? 0 : s.fire; if (want && !lit0) { lit0 = true; onEvent("fire"); } if (!still) flames.step(t, dt, want, s.close, pg.position, k * Math.max(0.01, sc), (ry + yaw) * DEG, rz * DEG, k); const fl = flames.burn * (0.82 + 0.18 * Math.sin(t * 17) * Math.sin(t * 7.3)), [fx] = onScreen(pg.position); water.U.uWarm.value.set(fx, fl * (level > 1 ? 0.5 : 0.9), 0.16 + 0.09 * sc, 0);
    if (flames.burn > 0.25) { emb += dt * (level > 1 ? 26 : 12) * flames.burn; while (emb > 1) { emb--; const side = R(); C.set((side < 0.6 ? R() - 0.5 : side < 0.8 ? -0.5 : 0.5) * PW, side < 0.6 ? PH * 0.5 : (R() - 0.3) * PH * 0.6, -6); pg.localToWorld(C); gold.sparks(C, 1, { speed: 46, up: 120 + 130 * R(), grav: -70, drag: 0.7, life: [0.8, 2.1], size: [0.45, 1.5] }, k); } }
    boltT -= dt; if (boltT < 0 && !still && !calm && age > 2.6) { boltT = (0.9 + 2 * R()) * (1 + s.close * 0.9); farStrike(); }
    farT -= dt; if (farT < 0 && !still && !film && age > 5) { farT = 8 + R() * 9; if (s.close < 0.3 || R() < 0.4) { const u = R(); doFlash(u, 0.25 + R() * 0.3); onEvent("far"); } }
    // brokers
    ring.visible = s.brokers > 0.01 && !film; let front = -1;
    if (ring.visible) { let bz = -9; const rr = Math.min(W * 0.46, 210 * k); cards.forEach((c, i) => { const a = (i / cards.length) * Math.PI * 2 - s.ring, e = spring(seg(s.brokers, i * 0.05, i * 0.05 + 0.6), 1), z = Math.cos(a); c.position.set(px + Math.sin(a) * rr * e, py - 6 * k + (1 - z) * 26 * k + (still ? 0 : Math.sin(t * 1.1 + i) * 2 * k), z * rr * 1.1 * e); c.rotation.set(-0.05, Math.sin(a) * 0.42, 0); c.scale.setScalar(k * lerp(0.2, 0.74 + 0.42 * Math.max(0, z) ** 3, e)); c.material.opacity = clamp(e * 1.5, 0, 1) * (0.45 + 0.55 * smooth(z)); c.material.emissiveIntensity = 0.10 + 0.34 * smooth(z); c.renderOrder = z > 0 ? 26 : 2; if (z > bz) { bz = z; front = i; } }); }
    const sdt = dt * ts; ice.step(dt, FY, k, ts); bolts.step(dt); gold.step(sdt, FY, k); cash.step(sdt, FY, k, t, 0.25 + 0.75 * fl, px, py, flash); splash.step(sdt, fl * 0.8, flash); water.step(t, dt);
    post.st.ex = 1 + flash * 0.18; post.st.glow = 1 + flash * 0.5;
    scene.updateMatrixWorld(); water.reflect(hide); post.render(t); return { front };
  }
  const smooth = (z) => clamp(z * 0.5 + 0.5, 0, 1) ** 2;

  /* ---------- ready before the curtain goes up: programs and pictures are on the graphics chip ---------- */
  async function warm_() {
    const hid = []; scene.traverse((o) => { if (!o.visible) { hid.push(o); o.visible = true; } }); let r = null; try { r = renderer.compileAsync(scene, camera); } catch (e) {} hid.forEach((o) => (o.visible = false));
    [...Object.values(tex), ...phone.textures].forEach((x) => { try { if (x.image) renderer.initTexture(x); } catch (e) {} }); if (r) await Promise.race([r, new Promise((ok) => setTimeout(ok, 6000))]);
  }
  /* before the curtain goes up: how long does one picture take? then start at the best level this phone can keep */
  function choose() { if (RUNGS.length < 2) return 0; let i = 0; time(1); for (; i < RUNGS.length - 1; i++) { quality(i); const ms = time(2); if (ms < 15) break; const f = Math.sqrt(ms / 13); while (i < RUNGS.length - 2 && RUNGS[i + 1][0] * f > RUNGS[0][0] * 1.02 && RUNGS[i + 1][1] < 2) i++; if (ms > 60) { i = Math.max(i, RUNGS.length - 2); break; } } quality(i); return i; }
  function time(n = 3) { const gl = renderer.getContext(), px = new Uint8Array(4), one = () => { water.st.n = 0; water.reflect(hide); post.render(0); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }; one(); one(); let best = 1e9; for (let i = 0; i <= n; i++) { const a = performance.now(); one(); best = Math.min(best, performance.now() - a); } return best; }                     // the quickest one counts: a phone that is still busy loading is not a slow phone
  /* the same places in the picture, 0..1 from the left and from the bottom (for film.js) */
  function marks() { const q = (v) => onScreen(v).map((x) => +x.toFixed(4)); pg.updateMatrixWorld(); const c = (x, y) => q(pg.localToWorld(new Vector3(x, y, 7))); return { top: c(0, PH / 2), box: [c(-PW / 2, PH / 2), c(PW / 2, PH / 2), c(PW / 2, -PH / 2), c(-PW / 2, -PH / 2)], at: (v, i) => q(chartPoint(v, i, new Vector3())), sun: space.sunAt(W, H, sunV), hz: +water.U.uH.value.toFixed(4), fy: +(0.5 + FY / H).toFixed(4) }; }
  return { parts: { phone: pg, flames, water, space, scene, camera }, storm: farStrike, marks, renderer, scene, post, space, resize, frame, warm: warm_, tap, trail, wake, lowPoint, hitTarget, strike, rungs: RUNGS.length, quality, choose, sharp: (i) => RUNGS[Math.min(i, RUNGS.length - 1)][0] >= Math.min(1.45, devicePixelRatio || 1), setDpr, time, get dpr() { return dpr; }, get k() { return k; }, liftFinger() { last.set(0, 0, 0); travel = 0; }, wet, water, kick, dispose() { renderer.dispose(); renderer.forceContextLoss && renderer.forceContextLoss(); } };
}
