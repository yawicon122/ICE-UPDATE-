/* Phone page, the "real" layer: a wet mirror floor that ripples, ice that shatters and melts, frost and cracks on the glass,
   lightning, and light shafts. Physics runs on its own clock (ts) so a blast can go into slow motion while the camera stays still. */
import {
  WebGLRenderTarget,
  Mesh,
  InstancedMesh,
  PlaneGeometry,
  IcosahedronGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
  Matrix4,
  Object3D,
  Color,
  HalfFloatType,
  LinearFilter,
  LinearMipmapLinearFilter,
  AdditiveBlending,
  DoubleSide,
  DynamicDrawUsage,
} from "./three.min.js";

/* ---------- water ---------- */
export const WATER_V = "varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}";
export const WATER_F = `uniform float uT;uniform vec4 uW;uniform vec3 uC1;uniform vec3 uC2;uniform vec4 uRp[8];uniform sampler2D tR;uniform vec2 uRS;uniform float uRO;varying vec3 vW;
  uniform sampler2D tW;uniform vec4 uWB;uniform vec2 uWPx;uniform float uWO;uniform float uFl;
  float fh(float n){return fract(sin(n*91.7)*4375.85);}
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  float vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),r=g+vec2(h2(i+g),h2(i+g+17.3))-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}
#ifdef LITE
  void main(){vec2 P=vW.xz;float d=length(P);float far=1./(1.+d/650.);                                      // the light version: waves, a soft shine and the lines of light, no mirror picture
    vec2 n=(.5*cos(dot(P,vec2(.021,.013))+uT*1.1)*vec2(.85,.53)+.42*cos(dot(P,vec2(-.017,.034))+uT*1.5)*vec2(-.45,.89)+.3*cos(dot(P,vec2(.052,-.041))-uT*2.)*vec2(.79,-.62))*far;
    float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){float x=(d-age*620.)/60.;wave+=exp(-x*x)*(1.-age/2.4);}}
    vec3 V=normalize(cameraPosition-vW);float fr=.03+.97*pow(1.-clamp(V.y+n.y*.06,0.,1.),4.);vec2 g=(P+n*9.)/46.;vec2 fw=max(fwidth(P/46.),vec2(1e-4)),q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
    float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));vec3 lc=mix(uC1,uC2,.5+.5*sin(vW.x*.004+vW.z*.003));float gl=smoothstep(.55,1.,.5+.62*(n.x+n.y));
    vec3 col=vec3(.004,.005,.013)+lc*fr*(.10+.22*gl)+lc*gl*.04+vec3(.11,.18,.25)*gl*gl*gl*fr+lc*line*fl*(.043+wave*1.2)+lc*wave*fl*.1+vec3(.6,.72,1.)*uFl*fr*.4;gl_FragColor=vec4(col,max(.9*(1.-smoothstep(500.,2300.,d)),line*fl*.45));}
#else
  void main(){vec2 P=vW.xz;float d=length(P);float far=1./(1.+d/650.);vec2 n=vec2(0.);float fo=0.;
    n+=.5*cos(dot(P,vec2(.021,.013))+uT*1.1)*vec2(.85,.53);n+=.42*cos(dot(P,vec2(-.017,.034))+uT*1.5)*vec2(-.45,.89);
    n+=.3*cos(dot(P,vec2(.052,-.041))-uT*2.)*vec2(.79,-.62);n+=.1*cos(dot(P,vec2(.09,.11))+uT*2.7)*vec2(.63,.77);n*=far;
    float wave=0.;for(int i=0;i<4;i++){float age=uT-uW[i];if(age>0.&&age<2.4){float x=(d-age*620.)/60.,e=exp(-x*x)*(1.-age/2.4);n+=P/max(d,1.)*sin(x*3.)*e*3.2;wave+=e;}}
    vec4 w=vec4(0.);float ice=0.,rim=0.,cr=0.;vec2 wu=(P-uWB.xy)/uWB.zw,we=min(wu,1.-wu);
    if(uWO>.5){if(min(we.x,we.y)>0.){w=texture2D(tW,wu);vec2 g=vec2(texture2D(tW,wu-vec2(uWPx.x,0.)).r-texture2D(tW,wu+vec2(uWPx.x,0.)).r,texture2D(tW,wu-vec2(0.,uWPx.y)).r-texture2D(tW,wu+vec2(0.,uWPx.y)).r);
        n+=clamp(g*2.6,-3.4,3.4);fo+=clamp(length(g)*.55-.04,0.,.8);ice=smoothstep(.01,.13,w.b);rim=ice*(1.-smoothstep(.13,.36,w.b));}}
    else{for(int i=0;i<8;i++){float age=uT-uRp[i].z;if(age>0.&&age<2.4){vec2 q=P-uRp[i].xy;float l=length(q),x=(l-age*170.)/17.,e=exp(-x*x*.4)*(1.-age/2.4)*uRp[i].w/(1.+l*.006);n+=q/max(l,1.)*sin(x*2.2)*e*3.;fo+=e;}}}
    if(ice>0.){n=mix(n,(vec2(vn(P*.05),vn(P*.05+9.))-.5)*.7,ice*.92);cr=smoothstep(.06,0.,vor(P/70.+vn(P*.02)*.6))+.45*smoothstep(.07,0.,vor(P/24.+3.));}
    vec3 V=normalize(cameraPosition-vW);float fr=.03+.97*pow(1.-clamp(V.y,0.,1.),5.);
    vec2 uv=gl_FragCoord.xy/uRS,o=n*vec2(.011,.02)*(.35+far);
    float bl=mix(1.9,.7,smoothstep(0.,900.,d))+ice*1.1;vec3 r=vec3(0.);if(uRO>.5)r=min(texture2D(tR,uv+o,bl).rgb,3.)*.44+min(texture2D(tR,uv+o*1.35-vec2(0.,.009),bl+.6).rgb,3.)*.32+min(texture2D(tR,uv+o*.7+vec2(0.,.014),bl+.6).rgb,3.)*.24;
    vec2 g=(P+n*9.)/46.;vec2 fw=max(fwidth(P/46.),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
    vec2 li=floor(g+.5);float rz=pow(fract(vW.z/760.-uT*(.16+.2*fh(li.x))+fh(li.x+3.)),14.)*step(q.x,1.6)*step(.55,fh(li.x+8.));
    float rx=pow(fract(vW.x/760.+uT*(.14+.16*fh(li.y+5.))+fh(li.y)),14.)*step(q.y,1.6)*step(.7,fh(li.y+2.));float run=rz+rx;
    float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));vec3 lc=mix(uC1,uC2,.5+.5*sin(vW.x*.004+vW.z*.003));
    vec3 col=vec3(.0025,.003,.008)+uC1*.014*exp(-d*d/140000.)+r*mix(.4,1.,fr)*uRO+vec3(.6,.72,1.)*uFl*fr*.5;
    float L=dot(r,vec3(.38)),st=min(w.a,1.4);
    if(st>.012){vec3 gd=vec3(1.,.6,.16);col=mix(col,gd*(L*2.2+.03)+vec3(1.,.86,.55)*pow(clamp(L*1.5,0.,1.),3.)*.6+gd*fo*.35,min(1.,st*1.25)*.9);
      float f=vn(P*.05+vec2(0.,uT*1.5))*.6+vn(P*.12+vec2(uT*.8,uT*2.4))*.4;f=smoothstep(.78-st*.4,1.08-st*.2,f);col+=mix(vec3(1.,.13,.015),vec3(1.,.66,.2),f)*f*min(1.,st*1.3)*1.35;
      float e=pow(1.-abs(2.*vn(P*.034+vec2(uT*1.2,-uT*.8))-1.),16.)+.7*pow(1.-abs(2.*vn(P*.075-uT*1.6)-1.),18.);col+=vec3(.7,.82,1.)*e*st*1.1*step(.35,fract(uT*3.1+st*2.))*(.6+.4*sin(uT*47.));}
    if(ice>0.){vec3 ic=mix(vec3(.012,.035,.075),vec3(.1,.23,.36),vn(P*.016)*.7+.3*vn(P*.08));ic+=vec3(.45,.78,1.)*cr*(.34+L*.5)+step(.985,h2(floor(P/3.)))*(.4+.6*sin(uT*3.+h2(floor(P/3.)+2.)*60.))*.5;col=mix(col,ic*(.8+L)+r*.42,ice*.9)+vec3(.5,.88,1.)*rim*.85;}
    // Split the reflected sky into broken glints along the wave normals.
    vec3 halfV=normalize(V+vec3(-.18,.47,-.87));
    float glint=max(0.,dot(normalize(vec3(-n.x*.16,1.,-n.y*.16)),halfV));
    col+=mix(uC1,vec3(.71,.91,1.),.58)*pow(glint,95.)*(.08+.38*fr)*(1.-ice);
    col+=lc*line*fl*(mix(.049,.028,uRO)*(1.-ice*.6)+wave*.9+run*1.3)+lc*(wave*fl*.1+fo*.09*far);
    gl_FragColor=vec4(col,mix(max(.86*(1.-smoothstep(500.,2300.,d)),line*fl*.45),1.-smoothstep(3000.,11000.,d),uRO));}
#endif`;

