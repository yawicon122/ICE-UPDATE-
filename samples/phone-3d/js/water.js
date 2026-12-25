/* Dark, calm water. It mirrors the sky and the phone the way real water does: weak when you look down at it, strong far away,
   broken up by small waves (their slopes come from a measured ocean, img/sea.jpg) and by rings where something touches it. */
import { WebGLRenderTarget, Mesh, PlaneGeometry, ShaderMaterial, Vector2, Vector3, Vector4, Matrix4, HalfFloatType, LinearMipmapLinearFilter, LinearFilter } from "./three.min.js";

export function createWater({ renderer, scene, camera, sea, space, level }) {
  const RN = level > 2 ? 16 : level > 1 ? 10 : 6;                  // how many rings can run over the water at once
  const U = { tN: { value: sea }, tS: space.texU, tR: { value: null }, uRS: { value: new Vector2(8, 8) }, uT: { value: 0 }, uH: { value: 0.5 }, uRO: { value: 0 }, uFl: { value: new Vector4(0.5, 0, 0, 0) }, uRp: { value: Array.from({ length: RN }, () => new Vector4(0, 0, -9, 0)) }, uChop: { value: 0 }, uNR: { value: 0 }, uK: { value: 1 }, uSun: { value: new Vector3(1, 0.7, 0) }, uWarm: { value: new Vector4(0.5, 0, 0.2, 0) } };
  const m = new Mesh(new PlaneGeometry(30000, 9000), new ShaderMaterial({ uniforms: U, defines: { RN, TAPS: level > 2 ? 5 : level > 1 ? 3 : 1, FINE: level > 1 ? 1 : 0 },
    vertexShader: "varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
    fragmentShader: `varying vec3 vW;uniform sampler2D tN;uniform sampler2D tS;uniform sampler2D tR;uniform vec2 uRS;uniform float uT;uniform float uH;uniform float uRO;uniform vec4 uFl;uniform vec4 uRp[RN];uniform float uChop;uniform int uNR;uniform float uK;uniform vec3 uSun;uniform vec4 uWarm;
      void main(){vec2 P=vW.xz/uK;vec3 V=cameraPosition-vW;float D=length(V);V/=D;D/=uK;float nearf=exp(-D/2600.);
        vec2 n=(texture2D(tN,P*.00135+uT*vec2(.0135,.0080)).rg-.5)*1.15+(texture2D(tN,P.yx*.0036+uT*vec2(-.0170,.0220)).rg-.5)*.85;
        #if FINE
        n+=(texture2D(tN,P*.0105+uT*vec2(.021,-.017)).rg-.5)*.40*nearf;
        #endif
        n*=.30+.42*uChop*nearf;n+=.026*nearf*vec2(sin(P.y*.0125+uT*1.15)+.6*sin(P.x*.0071-uT*.8),cos(P.x*.0098-uT*.95)+.6*sin((P.x+P.y)*.0062+uT*.7));
        float ring=0.;for(int i=0;i<RN;i++){if(i>=uNR)break;float age=uT-uRp[i].z;if(age>0.&&age<3.2){vec2 q=P-uRp[i].xy;float l=length(q),s=120.+90.*uRp[i].w,x=(l-age*s)/(15.+age*13.),e=exp(-x*x)*(1.-age/3.2)*uRp[i].w/(1.+l*.0035);n+=q/max(l,1.)*sin(x*3.4)*e*.42;ring+=e;}}
        vec3 N=normalize(vec3(-n.x,1.,-n.y));float c=clamp(dot(N,V),0.,1.);float f=.02+.98*pow(1.-c,5.);
        vec2 uv=gl_FragCoord.xy/uRS;float below=max(uH-uv.y,0.);vec2 mv=vec2(uv.x,2.*uH-uv.y);vec2 o=vec2(n.x*.16,(abs(n.y)*.7+n.y*.5)*.55)*(.12+below*1.6);float bl=1.2+3.2*nearf*below;
        vec3 sky=vec3(0.);float ws=0.;for(int i=0;i<TAPS;i++){float k=float(i)-float(TAPS-1)*.5;float w=exp(-k*k*.35);sky+=min(texture2D(tS,mv+o+vec2(0.,k*(.006+.05*below))+n*vec2(.05,.02)*k,bl).rgb,vec3(9.))*w;ws+=w;}sky/=ws;
        vec4 r=uRO>.5?texture2D(tR,uv*vec2(1.,1.)+o*vec2(.55,.42),bl*.55):vec4(0.);vec3 refl=sky*(1.-min(r.a,1.))+r.rgb;
        vec3 col=vec3(.0011,.0022,.0046)+refl*min(f*1.55,1.)+vec3(.50,.56,1.)*uFl.z*(.010+.10*f+.12*ring)+vec3(.35,.55,.85)*ring*.010;
        float wx=(uv.x-uWarm.x+n.x*(.35+below*1.6))/uWarm.z;col+=vec3(1.,.36,.075)*uWarm.y*exp(-wx*wx)*(.05+f)*exp(-below*1.9)*(.55+.45*smoothstep(-.05,.12,n.y));                       // the fire's light on the waves
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 1; m.frustumCulled = false; scene.add(m);
  const st = { mirror: level > 1, q: level > 2 ? 0.5 : 0.36, every: level > 2 ? 2 : 3, n: 0 };
  const rt = level > 1 ? new WebGLRenderTarget(8, 8, { type: HalfFloatType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter }) : null, RM = new Matrix4(), id = new Matrix4(), _p = new Vector3(); const rings = []; let W = 8, H = 8;
  if (rt) U.tR.value = rt.texture;
  return {
    mesh: m, U, st, RM,
    place(y, k) { m.position.y = y; m.position.z = -2600 * k; U.uK.value = k; RM.makeTranslation(0, y, 0).multiply(new Matrix4().makeScale(1, -1, 1)).multiply(new Matrix4().makeTranslation(0, -y, 0)); },
    resize(w, h) { W = w; H = h; U.uRS.value.set(w, h); if (rt) rt.setSize(Math.max(2, Math.round(w * st.q)), Math.max(2, Math.round(h * st.q))); },
    ring(x, z, a) { const k = U.uK.value; rings.push(new Vector4(x / k, z / k, U.uT.value, a)); if (rings.length > RN) rings.splice(rings.findIndex((r) => r.w < 1.2) + 1 || 1, 1); },
    splash: null,                                                 // set by scene.js
    /* something heavy falls in: a ring and a splash */
    hit(x, z, a) { this.ring(x, z, a); if (this.splash) this.splash(x, m.position.y, z, Math.min(1, a)); },
    step(t, dt = 0) { U.uT.value = t; U.uChop.value *= Math.exp(-dt * 0.9); while (rings.length && t - rings[0].z > 3.2) rings.shift(); rings.forEach((r, i) => U.uRp.value[i].copy(r)); U.uNR.value = rings.length; },
    horizon() { _p.copy(camera.position); _p.z -= 1e5; _p.project(camera); U.uH.value = _p.y * 0.5 + 0.5; },
    /* draw the phone, the lightning, the coins upside down into a small picture; the water reads it through its waves */
    reflect(hide) {
      U.uRO.value = st.mirror ? 1 : 0; if (!st.mirror || st.n++ % st.every) return;
      const vis = hide.map((o) => o.visible); hide.forEach((o) => (o.visible = false)); m.visible = false;
      const old = renderer.getRenderTarget(), ca = renderer.getClearAlpha(), ac = renderer.autoClear; renderer.autoClear = true; renderer.setClearAlpha(0); renderer.setRenderTarget(rt);
      scene.matrixAutoUpdate = false; scene.matrix.copy(RM); scene.matrixWorldNeedsUpdate = true; renderer.render(scene, camera);
      scene.matrix.copy(id); scene.matrixWorldNeedsUpdate = true; scene.updateMatrixWorld(); renderer.setRenderTarget(old); renderer.setClearAlpha(ca); renderer.autoClear = ac;
      hide.forEach((o, i) => (o.visible = vis[i])); m.visible = true;
    }
  };
}
