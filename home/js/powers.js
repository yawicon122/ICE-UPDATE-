/* THE SUPERCHARGE. Every touch uses everything at once: ice on the left, fire on the right, lightning in between,
   gold on whatever it hits. Nothing to choose.
     tap the phone, the water or the sky   a lightning strike, and all of it bursts out where it lands
     swipe                                 a trail of cold mist and flames, with sparks jumping along it
     hold and let go                       it charges up under your finger, then it goes off
     fill the power bar                    the next big one is the supernova
   Numbers you may want to change: CFG below, or set window.ICE_POWER = { fire: .5 } in the page before this file loads. */
import {
  Vector2,
  Vector3,
  Color,
  Mesh,
  InstancedMesh,
  Points,
  Object3D,
  SphereGeometry,
  IcosahedronGeometry,
  PlaneGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  ShaderMaterial,
  MeshStandardMaterial,
  MeshBasicMaterial,
  AdditiveBlending,
  DynamicDrawUsage,
} from "./three.min.js";

const CFG = Object.assign(
  {
    ice: 1,
    fire: 1,
    lightning: 1,
    gold: 1, // how strong each part is: 0 = off, 1 = normal, 2 = double
    weather: 1, // snow on the left, embers on the right
    flash: 1, // how bright the flashes are
    fill: 1, // how fast the power bar fills
    finale: ["Power needs", "control.", "That's why we teach first. Free."],
  },
  window.ICE_POWER || {},
);

const TAU = Math.PI * 2,
  clamp = (v, a, b) => (v < a ? a : v > b ? b : v),
  R = Math.random,
  smooth = (x) => {
    x = clamp(x, 0, 1);
    return x * x * (3 - 2 * x);
  };
const COLD = new Color("#58b4ff"),
  HOT = new Color("#ff7a1c"),
  GOLD = new Color("#ffc65a"),
  ICEW = new Color("#a8ecff");
const MIX = ["cyan", "white", "fire", "gold", "plasma"]; // the sparks of a touch
const mist = (m) => [0.05 * m * CFG.ice, 0.22 * m * CFG.ice, 0.5 * m * CFG.ice],
  ember = (m) => [0.09 * m, 0.03 * m, 0.009 * m];