/* ---------- frost that grows from the edges, and cracks that heal ---------- */
const FROST = `uniform float uF;uniform float uSide;uniform vec3 uCr;uniform float uT;uniform vec3 uC2;varying vec2 vUv;
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  vec2 h22(vec2 p){return vec2(h2(p),h2(p+17.3));}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  float vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),r=g+h22(i+g)-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}
  void main(){vec2 q=vUv*vec2(1.,2.07);vec4 o=vec4(0.);
    if(uF>.001){float e=min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y)*2.07)*2.;float n=vn(q*6.)*.6+vn(q*15.)*.4;
      float g=uF*1.75-e-n*.55-uSide*3.2*smoothstep(.3,.72,vUv.x+(n-.5)*.34);float a=smoothstep(0.,.4,g);
      if(a>0.){vec2 w=q+vec2(vn(q*7.),vn(q*7.+4.))*.12;float v1=vor(w*vec2(5.,3.));float fa=0.;                                     // long ice feathers: thin ridges at six angles, each with finer ones on it
        for(int i=0;i<3;i++){float an=float(i)*1.0472+vn(q*2.6+float(i)*7.)*1.7;vec2 r=mat2(cos(an),-sin(an),sin(an),cos(an))*w;float k=1.-abs(2.*vn(r*vec2(46.,5.)+float(i)*9.)-1.);float k2=1.-abs(2.*vn(r*vec2(95.,16.)+float(i)*5.)-1.);fa=max(fa,pow(k,7.)+.45*pow(k2,8.));}
        float cr=fa*.95+.4*smoothstep(.07,0.,v1);float gl=step(.985,h2(floor(q*170.)))*(.5+.5*sin(uT*3.+h2(floor(q*170.)+2.)*60.));
        float al=a*(.3+.5*cr+.26*n);vec3 c=mix(vec3(.2,.42,.78),vec3(.88,.96,1.),clamp(cr*.75+n*.2,0.,1.))+gl*a;
        float fr=smoothstep(.14,0.,abs(g-.05));c+=vec3(.6,.9,1.)*fr*.5;o=vec4(c,clamp(al+fr*.25,0.,.93));}}
    if(uCr.z<1.7){vec2 d=(vUv-uCr.xy)*vec2(1.,2.07);float r=length(d),an=atan(d.y,d.x)/6.28318+.5;float reach=min(1.,uCr.z*10.)*.62;
      float a2=an*13.+(vn(vec2(r*22.,1.7))-.5)*1.3*smoothstep(0.,.1,r)+vn(vec2(an*40.,2.))*.4;float l1=smoothstep(.0055,.001,abs(fract(a2)-.5)*r*.48);
      float r2=r*10.+(vn(vec2(an*26.,r*3.))-.5)*1.4;float l2=smoothstep(.0055,.001,abs(fract(r2)-.5)*.1)*step(.42,h2(vec2(floor(r2),floor(a2+.5))));
      float k=clamp(l1*step(r,reach)+l2*step(r,reach*.72),0.,1.)*smoothstep(.66,.2,r);float hub=smoothstep(.03,.0,r);
      float heal=1.-smoothstep(.75,1.6,uCr.z);k=(k+hub*.7)*heal;vec3 c=mix(vec3(1.),uC2*2.2,smoothstep(.5,1.1,uCr.z));
      o.rgb=mix(o.rgb,c,k);o.a=max(o.a,k*.95);}
    if(o.a<.004)discard;gl_FragColor=o;}`;

