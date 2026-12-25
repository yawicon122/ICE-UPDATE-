/* Ice and glass: the block of ice the phone breaks out of, its flying pieces, the cold burst (a filmed 3D gas simulation), frost and cracks on the screen. */
import {
  Mesh, InstancedMesh, Object3D, BufferGeometry, Float32BufferAttribute, PlaneGeometry, RoundedBoxGeometry, ShaderMaterial, Vector3, Vector4,
  CustomBlending, OneFactor, OneMinusSrcAlphaFactor, DynamicDrawUsage
} from "./three.min.js";
import { PW, PH } from "./phone.js";
const OUT = "\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n", R = Math.random;
const STUDIO = "vec3 room(vec3 d,float b){vec2 e=vec2(atan(d.z,d.x)/6.28318+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5);vec3 s=texture2D(tE,e,b).rgb;return (exp2(s*8.59)-1.)/24.;}";

/* a broken piece: a flat splinter with sloping sides, every one different */
function splinter(n, long, thick) {
  const P = []; let a = R() * 6; for (let i = 0; i < n; i++) { a += ((0.6 + 0.8 * R()) / n) * Math.PI * 2; P.push(a); }
  const ring = P.map((x) => [Math.cos(x) * (0.55 + 0.45 * R()), Math.sin(x) * long * (0.55 + 0.45 * R())]), tilt = (R() - 0.5) * 0.7, pos = [], face = (...q) => { for (let i = 1; i < q.length - 1; i++) pos.push(...q[0], ...q[i], ...q[i + 1]); };
  const top = ring.map(([x, y]) => [x * 0.74 + 0.06, y * 0.8, thick * (0.5 + x * tilt)]), bot = ring.map(([x, y]) => [x, y, -thick * (0.5 - x * tilt * 0.5)]);
  face(...top); face(...bot.slice().reverse()); for (let i = 0; i < n; i++) { const j = (i + 1) % n; face(bot[i], bot[j], top[j], top[i]); }
  const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}

