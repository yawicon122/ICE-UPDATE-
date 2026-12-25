/* How the finished picture is made.
   Strong phones: the scene is drawn with a very wide range of light first, then it gets a soft camera glow and film colours.
   Weak phones: everything goes straight to the screen (cheaper, and the edges are still smooth). */
import { WebGLRenderTarget, Scene, Mesh, PlaneGeometry, OrthographicCamera, ShaderMaterial, Vector2, Vector4, HalfFloatType, LinearFilter, ACESFilmicToneMapping, NoToneMapping } from "./three.min.js";

const VS = "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";
const DOWN = `varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float uFirst;
  vec3 g(vec2 o){vec3 c=texture2D(t,vUv+o*px).rgb;return c.r+c.g+c.b<1e4?clamp(c,0.,60.):vec3(0.);}                                      // a broken pixel must never spread
  void main(){vec3 a=g(vec2(-1.,-1.)),b=g(vec2(1.,-1.)),c=g(vec2(-1.,1.)),d=g(vec2(1.,1.)),e=g(vec2(0.));
    if(uFirst>.5){vec4 w=vec4(dot(a,vec3(.3)),dot(b,vec3(.3)),dot(c,vec3(.3)),dot(d,vec3(.3)));w=1./(1.+w);float we=1./(1.+dot(e,vec3(.3)));                     // one hot pixel must not flicker
      vec3 s=(a*w.x+b*w.y+c*w.z+d*w.w+e*we*2.)/(dot(w,vec4(1.))+we*2.);gl_FragColor=vec4(max(s-.55,0.)*1.05+s*.045,1.);}
    else gl_FragColor=vec4((a+b+c+d)*.125+e*.5,1.);}`;
const UP = `varying vec2 vUv;uniform sampler2D t;uniform sampler2D t2;uniform vec2 px;uniform float uMix;
  void main(){vec3 s=texture2D(t,vUv+vec2(-2.,0.)*px).rgb+texture2D(t,vUv+vec2(2.,0.)*px).rgb+texture2D(t,vUv+vec2(0.,-2.)*px).rgb+texture2D(t,vUv+vec2(0.,2.)*px).rgb
      +2.*(texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb);
    gl_FragColor=vec4(texture2D(t2,vUv).rgb+s/12.*uMix,1.);}`;
const LAST = `varying vec2 vUv;uniform sampler2D t;uniform sampler2D tB;uniform float uB;uniform float uEx;uniform float uT;uniform float uAsp;uniform vec4 uSW;uniform vec2 uPx;uniform float uSh;uniform float uGr;
  vec3 fit(vec3 v){vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return a/b;}
  vec3 film(vec3 c){const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(B*fit(A*(c*uEx/.6)),0.,1.);}
  void main(){vec2 uv=vUv;
    if(uSW.w>.001){vec2 as=vec2(uAsp,1.),q=(vUv-uSW.xy)*as;float r=length(q),x=(r-uSW.z)/(.035+uSW.z*.07),e=exp(-x*x)*uSW.w;uv-=q/max(r,1e-3)/as*e*x*.045;uv=clamp(uv,.001,.999);}   // the blast pushes the air: the picture bends for a moment
    vec3 c=texture2D(t,uv).rgb;if(!(c.r+c.g+c.b<1e5))c=vec3(0.);
    if(uSh>.0){vec3 s=min(texture2D(t,uv+vec2(uPx.x,0.)).rgb,8.)+min(texture2D(t,uv-vec2(uPx.x,0.)).rgb,8.)+min(texture2D(t,uv+vec2(0.,uPx.y)).rgb,8.)+min(texture2D(t,uv-vec2(0.,uPx.y)).rgb,8.);s*=.25;vec3 e=min(c,8.)-s;float g=.12+dot(c+s,vec3(.4));c=max(c+e*uSh*clamp(1.6/(1.+g),0.,1.),min(c,s)*.6);}                     // fine edges a little crisper, without halos
    c+=texture2D(tB,uv).rgb*uB;
    vec2 d=vUv-.5;c*=1.-dot(d,d)*.42;c=film(c);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
    float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT*.37),vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)*uGr,1.);}`;

