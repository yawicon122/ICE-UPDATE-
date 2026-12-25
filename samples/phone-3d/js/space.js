/* What is behind the phone: the real Earth at night (NASA pictures), the sun coming up over its edge, stars, a little northern light,
   and storm clouds that only show when lightning lights them from the inside. Everything in it moves: the Earth turns, clouds drift, small storms flash on the night side, stars twinkle, a shooting star now and then.
   On weaker phones the picture is painted in strips over a few frames and then shown, so it never makes the page stutter. */
import { WebGLRenderTarget, Scene, Mesh, PlaneGeometry, OrthographicCamera, ShaderMaterial, Vector2, Vector4, HalfFloatType, LinearMipmapLinearFilter, LinearFilter, AdditiveBlending } from "./three.min.js";

/* the world map in the pictures goes all the way round, from 60 S to 85 N */
const EARTH = `uniform vec2 uV;uniform float uT;uniform float uSun;uniform float uSpin;uniform sampler2D tN;uniform sampler2D tD;uniform sampler2D tC;uniform vec4 uE;
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  vec3 star(vec2 p,float sc,float dens){vec2 g=p*sc,i=floor(g),f=fract(g)-.5;float r=h2(i);if(r>dens)return vec3(0.);vec2 o=(vec2(h2(i+3.1),h2(i+7.7))-.5)*.7;float d=length(f-o)*uV.y/sc;
    float m=pow(h2(i+5.),7.);float tw=.72+.28*sin(uT*(1.1+3.2*h2(i+1.7))+r*400.);return mix(vec3(1.,.82,.66),vec3(.74,.84,1.),h2(i+9.))*(.05+1.5*m)*tw*smoothstep(1.5+m*1.1,.25,d);}
  void main(){vec2 uv=gl_FragCoord.xy/uV;float a=uV.x/uV.y;vec2 p=uv*vec2(a,1.);
    vec2 pc=vec2(a*.5,uE.y);float R=uE.x;vec2 q=(p-pc)/R;float r=length(q);float ang=atan(q.x,q.y);                                                  // 0 is straight up, + is to the right
    float sa=uE.z+(1.-uSun)*.10,be=mix(1.24,.74,uSun);vec3 S=normalize(vec3(sin(sa)*cos(be),cos(sa)*cos(be),-sin(be)));                                  // where the sun is: first behind the edge, then coming out
    vec2 sd=vec2(sin(sa),cos(sa));float da=ang-sa;float up=mix(.50,1.5,uSun);
    vec3 col=vec3(.0009,.0013,.0030)+vec3(.0016,.0024,.0052)*smoothstep(1.,.35,uv.y);
    if(r>1.){vec2 sp=p+vec2(uT*.0040,uT*.0007);col+=star(sp,17.,.30)+star(sp+3.3,31.,.26)*.7+star(sp*1.01+8.1,58.,.18)*.4;}
    float px=1.2/(R*uV.y);float disc=smoothstep(1.+px,1.-px,r);
    if(r<1.02){float rr=min(r,.9995);vec2 u=q*(rr/max(r,1e-4));float z=sqrt(max(1.-rr*rr,0.));vec3 n=vec3(u,z);
      float c0=cos(uE.w),s0=sin(uE.w);float Y=n.y*c0+n.z*s0,Z=-n.y*s0+n.z*c0;float lat=asin(clamp(Y,-1.,1.))*57.29578,lon=atan(n.x,Z)*57.29578+uSpin;
      vec2 m=vec2((lon+180.)/360.,clamp((lat+60.)/145.,.002,.998));vec2 mc=vec2(m.x+.054+uT*.0016,clamp(m.y+.004+.0025*sin(m.x*40.+uT*.13),.002,.998));
      vec3 ni=texture2D(tN,m).rgb;float cl=texture2D(tC,mc).r;cl*=smoothstep(.02,.14,z);
      float lum=max(ni.r,max(ni.g,ni.b*.6));vec3 li=max(ni-vec3(.018,.018,.050),0.);li=li*vec3(1.12,.92,.62)*(1.+5.*smoothstep(.05,.7,lum))*(.72+.56*vn(m*vec2(1500.,600.)+uT*vec2(1.7,-1.1)));                                          // city lights, warm like street lamps
      vec3 far=texture2D(tN,mc,4.5).rgb*0.+texture2D(tN,m,4.).rgb;
      float ndl=dot(n,S),day=smoothstep(-.05,.28,ndl),dusk=smoothstep(-.20,.02,ndl)*(1.-smoothstep(.02,.26,ndl));
      vec3 night=ni*vec3(.42,.50,.62)*.55*(1.-cl*.7)+li*(1.-cl*.82)*1.35+max(far-.02,0.)*vec3(1.,.8,.5)*cl*.9+cl*vec3(.0042,.0058,.0098);
      vec2 sq=mc*vec2(44.,18.),sc=floor(sq);float sT=floor(uT*.45+h2(sc)*7.),sh=h2(sc+sT*3.7);if(sh>.90){vec2 so2=(sq-sc-.5-(vec2(h2(sc+3.1),h2(sc+5.3))-.5)*.5)*vec2(8.2,8.05);float fl=step(.62,h2(vec2(floor(uT*14.),sh*91.)));night+=vec3(.55,.64,1.)*fl*exp(-dot(so2,so2)*.55)*(.05+cl)*1.5*smoothstep(.1,.4,z);}      // thunderstorms, seen from space
      vec3 dc=texture2D(tD,m).rgb;vec3 dayc=(mix(dc*vec3(1.,1.02,1.06),vec3(.93,.95,1.),cl*.94)*max(ndl,0.)*1.7);vec3 H=normalize(S+vec3(0.,0.,1.));float sea=smoothstep(.02,.10,dc.b-dc.r)*(1.-cl);dayc+=vec3(1.,.86,.66)*pow(max(dot(n,H),0.),60.)*sea*2.;
      vec3 e=mix(night,dayc,day)+vec3(1.,.36,.10)*dusk*(.03+.26*cl)*up;
      float rim=pow(1.-z,4.2),lit=smoothstep(-.34,.22,ndl);e+=vec3(.16,.40,1.)*rim*(.030+1.15*lit*up);e*=mix(1.,.86,rim);
      col=mix(col,e,disc);}
    float d=max(r-1.,0.),lit2=exp(-da*da*mix(2.6,.9,uSun)),near=exp(-da*da*46.);                                                                   // the thin air around it, brightest near the sun
    vec3 air=vec3(.10,.30,1.)*exp(-d*46.)*(.030+.95*lit2*up)+vec3(.55,.78,1.)*exp(-d*190.)*(.04+1.5*lit2*up)+vec3(1.,.55,.22)*exp(-d*120.)*near*2.4*up;
    air+=vec3(.20,.55,.30)*exp(-pow((d-.013)/.0045,2.))*.030;
    float av=ang+.62,ab=exp(-av*av*7.);if(ab>.01&&r>.985){float cu=.25+.75*vn(vec2(ang*42.+vn(vec2(ang*9.,uT*.34))*5.,uT*.75));float fo=vn(vec2(ang*7.+uT*.16,3.));                          // northern light
      air+=(vec3(.05,.85,.32)*exp(-d*44.)+vec3(.34,.12,.62)*exp(-abs(d-.045)*46.)*.5)*ab*cu*smoothstep(.15,.70,fo)*.46*(1.-.75*uSun);}
    col+=air*(1.-disc);
    vec2 so=pc+R*sd*mix(.992,1.030,uSun);float s=length(p-so);vec2 sv=p-so;float sg=atan(sv.y,sv.x);
    float vis=smoothstep(.985,1.012,r);float rays=.5+.5*sin(sg*7.+1.3+uT*.16)*sin(sg*11.+.4-uT*.11);rays=pow(max(rays,0.),3.)*(.86+.14*sin(uT*1.7));
    col+=vec3(1.,.93,.82)*smoothstep(.0085,.0060,s)*46.*up*vis;
    col+=vec3(1.,.86,.68)*(exp(-s*s*5200.)*5.+exp(-s*34.)*.55+exp(-s*9.)*.060*(1.+rays*.9)+exp(-s*20.)*rays*.35)*up*mix(1.,.34,disc);
    col+=vec3(1.,.92,.80)*exp(-abs(r-1.)*420.)*near*7.*up;
    gl_FragColor=vec4(col,1.);}`;

