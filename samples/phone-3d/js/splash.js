/* What the water does when something falls into it: a crown of water jumps up, drops fly off its edge, a thin jet follows from the middle, rings run out.
   The picture (img/splash.webp) is a simulated splash: two of them, 16 moments each, blended so it stays smooth. */
import { InstancedMesh, Object3D, PlaneGeometry, ShaderMaterial, InstancedBufferAttribute, CustomBlending, OneFactor, OneMinusSrcColorFactor, DynamicDrawUsage } from "./three.min.js";

const R = Math.random;
export function createSplash({ scene, tex, gold, level }) {
  const N = level > 2 ? 40 : level > 1 ? 24 : 12, g = new PlaneGeometry(1, 1), at = new InstancedBufferAttribute(new Float32Array(N * 4), 4); at.setUsage(DynamicDrawUsage); g.setAttribute("aT", at); g.translate(0, 0.32, 0);                   // the water line lies at 0.18 of the picture
  const U = { t: { value: tex }, uFire: { value: 0 }, uFl: { value: 0 } };
  const mesh = new InstancedMesh(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcColorFactor, uniforms: U,
    vertexShader: "attribute vec4 aT;varying vec2 vU;varying vec4 vT;void main(){vT=aT;vU=vec2(aT.y>.5?1.-uv.x:uv.x,uv.y);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 vU;varying vec4 vT;uniform sampler2D t;uniform float uFire;uniform float uFl;
      float cell(float i){vec2 c=vec2(mod(i,8.),floor(i/8.+.001));vec2 u=(c+vec2(clamp(vU.x,.006,.994),1.-clamp(vU.y,.006,.994)))/vec2(8.,4.);return texture2D(t,vec2(u.x,1.-u.y)).g;}
      void main(){if(vT.x<=0.||vT.x>=1.)discard;float f=vT.x*15.,i=min(floor(f),14.),v=vT.z>.5?16.:0.,d=max(0.,mix(cell(v+i),cell(v+i+1.),f-i)-.07)*1.07;if(d<.006)discard;
        vec3 c=mix(vec3(.50,.66,.92),vec3(1.,.60,.30),uFire*vT.w*(1.-.55*vU.y))*(.44+uFl*1.4);gl_FragColor=vec4(c*d,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }), N);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage); mesh.frustumCulled = false; mesh.renderOrder = 6; mesh.visible = false; scene.add(mesh);
  const S = Array.from({ length: N }, () => ({ t: 1, d: 1 })), O = new Object3D(), a = at.array; let head = 0, live = false, now = 0;
  return {
    mesh, U,
    /* power 0..1: a small piece or a big one. near: how close to the burning phone (it colours the water) */
    hit(x, y, z, power, k, near = 0.5) {
      if (now > 2 || (power < 0.42 && R() < 0.45)) return; now++; const i = (head = (head + 1) % N), s = S[i], sz = (34 + 104 * power) * k * (0.75 + 0.5 * R()); live = mesh.visible = true; s.t = 0; s.d = 0.5 + 0.5 * power;
      O.position.set(x, y, z); O.scale.set(sz * 1.2, sz * (0.85 + 0.3 * R()), 1); O.updateMatrix(); mesh.setMatrixAt(i, O.matrix); mesh.instanceMatrix.needsUpdate = true; a.set([0.001, R(), R(), near], i * 4); at.needsUpdate = true;
      O.position.y += 3 * k; gold.sparks(O.position, Math.round((level > 1 ? 2 : 1) + (level > 1 ? 6 : 3) * power), { speed: 60 + 110 * power, up: 120 + 200 * power, grav: 900, drag: 0.7, cold: 1, life: [0.25, 0.75], size: [0.6, 1.5], w: sz * 0.3 }, k);
    },
    step(dt, fire, flash) { now = 0; if (!live) return; live = false; U.uFire.value = fire; U.uFl.value = flash; S.forEach((s, i) => { if (s.t >= 1) return; s.t = Math.min(1, s.t + dt / s.d); a[i * 4] = s.t; live = true; }); at.needsUpdate = true; if (!live) mesh.visible = false; }
  };
}
