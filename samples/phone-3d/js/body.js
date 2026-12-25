/* The body of the phone, Ice's own design: a matte metal frame, a frosted glass back with the snowflake, and the Ice crystal camera
   (one big lens in a cut hexagon, like the middle of a snowflake, with a light ring that has the colour of the trade). */
import { Group, Mesh, Object3D, RoundedBoxGeometry, CircleGeometry, PlaneGeometry, MeshStandardMaterial, MeshPhysicalMaterial, ShaderMaterial, CanvasTexture, Color, SRGBColorSpace } from "./three.min.js";
import { polygon, sweep, cap, merge } from "./shapes.js";
import { LAMPS, lit } from "./studio.js";

const OUT = "\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n";
export function createBody({ level, aniso, flake, path, gold, studio, PW, PH, D }) {
  const g = new Group(), ZF = D / 2, ZK = ZF + 0.64, add = (geom, m) => { const x = new Mesh(geom, m); g.add(x); return x; };

  /* ---------- materials ---------- */
  const goldSkin = { uni: { uGold: gold }, pars: "uniform float uGold;float gA;float gE;",                              // at the last target the metal turns into gold, from the bottom to the top
    metal: "gE=(vGp.y+178.)/356.+sin(vGp.x*.09+vGp.y*.05)*.03;gA=smoothstep(uGold*1.16,uGold*1.16-.10,gE)*step(.001,uGold);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.62,.19),gA);metalnessFactor=mix(metalnessFactor,1.,gA);roughnessFactor=mix(roughnessFactor,.2,gA);",
    glow: "totalEmissiveRadiance+=vec3(1.,.55,.14)*exp(-pow((gE-uGold*1.16+.05)/.035,2.))*1.6*step(.001,uGold)*step(uGold,.999);" };
  const L = path[path.length - 1].l;
  // satin metal with fine grain; the thin plastic lines in the frame are where a real phone lets its radio out
  const metal = lit(new MeshStandardMaterial({ color: 0x7e95ad, metalness: 1, roughness: 0.36, envMapIntensity: 0.62 }), "metal", studio, { ...goldSkin, grain: 0.075, spec: 0.95,
    metal: goldSkin.metal + `{float a=abs(vGp.x)>${(PW / 2 - 3).toFixed(1)}?1.-smoothstep(.5,.85,abs(abs(vGp.y)-124.)):1.-smoothstep(.5,.85,abs(abs(vGp.x)-42.))*1.;a*=step(${(PH / 2 - 3).toFixed(1)},abs(vGp.y))+step(${(PW / 2 - 3).toFixed(1)},abs(vGp.x));a=clamp(a,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.085,.13),a);metalnessFactor=mix(metalnessFactor,0.,a);roughnessFactor=mix(roughnessFactor,.55,a);}` });
  const polish = lit(new MeshStandardMaterial({ color: 0xcfdae6, metalness: 1, roughness: 0.13, envMapIntensity: 0.9 }), "polish", studio, { ...goldSkin, spec: 0.8 });
  const cx = 0, cy = PH / 2 - 67, HEX = 46, HR = 16, IN = HEX * 0.8660254;                                              // the crystal: where it sits, how big, how round its corners are
  const HX = "float hx(vec2 p,float r){p=abs(p);return max(p.x,dot(p,vec2(.5,.8660254)))-r;}";
  // frosted glass: deep blue at the bottom, ice at the top, a fine sparkle from close by, a soft shadow under the crystal
  const back = lit(level > 1 ? new MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.43, metalness: 0, clearcoat: 0.25, clearcoatRoughness: 0.3, envMapIntensity: 0.75 }) : new MeshStandardMaterial({ color: 0xffffff, roughness: 0.43, metalness: 0 }), "back", studio, { grain: 0.085, spec: 2.1, diff: 0.6, pars: HX,
    metal: `{float y=clamp((vGp.y+178.)/356.+vGp.x*.0007,0.,1.);vec3 c=mix(vec3(.012,.036,.088),vec3(.058,.155,.285),smoothstep(.05,1.,y));diffuseColor.rgb=c;}`,
    end: `{float d=hx(vGp.xy-vec2(${cx.toFixed(1)},${(cy - 3).toFixed(1)}),${(IN + 0.4).toFixed(2)});outgoingLight*=1.-.62*exp(-max(d,0.)/4.6);}` });
  const crystal = lit(new MeshStandardMaterial({ color: 0x16324f, metalness: 0.55, roughness: 0.1, envMapIntensity: 0.9 }), "crystal", studio, { spec: 1.9, diff: 0.5, uni: { tI: { value: flake } }, pars: "uniform sampler2D tI;",
    glow: "{float r=length(vGp.xy);totalEmissiveRadiance+=vec3(.05,.16,.34)*(.10+.35*smoothstep(26.,42.,r));}" });
  const dark = lit(new MeshStandardMaterial({ color: 0x050608, roughness: 0.4, metalness: 0.25, envMapIntensity: 0.6 }), "dark", studio, { spec: 0.7 });

  /* ---------- the frame ---------- */
  const btn = (h, x, y) => { const b = new RoundedBoxGeometry(2.3, h, 5.2, 3, 1); b.translate(x, y, 0); return b; }, gap = (h, x, y) => { const b = new RoundedBoxGeometry(1.2, h + 1.5, 6.6, 2, 0.6); b.translate(x, y, 0); return b; };
  add(merge([sweep(path, [[[0.36, 6.35], [0.17, 5.3], [0.05, 3.4], [0, 1.1], [0, -1.1], [0.05, -3.4], [0.17, -5.3], [0.36, -6.35]]]), btn(34, PW / 2 + 0.5, 58), btn(23, -PW / 2 - 0.5, 88), btn(23, -PW / 2 - 0.5, 58)]), metal);
  add(merge([gap(34, PW / 2 - 0.45, 58), gap(23, -PW / 2 + 0.45, 88), gap(23, -PW / 2 + 0.45, 58)]), dark);
  add(sweep(path, [[[1.3, 7.15], [0.86, 6.98], [0.36, 6.35]], [[0.36, -6.35], [0.86, -6.98], [1.3, -7.15]]]), polish);
  add(merge([sweep(path, [[[4.2, ZF], [2.4, ZF - 0.04], [1.6, ZF - 0.16], [1.3, 7.15]]]), sweep(path, [[[9, ZF], [4.2, ZF]]])]), dark);          // the black glass around the screen (the screen itself covers the middle)
  add(merge([sweep(path, [[[1.3, -7.15], [1.75, -7.42], [3, -7.74], [5.4, -7.98], [9, -ZK + 0.03], [13, -ZK]]]), cap(path, 13, -ZK, -1, PW, PH)]), back);
  { // underneath: the charging port, the speaker, two screws
    const f = (r, x, sx = 1) => { const c = new CircleGeometry(r, 14); c.scale(sx, 1, 1); c.rotateX(Math.PI / 2); c.translate(x, -PH / 2 - 0.06, 0); return c; }, slot = new RoundedBoxGeometry(17, 0.5, 5.4, 3, 0.24); slot.translate(0, -PH / 2 + 0.16, 0);
    add(merge([slot, ...[20, 24.4, 28.8, 33.2].flatMap((x) => [f(1.15, x), f(1.15, -x)]), f(1.5, 14), f(1.5, -14)]), dark);
  }

  /* ---------- the Ice crystal camera (built looking to the front, then turned to the back) ---------- */
  const cam = new Group(); cam.position.set(cx, cy, -ZK); cam.rotation.y = Math.PI; g.add(cam);
  const put = (geom, m) => { const x = new Mesh(geom, m); cam.add(x); return x; }, hex = polygon(6, HEX, HR, level > 1 ? 8 : 5), N = level > 1 ? 72 : 40, circ = (r) => polygon(0, r, 0, N), IT = 14.6, Z1 = 1.95, Z2 = 4.5;
  put(sweep(hex, [[[1.15, Z1], [0.5, Z1 - 0.22], [0, Z1 - 0.75]], [[0, Z1 - 0.75], [0, -0.4]]]), polish);
  put(merge([sweep(hex, [[[IT, Z2], [1.15, Z1]]]), cap(hex, IT, Z2, 1, 1, 1)]), crystal);
  const R = 21.6; put(sweep(circ(R), [[[0, 8.4], [0, Z2 - 0.1]]]), metal);                                            // the ring of the big lens: satin wall, polished edge, black inside
  put(sweep(circ(R), [[[2.3, 9.0], [1.4, 9.12], [0.5, 8.92], [0, 8.4]]]), polish); put(sweep(circ(R), [[[3.3, 7.6], [2.3, 9.0]]]), dark);
  const small = [], glassS = [], O = new Object3D(), facet = (deg) => { const a = (deg * Math.PI) / 180, r = IN - 1.15 - (IT - 1.15) * 0.5; O.position.set(Math.cos(a) * r, Math.sin(a) * r, (Z1 + Z2) / 2); O.up.set(0, 0, 1); O.rotation.set(0, 0, 0); const k = Math.atan2(Z2 - Z1, IT - 1.15); O.rotation.order = "ZYX"; O.rotation.set(0, k, a); O.updateMatrix(); return O.matrix; };
  for (const deg of [240, 300]) { const M = facet(deg).clone(), c = polygon(0, 5.6, 0, 32); const a = sweep(c, [[[1.3, 1.95], [0.8, 2.02], [0.3, 1.9], [0, 1.5]], [[0, 1.5], [0, -1.2]]]); a.applyMatrix4(M); small.push(a); const e = cap(c, 1.2, 1.5, 1, 11.2, 11.2); e.applyMatrix4(M); glassS.push(e); }
  put(merge(small), polish);
  { const c = new CircleGeometry(4.1, 28); c.translate(0, 0, 0.12); c.applyMatrix4(facet(60)); put(c, new ShaderMaterial({ uniforms: { ...studio.U }, vertexShader: "varying vec2 vP;varying vec3 vW;varying vec3 vN;void main(){vP=(uv-.5)*2.;vW=(modelMatrix*vec4(position,1.)).xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",
      fragmentShader: `varying vec2 vP;varying vec3 vW;varying vec3 vN;${LAMPS}void main(){float r=length(vP);vec3 V=normalize(cameraPosition-vW);vec3 n=normalize(vN+vec3(vP*(fract(r*6.)-.5)*.35,0.));vec3 c=vec3(.40,.33,.20)*(.35+.65*smoothstep(.95,.2,r))*(.75+.25*cos(r*38.));c*=.35+lampsD(vW,vN)*.8;c+=lamps(vW,reflect(-V,n),.02)*.12;c=mix(c,vec3(.01),smoothstep(.90,.98,r));gl_FragColor=vec4(c,1.);${OUT}}` }));
    const d = new CircleGeometry(0.85, 14); d.translate(0, 0, 0.14); d.applyMatrix4(facet(120)); put(d, dark); }

  // the words around the lens, as on a real one
  const cv = document.createElement("canvas"); cv.width = cv.height = level > 1 ? 768 : 384; const words = new CanvasTexture(cv); words.anisotropy = aniso;
  function drawWords() {
    const S = cv.width, x = cv.getContext("2d"), s = "ICE UPDATE   24 mm   f/1.6   "; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#000"; x.fillRect(0, 0, S, S); x.translate(S / 2, S / 2); x.fillStyle = "#fff"; x.font = `600 ${S * 0.047}px Inter, system-ui, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle";
    const w = [...s].map((c) => x.measureText(c).width + S * 0.006); let a = -0.9; for (let i = 0; i < s.length; i++) { a += w[i] / 2 / (S * 0.405); x.save(); x.rotate(a); x.translate(0, -S * 0.405); x.fillText(s[i], 0, 0); x.restore(); a += w[i] / 2 / (S * 0.405); }
    words.needsUpdate = true;
  }
  drawWords();
  /* the glass: black steps going down into the lens (each one deeper, so they shift when it turns), coloured coating, and the lamps as bright windows */
  const eye = (big) => new ShaderMaterial({ uniforms: { ...studio.U, tW: { value: words } }, defines: { BIG: big ? 1 : 0 },
    vertexShader: "varying vec2 vP;varying vec3 vE;varying vec3 vW;varying vec3 vX;varying vec3 vY;varying vec3 vZ;void main(){vP=(uv-.5)*2.;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;mat3 m=mat3(modelMatrix);vX=normalize(m*vec3(1.,0.,0.));vY=normalize(m*vec3(0.,1.,0.));vZ=normalize(m*normal);gl_Position=projectionMatrix*viewMatrix*w;}",
    fragmentShader: `varying vec2 vP;varying vec3 vW;varying vec3 vX;varying vec3 vY;varying vec3 vZ;uniform sampler2D tW;${LAMPS}
      float ring(float r,float a,float w){float d=max(fwidth(r),w);return smoothstep(d,0.,abs(r-a));}
      void main(){vec3 V=normalize(cameraPosition-vW);vec3 e=vec3(dot(V,vX),dot(V,vY),dot(V,vZ));vec2 o=-e.xy/max(e.z,.3);float f=.6+.4*max(e.z,0.);
        vec2 p1=vP+o*.10,p2=vP+o*.24,p3=vP+o*.40,p4=vP+o*.62;float r0=length(vP),r1=length(p1),r2=length(p2),r3=length(p3),r4=length(p4);
        vec3 c=vec3(.0035,.004,.006);
        c+=vec3(.012,.013,.016)*(.6+.4*sin(r1*210.))*smoothstep(.63,.66,r1);                          // fine grooves on the first black step
        #if BIG
        c+=vec3(.50,.55,.62)*texture2D(tW,vP*.5+.5).r*.55;
        #endif
        c+=vec3(.16,.17,.20)*ring(r1,.64,.012)+vec3(.020,.022,.028)*smoothstep(.62,.50,r2)*smoothstep(.44,.48,r2)+vec3(.10,.10,.12)*ring(r2,.46,.010);
        float in_=smoothstep(.46,.43,r2);c+=in_*(vec3(.030,.012,.085)*smoothstep(.44,.05,r3)+vec3(.0,.045,.085)*ring(r3,.30,.07)+vec3(.015,.070,.045)*ring(r3,.19,.05)+vec3(.05,.05,.06)*ring(r4,.155,.012));
        c*=mix(1.,.15,smoothstep(.155,.14,r4)*in_);
        vec3 n0=vZ,n1=normalize(vZ+(vX*vP.x+vY*vP.y)*.42),n2=normalize(vZ-(vX*p2.x+vY*p2.y)*.9),n3=normalize(vZ+(vX*p3.x+vY*p3.y)*1.6);float F=.04+.96*pow(1.-max(e.z,0.),5.);
        vec3 s=lamps(vW,reflect(-V,n0),.003)*(F*5.);                                                     // the flat glass on top: for a moment it is all light
        s+=lamps(vW,reflect(-V,n1),.004)*(F*3.4)*vec3(.80,.90,1.)*smoothstep(1.,.92,r0);                  // the curved glass: a small bright window that wanders
        s+=in_*(lamps(vW,reflect(-V,n2),.006)*.16*vec3(.55,.35,1.)+lamps(vW,reflect(-V,n3),.006)*.13*vec3(.25,1.,.62));                                              // coloured ghosts deeper in the lens
        c=c*f+s;c=mix(c,vec3(.006),smoothstep(.965,.985,r0));gl_FragColor=vec4(min(c,vec3(2.2)),1.);${OUT}}` });
  { const c = circ(R); put(cap(c, 3.2, 7.9, 1, 2 * (R - 3.2), 2 * (R - 3.2)), eye(true)); } glassS.forEach((e) => { /* their own middle is the middle of the picture */ put(e, eye(false)); });

  /* ---------- the marks on the back: the snowflake and the name ---------- */
  const inlay = (o) => lit(new MeshStandardMaterial({ color: 0xe6f0fa, metalness: 1, roughness: 0.16, envMapIntensity: 1, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, ...o }), "inlay", studio, { spec: 1.1 });
  const logo = new Mesh(new PlaneGeometry(44, 44), inlay({ map: flake })); logo.rotation.y = Math.PI; logo.position.set(0, -22, -ZK - 0.08); logo.renderOrder = 1; g.add(logo); logo.material.emissive.setRGB(0.35, 0.72, 1); logo.material.emissiveIntensity = 0.3; logo.material.emissiveMap = null;
  const nc = document.createElement("canvas"); nc.width = 512; nc.height = 64; const name = new CanvasTexture(nc); name.colorSpace = SRGBColorSpace; name.anisotropy = aniso;
  function drawName() { const x = nc.getContext("2d"); x.clearRect(0, 0, 512, 64); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "600 40px Sora, Inter, system-ui, sans-serif"; const s = "ICE UPDATE", w = [...s].map((c) => x.measureText(c).width + 9); let a = 256 - w.reduce((p, q) => p + q, 0) / 2; [...s].forEach((c, i) => { x.fillText(c, a + w[i] / 2, 34); a += w[i]; }); name.needsUpdate = true; }
  drawName(); const mark = new Mesh(new PlaneGeometry(64, 8), inlay({ map: name })); mark.rotation.y = Math.PI; mark.position.set(0, -146, -ZK - 0.08); mark.renderOrder = 1; g.add(mark);
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("600 20px Inter"), document.fonts.load("600 20px Sora")]).then(() => { drawWords(); drawName(); }, () => {});

  return { group: g, metal, logo, textures: [words, name], L, ringAt: { cx, cy, z: -ZK - Z2, r: R } , cam, circ };
}
