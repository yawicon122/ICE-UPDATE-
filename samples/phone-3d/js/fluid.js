/* A small, real fluid (Navier-Stokes on the graphics chip). Your finger pushes it, blasts push it, fire heats it and it rises.
   It only runs while something is moving in it. Screen space: x 0..1, y 0..1 (up); speeds are screen heights per second. */
import { WebGLRenderTarget, Scene, Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector4, HalfFloatType, LinearFilter } from "./three.min.js";

const VS = "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
  MAX = 14;
const SPL = `uniform int uN;uniform vec4 uS[${MAX}];uniform vec4 uC[${MAX}];uniform float uAsp;uniform float uRad;
  vec4 splats(vec2 u){vec4 o=vec4(0.);for(int i=0;i<${MAX};i++){if(i>=uN)break;vec2 d=(u-uS[i].xy)*vec2(uAsp,1.);o+=uC[i]*exp(-dot(d,d)/(uS[i].z*uS[i].z*uRad));}return o;}`;

export function createFluid({ renderer, bgCam, asp }) {
  const opt = { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false },
    mk = () => new WebGLRenderTarget(8, 8, opt);
  const dbl = () => {
    let a = mk(),
      b = mk();
    return {
      get r() {
        return a.texture;
      },
      get w() {
        return b;
      },
      get a() {
        return a;
      },
      swap() {
        const t = a;
        a = b;
        b = t;
      },
      size(w, h) {
        a.setSize(w, h);
        b.setSize(w, h);
      },
    };
  };
  const vel = dbl(),
    dye = dbl(),
    prs = dbl(),
    crl = mk(),
    dvg = mk(),
    px = new Vector2(),
    A = { value: asp };
  const scene = new Scene(),
    quad = new Mesh(new PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  scene.add(quad);
  const mat = (fs, u) =>
    new ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: { uPx: { value: px }, uAsp: A, ...u },
      vertexShader: VS,
      fragmentShader: "varying vec2 vUv;uniform vec2 uPx;" + fs,
    });
  const sS = Array.from({ length: MAX }, () => new Vector4()),
    sV = Array.from({ length: MAX }, () => new Vector4()),
    sD = Array.from({ length: MAX }, () => new Vector4());
  const NB = (t, c) =>
    `float L=texture2D(${t},vUv-vec2(uPx.x,0.)).${c},R=texture2D(${t},vUv+vec2(uPx.x,0.)).${c},B=texture2D(${t},vUv-vec2(0.,uPx.y)).${c},T=texture2D(${t},vUv+vec2(0.,uPx.y)).${c};`;
  const mC = mat(
    "uniform sampler2D tV;void main(){float L=texture2D(tV,vUv-vec2(uPx.x,0.)).y,R=texture2D(tV,vUv+vec2(uPx.x,0.)).y,B=texture2D(tV,vUv-vec2(0.,uPx.y)).x,T=texture2D(tV,vUv+vec2(0.,uPx.y)).x;gl_FragColor=vec4(.5*(R-L-T+B),0.,0.,1.);}",
    { tV: { value: null } },
  );
  const mV = mat(
    `uniform sampler2D tV;uniform sampler2D tC;uniform sampler2D tD;uniform float uDt;uniform vec3 uBu;uniform float uCu;uniform vec2 uUp;${SPL}
    void main(){vec2 c=vUv-uDt*texture2D(tV,vUv).xy/vec2(uAsp,1.);vec2 v=texture2D(tV,c).xy;${NB("tC", "x")}float C=texture2D(tC,vUv).x;
      vec2 f=vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+1e-4;f*=uCu*C;f.y*=-1.;v+=f*uDt;vec4 d=texture2D(tD,vUv);v+=uUp*(d.a*uBu.x+dot(d.rgb,vec3(.33))*uBu.y)*uDt;
      v=clamp(v/(1.+uBu.z*uDt)+splats(vUv).xy,-7.,7.);gl_FragColor=vec4(v,0.,1.);}`,
    {
      tV: { value: null },
      tC: { value: null },
      tD: { value: null },
      uDt: { value: 0 },
      uBu: { value: null },
      uCu: { value: 10 },
      uUp: { value: new Vector2(0, 1) },
      uN: { value: 0 },
      uS: { value: sS },
      uC: { value: sV },
      uRad: { value: 1 },
    },
  );
  const mD = mat(
    "uniform sampler2D tV;void main(){float L=texture2D(tV,vUv-vec2(uPx.x,0.)).x,R=texture2D(tV,vUv+vec2(uPx.x,0.)).x,B=texture2D(tV,vUv-vec2(0.,uPx.y)).y,T=texture2D(tV,vUv+vec2(0.,uPx.y)).y;gl_FragColor=vec4(.5*(R-L+T-B),0.,0.,1.);}",
    { tV: { value: null } },
  );
  const mP = mat(
    `uniform sampler2D tP;uniform sampler2D tD;uniform float uM;void main(){${NB("tP", "x")}gl_FragColor=vec4(((L+R+B+T)*uM-texture2D(tD,vUv).x)*.25,0.,0.,1.);}`,
    { tP: { value: null }, tD: { value: null }, uM: { value: 1 } },
  );
  const mG = mat(
    `uniform sampler2D tP;uniform sampler2D tV;void main(){${NB("tP", "x")}gl_FragColor=vec4(texture2D(tV,vUv).xy-vec2(R-L,T-B)*.9,0.,1.);}`,
    { tP: { value: null }, tV: { value: null } },
  );
  const mY = mat(
    `uniform sampler2D tV;uniform sampler2D tD;uniform float uDt;uniform vec2 uDs;${SPL}
    void main(){vec4 d=texture2D(tD,vUv-uDt*texture2D(tV,vUv).xy/vec2(uAsp,1.));d.rgb/=1.+uDs.x*uDt;d.a=max(0.,d.a/(1.+uDs.y*uDt)-uDt*.1);gl_FragColor=min(d+splats(vUv),vec4(3.5));}`,
    {
      tV: { value: null },
      tD: { value: null },
      uDt: { value: 0 },
      uDs: { value: new Vector2(1, 2.7) },
      uN: { value: 0 },
      uS: { value: sS },
      uC: { value: sD },
      uRad: { value: 1 },
    },
  );
  mV.uniforms.uBu.value = new Vector4(3.2, 0, 0.55);
  /* what you see: lit smoke, and heat turned into the colours of a real flame */
  const view = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      premultipliedAlpha: true,
      vertexShader: VS,
      uniforms: { tD: { value: null }, uPx: { value: new Vector2() }, uO: { value: 1 }, uH: { value: -1 }, uT: { value: 0 }, uAs: A },
      fragmentShader: `varying vec2 vUv;uniform sampler2D tD;uniform vec2 uPx;uniform float uO;uniform float uH;uniform float uT;uniform float uAs;
    float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
    void main(){vec2 u=vUv;if(uH>=0.)u.y=2.*uH-u.y;if(u.y>1.||u.y<0.)discard;vec4 d=texture2D(tD,u);float s=d.r+d.g+d.b+d.a;if(s<.004)discard;
      vec3 w=vec3(.34);float l0=dot(d.rgb,w),l=dot(texture2D(tD,u-vec2(uPx.x,0.)).rgb,w),r=dot(texture2D(tD,u+vec2(uPx.x,0.)).rgb,w),b=dot(texture2D(tD,u-vec2(0.,uPx.y)).rgb,w),t=dot(texture2D(tD,u+vec2(0.,uPx.y)).rgb,w);
      vec3 n=normalize(vec3(l-r,b-t,.16));float lit=clamp(dot(n,normalize(vec3(-.4,.6,.7)))*1.15,.35,1.25);
      float h=d.a;if(h>.02){vec2 q=u*vec2(uAs,1.)*9.+n.xy*.8-vec2(0.,uT*2.6);float tb=vn(q+vn(q*1.7+uT)*1.3)*.62+vn(q*2.7-vec2(0.,uT*2.))*.38;h=min(h*(.34+1.32*tb*tb+.35*tb),2.5);}vec3 f=vec3(.5,.028,.002)*smoothstep(.02,.3,h)+vec3(.62,.17,.008)*smoothstep(.22,.85,h)+vec3(.3,.34,.05)*smoothstep(.85,2.,h)+vec3(.14,.3,.24)*smoothstep(2.1,3.4,h);float al=clamp(.82*smoothstep(.06,.8,h)+.3*min(1.,l0*1.2),0.,.88);
      vec3 m=d.rgb/(1.+.55*max(d.r,max(d.g,d.b)))*(1.-.86*smoothstep(.05,.5,h));                 // mist cannot live inside a flame, so ice and fire stay two clean colours
      gl_FragColor=vec4((m*m*.6+m*.22)*lit*uO+f*uO,al*uO);}`,
    }),
  );
  view.frustumCulled = false;
  view.renderOrder = 48;
  view.visible = false;

  const Q = [];
  let act = 0,
    on = true,
    simH = 128,
    dyeH = 400,
    dirty = false;
  function size(a, q = 1) {
    A.value = a;
    simH = Math.round(128 * q);
    dyeH = Math.round(420 * q);
    const c = (h, m) => Math.max(m, Math.round(h * a));
    vel.size(c(simH, 40), simH);
    prs.size(c(simH, 40), simH);
    crl.setSize(c(simH, 40), simH);
    dvg.setSize(c(simH, 40), simH);
    dye.size(c(dyeH, 120), dyeH);
    view.material.uniforms.uPx.value.set(1.5 / dye.a.width, 1.5 / dye.a.height);
    act = 0;
  }
  size(asp);
  const run = (m, target) => {
    quad.material = m;
    renderer.setRenderTarget(target);
    renderer.render(scene, bgCam);
  };
  /* push the fluid at (x, y) with speed (vx, vy) and drop colour [r, g, b] and heat into it */
  function add(x, y, vx, vy, c, heat = 0, rad = 0.035) {
    if (!on) return;
    if (Q.length >= MAX * 2) Q.shift();
    Q.push([x, y, vx, vy, c, heat, rad]);
  }
  function blast(x, y, power, c, heat = 0, n = 8, rad = 0.05) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + Math.random() * 0.5;
      add(
        x + (Math.cos(a) * rad * 0.5) / A.value,
        y + Math.sin(a) * rad * 0.5,
        Math.cos(a) * power,
        Math.sin(a) * power,
        Array.isArray(c[0]) ? c[i % c.length] : c,
        heat,
        rad,
      );
    }
  }
  function step(dt) {
    if (!on) {
      view.visible = false;
      return;
    }
    const n = Math.min(MAX, Q.length);
    if (n) act = 1;
    else act -= dt * 0.22;
    if (act <= 0) {
      if (dirty) {
        dirty = false;
        const ca = renderer.getClearAlpha();
        renderer.setClearAlpha(0);
        [vel, dye, prs].forEach((d) => {
          for (let i = 0; i < 2; i++) {
            renderer.setRenderTarget(d.w);
            renderer.clear();
            d.swap();
          }
        });
        renderer.setClearAlpha(ca);
        renderer.setRenderTarget(null);
      }
      view.visible = false;
      return;
    }
    dirty = true;
    dt = Math.min(0.033, Math.max(0.006, dt));
    for (let i = 0; i < n; i++) {
      const [x, y, vx, vy, c, h, r] = Q.shift();
      sS[i].set(x, y, r, 0);
      sV[i].set(vx, vy, 0, 0);
      sD[i].set(c[0], c[1], c[2], h);
    }
    const old = renderer.getRenderTarget(),
      ac = renderer.autoClear;
    renderer.autoClear = false;
    px.set(1 / vel.a.width, 1 / vel.a.height);
    mC.uniforms.tV.value = vel.r;
    run(mC, crl);
    let u = mV.uniforms;
    u.tV.value = vel.r;
    u.tC.value = crl.texture;
    u.tD.value = dye.r;
    u.uDt.value = dt;
    u.uN.value = n;
    run(mV, vel.w);
    vel.swap();
    mD.uniforms.tV.value = vel.r;
    run(mD, dvg);
    u = mP.uniforms;
    u.tD.value = dvg.texture;
    for (let i = 0; i < (simH < 100 ? 5 : 9); i++) {
      u.uM.value = i ? 1 : 0.8;
      u.tP.value = prs.r;
      run(mP, prs.w);
      prs.swap();
    }
    mG.uniforms.tP.value = prs.r;
    mG.uniforms.tV.value = vel.r;
    run(mG, vel.w);
    vel.swap();
    u = mY.uniforms;
    u.tV.value = vel.r;
    u.tD.value = dye.r;
    u.uDt.value = dt;
    u.uN.value = n;
    run(mY, dye.w);
    dye.swap();
    renderer.setRenderTarget(old);
    renderer.autoClear = ac;
    view.visible = true;
    view.material.uniforms.uT.value = (view.material.uniforms.uT.value + dt) % 500;
    view.material.uniforms.tD.value = dye.r;
    view.material.uniforms.uO.value = Math.min(1, act * 3);
  }
  return {
    add,
    blast,
    step,
    size,
    view,
    get vel() {
      return vel.r;
    },
    get dye() {
      return dye.r;
    },
    get active() {
      return on && act > 0;
    },
    set on(v) {
      on = v;
      if (!v) {
        act = 0;
        view.visible = false;
      }
    },
    get on() {
      return on;
    },
    up(x, y) {
      mV.uniforms.uUp.value.set(x, y);
    }, // which way is up for flames and smoke
    mood(buoyHeat, buoySmoke, fade) {
      mV.uniforms.uBu.value.set(buoyHeat, buoySmoke, 0.55);
      mY.uniforms.uDs.value.x = fade;
    },
  };
}