/* ---------- ice: clear, faceted, bends the sky behind it into colours ---------- */
const ICE_V =
  "varying vec3 vV;varying float vI;varying float vM;void main(){vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);vV=m.xyz;vI=fract(float(gl_InstanceID)*.618);vM=position.y;gl_Position=projectionMatrix*m;}";
const ICE_F = `uniform sampler2D tSky;uniform vec2 uRS;uniform float uT;uniform vec3 uC1;uniform vec3 uC2;varying vec3 vV;varying float vI;varying float vM;
  void main(){vec3 N=normalize(cross(dFdx(vV),dFdy(vV)));vec3 V=normalize(-vV);if(dot(N,V)<0.)N=-N;float f=pow(1.-clamp(dot(N,V),0.,1.),2.5);
    vec2 uv=gl_FragCoord.xy/uRS;vec3 b=vec3(texture2D(tSky,uv+N.xy*.10).r,texture2D(tSky,uv+N.xy*.125).g,texture2D(tSky,uv+N.xy*.15).b);
    vec3 R=reflect(-V,N);float s=pow(max(dot(R,normalize(vec3(-.4,.75,.55))),0.),48.)*2.4+pow(max(dot(R,normalize(vec3(.8,.2,.5))),0.),30.)*1.1+pow(max(dot(R,normalize(vec3(-.8,-.1,.4))),0.),24.)*.7;
    vec3 c=b*b*1.5+mix(uC2,vec3(.85,.96,1.),.6)*(.05+f*.6)+texture2D(tSky,uv-N.xy*.4).rgb*f*.5+vec3(.95,.98,1.)*s+uC1*.06*(.5+.5*sin(vM*.3+vI*20.));
    gl_FragColor=vec4(c,clamp(.32+f*.6+s*.5,0.,.97));}`;

