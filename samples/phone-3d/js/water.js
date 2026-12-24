/* Real waves: the water in front of the phone is a grid of heights that push each other. It also remembers where it froze (blue)
   and where a power touched it (alpha). The floor shader in fx2.js reads it. */
import { WebGLRenderTarget, Scene, Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector4, HalfFloatType, LinearFilter } from "./three.min.js";
const M = 12;
export function createWater({ renderer, bgCam }) {
  const mk = () => new WebGLRenderTarget(8, 8, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
  let a = mk(),
    b = mk(),
    acc = 0,
    on = true;
  const Q = [],
    uD = Array.from({ length: M }, () => new Vector4()),
    uE = Array.from({ length: M }, () => new Vector4());
  const U = {
    tS: { value: null },
    uPx: { value: new Vector2() },
    uB: { value: new Vector4(0, 0, 1, 1) },
    uD: { value: uD },
    uE: { value: uE },
    uN: { value: 0 },
    uM: { value: 0.001 },
    uCell: { value: 4 },
    uKeep: { value: 0.994 },
    uSd: { value: 0 },
  };
  const mat = new ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: U,
    vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `varying vec2 vUv;uniform sampler2D tS;uniform vec2 uPx;uniform vec4 uB;uniform vec4 uD[${M}];uniform vec4 uE[${M}];uniform int uN;uniform float uM;uniform float uCell;uniform float uKeep;uniform float uSd;
    float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    void main(){vec2 P=uB.xy+vUv*uB.zw;vec4 s=texture2D(tS,vUv),l=texture2D(tS,vUv-vec2(uPx.x,0.)),r=texture2D(tS,vUv+vec2(uPx.x,0.)),d=texture2D(tS,vUv-vec2(0.,uPx.y)),t=texture2D(tS,vUv+vec2(0.,uPx.y));
      float ic=smoothstep(0.,.2,s.b);float v=(s.g+((l.r+r.r+d.r+t.r)*.25-s.r)*.92)*(.989-.3*ic);float h=(s.r+v)*(.9985-.15*ic);
      float go=step(.5,h2(floor(vUv/uPx)*.0173+uSd));float z=max(s.b,go*max(max(l.b,r.b),max(d.b,t.b))-.010-.05*h2(floor(P/(uCell*2.6)))-.2*min(1.,s.a));z=max(0.,z-uM-.012*min(1.,s.a));                                        // ice runs outwards with a ragged edge, then melts back
      float q=mix(s.a,(l.a+r.a+d.a+t.a)*.25,.4)*uKeep;
      for(int i=0;i<${M};i++){if(i>=uN)break;vec2 e=P-uD[i].xy;float g=exp(-dot(e,e)/(uD[i].z*uD[i].z));h-=uD[i].w*g;z=max(z,uE[i].x*step(.45,g));q=max(q,uE[i].y*g);z*=1.-uE[i].z*g;}
      vec2 ed=min(vUv,1.-vUv);h*=mix(.9,1.,smoothstep(0.,.06,min(ed.x,ed.y)));gl_FragColor=vec4(clamp(h,-6.,6.),clamp(v,-6.,6.),min(z,2.),min(q,2.));}`,
  });
  const scene = new Scene(),
    quad = new Mesh(new PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;
  scene.add(quad);
  /* the patch of water that is simulated, in world units */
  function build(k, hx) {
    const x0 = -hx,
      z0 = -720 * k,
      sx = 2 * hx,
      sz = 1250 * k,
      c = 4.4 * k;
    const nx = Math.min(420, Math.round(sx / c)),
      nz = Math.round(sz / c);
    a.setSize(nx, nz);
    b.setSize(nx, nz);
    U.uPx.value.set(1 / nx, 1 / nz);
    U.uB.value.set(x0, z0, sx, sz);
    U.uCell.value = c;
    clear();
  }
  function clear() {
    const o = renderer.getRenderTarget(),
      ca = renderer.getClearAlpha();
    renderer.setClearAlpha(0);
    [a, b].forEach((t) => {
      renderer.setRenderTarget(t);
      renderer.clear();
    });
    renderer.setClearAlpha(ca);
    renderer.setRenderTarget(o);
  }
  /* press the water at (x, z): how wide, how deep; and freeze it, mark it, or thaw it there */
  function drop(x, z, r, amp, ice = 0, mark = 0, thaw = 0) {
    if (!on) return;
    if (Q.length > 40) Q.shift();
    Q.push([x, z, r, amp, ice, mark, thaw]);
  }
  function step(dt) {
    if (!on) return;
    acc = Math.min(acc + dt, 1 / 30);
    const old = renderer.getRenderTarget(),
      ac = renderer.autoClear;
    renderer.autoClear = false;
    while (acc >= 1 / 125) {
      acc -= 1 / 120;
      const n = Math.min(M, Q.length);
      for (let i = 0; i < n; i++) {
        const [x, z, r, w, ice, mk2, th] = Q.shift();
        uD[i].set(x, z, r, w);
        uE[i].set(ice, mk2, th, 0);
      }
      U.uSd.value = Math.random() * 7;
      U.uN.value = n;
      U.tS.value = a.texture;
      renderer.setRenderTarget(b);
      renderer.render(scene, bgCam);
      const t = a;
      a = b;
      b = t;
    }
    renderer.setRenderTarget(old);
    renderer.autoClear = ac;
  }
  return {
    build,
    drop,
    step,
    clear,
    get tex() {
      return a.texture;
    },
    box: U.uB.value,
    px: U.uPx.value,
    melt(v) {
      U.uM.value = v;
    },
    get on() {
      return on;
    },
    set on(v) {
      on = v;
    },
  };
}
