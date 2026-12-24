/* Lightning. The shapes were grown on a computer the way real sparks grow (bolts-data.js); here they are placed, lit and flickered:
   a faint leader feels its way down, then the bright stroke, two or three quick flashes in the same channel, and the branches fade first. */
import { BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial, CustomBlending, MaxEquation, OneFactor, DoubleSide, Vector3, Color } from "./three.min.js";

function parse(buf) {
  const d = new DataView(buf); let o = 0; const u16 = () => { const v = d.getUint16(o, true); o += 2; return v; }, sets = [];
  for (let n = u16(); n > 0; n--) {
    const a = [], b = [], ix = []; let v = 0;
    for (let k = u16(); k > 0; k--) {
      const m = u16(), P = []; for (let i = 0; i < m; i++) { P.push([d.getInt16(o, true) / 20000, d.getInt16(o + 2, true) / 20000, d.getUint8(o + 4) / 255, d.getUint8(o + 5) / 255]); o += 6; }
      P.forEach((p, i) => { const q = P[Math.max(0, i - 1)], r = P[Math.min(m - 1, i + 1)], l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1; for (const s of [-1, 1]) { a.push(p[0], p[1], (r[0] - q[0]) / l, (r[1] - q[1]) / l); b.push(p[2], p[3], s); } if (i < m - 1) { const e = v + i * 2; ix.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); } });
      v += m * 2;
    }
    const g = new BufferGeometry(); g.setAttribute("a", new Float32BufferAttribute(a, 4)); g.setAttribute("b", new Float32BufferAttribute(b, 3)); g.setAttribute("position", new Float32BufferAttribute(new Float32Array((a.length / 4) * 3), 3)); g.setIndex(ix); sets.push(g);
  }
  return sets;
}

export function createBolts({ scene, data, big = 6, small = 9 }) {
  const raw = atob(data), bytes = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const sets = parse(bytes.buffer), BIG = sets.slice(0, 8), SMALL = sets.slice(8), list = [], col = { value: new Color(0.42, 0.46, 1) }, V = new Vector3();
  const VS = `attribute vec4 a;attribute vec3 b;uniform vec3 uA;uniform vec3 uB;uniform vec3 uS;uniform float uW;uniform float uG;varying vec3 v;
    void main(){vec3 d=uB-uA;vec4 m=viewMatrix*vec4(uA+d*a.y+uS*a.x,1.);vec3 t=(viewMatrix*vec4(d*a.w+uS*a.z,0.)).xyz;vec2 n=normalize(vec2(-t.y,t.x)+1e-6);
      float w=max(uW*(b.y*.62+.02),uW*.10);m.xy+=n*b.z*w*uG;v=b;gl_Position=projectionMatrix*m;}`;
  const FS = `uniform float uO;uniform float uBr;uniform float uP;uniform float uG;uniform vec3 uC;varying vec3 v;
    void main(){if(v.x>uP)discard;float e=abs(v.z),core=smoothstep(1.25/uG,.45/uG,e),glow=pow(max(1.-e,0.),2.6);float i=v.y,k=uO*mix(uBr,1.,smoothstep(.55,.8,i));
      vec3 c=(mix(uC,vec3(1.),.88*smoothstep(.02,.35,uO))*core*(1.2+11.*i*i)+uC*glow*(.05+.50*i*i))*k;gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;
  for (let i = 0; i < big + small; i++) {
    const m = new Mesh((i < big ? BIG : SMALL)[0], new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendEquation: MaxEquation, blendSrc: OneFactor, blendDst: OneFactor, vertexShader: VS, fragmentShader: FS,
      uniforms: { uA: { value: new Vector3() }, uB: { value: new Vector3() }, uS: { value: new Vector3() }, uW: { value: 3 }, uG: { value: 5 }, uO: { value: 0 }, uBr: { value: 1 }, uP: { value: 0 }, uC: col } }));
    m.frustumCulled = false; m.renderOrder = 40; m.visible = false; scene.add(m); list.push({ m, u: m.material.uniforms, t: 9, d: 0, big: i < big, hit: null, arc: false, n: 0, wait: 0, fl: [] });
  }
  const pick = (o) => { const s = o.big ? BIG : SMALL; o.m.geometry = s[(Math.random() * s.length) | 0]; };
  const side = (o) => { const u = o.u; V.subVectors(u.uB.value, u.uA.value); const l = Math.hypot(V.x, V.y, V.z) || 1; u.uS.value.set(-V.y, V.x, 0).normalize().multiplyScalar(l * (Math.random() < 0.5 ? -1 : 1) * (0.75 + Math.random() * 0.5)); };
  const free = (b) => list.find((o) => o.big === b && o.t >= o.d) || null;
  return {
    /* a strike from a to b: thickness in pixels-ish units, d seconds, hit() when it lands */
    strike(a, b, { w = 3, d = 0.62, lead = 0.075, power = 1, hit = null } = {}) {
      const o = free(true) || list[0]; pick(o); o.u.uA.value.copy(a); o.u.uB.value.copy(b); side(o); o.u.uW.value = w; o.u.uG.value = 6; o.t = 0; o.d = d; o.lead = lead; o.hit = hit; o.arc = false; o.pow = power;
      o.fl = [[0, 1]]; let x = 0.05 + Math.random() * 0.05; while (x < d * 0.55) { o.fl.push([x, 0.55 + Math.random() * 0.4]); x += 0.05 + Math.random() * 0.09; }
    },
    /* a short crackling arc, like a Tesla coil: it changes shape while it lives */
    arc(a, b, { w = 1.7, d = 0.2, power = 0.8 } = {}) { const o = free(false); if (!o) return; pick(o); o.u.uA.value.copy(a); o.u.uB.value.copy(b); side(o); o.u.uW.value = w; o.u.uG.value = 5; o.t = 0; o.d = d; o.lead = 0; o.hit = null; o.arc = true; o.n = 0; o.pow = power; },
    step(dt) {
      for (const o of list) {
        if (o.t >= o.d) { o.m.visible = false; continue; } o.t += dt; o.m.visible = o.t < o.d; const u = o.u;
        if (o.arc) { o.n += dt; if (o.n > 0.042) { o.n = 0; pick(o); side(o); } u.uP.value = 2; u.uBr.value = 0.8; u.uO.value = o.pow * (1 - o.t / o.d) * (0.6 + 0.5 * Math.random()); continue; }
        if (o.t < o.lead) { u.uP.value = o.t / o.lead; u.uO.value = 0.10 * o.pow; u.uBr.value = 1; continue; }
        if (o.hit) { const h = o.hit; o.hit = null; h(); } u.uP.value = 2; const x = o.t - o.lead; let b = 0; for (const [t0, p] of o.fl) if (x >= t0) b = Math.max(b, p * Math.exp(-(x - t0) * 15)); const q = 1 - x / (o.d - o.lead);
        u.uO.value = o.pow * Math.max(b, 0.05 * q) * Math.min(1, q * 4); u.uBr.value = Math.exp(-x * 9);
      }
    }
  };
}
