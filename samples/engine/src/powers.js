/* Five powers. Pick one and it changes the weather, the light, the water and everything your finger does:
   tap (phone, water, sky), swipe (a trail that pushes the air and the water), hold and let go (the big one).
   Use all five and the last button appears: everything at once. */
import { Vector2, Vector3, Color, Mesh, InstancedMesh, Points, Object3D, SphereGeometry, IcosahedronGeometry, PlaneGeometry, BufferGeometry, Float32BufferAttribute, ShaderMaterial, MeshStandardMaterial, MeshBasicMaterial, AdditiveBlending, DynamicDrawUsage } from "three";

const FLASH = [new Color(.5, .8, 1.05), new Color(.85, .9, 1.2), new Color(.95, .3, .05), new Color(1.1, .55, 1.15), new Color(1.05, .66, .2)];
const ROCK = [[0xbfe6ff, 0x3f8fd0, .9, .1, .12], [0xffffff, 0x8899ff, 1, 0, .4], [0x2a0f06, 0xff4a10, 1.5, 0, .9], [0x1a0830, 0x8a2cff, 1, 0, .5], [0xffb733, 0x5a3000, .8, 1, .2]];
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, R = Math.random;
const C = a => a.map(h => new Color(h));
export const POWERS = [
  { id: "ice", name: "Ice", say: "Ice! Hold, then let go.", pal: ["cyan", "white", "violet"], c: C(["#5ab8ff", "#a8ecff", "#ffffff"]), mix: 0, dye: [.2, .42, .62], heat: 0, air: [3.2, -.35, 1.25],
    svg: '<path d="M12 2v20M3.300 7l17.400 10M20.700 7L3.300 17M12 6l-2.500-2M12 6l2.500-2M12 18l-2.500 2M12 18l2.500 2M6.800 9L3.700 9.400M6.800 9L5.600 6M17.200 15l3.100-.4M17.200 15l1.200 3M17.200 9l3.100.4M17.200 9l1.200-3M6.800 15l-3.100-.4M6.800 15l-1.200 3"/>' },
  { id: "storm", name: "Lightning", say: "Lightning! Tap anywhere.", pal: ["plasma", "white", "cyan"], c: C(["#4338e8", "#8fc8ff", "#b9a6ff"]), mix: .62, dye: [.3, .26, .75], heat: 0, air: [3.2, .1, 1.9],
    svg: '<path d="M13 2L4.500 13.500H11L10 22l8.500-11.500H12L13 2z" fill="currentColor" stroke-linejoin="round"/>' },
  { id: "fire", name: "Fire", say: "Fire! Swipe the flames.", pal: ["fire", "gold", "ember"], c: C(["#d3240a", "#ff7a1c", "#ffb347"]), mix: .74, dye: [.10, .035, .012], heat: .62, air: [3.7, .35, 1.7],
    svg: '<path d="M12 2.500c.6 3.300 5.800 5.700 5.800 11.200A5.800 5.800 0 0 1 12 21.500a5.800 5.800 0 0 1-5.800-7.800c.5 1.300 1.400 2 2.300 2.200C7.700 11.500 10.800 8.500 12 2.500z" fill="currentColor"/>' },
  { id: "void", name: "Black hole", say: "Black hole! Hold and drag.", pal: ["violet", "mag", "white"], c: C(["#7a1cff", "#ff58c8", "#4a34ff"]), mix: .66, dye: [.36, .1, .55], heat: 0, air: [3.2, 0, 1.1],
    svg: '<circle cx="12" cy="12" r="4.200" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="3.400" transform="rotate(-18 12 12)"/>' },
  { id: "gold", name: "Gold", say: "Gold! Touch my phone.", pal: ["gold", "amber", "white"], c: C(["#c77a08", "#ffd672", "#ff8a2a"]), mix: .7, dye: [.36, .2, .035], heat: 0, air: [3.2, -.55, 1.2],
    svg: '<circle cx="12" cy="12" r="9.200"/><path d="M12 7v10M7.700 9.500l8.600 5M16.300 9.500l-8.600 5"/>' }
];