export function createPost({ renderer, scene, camera, level }) {
  const direct = level <= 1;
  const cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1), qs = new Scene(), quad = new Mesh(new PlaneGeometry(2, 2));
  quad.frustumCulled = false; qs.add(quad);
  const st = { ex: 1, glow: 1, shock: new Vector4(0.5, 0.5, 0, 0), bloomOn: true, sharp: 0.3, grain: 0.011 };
  renderer.toneMapping = direct ? ACESFilmicToneMapping : NoToneMapping;
  if (direct) return { st, direct, resize() {}, setSamples() {}, render() { renderer.toneMappingExposure = st.ex; renderer.setRenderTarget(null); renderer.render(scene, camera); } };

  const N = 5, half = { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false };
  let main = null, samples = level > 2 ? 4 : 2, W = 8, H = 8;
  const dn = Array.from({ length: N }, () => new WebGLRenderTarget(4, 4, half)), up = Array.from({ length: N - 1 }, () => new WebGLRenderTarget(4, 4, half));
  const mat = (fs, u) => new ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, vertexShader: VS, fragmentShader: fs, uniforms: u });
  const mD = mat(DOWN, { t: { value: null }, px: { value: new Vector2() }, uFirst: { value: 0 } }), mU = mat(UP, { t: { value: null }, t2: { value: null }, px: { value: new Vector2() }, uMix: { value: 1 } });
  const mL = mat(LAST, { t: { value: null }, tB: { value: null }, uB: { value: 0.1 }, uEx: { value: 1 }, uT: { value: 0 }, uAsp: { value: 1 }, uSW: { value: st.shock }, uPx: { value: new Vector2() }, uSh: { value: 0 }, uGr: { value: 0.011 } });
  const make = () => { if (main) main.dispose(); main = new WebGLRenderTarget(W, H, { type: HalfFloatType, samples }); };
  const run = (m, to) => { quad.material = m; renderer.setRenderTarget(to); renderer.render(qs, cam); };
  return {
    st, direct, main: () => main,
    resize(w, h) {
      W = Math.max(2, Math.round(w)); H = Math.max(2, Math.round(h)); make(); mL.uniforms.uAsp.value = W / H; mL.uniforms.uPx.value.set(1 / W, 1 / H);
      let a = W, b = H; dn.forEach((t, i) => { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); t.setSize(a, b); if (i < N - 1) up[i].setSize(a, b); });
    },
    setSamples(n) { if (samples !== n) { samples = n; make(); } },
    render(t) {
      const ac = renderer.autoClear; renderer.autoClear = true;
      renderer.setRenderTarget(main); renderer.render(scene, camera);
      let src = main;
      if (st.bloomOn) {
        dn.forEach((d, i) => { mD.uniforms.t.value = src.texture; mD.uniforms.px.value.set(1 / src.width, 1 / src.height); mD.uniforms.uFirst.value = i ? 0 : 1; run(mD, d); src = d; });
        for (let i = N - 2; i >= 0; i--) { mU.uniforms.t.value = src.texture; mU.uniforms.t2.value = dn[i].texture; mU.uniforms.px.value.set(0.5 / src.width, 0.5 / src.height); mU.uniforms.uMix.value = 0.92; run(mU, up[i]); src = up[i]; }
      }
      mL.uniforms.t.value = main.texture; mL.uniforms.tB.value = src.texture; mL.uniforms.uB.value = st.bloomOn ? 0.085 * st.glow : 0; mL.uniforms.uEx.value = st.ex; mL.uniforms.uT.value = t % 100; mL.uniforms.uSh.value = st.sharp; mL.uniforms.uGr.value = st.grain;
      run(mL, null); renderer.autoClear = ac;
    }
  };
}
