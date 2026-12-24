/* Ice Update · Pocket gold, real 3D.
   One WebGL scene (three.js) for the phone, hologram, cards and floor; the page's text, bear and buttons stay as normal HTML on top.
   Loaded after gsap, ScrollTrigger, SplitText, Lenis, replays.js, bear-data.js and common.js (window.P). */
import {
  WebGLRenderer, WebGLRenderTarget, Scene, PerspectiveCamera, OrthographicCamera, Group, Mesh, Points, LineSegments,
  PlaneGeometry, BoxGeometry, CylinderGeometry, CircleGeometry, SphereGeometry, TorusGeometry, RingGeometry,
  ShapeGeometry, ExtrudeGeometry, EdgesGeometry, BufferGeometry, Float32BufferAttribute, Shape,
  MeshBasicMaterial, MeshStandardMaterial, MeshPhysicalMaterial, ShaderMaterial, LineBasicMaterial,
  CanvasTexture, Texture, Color, Vector2, Vector3, Matrix4, Raycaster, PMREMGenerator,
  AmbientLight, DirectionalLight, PointLight,
  HalfFloatType, SRGBColorSpace, NeutralToneMapping, AdditiveBlending, DoubleSide, BackSide, LinearFilter
} from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

(() => {
  const P = window.P; if (!P) return;
  const { ease, lerp, seg, back, clamp, $, show, win, ptr, still } = P;
  const DEG = Math.PI / 180;

  /* ---------- WebGL 2, or the lighter page ---------- */
  const glCanvas = $("gl");
  let renderer = null;
  try { renderer = new WebGLRenderer({ canvas: glCanvas, antialias: false, powerPreference: "high-performance", stencil: false }); } catch (e) { renderer = null; }
  if (!renderer || !renderer.capabilities.isWebGL2) { location.replace(window.ICE_FALLBACK || "lite.html"); return; }

  const LEN = P.smooth(); P.band();
  const LOGOS = window.ICE_LOGOS ?? "logos/", BEAR = window.ICE_BEAR ?? "";
  const BROKERS = [
    ["Exness", "exness", "https://one.toexness.com/a/u7ri74yyki"],
    ["TMGM", "tmgm", "https://portal.tmgm.com/register?r_code=IB1750392878A"],
    ["Alchemy Markets", "alchemy-markets", "https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],
    ["GIFX Prime", "gifx-prime", "https://secure.gifxprime.com/register?refcode=G8033308"],
    ["MH Markets", "mh-markets", "https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],
    ["CPT Markets", "cpt-markets", "https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],
    ["Sthirix", "sthirix", "https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],
    ["Ambitious Fincorp", "ambitious-fincorp", "https://trade.ambitiousfincorp.com/register?refcode=R3142067"]
  ];
  const NOTES = [
    ["#6a4cff", "play", "New lesson is live", "Support and resistance, in 60 seconds", "now"],
    ["#f0a91a", "diamond", "Gold update", "What moved gold today, in plain words", "2m"],
    ["#2a2550", "snow", "Ask Ice answered you", "\u201CWhy did gold go up today?\u201D", "5m"]
  ];
  const img = s => `${LOGOS}${s}.jpg`;
  $("bgrid").innerHTML = BROKERS.map(([n, s, u]) => `<a href="${u}" target="_blank" rel="noopener sponsored" aria-label="${n}"><img src="${img(s)}" alt="${n}" loading="lazy"></a>`).join("");

  /* ---------- the story map: the chapters keep their timing, the 3D hologram sits between H0 and H1 ---------- */
  const H0 = .5, H1 = .7, OLD = .615;
  const oldOf = x => x < H0 ? x * OLD / H0 : x < H1 ? OLD : OLD + (x - H1) * (1 - OLD) / (1 - H1);
  const newOf = o => o <= OLD ? o * H0 / OLD : H1 + (o - OLD) * (1 - H1) / (1 - OLD);
  const CH = [["Start", 0], ["Spin", newOf(.045)], ["Alerts", newOf(.17)], ["Inside", newOf(.33)], ["3D", H0 + .015], ["Brokers", newOf(.665)], ["Join", newOf(.935)]];

  /* ---------- real gold data ---------- */
  const days = P.goldDays();
  const rangeOf = d => { const s = d.b.slice(-16); return Math.max(...s.map(x => x[1])) - Math.min(...s.map(x => x[2])); };
  const HDAY = days.length ? days.slice().sort((a, b) => rangeOf(b) - rangeOf(a))[0] : null;
  let di = 0, bi = 6, grow = 1, shown = null, gt0 = 0;

  /* ---------- renderer, camera, post effects ---------- */
  const stage = $("stage"), view = $("view"), chapNav = $("chap");
  let W = view.clientWidth || innerWidth, H = view.clientHeight || innerHeight, DPR = Math.min(devicePixelRatio || 1, 1.75), lite = false;
  let k = 1, PW = 172, PH = 356, D = 15, BS = 3.5, RAD = 30, FY = -300, RR = 140, CW = 116, CHt = 70, NW = 330, HMAX = 195;
  const FOV = 40, camZ = () => H / (2 * Math.tan(FOV / 2 * DEG));
  renderer.setPixelRatio(DPR); renderer.setSize(W, H, false);
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1;
  const composer = new EffectComposer(renderer, new WebGLRenderTarget(W * DPR, H * DPR, { type: HalfFloatType, samples: 4 }));
  composer.setPixelRatio(DPR); composer.setSize(W, H);
  const camera = new PerspectiveCamera(FOV, W / H, 5, 20000); camera.position.set(0, 0, camZ());
  const scene = new Scene();

  // night sky (the same light beams, stars and tap ripple as before), drawn first
  const bgScene = new Scene(), bgCam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const bgU = { uV: { value: new Vector2(W * DPR, H * DPR) }, uT: { value: 0 }, uA: { value: 0 }, uS: { value: 0 }, uK: { value: new Vector3(0, 0, 9) } };
  bgScene.add(new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `uniform vec2 uV;uniform float uT;uniform float uA;uniform float uS;uniform vec3 uK;
    void main(){vec2 uv=gl_FragCoord.xy/uV;float a=uV.x/uV.y;vec2 p=uv*vec2(a,1.);
      vec3 col=mix(vec3(.008,.01,.028),vec3(.03,.028,.075),uv.y);
      for(int i=0;i<3;i++){float fi=float(i);
        float x=a*(.2+.3*fi)+sin(uT*.18+fi*2.1)*.14*a+uS*.004*(fi-1.);
        float d=p.x-x-(p.y-.6)*(.5-.45*fi);
        float beam=exp(-d*d*(26.+fi*12.))*smoothstep(.05,1.,uv.y);
        vec3 c=fi<.5?vec3(.5,.35,1.):fi<1.5?vec3(.15,.8,1.):vec3(.95,.35,.85);
        col+=c*beam*(.22+.08*sin(uT*.7+fi*1.7)+abs(uS)*.012);}
      vec2 c=p-vec2(a*.5,.53);col+=vec3(.42,.32,1.)*exp(-dot(c,c)*5.)*(.12+uA*.4);
      vec2 g=floor(gl_FragCoord.xy/2.5);float h=fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453);
      col+=vec3(.8,.85,1.)*step(.9982,h)*(.45+.55*sin(uT*1.6+h*80.))*smoothstep(.2,.8,uv.y);
      if(uK.z<1.5){vec2 tp=vec2(uK.x*a,uK.y);float dr=length(p-tp);float r=uK.z*.75;
        col+=vec3(.35,.85,1.)*exp(-pow((dr-r)*30.,2.))*(1.-uK.z/1.5)*.7;
        col+=vec3(.5,.4,1.)*exp(-dr*dr*40.)*max(0.,.4-uK.z)*.8;}
      gl_FragColor=vec4(pow(max(col,0.),vec3(2.2)),1.);}` })));
  const rpMain = new RenderPass(scene, camera); rpMain.clear = false; rpMain.clearDepth = true;
  const bloom = new UnrealBloomPass(new Vector2(W, H), .8, .55, 1.0);
  // a camera finish: soft vignette, film grain, and colour fringes at the edges that grow when you scroll fast
  const finish = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uCA: { value: .012 } },
    vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform sampler2D tDiffuse;uniform float uT;uniform float uCA;varying vec2 vUv;
    void main(){vec2 d=vUv-.5;float r=dot(d,d);vec2 o=d*r*uCA*4.;
      vec3 c=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);
      c*=1.-r*.6;float n=fract(sin(dot(vUv*vec2(1931.1,1723.7)+fract(uT),vec2(12.9898,78.233)))*43758.5453);
      c+=(n-.5)*.03;gl_FragColor=vec4(c,1.);}` });
  composer.addPass(new RenderPass(bgScene, bgCam)); composer.addPass(rpMain); composer.addPass(bloom); composer.addPass(new OutputPass()); composer.addPass(finish);

  /* ---------- studio light: a purple-to-cyan room with soft boxes, so metal and glass have something real to reflect ---------- */
  const pmrem = new PMREMGenerator(renderer), envScene = new Scene();
  envScene.add(new Mesh(new SphereGeometry(100, 48, 24), new ShaderMaterial({ side: BackSide, depthWrite: false,
    vertexShader: "varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: "varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.32,.24,1.),hor=vec3(.12,.75,1.),bot=vec3(.015,.015,.04);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));c*=.55;c+=vec3(1.)*pow(max(0.,1.-abs(y-.05)*8.),6.)*.5;gl_FragColor=vec4(c,1.);}" })));
  const softbox = (w, h, x, y, z, col, s) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(col).multiplyScalar(s), side: DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m); };
  softbox(70, 16, 0, 75, 25, 0xffffff, 5); softbox(16, 70, -85, 5, 25, 0xb3a6ff, 3.5); softbox(16, 70, 85, 5, 10, 0x5ee7ff, 3.5); softbox(50, 30, 10, 30, -85, 0xffffff, 1.6);
  scene.environment = pmrem.fromScene(envScene, .015, .1, 1000).texture;
  scene.add(new AmbientLight(0x8890b0, .25));
  const key = new DirectionalLight(0xffffff, 1.3); key.position.set(-300, 600, 800); scene.add(key);
  const rimA = new PointLight(0x8f7dff, 2.4, 0, 0), rimB = new PointLight(0x5ee7ff, 2.4, 0, 0); scene.add(rimA, rimB);

  /* ---------- drawing helpers for the screen, cards and glows ---------- */
  const ANI = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const mkC = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; };
  const ctex = (c, srgb = true, mip = true) => { const t = new CanvasTexture(c); if (srgb) t.colorSpace = SRGBColorSpace; t.anisotropy = ANI; if (!mip) { t.generateMipmaps = false; t.minFilter = LinearFilter; } return t; };
  const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", F = (w, px) => `${w} ${px}px ${FONT}`;
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  function snowflake(g, cx, cy, r, col, lw) {
    g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = "round";
    for (let i = 0; i < 6; i++) { g.save(); g.translate(cx, cy); g.rotate(i * Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r); g.moveTo(-r * .3, -r * .72); g.lineTo(0, -r * .48); g.lineTo(r * .3, -r * .72); g.stroke(); g.restore(); }
    g.restore();
  }
  const playIcon = (g, cx, cy, s, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(cx - s * .35, cy - s * .45); g.lineTo(cx + s * .5, cy); g.lineTo(cx - s * .35, cy + s * .45); g.closePath(); g.fill(); };
  const diamondIcon = (g, cx, cy, s, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(cx, cy - s * .55); g.lineTo(cx + s * .45, cy); g.lineTo(cx, cy + s * .55); g.lineTo(cx - s * .45, cy); g.closePath(); g.fill(); };
  function radialTex(stops, size = 256) {
    const [c, g] = mkC(size, size), gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(([o, col]) => gr.addColorStop(o, col)); g.fillStyle = gr; g.fillRect(0, 0, size, size); return ctex(c, false);
  }
  const glowTex = radialTex([[0, "rgba(255,255,255,1)"], [.25, "rgba(255,255,255,.45)"], [.6, "rgba(255,255,255,.1)"], [1, "rgba(255,255,255,0)"]]);
  const shadowTex = radialTex([[0, "rgba(0,0,0,.85)"], [.5, "rgba(0,0,0,.35)"], [1, "rgba(0,0,0,0)"]]);
  function frameTex(w, h, inset, r) {
    const [c, g] = mkC(w, h); g.shadowColor = "#ffffff"; g.shadowBlur = inset * .8; g.strokeStyle = "#ffffff"; g.lineWidth = 3;
    rr(g, inset, inset, w - inset * 2, h - inset * 2, r); g.stroke(); g.stroke(); return ctex(c, false);
  }
  const TX = {
    cardFrame: frameTex(256, 160, 16, 30),
    phoneFrame: frameTex(256, 530, 12, 40),
    holoFrame: (() => { const [c, g] = mkC(256, 512); g.fillStyle = "rgba(255,255,255,.12)"; rr(g, 4, 4, 248, 504, 20); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 4; g.stroke(); return ctex(c, false); })(),
    roundA: (() => { const [c, g] = mkC(256, 154); g.fillStyle = "#000"; g.fillRect(0, 0, 256, 154); g.fillStyle = "#fff"; rr(g, 0, 0, 256, 154, 30); g.fill(); return ctex(c, false); })(),
    snow: (() => { const [c, g] = mkC(256, 256); g.shadowColor = "#5ee7ff"; g.shadowBlur = 22; snowflake(g, 128, 128, 84, "#ffffff", 13); snowflake(g, 128, 128, 84, "#ffffff", 9); return ctex(c, false); })(),
    bar: (() => { const [c, g] = mkC(256, 8); const gr = g.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, "#8f7dff"); gr.addColorStop(1, "#5ee7ff"); g.fillStyle = gr; g.fillRect(0, 0, 256, 8); return ctex(c); })()
  };

  // the phone screen: a still page (header, labels), a price strip that changes, and the brokers page
  const SU = 512 / 165;
  const [scA, gA] = mkC(512, 1083), TXA = ctex(scA);
  function drawScreenA() {
    const g = gA, u = SU, w = 512, h = 1083, gr = g.createLinearGradient(0, 0, w * .4, h);
    gr.addColorStop(0, "#151b36"); gr.addColorStop(.6, "#0a0d1a"); gr.addColorStop(1, "#131b36");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.textBaseline = "top"; g.fillStyle = "rgba(233,237,255,.8)"; g.font = F(600, 10 * u); g.fillText("Ice Update", 16 * u, 13 * u);
    snowflake(g, w - 18 * u, 18 * u, 5 * u, "rgba(233,237,255,.8)", 1.2 * u);
    g.fillStyle = "rgba(233,237,255,.7)"; g.fillText("Gold \u00B7 XAUUSD", 16 * u, 36 * u);
    const d = days[di]; g.textBaseline = "bottom"; g.font = F(600, 8 * u); g.fillStyle = "rgba(233,237,255,.55)";
    if (d) g.fillText("Replay of real gold \u00B7 " + P.dateOf(d.t), 16 * u, h - 10 * u);
    TXA.needsUpdate = true;
  }
  const [scB, gB] = mkC(512, 1083), TXB = ctex(scB);
  function drawScreenB() {
    const g = gB, u = SU, w = 512, h = 1083, gr = g.createLinearGradient(0, 0, w * .4, h);
    gr.addColorStop(0, "#151b36"); gr.addColorStop(.6, "#0a0d1a"); gr.addColorStop(1, "#131b36");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.textBaseline = "top"; g.fillStyle = "rgba(233,237,255,.8)"; g.font = F(600, 10 * u); g.fillText("Ice Update", 16 * u, 13 * u);
    snowflake(g, w - 18 * u, 18 * u, 5 * u, "rgba(233,237,255,.8)", 1.2 * u);
    g.fillStyle = "#e9edff"; g.font = F(800, 20 * u); g.fillText("Brokers", 16 * u, 34 * u);
    g.fillStyle = "rgba(233,237,255,.7)"; g.font = F(600, 10 * u); g.fillText("8 trusted brokers", 16 * u, 58 * u);
    TXB.needsUpdate = true;
  }
  const [scP, gP] = mkC(512, 143), TXP = ctex(scP, true, false);
  let priceTxt = "\u2014", chgTxt = "", chgCol = "#3ee6a4", priceDirty = true;
  const pCol = { r: 233, g: 237, b: 255, glow: 0 };
  function drawPrice() {
    const g = gP, u = SU; g.clearRect(0, 0, 512, 143); g.textBaseline = "top";
    g.font = F(800, 22 * u); g.fillStyle = `rgb(${pCol.r | 0},${pCol.g | 0},${pCol.b | 0})`;
    if (pCol.glow > .02) { g.shadowColor = g.fillStyle; g.shadowBlur = 28 * pCol.glow; }
    g.fillText(priceTxt, 16 * u, 2 * u); g.shadowBlur = 0;
    g.font = F(600, 10 * u); g.fillStyle = chgCol; g.fillText(chgTxt, 16 * u, 30 * u);
    TXP.needsUpdate = true; priceDirty = false;
  }
  const [scM, gM] = mkC(512, 680), TXM = ctex(scM);
  const logoImgs = [], logoTex = BROKERS.map(([n, s], i) => {
    const im = new Image(), t = new Texture(im); t.colorSpace = SRGBColorSpace; t.anisotropy = ANI;
    im.onload = () => { t.needsUpdate = true; drawMini(); }; im.src = img(s); logoImgs[i] = im; return t;
  });
  function drawMini() {
    const g = gM, cw = 512 * .464, chh = cw * .6, gap = (512 - cw * 2), rowGap = (680 - chh * 4) / 3;
    g.clearRect(0, 0, 512, 680);
    logoImgs.forEach((im, i) => {
      if (!im || !im.complete || !im.naturalWidth) return;
      const x = (i % 2) * (cw + gap), y = Math.floor(i / 2) * (chh + rowGap);
      g.save(); rr(g, x, y, cw, chh, 26); g.clip(); g.drawImage(im, x, y, cw, chh); g.restore();
    });
    TXM.needsUpdate = true;
  }
  // the chart layer: a replay of real gold, the newest candle grows, the price counts up
  const [scC, gC] = mkC(384, 298), TXC = ctex(scC, true, false);
  function drawChart(gw) {
    const d = days[di]; if (!d) return;
    const g = gC, Wc = 384, Hc = 298, bars = d.b.slice(0, bi), n = d.b.length, u = 384 / 152;
    let lo = Infinity, hi = -Infinity; d.b.forEach(b => { lo = Math.min(lo, b[2]); hi = Math.max(hi, b[1]); });
    const y = v => 6 * u + (hi - v) / (hi - lo) * (Hc - 12 * u), sp = Wc / n;
    g.clearRect(0, 0, Wc, Hc);
    g.strokeStyle = "rgba(255,255,255,.08)"; g.lineWidth = 2;
    for (let q = 1; q < 4; q++) { g.beginPath(); g.moveTo(0, Hc * q / 4); g.lineTo(Wc, Hc * q / 4); g.stroke(); }
    bars.forEach(([o, h, l, c], i) => {
      const last = i === bars.length - 1, s = last ? gw : 1, x = sp * i + sp / 2, col = c >= o ? "#3ee6a4" : "#ff6a86";
      const bot = y(Math.min(o, c)), top = y(Math.max(o, c)), wl = y(l), wh = y(h);
      g.globalAlpha = last ? .4 + .6 * s : 1; g.strokeStyle = g.fillStyle = col; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, wl); g.lineTo(x, wl - (wl - wh) * s); g.stroke();
      const bh = Math.max(3, bot - top) * s; g.fillRect(x - sp * .32, bot - bh, sp * .64, bh);
      if (last) { g.shadowColor = col; g.shadowBlur = 16 * s; g.fillRect(x - sp * .32, bot - bh, sp * .64, bh); g.shadowBlur = 0; }
      g.globalAlpha = 1;
    });
    const last = bars[bars.length - 1][3], open = d.b[0][0], ch = last - open;
    g.setLineDash([6, 6]); g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y(last)); g.lineTo(Wc, y(last)); g.stroke(); g.setLineDash([]);
    TXC.needsUpdate = true;
    const from = shown == null ? last : shown, now = from + (last - from) * ease(gw);
    priceTxt = "$" + now.toFixed(2); if (gw >= 1) shown = last;
    chgTxt = (ch >= 0 ? "\u25B2 +" : "\u25BC ") + ch.toFixed(2) + " today"; chgCol = ch >= 0 ? "#3ee6a4" : "#ff6a86"; priceDirty = true;
  }
  // the two cards on the screen
  const LU = 512 / 148;
  const [scL, gL] = mkC(512, 173), TXL = ctex(scL);
  function drawLesson() {
    const g = gL, u = LU; g.clearRect(0, 0, 512, 173);
    rr(g, 0, 0, 512, 173, 14 * u); g.fillStyle = "rgba(255,255,255,.97)"; g.fill();
    rr(g, 12 * u, 10 * u, 30 * u, 30 * u, 10 * u); g.fillStyle = "#6a4cff"; g.fill(); playIcon(g, 27 * u, 25 * u, 13 * u, "#fff");
    g.textBaseline = "top"; g.fillStyle = "#17132a"; g.font = F(600, 10.5 * u); g.fillText("Lesson 12", 52 * u, 9 * u);
    g.fillStyle = "#6a6480"; g.font = F(500, 10 * u); g.fillText("Support and resistance", 52 * u, 22 * u);
    rr(g, 52 * u, 37 * u, 84 * u, 4 * u, 2 * u); g.fillStyle = "#ece9f7"; g.fill();
    TXL.needsUpdate = true;
  }
  const [scK, gK] = mkC(512, 173), TXK = ctex(scK, true, false);
  let askText = "", askTyping = false, askDots = -1;
  function drawAsk(t = 0) {
    const g = gK, u = LU; g.clearRect(0, 0, 512, 173);
    rr(g, 0, 0, 512, 173, 14 * u); g.fillStyle = "rgba(255,255,255,.97)"; g.fill();
    rr(g, 12 * u, 10 * u, 30 * u, 30 * u, 10 * u); g.fillStyle = "#17132a"; g.fill(); snowflake(g, 27 * u, 25 * u, 8 * u, "#fff", 1.8 * u);
    g.textBaseline = "top"; g.fillStyle = "#17132a"; g.font = F(600, 10.5 * u); g.fillText("Ask Ice", 52 * u, 11 * u);
    g.fillStyle = "#6a6480"; g.font = F(500, 10 * u);
    if (askTyping) {
      g.fillText("Ice is typing", 52 * u, 25 * u); const x0 = 52 * u + g.measureText("Ice is typing ").width;
      for (let i = 0; i < 3; i++) { const b = Math.max(0, Math.sin(t * 7 - i * .9)); g.globalAlpha = .4 + .6 * b; g.beginPath(); g.arc(x0 + i * 7 * u, 31 * u - b * 2 * u, 1.7 * u, 0, Math.PI * 2); g.fill(); }
      g.globalAlpha = 1;
    } else {
      let s = askText; while (s.length > 1 && g.measureText(s).width > 90 * u) s = s.slice(0, -1);
      g.fillText(s, 52 * u, 25 * u);
    }
    TXK.needsUpdate = true;
  }
  function noteTex([col, icon, title, sub, when]) {
    const w = 660, h = 120, s = 2, [c, g] = mkC(w, h);
    rr(g, 2, 2, w - 4, h - 4, 18 * s); g.fillStyle = "rgba(22,24,44,.94)"; g.fill(); g.strokeStyle = "rgba(255,255,255,.16)"; g.lineWidth = 2; g.stroke();
    rr(g, 12 * s, (h - 32 * s) / 2, 32 * s, 32 * s, 10 * s); g.fillStyle = col; g.fill();
    const cx = 28 * s, cy = h / 2;
    if (icon === "play") playIcon(g, cx, cy, 13 * s, "#fff"); else if (icon === "diamond") diamondIcon(g, cx, cy, 14 * s, "#fff"); else snowflake(g, cx, cy, 8 * s, "#fff", 2.2 * s);
    g.textBaseline = "alphabetic"; g.fillStyle = "#f1f2ff"; g.font = F(600, 12 * s); g.fillText(title, 54 * s, h / 2 - 3 * s);
    g.fillStyle = "#9aa0c2"; g.font = F(500, 11 * s); g.fillText(sub, 54 * s, h / 2 + 13 * s);
    g.fillStyle = "#8a85a0"; g.font = F(500, 10 * s); g.textAlign = "right"; g.fillText(when, w - 12 * s, 22 * s); g.textAlign = "left";
    return ctex(c);
  }
  const noteTexs = NOTES.map(noteTex);
  function drawStatic() { drawScreenA(); drawScreenB(); drawLesson(); drawAsk(); drawChart(1); drawPrice(); drawMini(); NOTES.forEach((n, i) => { const t = noteTex(n); noteTexs[i].image = t.image; noteTexs[i].needsUpdate = true; t.dispose(); }); }
  drawStatic();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawStatic);

  /* ---------- materials ---------- */
  const cyan = s => new Color(0x5ee7ff).multiplyScalar(s);
  const MAT = {
    titanium: new MeshPhysicalMaterial({ color: 0x4a4f66, metalness: 1, roughness: .26, envMapIntensity: 1.15, clearcoat: .35, clearcoatRoughness: .2 }),
    backGlass: new MeshPhysicalMaterial({ color: 0x1a1d2e, metalness: .15, roughness: .42, envMapIntensity: .9, clearcoat: 1, clearcoatRoughness: .1 }),
    bump: new MeshPhysicalMaterial({ color: 0x23273a, metalness: .3, roughness: .3, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: 1 }),
    lensRing: new MeshPhysicalMaterial({ color: 0x9aa0b8, metalness: 1, roughness: .18, envMapIntensity: 1.3 }),
    lensGlass: new MeshPhysicalMaterial({ color: 0x050608, metalness: 0, roughness: .04, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.5, envMapIntensity: 1.6 }),
    pupil: new MeshPhysicalMaterial({ color: 0x020203, roughness: .1, metalness: 0, emissive: 0x1a2a66, emissiveIntensity: .6, clearcoat: 1 }),
    flash: new MeshBasicMaterial({ color: new Color(0xfff1d6).multiplyScalar(1.3) }),
    logo: new MeshBasicMaterial({ map: TX.snow, color: cyan(2.4), transparent: true, depthWrite: false }),
    scrA: new MeshBasicMaterial({ map: TXA }),
    scrB: new MeshBasicMaterial({ map: TXB, transparent: true, opacity: 0, depthWrite: false }),
    price: new MeshBasicMaterial({ map: TXP, transparent: true, depthWrite: false }),
    mini: new MeshBasicMaterial({ map: TXM, transparent: true, opacity: 0, depthWrite: false }),
    chart: new MeshBasicMaterial({ map: TXC, transparent: true, depthWrite: false }),
    lesson: new MeshBasicMaterial({ map: TXL, transparent: true, depthWrite: false }),
    ask: new MeshBasicMaterial({ map: TXK, transparent: true, depthWrite: false }),
    bar: new MeshBasicMaterial({ map: TX.bar, transparent: true, depthWrite: false }),
    glow: new MeshBasicMaterial({ color: new Color(0xc9bcff).multiplyScalar(1.6), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }),
    glass: new MeshStandardMaterial({ color: 0x000000, metalness: 0, roughness: .06, envMapIntensity: 1.5, transparent: true, blending: AdditiveBlending, depthWrite: false }),
    scan: new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uY: { value: 0 }, uO: { value: 1 } },
      vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.1:0.;a+=exp(-d*d*9000.)*.55;gl_FragColor=vec4(vec3(.37,.9,1.)*a*uO*1.4,a*uO);}" })
  };
  const HM = {};
  [["up", 0x5ee7ff], ["dn", 0xff5fa8]].forEach(([s, hex]) => {
    const c = new Color(hex);
    HM[s] = {
      fill: new MeshBasicMaterial({ color: c.clone().multiplyScalar(1.1), transparent: true, opacity: .3, blending: AdditiveBlending, depthWrite: false }),
      edge: new LineBasicMaterial({ color: c.clone().multiplyScalar(2.3), transparent: true, opacity: .95, blending: AdditiveBlending, depthWrite: false }),
      wick: new MeshBasicMaterial({ color: c.clone().multiplyScalar(2.2), transparent: true, opacity: .9, blending: AdditiveBlending, depthWrite: false })
    };
  });
  const OM = {
    up: new MeshStandardMaterial({ color: 0x35ffb4, emissive: 0x35ffb4, emissiveIntensity: 1.4, roughness: .35, metalness: .2 }),
    dn: new MeshStandardMaterial({ color: 0xff4f8b, emissive: 0xff4f8b, emissiveIntensity: 1.4, roughness: .35, metalness: .2 })
  };

  /* ---------- the glossy floor: a neon grid that fades into the sky, with the phone reflected under it ---------- */
  const floorU = { uOff: { value: 0 }, uC1: { value: new Color(0x8f7dff) }, uC2: { value: new Color(0x5ee7ff) } };
  const floor = new Mesh(new PlaneGeometry(7000, 7000), new ShaderMaterial({ uniforms: floorU, transparent: true, depthWrite: false,
    vertexShader: "varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
    fragmentShader: `uniform float uOff;uniform vec3 uC1;uniform vec3 uC2;varying vec3 vW;
    void main(){vec2 g=vec2(vW.x,vW.z+uOff)/46.;vec2 fw=max(fwidth(g),vec2(1e-4));vec2 q=abs(fract(g-.5)-.5)/fw;float line=1.-min(min(q.x,q.y),1.);
      float d=length(vW.xz);float fl=(1.-smoothstep(150.,1500.,d))*(1.-smoothstep(-200.,320.,vW.z));float base=.86*(1.-smoothstep(300.,1900.,d));
      vec3 lc=mix(uC1,uC2,.5+.5*sin(vW.x*.004+vW.z*.003));vec3 col=vec3(.004,.005,.016)*base+lc*line*fl*.75;
      gl_FragColor=vec4(col,max(base,line*fl*.6));}` }));
  floor.rotation.x = -Math.PI / 2; floor.renderOrder = 1; scene.add(floor);
  const RM = new Matrix4();
  const shockM = new Mesh(new RingGeometry(.92, 1, 96), new MeshBasicMaterial({ color: cyan(3), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, side: DoubleSide }));
  shockM.rotation.x = -Math.PI / 2; shockM.renderOrder = 5; scene.add(shockM);

  /* ---------- build the phone and everything around it (rebuilt when the screen size changes a lot) ---------- */
  const root = new Group(); scene.add(root);
  let built = [], junk = [];
  const G = x => (junk.push(x), x), M = x => (junk.push(x), x);
  const add = (parent, o) => { parent.add(o); built.push(o); return o; };
  function rrShape(w, h, r) {
    const s = new Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
    s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
    s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
    s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
    return s;
  }
  function shapeGeo(w, h, r) {
    const g = new ShapeGeometry(rrShape(w, h, r), 16), p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
    uv.needsUpdate = true; return g;
  }
  let phoneRoot, shell, mirror, body, layers = [], scr = {}, barFill, holo = [], holoHi = null, hGlow, hScan, hDots, cards = [], notes = [], orbit = [], ring, ringGlow, halo, pulseM, contact, floorGlow, zS = 7.5;
  function buildAll() {
    built.forEach(o => o.parent && o.parent.remove(o)); built = []; junk.forEach(x => x.dispose && x.dispose()); junk = [];
    k = Math.min(W / 390, H / 800, 1.6); PW = 172 * k; PH = 356 * k; D = 15 * k; BS = 3.5 * k; RAD = 30 * k; zS = D / 2;
    root.position.y = H * .03;
    FY = root.position.y - PH / 2 - 80 * k;
    RM.makeTranslation(0, FY, 0).multiply(new Matrix4().makeScale(1, -1, 1)).multiply(new Matrix4().makeTranslation(0, -FY, 0));
    floor.position.y = FY; shockM.position.y = FY + .6;

    phoneRoot = add(root, new Group()); phoneRoot.rotation.order = "XZY";
    shell = new Group(); phoneRoot.add(shell);
    // titanium body with rounded corners and rounded edges
    const bt = 4 * k, bodyGeo = G(new ExtrudeGeometry(rrShape(PW, PH, RAD), { depth: D - 2 * bt, bevelEnabled: true, bevelThickness: bt, bevelSize: BS, bevelOffset: -BS, bevelSegments: 6, curveSegments: 20 }));
    bodyGeo.translate(0, 0, -(D - 2 * bt) / 2);
    body = new Mesh(bodyGeo, [MAT.backGlass, MAT.titanium]); shell.add(body);
    // the screen: page, price strip, brokers page, scan light, switch-on glow, and the glass on top
    const sw = PW - 2 * BS, sh = PH - 2 * BS, sr = RAD - BS, scrGeo = G(shapeGeo(sw, sh, sr));
    const sy = s => (PH / 2 - BS) - s * k;
    scr.A = new Mesh(scrGeo, MAT.scrA); scr.A.position.z = zS + .2 * k; shell.add(scr.A);
    scr.B = new Mesh(scrGeo, MAT.scrB); scr.B.position.z = zS + .3 * k; scr.B.renderOrder = 2; shell.add(scr.B);
    const ph = sw * 143 / 512;
    scr.price = new Mesh(G(new PlaneGeometry(sw, ph)), MAT.price); scr.price.position.set(0, sy(50) - ph / 2, zS + .35 * k); scr.price.renderOrder = 2; shell.add(scr.price);
    const mh = sw * .84 * 680 / 512;
    scr.mini = new Mesh(G(new PlaneGeometry(sw * .84, mh)), MAT.mini); scr.mini.position.set(0, sy(76) - mh / 2, zS + .4 * k); scr.mini.renderOrder = 3; shell.add(scr.mini);
    scr.scan = new Mesh(scrGeo, MAT.scan); scr.scan.position.z = zS + .5 * k; scr.scan.renderOrder = 4; shell.add(scr.scan);
    scr.glow = new Mesh(scrGeo, MAT.glow); scr.glow.position.z = zS + .55 * k; scr.glow.renderOrder = 5; shell.add(scr.glow);
    scr.glass = new Mesh(scrGeo, MAT.glass); scr.glass.position.z = zS + 1.9 * k; scr.glass.renderOrder = 12; shell.add(scr.glass);
    // the layers that float up in the exploded view
    layers = [["chart", 152, 118, 158, MAT.chart], ["lesson", 148, 50, 253.5, MAT.lesson], ["ask", 148, 50, 311.5, MAT.ask]].map(([nm, w0, h0, cy, mat], i) => {
      const w = w0 * k, h = h0 * k, grp = new Group(); grp.position.set(0, sy(cy), zS + (.8 + i * .25) * k);
      const mesh = new Mesh(G(new PlaneGeometry(w, h)), mat); mesh.renderOrder = 6 + i; grp.add(mesh); phoneRoot.add(grp);
      let shadow = null;
      if (i) { shadow = new Mesh(G(new PlaneGeometry(w * 1.15, h * 1.5)), M(new MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0, depthWrite: false }))); shadow.position.set(0, sy(cy) - 4 * k, zS + .45 * k); shadow.renderOrder = 3; phoneRoot.add(shadow); }
      return { grp, mesh, w, h, shadow, i };
    });
    const bw = 84 * k, barGeo = G(new PlaneGeometry(bw, 4 * k)); barGeo.translate(bw / 2, 0, 0);
    barFill = new Mesh(barGeo, MAT.bar); barFill.position.set(-74 * k + 52 * k, 25 * k - 39 * k, .3 * k); barFill.renderOrder = 10; layers[1].grp.add(barFill);
    // the back: camera bump with coated lenses, flash, and a glowing snowflake
    const bz = -D / 2, bump = new Group(); bump.position.set(PW / 2 - 47 * k, PH / 2 - 47 * k, bz); shell.add(bump);
    const bumpGeo = G(new ExtrudeGeometry(rrShape(70 * k, 70 * k, 22 * k), { depth: 1.2 * k, bevelEnabled: true, bevelThickness: 1.4 * k, bevelSize: 1.4 * k, bevelOffset: -1.4 * k, bevelSegments: 4, curveSegments: 14 }));
    bumpGeo.translate(0, 0, -2.6 * k); bump.add(new Mesh(bumpGeo, MAT.bump));
    const backZ = -4 * k, ringGeo = G(new CylinderGeometry(10.5 * k, 10.5 * k, 2.4 * k, 48)); ringGeo.rotateX(Math.PI / 2);
    const lensGeo = G(new CircleGeometry(8.3 * k, 48)), pupGeo = G(new CircleGeometry(3.4 * k, 32));
    [[12, 12], [-14, 12], [12, -14]].forEach(([x, y]) => {
      const r = new Mesh(ringGeo, MAT.lensRing); r.position.set(x * k, y * k, backZ - 1.2 * k); bump.add(r);
      const l = new Mesh(lensGeo, MAT.lensGlass); l.position.set(x * k, y * k, backZ - 2.45 * k); l.rotation.y = Math.PI; bump.add(l);
      const pp = new Mesh(pupGeo, MAT.pupil); pp.position.set(x * k, y * k, backZ - 2.5 * k); pp.rotation.y = Math.PI; bump.add(pp);
    });
    const fl = new Mesh(G(new CircleGeometry(3.6 * k, 24)), MAT.flash); fl.position.set(-14 * k, -14 * k, backZ - .1 * k); fl.rotation.y = Math.PI; bump.add(fl);
    const logo = new Mesh(G(new PlaneGeometry(46 * k, 46 * k)), MAT.logo); logo.position.set(0, -10 * k, bz - .25 * k); logo.rotation.y = Math.PI; shell.add(logo);
    const btn = (h, x, y) => { const m = new Mesh(G(new RoundedBoxGeometry(2.4 * k, h * k, 5.5 * k, 2, 1 * k)), MAT.titanium); m.position.set(x, y, 0); shell.add(m); };
    btn(32, PW / 2 + .5 * k, PH * .16); btn(22, -PW / 2 - .5 * k, PH * .26); btn(22, -PW / 2 - .5 * k, PH * .14);
    // its reflection in the floor
    mirror = add(scene, shell.clone(true)); mirror.matrixAutoUpdate = false; mirror.visible = !lite;
    contact = add(scene, new Mesh(G(new PlaneGeometry(PW * 2.2, PW * .9)), M(new MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: .6, depthWrite: false }))));
    contact.rotation.x = -Math.PI / 2; contact.position.set(0, FY + .5, 0); contact.renderOrder = 3;
    floorGlow = add(scene, new Mesh(G(new PlaneGeometry(PW * 4.2, PW * 1.8)), M(new MeshBasicMaterial({ map: glowTex, color: new Color(0x8f7dff).multiplyScalar(.9), transparent: true, opacity: .8, blending: AdditiveBlending, depthWrite: false }))));
    floorGlow.rotation.x = -Math.PI / 2; floorGlow.position.set(0, FY + .8, 0); floorGlow.renderOrder = 4;
    // glow behind the phone, and the pulse when the layers snap shut
    const hs = Math.max(W, H) * 1.1;
    halo = add(root, new Mesh(G(new PlaneGeometry(hs, hs)), M(new MeshBasicMaterial({ map: glowTex, color: new Color(0x7a64ff).multiplyScalar(.55), transparent: true, opacity: .8, blending: AdditiveBlending, depthWrite: false }))));
    halo.position.z = -320 * k;
    pulseM = add(root, new Mesh(G(new PlaneGeometry(PW / .906, PH / .955)), M(new MeshBasicMaterial({ map: TX.phoneFrame, color: cyan(2.4), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }))));
    pulseM.position.z = 30 * k;
    // the hologram: real gold candles that rise out of the screen
    holo = []; holoHi = null; hGlow = hScan = hDots = null;
    if (HDAY) {
      const bars = HDAY.b.slice(-16), n = bars.length;
      let lo = Infinity, hi = -Infinity; bars.forEach(b => { lo = Math.min(lo, b[2]); hi = Math.max(hi, b[1]); });
      HMAX = 195 * k; const K = HMAX / (hi - lo), len = PH - 50 * k, sp = len / n, w = Math.min(15 * k, sp * .7), base = 8 * k;
      hGlow = new Mesh(scrGeo, M(new MeshBasicMaterial({ map: glowTex, color: cyan(1.4), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false })));
      hGlow.position.z = zS + 1 * k; hGlow.renderOrder = 13; phoneRoot.add(hGlow);
      hScan = new Mesh(G(new PlaneGeometry(PW - 26 * k, len)), M(new MeshBasicMaterial({ map: TX.holoFrame, color: cyan(1.1), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, side: DoubleSide })));
      hScan.renderOrder = 14; phoneRoot.add(hScan);
      const boxGeo = G(new BoxGeometry(1, 1, 1)), edgeGeo = G(new EdgesGeometry(boxGeo));
      bars.forEach(([o, h, l, c], i) => {
        const m = c >= o ? HM.up : HM.dn, z0 = (Math.min(o, c) - lo) * K, bh = Math.max(3 * k, Math.abs(c - o) * K), wl = Math.max(2, (h - l) * K);
        const grp = new Group(); grp.position.set(0, sp * (i + .5) - len / 2, zS + 1 * k); grp.scale.z = .001; grp.visible = false;
        const bx = new Mesh(boxGeo, m.fill); bx.scale.set(w, w, bh); bx.position.z = base + z0 + bh / 2; bx.renderOrder = 15;
        const ed = new LineSegments(edgeGeo, m.edge); ed.scale.copy(bx.scale); ed.position.copy(bx.position); ed.renderOrder = 16;
        const wk = new Mesh(boxGeo, m.wick); wk.scale.set(1.6 * k, 1.6 * k, wl); wk.position.z = base + ((h + l) / 2 - lo) * K; wk.renderOrder = 15;
        grp.add(bx, ed, wk); phoneRoot.add(grp);
        const rec = { grp, i, top: base + (h - lo) * K }; holo.push(rec); if (h === hi) holoHi = rec;
      });
      const N = 140, pos = new Float32Array(N * 3), sd = new Float32Array(N);
      for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - .5) * (sw - 20 * k); pos[i * 3 + 1] = (Math.random() - .5) * (PH - 60 * k); sd[i] = Math.random(); }
      const dg = G(new BufferGeometry()); dg.setAttribute("position", new Float32BufferAttribute(pos, 3)); dg.setAttribute("seed", new Float32BufferAttribute(sd, 1));
      hDots = new Points(dg, M(new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending,
        uniforms: { uT: { value: 0 }, uH: { value: HMAX }, uZ0: { value: zS + 2 * k }, uOp: { value: 0 }, uS: { value: 3.2 * k * DPR }, uC: { value: cyan(2.2) } },
        vertexShader: "attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.22,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",
        fragmentShader: "uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d));gl_FragColor=vec4(uC*a*vA*uOp,a*vA*uOp);}" })));
      hDots.frustumCulled = false; hDots.visible = false; hDots.renderOrder = 17; phoneRoot.add(hDots);
      $("hiv").textContent = "$" + hi.toFixed(2);
      $("h-h-p").textContent = `Every candle is 5 minutes of real gold, ${P.dateOf(HDAY.t)}.`;
    }
    // notifications
    NW = Math.min(330, W * .86); const NH = NW * 120 / 660;
    notes = noteTexs.map((t, i) => { const m = add(root, new Mesh(G(new PlaneGeometry(NW, NH)), M(new MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false })))); m.renderOrder = 30 + i; m.visible = false; return { m, i }; });
    // broker cards, and the glowing ring under them
    CW = 116 * k; CHt = CW * .6; RR = Math.min(140 * k, W * .33);
    cards = BROKERS.map(([n, s, u], i) => {
      const grp = add(root, new Group()); grp.visible = false; grp.rotation.order = "YXZ";
      const glow = new Mesh(G(new PlaneGeometry(CW / .875, CHt / .8)), M(new MeshBasicMaterial({ map: TX.cardFrame, color: cyan(2.2), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false })));
      glow.position.z = -.6 * k; grp.add(glow);
      const card = new Mesh(G(new PlaneGeometry(CW, CHt)), M(new MeshBasicMaterial({ map: logoTex[i], alphaMap: TX.roundA, transparent: true })));
      card.userData.url = u; grp.add(card);
      return { grp, card, glow, i, n, u };
    });
    ring = add(root, new Mesh(G(new TorusGeometry(RR * 1.2, 1.1 * k, 8, 200)), M(new MeshBasicMaterial({ color: cyan(2.6), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }))));
    ring.rotation.x = Math.PI / 2;
    ringGlow = add(root, new Mesh(G(new PlaneGeometry(RR * 3.4, RR * 3.4)), M(new MeshBasicMaterial({ map: glowTex, color: cyan(.7), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }))));
    ringGlow.rotation.x = -Math.PI / 2;
    // candles circling the phone
    orbit = [];
    for (let i = 0; i < 8; i++) {
      const up = i % 3 !== 1, h = (16 + (i * 7) % 20) * k, w = 9 * k, grp = add(root, new Group());
      grp.add(new Mesh(G(new BoxGeometry(w, h, w)), up ? OM.up : OM.dn), new Mesh(G(new BoxGeometry(1.6 * k, h + 14 * k, 1.6 * k)), up ? OM.up : OM.dn));
      orbit.push({ grp, i, col: up ? "#35ffb4" : "#ff4f8b", tr: [], sp: .7 + (i % 3) * .15, yo: ((i * 37) % 60 - 30) * k, z: 0 });
    }
  }
  buildAll();

  /* ---------- the replay ticks: a new candle every 0.7 s, the price flashes green or red ---------- */
  setInterval(() => {
    const prevDay = di;
    if (++bi > days[di].b.length) { di = (di + 1) % days.length; bi = 6; shown = null; }
    if (di !== prevDay) drawScreenA();
    gt0 = performance.now(); grow = 0;
    const b = days[di].b, up = b[bi - 1][3] >= (b[bi - 2] || b[bi - 1])[3];
    if (!still) { const c = up ? { r: 62, g: 230, b: 164 } : { r: 255, g: 106, b: 134 }; gsap.fromTo(pCol, { ...c, glow: 1 }, { r: 233, g: 237, b: 255, glow: 0, duration: .9, overwrite: true, onUpdate: () => priceDirty = true }); }
  }, still ? 4000 : 700);

  /* ---------- Ask Ice types its question, then Ice is typing... ---------- */
  const Q = "\u201CWhy did gold go up today?\u201D";
  let askI = 0, askNext = 0, askPhase = 0;
  function askTick(t) {
    if (still) { if (askText !== Q) { askText = Q; askTyping = false; drawAsk(); } return; }
    if (t < askNext) { if (askTyping && Math.floor(t * 12) !== askDots) { askDots = Math.floor(t * 12); drawAsk(t); } return; }
    if (askPhase === 0) { askText = Q.slice(0, ++askI); askTyping = false; drawAsk(t); askNext = t + .055; if (askI >= Q.length) { askPhase = 1; askNext = t + 1.3; } }
    else if (askPhase === 1) { askTyping = true; drawAsk(t); askPhase = 2; askNext = t + 2.2; }
    else { askTyping = false; askI = 0; askPhase = 0; askText = ""; drawAsk(t); askNext = t + .3; }
  }
  // the lesson bar keeps filling
  const barState = { f: .62 };
  if (!still) gsap.fromTo(barState, { f: 0 }, { f: 1, duration: 6, ease: "none", repeat: -1 });

  /* ---------- Ice's polar bear: walks in, waves, reacts to each part of the story, tap him ---------- */
  const bear = (() => {
    const c = $("bearc"), g = c.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
    c.width = 96 * dpr; c.height = 136 * dpr;
    if (!window.BD) return { frame() {}, set() {}, poke() {}, hop() {} };
    const atl = BD.atlas.map((n, i) => { if (i > 1 && i !== 5) return { ok: false }; const a = { img: new Image(), ok: false }; a.img.onload = () => a.ok = true; a.img.src = BEAR + n; return a; });
    const count = n => { let i = 0; while (BD.f[n + i]) i++; return i; };
    const N = { idle: count("idle"), happy: count("happy"), hello: count("hello"), rw: count("rw") };
    let mode = still || !N.rw ? "hello" : "rw", f = 0, acc = 0, want = "idle", said = null, typeTw = null, lock = 0;
    if (mode === "rw") gsap.fromTo("#bear", { x: -130 }, { x: 0, duration: 2, ease: "none", delay: 1, onComplete: () => { mode = "hello"; f = 0; } });
    function frame(dt) {
      acc += dt; const fps = mode === "idle" ? 10 : 12;
      while (acc > 1 / fps) { acc -= 1 / fps; if (++f >= N[mode]) { f = 0; if (mode !== "rw") mode = want; } }
      const d = BD.f[mode + f] || BD.f.idle0, a = atl[d[0]];
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height);
      if (!a || !a.ok) return;
      const kq = c.height * .92 / 160 / (d[0] === 5 ? (BD.rwq || 1) : 1); g.translate(c.width / 2, c.height - 2 * dpr);
      g.drawImage(a.img, d[1], d[2], d[3], d[4], -d[5] * kq, -d[6] * kq, d[3] * kq, d[4] * kq);
    }
    function say(text) {
      if (text === said) return; said = text; const b = $("bub"); if (typeTw) typeTw.kill();
      if (!text) { gsap.to(b, { opacity: 0, scale: .6, duration: .25 }); return; }
      b.textContent = ""; gsap.fromTo(b, { opacity: 0, scale: .5, y: 8 }, { opacity: 1, scale: 1, y: 0, duration: .45, ease: "back.out(2.2)" });
      const o = { n: 0 }; typeTw = gsap.to(o, { n: text.length, duration: still ? 0 : Math.min(.9, text.length * .03), ease: "none", onUpdate: () => b.textContent = text.slice(0, Math.round(o.n)) });
    }
    function set(m, text) {
      if (performance.now() < lock) return;
      if (m !== want) { want = m; if (mode === "idle") { mode = m; f = 0; } }
      say(text);
    }
    function poke(text) { if (mode !== "rw") { mode = "happy"; f = 0; } if (text) { say(text); lock = performance.now() + 1800; } }
    function hop() { if (!still) gsap.fromTo(c, { y: 0 }, { y: -16, duration: .22, ease: "power2.out", yoyo: true, repeat: 1, overwrite: true }); }
    c.addEventListener("pointerdown", () => { poke("Hehe! Tap Join free"); hop(); });
    return { frame, set, poke, hop };
  })();

  /* ---------- taps: sparks, a ripple in the sky, open a broker card, flip the phone; drag sideways to turn it ---------- */
  const fx = $("fx"), fg = fx.getContext("2d"), sparks = [];
  let tap = [0, 0], tapT = -9;
  const sizeFx = () => { const d = Math.min(2, devicePixelRatio || 1); fx.width = innerWidth * d; fx.height = innerHeight * d; fg.setTransform(d, 0, 0, d, 0, 0); };
  sizeFx(); addEventListener("resize", sizeFx);
  function drawSparks() {
    if (!sparks.length) return;
    fg.clearRect(0, 0, innerWidth, innerHeight); const now = performance.now();
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i], e = (now - s.t) / 450; if (e >= 1) { sparks.splice(i, 1); continue; }
      const q = 1 - (1 - e) ** 3, d1 = q * 34, len = 12 * (1 - e);
      fg.strokeStyle = `rgba(94,231,255,${1 - e})`; fg.lineWidth = 2; fg.beginPath();
      fg.moveTo(s.x + Math.cos(s.a) * d1, s.y + Math.sin(s.a) * d1); fg.lineTo(s.x + Math.cos(s.a) * (d1 + len), s.y + Math.sin(s.a) * (d1 + len)); fg.stroke();
    }
    if (!sparks.length) fg.clearRect(0, 0, innerWidth, innerHeight);
  }
  const ray = new Raycaster(), ndc = new Vector2(), flip = { a: 0 };
  let dragging = false, dragYaw = 0, yawV = 0, lastX = 0, lastMoveT = 0, downX = 0, downY = 0, downT = 0;
  if (!still) addEventListener("pointerdown", e => {
    for (let i = 0; i < 10; i++) sparks.push({ x: e.clientX, y: e.clientY, a: i / 10 * Math.PI * 2, t: performance.now() });
    const vr = view.getBoundingClientRect(); tap = [(e.clientX - vr.left) / W, 1 - (e.clientY - vr.top) / H]; tapT = performance.now() / 1000;
  }, { passive: true });
  glCanvas.addEventListener("pointerdown", e => { dragging = true; lastX = downX = e.clientX; downY = e.clientY; downT = lastMoveT = performance.now(); yawV = 0; });
  addEventListener("pointermove", e => {
    if (!dragging) return; const now = performance.now(), dx = e.clientX - lastX;
    dragYaw += dx * .5; yawV = dx * .5 / Math.max(.008, (now - lastMoveT) / 1000); lastX = e.clientX; lastMoveT = now;
  }, { passive: true });
  addEventListener("pointercancel", () => { dragging = false; });
  addEventListener("pointerup", e => {
    if (!dragging) return; dragging = false;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) < 8 && performance.now() - downT < 450) {
      const vr = view.getBoundingClientRect(); ndc.set((e.clientX - vr.left) / W * 2 - 1, -((e.clientY - vr.top) / H) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const live = cards.filter(c => c.grp.visible).map(c => c.card), hitC = live.length ? ray.intersectObjects(live, false)[0] : null;
      if (hitC) { window.open(hitC.object.userData.url, "_blank", "noopener"); return; }
      if (body && ray.intersectObject(body, false).length && !still) gsap.fromTo(flip, { a: 0 }, { a: 360, duration: 1.1, ease: "power3.out", overwrite: true });
    }
  });

  /* ---------- shockwave and camera shake ---------- */
  let shakeT = -9;
  function shock() {
    if (still) return;
    gsap.fromTo(shockM.scale, { x: 30 * k, y: 30 * k, z: 1 }, { x: 560 * k, y: 560 * k, duration: 1.2, ease: "power2.out" });
    gsap.fromTo(shockM.material, { opacity: 1 }, { opacity: 0, duration: 1.2, ease: "power2.out" });
    shakeT = performance.now() / 1000;
  }

  /* ---------- the sky canvas in front: warp streaks, gold dust you can push, comet trails, fireworks ---------- */
  const tc = $("trail"), tg = tc.getContext("2d");
  const sizeTc = () => { const d = Math.min(2, devicePixelRatio || 1); tc.width = W * d; tc.height = H * d; tg.setTransform(d, 0, 0, d, 0, 0); };
  sizeTc();
  const WARP = Array.from({ length: 150 }, () => ({ a: Math.random() * Math.PI * 2, r: 10 + Math.random() * 80, s: .4 + Math.random() * .9 }));
  const DUST = Array.from({ length: 90 }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, z: .25 + Math.random() * .75, vx: 0, vy: 0, tw: Math.random() * 6.28, c: ["243,201,105", "143,125,255", "94,231,255"][i % 3] }));
  const FW = [], fing = { x: -999, y: -999, t: -9 };
  addEventListener("pointermove", e => { const vr = view.getBoundingClientRect(); fing.x = e.clientX - vr.left; fing.y = e.clientY - vr.top; fing.t = performance.now() / 1000; }, { passive: true });
  function firework(x, y) {
    if (still || lite) return;
    const cols = ["243,201,105", "143,125,255", "94,231,255", "255,95,168"], c = cols[Math.random() * cols.length | 0];
    for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2 + Math.random() * .12, s = 110 + Math.random() * 170; FW.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0, max: 1 + Math.random() * .6, c }); }
  }
  function paintSky(t, dt, vel, ov, age) {
    tg.clearRect(0, 0, W, H); if (still) return;
    tg.globalCompositeOperation = "lighter"; tg.lineCap = "round";
    if (age < 1.25) {
      const cx = W / 2, cy = H * .47, fade = 1 - age / 1.25; tg.strokeStyle = `rgba(200,225,255,${fade * .8})`;
      WARP.forEach(w => { const r = w.r + w.s * age * age * 900, L = 6 + w.s * age * 420; tg.lineWidth = .6 + w.s; tg.beginPath(); tg.moveTo(cx + Math.cos(w.a) * r, cy + Math.sin(w.a) * r); tg.lineTo(cx + Math.cos(w.a) * (r + L), cy + Math.sin(w.a) * (r + L)); tg.stroke(); });
    }
    const fingOn = t - fing.t < .6, n = lite ? 30 : DUST.length;
    for (let i = 0; i < n; i++) {
      const d = DUST[i];
      d.y -= (5 + 16 * d.z) * dt + vel * .8 * d.z; d.x += Math.sin(t * .5 + d.tw) * 6 * dt;
      if (fingOn) { const dx = d.x - fing.x, dy = d.y - fing.y, r2 = dx * dx + dy * dy; if (r2 < 12100 && r2 > .01) { const r = Math.sqrt(r2), f = (1 - r / 110) * 2400 * dt; d.vx += dx / r * f; d.vy += dy / r * f; } }
      d.x += d.vx * dt; d.y += d.vy * dt; d.vx *= .9; d.vy *= .9;
      if (d.y < -20) d.y += H + 40; else if (d.y > H + 20) d.y -= H + 40;
      if (d.x < -20) d.x += W + 40; else if (d.x > W + 20) d.x -= W + 40;
      const a = (.3 + .3 * Math.sin(t * 2 + d.tw)) * d.z, st = Math.min(48, Math.abs(vel) * 2.4 * d.z);
      if (st > 2) { tg.strokeStyle = `rgba(${d.c},${a})`; tg.lineWidth = .5 + d.z; tg.beginPath(); tg.moveTo(d.x, d.y); tg.lineTo(d.x, d.y + Math.sign(vel) * st); tg.stroke(); }
      else { tg.fillStyle = `rgba(${d.c},${a})`; const s = .7 + 1.6 * d.z; tg.fillRect(d.x - s / 2, d.y - s / 2, s, s); }
    }
    if (!lite) orbit.forEach(o => {
      if (ov > .01 && o.z > -10) { const q = toView(o.grp); o.tr.push(q); if (o.tr.length > 16) o.tr.shift(); }
      else if (o.tr.length) o.tr.shift();
      tg.strokeStyle = o.col;
      for (let i = 1; i < o.tr.length; i++) { const q = i / o.tr.length; tg.globalAlpha = q * .45 * Math.max(ov, .3); tg.lineWidth = 1 + q * 4; tg.beginPath(); tg.moveTo(o.tr[i - 1][0], o.tr[i - 1][1]); tg.lineTo(o.tr[i][0], o.tr[i][1]); tg.stroke(); }
      tg.globalAlpha = 1;
    });
    for (let i = FW.length - 1; i >= 0; i--) {
      const q = FW[i]; q.life += dt; if (q.life > q.max) { FW.splice(i, 1); continue; }
      const damp = Math.pow(.25, dt); q.vx *= damp; q.vy = q.vy * damp + 150 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
      tg.strokeStyle = `rgba(${q.c},${1 - q.life / q.max})`; tg.lineWidth = 2; tg.beginPath(); tg.moveTo(q.x - q.vx * .05, q.y - q.vy * .05); tg.lineTo(q.x, q.y); tg.stroke();
    }
    tg.globalCompositeOperation = "source-over";
  }
  let nextShoot = 2.5;
  function shoot(t) {
    if (still || lite || t < nextShoot) return;
    nextShoot = t + 2 + Math.random() * 3.5;
    const s = document.createElement("div"); s.className = "shoot"; view.insertBefore(s, tc);
    const y = Math.random() * H * .35, ang = 14 + Math.random() * 16, dx = W + 320;
    gsap.timeline({ onComplete: () => s.remove() })
      .fromTo(s, { x: -170, y, rotation: ang, opacity: 0 }, { x: dx - 170, y: y + Math.tan(ang * Math.PI / 180) * dx, duration: 1.1, ease: "power1.in" })
      .to(s, { opacity: 1, duration: .15 }, 0).to(s, { opacity: 0, duration: .3 }, .8);
  }
  const BOK = still ? [] : Array.from({ length: 6 }, (_, i) => {
    const el = document.createElement("div"), s = 70 + Math.random() * 150, c = ["143,125,255", "94,231,255", "243,201,105"][i % 3];
    el.className = "bk2"; el.style.cssText = `width:${s}px;height:${s}px;background:radial-gradient(circle,rgba(${c},.2),rgba(${c},.07) 45%,transparent 70%)`;
    $("bokeh").appendChild(el);
    return { el, x: i % 2 ? .8 + Math.random() * .25 : -.05 + Math.random() * .2, y: Math.random(), d: .4 + Math.random() * .9, s };
  });
  function burst() {
    if (still) return;
    for (let i = 0; i < 26; i++) {
      const el = document.createElement("div"), coin = i % 3 === 0, up = Math.random() > .35, s = (8 + Math.random() * 10) * k;
      el.className = "cf";
      el.style.cssText += coin ? `width:${s * 1.4}px;height:${s * 1.4}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3c4,#f3c969 40%,#b8841c)` : `width:${s * .7}px;height:${s * 2}px;border-radius:2px;background:${up ? "#2fd99a" : "#ff5f7e"}`;
      view.appendChild(el);
      const x = (Math.random() - .5) * W * .95, y = -H * (.15 + Math.random() * .3);
      gsap.timeline({ onComplete: () => el.remove() })
        .fromTo(el, { x: 0, y: 0, scale: .2, rotation: 0 }, { x, y, scale: 1, rotation: (Math.random() - .5) * 540, duration: .7, ease: "power3.out" })
        .to(el, { y: y + H * .7, rotation: "+=" + (Math.random() - .5) * 360, opacity: 0, duration: 1.4, ease: "power2.in" });
    }
    [0, 350, 700].forEach(d => setTimeout(() => firework(W * (.2 + Math.random() * .6), H * (.12 + Math.random() * .25)), d));
    bear.poke(); bear.hop(); shock();
  }

  /* ---------- headline letters, the changing word, decoding labels, magnetic buttons, label lines ---------- */
  const heads = ["h-a", "h-b", "h-n", "h-h", "h-d", "h-c"].map(id => {
    const el = $(id).querySelector("h1,h2"); let chars = [];
    if (window.SplitText && !still) { try { chars = new SplitText(el, { type: "words,chars" }).chars; } catch (e) {} }
    return { id, chars, on: false };
  });
  const playHead = h => h.chars.length && gsap.fromTo(h.chars, { yPercent: 70, opacity: 0, rotateX: -60 }, { yPercent: 0, opacity: 1, rotateX: 0, duration: .7, stagger: .022, ease: "power3.out", overwrite: true });
  const ROT = ["gold.", "lessons.", "answers.", "brokers."]; let ri = 0;
  if (!still) setInterval(() => {
    const el = $("rot"); if (+$("h-a").style.opacity < .5) return;
    ri = (ri + 1) % ROT.length;
    gsap.to(el.children, { yPercent: -90, opacity: 0, rotateX: 80, duration: .28, stagger: .02, ease: "power2.in", onComplete: () => {
      el.innerHTML = ROT[ri].split("").map(ch => `<span>${ch}</span>`).join("");
      gsap.from(el.children, { yPercent: 90, opacity: 0, rotateX: -80, duration: .5, stagger: .035, ease: "back.out(2)" });
    } });
  }, 2600);
  const GL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@";
  function scramble(el, text, dur = .6) {
    if (still) { el.textContent = text; return; }
    const st = performance.now(); cancelAnimationFrame(el._sr);
    const step = () => {
      const q = Math.min(1, (performance.now() - st) / (dur * 1000)), n = Math.floor(q * text.length);
      let o = text.slice(0, n); for (let i = n; i < text.length; i++) o += text[i] === " " ? " " : GL[Math.random() * GL.length | 0];
      el.textContent = o; if (q < 1) el._sr = requestAnimationFrame(step);
    };
    step();
  }
  const calls = ["c1", "c2", "c3"].map(id => { const b = $(id).querySelector("b"); return { id, b, text: b.textContent, on: false }; });
  const mags = [...document.querySelectorAll(".mag,.cta a,.endcta a")]; mags.forEach(m => m.classList.add("mag"));
  if (!still) addEventListener("pointermove", e => mags.forEach(m => {
    const r = m.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), on = Math.hypot(dx, dy) < 100;
    gsap.to(m, { x: on ? dx * .3 : 0, y: on ? dy * .3 : 0, duration: .5, ease: "power3.out" });
  }), { passive: true });
  const svg = $("lines"), NS = "http://www.w3.org/2000/svg";
  const mkLine = () => { const g = document.createElementNS(NS, "g"), l = document.createElementNS(NS, "line"), c = document.createElementNS(NS, "circle"); c.setAttribute("r", 3.5); g.append(l, c); svg.appendChild(g); return { g, l, c }; };
  const LN = [mkLine(), mkLine(), mkLine(), mkLine(), mkLine()];
  function link(L, from, to, o) {
    L.g.style.opacity = o; if (o < .01) return;
    L.l.setAttribute("x1", from[0]); L.l.setAttribute("y1", from[1]); L.l.setAttribute("x2", to[0]); L.l.setAttribute("y2", to[1]);
    L.c.setAttribute("cx", to[0]); L.c.setAttribute("cy", to[1]);
  }
  const near = (r, x, y) => [clamp(x, r.left + 8, r.right - 8), clamp(y, r.top + 6, r.bottom - 6)];
  // 3D → the view's 2D coordinates
  const _v = new Vector3();
  function toView(obj, x = 0, y = 0, z = 0) { _v.set(x, y, z); obj.localToWorld(_v); _v.project(camera); return [(_v.x + 1) * .5 * W, (1 - _v.y) * .5 * H]; }
  function rectOf(obj, w, h) {
    let l = 1e9, r = -1e9, tp = 1e9, b = -1e9;
    [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].forEach(([x, y]) => { const q = toView(obj, x, y); l = Math.min(l, q[0]); r = Math.max(r, q[0]); tp = Math.min(tp, q[1]); b = Math.max(b, q[1]); });
    return { left: l, right: r, top: tp, bottom: b };
  }
  addEventListener("deviceorientation", e => { if (e.gamma == null || still) return; ptr.tx = clamp(e.gamma / 40, -.5, .5); ptr.ty = clamp((e.beta - 50) / 50, -.5, .5); }, { passive: true });

  /* ---------- below the story: numbers count, headings rise, text fills in, cards fly in, tilt and glow under your finger ---------- */
  const firstP = $("band").querySelector("p");
  if (firstP) firstP.insertAdjacentHTML("afterend", `<div class="stats">${[[8, "", "trusted brokers"], [15, "", "candle patterns"], [3, "", "free PDF guides"], [0, "$", "to join"]].map(([n, pre, l]) =>
    `<div class="stat"><b data-n="${n}" data-pre="${pre}">${pre}${n}</b><span>${l}</span></div>`).join("")}</div>`);
  if (!still && window.ScrollTrigger) {
    document.querySelectorAll(".stat b").forEach(b => {
      const n = +b.dataset.n, pre = b.dataset.pre, o = { v: n === 0 ? 100 : 0 };
      b.textContent = pre + o.v;
      ScrollTrigger.create({ trigger: b, start: "top 90%", once: true, onEnter: () => gsap.to(o, { v: n, duration: 1.8, ease: "power2.out", onUpdate: () => b.textContent = pre + Math.round(o.v), onComplete: () => gsap.fromTo(b, { scale: 1.3 }, { scale: 1, duration: .6, ease: "back.out(3)" }) }) });
    });
    document.querySelectorAll(".band h2").forEach(h => {
      let words = [h]; try { words = new SplitText(h, { type: "words" }).words; } catch (e) {}
      gsap.from(words, { yPercent: 80, opacity: 0, rotateX: -50, stagger: .06, duration: .8, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%" } });
    });
    document.querySelectorAll(".band > p").forEach(p => {
      let words = []; try { words = new SplitText(p, { type: "words" }).words; } catch (e) {}
      if (words.length) gsap.fromTo(words, { opacity: .15 }, { opacity: 1, stagger: .05, ease: "none", scrollTrigger: { trigger: p, start: "top 90%", end: "bottom 55%", scrub: true } });
    });
    const items = gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a");
    gsap.set(items, { opacity: 0, y: 60, rotateX: -35, transformPerspective: 700 });
    ScrollTrigger.batch(items, { start: "top 92%", onEnter: els => gsap.to(els, { opacity: 1, y: 0, rotateX: 0, stagger: .09, duration: .9, ease: "back.out(1.6)" }) });
    let lastTilt = null;
    addEventListener("pointermove", e => {
      const el = e.target.closest ? e.target.closest(".item,.step,.stat") : null;
      if (el) {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
        gsap.to(el, { rotateY: (x - .5) * 10, rotateX: -(y - .5) * 10, duration: .4, ease: "power2.out", transformPerspective: 700 });
      }
      if (lastTilt && lastTilt !== el) { gsap.to(lastTilt, { rotateY: 0, rotateX: 0, duration: .6 }); lastTilt.style.setProperty("--my", "-60%"); }
      lastTilt = el;
    }, { passive: true });
  }
  const mqRow = list => `<div class="tr">${list.concat(list).map(([n, s, u]) => `<a href="${u}" target="_blank" rel="noopener sponsored" aria-label="${n}"><img src="${img(s)}" alt="${n}" loading="lazy"></a>`).join("")}</div>`;
  $("mq1").innerHTML = mqRow(BROKERS); $("mq2").innerHTML = mqRow([...BROKERS].reverse());
  const tr1 = $("mq1").firstChild, tr2 = $("mq2").firstChild; let mx1 = 0, mx2 = null, mqW = 0;
  addEventListener("resize", () => { mqW = 0; mx2 = null; });
  function marquee(dt, vel) {
    if (!mqW) mqW = tr1.scrollWidth / 2; const w = mqW; if (!w) return;
    const sp = (.5 + Math.abs(vel) * .5) * dt * 60;
    if (mx2 === null) mx2 = -w;
    mx1 -= sp; if (mx1 < -w) mx1 += w; mx2 += sp; if (mx2 > 0) mx2 -= w;
    tr1.style.transform = `translateX(${mx1}px) skewX(${-vel * .8}deg)`; tr2.style.transform = `translateX(${mx2}px) skewX(${-vel * .8}deg)`;
  }

  /* ---------- chapter dots: tap to jump ---------- */
  chapNav.innerHTML = CH.map(([n], i) => `<button type="button" aria-label="${n}" data-i="${i}"><span>${n}</span></button>`).join("");
  chapNav.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const y = stage.offsetTop + (CH[+b.dataset.i][1] + .004) * (stage.offsetHeight - innerHeight);
    if (LEN) LEN.scrollTo(y, { duration: 1.8 }); else scrollTo({ top: y, behavior: still ? "auto" : "smooth" });
  });
  let chapHideT = 0;

  /* ---------- size changes and slower phones ---------- */
  let bW = W, bH = H, rsT = 0;
  addEventListener("resize", () => {
    W = view.clientWidth || innerWidth; H = view.clientHeight || innerHeight;
    renderer.setSize(W, H, false); composer.setSize(W, H);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    bgU.uV.value.set(W * renderer.getPixelRatio(), H * renderer.getPixelRatio()); sizeTc();
    clearTimeout(rsT); rsT = setTimeout(() => { if (Math.abs(W - bW) > 2 || Math.abs(H - bH) / bH > .15) { bW = W; bH = H; buildAll(); } }, 200);
  });
  function goLite() {
    lite = true; DPR = 1; renderer.setPixelRatio(1); composer.setPixelRatio(1); composer.setSize(W, H);
    bgU.uV.value.set(W, H); bloom.enabled = false; finish.uniforms.uCA.value = 0;
    if (mirror) mirror.visible = false; BOK.forEach(b => b.el.remove()); BOK.length = 0;
  }

  /* ---------- the story, driven by scroll ---------- */
  const t0 = performance.now() / 1000;
  let front = -1, vel = 0, burstDone = false, prevT = 0, lastChap = -1, landed = false, frames = 0, ftSum = 0, chartTick = 0;
  P.loop(t => {
    const dt = Math.min(.1, t - (prevT || t)); prevT = t; frames++;
    if (frames > 40 && frames <= 160) { ftSum += dt; if (frames === 160 && ftSum / 120 > 1 / 40 && !/[?&]full\b/.test(location.search)) goLite(); }
    vel = lerp(vel, clamp((LEN ? LEN.velocity : 0) * .5, -14, 14), .1);
    const sr = stage.getBoundingClientRect(), vh = H, inView = sr.bottom > 0;
    marquee(dt, vel); drawSparks(); bear.frame(dt);
    const navOn = sr.bottom > innerHeight * .5; chapNav.style.opacity = navOn ? 1 : 0; chapNav.style.pointerEvents = navOn ? "auto" : "none";
    if (!inView) { bear.set("idle", ""); return; }

    const P0 = P.prog(stage), p = oldOf(P0), hp = seg(P0, H0, H1);
    const hw = ease(seg(hp, 0, .14)) * (1 - ease(seg(hp, .86, 1)));
    if (grow < 1) { grow = clamp((performance.now() - gt0) / 380, 0, 1); if ((chartTick++ & 1) === 0 || grow >= 1) drawChart(grow); }
    if (priceDirty) drawPrice();
    askTick(t);
    barFill.scale.x = Math.max(.001, barState.f);

    // entrance: warp in from deep space, land with a shockwave, the screen switches on
    const age = t - t0, fly = still ? 1 : 1 - Math.pow(1 - clamp(age / 1.05, 0, 1), 3);
    if (!landed && (still || age > 1.05)) { landed = true; shock(); }
    const on = still ? 1 : seg(age, .95, 1.35);
    MAT.glow.opacity = still ? 0 : Math.sin(Math.PI * seg(age, .95, 1.6)) * .9;
    const sk = t - shakeT, shk = sk < .35 ? 12 * (1 - sk / .35) : 0;

    // chapters: spin · notifications · exploded view · hologram · brokers · end
    const spin = ease(seg(p, .04, .14));
    const nf = ease(seg(p, .155, .19)) * (1 - ease(seg(p, .27, .3)));
    const iso = ease(seg(p, .3, .36)) * (1 - ease(seg(p, .55, .61)));
    const bro = ease(seg(p, .62, .67)) * (1 - ease(seg(p, .86, .9)));
    const end = ease(seg(p, .9, .95));
    const float = still ? 0 : Math.sin(t * 1.1) * 7;
    let ry = -24 + (still ? 0 : Math.sin(t * .6) * 10) + (p < .14 ? spin * 360 : 0);
    ry = lerp(ry, 0, Math.max(iso, bro, end, nf)); ry += ptr.x * 24 * (1 - bro);
    let rx = lerp(8, 54, iso) - ptr.y * 10 + vel; rx = lerp(rx, 4, Math.max(bro, nf));
    let rz = lerp(0, -32, iso);
    let sc = lerp(1, .9, iso) * lerp(1, .6, bro) * lerp(1, .82, nf) * lerp(1, .86, end);
    let py = float + iso * 10 - bro * vh * .05 + nf * vh * .1 - end * vh * .08;
    if (hw > 0) { const turn = ease(seg(hp, .25, .82)); rx = lerp(rx, 58 - ptr.y * 8, hw); ry = lerp(ry, ptr.x * 12, hw); rz = lerp(rz, turn * 75, hw); sc = lerp(sc, 1.08, hw); py = lerp(py, vh * .15 + float * .5, hw); }
    if (!dragging) { dragYaw += yawV * dt * .15; yawV *= Math.pow(.02, dt); dragYaw *= Math.pow(.2, dt); }
    const tz = (1 - fly) * -2600, spinIn = (1 - fly) * 600;
    phoneRoot.position.set(0, -py, tz);
    phoneRoot.rotation.set(-rx * DEG, (ry + spinIn + dragYaw + flip.a) * DEG, -rz * DEG);
    phoneRoot.scale.setScalar(sc);
    MAT.scan.uniforms.uY.value = 1.3 - ((t * .35) % 1.3); MAT.scan.uniforms.uO.value = on;

    // moving coloured lights, glow, floor, ring
    const la = t * .6, pulseT = still ? 0 : Math.sin(t * 2) * .5 + .5;
    rimA.position.set(Math.cos(la) * 420, 160 + Math.sin(la * .7) * 120, 260 + Math.sin(la) * 200);
    rimB.position.set(-Math.cos(la * .8) * 420, -60 + Math.cos(la * .5) * 120, 240 - Math.sin(la * .8) * 200);
    const openFlag = p > .35 && p < .57 ? 1 : 0;
    halo.material.opacity = (.55 + .25 * pulseT + Math.max(openFlag, bro, hw) * .3) * fly; halo.position.y = -py; halo.scale.setScalar(sc * (1 + pulseT * .05));
    floorU.uOff.value = (P0 * 5200 + t * 12) % 46;
    const lift = (root.position.y - py) - PH / 2 * sc - FY;
    contact.material.opacity = .6 * clamp(1 - lift / 260, .15, 1) * fly; contact.scale.set(sc * (1 + lift / 400), 1, 1);
    floorGlow.material.opacity = (.75 - iso * .3 - hw * .25) * fly;
    ring.material.opacity = bro * (.6 + .4 * pulseT); ring.position.y = -(RR * .42 + CHt * .7); ring.scale.setScalar(lerp(.3, 1, bro));
    ringGlow.material.opacity = bro * .7; ringGlow.position.y = ring.position.y - .5; ringGlow.scale.setScalar(lerp(.3, 1, bro));

    // chapter change: light sweep, bear hop, dots
    let chap = 0; for (let i = 0; i < CH.length; i++) if (P0 + .001 >= CH[i][1]) chap = i;
    if (chap !== lastChap) {
      if (lastChap >= 0 && !still) { gsap.fromTo("#flash", { xPercent: -120 }, { xPercent: 120, duration: .9, ease: "power2.inOut" }); bear.hop(); }
      [...chapNav.children].forEach((b, i) => { b.classList.toggle("on", i === chap); b.classList.toggle("show", i === chap); });
      clearTimeout(chapHideT); chapHideT = setTimeout(() => chapNav.querySelectorAll(".show").forEach(b => b.classList.remove("show")), 1600);
      lastChap = chap;
    }

    // candles circling the phone at the start and the end; faster while you scroll
    const ov = clamp((1 - ease(seg(p, .02, .06))) + ease(seg(p, .92, .97)), 0, 1) * fly;
    orbit.forEach(o => {
      o.grp.visible = ov > .01; if (!o.grp.visible) return;
      const a = o.i / orbit.length * Math.PI * 2 + (still ? 0 : t * .45 * o.sp) + P0 * 20, R = PW * .95 * lerp(.4, 1, ov);
      const x = Math.sin(a) * R, z = Math.cos(a) * R * .8, y = o.yo + Math.cos(a) * R * .22 + Math.sin(t * 1.4 + o.i) * 8 * k;
      o.z = z; o.grp.position.set(x, -y, z); o.grp.rotation.set(0, (still ? 20 : t * 70 + o.i * 40) * DEG, -Math.sin(t + o.i) * 12 * DEG); o.grp.scale.setScalar(ov);
    });

    // notifications pop out of the phone one by one, stack up, then fly away
    notes.forEach(n => {
      const a = still ? (nf > .5 ? 1 : 0) : back(seg(p, .18 + n.i * .02, .215 + n.i * .02)), out = ease(seg(p, .265 + n.i * .006, .295 + n.i * .006));
      const o = clamp(a * 2, 0, 1) * (1 - out);
      n.m.visible = o > .001; if (!n.m.visible) return;
      n.m.material.opacity = o;
      const ty = lerp(-PH * .3, -vh * .3 + n.i * 66 * k, a) - out * vh * .35, tz2 = lerp(-40, 40 + (2 - n.i) * 14, a) + out * 120;
      n.m.position.set((n.i - 1) * out * 160, -ty, tz2); n.m.rotation.x = -((1 - a) * -50 + out * 20) * DEG; n.m.scale.setScalar(lerp(.35, 1, a));
    });

    // exploded layers: open one after another with a springy overshoot, shadows on the screen, then snap shut with a pulse
    let open = 0;
    const scrB = ease(seg(p, .62, .65)) * (1 - ease(seg(p, .88, .91)));
    phoneRoot.updateMatrixWorld(); const face = Math.abs(phoneRoot.matrixWorld.elements[10]) / Math.max(.001, sc);
    const layerOp = on * (1 - scrB) * (1 - hw) * clamp((face - .12) / .25, 0, 1);
    layers.forEach(L => {
      const e = p < .48 ? back(seg(p, .35 + (L.i + 1) * .014, .41 + (L.i + 1) * .014)) : 1 - ease(seg(p, .53, .57));
      if (L.i === 2) open = e;
      L.grp.position.z = zS + (.8 + L.i * .25) * k + Math.max(0, e) * (L.i + 1) * 62 * k;
      L.mesh.material.opacity = layerOp;
      if (L.shadow) { L.shadow.material.opacity = clamp(e, 0, 1) * .55 * layerOp; L.shadow.scale.setScalar(1 + Math.max(0, e) * .3); }
    });
    MAT.bar.opacity = layerOp;
    const pz = seg(p, .57, .61); pulseM.material.opacity = pz > 0 && pz < 1 ? (1 - pz) * .9 : 0; pulseM.scale.setScalar((1 + pz * .5) * sc); pulseM.position.y = -py;

    // screen pages
    MAT.scrA.color.setScalar(on); MAT.price.opacity = on * (1 - scrB); MAT.scrB.opacity = scrB * on;
    const outAll = seg(p, .66, .73), inAll = ease(seg(p, .85, .89));
    MAT.mini.opacity = scrB * clamp(1 - ease(seg(p, .66, .7)) + inAll, 0, 1);

    // hologram: real gold candles rise out of the screen, a scanner passes through them, data floats up
    if (hGlow) {
      hGlow.material.opacity = hw * .8; hScan.material.opacity = hw * .45; hScan.visible = hw > .01;
      hScan.position.z = zS + 8 * k + ((t * .5) % 1) * HMAX;
      hDots.visible = hw > .01 && !lite; hDots.material.uniforms.uOp.value = hw; hDots.material.uniforms.uT.value = t;
      holo.forEach(h => {
        const g = still ? (hw > .5 ? 1 : 0) : back(seg(hp, .12 + h.i * .018, .22 + h.i * .018)) * (1 - ease(seg(hp, .84, .95)));
        h.grp.visible = g > .003; if (h.grp.visible) h.grp.scale.z = Math.max(.001, g);
      });
    }
    const hiV = win(hp, .42, .84, .04); $("hi").style.opacity = hiV;

    // brokers: cards fly out into a ring, and each one is pointed out in turn
    const rot = ease(seg(p, .73, .85)) * 315 + (still ? 0 : Math.sin(t * .8) * 4), live = p > .655 && p < .895;
    let best = -1, bestZ = -1e9;
    cards.forEach(c => {
      c.grp.visible = live; if (!live) return;
      const a = (c.i * 45 - rot) * Math.PI / 180, e = (still ? 1 : back(seg(outAll, c.i * .06, c.i * .06 + .5))) * (1 - inAll);
      const x = Math.sin(a) * RR, z = Math.cos(a) * RR, y = Math.cos(a) * RR * .42 + 10 * k + (still ? 0 : Math.sin(t * 1.6 + c.i) * 4 * k);
      const f = Math.max(0, Math.cos(a)) ** 4;
      c.grp.position.set(x * e, -(y * e - (1 - e) * vh * .02), z * e);
      c.grp.rotation.set(-(1 - e) * 60 * DEG, -Math.sin(a) * 25 * e * DEG, 0);
      c.grp.scale.setScalar(lerp(.25, 1 + f * .18, e));
      c.card.material.opacity = lerp(.2, .55 + .45 * f, clamp(e, 0, 1));
      c.glow.material.opacity = f * clamp(e, 0, 1) * .9 * (.75 + .25 * pulseT);
      if (z * e > bestZ) { bestZ = z * e; best = c.i; }
    });
    const bkV = win(p, .72, .86, .02);
    $("bk").style.opacity = bkV;
    if (bkV > 0 && best !== front) {
      front = best; scramble($("bkn"), cards[best].n, .45);
      if (!still) gsap.fromTo("#bkn", { y: 10, opacity: .3 }, { y: 0, opacity: 1, duration: .45, ease: "power3.out", overwrite: true });
    }

    // the end: candles, coins and fireworks
    if (p > .935 && !burstDone) { burstDone = true; burst(); } else if (p < .9) burstDone = false;

    // the camera: a slow handheld drift, rises for the hologram, pulls back at the end, shakes on impact
    const cz = camZ() * lerp(1, 1.06, end) * lerp(1, .96, hw);
    camera.position.set((still ? 0 : Math.sin(t * .27) * 7) + (Math.random() - .5) * shk, (still ? 0 : Math.sin(t * .35) * 5) + hw * 150 + bro * 40 + (Math.random() - .5) * shk, cz);
    camera.lookAt(0, -hw * 30 + bro * 10, 0);
    camera.updateMatrixWorld(); scene.updateMatrixWorld();
    if (mirror && mirror.visible) { mirror.matrix.multiplyMatrices(RM, shell.matrixWorld); mirror.updateMatrixWorld(true); }

    // texts
    show("h-a", 1 - ease(seg(p, .02, .06)), -30);
    show("h-b", win(p, .05, .15));
    show("h-n", win(p, .19, .3));
    show("c1", win(p, .4, .54)); show("c2", win(p, .42, .54)); show("c3", win(p, .44, .55));
    show("h-h", win(hp, .06, .92), -16);
    show("h-d", win(p, .64, .88), -16);
    show("h-c", ease(seg(p, .93, .97)));
    $("h-c").querySelector(".endcta").style.pointerEvents = p > .95 ? "auto" : "none";
    heads.forEach(h => { const o = +$(h.id).style.opacity; if (o > .05 && !h.on) { h.on = true; playHead(h); } else if (o < .01) h.on = false; });
    calls.forEach(c => { const o = +$(c.id).style.opacity; if (o > .05 && !c.on) { c.on = true; scramble(c.b, c.text, .7); } else if (o < .01) c.on = false; });

    // lines from labels to what they talk about
    const vr = view.getBoundingClientRect();
    [["c1", 2, 0], ["c2", 1, 1], ["c3", 0, 0]].forEach(([id, li, right], n) => {
      const o = +$(id).style.opacity; if (o < .01) return link(LN[n], 0, 0, 0);
      const cr = $(id).getBoundingClientRect(), from = [(right ? cr.right - 34 : cr.left + 34) - vr.left, cr.top - vr.top];
      link(LN[n], from, near(rectOf(layers[li].mesh, layers[li].w, layers[li].h), from[0], from[1]), o);
    });
    if (bkV > .01 && best >= 0) {
      const br = $("bk").getBoundingClientRect(), q = toView(cards[best].card, 0, -CHt / 2);
      link(LN[3], [W / 2, br.top - vr.top - 6], [q[0], q[1] + 4], bkV);
    } else link(LN[3], 0, 0, 0);
    if (hiV > .01 && holoHi && holoHi.grp.visible) {
      const hr = $("hi").getBoundingClientRect(), q = toView(holoHi.grp, 0, 0, holoHi.top);
      link(LN[4], [hr.right - vr.left - 12, hr.top - vr.top - 4], q, hiV);
    } else link(LN[4], 0, 0, 0);

    // the bear reacts to each part
    if (sr.bottom < innerHeight * .6) bear.set("idle", "");
    else if (hw > .3) bear.set("happy", "Real gold candles, in 3D!");
    else if (p < .04) bear.set("idle", still || age > 3.1 ? "Hi, I'm Ice! Scroll down" : "");
    else if (nf > .3) bear.set("happy", "Lessons come to your phone");
    else if (iso > .3) bear.set("idle", "Real prices, real lessons");
    else if (bro > .3) bear.set("happy", "Practise on demo first!");
    else if (p > .92) bear.set("hello", "Join free!");
    else bear.set("idle", "");

    // sky, shooting stars, soft lights
    paintSky(t, dt, vel, ov, age);
    shoot(t);
    BOK.forEach(b => { const yy = ((b.y - P0 * b.d * 3) % 1 + 1) % 1; b.el.style.transform = `translate3d(${b.x * W - b.s / 2 + ptr.x * b.d * 50}px,${yy * (vh + b.s) - b.s}px,0)`; });

    $("hint").style.opacity = p < .02 && age > 1.4 ? 1 : 0; $("prog").style.width = (P0 * 100).toFixed(1) + "%";
    bgU.uT.value = t; bgU.uA.value = Math.max(open * openFlag, bro, nf * .6, hw); bgU.uS.value = vel; bgU.uK.value.set(tap[0], tap[1], t - tapT);
    finish.uniforms.uT.value = t; if (!lite) finish.uniforms.uCA.value = .012 + Math.abs(vel) * .0025;
    composer.render(dt);
  });
})();
