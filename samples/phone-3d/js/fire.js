/* The phone on fire. The flames are a real gas simulation around a phone-shaped block (img/fire.webp: 48 moments that loop, img/fire-front.webp: the flames in front of the glass).
   Between two moments every flame is moved along its own path, so it burns smoothly at any speed. */
import { Mesh, PlaneGeometry, ShaderMaterial, Vector4, CustomBlending, OneFactor } from "./three.min.js";
import { PW, PH } from "./phone.js";
import { clamp, lerp, ease } from "./story.js";

const SIDE = 58, UNDER = 26, ABOVE = 176, FW = PW + 2 * SIDE, FH = PH + UNDER + ABOVE, FPS = 24;           // the size of the simulated room around the phone
export function createFire({ scene, tex, level }) {
  const mat = (t, front) => new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: !front, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneFactor, defines: { TWO: level > 1 ? 1 : 0 },
    uniforms: { t: { value: t }, tM: { value: tex.fireMove }, uA: { value: new Vector4() }, uB: { value: new Vector4() }, uW: { value: 0 }, uUp: { value: 0 }, uG: { value: 1 }, uTop: { value: 1 }, tN: { value: tex.sea }, uTm: { value: 0 }, uCell: { value: front ? new Vector4(103, 200, 824, 1200) : new Vector4(207, 401, 1656, 2406) } },
    vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 vUv;uniform sampler2D t;uniform sampler2D tM;uniform vec4 uA;uniform vec4 uB;uniform float uW;uniform float uUp;uniform float uG;uniform float uTop;uniform vec4 uCell;uniform sampler2D tN;uniform float uTm;
      float cell(vec2 u,float i){float x=mod(i,8.),y=floor(i/8.+.001);vec2 p=(vec2(x,y)+clamp(vec2(u.x,1.-u.y),vec2(.006),vec2(.994)))*uCell.xy/uCell.zw;return texture2D(t,vec2(p.x,1.-p.y)).r;}
      vec2 mv(vec2 u,float i){float x=mod(i,8.),y=floor(i/8.+.001);vec2 p=(vec2(x,y)+clamp(vec2(u.x,1.-u.y),vec2(.03),vec2(.97)))*vec2(26.,50.)/vec2(208.,300.);return (texture2D(tM,vec2(p.x,1.-p.y)).rg-.5)*2.*.018625;}
      float one(vec2 u,vec4 f){return mix(cell(u-mv(u,f.x)*f.z,f.x),cell(u+mv(u,f.y)*(1.-f.z),f.y),f.z);}
      void main(){vec2 u=vUv;
        #if TWO
        vec2 fa=texture2D(tN,u*vec2(1.05,1.25)+vec2(.02,-uTm*.5)).rg-.5,fb=texture2D(tN,u*vec2(2.7,2.9)+vec2(.31,-uTm)).rg-.5;vec2 fl=fa*.62+fb*.38;                                  // fine curls that rise with the flames: from close by a flame is never a soft blob
        u+=fl*vec2(.030,.022)*smoothstep(.02,.20,u.y);
        #endif
        float g=one(u,uA);
        #if TWO
        g=mix(g,one(vec2(1.-u.x,u.y),uB),uW);g=clamp(g+(fl.x+fl.y)*.88*g*(1.25-g),0.,1.4);g=mix(g,smoothstep(.02,1.02,g),.55);
        #endif
        g=g*g*1.15;float h=u.y;g*=smoothstep(uUp*1.30,uUp*1.30-.30,h);g*=mix(uTop,1.,smoothstep(.74,.66,h));g*=smoothstep(0.,.03,h);
        if(g<.002)discard;vec3 c=vec3(1.55*g,.27*g+.38*g*g,.035*g+.14*g*g*g)*uG;gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const geo = new PlaneGeometry(FW, FH); geo.translate(0, (ABOVE - UNDER) / 2, 0);
  const back = new Mesh(geo, mat(tex.fire, false)), front = new Mesh(geo, mat(tex.fireFront, true)); back.renderOrder = 4; front.renderOrder = 27; back.visible = front.visible = false; scene.add(back, front);
  let burn = 0, up = 0; const frames = (v, t) => { const f = (((t * FPS) % 48) + 48) % 48, i = Math.floor(f); v.set(i, (i + 1) % 48, f - i, 0); };
  return {
    back, front, get burn() { return burn; },
    /* want 0..1 how strong it burns, near 0..1 how close we are to the phone (then the flames leave the screen free), turn = how the phone is turned */
    step(t, dt, want, near, pos, size, turn, lean, k) {
      burn += (want - burn) * (1 - Math.exp(-dt * (want > burn ? 1.7 : 2.6))); up += ((want > 0.02 ? 1 : 0) - up) * (1 - Math.exp(-dt * 1.5)); const on = burn > 0.01; back.visible = front.visible = on; if (!on) return;
      const wide = lerp(0.52, 1, Math.abs(Math.cos(turn))), wob = 1 + 0.02 * Math.sin(t * 1.7);
      for (const [m, z, s] of [[back, -50 - 42 * Math.abs(Math.sin(turn)), 1], [front, 40, 1]]) { m.position.set(pos.x, pos.y, pos.z + z * k); m.rotation.z = lean; m.scale.set(size * wide * s, size * s * wob, 1); }
      const A = back.material.uniforms, B = front.material.uniforms; for (const u of [A, B]) { frames(u.uA.value, t); frames(u.uB.value, t * 0.93 + 0.97); u.uUp.value = up; u.uTm.value = t % 200; u.uW.value = 0.5 + 0.5 * Math.sin(t * 0.8); }
      A.uTop.value = 1 - 0.72 * near; A.uG.value = (level > 1 ? 1.7 : 1.1) * burn * (1 - 0.25 * near); B.uTop.value = 0; B.uG.value = (level > 1 ? 1.5 : 0.85) * burn * (1 - 0.97 * near) * clamp(Math.cos(turn) * 3, 0, 1); front.visible = B.uG.value > 0.01;
    }
  };
}
