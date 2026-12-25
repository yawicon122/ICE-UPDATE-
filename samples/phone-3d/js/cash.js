/* Paper money: Ice Update's own notes (img/note.webp, his bear on the front, the snowflake on the back). They fly out of the blast and rain down at a win,
   turn round their long side while they fall like real paper, land on the water, float a moment and go under. */
import { InstancedMesh, Object3D, PlaneGeometry, ShaderMaterial, Vector3, Vector4, DoubleSide, DynamicDrawUsage } from "./three.min.js";

const R = Math.random, W = 104, H = 44.3, TAU = Math.PI * 2;
export function createCash({ scene, tex, water, level }) {
  const N = level > 2 ? 46 : level > 1 ? 30 : 18, U = { t: { value: tex }, uT: { value: 0 }, uFire: { value: new Vector4(0, 0, 0, 0) }, uFl: { value: 0 }, uK: { value: 1 } };
  const mesh = new InstancedMesh(new PlaneGeometry(1, 1, level > 1 ? 14 : 8, 2), new ShaderMaterial({ side: DoubleSide, uniforms: U,
    vertexShader: `uniform float uT;varying vec2 vUv;varying vec3 vN;varying vec3 vW;
      void main(){float id=float(gl_InstanceID),a=fract(id*.618),b=fract(id*.754+.3);float x=position.x,y=position.y,c=mix(-.22,.30,a),q=x*7.+uT*(7.+5.*b)+id*2.1,f=.022+.030*b;
        float z=c*(4.*x*x-.33)+sin(q)*f+(b-.5)*.5*x*y,zx=c*8.*x+cos(q)*7.*f+(b-.5)*.5*y,zy=(b-.5)*.5*x;                                       // the paper is never flat: it curls, flutters and twists a little
        mat3 m=mat3(instanceMatrix),r=mat3(normalize(m[0]),normalize(m[1]),normalize(m[2]));vN=mat3(modelMatrix)*(r*vec3(-zx,-zy*2.35,1.));vec4 w=modelMatrix*instanceMatrix*vec4(x,y,z,1.);vW=w.xyz;vUv=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform sampler2D t;uniform vec4 uFire;uniform float uFl;uniform float uK;varying vec2 vUv;varying vec3 vN;varying vec3 vW;
      void main(){float s=gl_FrontFacing?1.:-1.;vec3 n=normalize(vN)*s;vec2 u=gl_FrontFacing?vec2(vUv.x,.5+.5*vUv.y):vec2(1.-vUv.x,.5*vUv.y);vec3 c=texture2D(t,u).rgb;
        vec3 L=normalize(vec3(-.42,.70,.58)),V=normalize(cameraPosition-vW);float d=dot(n,L);vec3 l=vec3(.13,.15,.20)+vec3(.95,1.,1.06)*(max(d,0.)*.85+max(-d,0.)*.22);                                 // light falls on it and a little shines through
        vec3 q=uFire.xyz-vW;float r2=dot(q,q)/(uK*uK);l+=vec3(1.7,.62,.16)*uFire.w*(.25+.75*max(dot(n,normalize(q)),0.))*9000./(9000.+r2*.35);l+=vec3(.62,.68,1.)*uFl*(.4+.6*max(n.y,0.));
        c=c*l+vec3(.05)*pow(max(dot(reflect(-V,n),L),0.),18.);gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }), N);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage); mesh.frustumCulled = false; mesh.visible = false; scene.add(mesh);
  const P = Array.from({ length: N }, () => ({ on: false, p: new Vector3(), v: new Vector3(), a: 0, b: 0, c: 0, wa: 0, wb: 0, f: 0, s: 1, vt: 120, wet: 0, t: 0 })), O = new Object3D(); let head = 0, live = false; O.rotation.order = "YXZ";
  const next = () => { live = mesh.visible = true; const n = P[(head = (head + 1) % N)]; n.on = true; n.t = n.wet = 0; n.a = R() * TAU; n.b = R() * TAU; n.c = 0; n.f = R() * TAU; n.wa = (R() - 0.5) * 2.4; n.s = 0.78 + 0.5 * R(); return n; };
  return {
    mesh, N, U,
    /* out of the blast: w, h = the size of what exploded, hurry = they have to be gone sooner */
    burst(at, n, { w = 100, h = 200, hurry = 1 } = {}, k = 1) {
      for (let i = 0; i < n; i++) { const o = next(), a = R() * TAU, sp = (420 + 760 * R()) * k; o.p.set(at.x + (R() - 0.5) * w, at.y + (R() - 0.5) * h, at.z + (R() - 0.5) * 60 * k); o.v.set(Math.cos(a) * sp, Math.sin(a) * sp * 0.8 + 340 * k, (R() - 0.42) * 900 * k); o.wb = (R() < 0.5 ? -1 : 1) * (9 + 9 * R()); o.vt = (118 + 80 * R()) * hurry; o.h = hurry; }
    },
    /* from the sky, at a win: width, top = where they start */
    rain(n, { width = 400, top = 500, depth = 500, hurry = 1 } = {}, k = 1) {
      for (let i = 0; i < n; i++) { const o = next(); o.p.set((R() - 0.5) * width, top * (1 + 0.9 * R()), (R() - 0.55) * depth); o.v.set((R() - 0.5) * 120 * k, -160 * k, 0); o.wb = (R() < 0.5 ? -1 : 1) * (3 + 5 * R()); o.vt = (165 + 95 * R()) * hurry; o.h = hurry; }
    },
    step(dt, FY, k, t, fire, fx, fy, flash) {
      if (!live) return; live = false; U.uT.value = t; U.uFire.value.set(fx, fy, 60 * k, fire); U.uFl.value = flash; U.uK.value = k;
      P.forEach((n, i) => {
        if (!n.on) { O.scale.setScalar(0.0001); O.position.set(0, -1e5, 0); O.updateMatrix(); mesh.setMatrixAt(i, O.matrix); return; }
        live = true; n.t += dt; n.f += dt * 2.3;
        if (!n.wet) {
          const e = Math.exp(-dt * 2.1); n.v.x = n.v.x * e + Math.cos(n.f) * 150 * k * dt; n.v.z = n.v.z * e + Math.sin(n.f * 0.7) * 90 * k * dt; const vt = n.vt * (n.h > 1.6 ? 1 + 1.7 * Math.max(0, n.t - 1.3) : 1) * k; n.v.y = (n.v.y + vt) * e - vt * (1 + 0.35 * Math.sin(n.b * 2) * dt); if (n.p.z > 430 * k) n.v.z -= 900 * k * dt;
          const calm = 2.6 + 2.2 * Math.abs(Math.sin(n.f * 0.31)); n.wb += (Math.sign(n.wb) * calm - n.wb) * (1 - Math.exp(-dt * 1.5)); n.p.addScaledVector(n.v, dt); n.a += n.wa * dt; n.b += n.wb * dt; n.c = Math.sin(n.f * 0.9) * 0.45;
          if (n.p.y < FY + 3) { n.wet = 0.001; n.p.y = FY + 3; n.to = Math.round((n.b + Math.PI / 2) / Math.PI) * Math.PI - Math.PI / 2; water.ring(n.p.x, n.p.z, 0.45); }
        } else {                                                    // it lies on the water, rocks a little, gets wet and sinks
          n.wet += dt; const q = 1 - Math.exp(-dt * 7); n.b += (n.to + Math.sin(n.f) * 0.05 - n.b) * q; n.c += (Math.sin(n.f * 0.8) * 0.05 - n.c) * q; n.p.y = FY + 3 + Math.sin(n.f) * 1.5 * k - Math.max(0, n.wet - 1.1 / n.h) * 26 * n.h * k; n.p.x += Math.cos(n.a) * 5 * k * dt; if (n.wet > 2.2 / n.h) n.on = false;
        }
        O.position.copy(n.p); O.rotation.set(n.b, n.a, n.c); O.scale.set(W * n.s * k, H * n.s * k, W * n.s * k); O.updateMatrix(); mesh.setMatrixAt(i, O.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true; if (!live) mesh.visible = false;
    }
  };
}