export function createPowers(x) {
  const { scene, camera, root, spawn, burst, PAL, real, fluid, water, bolts, play, buzz, kick, shockAt, waveAt, flashAt, sweepNow, slowmo, bear, floorU, fu, bgU, coinBurst, expo, gsap, view, still } = x;
  const F = new Vector3(), A = new Vector3(), B = new Vector3(), V3 = new Vector3(), uvF = new Vector2(.5, .5), O = new Object3D();
  const S = { cur: 0, mix: 0, hot: 0, burn: 0, zap: 0, glitch: 0, frost: 0, bh: { v: 0, x: .5, y: .5, r: .05 }, bhW: new Vector3(), flash: 0, glare: 0, midas: { r: 0, k: 0, c: new Vector3() }, ult: 0, busy: false, demo: false, cols: C(["#000", "#000", "#000"]) };
  const used = new Set(), sw = fu.uSW.value; let swI = 0, dock = null, btns = [], ultB = null, tip = null, hold = 0, lastU = .5, lastV = .5, calm = 0;
  const P = () => POWERS[S.cur], asp = () => x.W / x.H;

  /* ---- where things are ---- */
  const uvOf = (p, o) => { V3.copy(p).project(camera); return o.set(V3.x * .5 + .5, V3.y * .5 + .5); };
  const ray = (u, v) => V3.set(u * 2 - 1, v * 2 - 1, .5).unproject(camera).sub(camera.position).normalize();
  const world = (u, v, out, z = 0) => { ray(u, v); return out.copy(camera.position).addScaledVector(V3, (z - camera.position.z) / V3.z); };
  const wet = (u, v, out) => { ray(u, v); if (V3.y > -.02) return null; const d = (x.FY - camera.position.y) / V3.y; out.copy(camera.position).addScaledVector(V3, d); return out.z > -760 * x.k && out.z < 560 * x.k ? out : null; };
  const nearPhone = p => Math.abs(p.x) < x.PW * .5 + 70 * x.k && Math.abs(p.y - (root.position.y - x.py)) < x.PH * .5 + 60 * x.k;
  const under = (p, out) => out.set(p.x, x.FY, clamp(p.z, -120 * x.k, 260 * x.k));

  /* ---- building blocks ---- */
  function bend(u, v, amp = 1, dur = 1.1, to = 1.1) { const s = sw[swI++ % 3]; s.set(u, v, 0, amp); gsap.killTweensOf(s); gsap.to(s, { z: to, duration: dur, ease: "power2.out" }); gsap.to(s, { w: 0, duration: dur, ease: "power1.in" }); }   // a shock wave that bends the picture
  function flashSky(u, v, i) { bgU.uFl.value.set(u, v, i); S.flash = Math.max(S.flash, i); }
  function splash(p, n = 22, pal = ["cyan", "white"], h = 1) { for (let i = 0; i < n; i++) { const a = R() * TAU, s = (50 + R() * 120) * x.k; spawn(p.x + Math.cos(a) * 8, x.FY + 3, p.z + Math.sin(a) * 8, Math.cos(a) * s, (190 + R() * 300) * h * x.k, Math.sin(a) * s, .55 + R() * .5, (1.6 + R() * 2.4) * x.k, PAL[pal[R() * pal.length | 0]], .6, 900 * x.k, 1.5); } }
  const dye = (m = 1, j = 0) => { const d = P().dye, f = m * (.8 + R() * .4); return j ? [d[2] * f, d[1] * f * .8, d[0] * f] : [d[0] * f, d[1] * f, d[2] * f]; };
  function skyStrike(p, big = 1, hit = null) {                 // from the clouds down to p
    const top = x.H * .62 + 60; A.set(p.x + (R() - .5) * 260 * x.k, top, -260 * x.k + R() * 120); const to = p.clone();
    bolts.strike(A, to, { w: big, width: 9 * x.k, d: .45 + .25 * big, hit: () => { uvOf(to, uvF); flashSky(uvF.x, .85, 1.1 * big); burst(to, Math.round(46 * big), { speed: 420, life: [.35, 1], size: [1.8, 4.6], pal: P().pal, grav: 420 }); bend(uvF.x, uvF.y, .55 * big, .8, .7); if (hit) hit(); play("thunder", .12); buzz(16); } });
  }
  function ignite(s = 3.2) { S.burn = Math.max(S.burn, s); }
  function electrify(s = 1.4) { S.zap = Math.max(S.zap, s); S.glitch = 1; }
  function freezePhone(v = 1) { S.frost = Math.max(S.frost, v); }
  function goldPhone(p, spin = false) { if (spin) x.spin(); x.phoneLocal(p, S.midas.c); gsap.killTweensOf(S.midas); S.midas.k = 1; gsap.fromTo(S.midas, { r: 0 }, { r: 560 * x.k, duration: 1.5, ease: "power1.in" }); gsap.to(S.midas, { k: 0, duration: 1.6, delay: 6.5, ease: "power1.inOut", onComplete: () => S.midas.r = 0 }); }
  /* letters react: blown away from a blast, then they spring back */
  function blowText(u, v, f) {
    if (still) return; const X = u * innerWidth, Y = (1 - v) * innerHeight + x.vrTop;
    x.letters().forEach(el => { const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return; const dx = r.left + r.width / 2 - X, dy = r.top + r.height / 2 - Y, d = Math.hypot(dx, dy) + 40, q = f * 9000 / (d + 60), ax = dx / d * q, ay = dy / d * q - 10 * f, rot = (R() - .5) * 90 * f * Math.min(1, 160 / d);
      if (el.animate) el.animate([{ translate: "0 0", rotate: "0deg" }, { translate: `${ax}px ${ay}px`, rotate: `${rot}deg`, offset: .16, easing: "cubic-bezier(.3,0,.3,1)" }, { translate: `${-ax * .16}px ${-ay * .16}px`, rotate: `${-rot * .2}deg`, offset: .62, easing: "ease-in-out" }, { translate: "0 0", rotate: "0deg" }], { duration: 1150 + R() * 350, easing: "cubic-bezier(.1,.8,.3,1)" }); });
  }
  let sucked = null;
  function suckText(c, u, v) {                                 // the black hole pulls the letters in
    if (still) return; if (c <= 0) { if (sucked) { sucked.forEach(s => { s.el.style.translate = s.el.style.rotate = s.el.style.scale = ""; }); sucked = null; } return; }
    if (!sucked) sucked = x.letters().map(el => { const r = el.getBoundingClientRect(); return { el, x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; }).filter(s => s.w && s.y > -40 && s.y < innerHeight + 40);
    const X = u * innerWidth, Y = (1 - v) * innerHeight + x.vrTop, Q = innerHeight * .75;
    sucked.forEach(s => { const dx = X - s.x, dy = Y - s.y, d = Math.hypot(dx, dy), q = clamp((c * 1.45 - d / Q) * 1.5, 0, 1), e = q * q * (3 - 2 * q), a = e * 2.2, ca = Math.cos(a), sa = Math.sin(a), rx = dx * e, ry = dy * e, l = 1 - e; s.el.style.translate = `${(rx + (-dy * sa * l) * .5).toFixed(1)}px ${(ry + (dx * sa * l) * .5).toFixed(1)}px`; s.el.style.rotate = `${(e * 220).toFixed(1)}deg`; s.el.style.scale = Math.max(.02, 1 - e * .98).toFixed(3); });
  }

  /* ---- things with a body: a ball of liquid gold, ice that circles your finger, glowing balls that fly ---- */
  let blob = null, bU = null, ringI = null, flyers = [], wx = null, gl = null;
  const NI = 30, iceO = Array.from({ length: NI }, (_, i) => ({ a: i / NI * TAU, r: .7 + R() * .9, h: (R() - .5) * .9, s: .5 + R(), w: 1.6 + R() * 1.8, q: R() * 6 }));
  function build({ add, G, M, scrGeo, front, zS, glowTex }) {
    const { k } = x; bU = { uT: { value: 0 }, uAmp: { value: .2 } };
    const bm = M(new MeshStandardMaterial({ color: 0xffb733, metalness: 1, roughness: .1, envMapIntensity: 1.5, emissive: 0x4a2200, emissiveIntensity: .35 }));
    bm.onBeforeCompile = s => { Object.assign(s.uniforms, bU); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uT;uniform float uAmp;float bw(vec3 p){return sin(p.x*2.6+uT*3.1)*sin(p.y*2.3-uT*2.4)*sin(p.z*2.9+uT*2.)+.45*sin(p.x*5.3-uT*4.)*sin(p.y*4.7+uT*3.3+p.z*3.);}\nvec3 bd(vec3 p){return p*(1.+uAmp*bw(p));}")
      .replace("#include <beginnormal_vertex>", "vec3 bt=normalize(cross(normal,vec3(.12,.99,.07)));vec3 bb=cross(normal,bt);vec3 b0=bd(position);vec3 objectNormal=normalize(cross(bd(normalize(position+bt*.02))-b0,bd(normalize(position+bb*.02))-b0));if(dot(objectNormal,normal)<0.)objectNormal=-objectNormal;").replace("#include <begin_vertex>", "vec3 transformed=bd(position);"); };
    blob = add(scene, new Mesh(G(new SphereGeometry(1, 72, 48)), bm)); blob.visible = false;
    ringI = add(scene, new InstancedMesh(G(new IcosahedronGeometry(1, 0)), real.iceMat(M), NI)); ringI.instanceMatrix.setUsage(DynamicDrawUsage); ringI.frustumCulled = false; ringI.renderOrder = 46; ringI.visible = false;
    const rock = G(new IcosahedronGeometry(1, 1)), rp = rock.attributes.position; for (let i = 0; i < rp.count; i++) { const a = rp.getX(i), b = rp.getY(i), c = rp.getZ(i), q = .8 + .34 * Math.abs(Math.sin(a * 5.1 + b * 3.7) * Math.cos(c * 4.3 - a * 2.9)); rp.setXYZ(i, a * q, b * q, c * q); } rock.computeVertexNormals();
    flyers = [0, 1, 2, 3].map(() => { const m = add(scene, new Mesh(G(new PlaneGeometry(70 * k, 70 * k)), M(new MeshBasicMaterial({ map: glowTex, transparent: true, blending: AdditiveBlending, depthWrite: false, depthTest: false })))); m.visible = false; m.renderOrder = 44; const s = add(scene, new Mesh(G(new IcosahedronGeometry(9 * k, 2)), M(new MeshStandardMaterial({ color: 0xffffff, roughness: .85 })))); s.visible = false; const r = add(scene, new Mesh(rock, M(new MeshStandardMaterial({ color: 0xffffff, roughness: .4, flatShading: true })))); r.visible = false; r.renderOrder = 45; return { m, s, r, rk: 0, on: false, t: 0, d: 1, a: new Vector3(), b: new Vector3(), arc: 0, hit: null, p: new Vector3(), pal: null, sc: 1 }; });
    // weather: snow, rain, embers, star dust, gold dust
    const n = 460, p = new Float32Array(n * 3), s = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) s[i] = R(); const g = G(new BufferGeometry()); g.setAttribute("position", new Float32BufferAttribute(p, 3)); g.setAttribute("s", new Float32BufferAttribute(s, 4));
    wx = add(scene, new Points(g, M(new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uT: { value: 0 }, uM: { value: 0 }, uO: { value: 0 }, uD: { value: 1 }, uBx: { value: new Vector3() }, uK: { value: k }, uSl: { value: 0 }, uA: { value: new Color() }, uB: { value: new Color() } },
      vertexShader: `attribute vec4 s;uniform float uT;uniform int uM;uniform float uO;uniform float uD;uniform vec3 uBx;uniform float uK;uniform float uSl;uniform vec3 uA;uniform vec3 uB;varying float vA;varying vec3 vC;varying float vR;varying float vS;
      void main(){float H=uBx.y-uBx.z;vec3 p=vec3((s.x-.5)*2.*uBx.x,0.,mix(-420.,520.,s.z)*uK);float z=2.;vR=0.;vC=mix(uA,uB,s.w);vA=1.;float b=s.y*H;
        if(uM==0){p.y=mod(b-uT*(26.+46.*s.w)*uK,H);p.x+=sin(uT*(.5+s.x)+s.y*30.)*22.*uK;z=2.2+5.*s.w*s.w*s.w;vA=.5+.4*s.w;vC=vec3(.8,.93,1.);}
        else if(uM==1){p.y=mod(b-uT*(1250.+500.*s.w)*uK,H);p.x-=p.y*.06;z=34.;vR=1.;vA=.3*step(s.w,.86);vC=vec3(.62,.74,1.);}
        else if(uM==2){p.y=mod(b+uT*(46.+120.*s.w)*uK,H);p.x+=sin(uT*(1.3+s.x*2.)+s.y*40.)*(14.+20.*p.y/H)*uK;z=1.8+3.4*s.w*s.w;vA=(1.-p.y/H)*(.55+.45*sin(uT*(5.+9.*s.x)+s.w*50.));}
        else if(uM==3){float r=mix(.15,1.05,fract(s.y-uT*.035*(.5+s.w)))*uBx.x*1.5,a=s.x*6.283+uT*.1+900.*uK/(r+60.*uK);p=vec3(cos(a)*r,H*.55+sin(a)*r*.95,mix(-300.,200.,s.z)*uK);z=1.6+3.*s.w*s.w;vA=.75*smoothstep(.12,.4,r/uBx.x);}
        else{p.y=mod(b-uT*(16.+30.*s.w)*uK,H);p.x+=sin(uT*.6+s.y*30.)*16.*uK;z=1.8+4.4*s.w*s.w;vA=.25+1.1*pow(.5+.5*sin(uT*(2.+3.*s.x)+s.w*60.),8.);}
        vS=uSl-.06;if(uM!=3)p.x+=(p.y-H*.45)*uSl;p.y+=uBx.z;vA*=uO*smoothstep(0.,.06,(p.y-uBx.z)/H)*smoothstep(1.,.9,(p.y-uBx.z)/H);vec4 m=viewMatrix*modelMatrix*vec4(p,1.);gl_PointSize=min(z*uK*uD*(1000./-m.z),90.);gl_Position=projectionMatrix*m;}`,
      fragmentShader: "varying float vA;varying vec3 vC;varying float vR;varying float vS;void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;float g=max(0.,1.-r);g=vR>.5?smoothstep(.045,.0,abs(p.x+p.y*vS))*smoothstep(.5,.1,abs(p.y)):g*g*1.3+smoothstep(.5,0.,r)*.7;gl_FragColor=vec4(vC*g*vA*1.35,1.);}" })))); wx.frustumCulled = false; wx.renderOrder = 41;
    // the screen glitches when lightning gets into the phone
    gl = new Mesh(scrGeo, M(new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uT: { value: 0 }, uG: { value: 0 } }, vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "uniform float uT;uniform float uG;varying vec2 vUv;float h(float n){return fract(sin(n*127.1)*43758.5453);}void main(){float t=floor(uT*22.),b=floor(vUv.y*34.+h(t)*20.),s=step(1.-uG*.42,h(b+t*3.7));float x=vUv.x+h(b*7.+t)*.6;vec3 c=vec3(step(.5,fract(x*3.1)),step(.55,fract(x*4.3+.3)),step(.45,fract(x*3.7+.6)))*s*(.25+.75*h(b+t));c+=vec3(.55,.75,1.)*(.5+.5*sin(vUv.y*520.))*.10*uG+vec3(.8,.9,1.)*step(.985,h(floor(vUv.x*90.)+floor(vUv.y*180.)*113.+t))*uG;gl_FragColor=vec4(c*uG*.8,1.);}" }))); gl.position.z = zS + 1.95 * k; gl.renderOrder = 16; gl.visible = false; front.add(gl);
  }
  function fly(a, b, { d = .6, arc = 90, pal = P().pal, sc = 1, solid = false, rk = 0, hit = null } = {}) { const f = flyers.find(q => !q.on); if (!f) return; f.on = true; f.t = 0; f.d = d; f.a.copy(a); f.b.copy(b); f.arc = arc * x.k; f.pal = pal; f.sc = sc; f.hit = hit; f.solid = solid; f.rk = rk; if (rk) { const m = f.r.material, q = ROCK[S.cur]; m.color.setHex(q[0]); m.emissive.setHex(q[1]); m.emissiveIntensity = q[2]; m.metalness = q[3]; m.roughness = q[4]; f.r.scale.setScalar(rk * x.k); } f.m.material.opacity = rk ? .34 : 1; const c = PAL[pal[0]]; f.m.material.color.setRGB(c[0] * 1.8, c[1] * 1.8, c[2] * 1.8); f.p.copy(a); }

  /* ---- when powers meet: fire on ice makes steam, lightning smashes the ice, ice puts the fire out ---- */
  let iceT = -99; const now = () => performance.now() / 1000, icy = () => now() - iceT < 9;
  function steam(u, v, n = 1) { for (let q = 0; q < 4; q++) gsap.delayedCall(q * .1, () => fluid.blast(u + (R() - .5) * .14, v + q * .012, .5 * n, [.12, .14, .165], 0, 6, .055)); play("freeze"); play("splash"); }
  function smash(p, say = true) { iceT = -99; real.shatter(p, 60, { w: 150 * x.k, h: 16 * x.k, speed: 460, size: [5, 22], up: 460, lite: x.lite }); water.drop(p.x, p.z, 130 * x.k, 5, 0, 1.2, 1); play("crack"); play("tinkle"); if (say) x.say("Smashed the ice!"); }

  /* ---- taps ---- */
  function onPhone(p, lx, ly) {                                // p in the world, lx/ly -1..1 on the glass
    uvOf(p, uvF); const u = uvF.x, v = uvF.y, i = S.cur; kick(1, lx * 260); kick(0, ly * 170); kick(4, -.9);
    if (i === 0 && S.burn > .2) { S.burn = 0; steam(u, v); x.say("Fire out!"); } if (i === 2 && S.frost > .08) { S.frost = 0; steam(u, v, .8); }
    if (i === 0) { real.crack(lx * .5 + .5, ly * .5 + .5); real.shatter(p, 18, { w: 14 * x.k, h: 14 * x.k, speed: 340, size: [3, 9], up: 90, out: 1, lite: x.lite }); freezePhone(.42); fluid.blast(u, v, .8, [.16, .3, .42], 0, 7, .03); play("crack"); }
    if (i === 1) { skyStrike(p, .8, () => { electrify(1.3); kick(3, 160); }); }
    if (i === 2) { ignite(3.4); fluid.blast(u, v, 1.1, [.12, .04, .01], 1.1, 8, .035); burst(p, 50, { speed: 300, life: [.6, 1.4], size: [1.8, 4.6], pal: P().pal, grav: -70 }); play("fire"); }
    if (i === 3) { bend(u, v, -.9, .5, .28); gsap.fromTo(S.bh, { v: .55, r: .035 }, { v: 0, duration: .55, ease: "power2.in" }); S.bh.x = u; S.bh.y = v; for (let q = 0; q < 26; q++) { const a = R() * TAU, r = (90 + R() * 90) * x.k; spawn(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, p.z + 20, -Math.cos(a) * r / .45 - Math.sin(a) * 90, -Math.sin(a) * r / .45 + Math.cos(a) * 90, 0, .45, (2 + R() * 2.4) * x.k, PAL[P().pal[q % 3]], 0, 0, 1.7, 1); } gsap.delayedCall(.5, () => { burst(p, 60, { speed: 420, life: [.4, 1], pal: P().pal }); bend(u, v, .8, .8, .7); kick(4, 1.4); }); play("grav"); }
    if (i === 4) { goldPhone(p, true); coinBurst(p, 12, 420); fluid.blast(u, v, .7, [.3, .17, .03], 0, 7, .03); burst(p, 40, { speed: 280, life: [.5, 1.1], pal: P().pal }); play("chime"); }
    if (i !== 0) fluid.blast(u, v, .6, dye(.6), 0, 5, .03); sweepNow(); buzz(14); calm = 0;
  }
  function onWater(p, u, v) {
    const i = S.cur, { k } = x; water.drop(p.x, p.z, 26 * k, 3.4); splash(p, 26, P().pal); play("splash", .04); calm = 0;
    if (i === 0) { iceT = now(); water.drop(p.x, p.z, 26 * k, 1, 1.15); real.shatter(p, 9, { w: 20 * k, speed: 240, size: [3, 8], up: 240, lite: x.lite }); play("freeze", .2); }
    if (i === 1) skyStrike(p, .85, () => { if (icy()) smash(p); water.drop(p.x, p.z, 70 * k, 3, 0, 1.3); splash(p, 30, ["plasma", "white"], 1.4); });
    if (i === 2) { if (icy()) { steam(u, v); x.say("Steam!"); } water.drop(p.x, p.z, 60 * k, .5, 0, 1.25, 1); fluid.blast(u, v, .7, [.12, .04, .01], 1.25, 8, .04); play("fire", .15); }
    if (i === 3) { water.drop(p.x, p.z, 70 * k, 5.5, 0, 1.2, 1); fluid.blast(u, v, -.8, dye(.7), 0, 8, .06); play("grav", .3); }
    if (i === 4) { water.drop(p.x, p.z, 75 * k, 1.5, 0, 1.3, 1); coinBurst(p, 5, 200, 420); play("chime", .15); }
  }
  function onSky(u, v) {
    const i = S.cur; calm = 0; world(u, v, F, 120 * x.k);
    if (i === 1) { B.set(F.x, x.FY, clamp(F.z, -200, 60)); const g = B.clone(); skyStrike(g, 1.1, () => { if (icy()) smash(g); water.drop(g.x, g.z, 60 * x.k, 4, 0, 1.2); splash(g, 34, P().pal, 1.4); }); flashSky(u, v, .8); return; }
    if (i === 3) { gsap.fromTo(S.bh, { v: .7, r: .04 }, { v: 0, duration: .8, ease: "power2.in" }); S.bh.x = u; S.bh.y = v; gsap.delayedCall(.75, () => { world(u, v, A); burst(A, 120, { speed: 520, life: [.5, 1.4], pal: P().pal }); bend(u, v, .9, 1, .9); fluid.blast(u, v, 1.2, dye(.8), 0, 9, .05); play("nova", .3); }); play("grav"); return; }
    // a meteor of ice, fire or gold: through the place you touched and into the water
    const side = u < .5 ? 1 : -1, g = new Vector3(clamp(F.x * .5 + side * 95 * x.k, -150 * x.k, 150 * x.k), x.FY, 110 * x.k), up = (x.H * .5 + 170 * x.k - F.y) / Math.max(60 * x.k, F.y - g.y); A.copy(F).addScaledVector(B.copy(F).sub(g), Math.max(.35, up));
    fly(A, g, { d: .85, arc: 0, sc: 1.7, rk: 15, hit: () => { uvOf(g, uvF); if (i === 2 && icy()) { smash(g, false); steam(uvF.x, uvF.y, 1.2); x.say("Steam!"); } if (i === 0) iceT = now(); water.drop(g.x, g.z, 42 * x.k, 5.5, i === 0 ? 1.35 : 0, i ? 1.35 : 0, i ? .5 : 0); splash(g, 60, P().pal, 1.7); burst(g, 60, { speed: 420, life: [.4, 1.1], pal: P().pal, grav: 300 }); bend(uvF.x, uvF.y, .8, .9, .8); fluid.blast(uvF.x, uvF.y, 1, dye(.9), P().heat * 1.8, 9, .045); if (i === 0) real.shatter(g, 30, { speed: 460, size: [4, 14], up: 380, lite: x.lite }); if (i === 4) coinBurst(g, 14, 260, 520); play("boom", .2); play("splash"); buzz(18); } }); play("whoosh", .15);
  }

  /* ---- swipes: your finger pushes the air and cuts the water ---- */
  const lastP = new Vector3(); let lastA = 0;
  function trail(u, v, du, dv, dt) {
    if (still || dt <= 0) return; const vx = clamp(du * asp() / dt, -5, 5), vy = clamp(dv / dt, -5, 5), sp = Math.hypot(vx, vy); if (sp < .05) return; const m = Math.min(1, sp * .45), n = Math.min(4, 1 + Math.floor(Math.hypot(du * asp(), dv) / .03)); calm = 0;
    for (let i = 0; i < n; i++) { const q = (i + 1) / n; fluid.add(u - du * (1 - q), v - dv * (1 - q), vx * 1.15, vy * 1.15, dye(m * .55, i & 1), P().heat * m * .9, .026 + .018 * m); }
    const w = wet(u, v, A); if (w) { water.drop(w.x, w.z, 13 * x.k, .9 + 1.1 * m, S.cur === 0 ? .4 * m : 0, S.cur ? .85 * m : 0); if (R() < m * .6) splash(w, 3, P().pal, .55 * m + .2); }
    world(u, v, B, 30 * x.k); if (R() < m * .8) spawn(B.x, B.y, B.z, vx * 90 + (R() - .5) * 60, vy * 90 + (R() - .5) * 60, (R() - .5) * 60, .5 + R() * .7, (1.6 + R() * 2.6) * x.k, PAL[P().pal[R() * 3 | 0]], 1.8, S.cur === 2 ? -120 : 90, 1.6);
    if (S.cur === 1) { lastA += Math.hypot(du * asp(), dv); if (lastA > .07) { if (lastP.lengthSq()) real.arc(lastP, B, .2); lastP.copy(B); lastA = 0; } } else lastP.set(0, 0, 0);
  }

  /* ---- hold: it grows; let go: it goes off ---- */
  function holding(dt, t, c, u, v) {
    hold = c; if (c <= 0) return; world(u, v, F, 40 * x.k); const i = S.cur, { k } = x; calm = 0;
    if (i === 0) { if (R() < dt * 26 * c) fluid.add(u + (R() - .5) * .1, v + (R() - .5) * .06, (R() - .5) * .6, (R() - .5) * .6, [.1, .2, .3], 0, .035); const w = wet(u, v, A) || under(F, A); if (R() < dt * 16) water.drop(w.x + (R() - .5) * 60 * k * c, w.z + (R() - .5) * 60 * k * c, 16 * k, .2, .25 + .5 * c); }
    if (i === 1 && R() < dt * (2 + 9 * c)) { const a = R() * TAU, r = (70 + 110 * c) * k; A.set(F.x + Math.cos(a) * r, F.y + Math.sin(a) * r, F.z); real.arc(F, A, .16); if (R() < .28 * c) { A.set(F.x + (R() - .5) * 300 * k, x.H * .62, -200 * k); bolts.strike(A, F.clone(), { w: .55, width: 7 * k, d: .3 }); flashSky(u, .9, .5); play("zap", .12); } }
    if (i === 2) { for (let q = 0; q < 2; q++) { const a = R() * TAU, r = .012 + .03 * c * R(); fluid.add(u + Math.cos(a) * r / asp(), v + Math.sin(a) * r, Math.cos(a) * .25 * c, .25 + .4 * c, [.05, .016, .004], .28 + .75 * c, .022 + .035 * c); } if (R() < dt * 60 * c) { const a = R() * TAU; spawn(F.x + Math.cos(a) * 20 * k, F.y + Math.sin(a) * 20 * k, F.z, Math.cos(a) * 60, 80 + R() * 130, Math.sin(a) * 60, .8 + R(), (1.4 + R() * 2.4) * k, PAL[P().pal[R() * 3 | 0]], .8, -60, 1.7); } }
    if (i === 3) { S.bh.x = u; S.bh.y = v; S.bhW.copy(F); for (let q = 0; q < 2; q++) { const a = t * 3 + q * Math.PI, r = .07 + .07 * c; fluid.add(u + Math.cos(a) * r / asp(), v + Math.sin(a) * r, (-Math.sin(a) * 1.5 - Math.cos(a) * 1.1) * c, (Math.cos(a) * 1.5 - Math.sin(a) * 1.1) * c, dye(.16), 0, .05); } const w = under(F, A); if (R() < dt * 14) water.drop(w.x, w.z, (50 + 60 * c) * k, .55 * c, 0, .3 * c); }
    if (i === 4) { if (R() < dt * 26 * c) { const a = R() * TAU, r = (90 + R() * 130) * k; spawn(F.x + Math.cos(a) * r, F.y + Math.sin(a) * r, F.z, -Math.cos(a) * r / .5, -Math.sin(a) * r / .5, 0, .5, (2.4 + R() * 3) * k, PAL.gold, 0, 0, 1.8, 1); } if (R() < dt * 5 * c) { spawn(F.x + (R() - .5) * 24 * k, F.y - 26 * k * c, F.z, 0, -20, 0, .9, 5 * k, PAL.gold, 0, 520 * k, 1.5); const w = under(F, A); gsap.delayedCall(.6, () => water.drop(w.x, w.z, 16 * k, 1, 0, .8)); } }
  }
  function release(c, u, v) {
    hold = 0; world(u, v, F, 40 * x.k); const i = S.cur, { k } = x, near = nearPhone(F), w = (wet(u, v, A) || under(F, A)).clone(), at = F.clone(), big = .5 + .5 * c; calm = 0;
    if (!S.demo && c > .5) mark(i);
    const base = (col = null) => { S.glare = Math.max(S.glare, .5 + .5 * c); shockAt(.3, 2 + 2.2 * c, col); bend(u, v, .7 + .6 * c, 1.2, 1.3); blowText(u, v, big); flashAt(1.2 + 1.5 * c, FLASH[i]); x.rays(1 + c); kick(0, (.5 - v) * 260 * c); kick(1, (u - .5) * -420 * c); kick(4, 1.8 * c); buzz(Math.round(20 + 45 * c)); bear.hop(); };
    if (i === 0) { iceT = now(); if (S.burn > .2) { S.burn = 0; gsap.delayedCall(.25, () => steam(u, v, 1.4)); }
      base(); slowmo(.08, .2 + .22 * c, .5, .1); real.shatter(at, Math.round(34 + 80 * c), { w: 40 * k, h: 40 * k, speed: 430 + 420 * c, size: [4, 17], up: 170, lite: x.lite }); burst(at, Math.round(140 + 200 * c), { speed: 420 + 380 * c, life: [.6, 1.6], size: [2, 5.6], pal: P().pal, drag: 1.9, grav: 90 }); fluid.blast(u, v, 1.5 * big, [.3, .5, .66], 0, 10, .06); water.drop(w.x, w.z, 40 * k, 3.5, 1.1 + .9 * c); if (near) freezePhone(1.05); play("crack"); play("freeze"); play("boom"); }
    if (i === 1) {
      const n = 2 + Math.round(3 * c); base(new Color(.8, .85, 1).multiplyScalar(2)); for (let q = 0; q < n; q++) gsap.delayedCall(q * .11, () => { const g = q ? new Vector3(clamp(at.x + (R() - .5) * 420 * k, -230 * k, 230 * k), x.FY, (R() - .6) * 260 * k) : at; skyStrike(g, q ? .8 : 1.35, () => { const z = q ? g : w; if (icy()) smash(z, false); water.drop(z.x, z.z, (q ? 60 : 130) * k, 4.5, 0, 1.4); splash(z, 30, P().pal, 1.3); }); });
      fluid.blast(u, v, 1.4, [.3, .3, .8], 0, 9, .05); if (near) electrify(2.4); slowmo(.12, .12, .4, .12);
    }
    if (i === 2) { if (icy()) gsap.delayedCall(.3, () => { uvOf(w, uvF); steam(uvF.x, uvF.y, 1.3); }); base(new Color(1, .45, .1).multiplyScalar(2)); slowmo(.12, .16, .5, .12); fluid.blast(u, v, 2.2 * big, [.10, .03, .008], 1.15, 12, .06); gsap.delayedCall(.07, () => fluid.blast(u, v, 1.3, [.06, .02, .006], .7, 10, .1)); burst(at, Math.round(200 + 260 * c), { speed: 480 + 420 * c, life: [.7, 2.1], size: [2, 6], pal: P().pal, drag: 1.7, grav: -40, hdr: 1.8 }); water.drop(w.x, w.z, (90 + 90 * c) * k, 3, 0, 1.4, 1); if (near) ignite(5); play("boom"); play("fire"); }
    if (i === 3) {
      gsap.killTweensOf(S.bh); const n = S.bh.v; gsap.timeline().to(S.bh, { v: n * 1.2, duration: .12 }).to(S.bh, { v: 0, duration: .16, ease: "power3.in" }); play("grav");
      gsap.delayedCall(.27, () => { suckText(0); base(new Color(1, .6, 1).multiplyScalar(2)); gsap.delayedCall(.16, () => bend(u, v, .9, 1.5, 1.5)); slowmo(.06, .24 + .2 * c, .6, .1); burst(at, Math.round(260 + 340 * c), { speed: 620 + 520 * c, life: [.8, 2.2], size: [2, 6.6], pal: ["violet", "mag", "white", "cyan", "gold"], drag: 1.6, grav: 40, hdr: 1.8 }); real.shatter(at, Math.round(20 + 50 * c), { speed: 700, size: [3, 12], up: 100, lite: x.lite }); fluid.blast(u, v, 2.4 * big, [[.5, .12, .7], [.7, .2, .5], [.2, .3, .8]], 0, 12, .07); water.drop(w.x, w.z, 90 * k, -5, 0, 1.2, 1); waveAt(); flashSky(u, v, 1.4); play("nova"); play("boom"); });
    }
    if (i === 4) { base(new Color(1, .75, .3).multiplyScalar(2)); slowmo(.1, .2, .5, .12); coinBurst(at, Math.round(24 + 50 * c), 520 + 260 * c, 300); burst(at, Math.round(160 + 220 * c), { speed: 460 + 360 * c, life: [.7, 1.8], size: [2, 6], pal: P().pal, drag: 1.9, grav: 170 }); fluid.blast(u, v, 1.4 * big, [.5, .28, .05], 0, 11, .06); water.drop(w.x, w.z, (120 + 90 * c) * k, 3.5, 0, 1.4, 1); if (near) goldPhone(at, true); play("chime"); play("boom"); }
  }

  /* ---- the buttons ---- */
  function select(i, user = true) {
    S.cur = i; const p = P(); fluid.mood(...p.air); floorU.uPi.value = i; floorU.uPc.value.set(p.c[1].r, p.c[1].g, p.c[1].b); btns.forEach((b, j) => { b.setAttribute("aria-pressed", j === i); }); dock.style.setProperty("--pc", "#" + p.c[1].getHexString());
    if (user) { x.say(p.say); buzz(10); play("pick", .02); uvOf(A.set(0, root.position.y - x.py, 0), uvF); bend(uvF.x, uvF.y, .5, .9, .9); fluid.blast(uvF.x, uvF.y, 1.3, dye(.55), p.heat * 1.2, 10, .08); shockAt(.5, 2.6, p.c[1].clone().multiplyScalar(2)); x.rays(1); if (i === 1) flashSky(.3 + R() * .4, .85, .9); if (i === 4) goldPhone(A.set(0, root.position.y - x.py - x.PH / 2, 0), true); if (i === 2) ignite(1.6); if (i === 0) freezePhone(.5); if (i === 3) { S.bh.x = uvF.x; S.bh.y = .8; gsap.fromTo(S.bh, { v: 0, r: .035 }, { v: .8, duration: .5, yoyo: true, repeat: 1, ease: "power2.out" }); } calm = 0; }
  }
  function mark(i) { if (used.has(i)) return; used.add(i); btns[i].classList.add("done"); if (used.size === 5 && ultB) { ultB.hidden = false; gsap.fromTo(ultB, { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 1, ease: "elastic.out(1,.5)" }); x.say("All five! Press the star!"); play("chime"); buzz([20, 40, 20]); } else if (used.size < 5) x.say(`${used.size} of 5 powers used!`); }
  function ui() {
    dock = document.createElement("div"); dock.id = "pw"; dock.setAttribute("role", "toolbar"); dock.setAttribute("aria-label", "Pick a power");
    dock.innerHTML = POWERS.map((p, i) => `<button type="button" data-p="${i}" aria-label="${p.name}" aria-pressed="${!i}" style="--bc:#${p.c[1].getHexString()}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" aria-hidden="true">${p.svg}</svg></button>`).join("") + `<button type="button" id="ult" aria-label="Use all five powers at once" hidden><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 1.500l2.700 7.200 7.700.3-6 4.800 2.100 7.400L12 17l-6.500 4.200 2.100-7.400-6-4.800 7.700-.3z"/></svg></button>`;
    view.appendChild(dock); btns = [...dock.querySelectorAll("[data-p]")]; ultB = dock.querySelector("#ult"); btns.forEach((b, i) => b.addEventListener("click", () => { x.touched(); select(i); })); ultB.addEventListener("click", () => { x.touched(); ultimate(); });
    tip = document.createElement("div"); tip.id = "ultx"; tip.setAttribute("aria-live", "polite"); tip.innerHTML = '<b class="serif">Power needs <i>control.</i></b><span>That\'s why we teach first. Free.</span>'; view.appendChild(tip); if (!still) gsap.from(btns, { y: 70, opacity: 0, duration: .9, stagger: .07, delay: 3, ease: "back.out(1.8)" });
  }

  /* ---- all five at once ---- */
  function ultimate() {
    if (S.busy || still) return; S.busy = true; const u = () => { uvOf(A.set(0, root.position.y - x.py, 0), uvF); return uvF; }, { k } = x, ctr = new Vector3(0, root.position.y - x.py, 40 * k); u(); const cu = uvF.x, cv = uvF.y; x.say("Hold on tight!"); buzz([30, 60, 30, 60, 90]); play("rise"); S.cur = 3; floorU.uPi.value = 3;
    dock.classList.add("off"); S.bh.x = cu; S.bh.y = cv; S.bhW.copy(ctr);
    const T = gsap.timeline({ onComplete: () => { S.busy = false; dock.classList.remove("off"); select(0, false); used.clear(); btns.forEach(b => b.classList.remove("done")); ultB.hidden = true; } });
    T.to(expo, { v: .72, duration: 1.2 }, 0); [0, 1, 2, 4].forEach((p, i) => T.call(() => { const s = POWERS[p], a = i * 1.57 + .4; fluid.blast(cu + Math.cos(a) * .22 / asp(), cv + Math.sin(a) * .2, 1, s.dye.map(q => q * 1.1), s.heat * 1.8, 8, .05); if (p === 1) for (let q = 0; q < 3; q++) gsap.delayedCall(q * .12, () => skyStrike(new Vector3((R() - .5) * 320 * k, x.FY, -100 * R() * k), 1)); if (p === 0) freezePhone(1); if (p === 2) ignite(2); if (p === 4) coinBurst(ctr, 40, 420, 200); }, null, .1 + i * .32));
    T.fromTo(S.bh, { v: 0, r: .13 }, { v: 1, duration: 1.9, ease: "power2.in" }, 1.1).to(S, { ult: 1, duration: 1.7, ease: "power2.in" }, 1.2).call(() => play("grav"), null, 1.2).call(() => play("grav"), null, 2.1)
      .to(expo, { v: .3, duration: .5 }, 2.6).to(S.bh, { v: 0, duration: .22, ease: "power4.in" }, 3.05).to(expo, { v: .02, duration: .16 }, 3.1)
      .call(() => {                                             // silence... then this
        S.ult = 0; S.nova = 1; S.glare = 1.6; expo.v = 1.12; gsap.to(expo, { v: .92, duration: .5 }); gsap.to(expo, { v: 1, duration: 1.4, delay: 1 }); suckText(0); play("nova"); play("boom"); play("thunder"); buzz([60, 30, 120]); slowmo(.05, .5, 1, .16); flashSky(cu, .8, 1.8); flashAt(2.3); bend(cu, cv, 1.5, 1.5, 1.7); gsap.delayedCall(.2, () => bend(cu, cv, 1.1, 1.6, 1.7)); gsap.delayedCall(.45, () => bend(cu, cv, .8, 1.6, 1.7)); blowText(cu, cv, 1.3);
        shockAt(.2, 4.4); gsap.delayedCall(.12, () => shockAt(.2, 3.8, new Color(1, .75, .3).multiplyScalar(2.2))); gsap.delayedCall(.26, () => shockAt(.2, 3.2, new Color(1, .5, .9).multiplyScalar(2.2))); waveAt(); gsap.delayedCall(.35, waveAt); x.rays(2.2); kick(4, 3.2); kick(1, 1500);
        real.shatter(ctr, 130, { w: x.PW, h: x.PH, speed: 900, size: [5, 22], up: 220, lite: x.lite }); coinBurst(ctr, 90, 820, 420); burst(ctr, 620, { speed: 980, life: [.9, 2.6], size: [2.2, 7], pal: ["gold", "cyan", "violet", "white", "mag", "fire"], drag: 1.6, grav: 90, hdr: 1.6 });
        fluid.blast(cu, cv, 3, [[.08, .26, .42], [.26, .08, .42], [.4, .12, .03], [.42, .25, .03]], .34, 14, .06); water.drop(0, 0, 130 * k, 6, 0, 0, 1); S.cur = 0; floorU.uPi.value = 0; gsap.delayedCall(.5, () => { water.drop(0, 40 * k, 60 * k, 3, 2); goldPhone(ctr); }); [.1, .22, .4, .62, .9].forEach((d, i) => gsap.delayedCall(d, () => skyStrike(new Vector3((i - 2) * 120 * k, x.FY, -140 * k), 1.2))); x.poke("WOOOW!");
      }, null, 3.5).call(() => { tip.classList.add("on"); }, null, 4.6).call(() => { S.nova = 0; tip.classList.remove("on"); }, null, 9.4).to({}, { duration: .1 }, 9.8);
  }

  /* shake your phone and everything in here shakes too */
  let qT = -9;
  function quake() { const t = performance.now() / 1000; if (t - qT < 2.2 || S.busy) return; qT = t; const { k } = x, c = new Vector3(0, root.position.y - x.py, 0); x.say("EARTHQUAKE!"); bear.hop(); for (let i = 0; i < 9; i++) gsap.delayedCall(i * .06, () => { kick(0, (R() - .5) * 520); kick(1, (R() - .5) * 620); kick(2, (R() - .5) * 420); water.drop((R() - .5) * 460 * k, (R() - .5) * 500 * k, (18 + R() * 40) * k, 2.5 + R() * 3); }); uvOf(c, uvF); bend(uvF.x, uvF.y, 1, 1.2, 1.3); blowText(.5, .3, .8); burst(c, 160, { speed: 520, pal: P().pal }); real.shatter(c, 34, { w: x.PW, h: x.PH, speed: 480, up: 200, lite: x.lite }); coinBurst(c, 16, 420, 320); fluid.blast(uvF.x, uvF.y, 1.4, dye(1), P().heat * 1.6, 10, .08); play("boom"); play("crack"); buzz([40, 30, 40, 30, 60]); if (S.cur === 1) for (let i = 0; i < 3; i++) gsap.delayedCall(i * .15, () => skyStrike(new Vector3((R() - .5) * 360 * k, x.FY, -80 * k), 1)); }
  /* the bear throws what you have picked: a snowball, a spark, a fireball... */
  function bearThrow() { const s = x.bearUV(); world(s.x, s.y, A, 220 * x.k); B.set((R() - .5) * x.PW * .5, root.position.y - x.py + (R() - .3) * x.PH * .5, x.D); const to = B.clone(); play("whoosh", .1); fly(A, to, { d: .62, arc: 120, solid: S.cur === 0, sc: .9, hit: () => { x.throwHit(to); if (S.cur === 0) { burst(to, 70, { speed: 260, life: [.5, 1.2], size: [2, 6], pal: ["white", "cyan"], grav: 260 }); uvOf(to, uvF); fluid.blast(uvF.x, uvF.y, .9, [.42, .5, .56], 0, 9, .045); freezePhone(.8); } } }); }

  /* ---- every frame ---- */
  let demoT = 0, demoI = 0, ghost = null, rainT = 0, farT = 3, breath = 0; const col = new Color();
  function frame(dt, t, { p, age, vis }) {
    const pw = P(), { k } = x; S.mix += (pw.mix - S.mix) * (1 - Math.exp(-dt * 3)); S.cols.forEach((c, j) => c.lerp(pw.c[j], 1 - Math.exp(-dt * 4)));
    S.flash *= Math.exp(-dt * (7 + 6 * R())); bgU.uFl.value.z = S.flash; floorU.uFl.value = S.flash; S.glitch = Math.max(0, S.glitch - dt * .9); S.frost = Math.max(0, S.frost - dt * .3); S.glare = Math.max(hold * .75, S.glare - dt * .8);
    // the phone on fire: heat along its real edges, the air does the rest
    S.burn = Math.max(0, S.burn - dt); const bv = Math.min(1, S.burn * .9); S.hot += (bv - S.hot) * (1 - Math.exp(-dt * 5));
    if (S.burn > 0 && x.bodyOn) { for (let i = 0; i < 6; i++) { const e = R(); if (e < .42) A.set((R() - .5) * x.PW, x.PH / 2, 0); else if (e < .92) A.set((R() < .5 ? -1 : 1) * x.PW / 2, (R() - .5) * x.PH, 0); else A.set((R() - .5) * x.PW, -x.PH / 2, 0); x.phoneRoot.localToWorld(A); uvOf(A, uvF); fluid.add(uvF.x, uvF.y, (R() - .5) * .3, .2 + R() * .4, [.03, .009, .002], (.34 + .3 * R()) * bv, .017 + .012 * R()); if (R() < dt * 16) spawn(A.x, A.y, A.z, (R() - .5) * 60, 90 + R() * 160, (R() - .5) * 60, .9 + R(), (1.3 + R() * 2.2) * k, PAL[pw.pal[R() * 3 | 0]] || PAL.fire, .8, -50, 1.8); } }
    // the phone electrified
    S.zap = Math.max(0, S.zap - dt); if (S.zap > 0 && R() < dt * 22) { const e = () => { const o = new Vector3(); if (R() < .6) o.set((R() < .5 ? -1 : 1) * x.PW / 2, (R() - .5) * x.PH, x.D * .6); else o.set((R() - .5) * x.PW, (R() < .5 ? -1 : 1) * x.PH / 2, x.D * .6); return x.phoneRoot.localToWorld(o); }; real.arc(e(), e(), .15); S.glitch = Math.max(S.glitch, .6); }
    gl.visible = S.glitch > .01; gl.material.uniforms.uG.value = S.glitch; gl.material.uniforms.uT.value = t;
    // black hole: bend light, pull sparks, ice, candles, letters
    if (S.cur === 3 && hold > 0) { S.bh.v += (Math.min(1, hold * 1.15) - S.bh.v) * (1 - Math.exp(-dt * 9)); S.bh.r = .05 + .05 * hold; suckText(hold, S.bh.x, S.bh.y); } else if (S.busy && S.bh.v > .02) suckText(S.bh.v * 1.2, S.bh.x, S.bh.y); else if (sucked && !S.busy && S.bh.v < .02) suckText(0);
    fu.uBH.value.set(S.bh.x, S.bh.y, S.bh.r, S.bh.v); fu.uBC.value.set(pw.c[1].r, pw.c[1].g * .8 + .1, pw.c[1].b); const pull = S.bh.v > .12 && (hold > 0 || S.busy) ? { x: S.bhW.x, y: S.bhW.y, z: S.bhW.z, g: 5.5e5 * k * k * S.bh.v } : null; real.st.pull = pull; x.pull = pull;
    fu.uHz.value = fluid.active ? 1 : 0; if (fluid.active) fu.tF.value = fluid.dye; fu.uDim.value = 1;
    // liquid gold, circling ice, the plasma ball
    const gd = S.cur === 4 ? hold : 0; blob.visible = gd > .01; if (blob.visible) { blob.position.copy(F); blob.scale.setScalar((9 + 34 * gd) * k); bU.uT.value = t * 1.3; bU.uAmp.value = .13 + .12 * gd; }
    const ic = S.cur === 0 ? hold : 0; ringI.visible = ic > .01; if (ringI.visible) { iceO.forEach((s, i) => { const a = s.a + t * s.w * (1.2 + ic * 2.4), r = (30 + 62 * s.r * (1.35 - ic * .5)) * k, e = clamp(ic * 3 - i / NI * 2, 0, 1); O.position.set(F.x + Math.cos(a) * r, F.y + Math.sin(a) * r * .82 + s.h * 14 * k, F.z + Math.sin(a + s.q) * 34 * k); O.rotation.set(t * 3 + s.q, t * 2 * s.w, s.q); const z = (2.4 + 4.6 * s.s) * k * e; O.scale.set(z * .5 + .001, z * 1.5 + .001, z * .4 + .001); O.updateMatrix(); ringI.setMatrixAt(i, O.matrix); }); ringI.instanceMatrix.needsUpdate = true; }
    real.ball(S.cur === 3 || S.cur === 4 ? 0 : hold * (S.cur === 2 ? .55 : 1), F, t, pw.c[0], pw.c[1]);
    // things in the air
    flyers.forEach(f => { if (!f.on) return; f.t += dt; const q = Math.min(1, f.t / f.d), px = f.p.x, py = f.p.y; f.p.lerpVectors(f.a, f.b, q); f.p.y += Math.sin(q * Math.PI) * f.arc; f.m.visible = true; f.m.position.copy(f.p); f.m.scale.setScalar(f.sc * (1 + .15 * Math.sin(t * 40))); f.s.visible = f.solid; f.r.visible = f.rk > 0; if (f.rk) { f.r.position.copy(f.p); f.r.rotation.set(f.t * 5.2, f.t * 6.7, 1); } if (f.solid) { f.s.position.copy(f.p); f.s.rotation.set(t * 9, t * 7, 0); } uvOf(f.p, uvF); fluid.add(uvF.x, uvF.y, (f.p.x - px) / x.H / Math.max(dt, .008) * .35, (f.p.y - py) / x.H / Math.max(dt, .008) * .35, dye(f.rk ? .75 : .3), pw.heat * (f.rk ? 1.5 : .9), (f.rk ? .015 : .018) * f.sc);
      for (let i = 0; i < (f.rk ? 9 : 3); i++) spawn(f.p.x + (R() - .5) * 8, f.p.y + (R() - .5) * 8, f.p.z, (R() - .5) * 70, (R() - .5) * 70, (R() - .5) * 70, .4 + R() * .6, (1.8 + R() * 3.4) * k * f.sc, PAL[f.pal[R() * f.pal.length | 0]], 1.5, 60, 1.7); if (q >= 1) { f.on = f.m.visible = f.s.visible = f.r.visible = false; if (f.hit) f.hit(); } });
    // weather
    const wu = wx.material.uniforms, W2 = Math.max(260 * k, x.W * .85); if (wu.uM.value !== S.cur) { wu.uO.value -= dt * 2.5; if (wu.uO.value <= 0) { wu.uO.value = 0; wu.uM.value = S.cur; } } else wu.uO.value = Math.min(vis * (S.cur ? 1 : .8), wu.uO.value + dt * 1.2); wu.uT.value = t; wu.uD.value = x.dpr; wu.uSl.value = x.slant; wu.uBx.value.set(W2, x.H * .72, x.FY); wu.uA.value.copy(pw.c[0]); wu.uB.value.copy(pw.c[1]); wx.geometry.setDrawRange(0, x.lite ? 130 : 460);
    if (S.cur === 1) { rainT += dt * 26; while (rainT > 1) { rainT--; water.drop((R() - .5) * 520 * k, (R() - .45) * 760 * k, 6 * k, .8); } farT -= dt; if (farT < 0) { farT = 3.5 + R() * 6; const u = R(), h = x.H; flashSky(u, .8, .45 + R() * .5); A.set((u - .5) * x.W * 1.8, h * .75, -700 * k); B.set(A.x + (R() - .5) * 200, -10, -760 * k); bolts.strike(A.clone(), B.clone(), { w: .5, width: 9 * k, d: .5 }); gsap.delayedCall(.5 + R() * .6, () => play("far")); } }
    else { rainT += dt * .55; if (rainT > 1) { rainT = 0; water.drop((R() - .5) * 460 * k, (R() - .4) * 700 * k, 9 * k, 1.5); } }
    breath += dt; if (breath > 2.6) { breath = 0; water.drop(0, 0, 60 * k, .9); }                            // the floating phone presses on the water
    // nobody touching? show what it can do
    calm += dt; if (!still && x.idle && p < .03 && age > 6 && calm > 4.5 && !S.busy && !document.hidden && demoI < 6) demo();
  }
  function demo() {
    calm = -6; const i = [0, 1, 2, 3, 4][demoI++ % 5]; if (demoI > 1) select(i, true); const u = i % 2 ? .3 : .7, v = [.42, .5, .4, .6, .45][i]; if (!ghost) { ghost = document.createElement("div"); ghost.id = "ghost"; ghost.innerHTML = "<i></i>"; view.appendChild(ghost); }
    ghost.style.left = u * 100 + "%"; ghost.style.top = (1 - v) * 100 + "%"; gsap.timeline().fromTo(ghost, { opacity: 0, scale: 1.8 }, { opacity: 1, scale: 1, duration: .5, delay: demoI > 1 ? 1 : 0 }).call(() => { if (x.idle) x.demoHold(u, v, true); }).to({}, { duration: 1.5 }).call(() => { x.demoHold(u, v, false); }).to(ghost, { opacity: 0, scale: 2.2, duration: .4 });
  }
  return { S, ui, build, select, onPhone, onWater, onSky, trail, holding, release, ultimate, quake, bearThrow, frame, wet, world, uvOf, blowText, bend, fly, get cur() { return S.cur; }, get wx() { return wx; }, get mood() { return { cols: S.cols, mix: S.mix }; }, off() { if (ghost) gsap.to(ghost, { opacity: 0, duration: .2 }); } };
}