export function createPowers(x) {
  const {
    scene,
    camera,
    root,
    spawn,
    burst,
    PAL,
    real,
    fluid,
    water,
    bolts,
    play,
    buzz,
    kick,
    shockAt,
    waveAt,
    flashAt,
    sweepNow,
    slowmo,
    bear,
    floorU,
    fu,
    bgU,
    coinBurst,
    expo,
    gsap,
    view,
    still,
  } = x;
  const F = new Vector3(),
    A = new Vector3(),
    B = new Vector3(),
    V3 = new Vector3(),
    uvF = new Vector2(0.5, 0.5),
    O = new Object3D();
  /* power: the bar, 0..1 · act: how busy your fingers are, it fades when you stop · split: how much of the world is half ice, half fire
     hold, burn, zap, glitch, frost, flash, glare: what the phone and the light are doing right now */
  const S = {
    power: 0,
    act: 0,
    split: 0,
    hold: 0,
    hot: 0,
    burn: 0,
    zap: 0,
    glitch: 0,
    frost: 0,
    flash: 0,
    glare: 0,
    midas: { r: 0, k: 0, c: new Vector3() },
    ult: 0,
    core: 0,
    helix: 0,
    nova: 0,
    busy: false,
    demo: false,
  };
  const sw = fu.uSW.value;
  let swI = 0,
    bar = null,
    barV = -1,
    tip = null,
    calm = 0;
  const asp = () => x.W / x.H,
    act = (v) => {
      S.act = Math.min(1, S.act + v);
      calm = 0;
    };

  /* ---- where things are ---- */
  const uvOf = (p, o) => {
    V3.copy(p).project(camera);
    return o.set(V3.x * 0.5 + 0.5, V3.y * 0.5 + 0.5);
  };
  const ray = (u, v) =>
    V3.set(u * 2 - 1, v * 2 - 1, 0.5)
      .unproject(camera)
      .sub(camera.position)
      .normalize();
  const world = (u, v, out, z = 0) => {
    ray(u, v);
    return out.copy(camera.position).addScaledVector(V3, (z - camera.position.z) / V3.z);
  };
  const wet = (u, v, out) => {
    ray(u, v);
    if (V3.y > -0.02) return null;
    const d = (x.FY - camera.position.y) / V3.y;
    out.copy(camera.position).addScaledVector(V3, d);
    return out.z > -760 * x.k && out.z < 560 * x.k ? out : null;
  };
  const midY = () => root.position.y - x.py,
    nearPhone = (p) => Math.abs(p.x) < x.PW * 0.5 + 70 * x.k && Math.abs(p.y - midY()) < x.PH * 0.5 + 60 * x.k;
  const under = (p, out) => out.set(p.x, x.FY, clamp(p.z, -120 * x.k, 260 * x.k));

  /* ---- the power bar ---- */
  function gain(v) {
    if (S.busy || S.demo || still) return;
    const was = S.power;
    S.power = Math.min(1, was + v * CFG.fill);
    if (was < 1 && S.power >= 1) {
      x.say("SUPERCHARGED! Hold, then let go!");
      play("chime");
      play("rise2");
      buzz([20, 40, 20, 40, 60]);
      S.act = 1;
      bar.classList.add("full");
      bar.disabled = false;
    }
    drawBar();
  }
  function drawBar() {
    const v = Math.round(S.power * 100);
    if (!bar || v === barV) return;
    barV = v;
    bar.style.setProperty("--fill", v / 100);
    bar.style.setProperty("--p", v + "%");
    bar.querySelector("em").textContent = v + "%";
    bar.querySelector("b").textContent = v >= 100 ? "Supercharged" : "Power";
    bar.setAttribute("aria-label", v >= 100 ? "Supercharged. Press to let it go." : `Power ${v} percent`);
  }

  /* ---- building blocks ---- */
  function bend(u, v, amp = 1, dur = 1.1, to = 1.1) {
    const s = sw[swI++ % 3];
    s.set(u, v, 0, amp);
    gsap.killTweensOf(s);
    gsap.to(s, { z: to, duration: dur, ease: "power2.out" });
    gsap.to(s, { w: 0, duration: dur, ease: "power1.in" });
  } // a shock wave that bends the picture
  function flashSky(u, v, i) {
    i = Math.min(1.25, i * CFG.flash);
    if (i < S.flash * 0.8) return;
    bgU.uFl.value.set(u, v, i);
    S.flash = Math.max(S.flash, i);
  }
  function splash(p, n = 22, h = 1) {
    for (let i = 0; i < n; i++) {
      const a = R() * TAU,
        s = (50 + R() * 120) * x.k;
      spawn(
        p.x + Math.cos(a) * 8,
        x.FY + 3,
        p.z + Math.sin(a) * 8,
        Math.cos(a) * s,
        (190 + R() * 300) * h * x.k,
        Math.sin(a) * s,
        0.55 + R() * 0.5,
        (1.6 + R() * 2.4) * x.k,
        PAL[MIX[(R() * 4) | 0]],
        0.6,
        900 * x.k,
        1.5,
      );
    }
  }
  /* air pushed out in every direction: cold mist to the left, flames to the right */
  function fireIce(u, v, power, { n = 10, rad = 0.045, heat = 0.8, m = 1, turn = 0 } = {}) {
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n) * TAU + turn,
        c = Math.cos(a),
        s = Math.sin(a),
        hot = c > 0;
      fluid.add(
        u + (c * rad * 0.6) / asp(),
        v + s * rad * 0.6,
        c * power,
        s * power,
        hot ? ember(m) : mist(m),
        hot ? heat * CFG.fire : -2.4 * heat * CFG.ice,
        hot ? rad : rad * 1.35,
      );
    } // minus heat: the cold side puts the flames out
  }
  function steam(u, v, n = 1) {
    for (let q = 0; q < 3; q++)
      gsap.delayedCall(q * 0.1, () => fluid.add(u + (R() - 0.5) * 0.05, v + q * 0.02, 0, 0.5 * n, [0.11, 0.13, 0.15], 0, 0.045));
  } // where the ice meets the fire
  /* lightning from the clouds down to p */
  function strike(p, big = 1, hit = null) {
    const to = p.clone();
    A.set(to.x + (R() - 0.5) * 260 * x.k, x.H * 0.62 + 60, -260 * x.k + R() * 120);
    if (CFG.lightning <= 0) {
      if (hit) hit();
      return;
    }
    bolts.strike(A, to, {
      w: big * CFG.lightning,
      width: 9 * x.k,
      d: 0.45 + 0.25 * big,
      hit: () => {
        uvOf(to, uvF);
        const u = uvF.x,
          v = uvF.y;
        flashSky(u, 0.85, 0.8 * big);
        burst(to, Math.round(26 * big), { speed: 420, life: [0.35, 1], size: [1.8, 4.4], pal: ["plasma", "white", "cyan"], grav: 420 });
        bend(u, v, 0.5 * big, 0.8, 0.7);
        play("thunder", 0.14);
        buzz(16);
        if (hit) hit();
      },
    });
  }
  function goldPhone(p, spin = false) {
    if (CFG.gold <= 0) return;
    if (spin) x.spin();
    x.phoneLocal(p, S.midas.c);
    gsap.killTweensOf(S.midas);
    S.midas.k = 1;
    gsap.fromTo(S.midas, { r: 0 }, { r: 560 * x.k, duration: 1.5, ease: "power1.in" });
    gsap.to(S.midas, { k: 0, duration: 1.8, delay: 7, ease: "power1.inOut", onComplete: () => (S.midas.r = 0) });
  }
  /* half of the phone freezes, the other half burns, lightning runs along the middle, gold flows out from your finger */
  function chargePhone(p, s, spin = false) {
    S.frost = Math.max(S.frost, (0.55 + 0.5 * s) * CFG.ice);
    S.burn = Math.max(S.burn, (1.8 + 2.8 * s) * CFG.fire);
    S.zap = Math.max(S.zap, (0.8 + 1.4 * s) * CFG.lightning);
    S.glitch = Math.max(S.glitch, 0.35 + 0.5 * s);
    goldPhone(p, spin);
  }
  /* one side of the water freezes, the other side melts into gold */
  function chargeWater(p, s) {
    const { k } = x,
      l = under(p, B);
    water.drop(l.x, l.z, (26 + 40 * s) * k, 3 + 2.4 * s);
    if (CFG.ice > 0) water.drop(l.x - (40 + 46 * s) * k, l.z, (24 + 30 * s) * k, 0.8, 0.8 + 0.55 * s);
    if (CFG.gold + CFG.fire > 0) water.drop(l.x + (44 + 44 * s) * k, l.z, (48 + 56 * s) * k, 0.8, 0, 1.35);
  }
  /* everything at one point: shards, sparks, coins, mist and flames */
  function mix(p, s, u, v) {
    const { k } = x;
    real.shatter(p, Math.round((8 + 24 * s) * CFG.ice), {
      w: 16 * k,
      h: 16 * k,
      speed: 300 + 240 * s,
      size: [3, 8 + 7 * s],
      up: 120,
      out: 1,
      lite: x.lite,
    });
    burst(p, Math.round(28 + 70 * s), { speed: 320 + 200 * s, life: [0.4, 1.25], size: [1.8, 5], pal: MIX, grav: 110 });
    if (CFG.gold > 0) coinBurst(p, Math.round((2 + 9 * s) * CFG.gold), 320 + 180 * s, 180);
    fireIce(u, v, 0.8 + 0.7 * s, { n: 10, rad: 0.03 + 0.016 * s, heat: 0.75 + 0.35 * s, m: 0.8 });
  }
  /* the words are blown away from a blast, then they spring back */
  function blowText(u, v, f) {
    if (still) return;
    const X = u * innerWidth,
      Y = (1 - v) * innerHeight + x.vrTop;
    x.letters()
      .map((el) => [el, el.getBoundingClientRect()])
      .forEach(([el, r]) => {
        if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
        const dx = r.left + r.width / 2 - X,
          dy = r.top + r.height / 2 - Y,
          d = Math.hypot(dx, dy) + 40,
          q = (f * 9000) / (d + 60),
          ax = (dx / d) * q,
          ay = (dy / d) * q - 10 * f,
          rot = (R() - 0.5) * 90 * f * Math.min(1, 160 / d);
        if (el.animate)
          el.animate(
            [
              { translate: "0 0", rotate: "0deg" },
              { translate: `${ax}px ${ay}px`, rotate: `${rot}deg`, offset: 0.16, easing: "cubic-bezier(.3,0,.3,1)" },
              { translate: `${-ax * 0.16}px ${-ay * 0.16}px`, rotate: `${-rot * 0.2}deg`, offset: 0.62, easing: "ease-in-out" },
              { translate: "0 0", rotate: "0deg" },
            ],
            { duration: 1150 + R() * 350, easing: "cubic-bezier(.1,.8,.3,1)" },
          );
      });
  }

  /* ---- things with a body: a ball of liquid gold, ice that circles your finger, burning rocks ---- */
  let blob = null,
    bU = null,
    ringI = null,
    flyers = [],
    wx = null,
    gl = null;
  const NI = 30,
    iceO = Array.from({ length: NI }, (_, i) => ({
      a: (i / NI) * TAU,
      r: 0.7 + R() * 0.9,
      h: (R() - 0.5) * 0.9,
      s: 0.5 + R(),
      w: 1.6 + R() * 1.8,
      q: R() * 6,
    }));
  function build({ add, G, M, scrGeo, front, zS, glowTex }) {
    const { k } = x;
    bU = { uT: { value: 0 }, uAmp: { value: 0.2 } };
    const bm = M(
      new MeshStandardMaterial({ color: 0xffb733, metalness: 1, roughness: 0.1, envMapIntensity: 1.5, emissive: 0x4a2200, emissiveIntensity: 0.35 }),
    );
    bm.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, bU);
      s.vertexShader = s.vertexShader
        .replace(
          "#include <common>",
          "#include <common>\nuniform float uT;uniform float uAmp;float bw(vec3 p){return sin(p.x*2.6+uT*3.1)*sin(p.y*2.3-uT*2.4)*sin(p.z*2.9+uT*2.)+.45*sin(p.x*5.3-uT*4.)*sin(p.y*4.7+uT*3.3+p.z*3.);}\nvec3 bd(vec3 p){return p*(1.+uAmp*bw(p));}",
        )
        .replace(
          "#include <beginnormal_vertex>",
          "vec3 bt=normalize(cross(normal,vec3(.12,.99,.07)));vec3 bb=cross(normal,bt);vec3 b0=bd(position);vec3 objectNormal=normalize(cross(bd(normalize(position+bt*.02))-b0,bd(normalize(position+bb*.02))-b0));if(dot(objectNormal,normal)<0.)objectNormal=-objectNormal;",
        )
        .replace("#include <begin_vertex>", "vec3 transformed=bd(position);");
    };
    blob = add(scene, new Mesh(G(new SphereGeometry(1, 72, 48)), bm));
    blob.visible = false;
    ringI = add(scene, new InstancedMesh(G(new IcosahedronGeometry(1, 0)), real.iceMat(M), NI));
    ringI.instanceMatrix.setUsage(DynamicDrawUsage);
    ringI.frustumCulled = false;
    ringI.renderOrder = 46;
    ringI.visible = false;
    const rock = G(new IcosahedronGeometry(1, 1)),
      rp = rock.attributes.position;
    for (let i = 0; i < rp.count; i++) {
      const a = rp.getX(i),
        b = rp.getY(i),
        c = rp.getZ(i),
        q = 0.8 + 0.34 * Math.abs(Math.sin(a * 5.1 + b * 3.7) * Math.cos(c * 4.3 - a * 2.9));
      rp.setXYZ(i, a * q, b * q, c * q);
    }
    rock.computeVertexNormals();
    flyers = [0, 1, 2, 3].map(() => {
      const m = add(
        scene,
        new Mesh(
          G(new PlaneGeometry(70 * k, 70 * k)),
          M(
            new MeshBasicMaterial({
              map: glowTex,
              transparent: true,
              blending: AdditiveBlending,
              depthWrite: false,
              depthTest: false,
              opacity: 0.34,
            }),
          ),
        ),
      );
      m.visible = false;
      m.renderOrder = 44;
      m.material.color.setRGB(1.8, 1, 0.5);
      const r = add(
        scene,
        new Mesh(
          rock,
          M(new MeshStandardMaterial({ color: 0x2a0f06, emissive: 0xff4a10, emissiveIntensity: 1.5, roughness: 0.9, flatShading: true })),
        ),
      );
      r.visible = false;
      r.renderOrder = 45;
      return { m, r, on: false, t: 0, d: 1, a: new Vector3(), b: new Vector3(), arc: 0, hit: null, p: new Vector3(), sc: 1 };
    });
    // the weather: snow falls on the left, embers rise on the right, a little gold dust everywhere
    const n = 460,
      p = new Float32Array(n * 3),
      s = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) s[i] = R();
    const g = G(new BufferGeometry());
    g.setAttribute("position", new Float32BufferAttribute(p, 3));
    g.setAttribute("s", new Float32BufferAttribute(s, 4));
    wx = add(
      scene,
      new Points(
        g,
        M(
          new ShaderMaterial({
            transparent: true,
            depthWrite: false,
            blending: AdditiveBlending,
            uniforms: {
              uT: { value: 0 },
              uO: { value: 0 },
              uD: { value: 1 },
              uBx: { value: new Vector3() },
              uK: { value: k },
              uSl: { value: 0 },
              uSp: { value: 0 },
            },
            vertexShader: `attribute vec4 s;uniform float uT;uniform float uO;uniform float uD;uniform vec3 uBx;uniform float uK;uniform float uSl;uniform float uSp;varying float vA;varying vec3 vC;
      void main(){float H=uBx.y-uBx.z;vec3 p=vec3((s.x-.5)*2.*uBx.x,0.,mix(-420.,520.,s.z)*uK);float z,b=s.y*H;float hot=step(.5,s.x+(s.z-.5)*.4);
        if(s.w>.9){p.y=mod(b-uT*(16.+30.*s.x)*uK,H);p.x+=sin(uT*.6+s.y*30.)*16.*uK;z=2.2+3.*s.z;vC=vec3(1.,.8,.4);vA=.2+1.1*pow(.5+.5*sin(uT*(2.+3.*s.x)+s.y*60.),8.);}
        else if(hot<.5){p.y=mod(b-uT*(26.+46.*s.w)*uK,H);p.x+=sin(uT*(.5+s.x)+s.y*30.)*22.*uK;z=2.2+5.*s.w*s.w*s.w;vA=.5+.4*s.w;vC=vec3(.8,.93,1.);}
        else{p.y=mod(b+uT*(46.+120.*s.w)*uK,H);p.x+=sin(uT*(1.3+s.x*2.)+s.y*40.)*(14.+20.*p.y/H)*uK;z=1.8+3.4*s.w*s.w;vC=mix(vec3(1.,.3,.05),vec3(1.,.7,.25),s.z);vA=uSp*(1.-p.y/H)*(.6+.4*sin(uT*(5.+9.*s.x)+s.w*50.));}
        p.x+=(p.y-H*.45)*uSl;p.y+=uBx.z;vA*=uO*smoothstep(0.,.06,(p.y-uBx.z)/H)*smoothstep(1.,.9,(p.y-uBx.z)/H);vec4 m=viewMatrix*modelMatrix*vec4(p,1.);gl_PointSize=min(z*uK*uD*(1000./-m.z),90.);gl_Position=projectionMatrix*m;}`,
            fragmentShader:
              "varying float vA;varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;float g=max(0.,1.-r);g=g*g*1.3+smoothstep(.5,0.,r)*.7;gl_FragColor=vec4(vC*g*vA*1.35,1.);}",
          }),
        ),
      ),
    );
    wx.frustumCulled = false;
    wx.renderOrder = 41;
    // the screen glitches when lightning gets into the phone
    gl = new Mesh(
      scrGeo,
      M(
        new ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: AdditiveBlending,
          uniforms: { uT: { value: 0 }, uG: { value: 0 } },
          vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
          fragmentShader:
            "uniform float uT;uniform float uG;varying vec2 vUv;float h(float n){return fract(sin(n*127.1)*43758.5453);}void main(){float t=floor(uT*22.),b=floor(vUv.y*34.+h(t)*20.),s=step(1.-uG*.42,h(b+t*3.7));float x=vUv.x+h(b*7.+t)*.6;vec3 c=vec3(step(.5,fract(x*3.1)),step(.55,fract(x*4.3+.3)),step(.45,fract(x*3.7+.6)))*s*(.25+.75*h(b+t));c+=vec3(.55,.75,1.)*(.5+.5*sin(vUv.y*520.))*.10*uG+vec3(.8,.9,1.)*step(.985,h(floor(vUv.x*90.)+floor(vUv.y*180.)*113.+t))*uG;gl_FragColor=vec4(c*uG*.8,1.);}",
        }),
      ),
    );
    gl.position.z = zS + 1.95 * k;
    gl.renderOrder = 16;
    gl.visible = false;
    front.add(gl);
  }
  /* a burning rock with a tail of ice, from a to b */
  function fly(a, b, { d = 0.6, arc = 90, sc = 1, size = 12, hit = null } = {}) {
    const f = flyers.find((q) => !q.on);
    if (!f) return;
    f.on = true;
    f.t = 0;
    f.d = d;
    f.a.copy(a);
    f.b.copy(b);
    f.arc = arc * x.k;
    f.sc = sc;
    f.hit = hit;
    f.r.scale.setScalar(size * x.k);
    f.p.copy(a);
  }

  /* ---- taps ---- */
  const force = () => 0.42 + 0.5 * S.power; // the fuller the bar, the bigger every touch
  function onPhone(p, lx, ly, s = force()) {
    // p in the world, lx/ly -1..1 on the glass
    const q = p.clone();
    uvOf(q, uvF);
    const u = uvF.x,
      v = uvF.y;
    act(0.6);
    gain(0.07);
    buzz(10);
    kick(1, lx * 260);
    kick(0, ly * 170);
    kick(4, -0.9);
    play("zap", 0.06);
    burst(q, 16, { speed: 220, life: [0.2, 0.5], size: [1.6, 3.6], pal: ["white", "cyan", "gold"] });
    strike(q, 0.7 + 0.4 * s, () => {
      real.crack(lx * 0.5 + 0.5, ly * 0.5 + 0.5);
      mix(q, s, u, v);
      chargePhone(q, s);
      shockAt(0.35, 1.9 + s, GOLD.clone().multiplyScalar(2));
      kick(3, (R() - 0.5) * 320);
      sweepNow();
      steam(u, v, 0.8);
      play("crack");
      play("fire", 0.4);
      play("freeze", 0.4);
    });
  }
  function onWater(p, u, v, s = force()) {
    const q = p.clone();
    act(0.6);
    gain(0.06);
    water.drop(q.x, q.z, 20 * x.k, 2.4);
    buzz(10);
    strike(q, 0.8 + 0.35 * s, () => {
      chargeWater(q, s);
      splash(q, Math.round(26 + 24 * s), 1.2 + 0.4 * s);
      mix(q, 0.55 * s, u, v);
      steam(u, v, 1);
      play("splash");
      play("freeze", 0.4);
    });
  }
  function onSky(u, v, s = force()) {
    // a burning, freezing rock falls through the place you touched and into the water
    act(0.6);
    gain(0.06);
    world(u, v, F, 120 * x.k);
    const { k } = x,
      side = u < 0.5 ? 1 : -1,
      g = new Vector3(clamp(F.x * 0.5 + side * 95 * k, -150 * k, 150 * k), x.FY, 110 * k),
      up = (x.H * 0.5 + 170 * k - F.y) / Math.max(60 * k, F.y - g.y);
    A.copy(F).addScaledVector(B.copy(F).sub(g), Math.max(0.35, up));
    flashSky(u, v, 0.5);
    fly(A, g, {
      d: 0.8,
      arc: 0,
      sc: 1.6,
      size: 15,
      hit: () => {
        uvOf(g, uvF);
        const a = uvF.x,
          b = uvF.y;
        chargeWater(g, s);
        splash(g, 60, 1.7);
        mix(g, 0.6 + 0.4 * s, a, b);
        bend(a, b, 0.8, 0.9, 0.8);
        strike(g, 0.8 + 0.4 * s);
        steam(a, b, 1.2);
        play("boom", 0.2);
        play("splash");
        buzz(18);
      },
    });
    play("whoosh", 0.15);
  }

  /* a strike on anything else you touch: a candle, a message, a part of the phone */
  function onThing(p, s = 0.5) {
    const q = p.clone();
    act(0.5);
    gain(0.05);
    strike(q, 0.55 + 0.4 * s, () => {
      uvOf(q, uvF);
      mix(q, 0.4 * s, uvF.x, uvF.y);
    });
  }

  /* ---- swipes: flames on one side of your finger, cold mist on the other, lightning along it ---- */
  const lastP = new Vector3();
  let lastA = 0;
  function trail(u, v, du, dv, dt) {
    if (still || dt <= 0) return;
    const a = asp(),
      vx = clamp((du * a) / dt, -5, 5),
      vy = clamp(dv / dt, -5, 5),
      sp = Math.hypot(vx, vy);
    if (sp < 0.05) return;
    const { k } = x,
      m = Math.min(1, sp * 0.45),
      n = Math.min(3, 1 + Math.floor(Math.hypot(du * a, dv) / 0.035)),
      nx = -vy / sp,
      ny = vx / sp,
      o = 0.012 + 0.014 * m,
      hs = nx + ny > 0 ? 1 : -1;
    act(0.5 * m * dt * 6);
    gain(m * dt * 0.2);
    for (let i = 0; i < n; i++) {
      const q = (i + 1) / n,
        cx = u - du * (1 - q),
        cy = v - dv * (1 - q);
      [hs, -hs].forEach((s, h) =>
        fluid.add(
          cx + (nx * s * o) / a,
          cy + ny * s * o,
          vx * 1.1 + nx * s * 0.3,
          vy * 1.1 + ny * s * 0.3,
          h ? mist(m * 0.62) : ember(m * 0.6),
          h ? -0.4 * m * CFG.ice : 0.66 * m * CFG.fire,
          0.022 + 0.016 * m,
        ),
      );
    }
    const w = wet(u, v, A);
    if (w) {
      water.drop(w.x, w.z, 13 * k, 0.9 + 1.1 * m);
      water.drop(w.x - 17 * k, w.z, 12 * k, 0.2, 0.42 * m * CFG.ice);
      water.drop(w.x + 18 * k, w.z, 15 * k, 0.2, 0, 0.95 * m);
      if (R() < m * 0.6) splash(w, 3, 0.55 * m + 0.2);
    }
    world(u, v, B, 30 * k);
    if (R() < m * 0.9)
      spawn(
        B.x,
        B.y,
        B.z,
        vx * 90 + (R() - 0.5) * 60,
        vy * 90 + (R() - 0.5) * 60,
        (R() - 0.5) * 60,
        0.5 + R() * 0.7,
        (1.6 + R() * 2.6) * k,
        PAL[MIX[(R() * 5) | 0]],
        1.8,
        60,
        1.6,
      );
    // the lightning that follows your finger: it jumps from point to point, forks off to the sides and now and then finds the phone or the water
    lastA += Math.hypot(du * a, dv);
    if (lastA > 0.05) {
      if (lastP.lengthSq() && CFG.lightning > 0) {
        real.arc(lastP, B, 0.3);
        const g = R() * TAU,
          l = (50 + 90 * m) * k;
        if (R() < 0.55 * CFG.lightning) {
          A.set(B.x + Math.cos(g) * l, B.y + Math.sin(g) * l, B.z);
          real.arc(B, A, 0.18);
        }
        if (R() < 0.22 * m * CFG.lightning) {
          if (nearPhone(B)) S.zap = Math.max(S.zap, 0.5);
          else {
            under(B, A);
            A.x += (R() - 0.5) * 120 * k;
            real.arc(B, A, 0.22);
            water.drop(A.x, A.z, 22 * k, 2, 0, 0.8);
          }
        }
        flashSky(u, v, 0.16 + 0.2 * m);
        play("zap", 0.16);
        if (R() < 0.4) buzz(6);
      }
      lastP.copy(B);
      lastA = 0;
    }
  }

  /* ---- hold: it charges ---- */
  function holding(dt, t, c, u, v) {
    if (c <= 0 && S.hold > 0) lastP.set(0, 0, 0);
    S.hold = c;
    if (c <= 0) return;
    const { k } = x;
    world(u, v, F, 40 * k);
    act(0.4 * dt + (c > 0.05 ? 0.02 : 0));
    S.act = Math.max(S.act, Math.min(1, c * 1.3));
    gain(dt * (0.07 + 0.17 * c));
    for (let q = 0; q < 2; q++) {
      const a = t * (3.2 + 2.8 * c) + q * Math.PI,
        ca = Math.cos(a),
        sa = Math.sin(a),
        r = 0.03 + 0.085 * c,
        f = 0.35 + 1.1 * c;
      fluid.add(
        u + (ca * r) / asp(),
        v + sa * r,
        (-sa * 1.4 - ca * 0.45) * f,
        (ca * 1.4 - sa * 0.45) * f,
        q ? ember(0.3) : mist(0.16 + 0.16 * c),
        q ? (0.2 + 0.5 * c) * CFG.fire : (-0.12 - 0.3 * c) * CFG.ice,
        0.02 + 0.032 * c,
      );
    } // two arms turn around your finger, one cold and one burning
    if (R() < dt * (3 + 13 * c) * CFG.lightning) {
      const a = R() * TAU,
        r = (60 + 130 * c) * k;
      A.set(F.x + Math.cos(a) * r, F.y + Math.sin(a) * r, F.z);
      real.arc(F, A, 0.16);
    }
    if (R() < dt * (0.15 + 2.8 * c * c) * CFG.lightning) {
      A.set(F.x + (R() - 0.5) * 340 * k, x.H * 0.62, -200 * k);
      bolts.strike(A, F.clone(), { w: 0.5 + 0.35 * c, width: 7 * k, d: 0.3 });
      flashSky(u, 0.9, 0.4 + 0.3 * c);
      play("zap", 0.12);
      kick(1, (R() - 0.5) * 140 * c);
    }
    if (R() < dt * 46 * c) {
      const a = R() * TAU,
        r = (90 + R() * 140) * k;
      spawn(
        F.x + Math.cos(a) * r,
        F.y + Math.sin(a) * r,
        F.z,
        (-Math.cos(a) * r) / 0.5 - Math.sin(a) * 60,
        (-Math.sin(a) * r) / 0.5 + Math.cos(a) * 60,
        0,
        0.5,
        (2.2 + R() * 3) * k,
        PAL[MIX[(R() * 5) | 0]],
        0,
        0,
        1.7,
        1,
      );
    }
    if (R() < dt * 13) {
      const w = wet(u, v, A) || under(F, A),
        s = 20 + 90 * c * R();
      if (R() < 0.5) water.drop(w.x - s * k, w.z + (R() - 0.5) * 90 * k * c, 15 * k, 0.3, (0.25 + 0.55 * c) * CFG.ice);
      else water.drop(w.x + s * k, w.z + (R() - 0.5) * 90 * k * c, 26 * k, 0.4, 0, 0.5 + 0.7 * c);
    }
    if (nearPhone(F)) {
      S.frost = Math.max(S.frost, 0.95 * smooth(c * 1.1) * CFG.ice);
      S.burn = Math.max(S.burn, (0.2 + 1.3 * c) * CFG.fire);
      if (c > 0.35 && R() < dt * 4) S.zap = Math.max(S.zap, 0.35);
    }
  }

  /* ---- let go: it goes off ---- */
  function release(c, u, v) {
    S.hold = 0;
    if (S.power >= 1 && !S.demo && c > 0.22) {
      ultimate();
      return;
    }
    world(u, v, F, 40 * x.k);
    const { k } = x,
      near = nearPhone(F),
      at = F.clone(),
      w = (wet(u, v, A) || under(F, A)).clone(),
      big = 0.5 + 0.5 * c;
    act(1);
    S.glare = Math.max(S.glare, 0.5 + 0.5 * c);
    shockAt(0.3, 2 + 2.2 * c, ICEW.clone().multiplyScalar(2));
    gsap.delayedCall(0.13, () => shockAt(0.25, 1.7 + 2 * c, GOLD.clone().multiplyScalar(2.1)));
    bend(u, v, 0.7 + 0.6 * c, 1.2, 1.3);
    blowText(u, v, big);
    flashAt(0.8 + 0.9 * c, new Color(0.55, 0.47, 0.43).multiplyScalar(CFG.flash));
    x.rays(0.5 + 0.6 * c);
    kick(0, (0.5 - v) * 260 * c);
    kick(1, (u - 0.5) * -420 * c);
    kick(4, 1.8 * c);
    buzz(Math.round(20 + 45 * c));
    bear.hop();
    if (c > 0.6) x.say(["BOOM!", "Again!", "So much power!"][(R() * 3) | 0]);
    slowmo(0.08, 0.14 + 0.24 * c, 0.5, 0.1);
    real.shatter(at, Math.round((26 + 76 * c) * CFG.ice), { w: 40 * k, h: 40 * k, speed: 430 + 420 * c, size: [4, 17], up: 170, lite: x.lite });
    burst(at, Math.round(170 + 300 * c), { speed: 440 + 460 * c, life: [0.6, 1.9], size: [2, 6], pal: MIX, drag: 1.8, grav: 90, hdr: 1.6 });
    if (CFG.gold > 0) coinBurst(at, Math.round((12 + 34 * c) * CFG.gold), 480 + 260 * c, 280);
    fireIce(u, v, 2.3 * big, { n: 14, rad: 0.05, heat: 0.78, m: 0.5 });
    gsap.delayedCall(0.08, () => fireIce(u, v, 1.3, { n: 12, rad: 0.09, heat: 0.55, m: 0.32, turn: 0.26 }));
    chargeWater(w, 0.35 + 0.65 * c);
    if (near) chargePhone(at, 0.4 + 0.6 * c, c > 0.5);
    steam(u, v, 1.4);
    play("boom");
    play("crack");
    play("freeze");
    play("fire");
    gsap.delayedCall(0.12, () => play("chime"));
    const n = 1 + Math.round(3 * c);
    for (let q = 0; q < n; q++)
      gsap.delayedCall(q * 0.12, () => {
        const g = q ? new Vector3((q % 2 ? 1 : -1) * (60 + R() * 150) * k, x.FY, (R() - 0.6) * 240 * k) : at;
        strike(g, q ? 0.85 : 0.9 + 0.5 * c, () => {
          if (q) {
            chargeWater(g, 0.3 + 0.3 * c);
            splash(g, 26, 1.3);
          }
        });
      });
  }

  /* ---- the bar and the words of the finale ---- */
  function ui() {
    bar = document.createElement("button");
    bar.id = "pwr";
    bar.type = "button";
    bar.disabled = true;
    bar.innerHTML = '<span class="l"><b>Power</b><em>0%</em></span><span class="t"><i></i><u></u></span>';
    view.appendChild(bar);
    bar.addEventListener("click", () => {
      if (S.power >= 1) {
        x.touched();
        ultimate();
      }
    });
    drawBar();
    tip = document.createElement("div");
    tip.id = "ultx";
    tip.setAttribute("aria-live", "polite");
    tip.innerHTML = '<b class="serif"><span></span> <i></i></b><p></p>';
    tip.querySelector("b span").textContent = CFG.finale[0];
    tip.querySelector("i").textContent = CFG.finale[1];
    tip.querySelector("p").textContent = CFG.finale[2];
    view.appendChild(tip);
    if (!still) gsap.from(bar, { y: 60, opacity: 0, duration: 1, delay: 3, ease: "back.out(1.6)", clearProps: "transform,opacity" });
  }

  /* ---- the bar is full: the supernova ---- */
  function ultimate() {
    if (S.busy || still) return;
    S.busy = true;
    S.hold = 0;
    const { k } = x,
      ctr = new Vector3(0, midY(), 40 * k);
    uvOf(ctr, uvF);
    const cu = uvF.x,
      cv = uvF.y;
    act(1);
    x.say("Hold on tight!");
    buzz([30, 60, 30, 60, 90]);
    play("rise");
    bar.classList.add("off");
    const T = gsap.timeline({
      onComplete: () => {
        S.busy = false;
        S.power = 0;
        barV = -1;
        bar.classList.remove("off", "full");
        bar.disabled = true;
        drawBar();
      },
    });
    T.to(expo, { v: 0.68, duration: 1.3 }, 0)
      .to(S, { helix: 1, duration: 0.5 }, 0)
      .call(() => chargePhone(ctr, 1), null, 0.15);
    [0.12, 0.55, 0.92, 1.24, 1.5, 1.72, 1.9, 2.05, 2.17, 2.28].forEach((d, i) =>
      T.call(
        () => {
          const l = i % 2 ? 1 : -1;
          strike(new Vector3(l * R() * x.PW * 0.4, midY() + (R() - 0.3) * x.PH * 0.5, 10 * k), 0.7 + 0.05 * i, () => {
            kick(1, l * 260);
            kick(0, (R() - 0.5) * 200);
            if (i % 3 === 0) {
              splash(under(ctr, B), 16, 1.2);
              water.drop(0, 0, 60 * k, 3);
            }
          });
        },
        null,
        d,
      ),
    ); // the lightning finds the phone, faster and faster
    T.to(S, { core: 1, duration: 1.75, ease: "power2.in" }, 0.75)
      .to(S, { ult: 1, duration: 1.2, ease: "power2.in" }, 1.45)
      .call(() => play("charge"), null, 1.2)
      .call(() => play("charge"), null, 1.9)
      .to(expo, { v: 0.3, duration: 0.4 }, 2.35)
      .to(S, { core: 0, helix: 0, duration: 0.16, ease: "power4.in" }, 2.72)
      .to(expo, { v: 0.02, duration: 0.14 }, 2.76)
      .call(
        () => {
          // silence... then this
          S.ult = 0;
          S.nova = 1;
          S.glare = 1.6;
          expo.v = 1.12;
          gsap.to(expo, { v: 0.92, duration: 0.5 });
          gsap.to(expo, { v: 1, duration: 1.4, delay: 1 });
          play("nova");
          play("boom");
          play("thunder");
          buzz([60, 30, 120]);
          slowmo(0.05, 0.5, 1, 0.16);
          flashSky(cu, 0.8, 1.7);
          flashAt(2.3);
          bend(cu, cv, 1.5, 1.5, 1.7);
          gsap.delayedCall(0.2, () => bend(cu, cv, 1.1, 1.6, 1.7));
          gsap.delayedCall(0.45, () => bend(cu, cv, 0.8, 1.6, 1.7));
          blowText(cu, cv, 1.3);
          shockAt(0.2, 4.4, ICEW.clone().multiplyScalar(2));
          gsap.delayedCall(0.12, () => shockAt(0.2, 3.8, GOLD.clone().multiplyScalar(2.2)));
          gsap.delayedCall(0.26, () => shockAt(0.2, 3.2, HOT.clone().multiplyScalar(2.2)));
          waveAt();
          gsap.delayedCall(0.35, waveAt);
          x.rays(1.4);
          kick(4, 3.2);
          kick(1, 1500);
          real.shatter(ctr, 130, { w: x.PW, h: x.PH, speed: 900, size: [5, 22], up: 220, lite: x.lite });
          coinBurst(ctr, 90, 820, 420);
          burst(ctr, 620, {
            speed: 980,
            life: [0.9, 2.6],
            size: [2.2, 7],
            pal: ["gold", "cyan", "white", "fire", "plasma"],
            drag: 1.6,
            grav: 90,
            hdr: 1.6,
          });
          fireIce(cu, cv, 3, { n: 14, rad: 0.06, heat: 1, m: 0.75 });
          gsap.delayedCall(0.1, () => fireIce(cu, cv, 1.8, { n: 14, rad: 0.11, heat: 0.6, m: 0.45, turn: 0.2 }));
          chargeWater(ctr, 1.2);
          gsap.delayedCall(0.35, () => {
            water.drop(-90 * k, 40 * k, 60 * k, 2, 1.9);
            chargePhone(ctr, 1);
          });
          [0.1, 0.22, 0.4, 0.62, 0.9].forEach((d, i) =>
            gsap.delayedCall(d, () => {
              const g = new Vector3((i - 2) * 120 * k, x.FY, -140 * k);
              strike(g, 1.15, () => chargeWater(g, 0.4));
            }),
          );
          x.poke("WOOOW!");
        },
        null,
        3.02,
      )
      .call(
        () => {
          tip.classList.add("on");
        },
        null,
        4.1,
      )
      .call(
        () => {
          S.nova = 0;
          tip.classList.remove("on");
        },
        null,
        8.9,
      )
      .to({}, { duration: 0.1 }, 9.3);
  }

  /* shake your phone and everything in here shakes too */
  let qT = -9;
  function quake() {
    const t = performance.now() / 1000;
    if (t - qT < 2.2 || S.busy) return;
    qT = t;
    const { k } = x,
      c = new Vector3(0, midY(), 0);
    act(1);
    gain(0.25);
    x.say("EARTHQUAKE!");
    bear.hop();
    for (let i = 0; i < 9; i++)
      gsap.delayedCall(i * 0.06, () => {
        kick(0, (R() - 0.5) * 520);
        kick(1, (R() - 0.5) * 620);
        kick(2, (R() - 0.5) * 420);
        water.drop((R() - 0.5) * 460 * k, (R() - 0.5) * 500 * k, (18 + R() * 40) * k, 2.5 + R() * 3);
      });
    uvOf(c, uvF);
    const u = uvF.x,
      v = uvF.y;
    bend(u, v, 1, 1.2, 1.3);
    blowText(0.5, 0.3, 0.8);
    mix(c, 1, u, v);
    chargePhone(c, 0.8);
    play("boom");
    play("crack");
    buzz([40, 30, 40, 30, 60]);
    for (let i = 0; i < 3; i++)
      gsap.delayedCall(i * 0.15, () => {
        const g = new Vector3((R() - 0.5) * 360 * k, x.FY, -80 * k);
        strike(g, 1, () => {
          chargeWater(g, 0.4);
          splash(g, 26, 1.3);
        });
      });
  }
  /* the bear throws one at the phone */
  function bearThrow() {
    const s = x.bearUV();
    world(s.x, s.y, A, 220 * x.k);
    B.set((R() - 0.5) * x.PW * 0.5, midY() + (R() - 0.3) * x.PH * 0.5, x.D);
    const to = B.clone();
    act(0.4);
    play("whoosh", 0.1);
    fly(A, to, { d: 0.6, arc: 120, sc: 0.9, size: 9, hit: () => x.throwHit(to) });
  }

  /* ---- every frame ---- */
  let demoI = 0,
    ghost = null,
    rainT = 0,
    farT = 3,
    breath = 0;
  function frame(dt, t, { p, age, vis }) {
    const { k } = x;
    S.act = Math.max(0, S.act - dt * 0.15);
    const want = S.busy || S.nova ? 1 : smooth(S.act * 1.15) * (0.6 + 0.4 * S.power);
    S.split += (want - S.split) * (1 - Math.exp(-dt * (want > S.split ? 5 : 1.6)));
    S.flash *= Math.exp(-dt * (7 + 6 * R()));
    bgU.uFl.value.z = S.flash;
    floorU.uFl.value = S.flash;
    S.glitch = Math.max(0, S.glitch - dt * 0.9);
    S.frost = Math.max(0, S.frost - dt * 0.2);
    S.glare = Math.max(S.hold * 0.75, S.core * 0.8, S.glare - dt * 0.8);
    // the burning half: heat along the right side of the phone, the air does the rest
    S.burn = Math.max(0, S.burn - dt);
    const bv = Math.min(1, S.burn * 0.9);
    S.hot += (bv - S.hot) * (1 - Math.exp(-dt * 5));
    if (S.burn > 0 && x.bodyOn)
      for (let i = 0; i < 7; i++) {
        const e = R();
        if (e < 0.4) A.set((R() - 0.5) * x.PW, x.PH / 2, 0);
        else if (e < 0.92) A.set(((R() < 0.5 ? -1 : 1) * x.PW) / 2, (R() - 0.5) * x.PH, 0);
        else A.set((R() - 0.5) * x.PW, -x.PH / 2, 0);
        x.phoneRoot.localToWorld(A);
        if (A.x < -8 * k) continue;
        uvOf(A, uvF);
        fluid.add(uvF.x, uvF.y, 0.05 + (R() - 0.4) * 0.3, 0.2 + R() * 0.4, ember(0.35), (0.4 + 0.32 * R()) * bv, 0.018 + 0.013 * R());
        if (R() < dt * 18)
          spawn(
            A.x,
            A.y,
            A.z,
            (R() - 0.5) * 60,
            90 + R() * 160,
            (R() - 0.5) * 60,
            0.9 + R(),
            (1.3 + R() * 2.2) * k,
            PAL[["fire", "gold", "ember"][(R() * 3) | 0]],
            0.8,
            -50,
            1.8,
          );
      }
    // the frozen half: cold mist rolls off the left side
    if (S.frost > 0.25 && x.bodyOn && R() < dt * 26) {
      A.set(((R() < 0.5 ? -1 : 1) * x.PW) / 2, (R() - 0.5) * x.PH, 0);
      x.phoneRoot.localToWorld(A);
      if (A.x < 0) {
        uvOf(A, uvF);
        fluid.add(uvF.x, uvF.y, -0.12 - R() * 0.2, -0.1 - R() * 0.2, mist(0.24), -0.25 * CFG.ice, 0.03);
      }
    }
    // lightning runs down the middle, where ice and fire meet, and jumps to the edges
    S.zap = Math.max(0, S.zap - dt);
    if (S.zap > 0 && x.bodyOn && R() < dt * 20) {
      const e = () => {
        const o = new Vector3();
        if (R() < 0.5) o.set((R() - 0.5) * x.PW * 0.18, (R() - 0.5) * x.PH, x.D * 0.7);
        else if (R() < 0.6) o.set(((R() < 0.5 ? -1 : 1) * x.PW) / 2, (R() - 0.5) * x.PH, x.D * 0.6);
        else o.set((R() - 0.5) * x.PW, ((R() < 0.5 ? -1 : 1) * x.PH) / 2, x.D * 0.6);
        return x.phoneRoot.localToWorld(o);
      };
      real.arc(e(), e(), 0.15);
      if (R() < 0.3) S.glitch = Math.max(S.glitch, 0.4);
    }
    gl.visible = S.glitch > 0.01;
    gl.material.uniforms.uG.value = S.glitch;
    gl.material.uniforms.uT.value = t;
    // the supernova gathers itself: flames and mist wind around the phone, everything is pulled in
    if (S.helix > 0.01) {
      A.set(0, midY(), 0);
      uvOf(A, uvF);
      const cu = uvF.x,
        cv = uvF.y,
        r0 = 0.27 - 0.2 * S.ult;
      for (let q = 0; q < 4; q++) {
        const a = t * (5 + 7 * S.ult) + (q * Math.PI) / 2,
          r = r0 * (q < 2 ? 1 : 0.72),
          ca = Math.cos(a),
          sa = Math.sin(a),
          hot = q % 2;
        fluid.add(
          cu + ((ca * r) / asp()) * 0.8,
          cv + sa * r,
          (-sa * 2.2 - ca * 0.8) * S.helix,
          (ca * 2.2 - sa * 0.8) * S.helix,
          hot ? ember(0.35) : mist(0.3),
          hot ? 0.72 * CFG.fire : -0.6 * CFG.ice,
          0.036,
        );
      }
      if (R() < dt * 60) {
        const a = R() * TAU,
          r = (150 + R() * 160) * k;
        spawn(
          Math.cos(a) * r,
          midY() + Math.sin(a) * r,
          40 * k,
          (-Math.cos(a) * r) / 0.5 - Math.sin(a) * 160,
          (-Math.sin(a) * r) / 0.5 + Math.cos(a) * 160,
          0,
          0.5,
          (2.4 + R() * 3.4) * k,
          PAL[MIX[(R() * 5) | 0]],
          0,
          0,
          1.8,
          1,
        );
      }
    }
    const pull = S.core > 0.15 ? { x: 0, y: midY(), z: 40 * k, g: 5.5e5 * k * k * S.core } : null;
    real.st.pull = pull;
    x.pull = pull;
    fu.uHz.value = fluid.active ? 1 : 0;
    if (fluid.active) fu.tF.value = fluid.dye;
    // the charge under your finger: a core of liquid gold in a ball of light, with ice flying around it
    const c = S.hold,
      g = smooth((c - 0.25) / 0.6) * CFG.gold;
    blob.visible = g > 0.01;
    if (blob.visible) {
      blob.position.copy(F);
      blob.scale.setScalar((6 + 23 * Math.min(1.3, g)) * k);
      bU.uT.value = t * 1.6;
      bU.uAmp.value = 0.14 + 0.12 * g;
    }
    ringI.visible = c > 0.01 && CFG.ice > 0;
    if (ringI.visible) {
      iceO.forEach((s, i) => {
        const a = s.a + t * s.w * (1.2 + c * 2.4),
          r = (34 + 62 * s.r * (1.35 - c * 0.5)) * k,
          e = clamp(c * 3 - (i / NI) * 2, 0, 1);
        O.position.set(F.x + Math.cos(a) * r, F.y + Math.sin(a) * r * 0.82 + s.h * 14 * k, F.z + Math.sin(a + s.q) * 34 * k);
        O.rotation.set(t * 3 + s.q, t * 2 * s.w, s.q);
        const z = (2.4 + 4.6 * s.s) * k * e;
        O.scale.set(z * 0.5 + 0.001, z * 1.5 + 0.001, z * 0.4 + 0.001);
        O.updateMatrix();
        ringI.setMatrixAt(i, O.matrix);
      });
      ringI.instanceMatrix.needsUpdate = true;
    }
    if (S.core > 0.01) {
      A.set(0, midY(), 46 * k);
      real.ball(Math.min(1, S.core * 1.2), A, t, COLD, HOT, 0.8 + 1.1 * S.core);
    } else real.ball(c * 0.85, F, t, COLD, HOT, 1);
    // rocks in the air
    flyers.forEach((f) => {
      if (!f.on) return;
      f.t += dt;
      const q = Math.min(1, f.t / f.d),
        px = f.p.x,
        py = f.p.y;
      f.p.lerpVectors(f.a, f.b, q);
      f.p.y += Math.sin(q * Math.PI) * f.arc;
      f.m.visible = f.r.visible = true;
      f.m.position.copy(f.p);
      f.m.scale.setScalar(f.sc * (1 + 0.15 * Math.sin(t * 40)));
      f.r.position.copy(f.p);
      f.r.rotation.set(f.t * 5.2, f.t * 6.7, 1);
      uvOf(f.p, uvF);
      const vx = (f.p.x - px) / x.H / Math.max(dt, 0.008),
        vy = (f.p.y - py) / x.H / Math.max(dt, 0.008),
        l = Math.hypot(vx, vy) || 1,
        nx = -vy / l,
        ny = vx / l,
        hs = nx + ny > 0 ? 1 : -1,
        o = 0.009 * f.sc;
      fluid.add(uvF.x + (nx * hs * o) / asp(), uvF.y + ny * hs * o, vx * 0.35, vy * 0.35, ember(0.6), 0.95 * CFG.fire, 0.015 * f.sc);
      fluid.add(uvF.x - (nx * hs * o) / asp(), uvF.y - ny * hs * o, vx * 0.35, vy * 0.35, mist(0.75), -0.3 * CFG.ice, 0.015 * f.sc);
      for (let i = 0; i < 8; i++)
        spawn(
          f.p.x + (R() - 0.5) * 8,
          f.p.y + (R() - 0.5) * 8,
          f.p.z,
          (R() - 0.5) * 70,
          (R() - 0.5) * 70,
          (R() - 0.5) * 70,
          0.4 + R() * 0.6,
          (1.8 + R() * 3.4) * k * f.sc,
          PAL[MIX[(R() * 5) | 0]],
          1.5,
          60,
          1.7,
        );
      if (q >= 1) {
        f.on = f.m.visible = f.r.visible = false;
        if (f.hit) f.hit();
      }
    });
    // the weather, and far lightning that comes more often while you play
    const wu = wx.material.uniforms;
    wu.uO.value = vis * CFG.weather * (0.55 + 0.45 * S.split);
    wu.uSp.value = 0.25 + 0.75 * S.split;
    wu.uT.value = t;
    wu.uD.value = x.dpr;
    wu.uSl.value = x.slant;
    wu.uBx.value.set(Math.max(260 * k, x.W * 0.85), x.H * 0.72, x.FY);
    wx.geometry.setDrawRange(0, x.lite ? 110 : Math.round(200 + 260 * S.split));
    if (CFG.lightning > 0) {
      farT -= dt * (1 + 1.6 * S.split);
      if (farT < 0 && age > 4) {
        farT = 5 + R() * 6;
        const u = R();
        flashSky(u, 0.8, 0.4 + R() * 0.45);
        A.set((u - 0.5) * x.W * 1.8, x.H * 0.75, -700 * k);
        B.set(A.x + (R() - 0.5) * 200, -10, -760 * k);
        bolts.strike(A.clone(), B.clone(), { w: 0.5, width: 9 * k, d: 0.5 });
        gsap.delayedCall(0.5 + R() * 0.6, () => play("far"));
      }
    }
    rainT += dt * 0.55;
    if (rainT > 1) {
      rainT = 0;
      water.drop((R() - 0.5) * 460 * k, (R() - 0.4) * 700 * k, 9 * k, 1.4);
    }
    breath += dt;
    if (breath > 2.6) {
      breath = 0;
      water.drop(0, 0, 60 * k, 0.9);
    } // the floating phone presses on the water
    // nobody touching? a ghost finger shows what it can do
    calm += dt;
    if (!still && x.idle && p < 0.03 && age > 6 && calm > 4.5 && !S.busy && !document.hidden && demoI < 4) demo();
  }
  function demo() {
    calm = -6;
    const [u, v] = [
      [0.68, 0.44],
      [0.32, 0.5],
      [0.62, 0.3],
      [0.4, 0.4],
    ][demoI++ % 4];
    if (!ghost) {
      ghost = document.createElement("div");
      ghost.id = "ghost";
      ghost.innerHTML = "<i></i>";
      view.appendChild(ghost);
    }
    ghost.style.left = u * 100 + "%";
    ghost.style.top = (1 - v) * 100 + "%";
    gsap
      .timeline()
      .fromTo(ghost, { opacity: 0, scale: 1.8 }, { opacity: 1, scale: 1, duration: 0.5 })
      .call(() => {
        if (x.idle) x.demoHold(u, v, true);
      })
      .to({}, { duration: 1.6 })
      .call(() => {
        x.demoHold(u, v, false);
      })
      .to(ghost, { opacity: 0, scale: 2.2, duration: 0.4 });
  }
  return {
    S,
    ui,
    build,
    gain,
    onThing,
    onPhone,
    onWater,
    onSky,
    trail,
    holding,
    release,
    ultimate,
    quake,
    bearThrow,
    frame,
    wet,
    world,
    uvOf,
    bend,
    fly,
    get wx() {
      return wx;
    },
    off() {
      if (ghost) gsap.to(ghost, { opacity: 0, duration: 0.2 });
    },
  };
}
