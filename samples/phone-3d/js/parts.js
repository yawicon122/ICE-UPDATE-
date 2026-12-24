/* What is inside the phone: battery, circuit boards with running signals, cameras, vibration motor, speaker, charging coil, back plate.
   update(e) opens it (0 closed, 1 fully apart); every part has its own small delay and spring. */
import {
  Group,
  Mesh,
  PlaneGeometry,
  BoxGeometry,
  CylinderGeometry,
  CircleGeometry,
  RingGeometry,
  ExtrudeGeometry,
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  MeshBasicMaterial,
  ShaderMaterial,
  AdditiveBlending,
  DoubleSide,
  RoundedBoxGeometry,
} from "./three.min.js";

export function createParts({ G, M, MAT, shell, front, k, PW, PH, D, BS, RAD, zS, rrShape, scrGeo, mkC, ctex, snowflake }) {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  /* a circuit board: [what you see, only the gold lines] */
  function board(w, h) {
    const W = 256,
      H = Math.round((256 * h) / w),
      [c, g] = mkC(W, H),
      [c2, q] = mkC(W, H);
    g.fillStyle = "#0c3b36";
    g.fillRect(0, 0, W, H);
    q.fillStyle = "#000";
    q.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = `rgba(20,90,84,${0.05 + rnd() * 0.1})`;
      g.fillRect(rnd() * W, rnd() * H, 20 + rnd() * 90, 10 + rnd() * 60);
    }
    for (let i = 0; i < 74; i++) {
      let x = Math.round(rnd() * 32) * 8,
        y = Math.round((rnd() * H) / 8) * 8;
      g.beginPath();
      q.beginPath();
      g.moveTo(x, y);
      q.moveTo(x, y);
      for (let j = 0; j < 4; j++) {
        const L = (2 + Math.floor(rnd() * 9)) * 8 * (rnd() < 0.5 ? -1 : 1),
          t = rnd();
        if (t < 0.42) x += L;
        else if (t < 0.84) y += L;
        else {
          x += L * 0.5;
          y += Math.abs(L) * 0.5;
        }
        g.lineTo(x, y);
        q.lineTo(x, y);
      }
      g.strokeStyle = `rgba(214,170,82,${0.45 + rnd() * 0.5})`;
      g.lineWidth = q.lineWidth = rnd() < 0.2 ? 3 : 1.6;
      g.stroke();
      q.strokeStyle = "#fff";
      q.stroke();
      g.fillStyle = "#e6c275";
      g.beginPath();
      g.arc(x, y, 3.2, 0, 7);
      g.fill();
    }
    for (let i = 0; i < 46; i++) {
      const x = rnd() * W,
        y = rnd() * H,
        s = 5 + rnd() * 8,
        v = rnd() < 0.5;
      g.fillStyle = "#cfd3da";
      g.fillRect(x, y, v ? s * 1.9 : s, v ? s : s * 1.9);
      g.fillStyle = "#2a2d33";
      g.fillRect(x + (v ? s * 0.45 : 0), y + (v ? 0 : s * 0.45), v ? s : s, v ? s : s);
    }
    g.strokeStyle = "#caa14a";
    g.lineWidth = 5;
    g.strokeRect(3, 3, W - 6, H - 6);
    return [ctex(c), ctex(c2, false)];
  }
  const pulse = (tex, dir) =>
    M(
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: { t: { value: tex }, uT: { value: 0 }, uO: { value: 0 }, uK: { value: 1 } },
        vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `uniform sampler2D t;uniform float uT;uniform float uO;uniform float uK;varying vec2 vUv;void main(){float m=texture2D(t,vUv).r;float a=pow(fract(vUv.y*${dir}+vUv.x*1.3-uT*.55),7.)+pow(fract(vUv.y*-1.4+vUv.x*2.1-uT*.38+.4),9.);gl_FragColor=vec4(mix(vec3(.15,.9,1.),vec3(1.,.95,.8),a*.4)*m*(.22+a*2.6)*uO*uK,1.);}`,
      }),
    );
  const list = [],
    pls = [],
    root = new Group();
  shell.add(root);
  root.visible = false;
  const std = (o) => M(new MeshStandardMaterial(o)),
    P = (name, say, x, y, lift, delay) => {
      const g = new Group();
      g.position.set(x * k, y * k, zS);
      root.add(g);
      const o = { name, say, g, lift, delay, hop: 0, hv: 0, hit: [] };
      list.push(o);
      return o;
    };
  const box = (o, w, h, d, m, z = 0, r = 2) => {
    const b = new Mesh(G(new RoundedBoxGeometry(w * k, h * k, d * k, 3, Math.min(r, d * 0.45) * k)), m);
    b.position.z = z * k;
    o.g.add(b);
    o.hit.push(b);
    return b;
  };
  const label = (o, w, h, z, draw, res = 256, x = 0, y = 0) => {
    const [c, g] = mkC(res, Math.round((res * h) / w));
    draw(g, c.width, c.height);
    const m = new Mesh(
      G(new PlaneGeometry(w * k, h * k)),
      M(new MeshStandardMaterial({ map: M(ctex(c)), transparent: true, roughness: 0.5, metalness: 0.1, depthWrite: false })),
    );
    m.position.set(x * k, y * k, z * k);
    m.renderOrder = 1;
    o.g.add(m);
    return m;
  };
  const dark = std({ color: 0x14161b, roughness: 0.42, metalness: 0.35 }),
    chip = std({ color: 0x0a0b0f, roughness: 0.25, metalness: 0.5 }),
    steel = std({ color: 0xa9afbb, roughness: 0.24, metalness: 1 }),
    brass = std({ color: 0xd8a94e, roughness: 0.3, metalness: 1 });

  // the inside of the frame, under everything
  const [tc, tg] = mkC(256, 530);
  tg.fillStyle = "#15171d";
  tg.fillRect(0, 0, 256, 530);
  for (let y = 0; y < 530; y += 2) {
    tg.fillStyle = `rgba(255,255,255,${0.012 + rnd() * 0.02})`;
    tg.fillRect(0, y, 256, 1);
  }
  tg.strokeStyle = "rgba(160,170,190,.35)";
  tg.lineWidth = 3;
  [
    [14, 60, 108, 118],
    [134, 30, 108, 104],
    [14, 190, 108, 266],
    [134, 146, 108, 294],
    [14, 468, 108, 50],
    [134, 468, 108, 50],
  ].forEach(([x, y, w, h]) => {
    tg.beginPath();
    tg.roundRect(x, y, w, h, 12);
    tg.stroke();
  });
  [
    [16, 40],
    [240, 18],
    [16, 180],
    [128, 180],
    [240, 142],
    [16, 462],
    [128, 462],
    [240, 462],
  ].forEach(([x, y]) => {
    tg.fillStyle = "#8d94a3";
    tg.beginPath();
    tg.arc(x, y, 5, 0, 7);
    tg.fill();
    tg.fillStyle = "#1c1e24";
    tg.fillRect(x - 3, y - 0.8, 6, 1.6);
  });
  const tray = new Mesh(scrGeo, M(new MeshStandardMaterial({ map: M(ctex(tc)), roughness: 0.55, metalness: 0.6 })));
  tray.position.z = zS + 0.05 * k;
  root.add(tray);

  const bat = P("Battery", "That's the battery!", -38, -22, 20, 0.06);
  box(bat, 68, 176, 4.2, dark, 2.2, 1.6);
  label(bat, 60, 150, 4.5, (g, w, h) => {
    g.fillStyle = "#1b1e26";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "#5d6679";
    g.lineWidth = 3;
    g.strokeRect(8, 8, w - 16, h - 16);
    snowflake(g, w / 2, h * 0.26, 46, "#dfe8ff", 8);
    g.fillStyle = "#e8edff";
    g.font = "800 44px Inter, Arial, sans-serif";
    g.textAlign = "center";
    g.fillText("ICE", w / 2, h * 0.47);
    g.font = "600 20px Inter, Arial, sans-serif";
    g.fillStyle = "#98a3bd";
    g.fillText("BATTERY", w / 2, h * 0.53);
    g.font = "800 60px Inter, Arial, sans-serif";
    g.fillText("+", w * 0.26, h * 0.92);
    g.fillText("\u2212", w * 0.74, h * 0.92);
  });
  const bars = [0, 1, 2, 3, 4].map((i) => {
    const m = new Mesh(
      G(new PlaneGeometry(38 * k, 8 * k)),
      M(new MeshBasicMaterial({ color: 0x39f0a0, transparent: true, opacity: 0.1, blending: AdditiveBlending, depthWrite: false })),
    );
    m.position.set(0, (-46 + i * 11) * k, 4.8 * k);
    m.renderOrder = 2;
    bat.g.add(m);
    return m;
  });
  bat.hit.push(...bars);

  const [t1, l1] = board(68, 188),
    b1 = P("Circuit board", "Signals running! That's the board.", 38, -16, 40, 0.14);
  M(t1);
  M(l1);
  box(b1, 68, 188, 1.5, std({ color: 0x0b2b28, roughness: 0.5, metalness: 0.3 }), 0.8, 0.6);
  const top = (o, w, h, t, l, dir) => {
    const m = new Mesh(G(new PlaneGeometry(w * k, h * k)), std({ map: t, roughness: 0.4, metalness: 0.45 }));
    m.position.z = 1.62 * k;
    o.g.add(m);
    o.hit.push(m);
    const p = new Mesh(m.geometry, pulse(l, dir));
    p.position.z = 1.8 * k;
    p.renderOrder = 2;
    o.g.add(p);
    pls.push(p.material);
  };
  top(b1, 68, 188, t1, l1, "3.");
  const cpu = box(b1, 32, 32, 2.6, chip, 2.8, 1);
  cpu.position.y = 34 * k;
  label(
    b1,
    28,
    28,
    4.25,
    (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0, "#2a2f3c");
      gr.addColorStop(1, "#10131b");
      g.fillStyle = gr;
      g.fillRect(0, 0, w, h);
      snowflake(g, w / 2, h * 0.42, 62, "#bfefff", 10);
      g.fillStyle = "#dff6ff";
      g.font = "800 46px Inter, Arial, sans-serif";
      g.textAlign = "center";
      g.fillText("ICE", w / 2, h * 0.9);
    },
    256,
    0,
    34,
  );
  [
    [-16, -8, 22, 26],
    [16, -10, 24, 22],
    [-14, -46, 26, 30],
    [18, -48, 18, 34],
    [0, 74, 46, 16],
  ].forEach(([x, y, w, h]) => {
    const b = box(b1, w, h, 1.9, rnd() < 0.35 ? steel : chip, 2.5, 0.8);
    b.position.x = x * k;
    b.position.y = y * k;
  });
  const cg = new Mesh(
    G(new PlaneGeometry(74 * k, 74 * k)),
    M(
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: { uO: { value: 0 }, uT: { value: 0 } },
        vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader:
          "uniform float uO;uniform float uT;varying vec2 vUv;void main(){vec2 p=abs(vUv-.5)*2.;float d=max(p.x,p.y);float r=fract(uT*.7);float a=exp(-pow(abs((d-.42)/.035),2.))*.9+exp(-pow(abs((d-.42-r*.55)/.04),2.))*(1.-r)*.8+exp(-max(d-.42,0.)*7.)*.22*step(.42,d);gl_FragColor=vec4(vec3(.25,.85,1.)*a*uO,1.);}",
      }),
    ),
  );
  cg.position.set(0, 34 * k, 2.1 * k);
  cg.renderOrder = 3;
  b1.g.add(cg);

  const [t2, l2] = board(68, 78),
    b2 = P("Radio board", "Ooh, more chips!", -38, 112, 34, 0.1);
  M(t2);
  M(l2);
  box(b2, 68, 78, 1.5, std({ color: 0x0b2b28, roughness: 0.5, metalness: 0.3 }), 0.8, 0.6);
  top(b2, 68, 78, t2, l2, "2.");
  [
    [-14, 14, 28, 26],
    [18, 16, 18, 20],
    [6, -20, 42, 18],
  ].forEach(([x, y, w, h], i) => {
    const b = box(b2, w, h, 2, i === 2 ? steel : chip, 2.5, 0.8);
    b.position.x = x * k;
    b.position.y = y * k;
  });
  const cam = P("Cameras", "Say cheese! Those are the cameras.", 38, 131, 54, 0.2);
  box(cam, 62, 62, 3, dark, 1.4, 1.4);
  [
    [13, 13],
    [-14, 13],
    [13, -14],
  ].forEach(([x, y]) => {
    const c = new Mesh(G(new CylinderGeometry(11 * k, 12 * k, 8 * k, 40)), steel);
    c.rotation.x = Math.PI / 2;
    c.position.set(x * k, y * k, 6 * k);
    cam.g.add(c);
    cam.hit.push(c);
    const l = new Mesh(G(new CircleGeometry(8.6 * k, 36)), MAT.lensGlass);
    l.position.set(x * k, y * k, 10.1 * k);
    cam.g.add(l);
  });
  const hap = P("Vibration motor", "Bzzz! That one shakes the phone.", -38, -140, 28, 0.02);
  box(hap, 64, 34, 4.8, steel, 2.5, 1.6);
  label(hap, 34, 14, 5, (g, w, h) => {
    g.fillStyle = "#7d8594";
    g.font = "700 90px Inter, Arial, sans-serif";
    g.textAlign = "center";
    g.fillText("BZZZ", w / 2, h * 0.78);
  });
  const spk = P("Speaker", "La la la! That's the speaker.", 38, -140, 30, 0.04);
  box(spk, 64, 34, 4.4, dark, 2.3, 1.6);
  label(spk, 50, 22, 4.6, (g, w, h) => {
    for (let y = 0; y < 5; y++)
      for (let x = 0; x < 13; x++) {
        g.fillStyle = "#04050a";
        g.beginPath();
        g.arc(12 + x * 19, 12 + y * 21, 6, 0, 7);
        g.fill();
        g.strokeStyle = "#5b6374";
        g.lineWidth = 1.5;
        g.stroke();
      }
  });
  // the two ribbon cables that stay connected to the screen
  const [fc, fg] = mkC(64, 128);
  fg.fillStyle = "#b5651d";
  fg.fillRect(0, 0, 64, 128);
  for (let x = 5; x < 64; x += 7) {
    fg.fillStyle = "#f0c27a";
    fg.fillRect(x, 0, 3, 128);
  }
  const fm = std({ map: M(ctex(fc)), roughness: 0.4, metalness: 0.4, side: DoubleSide, emissive: 0x3a1a04 }),
    fgeo = G(new PlaneGeometry(13 * k, 1));
  fgeo.translate(0, 0.5, 0);
  const flex = [
    [8, 62],
    [-20, -114],
  ].map(([x, y]) => {
    const m = new Mesh(fgeo, fm);
    m.rotation.x = Math.PI / 2;
    m.position.set(x * k, y * k, zS);
    root.add(m);
    return m;
  });
  // behind the frame: the charging coil and the back plate
  const coil = new Mesh(
    G(new RingGeometry(24 * k, 54 * k, 96, 1)),
    M(
      new ShaderMaterial({
        side: DoubleSide,
        transparent: true,
        uniforms: { uT: { value: 0 }, uO: { value: 0 }, uK: { value: k } },
        vertexShader: "varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader:
          "uniform float uT;uniform float uO;uniform float uK;varying vec2 vP;void main(){float r=length(vP)/uK,a=atan(vP.y,vP.x);float w=abs(sin(r*1.75));float s=pow(abs(cos(a-.7)),14.)+.6*pow(abs(cos(a+.9)),20.);vec3 c=vec3(.62,.27,.12)*(.25+.55*w)+vec3(1.,.74,.5)*s*w*.9;float p=exp(-pow(abs((r-24.-30.*fract(uT*.8))/2.2),2.));c+=vec3(.3,.9,1.)*p*.9;gl_FragColor=vec4(c,uO*smoothstep(.0,.25,w));}",
      }),
    ),
  );
  shell.add(coil);
  coil.position.y = -6 * k;
  coil.visible = false;
  const pg = G(
      new ExtrudeGeometry(rrShape(PW - 5 * k, PH - 5 * k, RAD - 2 * k), {
        depth: 0.8 * k,
        bevelEnabled: true,
        bevelThickness: 0.5 * k,
        bevelSize: 0.5 * k,
        bevelSegments: 2,
        curveSegments: 12,
      }),
    ),
    plate = new Mesh(pg, MAT.backGlass);
  shell.add(plate);
  plate.visible = false;
  // a thin body behind the glass, so the screen is a real piece when it lifts off
  const slab = new Mesh(
    G(new ExtrudeGeometry(rrShape(PW - 2 * BS, PH - 2 * BS, RAD - BS), { depth: 1.5 * k, bevelEnabled: false, curveSegments: 14 })),
    std({ color: 0x0a0b10, roughness: 0.22, metalness: 0.5 }),
  );
  slab.position.z = zS - 1.55 * k;
  front.add(slab);
  slab.visible = false;

  const spring = (x) => {
    x = Math.min(1, Math.max(0, x));
    const c = 1.25;
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
  };
  let kickT = 0;
  function update(e, t, dt) {
    const on = e > 0.004;
    root.visible = coil.visible = plate.visible = slab.visible = on;
    const lift = on ? spring(e * 1.25 - 0.25) * 132 * k * Math.min(1, e * 6) : 0;
    front.position.z = Math.max(0, lift);
    if (!on) return front.position.z;
    kickT = Math.max(0, kickT - dt * 0.7);
    list.forEach((p) => {
      const x = Math.max(0, spring(e * 1.3 - p.delay));
      p.hv += (-90 * p.hop - 9 * p.hv) * dt;
      p.hop += p.hv * dt;
      p.g.position.z = zS + (0.3 + p.lift * x + p.hop) * k;
      p.g.rotation.z = p.hop * 0.004;
    });
    bars.forEach((b, i) => {
      b.material.opacity = e * (0.12 + 0.75 * Math.max(0, Math.min(1, ((t * 1.1) % 1.7) * 4 - i)) * (1 + kickT));
    });
    pls.forEach((m) => {
      m.uniforms.uT.value = t;
      m.uniforms.uO.value = e;
      m.uniforms.uK.value = 1 + kickT * 2;
    });
    cg.material.uniforms.uO.value = e;
    cg.material.uniforms.uT.value = t;
    coil.position.z = -D / 2 - 27 * k * spring(e * 1.2 - 0.05);
    coil.material.uniforms.uT.value = t;
    coil.material.uniforms.uO.value = Math.min(1, e * 3);
    plate.position.z = -D / 2 - 1.2 * k - 56 * k * spring(e * 1.15);
    flex.forEach((m, i) => {
      const z0 = zS + (i ? 28 : 40) * k * e;
      m.position.z = z0;
      m.scale.y = Math.max(0.01, front.position.z + zS - z0);
    });
    return front.position.z;
  }
  return {
    update,
    list,
    root,
    tap(p) {
      p.hv += 150;
      kickT = 1;
    },
    get lift() {
      return front.position.z;
    },
  };
}
