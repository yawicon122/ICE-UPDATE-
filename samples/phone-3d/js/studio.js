/* Three big soft lamps close to the phone, like in a photo studio. Every part of the phone mirrors them in its own way: matte metal as a wide soft sheen,
   glass as a bright window with sharp edges. They move slowly, so light keeps sliding over the phone, also when it hangs still. */
import { Vector3, Vector4 } from "./three.min.js";

/* lamps(): what a mirror at P sees in the direction R (s = how matte). lampsD(): how much light falls on a matte surface at P that looks to N */
export const LAMPS = `uniform vec3 sC[3];uniform vec4 sU[3];uniform vec4 sV[3];uniform vec3 sI[3];
  float sB(float x,float w){float a=(x+1.)/w,b=(x-1.)/w;return .5*(a/sqrt(1.+a*a)-b/sqrt(1.+b*b));}
  vec3 lamps(vec3 P,vec3 R,float s){vec3 c=vec3(0.);for(int i=0;i<3;i++){vec3 q=sC[i]-P,n=cross(sU[i].xyz,sV[i].xyz);float d=dot(R,n);d=abs(d)<1e-3?1e-3:d;float t=dot(q,n)/d;if(t>0.){vec3 h=R*t-q;c+=sI[i]*sB(dot(h,sU[i].xyz)*sU[i].w,s*t*sU[i].w+.03)*sB(dot(h,sV[i].xyz)*sV[i].w,s*t*sV[i].w+.03);}}return c;}
  vec3 lampsD(vec3 P,vec3 N){vec3 c=vec3(0.);for(int i=0;i<3;i++){vec3 q=sC[i]-P;float l=dot(q,q);c+=sI[i]*max(dot(N,q),0.)/(l*sqrt(l)*sU[i].w*sV[i].w);}return c*1.27;}
`;

export function createStudio() {
  const arr = (f) => ({ value: [0, 1, 2].map(f) }), U = { sC: arr(() => new Vector3()), sU: arr(() => new Vector4()), sV: arr(() => new Vector4()), sI: arr(() => new Vector3()) };
  const n = new Vector3(), u = new Vector3(), v = new Vector3(), up = new Vector3(0, 1, 0);
  /* lamp i: where it stands (azimuth and height in degrees, distance), half its width and height, its lean, its colour and strength */
  function lamp(i, S, px, py, az, el, dist, a, b, lean, r, g, bl, k) {
    const A = (az * Math.PI) / 180, E = (el * Math.PI) / 180, L = (lean * Math.PI) / 180; n.set(Math.sin(A) * Math.cos(E), Math.sin(E), Math.cos(A) * Math.cos(E)); U.sC.value[i].set(px, py, 0).addScaledVector(n, dist * S);
    u.crossVectors(up, n).normalize(); v.crossVectors(n, u); const c = Math.cos(L), s = Math.sin(L), x = u.clone().multiplyScalar(c).addScaledVector(v, s); v.multiplyScalar(c).addScaledVector(u, -s);
    U.sU.value[i].set(x.x, x.y, x.z, 1 / (a * S)); U.sV.value[i].set(v.x, v.y, v.z, 1 / (b * S)); U.sI.value[i].set(r * k, g * k, bl * k);
  }
  return {
    U,
    /* S = the height of the picture, px, py = where the phone is, warm = 0..1 how much the sun and the fire colour the light, back = 0..1 its back is turned to us, x = 0..1 how far that turn is */
    update(t, S, px, py, warm = 0, power = 1, back = 0, x = 0) {
      const sw = Math.sin(t * 0.55), sl = Math.sin(t * 0.55 + 1.2), az = sw * 62, across = -78 + 156 * Math.min(1, Math.max(0, (x - 0.26) / 0.50));                       // while we look at its back the tall lamp crosses it once
      lamp(0, S, px, py, az + (across - az) * back, 16 + 9 * sl, 1.05, 0.10, 0.46, -18, 0.96, 0.98, 1.0, 3.4 * power);        // the tall lamp that wanders from side to side
      lamp(1, S, px, py, -34 - 14 * sl, 58, 1.0, 0.42, 0.15, 8, 0.80, 0.90, 1.0, 2.6 * power);               // a wide one above
      lamp(2, S, px, py, 104, 4, 0.9, 0.13, 0.6, 6, 1.0, 0.72 + 0.1 * (1 - warm), 0.42 + 0.25 * (1 - warm), 4.2 * power);         // the sun side: warm, for the edge
    }
  };
}

/* gives a material this light. hooks: extra shader lines at a few places */
export function lit(m, name, S, { uni = {}, pars = "", metal = "", nor = "", glow = "", end = "", spec = 1, diff = 1, grain = 0 } = {}) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, S.U, uni);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vGp;varying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvGp=position;vWp=(modelMatrix*vec4(position,1.)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vGp;varying vec3 vWp;\n" + LAMPS + "float h13(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}\n" + pars)
      .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\n" + metal)
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + (grain ? `{vec3 q=vGp*4.4;float w=max(fwidth(q.x),fwidth(q.y));vec3 i=floor(q);normal=normalize(normal+(vec3(h13(i),h13(i+7.),h13(i+13.))-.5)*${grain.toFixed(3)}*smoothstep(1.5,.55,w));}` : "") + nor)
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n" + glow)
      .replace("#include <opaque_fragment>", `{vec3 wN=inverseTransformDirection(normal,viewMatrix),wV=normalize(cameraPosition-vWp),wR=reflect(-wV,wN);float nv=clamp(dot(wN,wV),0.,1.);vec3 F0=mix(vec3(.04),diffuseColor.rgb,metalnessFactor),F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-.7*roughnessFactor);
        outgoingLight+=lamps(vWp,wR,roughnessFactor*roughnessFactor*1.25+.004)*F*${spec.toFixed(3)}+lampsD(vWp,wN)*diffuseColor.rgb*(1.-metalnessFactor)*${diff.toFixed(3)};${end}outgoingLight=min(outgoingLight,vec3(2.));}
        #include <opaque_fragment>`);       // (a blinding edge would look jagged, so there is a limit)
  };
  m.customProgramCacheKey = () => "lit-" + name; return m;
}