/* ---------- lightning ---------- */
const ARC_V = `attribute vec2 st;uniform vec3 uA;uniform vec3 uB;uniform float uSeed;uniform float uW;varying vec2 vS;
  float h(float n){return fract(sin(n*127.1+uSeed*311.7)*43758.5453)-.5;}
  float j(float s,float k,float q){float x=s*k,i=floor(x);return mix(h(i+q),h(i+1.+q),fract(x));}
  vec3 P(float s){float L=length(uB-uA)*sin(3.14159*min(s*1.04,1.))*.26;return mix(uA,uB,s)+(vec3(j(s,9.,0.),j(s,9.,40.),j(s,9.,80.))+.45*vec3(j(s,27.,120.),j(s,27.,160.),j(s,27.,200.)))*L;}
  void main(){vec4 a=modelViewMatrix*vec4(P(st.x),1.),b=modelViewMatrix*vec4(P(st.x+.012),1.);vec2 d=b.xy-a.xy;d/=max(length(d),1e-5);a.xy+=vec2(-d.y,d.x)*st.y*uW*(1.15-st.x*.8);vS=st;gl_Position=projectionMatrix*a;}`;
const ARC_F =
  "uniform float uO;uniform vec3 uC2;varying vec2 vS;void main(){float e=abs(vS.y);float k=smoothstep(.2,.02,e)*2.6+pow(1.-e,3.)*.55;gl_FragColor=vec4(mix(uC2*1.6,vec3(1.),smoothstep(.35,.0,e))*k*uO,1.);}";

/* ---------- the last pass: light shafts from the sun behind the phone, wide lens streaks, vignette, fine grain ---------- */
// Integrate the diffuse beams at bloom resolution. The phone geometry and
// glass are sampled only by the final, full-resolution pass below.
export const SHAFTS_F = `uniform sampler2D tB, tH;
  uniform float uAsp;
  uniform vec3 uSun;
  varying vec2 vUv;
  void main(){
    vec2 uv=vUv, as=vec2(uAsp,1.);
    float n=fract(dot(gl_FragCoord.xy,vec2(.75487766,.56984029)));
    vec2 st=(uSun.xy-uv)*.075,p=uv+st*n;float w=1.;vec3 s=vec3(0.);for(int i=0;i<11;i++){s+=min(texture2D(tB,p).rgb,1.6)*w;p+=st;w*=.9;}
      vec2 dd=(uSun.xy-uv)*as;s*=exp(-dot(dd,dd)*3.2)*uSun.z*.036;
      vec3 h=vec3(0.);for(int i=-3;i<=3;i++){float x=float(i)*.055;h+=min(texture2D(tH,uv+vec2(x,0.)).rgb,1.2)*exp(-x*x*50.);}h=max(h-.16,0.)*vec3(.55,.8,1.15)*.05;
    gl_FragColor=vec4(clamp(s+h,0.,1.),1.);
  }`;

