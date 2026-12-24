/* Gold: Ice's own coin (his bear on the front, a real grown snowflake on the back) that jumps out when a target is hit, and warm sparks. */
import { InstancedMesh, Object3D, CylinderGeometry, MeshStandardMaterial, Points, BufferGeometry, Float32BufferAttribute, ShaderMaterial, Vector2, Vector3, AdditiveBlending, DynamicDrawUsage, RepeatWrapping } from "./three.min.js";
const R = Math.random;
export function createGold({ scene, tex, water, level }) {
  const N = level > 2 ? 46 : level > 1 ? 30 : 16, base = { color: 0xffc25a, metalness: 1, roughness: 0.24, envMapIntensity: 1.35 };
  const face = (t) => new MeshStandardMaterial({ ...base, normalMap: t, normalScale: new Vector2(1.15, 1.15) }), edge = new MeshStandardMaterial({ ...base, roughness: 0.3 });
  edge.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying float vEd;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvEd=atan(position.x,position.z);"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vEd;").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\ndiffuseColor.rgb*=.45+.55*smoothstep(-.6,.5,sin(vEd*120.));"); };   // the ribbed edge
  const g = new CylinderGeometry(1, 1, 0.15, 56), coins = new InstancedMesh(g, [edge, face(tex.coinA), face(tex.coinB)], N); coins.instanceMatrix.setUsage(DynamicDrawUsage); coins.frustumCulled = false; coins.visible = false; coins.renderOrder = 20; scene.add(coins);
  const C = Array.from({ length: N }, () => ({ p: new Vector3(), v: new Vector3(), r: new Vector3(), w: new Vector3(), s: 1, t: 9, d: 0, wet: false })), O = new Object3D(); let live = false, head = 0;
  function toss(at, n, { speed = 420, up = 420, size = [7, 11], z = 0.6, d = 2.6 } = {}, k = 1) {
    live = true; coins.visible = true;
    for (let i = 0; i < n; i++) { const c = C[(head = (head + 1) % N)], a = R() * 6.283; c.p.copy(at); c.p.x += (R() - 0.5) * 60 * k; c.v.set(Math.cos(a) * speed * k * (0.3 + 0.7 * R()), (up * (0.55 + 0.6 * R())) * k, Math.sin(a) * speed * k * z * (0.3 + 0.7 * R()) + 60 * k); c.r.set(R() * 6.3, R() * 6.3, R() * 6.3); c.w.set((R() - 0.5) * 16, (R() - 0.5) * 6, (R() - 0.5) * 16); c.s = (size[0] + (size[1] - size[0]) * R()) * k; c.t = -R() * 0.12; c.d = d + R() * 0.8; c.wet = false; }
  }
  function stepCoins(dt, FY, k) {
    if (!live) return; live = false;
    C.forEach((c, i) => { if (c.t >= c.d) { O.scale.setScalar(0.0001); O.position.set(0, -1e5, 0); O.updateMatrix(); coins.setMatrixAt(i, O.matrix); return; } live = true; c.t += dt; if (c.t > 0) { c.v.y -= 1150 * k * dt; c.p.addScaledVector(c.v, dt); c.r.addScaledVector(c.w, dt); if (c.p.y < FY && !c.wet) { c.wet = true; c.d = Math.min(c.d, c.t + 0.7); water.ring(c.p.x, c.p.z, 0.8); c.v.multiplyScalar(0.1); c.w.multiplyScalar(0.3); } if (c.wet) c.v.y = -34 * k; }
      O.position.copy(c.p); O.rotation.set(c.r.x, c.r.y, c.r.z); O.scale.setScalar(c.t > 0 ? c.s : 0.0001); O.updateMatrix(); coins.setMatrixAt(i, O.matrix); });
    coins.instanceMatrix.needsUpdate = true; if (!live) coins.visible = false;
  }

  /* sparks: small hot points that cool down from white to orange to red, drawn as short streaks while they are fast */
  const M = level > 2 ? 700 : level > 1 ? 420 : 200, a = (n) => { const x = new Float32BufferAttribute(new Float32Array(M * n), n); x.setUsage(DynamicDrawUsage); return x; }, pos = a(3), vel = a(3), inf = a(4), L = new Float32Array(M), DR = new Float32Array(M), GR = new Float32Array(M), sg = new BufferGeometry(); sg.setAttribute("position", pos); sg.setAttribute("vel", vel); sg.setAttribute("inf", inf); let sh = 0, sl = false;
  const sU = { uRS: water.U.uRS, uD: { value: 1 } }, pts = new Points(sg, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: sU,
    vertexShader: `attribute vec3 vel;attribute vec4 inf;uniform vec2 uRS;uniform float uD;varying vec2 vD;varying float vR;varying float vL;varying vec3 vC;void main(){float q=inf.x;if(q<=0.||q>=1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}vec4 m=modelViewMatrix*vec4(position,1.),p1=projectionMatrix*m,p2=projectionMatrix*(modelViewMatrix*vec4(position-vel*.0085,1.));vec2 s1=p1.xy/p1.w,s2=p2.xy/p2.w,d=(s1-s2)*.5*uRS;float l=length(d);vD=l>.01?d/l:vec2(1.,0.);
      float h=1.-q,sz=max(inf.y*uD*(960./-m.z),.9*uD),lm=min(l,60.*uD);gl_PointSize=sz*2.4+lm;vR=sz*2.4/gl_PointSize;vL=lm/gl_PointSize;vec3 hot=mix(vec3(.9,.10,.01),mix(vec3(1.,.42,.08),vec3(1.,.90,.70),smoothstep(.5,1.,h)),smoothstep(0.,.55,h)),cold=mix(vec3(.25,.5,1.),vec3(.85,.95,1.),h);vC=mix(hot,cold,inf.z)*(1.+6.*h*h)*(.35+1.3*fract(inf.y*37.))*smoothstep(0.,.05,q)*smoothstep(1.,.7,q);vec2 mid=s1-vD*lm/uRS;gl_Position=vec4(mid*p1.w,p1.z,p1.w);}`,
    fragmentShader: "varying vec2 vD;varying float vR;varying float vL;varying vec3 vC;void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float a=dot(p,vD),c=dot(p,vec2(-vD.y,vD.x)),h=clamp(a,-vL*.5,vL*.5),d=length(vec2(a-h,c))/(vR*.5),t=vL>.001?clamp((a+vL*.5)/vL,0.,1.):1.;float g=max(1.-d,0.);gl_FragColor=vec4(vC*g*g*mix(.15,1.,t*t),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}" }));
  pts.frustumCulled = false; pts.renderOrder = 42; pts.visible = false; scene.add(pts);
  function sparks(at, n, { speed = 300, life = [0.4, 1.2], size = [1.2, 2.8], up = 0, grav = 500, drag = 1.6, cold = 0, w = 0, h = 0 } = {}, k = 1) {
    sl = true; pts.visible = true;
    for (let i = 0; i < n; i++) { const j = (sh = (sh + 1) % M), u = R() * 2 - 1, b = R() * 6.283, e = Math.sqrt(1 - u * u), v = speed * k * (0.2 + 0.8 * R()); pos.setXYZ(j, at.x + (R() - 0.5) * w, at.y + (R() - 0.5) * h, at.z); vel.setXYZ(j, e * Math.cos(b) * v, u * v + up * k, e * Math.sin(b) * v * 0.7); inf.setXYZW(j, 0.001, (size[0] + (size[1] - size[0]) * R() * R()) * k, R() < cold ? 1 : 0, 0); L[j] = life[0] + (life[1] - life[0]) * R(); DR[j] = drag; GR[j] = grav * k; }
  }
  function stepSparks(dt) {
    if (!sl) return; sl = false; const p = pos.array, v = vel.array, f = inf.array;
    for (let i = 0; i < M; i++) { const q = f[i * 4]; if (q <= 0 || q >= 1) continue; sl = true; f[i * 4] = Math.min(1, q + dt / L[i]); const d = Math.exp(-DR[i] * dt), j = i * 3; v[j] *= d; v[j + 1] = v[j + 1] * d - GR[i] * dt; v[j + 2] *= d; p[j] += v[j] * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += v[j + 2] * dt; }
    pos.needsUpdate = vel.needsUpdate = inf.needsUpdate = true; if (!sl) pts.visible = false;
  }
  return { toss, sparks, coins, pts, setDpr(d) { sU.uD.value = d; }, step(dt, FY, k) { stepCoins(dt, FY, k); stepSparks(dt); } };
}