const STORM = `varying vec2 vUv;uniform sampler2D tL;uniform sampler2D tA;uniform float uT;uniform vec4 uF;uniform float uAsp;uniform float uY;
  void main(){vec2 uv=vUv;float v=(uv.y-uY)/(1.02-uY);if(v<0.)discard;float u=uv.x*uAsp*.62+.18+uT*.0022;vec3 l=texture2D(tL,vec2(u,v)).rgb;l*=l;float x=fract(uF.x*uAsp*.62+.18+uT*.0022);
    vec3 dx=abs(vec3(1.,3.,5.)/6.-x);dx=min(dx,1.-dx);vec3 w=exp(-dx*dx*46.);float g=dot(l,w);float al=texture2D(tA,vec2(u,v)).r;
    vec2 q=(uv-uF.xy)*vec2(uAsp,1.);g=g*1.15+al*.20*exp(-dot(q,q)*22.);gl_FragColor=vec4(vec3(.50,.55,1.)*g*uF.z*smoothstep(0.,.22,v),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export function createSpace({ renderer, tex, level }) {
  const cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1), sc = new Scene();
  const mk = () => new WebGLRenderTarget(8, 8, { type: HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter });
  let rt = mk(), show = mk(); const texU = { value: show.texture };                // one picture is shown while the next one is painted
  const U = { uV: { value: new Vector2(8, 8) }, uT: { value: 0 }, uSun: { value: 0 }, uSpin: { value: 28 }, uE: { value: new Vector4(0.37, 0.38, 0.62, -0.436) }, tN: { value: tex.night }, tD: { value: tex.day }, tC: { value: tex.clouds } };
  const q = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: EARTH }));
  q.frustumCulled = false; sc.add(q);
  /* the picture, as the backdrop of the main scene */
  const back = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthWrite: false, uniforms: { t: texU }, vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}", fragmentShader: "varying vec2 vUv;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}" }));
  back.frustumCulled = false; back.renderOrder = 2;                                       // after the phone and the water: it only fills what is still empty
  const F = { value: new Vector4(0.5, 0.95, 0, 0) }, sU = { tL: { value: tex.storm }, tA: { value: tex.stormA }, uT: { value: 0 }, uF: F, uAsp: { value: 1 }, uY: { value: 0.56 } };
  const storm = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ transparent: true, blending: AdditiveBlending, depthTest: false, depthWrite: false, uniforms: sU, vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}", fragmentShader: STORM }));
  storm.frustumCulled = false; storm.renderOrder = -99; storm.visible = false;
  const N = level > 2 ? 1 : level > 1 ? 3 : 4; let n = -1, H = 8;
  /* a shooting star, and a small satellite that crosses slowly */
  const fU = { uA: { value: new Vector4(0, 0, 0, 0) }, uB: { value: new Vector4(1, 0, 0, 1) }, uAsp: sU.uAsp }, fly = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ transparent: true, blending: AdditiveBlending, depthWrite: false, uniforms: fU,
    vertexShader: "varying vec2 vP;uniform vec4 uA;uniform vec4 uB;uniform float uAsp;void main(){vec2 d=normalize(uB.xy),s=vec2(-d.y,d.x);vP=position.xy;vec2 q=uA.xy+(-d*(.5-.5*position.x)*uB.z+s*position.y*uB.w);gl_Position=vec4(q.x/uAsp*2.-1.,q.y*2.-1.,1.,1.);}",
    fragmentShader: "varying vec2 vP;uniform vec4 uA;void main(){float a=.5+.5*vP.x,w=1.-abs(vP.y);float g=pow(max(w,0.),mix(5.,1.6,a))*a*a*smoothstep(1.,.94,a);gl_FragColor=vec4(mix(vec3(.45,.65,1.),vec3(1.),a)*g*uA.z,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}" }));
  fly.frustumCulled = false; fly.renderOrder = 3; fly.visible = false; let fT = 4, fL = 0, fD = 1, fv = [0, 0], fp = [0, 0], lastT = 0;
  return {
    back, storm, fly, texU, flash: F.value, earth: U.uE.value,
    resize(w, h) {
      const f = level > 1 ? 1 : 0.85; [rt, show].forEach((x) => x.setSize(Math.max(2, Math.round(w * f)), Math.max(2, Math.round(h * f)))); H = rt.height; U.uV.value.set(rt.width, H); sU.uAsp.value = w / h; n = -1;
      const R = Math.min(0.62, Math.max(0.37, (w / h) * 0.55)); U.uE.value.x = R; U.uE.value.y = 0.75 - R;
    },
    fresh() { n = -1; },                                          // paint all of it at the next frame
    /* sun 0..1: how far it has come out. spin: which side of the world we look at */
    update(t, sun, spin) {
      sU.uT.value = t; const dt = Math.min(0.1, Math.max(0, t - lastT)); lastT = t;
      if (n < 0 || n % N === 0) { U.uT.value = t; U.uSun.value = sun; U.uSpin.value = spin; }                 // every strip of one picture shows the same moment
      fT -= dt; if (fT < 0 && !fly.visible) { const a = sU.uAsp.value, left = Math.random() < 0.5; fly.visible = true; fL = 0; fD = 0.55 + Math.random() * 0.5; fp = [a * (left ? 0.05 + 0.4 * Math.random() : 0.55 + 0.4 * Math.random()), 0.99 - 0.12 * Math.random()]; fv = [(left ? 1 : -1) * (0.38 + 0.3 * Math.random()), -0.16 - 0.16 * Math.random()]; }
      if (fly.visible) { fL += dt; const x = fL / fD; if (x >= 1) { fly.visible = false; fT = 3.5 + Math.random() * 6; } else { fU.uA.value.set(fp[0] + fv[0] * fL, fp[1] + fv[1] * fL, 3.2 * Math.sin(Math.PI * Math.min(1, x * 1.15)) ** 0.7, 0); fU.uB.value.set(fv[0], fv[1], 0.16 * Math.min(1, x * 5), 0.0026); } }
      storm.visible = F.value.z > 0.004;
      const all = n < 0, i = all ? 0 : n % N, y0 = Math.floor((H * i) / N), y1 = Math.floor((H * (i + 1)) / N); n = all ? 0 : n + 1;
      rt.scissorTest = !all; rt.scissor.set(0, all ? 0 : y0, rt.width, all ? H : y1 - y0); const done = all || i === N - 1; rt.texture.generateMipmaps = done;
      const o = renderer.getRenderTarget(), ac = renderer.autoClear; renderer.autoClear = false; renderer.setRenderTarget(rt); renderer.render(sc, cam); renderer.setRenderTarget(o); renderer.autoClear = ac;
      if (done) { const x = rt; rt = show; show = x; texU.value = show.texture; if (all) n = 0; }
    },
    /* where the sun is on the screen, 0..1 */
    sunAt(w, h, sun) { const e = U.uE.value, a = e.z + (1 - sun) * 0.1; return [0.5 + (e.x * Math.sin(a)) / (w / h), e.y + e.x * Math.cos(a)]; }
  };
}