export const FINISH_F = `uniform sampler2D tDiffuse;uniform sampler2D tRays;uniform sampler2D tF;uniform float uT;uniform float uL;uniform float uAsp;uniform vec4 uSW[3];uniform float uHz;varying vec2 vUv;
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  void main(){vec2 uv=vUv,as=vec2(uAsp,1.),sp=vec2(0.);
    for(int i=0;i<3;i++){vec4 s=uSW[i];if(s.w>.001){vec2 q=(vUv-s.xy)*as;float r=length(q),x=(r-s.z)/(.035+s.z*.07),e=exp(-x*x)*s.w;vec2 o=q/max(r,1e-3)/as*e*x*.055;uv-=o;sp+=o*.35;}}                     // shock waves bend the picture
    if(uHz>0.){float ht=texture2D(tF,vUv).a+texture2D(tF,vUv-vec2(0.,.05)).a*.7;if(ht>.02){vec2 w=vec2(vn(vUv*as*26.+vec2(0.,-uT*3.2)),vn(vUv*as*26.+vec2(9.,-uT*3.2)))-.5;uv+=w*min(ht,1.)*uHz*.02;}}   // hot air shimmers
    uv=clamp(uv,.001,.999);vec3 c;if(dot(sp,sp)>1e-8)c=vec3(texture2D(tDiffuse,clamp(uv+sp,.001,.999)).r,texture2D(tDiffuse,uv).g,texture2D(tDiffuse,clamp(uv-sp,.001,.999)).b);else c=texture2D(tDiffuse,uv).rgb;
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    c=gl_FragColor.rgb;
    if(uL>0.){
      vec3 a=texture2D(tRays,vUv).rgb*uL;
      c=1.-(1.-c)*(1.-min(a/(1.+a*2.4),.34));
    }
    vec2 d=vUv-.5;
    // Stable sub-byte dither. No per-frame noise crawling over the screen.
    float n=fract(dot(gl_FragCoord.xy,vec2(.75487766,.56984029)));
    gl_FragColor=vec4(c*(1.-dot(d,d)*.38)+(n-.5)/255.,1.);
  }`;

const ORB_F = `uniform float uT;uniform float uO;uniform vec3 uC1;uniform vec3 uC2;varying vec2 vUv;
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
  void main(){vec2 p=(vUv-.5)*2.;float r=length(p),a=atan(p.y,p.x);float R=.12+.2*uO;vec2 w=vec2(cos(a+r*7.-uT*5.),sin(a+r*7.-uT*5.));float n=vn(w*2.6+r*5.-uT*2.)*.6+vn(w*6.-uT*3.)*.4;
    float core=exp(-pow(r/(R*.75),2.)*1.4)*1.7;float shell=exp(-pow(abs((r-R*(.95+.35*n))/.035),2.))*1.5;float arms=pow(n,3.)*smoothstep(1.,.15,r)*smoothstep(0.,.25,r)*1.7;
    float ring=exp(-pow(abs((r-(1.-fract(uT*1.4))*.9)/.03),2.))*smoothstep(1.,.5,r)*.6;vec3 c=vec3(1.)*core+mix(mix(uC1,uC2,.5+.5*sin(a-uT*4.)),vec3(1.),.2)*shell+mix(uC1,uC2,smoothstep(.3,.7,.5+.5*sin(a+r*6.-uT*5.)))*arms*2.3+mix(uC1,uC2,.5+.5*sin(a*2.+uT*3.))*ring;gl_FragColor=vec4(c*uO*smoothstep(1.,.8,r),1.);}`;

