/* Phone page, next-level layer: a living sky, particles that change shape with the story, ribbons of light, and an edge light around the phone.
   Everything here is driven by one smooth number (the story stage, 0..6), so it runs backwards and forwards with the scroll without jumps.
   The camera never moves for any of it. */
import {
  WebGLRenderTarget, Scene, Mesh, Points, PlaneGeometry, BufferGeometry, Float32BufferAttribute, ShaderMaterial, Color, Vector2, Vector3,
  HalfFloatType, LinearFilter, AdditiveBlending, DoubleSide
} from "three";

const TAU = Math.PI * 2;
// colours for each part: start, spin, alerts, inside, 3D gold, brokers, join
const MOOD = [
  ["#7a5cff", "#22d3ee", "#ff5fc4"], ["#2f7bff", "#35f0ff", "#8f6bff"], ["#d445ff", "#6a5cff", "#37d6ff"], ["#0fd6b0", "#2f8bff", "#7dffcf"],
  ["#ffb02e", "#ff6a3d", "#ffe08a"], ["#3d6bff", "#ffc45a", "#5ee7ff"], ["#58d8ff", "#9a8cff", "#eaf8ff"]
].map(m => m.map(c => new Color(c)));
// the three light ribbons in each part: radius, height, turns, tilt, wave, brightness, lift
const RIB = [
  { R: 1.0, h: 0, n: 1, x: 1, w: .05, o: .9, y: 0 }, { R: .82, h: .62, n: 2.6, x: 0, w: 0, o: 1.1, y: 0 }, { R: 1.05, h: .1, n: 1, x: .35, w: .2, o: .55, y: -.12 },
  { R: 1.2, h: .55, n: 1.4, x: .1, w: .06, o: .5, y: 0 }, { R: 1.15, h: .05, n: 1, x: .08, w: .05, o: .8, y: -.3 }, { R: 1.45, h: .3, n: 1.2, x: .2, w: .08, o: .5, y: .05 },
  { R: 1.05, h: .7, n: 2, x: 0, w: .04, o: .9, y: .04 }
];