export function createIce({ scene, phone, tex, space, water, level, aniso }) {
  /* ---- the flying pieces ---- */
  const U = { tS: space.texU, tE: { value: tex.studio }, uRS: water.U.uRS, uL: { value: new Vector4(0.6, 0.75, 1, 0) } };
  const mat = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U, vertexShader: "varying vec3 vV;varying vec3 vN;varying vec3 vP;varying float vI;void main(){mat4 w=modelMatrix*instanceMatrix;vec4 p=w*vec4(position,1.);vN=normalize(mat3(w)*normal);vV=cameraPosition-p.xyz;vP=position;vI=fract(float(gl_InstanceID)*.618);gl_Position=projectionMatrix*viewMatrix*p;}",
    fragmentShader: `varying vec3 vV;varying vec3 vN;varying vec3 vP;varying float vI;uniform sampler2D tS;uniform sampler2D tE;uniform vec2 uRS;uniform vec4 uL;${STUDIO}
      float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
      void main(){vec3 V=normalize(vV),N=normalize(vN);if(dot(N,V)<0.)N=-N;float c=clamp(dot(N,V),0.,1.),f=.04+.96*pow(1.-c,5.);vec2 uv=gl_FragCoord.xy/uRS;
        vec3 b=vec3(texture2D(tS,uv+N.xy*.17,1.).r,texture2D(tS,uv+N.xy*.19,1.).g,texture2D(tS,uv+N.xy*.215,1.).b);
        vec3 r=room(reflect(-V,N),1.),t=room(refract(-V,N,.76),2.);r/=1.+r*.32;t/=1.+t*.5;float cl=smoothstep(.45,.95,vn(vP.xy*4.+vI*40.)*.6+vn(vP.yx*11.+vI*9.)*.4);                      // cloudy veins inside
        vec3 ice=vec3(.42,.70,.86);vec3 col=b*1.15*vec3(.80,.94,1.)+t*ice*.20+r*(f*.9+.05)+ice*(cl*.10+.012)*(1.+uL.w*9.)+uL.rgb*uL.w*(.25+cl);gl_FragColor=vec4(col,clamp(.50+f*.5+cl*.34+uL.w*.2,0.,1.));${OUT}}` });
  const KIND = [splinter(5, 1.9, 0.22), splinter(4, 2.6, 0.16), splinter(6, 1.2, 0.42), splinter(5, 1.5, 0.3)], PER = level > 2 ? 34 : level > 1 ? 22 : 12, S = [], O = new Object3D();
  const sets = KIND.map((g) => { const m = new InstancedMesh(g, mat, PER); m.instanceMatrix.setUsage(DynamicDrawUsage); m.frustumCulled = false; m.renderOrder = 30; m.visible = false; scene.add(m); for (let i = 0; i < PER; i++) S.push({ m, i, p: new Vector3(), v: new Vector3(), r: new Vector3(), w: new Vector3(), s: 1, t: 9, d: 0, wet: false, on: false }); return m; });
  let head = 0, live = false, hurry = false;
  function shatter(c, n, { w = 0, h = 0, speed = 500, size = [4, 14], up = 60, z = 0.8, life = 1 } = {}, k = 1) {
    live = true; sets.forEach((m) => (m.visible = true));
    for (let q = 0; q < Math.min(n, S.length); q++) {
      const s = S[(head = (head + 7) % S.length)], a = R() * 6.283, u = R() * 2 - 1, e = Math.sqrt(1 - u * u); s.p.set(c.x + (R() - 0.5) * w, c.y + (R() - 0.5) * h, c.z + (R() - 0.3) * 18 * k);
      s.v.set(e * Math.cos(a) + (w ? ((s.p.x - c.x) / w) * 2.2 : 0), u * 0.75 + (h ? ((s.p.y - c.y) / h) * 1.7 : 0), e * Math.sin(a) * z + 0.35).normalize().multiplyScalar(speed * k * (0.25 + 0.9 * R() * R())); s.v.y += up * k;
      s.r.set(R() * 6.3, R() * 6.3, R() * 6.3); s.w.set((R() - 0.5) * 11, (R() - 0.5) * 11, (R() - 0.5) * 9); s.s = (size[0] + (size[1] - size[0]) * Math.pow(R(), 2.4)) * k; s.t = 0; s.d = (2.6 + R() * 1.6) * life; s.wet = false; s.fl = 0; s.on = true;
    }
  }
  function stepShards(dt, FY, k) {
    if (!live) return; live = false; const dr = Math.exp(-dt * 0.5);
    for (const s of S) {
      if (!s.on) continue; s.t += dt; if (s.t > s.d) { s.on = false; O.position.set(0, -1e5, 0); O.scale.setScalar(0.0001); O.updateMatrix(); s.m.setMatrixAt(s.i, O.matrix); s.m.instanceMatrix.needsUpdate = true; continue; }
      live = true;
      if (s.fl) {                                                       // bigger pieces are ice: they come up again, float, rock on the waves and melt away
        s.fl += dt; const q = 1 - Math.exp(-dt * 5); s.p.y += (FY + s.s * 0.10 + Math.sin(s.fl * 2.6 + s.i) * 2.2 * k + Math.exp(-s.fl * 1.5) * Math.sin(s.fl * 9) * 9 * k - s.p.y) * q; s.p.x += s.v.x * dt; s.p.z += s.v.z * dt; s.v.multiplyScalar(Math.exp(-dt * 0.9)); s.r.x += (Math.round((s.r.x - 1.57) / 3.1416) * 3.1416 + 1.57 + Math.sin(s.fl * 1.9 + s.i) * 0.16 - s.r.x) * q; s.r.y += Math.sin(s.fl * 1.3) * 0.1 * dt; s.r.z += s.w.z * 0.05 * dt;
        O.position.copy(s.p); O.rotation.set(s.r.x, s.r.y, s.r.z); O.scale.setScalar(s.s * Math.min(1, (s.d - s.t) * 0.8) ** 0.7); O.updateMatrix(); s.m.setMatrixAt(s.i, O.matrix); s.m.instanceMatrix.needsUpdate = true; continue;
      }
      s.v.y -= 1050 * k * dt; s.v.x *= dr; s.v.z *= dr; s.p.addScaledVector(s.v, dt); s.r.addScaledVector(s.w, dt);
      if (s.p.y < FY && !s.wet) { s.wet = true; const big = s.s > 8.5 * k; s.d = big ? s.t + (hurry ? 1.1 : 2.4 + 2.2 * R()) : Math.min(s.d, s.t + 0.9); s.v.multiplyScalar(0.12); s.w.multiplyScalar(0.25); water.hit(s.p.x, s.p.z, Math.min(1, 0.12 + s.s / (20 * k))); if (big) { s.fl = 0.001; s.p.y = FY - s.s * 0.5; continue; } } if (s.wet) s.v.y = -26 * k;                                     // it lands, makes a ring and sinks
      O.position.copy(s.p); O.rotation.set(s.r.x, s.r.y, s.r.z); O.scale.setScalar(s.s * Math.min(1, (s.d - s.t) * 2.5)); O.updateMatrix(); s.m.setMatrixAt(s.i, O.matrix); s.m.instanceMatrix.needsUpdate = true;
    }
    if (!live) sets.forEach((m) => (m.visible = false));
  }

  /* ---- the cold burst: 36 moments of a simulated blast, blended along its own movement so it stays smooth even in slow motion ----
     one big cloud behind the phone, one thin veil in front of it */
  const TM = [0.55, 1.1, 2.2, 3.85, 4.95, 6.6, 7.7, 9.35, 11, 13.2, 14.85, 17.05, 18.7, 20.9, 23.1, 25.85, 28.05, 30.8, 33, 35.75, 38.5, 41.8, 44.55, 47.85, 50.6, 53.9, 57.2, 61.05, 64.35, 68.2, 71.5, 75.35, 79.2, 83.6, 87.45, 91.85];
  const boomMat = () => new ShaderMaterial({ transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
    uniforms: { t: { value: tex.boom }, tM: { value: tex.move }, uF: { value: new Vector3() }, uO: { value: 0 }, uG: { value: 1 }, uA: { value: 1 }, uL: { value: 0 }, uCut: { value: 0 } }, vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 vUv;uniform sampler2D t;uniform sampler2D tM;uniform vec3 uF;uniform float uO;uniform float uG;uniform float uA;uniform float uL;uniform float uCut;
      vec2 cell(vec2 u,float i){float x=mod(i,6.),y=floor(i/6.+.001);return (vec2(x,y)*341.+clamp(vec2(u.x,1.-u.y),.004,.996)*341.)/2048.;}vec2 cm(vec2 u,float i){float x=mod(i,6.),y=floor(i/6.+.001);return (vec2(x,y)+clamp(vec2(u.x,1.-u.y),.012,.988))/6.;}
      vec4 g(vec2 u,float i){vec2 c=cell(u,i);return texture2D(t,vec2(c.x,1.-c.y));}vec2 mv(vec2 u,float i){vec2 c=cm(u,i);return (texture2D(tM,vec2(c.x,1.-c.y)).rg-.5)*2.*.013536;}
      void main(){vec4 a=g(vUv-mv(vUv,uF.x)*uF.z,uF.x),b=g(vUv+mv(vUv,uF.y)*(1.-uF.z),uF.y),c=mix(a,b,uF.z);float r=length(vUv-.5)*2.;
        float al=c.a*smoothstep(.92,.34,r);al*=smoothstep(uCut,uCut+.30,al);if(al<.003)discard;float e=pow(max(c.b,0.),2.4)*2.6,sh=c.r*c.r;                       // powder snow: lit from one side, blue in its own shadow
        vec3 L=mix(vec3(.030,.055,.105),vec3(.62,.80,1.),sh*.85)*.62+c.g*c.g*vec3(1.,.80,.58)*.16+vec3(.5,.62,1.)*uL*.5;
        vec3 col=L*al+vec3(.62,.82,1.)*e*uG*al*1.5;gl_FragColor=vec4(col*uO*uA,min(al*1.05,1.)*uO*uA);${OUT}}` });
  const booms = tex.boom ? [0, 1].map((i) => { const m = new Mesh(new PlaneGeometry(1, 1), boomMat()); m.renderOrder = i ? 34 : 3; m.material.uniforms.uA.value = i ? 0.42 : 1; m.visible = false; scene.add(m); return m; }) : [];
  let bT = -1, bS = 1;
  const burst = (at, size, k) => { if (!booms.length) return; bT = 0; bS = size; booms.forEach((m, i) => { m.visible = true; m.position.copy(at); m.position.z = i ? 130 * k : -70 * k; m.rotation.z = i ? 2.4 : 0.3; }); };
  function stepBoom(dt, light) {
    if (bT < 0) return; bT += dt;
    booms.forEach((m, n) => {
      const u = m.material.uniforms, age = 30 * Math.pow(Math.min(bT, 3) / 0.62, 0.58) * (n ? 1.12 : 1), q = Math.min(age, 91); let i = 0; while (i < 34 && TM[i + 1] < q) i++; const f = Math.min(1, Math.max(0, (q - TM[i]) / (TM[i + 1] - TM[i])));
      u.uF.value.set(i, i + 1, f); u.uCut.value = 0.05 + Math.min(0.85, Math.max(0, (bT - (n ? 0.10 : 0.42)) / (n ? 0.6 : 1.7))); u.uO.value = Math.min(1, Math.max(0, ((n ? 0.8 : 2.4) - bT) / (n ? 0.6 : 1.2))); u.uG.value = Math.exp(-bT * 9) * 2.2 + Math.exp(-bT * 2.4) * 0.22; u.uL.value = light; m.scale.setScalar(bS * (n ? 0.8 : 1.12 + bT * 0.12));
    });
    if (bT > 2.4) { bT = -1; booms.forEach((m) => (m.visible = false)); }
  }

  /* ---- the block of ice at the very start: you look through it, it bends the light, and cracks run through it ---- */
  const BX = PW + 34, BY = PH + 34, BZ = 60, kU = { tS: U.tS, tE: U.tE, uRS: U.uRS, tC: { value: tex.crack }, uCr: { value: 0 }, uL: { value: 0 }, uB: { value: new Vector3(BX, BY, BZ) } };
  const block = new Mesh(new RoundedBoxGeometry(BX, BY, BZ, level > 1 ? 8 : 5, 24), new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: kU,
    vertexShader: "varying vec3 vV;varying vec3 vN;varying vec3 vP;varying mat3 vM;void main(){vec4 p=modelMatrix*vec4(position,1.);vM=mat3(modelMatrix);vN=normal;vP=position;vV=cameraPosition-p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",
    fragmentShader: `varying vec3 vV;varying vec3 vN;varying vec3 vP;varying mat3 vM;uniform sampler2D tS;uniform sampler2D tE;uniform sampler2D tC;uniform vec2 uRS;uniform vec3 uB;uniform float uCr;uniform float uL;${STUDIO}
      float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){vec3 V=normalize(vV);vec3 q=vP*.030;float a=n3(q),bx=n3(q+vec3(.35,0.,0.))-a,by=n3(q+vec3(0.,.35,0.))-a,bz=n3(q+vec3(0.,0.,.35))-a;vec3 q2=vP*.11;float a2=n3(q2),cx=n3(q2+vec3(.35,0.,0.))-a2,cy=n3(q2+vec3(0.,.35,0.))-a2;
        vec3 N=normalize(vN+vec3(bx,by,bz)*1.5+vec3(cx,cy,0.)*.30);N=normalize(vM*N);float c=clamp(dot(N,V),0.,1.),f=.03+.97*pow(1.-c,4.);vec2 uv=gl_FragCoord.xy/uRS;
        vec3 b=vec3(texture2D(tS,uv+N.xy*.10,1.).r,texture2D(tS,uv+N.xy*.115,1.).g,texture2D(tS,uv+N.xy*.135,1.).b);
        vec3 R=room(reflect(-V,N),1.5),T=room(refract(-V,N,.76),3.);vec2 e=abs(vP.xy)/uB.xy*2.;float rim=max(smoothstep(.80,1.,e.x),smoothstep(.90,1.,e.y));
        float veil=smoothstep(.42,.85,n3(vP*vec3(.018,.010,.02)+4.)*.6+n3(vP*vec3(.06,.03,.06))*.4);float bub=smoothstep(.80,.86,n3(vP*vec3(.34,.20,.3)))*veil;                                  // clouds and air bubbles frozen in
        vec3 k=texture2D(tC,vP.xy/uB.xy*vec2(.86,.94)+.5).rgb;float l=length(vP.xy/uB.yy),w=k.r*smoothstep(uCr*.62+.01,uCr*.52,l)*step(.001,uCr);vec2 t=(k.gb-.5)*2.;vec3 N2=normalize(N+vM*vec3(t*.6,0.));float pl=length(t)*smoothstep(uCr*.62+.01,uCr*.5,l)*step(.001,uCr);
        vec3 ice=vec3(.45,.72,.90);vec3 col=b*(1.2+.8*rim)+T*ice*(.10+.32*rim)+R*(f*1.1+.05)+ice*(veil*.085+bub*.14+rim*.050)*(1.+uL*7.)+vec3(.85,.95,1.)*w*(.55+uL*2.)+room(reflect(-V,N2),1.)*pl*.35;
        float al=clamp(.20+veil*.30+rim*.52+f*.7+w*.8+pl*.16+bub*.3,0.,.97);gl_FragColor=vec4(col,al);${OUT}}` }));
  block.renderOrder = 28; block.visible = false; phone.group.add(block);

  /* ---- frost that grows over the glass, and a crack where it was hit ---- */
  const gU = { tF: { value: tex.frost }, tC: { value: tex.crack }, tE: { value: tex.studio }, uF: { value: 0 }, uC: { value: new Vector4(0.5, 0.6, 9, 0) }, uAs: { value: phone.SH / phone.SW }, uL: { value: 0.35 }, uAll: { value: 1 } };
  const pane = new Mesh(phone.inner, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: gU, vertexShader: "varying vec2 vUv;varying vec3 vN;varying vec3 vT;varying vec3 vB;varying vec3 vV;void main(){vUv=uv;vec4 p=modelMatrix*vec4(position,1.);mat3 m=mat3(modelMatrix);vN=normalize(m*vec3(0.,0.,1.));vT=normalize(m*vec3(1.,0.,0.));vB=normalize(m*vec3(0.,1.,0.));vV=cameraPosition-p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",
    fragmentShader: `varying vec2 vUv;varying vec3 vN;varying vec3 vT;varying vec3 vB;varying vec3 vV;uniform sampler2D tF;uniform sampler2D tC;uniform sampler2D tE;uniform float uF;uniform vec4 uC;uniform float uAs;uniform float uL;uniform float uAll;${STUDIO}
      void main(){vec4 o=vec4(0.);
        if(uF>.001){vec2 e=vec2(1.6/560.,1.6/1162.);vec2 a=texture2D(tF,vUv).rg;vec2 ed=abs(vUv-.5)*2.;float g=clamp((uF*1.06-a.r)*16.,0.,1.)*max(uAll,smoothstep(.70,.94,max(ed.x*.985,ed.y)));if(g>0.){float hx=texture2D(tF,vUv+vec2(e.x,0.)).g-texture2D(tF,vUv-vec2(e.x,0.)).g,hy=texture2D(tF,vUv+vec2(0.,e.y)).g-texture2D(tF,vUv-vec2(0.,e.y)).g;
            vec3 N=normalize(vN*.42-vT*hx-vB*hy),V=normalize(vV);float h=a.g;vec3 r=room(reflect(-V,N),1.5),d=room(N,5.);float al=clamp(h*.92+.10,0.,.95)*g;float fr=exp(-pow((uF*1.06-a.r)/.012,2.));
            o=vec4(vec3(.80,.91,1.)*(uL*.55+d*1.1)*(.35+.65*h)+r*.32*h+vec3(.55,.80,1.)*fr*.5,al);}}
        if(uC.z<4.){vec2 d=(vUv-uC.xy)*vec2(1.,uAs);float c0=cos(uC.w),s0=sin(uC.w);d=mat2(c0,-s0,s0,c0)*d*(.86);vec2 u=d+.5;if(all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.)))){vec3 k=texture2D(tC,u).rgb;float reach=min(1.,uC.z*7.);float w=k.r*smoothstep(reach*.75+.02,reach*.62,length(d));vec2 t=(k.gb-.5)*2.;vec3 N=normalize(vN+(vT*t.x+vB*t.y)*.5),V=normalize(vV);
            float heal=1.-smoothstep(1.3,3.6,uC.z);vec3 r=room(reflect(-V,N),1.);float pl=clamp(length(t)*1.3,0.,1.);vec4 q=vec4(vec3(.92,.97,1.)*(uL+.55)*w+r*(.05+.4*pl),clamp(w*1.1+pl*.10,0.,1.))*heal;o=vec4(mix(o.rgb,q.rgb/max(q.a,.001),q.a),max(o.a,q.a));}}
        if(o.a<.004)discard;gl_FragColor=o;${OUT}}` }));
  pane.position.z = 3.05; pane.renderOrder = 10; pane.visible = false; phone.scr.add(pane);

  return {
    shatter, burst, pane, block, U, BX, BY, hurry(v) { hurry = v; },
    /* how far the cracks have run through the block (0..1) */
    cracks(v) { kU.uCr.value = v; },
    frost(v, all = 1) { gU.uF.value = v; gU.uAll.value = all; }, crack(u, v) { gU.uC.value.set(u, v, 0, R() * 6.28); }, light(v) { gU.uL.value = 0.5 + v * 1.5; U.uL.value.w = v; kU.uL.value = v; },
    step(dt, FY, k, ts = 1) { stepShards(dt * ts, FY, k); stepBoom(dt * (0.3 + 0.7 * ts), U.uL.value.w); if (gU.uC.value.z < 9) gU.uC.value.z += dt; pane.visible = gU.uF.value > 0.002 || gU.uC.value.z < 4; }
  };
}
