/* What the water does when something falls into it: a crown of water jumps up, a thin jet follows from the middle, drops fly, rings run out. */
import { InstancedMesh, Object3D, PlaneGeometry, ShaderMaterial, InstancedBufferAttribute, AdditiveBlending, DynamicDrawUsage } from "./three.min.js";

const R = Math.random;
export function createSplash({ scene, gold, level }) {
  const N = level > 2 ? 40 : level > 1 ? 24 : 12, g = new PlaneGeometry(1, 1), at = new InstancedBufferAttribute(new Float32Array(N * 4), 4); at.setUsage(DynamicDrawUsage); g.setAttribute("aT", at); g.translate(0, 0.36, 0);
  const U = { uFire: { value: 0 }, uFl: { value: 0 } };
  const mesh = new InstancedMesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: U,
    vertexShader: "attribute vec4 aT;varying vec2 vP;varying vec4 vT;void main(){vT=aT;vP=vec2(position.x*3.,position.y*2.6);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 vP;varying vec4 vT;uniform float uFire;uniform float uFl;
      float h1(float n){return fract(sin(n*91.7+vT.y*37.)*4375.5);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
      float wall(float x,float a,float s,float H,float r){float q=atan(a*s,x)*2.6+vT.y*9.;float top=H*(.30+.42*n1(q)+.62*pow(n1(q*1.9+4.),3.)),y=vP.y-s*.27*a*r;float in_=smoothstep(-.02,.30*H+.05,y)*smoothstep(top+.05,top-.03,y);return in_*(.10+.50*smoothstep(top-.20,top,y)*(.5+.5*n1(q*6.))+.16*pow(abs(x),7.));}
      void main(){float t=vT.x;if(t<=0.||t>=1.)discard;float r=.30+.78*sqrt(t),H=1.22*sin(3.14159*min(t*1.22,1.))*(1.-.25*t),x=vP.x/r,d=0.;
        if(abs(x)<1.){float a=sqrt(1.-x*x);d=wall(x,a,-1.,H,r)+wall(x,a,1.,H,r)*.55;}
        float j=clamp((t-.22)/.78,0.,1.),J=1.25*sin(3.14159*j)*vT.z,w=.045+.05*(1.-clamp(vP.y/max(J,.01),0.,1.));d+=smoothstep(w,w*.3,abs(vP.x+.03*sin(vP.y*9.+vT.y)))*step(0.,vP.y)*smoothstep(J,J-.12,vP.y)*.6;                        // the jet from the middle
        vec2 q=vP-vec2(.02,J+.10);d+=smoothstep(.075,.03,length(q))*step(.05,j)*vT.z*.9;d*=smoothstep(1.,.72,t);if(d<.004)discard;
        vec3 c=mix(vec3(.42,.58,.86),vec3(1.,.62,.32),uFire*vT.w)*(.54+uFl*2.);gl_FragColor=vec4(c*d,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }), N);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage); mesh.frustumCulled = false; mesh.renderOrder = 6; mesh.visible = false; scene.add(mesh);
  const S = Array.from({ length: N }, () => ({ t: 1, d: 1 })), O = new Object3D(), a = at.array; let head = 0, live = false, now = 0;
  return {
    mesh, U,
    /* power 0..1: a small piece or a big one */
    hit(x, y, z, power, k, near = 0.5) {
      if (now > 3) return; now++; const i = (head = (head + 1) % N), s = S[i], sz = (26 + 62 * power) * k * (0.8 + 0.4 * R()); live = mesh.visible = true; s.t = 0; s.d = 0.42 + 0.42 * power;
      O.position.set(x, y, z); O.scale.set(sz * 1.5, sz * 1.3, 1); O.updateMatrix(); mesh.setMatrixAt(i, O.matrix); mesh.instanceMatrix.needsUpdate = true; a.set([0.001, R(), power > 0.35 ? 0.6 + 0.4 * R() : 0.25, near], i * 4); at.needsUpdate = true;
      O.position.y += 3 * k; gold.sparks(O.position, Math.round((level > 1 ? 4 : 2) + (level > 1 ? 9 : 4) * power), { speed: 60 + 110 * power, up: 110 + 190 * power, grav: 900, drag: 0.7, cold: 1, life: [0.25, 0.75], size: [0.6, 1.6], w: sz * 0.5 }, k);
    },
    step(dt, fire, flash) { now = 0; if (!live) return; live = false; U.uFire.value = fire; U.uFl.value = flash; S.forEach((s, i) => { if (s.t >= 1) return; s.t = Math.min(1, s.t + dt / s.d); a[i * 4] = s.t; live = true; }); at.needsUpdate = true; if (!live) mesh.visible = false; }
  };
}