export const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
  float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}`;

/* full-size background: the soft sky (drawn small, see below) + crisp stars, shooting stars, the glowing edge of a planet, a ripple where you tap */
export const SKY_TOP = `uniform vec2 uV;uniform float uT;uniform float uA;uniform vec3 uK;uniform sampler2D tSky;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;uniform float uP;uniform float uH;uniform vec2 uSun;
  float hash(float n){return fract(sin(n)*43758.5453);}
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  float stars(vec2 p,float sc,float dens,float t){vec2 g=p*sc,i=floor(g),f=fract(g)-.5;float r=h2(i);if(r>dens)return 0.;vec2 o=vec2(h2(i+3.1),h2(i+7.7))-.5;float d=length(f-o*.7);
    float tw=.55+.45*sin(t*(.6+2.*h2(i+1.7))+r*400.);return smoothstep(.075,0.,d)*tw*(.35+.65*h2(i+5.));}
  void main(){vec2 uv=gl_FragCoord.xy/uV;if(uH>=0.)uv.y=2.*uH-uv.y;float a=uV.x/uV.y;vec2 p=uv*vec2(a,1.);
    vec3 col=texture2D(tSky,uv).rgb;float up=smoothstep(.42,.62,uv.y);
    vec2 pc=vec2(a*.5,-.02);float R=.72,d=length(p-pc)-R;                       // the planet behind the phone
    float inside=smoothstep(.002,-.004,d);
    vec2 sp=p+vec2(uT*.0025,0.);
    float st=stars(sp,26.,.16,uT)+stars(sp*1.0+3.,44.,.14,uT)*.7+stars(p+vec2(uT*.006,uT*.001)+9.,15.,.1,uT)*1.3;
    col+=mix(vec3(.8,.88,1.),uC2,.25)*st*up*(1.-inside)*.9;
    col*=mix(1.,.3,inside*up);
    if(inside>0.&&uv.y>.4){vec2 q=(p-pc)/R;float z=sqrt(max(0.,1.-dot(q,q)));vec2 ll=vec2(atan(q.x,z)+uT*.012,asin(clamp(q.y,-1.,1.)))*vec2(1.,1.25);          // the night side: cities, roads and thin clouds, slowly turning
      float land=smoothstep(.42,.6,vn(ll*4.+3.)*.7+vn(ll*11.)*.3);float cl=smoothstep(.5,.85,vn(ll*13.+7.))*land;
      float dots=pow(vn(ll*150.),5.)*1.8+pow(vn(ll*70.+9.),7.)*1.2;float road=smoothstep(.03,0.,abs(vn(ll*17.+2.)-.5))*.16*land;
      float fade=smoothstep(.02,.35,z)*inside;col+=vec3(1.,.72,.36)*(dots*cl*1.15+road*(.5+cl))*fade*up;
      col+=mix(uC1,vec3(.7,.8,1.),.4)*smoothstep(.5,.9,vn(ll*vec2(6.,15.)+uT*.01)*.65+vn(ll*vec2(14.,34.))*.35)*.09*fade*up;}
    float sx=mix(-.32,.32,uP)*a*1.5;vec2 sun=pc+R*normalize(vec2(sx,1.));float sd=length(p-sun);   // sunrise that travels along the edge as you scroll
    float rim=exp(-abs(d)*(d>0.?16.:85.));float line=exp(-abs(d)*420.);
    float sg=exp(-sd*sd*26.);
    col+=mix(uC1,uC2,.5+.5*sin(p.x*7.+uT*.15))*rim*up*(.16+.3*sg);
    col+=mix(uC2,vec3(1.),.6)*line*up*(.12+.75*sg);
    col+=mix(uC3,vec3(1.),.35)*exp(-sd*sd*420.)*.45*up+vec3(1.,.97,.92)*exp(-sd*sd*5200.)*1.1*up*smoothstep(-.012,.004,d);
    for(int i=0;i<3;i++){float fi=float(i);float per=3.6+fi*2.1;float cyc=floor((uT+fi*1.9)/per);float ph=fract((uT+fi*1.9)/per);
      if(ph<.24){float q=ph/.24;vec2 s0=vec2((-.1+.8*hash(cyc*7.1+fi))*a,.72+.27*hash(cyc*3.7+fi));vec2 dir=normalize(vec2(1.,-.35-.35*hash(cyc*1.3+fi)));
        vec2 head=s0+dir*q*.62*a;vec2 rel=p-head;float along=dot(rel,-dir);float perp=length(rel+dir*along);
        col+=mix(vec3(.9,.95,1.),uC2,.3)*step(0.,along)*exp(-along*10.)*exp(-perp*perp*420000.)*sin(3.1416*q)*1.3*(1.-inside);}}
    if(uK.z<1.4){vec2 tp=vec2(uK.x*a,uK.y);float dr=length(p-tp);float w=exp(-pow((dr-uK.z*.6)*24.,2.))+.5*exp(-pow((dr-uK.z*.42)*30.,2.));col+=uC2*w*(1.-uK.z/1.4)*.4;}
    gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}`;

const SKY = `uniform vec2 uV;uniform float uT;uniform float uA;uniform float uE;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;${NOISE}
  void main(){vec2 uv=gl_FragCoord.xy/uV;float a=uV.x/uV.y;vec2 p=uv*vec2(a,1.);
    vec3 col=mix(vec3(.012,.013,.03),vec3(.02,.018,.05),uv.y);
    vec2 q=vec2(fbm(p*2.2+uT*.02),fbm(p*2.2+vec2(5.2,1.3)-uT*.017));
    vec2 r=vec2(fbm(p*2.4+q*2.+vec2(1.7,9.2)+uT*.03),fbm(p*2.4+q*2.+vec2(8.3,2.8)-uT*.025));
    float f=fbm(p*2.3+r*2.2);
    float neb=smoothstep(.36,.86,f);
    col+=mix(uC1,uC2,clamp(r.x*1.7-.35,0.,1.))*neb*(.34+.12*uA);
    col+=uC3*pow(smoothstep(.45,.95,r.y*f*2.),2.)*.26;
    for(int i=0;i<2;i++){float fi=float(i);                                     // aurora curtains
      float bx=p.x*(2.6+fi)+uT*(.05+.03*fi)+fi*4.;float base=.7+.07*fi+.11*(vn(vec2(bx,uT*.06+fi*3.))-.5)*2.;
      float y=uv.y-base;float ray=.45+.55*vn(vec2(p.x*(26.+fi*12.)+vn(vec2(bx*2.,uT*.1))*5.,uT*.35+fi));
      float cur=smoothstep(-.012,.03,y)*exp(-max(y,0.)*(6.5+2.*fi))*ray;
      col+=mix(uC2,uC1,clamp(y*5.,0.,1.))*cur*(.36-.1*fi)*(.75+.25*sin(uT*.3+p.x*4.));}
    vec2 c=p-vec2(a*.5,.55);col+=uC1*exp(-dot(c,c)*6.)*(.1+uA*.1);
    col*=smoothstep(-.1,.55,uv.y)*.85+.15;
    gl_FragColor=vec4(col*uE,1.);}`;

export function createFX({ renderer, bgCam, still }) {
  const c1 = new Color(), c2 = new Color(), c3 = new Color(), cU = { uC1: { value: c1 }, uC2: { value: c2 }, uC3: { value: c3 } };
  // the soft clouds and aurora are blurry anyway, so they are drawn at about a third of the size: rich look, small cost
  const rt = new WebGLRenderTarget(8, 8, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
  const skyU = { uV: { value: new Vector2(8, 8) }, uT: { value: 0 }, uA: { value: 0 }, uE: { value: 1 }, ...cU }, skyScene = new Scene();
  skyScene.add(new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: skyU, depthTest: false, depthWrite: false, vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: SKY })));
  const bgExtra = { tSky: { value: rt.texture }, uP: { value: 0 }, uH: { value: -1 }, uSun: { value: new Vector2() }, ...cU };

  let pts = null, ribs = [], edge = null, shapes = [], curI = -1, N = 0, flow = 0, dim = null, tick = 0;

  const PV = `attribute vec3 pA;attribute vec3 pB;attribute vec4 rnd;uniform float uF;uniform float uT;uniform float uD;uniform vec4 uRA;uniform vec4 uRB;uniform float uI;uniform float uO;uniform vec3 uFg;uniform float uFS;uniform float uAt;uniform float uK;uniform float uCy;
    uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec3 vC;varying float vA;
    vec3 rot(vec3 p,vec4 r){float c=cos(r.x),s=sin(r.x);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(r.y);s=sin(r.y);p.xy=mat2(c,-s,s,c)*p.xy;c=cos(r.z);s=sin(r.z);p.yz=mat2(c,-s,s,c)*p.yz;
      p.y+=r.w*(sin(p.x*.02/uK+uT*1.6)+sin(p.z*.026/uK-uT*1.2)+.6*sin((p.x+p.z)*.045/uK+uT*2.1))*13.*uK;return p;}
    void main(){float u=clamp((uF-rnd.x*.4)/.6,0.,1.);u=u*u*u*(u*(u*6.-15.)+10.);
      vec3 a=rot(pA,uRA),b=rot(pB,uRB);float m=sin(3.14159*u);
      vec3 p=mix(a,b,u);float an=rnd.y*6.283+u*4.;p+=vec3(cos(an),sin(an*1.3),sin(an))*m*(30.+70.*rnd.z)*uK;    // on the way, each one takes its own curved path
      p+=vec3(sin(uT*.7+rnd.y*40.),cos(uT*.6+rnd.z*40.),sin(uT*.5+rnd.w*40.))*2.6*uK;
      p*=uI;p.y+=uCy;
      vec4 w=modelMatrix*vec4(p,1.);vec3 d=w.xyz-uFg;float dl=length(d);w.xyz+=normalize(d+.001)*exp(-dl*dl/(5200.*uK*uK))*46.*uK*uFS;
      if(uAt>0.){float at=uAt*exp(-dl/(210.*uK));float g=at*3.4,c=cos(g),s=sin(g);d.xy=mat2(c,-s,s,c)*d.xy;w.xyz=uFg+d*(1.-at*.9);}
      vec4 mv=viewMatrix*w;gl_Position=projectionMatrix*mv;
      float tw=.6+.4*sin(uT*(1.+3.*rnd.z)+rnd.w*50.);
      float sz=(2.6+5.2*rnd.w*rnd.w*rnd.w)*uK*uD*(1000./-mv.z)*(1.+m*.4);gl_PointSize=clamp(sz,2.,30.);
      vC=mix(mix(uC1,uC2,rnd.z),mix(uC3,vec3(1.),.5),step(.86,rnd.y));vC*=1.5+m*.8;
      vA=uO*tw*mix(1.,.4,smoothstep(20.*uK,90.*uK,w.z))*(.45+.55*rnd.w);}`;
  const PF = "varying vec3 vC;varying float vA;void main(){float r=length(gl_PointCoord-.5)*2.;float g=max(0.,1.-r);g=g*g;gl_FragColor=vec4(vC*(g*1.3+smoothstep(.55,0.,r)*.9)*vA,g*vA);}";
  const RV = `attribute vec2 st;uniform float uT;uniform float uPh;uniform float uW;uniform float uR;uniform float uH;uniform float uN;uniform float uX;uniform float uWv;uniform float uCy;uniform float uG;varying vec2 vS;varying float vZ;
    vec3 path(float s){float th=(s-.5)*6.28318*uN*uG+uPh+uT;vec3 p=vec3(sin(th)*uR,(s-.5)*2.*uH+uWv*sin(th*3.+uT*1.7),cos(th)*uR*.85);
      float tx=uX*(.42+.16*sin(uPh*1.7)),tz=uX*(uPh-2.1)*.42;float c=cos(tx),q=sin(tx);p.yz=mat2(c,-q,q,c)*p.yz;c=cos(tz);q=sin(tz);p.xy=mat2(c,-q,q,c)*p.xy;p.y+=uCy;return p;}
    void main(){float s=st.x;vec4 a=modelViewMatrix*vec4(path(s),1.),b=modelViewMatrix*vec4(path(s+.004),1.);vec2 d=b.xy/-b.z-a.xy/-a.z;d/=max(length(d),1e-6);
      a.xy+=vec2(-d.y,d.x)*st.y*uW*(.3+.7*sin(3.14159*s));vS=st;vZ=a.z;gl_Position=projectionMatrix*a;}`;
  const RF = `uniform float uO;uniform float uT2;uniform float uPh;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec2 vS;
    void main(){float e=abs(vS.y),s=vS.x;float ends=smoothstep(0.,.14,s)*smoothstep(1.,.86,s);
      float run=pow(fract(s*1.5-uT2*.3+uPh*.37),5.);float core=exp(-e*e*60.),soft=pow(max(0.,1.-e),3.);
      vec3 c=mix(uC1,uC2,.5+.5*sin(s*7.+uT2*.6+uPh*2.));c=mix(c,uC3,run*.5);
      vec3 col=c*soft*(.16+run*.5)+mix(c,vec3(1.),.55)*core*(.22+run*1.7);gl_FragColor=vec4(col*ends*uO,1.);}`;
  const EF = `uniform float uT;uniform float uO;uniform vec2 uB;uniform float uR;uniform float uK;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uC3;varying vec2 vP;
    void main(){vec2 q=abs(vP)-uB+uR;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uR;if(d<-6.*uK)discard;float a=atan(vP.y*.62,vP.x);
      float w=.5+.5*sin(a*2.-uT*1.5),v=.5+.5*sin(a*3.+uT*1.1+1.);float br=.4+.6*pow(.5+.5*sin(a-uT*1.9),2.);
      vec3 c=mix(mix(uC1,uC2,w),uC3,v*.6);float dd=max(d,0.)/uK;
      float g=exp(-dd*.42)*.9+exp(-dd*.085)*.3*(.7+.3*sin(a*5.+uT*2.));g*=smoothstep(66.,30.,dd);gl_FragColor=vec4(c*g*br*uO,1.);}`;

  /* the shapes the particles take, one per part of the story */
  function makeShapes(n, { PW, PH, k, floorY }) {
    const R = Math.random, out = [], put = f => { const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const q = f(i, i / n); a[i * 3] = q[0]; a[i * 3 + 1] = q[1]; a[i * 3 + 2] = q[2]; } out.push(new Float32BufferAttribute(a, 3)); };
    const g = () => (R() + R() + R() - 1.5) / 1.5;
    put(() => { const r = PW * (.7 + 1.7 * Math.pow(R(), .8)), th = (R() * 3 | 0) * TAU / 3 + r / PW * 1.9 + g() * .55; return [Math.cos(th) * r, g() * 26 * k * (2.4 - r / PW), Math.sin(th) * r]; });                    // a galaxy
    put((i, f) => { const s = i % 2, y = (f - .5) * PH * 1.7, th = f * TAU * 3 + s * Math.PI, rr = PW * .95; if (i % 9 === 0) { const u = R() * 2 - 1; return [Math.cos(th) * rr * u, y, Math.sin(th) * rr * u]; } return [Math.cos(th) * rr + g() * 7 * k, y + g() * 7 * k, Math.sin(th) * rr + g() * 7 * k]; });   // a double helix
    put((i, f) => { const y = 1 - 2 * f, r = Math.sqrt(1 - y * y), th = i * 2.39996, rr = PW * (i % 4 ? 1.18 : 1.5); return [Math.cos(th) * r * rr, y * rr * 1.25, Math.sin(th) * r * rr]; });               // a globe of signals
    put(() => { const X = PW * 1.25, Y = PH * .72, Z = PW * 1.1, s = v => (Math.round((R() * 2 - 1) * 3) / 3) * v, l = v => (R() * 2 - 1) * v, m = R() * 3 | 0; return m === 0 ? [l(X), s(Y), R() < .5 ? -Z : s(Z)] : m === 1 ? [s(X), l(Y), -Z + (R() < .7 ? 0 : R() * Z)] : [s(X), s(Y), l(Z)]; });   // a grid of data
    const side = Math.ceil(Math.sqrt(n)); put(i => [((i % side) / side - .5) * PW * 4.4, floorY + 26 * k, ((i / side | 0) / side - .62) * PW * 4.2]);                                                   // a golden sea
    put(i => { const th = R() * TAU, r = PW * (i % 3 === 0 ? 1.32 : i % 3 === 1 ? 1.62 : 1.9) + g() * 9 * k; return [Math.cos(th) * r, g() * 5 * k, Math.sin(th) * r]; });                                // planet rings
    const segs = []; for (let a = 0; a < 6; a++) { const c = Math.cos(a * TAU / 6 + Math.PI / 6), s = Math.sin(a * TAU / 6 + Math.PI / 6), P = (u, v) => [c * u - s * v, s * u + c * v]; const L = (u0, v0, u1, v1) => segs.push([P(u0, v0), P(u1, v1), Math.hypot(u1 - u0, v1 - v0)]);
      L(.06, 0, 1, 0); [[.36, .2], [.58, .24], [.78, .16]].forEach(([u, l]) => { L(u, 0, u + l * .72, l); L(u, 0, u + l * .72, -l); }); L(.2, -.115, .2, .115); }
    const tot = segs.reduce((a, s) => a + s[2], 0), SR = PW * 1.1;
    put(() => { let q = R() * tot, s = segs[0]; for (s of segs) { q -= s[2]; if (q <= 0) break; } const u = R(); return [(s[0][0] + (s[1][0] - s[0][0]) * u) * SR + g() * 2.4 * k, (s[0][1] + (s[1][1] - s[0][1]) * u) * SR + g() * 3.4 * k * 1, -95 * k + g() * 10 * k]; });   // Ice's snowflake
    return out;
  }

  function build(o) {
    dim = o; const { add, G, M, root, phoneRoot, PW, PH, k, RAD, D } = o; N = still ? 1800 : 5200; curI = -1;
    shapes = makeShapes(N, o);
    const geo = G(new BufferGeometry()), rnd = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) rnd[i] = Math.random();
    geo.setAttribute("position", shapes[0]); geo.setAttribute("pA", shapes[0]); geo.setAttribute("pB", shapes[1]); geo.setAttribute("rnd", new Float32BufferAttribute(rnd, 4));
    pts = add(root, new Points(geo, M(new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: PV, fragmentShader: PF,
      uniforms: { uF: { value: 0 }, uT: { value: 0 }, uD: { value: 1 }, uRA: { value: [0, 0, 0, 0] }, uRB: { value: [0, 0, 0, 0] }, uI: { value: 1 }, uO: { value: 0 }, uFg: { value: new Vector3() }, uFS: { value: 0 }, uAt: { value: 0 }, uK: { value: k }, uCy: { value: 0 }, ...cU } }))));
    pts.frustumCulled = false; pts.renderOrder = 3;
    const S = 150, rg = G(new BufferGeometry()), st = new Float32Array((S + 1) * 4), ix = [];
    for (let i = 0; i <= S; i++) { st.set([i / S, -1, i / S, 1], i * 4); if (i < S) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    rg.setAttribute("st", new Float32BufferAttribute(st, 2)); rg.setAttribute("position", new Float32BufferAttribute(new Float32Array((S + 1) * 6), 3)); rg.setIndex(ix);
    ribs = [0, 1, 2].map(i => { const m = add(root, new Mesh(rg, M(new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, vertexShader: RV, fragmentShader: RF,
      uniforms: { uT: { value: 0 }, uT2: { value: 0 }, uPh: { value: i * 2.094 }, uW: { value: 9 * k }, uR: { value: PW }, uH: { value: 0 }, uN: { value: 1 }, uX: { value: 0 }, uWv: { value: 0 }, uCy: { value: 0 }, uG: { value: 1 }, uO: { value: 0 }, ...cU } }))));
      m.frustumCulled = false; m.renderOrder = 14; return m; });
    edge = new Mesh(G(new PlaneGeometry(PW + 150 * k, PH + 150 * k)), M(new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      vertexShader: "varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: EF,
      uniforms: { uT: { value: 0 }, uO: { value: 0 }, uB: { value: new Vector2(PW / 2, PH / 2) }, uR: { value: RAD }, uK: { value: k }, ...cU } })));
    edge.renderOrder = 2; phoneRoot.add(edge);
  }

  function resize(w, h) { rt.setSize(Math.max(2, Math.round(w * .36)), Math.max(2, Math.round(h * .36))); skyU.uV.value.set(rt.width, rt.height); }

  /* t time, dt step, stage 0..6, P story 0..1, vel scroll speed, born 0..1 (particles fly out of the opening blast), py phone height, glow story light */
  function frame({ t, dt, stage, P, vel, born, vis, py, glow, finger, fingerS, lite, dpr, bodyO, charge = 0 }) {
    const s = Math.min(5.9999, Math.max(0, stage)), i = Math.floor(s), f = s - i;
    [c1, c2, c3].forEach((c, j) => c.copy(MOOD[i][j]).lerp(MOOD[i + 1][j], f));
    flow += dt * (1 + Math.min(3, Math.abs(vel) * 9));                          // faster while you scroll, always continuous
    skyU.uT.value = t; skyU.uA.value = glow; skyU.uE.value = 1 - .42 * Math.max(0, 1 - Math.abs(s - 4)); bgExtra.uP.value = P;
    if (tick++ % (lite ? 4 : 2) === 0) { const old = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(skyScene, bgCam); renderer.setRenderTarget(old); }
    if (i !== curI) { curI = i; pts.geometry.setAttribute("pA", shapes[i]); pts.geometry.setAttribute("pB", shapes[i + 1]); }
    pts.geometry.setDrawRange(0, lite ? Math.min(N, 1800) : N);
    const u = pts.material.uniforms, fl = still ? 0 : flow;
    const R = j => [[fl * .16, .16, .42, 0], [fl * .5, 0, 0, 0], [fl * .14, .1, .1, 0], [Math.sin(fl * .12) * .25, 0, .12, 0], [0, 0, 0, 1], [fl * .22, .22, .3, 0], [0, fl * .07, 0, 0]][j];
    u.uRA.value = R(i); u.uRB.value = R(i + 1); u.uF.value = f; u.uT.value = still ? 0 : t; u.uD.value = dpr; u.uI.value = born; u.uO.value = vis * (.8 + .5 * Math.max(0, s - 5)); u.uCy.value = -py * Math.max(0, s - 5) ; u.uFg.value.copy(finger); u.uFS.value = fingerS * (1 - Math.min(1, charge * 3)); u.uAt.value = charge;
    const A = RIB[i], B = RIB[i + 1], e = f * f * (3 - 2 * f), L = n => A[n] + (B[n] - A[n]) * e, { PW, PH, k } = dim;
    ribs.forEach((m, j) => { const q = m.material.uniforms; m.visible = vis > .01 && (!lite || j < 2);
      q.uT.value = fl * (.5 + j * .06); q.uT2.value = still ? 1 : t; q.uR.value = PW * L("R") * (1 + j * .07) * Math.max(.05, born); q.uH.value = PH * L("h"); q.uN.value = L("n"); q.uX.value = L("x"); q.uWv.value = PW * L("w"); q.uG.value = .72 + .1 * j; q.uCy.value = -py + PH * L("y"); q.uW.value = 10 * k * (1 + Math.min(.8, Math.abs(vel) * 3)); q.uO.value = L("o") * vis; });
    edge.material.uniforms.uT.value = still ? 0 : t; edge.material.uniforms.uO.value = bodyO;
  }
  /* where the sun is on the screen (0..1), the same sum the sky shader does */
  function sun(asp, P) { const sx = (-.32 + .64 * P) * asp * 1.5, l = Math.hypot(sx, 1); return [(asp * .5 + .72 * sx / l) / asp, -.02 + .72 / l]; }
  return { build, resize, frame, sun, bgExtra, c1, c2, c3 };
}
