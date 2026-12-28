/* Lightning that is built like the real thing: a jagged path that splits again and again, a faint leader that feels its way down,
   then the bright return stroke that flickers two or three times. */
import {
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
  ShaderMaterial,
  AdditiveBlending,
  DoubleSide,
  DynamicDrawUsage,
  Vector3,
} from "./three.min.js";
const MAIN = 64,
  BR = 5,
  BN = 20,
  NP = MAIN + BR * BN;
export function createBolts({ scene, col, count = 7 }) {
  const list = [],
    ix = [];
  const strip = (o, n) => {
    for (let i = 0; i < n - 1; i++) {
      const q = (o + i) * 2;
      ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2);
    }
  };
  strip(0, MAIN);
  for (let b = 0; b < BR; b++) strip(MAIN + b * BN, BN);
  for (let i = 0; i < count; i++) {
    const g = new BufferGeometry(),
      at = (n, s) => {
        const x = new Float32BufferAttribute(new Float32Array(NP * 2 * s), s);
        x.setUsage(DynamicDrawUsage);
        g.setAttribute(n, x);
        return x;
      };
    const p = at("position", 3),
      q = at("nx", 3),
      s = at("st", 3);
    g.setIndex(ix);
    const m = new Mesh(
      g,
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        side: DoubleSide,
        forceSinglePass: true,
        uniforms: { uO: { value: 0 }, uP: { value: 0 }, uW: { value: 6 }, uC: { value: col } },
        vertexShader:
          "attribute vec3 nx;attribute vec3 st;uniform float uW;varying vec3 vS;void main(){vec4 a=modelViewMatrix*vec4(position,1.),b=modelViewMatrix*vec4(nx,1.);vec2 d=b.xy-a.xy;d/=max(length(d),1e-5);a.xy+=vec2(-d.y,d.x)*st.y*uW*st.z;vS=st;gl_Position=projectionMatrix*a;}",
        fragmentShader:
          `uniform float uO, uP; uniform vec3 uC; varying vec3 vS;
          void main(){
            if(vS.x > uP) discard;
            float e = abs(vS.y), aa = min(.36, fwidth(vS.y)*.43);
            float core = 1.-smoothstep(.06,.18+aa,e);
            float arc = exp(-e*e*11.);
            float halo = (1.-e)*(1.-e);
            vec3 light = vec3(1.,1.15,1.29)*core*1.56 + uC*(arc*.74+halo*.48);
            gl_FragColor = vec4(light*uO*min(1.,.32+vS.z*.68),1.);
          }`,
      }),
    );
    m.frustumCulled = false;
    m.renderOrder = 32;
    m.visible = false;
    scene.add(m);
    list.push({ m, p, q, s, t: 9, d: 0.5, n: 0, a: new Vector3(), b: new Vector3(), hit: null, w: 1 });
  }
  const V = () => new Vector3(),
    pts = Array.from({ length: MAIN + 1 }, V),
    dir = V(),
    off = V(),
    tmp = V();
  function path(a, b, n, rough, out) {
    // halve the line again and again and push every new point aside
    out[0].copy(a);
    out[n].copy(b);
    for (let s = n; s > 1; s >>= 1)
      for (let i = 0; i < n; i += s) {
        const l = out[i],
          r = out[i + s],
          m = out[i + (s >> 1)],
          L = l.distanceTo(r) * rough;
        m.addVectors(l, r).multiplyScalar(0.5);
        m.x += (Math.random() - 0.5) * L;
        m.y += (Math.random() - 0.5) * L * 0.5;
        m.z += (Math.random() - 0.5) * L * 0.6;
      }
  }
  function write(o, base, n, P, s0, s1, w0, w1) {
    const p = o.p.array,
      q = o.q.array,
      s = o.s.array;
    for (let i = 0; i < n; i++) {
      const a = P[i],
        b = P[i + 1] || P[i],
        c = b === a ? P[i - 1] : a,
        u = i / (n - 1),
        w = w0 + (w1 - w0) * u;
      for (let j = 0; j < 2; j++) {
        const k = (base + i) * 2 + j,
          k3 = k * 3;
        p[k3] = a.x;
        p[k3 + 1] = a.y;
        p[k3 + 2] = a.z;
        q[k3] = a.x + b.x - c.x;
        q[k3 + 1] = a.y + b.y - c.y;
        q[k3 + 2] = a.z + b.z - c.z;
        s[k3] = s0 + (s1 - s0) * u;
        s[k3 + 1] = j ? 1 : -1;
        s[k3 + 2] = w;
      }
    }
  }
  const bp = Array.from({ length: 17 }, V);
  function shape(o) {
    path(o.a, o.b, MAIN, 0.3, pts);
    const L = o.a.distanceTo(o.b);
    write(o, 0, MAIN, pts, 0, 1, o.w, o.w * 0.6);
    for (let b = 0; b < BR; b++) {
      const i = 6 + ((Math.random() * 44) | 0),
        l = L * (0.14 + Math.random() * 0.3);
      dir.subVectors(pts[i + 2], pts[i]).normalize();
      off
        .set((Math.random() - 0.5) * 2.2, (Math.random() - 0.6) * 0.8, Math.random() - 0.5)
        .add(dir)
        .normalize()
        .multiplyScalar(l);
      path(pts[i], tmp.addVectors(pts[i], off), 16, 0.34, bp);
      const u = i / MAIN;
      const ext = bp.slice(0, 17);
      while (ext.length < BN) ext.push(bp[16]);
      write(o, MAIN + b * BN, BN, ext, u, Math.min(1, u + 0.3), o.w * 0.5, 0.05);
    }
    o.p.needsUpdate = o.q.needsUpdate = o.s.needsUpdate = true;
  }
  return {
    /* from a to b; onHit runs when it lands */
    strike(a, b, { w = 1, width = 7, d = 0.5, hit = null, lead = 0.07 } = {}) {
      const o = list.find((x) => x.t >= x.d) || list[0];
      o.a.copy(a);
      o.b.copy(b);
      o.t = 0;
      o.d = d;
      o.n = 0;
      o.hit = hit;
      o.lead = lead;
      o.w = w;
      o.m.material.uniforms.uW.value = width * 1.21;
      shape(o);
    },
    step(dt) {
      for (const o of list) {
        if (o.t >= o.d) {
          o.m.visible = false;
          continue;
        }
        o.t += dt;
        o.m.visible = true;
        const u = o.m.material.uniforms,
          l = o.lead;
        if (o.t < l) {
          u.uP.value = o.t / l;
          u.uO.value = .38;
          continue;
        }
        if (o.hit) {
          const h = o.hit;
          o.hit = null;
          h();
        }
        u.uP.value = 2;
        o.n += dt;
        if (o.n > 0.055 && o.t < o.d * 0.6) {
          o.n = 0;
          shape(o);
        }
        const q = (o.t - l) / (o.d - l);
        // Return stroke and two progressively fainter afterstrokes, independent of frame rate.
        const pulse = (center, width) => Math.exp(-(((q - center) / width) ** 2));
        u.uO.value = (1 - Math.min(1, q)) * (.41 + 1.19 * pulse(.05,.12) + .77 * pulse(.32,.075) + .44 * pulse(.56,.085));
      }
    },
    list,
  };
}