export function createReal({ renderer, scene, camera, bgScene, bgCam, bgU, sky, floorU, RM, still, water = null, fluid = null }) {
  const cU = { uC1: { value: sky.c1 }, uC2: { value: sky.c2 } },
    rs = new Vector2(8, 8),
    RS = { value: rs };
  const rt = new WebGLRenderTarget(8, 8, {
    type: HalfFloatType,
    minFilter: LinearMipmapLinearFilter,
    magFilter: LinearFilter,
    generateMipmaps: true,
  });
  Object.assign(floorU, {
    uRp: { value: Array.from({ length: 8 }, () => new Vector4(0, 0, -9, 0)) },
    tR: { value: rt.texture },
    uRS: RS,
    uRO: { value: 0 },
    tW: { value: null },
    uWB: { value: new Vector4(0, 0, 1, 1) },
    uWPx: { value: new Vector2(1, 1) },
    uWO: { value: 0 },
    uFl: { value: 0 },
  });
  const st = { on: !still, q: 0.5, every: 2, n: 0, w: 8, h: 8, ts: 1 },
    _p = new Vector3(),
    id = new Matrix4();

  function resize(w, h) {
    st.w = w;
    st.h = h;
    rs.set(w, h);
    rt.setSize(Math.max(2, Math.round(w * st.q)), Math.max(2, Math.round(h * st.q)));
  }
  /* draw the world upside down into a small picture; the water then reads it with its waves */
  function reflect(hide) {
    floorU.uRO.value = st.on ? 1 : 0;
    if (!st.on || st.n++ % st.every) return;
    _p.copy(camera.position);
    _p.z -= 1e5;
    _p.project(camera);
    const hy = _p.y * 0.5 + 0.5;
    const vis = hide.map((o) => o && o.visible);
    hide.forEach((o) => {
      if (o) o.visible = false;
    });
    const old = renderer.getRenderTarget(),
      ac = renderer.autoClear,
      V = bgU.uV.value,
      vx = V.x,
      vy = V.y;
    rt.scissorTest = true;
    rt.scissor.set(0, 0, rt.width, Math.min(rt.height, Math.ceil(rt.height * (hy + 0.03))));
    renderer.autoClear = false;
    renderer.setRenderTarget(rt);
    renderer.clear();
    V.set(rt.width, rt.height);
    rs.set(rt.width, rt.height);
    bgU.uH.value = hy;
    if (fluid) fluid.view.material.uniforms.uH.value = hy;
    if (st.before) st.before(true);
    renderer.render(bgScene, bgCam);
    scene.matrixAutoUpdate = false;
    scene.matrix.copy(RM);
    scene.matrixWorldNeedsUpdate = true;
    renderer.render(scene, camera);
    scene.matrix.copy(id);
    scene.matrixWorldNeedsUpdate = true;
    scene.updateMatrixWorld();
    V.set(vx, vy);
    rs.set(st.w, st.h);
    bgU.uH.value = -1;
    if (fluid) fluid.view.material.uniforms.uH.value = -1;
    if (st.before) st.before(false);
    renderer.setRenderTarget(old);
    renderer.autoClear = ac;
    hide.forEach((o, i) => {
      if (o) o.visible = vis[i];
    });
  }
  let rpI = 0,
    rpT = 0;
  function ripple(x, z, a = 1) {
    if (water && water.on) {
      water.drop(x, z, (9 + 9 * a) * dim.k, 1.5 * a);
      return;
    }
    const t = performance.now() / 1000;
    if (a < 1 && t - rpT < 0.07) return;
    rpT = t;
    floorU.uRp.value[rpI++ % 8].set(x, z, t, a);
  }

  /* ice shards with real weight: they fly, tumble, bounce, slide and melt into the water */
  const N = 130,
    S = Array.from({ length: N }, () => ({
      p: new Vector3(),
      v: new Vector3(),
      r: new Vector3(),
      w: new Vector3(),
      s: new Vector3(),
      age: 9,
      life: 0,
      m: 0,
      hit: false,
    }));
  let orb = null,
    mesh = null,
    frost = [],
    fm = null,
    arcs = [],
    head = 0,
    live = 0,
    dim = null,
    onHit = null;
  const O = new Object3D();
  const iceMat = (M) =>
    M(
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        vertexShader: ICE_V,
        fragmentShader: ICE_F,
        uniforms: { tSky: sky.bgExtra.tSky, uRS: RS, uT: { value: 0 }, ...cU },
      }),
    );
  function build(o) {
    dim = o;
    const { add, G, M, shell, scrGeo, PH, D, zS, k } = o;
    const g = G(new IcosahedronGeometry(1, 0)),
      a = g.attributes.position,
      key = {}; // one rough crystal, stretched differently for every shard
    for (let i = 0; i < a.count; i++) {
      const kk = [a.getX(i), a.getY(i), a.getZ(i)].map((v) => v.toFixed(2)).join();
      const j = key[kk] || (key[kk] = [0.6 + Math.random() * 0.7, 0.75 + Math.random() * 0.6, 0.55 + Math.random() * 0.7]);
      a.setXYZ(i, a.getX(i) * j[0], a.getY(i) * j[1], a.getZ(i) * j[2]);
    }
    mesh = add(scene, new InstancedMesh(g, iceMat(M), N));
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.renderOrder = 30;
    mesh.visible = false;
    S.forEach((s) => (s.age = s.life + 9));
    O.scale.setScalar(0.0001);
    O.updateMatrix();
    for (let i = 0; i < N; i++) mesh.setMatrixAt(i, O.matrix);
    mesh.instanceMatrix.needsUpdate = true;
    fm = M(
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: FROST,
        uniforms: { uF: { value: 0 }, uSide: { value: 0 }, uCr: { value: new Vector3(0, 0, 9) }, uT: { value: 0 }, uC2: cU.uC2 },
      }),
    );
    const f1 = new Mesh(scrGeo, fm);
    f1.position.z = zS + 2.2 * k;
    f1.renderOrder = 17;
    (o.front || shell).add(f1);
    const f2 = new Mesh(scrGeo, fm);
    f2.position.z = -D / 2 - 0.5 * k;
    f2.rotation.y = Math.PI;
    f2.renderOrder = 17;
    shell.add(f2);
    frost = [f1, f2];
    orb = add(
      scene,
      new Mesh(
        G(new PlaneGeometry(300 * k, 300 * k)),
        M(
          new ShaderMaterial({
            transparent: true,
            depthWrite: false,
            depthTest: false,
            blending: AdditiveBlending,
            vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
            fragmentShader: ORB_F,
            uniforms: { uT: { value: 0 }, uO: { value: 0 }, uC1: { value: new Color() }, uC2: { value: new Color() } },
          }),
        ),
      ),
    );
    orb.renderOrder = 45;
    orb.visible = false;
    const Q = 60,
      ag = G(new BufferGeometry()),
      sa = new Float32Array((Q + 1) * 4),
      ix = [];
    for (let i = 0; i <= Q; i++) {
      sa.set([i / Q, -1, i / Q, 1], i * 4);
      if (i < Q) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    ag.setAttribute("st", new Float32BufferAttribute(sa, 2));
    ag.setAttribute("position", new Float32BufferAttribute(new Float32Array((Q + 1) * 6), 3));
    ag.setIndex(ix);
    arcs = Array.from({ length: 12 }, () => {
      const m = add(
        scene,
        new Mesh(
          ag,
          M(
            new ShaderMaterial({
              transparent: true,
              depthWrite: false,
              blending: AdditiveBlending,
              side: DoubleSide,
              vertexShader: ARC_V,
              fragmentShader: ARC_F,
              uniforms: {
                uA: { value: new Vector3() },
                uB: { value: new Vector3() },
                uSeed: { value: 0 },
                uW: { value: 7 * k },
                uO: { value: 0 },
                uC2: cU.uC2,
              },
            }),
          ),
        ),
      );
      m.frustumCulled = false;
      m.renderOrder = 31;
      m.visible = false;
      m.userData = { t: 9, n: 0, d: 0.3, wait: 0 };
      return m;
    });
  }
  /* n shards from a box (w x h) around c, thrown outwards */
  function shatter(c, n, { w = 0, h = 0, speed = 600, size = [5, 17], up = 120, out = 0.7, lite = false } = {}) {
    if (still || !mesh) return;
    const { k } = dim;
    if (lite) n = Math.ceil(n * 0.35);
    for (let i = 0; i < n; i++) {
      const s = S[head++ % N],
        a = Math.random() * Math.PI * 2,
        u = Math.random() * 2 - 1,
        q = Math.sqrt(1 - u * u);
      s.p.set(c.x + (Math.random() - 0.5) * w, c.y + (Math.random() - 0.5) * h, c.z + (Math.random() - 0.5) * 20 * k);
      s.v
        .set(q * Math.cos(a) + (w ? (s.p.x - c.x) / w : 0), u * 0.8 + (h ? (s.p.y - c.y) / h : 0), q * Math.sin(a) * out + 0.25)
        .normalize()
        .multiplyScalar(speed * k * (0.35 + 0.75 * Math.random()));
      s.v.y += up * k;
      const z = (size[0] + (size[1] - size[0]) * Math.pow(Math.random(), 2.2)) * k;
      s.s.set(z * (0.35 + Math.random() * 0.5), z * (0.8 + Math.random() * 0.9), z * (0.2 + Math.random() * 0.35));
      s.r.set(Math.random() * 6.3, Math.random() * 6.3, Math.random() * 6.3);
      s.w.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16);
      s.age = 0;
      s.life = 3.2 + Math.random() * 2;
      s.hit = false;
      s.rest = false;
    }
    mesh.visible = true;
  }
  function stepIce(dt, FY) {
    if (!mesh || !mesh.visible) return;
    const { k } = dim;
    live = 0;
    const dr = Math.exp(-dt * 0.55);
    for (let i = 0; i < N; i++) {
      const s = S[i];
      if (s.age > s.life + 1.2) {
        if (s.m) {
          O.scale.setScalar(0.0001);
          O.position.set(0, -9e4, 0);
          O.updateMatrix();
          mesh.setMatrixAt(i, O.matrix);
          s.m = 0;
        }
        continue;
      }
      live++;
      s.m = 1;
      s.age += dt;
      if (!s.rest) {
        if (st.pull) {
          const u = st.pull,
            dx = u.x - s.p.x,
            dy = u.y - s.p.y,
            dz = u.z - s.p.z,
            r2 = dx * dx + dy * dy + dz * dz,
            f = (u.g / (r2 + 2500 * k * k)) * dt;
          s.v.x += (dx - dy * 0.8) * f;
          s.v.y += (dy + dx * 0.8) * f + 1150 * k * dt;
          s.v.z += dz * f;
          if (r2 < 900 * k * k) {
            s.age = s.life + 1.3;
            continue;
          }
        }
        s.v.y -= 1250 * k * dt;
        s.v.x *= dr;
        s.v.z *= dr;
        s.p.addScaledVector(s.v, dt);
        s.r.addScaledVector(s.w, dt);
        const fl = FY + s.s.z * 0.8;
        if (s.p.y < fl && s.v.y < 0) {
          s.p.y = fl;
          const hard = -s.v.y;
          if (!s.hit) {
            s.hit = true;
            ripple(s.p.x, s.p.z, Math.min(0.9, 0.25 + hard / 1600));
            if (onHit) onHit(hard);
          }
          if (hard > 90 * k) {
            s.v.y = hard * 0.32;
            s.v.x *= 0.7;
            s.v.z *= 0.7;
            s.w.multiplyScalar(0.55);
          } else {
            s.v.y = 0;
            s.v.x *= 0.9;
            s.v.z *= 0.9;
            s.w.multiplyScalar(0.8);
            if (Math.abs(s.v.x) + Math.abs(s.v.z) < 5) s.rest = true;
          }
          s.r.x += (Math.round(s.r.x / Math.PI - 0.5) * Math.PI + Math.PI / 2 - s.r.x) * 0.3; // it ends up lying flat
        }
      }
      const m = Math.min(1, Math.max(0, (s.age - s.life) / 1.2)),
        e = 1 - m * m;
      O.position.copy(s.p);
      O.rotation.set(s.r.x, s.r.y, s.r.z);
      O.scale.set(s.s.x * e, s.s.y * e, s.s.z * e * e + 0.001);
      O.updateMatrix();
      mesh.setMatrixAt(i, O.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (!live) mesh.visible = false;
  }
  /* lightning from a to b; it re-shapes itself every few hundredths of a second, like the real thing */
  function arc(a, b, d = 0.32, wait = 0) {
    const m = arcs.find((x) => x.userData.t >= x.userData.d);
    if (!m || still) return;
    const u = m.material.uniforms;
    u.uA.value.copy(a);
    u.uB.value.copy(b);
    m.userData.t = -wait;
    m.userData.d = d;
  }
  function stepArcs(dt) {
    arcs.forEach((m) => {
      const q = m.userData;
      if (q.t >= q.d) {
        m.visible = false;
        return;
      }
      q.t += dt;
      if (q.t < 0) return;
      m.visible = q.t < q.d;
      q.n += dt;
      if (q.n > 0.045) {
        q.n = 0;
        m.material.uniforms.uSeed.value = Math.random();
      }
      m.material.uniforms.uO.value = (1 - q.t / q.d) * (0.55 + 0.45 * Math.random()) * 1.5;
    });
  }
  function glass(f, t, side) {
    if (!fm) return;
    fm.uniforms.uF.value = f;
    fm.uniforms.uSide.value = side;
    fm.uniforms.uT.value = t;
    const on = f > 0.001 || fm.uniforms.uCr.value.z < 1.7;
    frost[0].visible = on;
    frost[1].visible = f > 0.001;
  }
  function crack(u, v) {
    if (fm && !still) fm.uniforms.uCr.value.set(u, v, 0);
  }
  function frame(dt, t, f, FY, side = 0) {
    if (fm && fm.uniforms.uCr.value.z < 9) fm.uniforms.uCr.value.z += dt * Math.max(st.ts, 0.3);
    glass(f, t, side);
    stepIce(dt * st.ts, FY);
    stepArcs(dt);
  }
  function ball(c, at, t, a, b, size = 1) {
    if (!orb) return;
    orb.visible = c > 0.01;
    if (c > 0.01) {
      if (a) {
        orb.material.uniforms.uC1.value.copy(a);
        orb.material.uniforms.uC2.value.copy(b);
      }
      orb.position.copy(at);
      orb.scale.setScalar(size);
      orb.material.uniforms.uO.value = c;
      orb.material.uniforms.uT.value = t;
    }
  }
  return {
    st,
    ball,
    iceMat,
    resize,
    reflect,
    ripple,
    build,
    shatter,
    arc,
    crack,
    frame,
    set onHit(f) {
      onHit = f;
    },
    S,
  };
}
