/* The main file: the 3D scene, the phone, the story that follows the scroll, and every touch.
   In order: the story map and the real gold data · renderer and lights · drawings for the screen and the cards · materials ·
   sparks · floor · building the phone and everything around it · blasts · the bear · taps, swipes, holding, pinching ·
   coins · light and heavy phones · the story itself (one big loop that runs every picture).
   The supercharge (ice, fire, lightning, gold) lives in powers.js. The page's text is in index.html, its look in style.css. */
import {
  WebGLRenderer,
  WebGLRenderTarget,
  Scene,
  PerspectiveCamera,
  OrthographicCamera,
  Group,
  Mesh,
  Points,
  LineSegments,
  InstancedMesh,
  Object3D,
  PlaneGeometry,
  BoxGeometry,
  CylinderGeometry,
  CircleGeometry,
  SphereGeometry,
  TorusGeometry,
  ConeGeometry,
  RingGeometry,
  ShapeGeometry,
  ExtrudeGeometry,
  EdgesGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  Shape,
  MeshBasicMaterial,
  MeshStandardMaterial,
  MeshPhysicalMaterial,
  ShaderMaterial,
  LineBasicMaterial,
  CanvasTexture,
  Texture,
  Color,
  Vector2,
  Vector3,
  Vector4,
  Matrix4,
  Raycaster,
  PMREMGenerator,
  AmbientLight,
  DirectionalLight,
  PointLight,
  HalfFloatType,
  SRGBColorSpace,
  NeutralToneMapping,
  AdditiveBlending,
  CustomBlending,
  OneFactor,
  OneMinusSrcColorFactor,
  DoubleSide,
  BackSide,
  LinearFilter,
  DynamicDrawUsage,
  EffectComposer,
  RenderPass,
  UnrealBloomPass,
  OutputPass,
  ShaderPass,
  RoundedBoxGeometry,
} from "./three.min.js";
import { createFX, SKY_TOP } from "./fx.js";
import { createReal, WATER_V, WATER_F, FINISH_F, SHAFTS_F } from "./fx2.js?v=crisp1";
import { createSound } from "./sound.js";
import { createFluid } from "./fluid.js";
import { createWater } from "./water.js";
import { createBolts } from "./bolts.js";
import { createParts } from "./parts.js";
import { createPowers } from "./powers.js";

(() => {
  const P = window.P;
  if (!P) return;
  const { ease, lerp, seg, clamp, $, win, ptr, still } = P;
  const DEG = Math.PI / 180,
    ease5 = (x) => {
      x = clamp(x, 0, 1);
      return x * x * x * (x * (x * 6 - 15) + 10);
    };
  const backS = (x, c = 1.2) => {
    x = clamp(x, 0, 1);
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
  };

  /* ---------- WebGL 2, or the lighter page ---------- */
  const glCanvas = $("gl");
  let renderer = null;
  try {
    renderer = new WebGLRenderer({ canvas: glCanvas, antialias: false, powerPreference: "high-performance", stencil: false });
  } catch (e) {
    renderer = null;
  }
  if (!renderer || !renderer.capabilities.isWebGL2) {
    if (window.ICE_FALLBACK) location.replace(window.ICE_FALLBACK);
    else document.documentElement.classList.add("nogl");
    return;
  }

  /* ---------- how strong is this phone? Known before anything heavy starts, without carrying over past stalls ---------- */
  const QS = location.search,
    FULL = /[?&]full\b/.test(QS),
    GPU = (() => {
      try {
        const gl = renderer.getContext(),
          e = gl.getExtension("WEBGL_debug_renderer_info");
        return String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
      } catch (e) {
        return "";
      }
    })();
  const LEVEL = (() => {
      // 0 light, 1 small, 2 good, 3 everything
      if (FULL) return 3;
      const q = QS.match(/[?&]q=(\d)/);
      if (q) return Math.min(3, +q[1]);
      if (/[?&]lite\b/.test(QS)) return 0;
      const num = (r) => {
          const m = GPU.match(r);
          return m ? +m[1] : 0;
        },
        ad = num(/Adreno[^0-9]*(\d{3})/i),
        ma = num(/Mali-G(\d+)/i),
        xc = num(/Xclipse\s*(\d+)/i),
        mem = navigator.deviceMemory || 4,
        cores = navigator.hardwareConcurrency || 4;
      let l = 3;
      if (/SwiftShader|llvmpipe|Mali-T|Mali-4|PowerVR.*(GE|GM|GX|SGX)|Videocore/i.test(GPU)) l = 0;
      else if (ad)
        l =
          ad >= 800 || (ad >= 725 && ad < 800) || ad === 690
            ? 3
            : ad >= 720 || (ad >= 630 && ad < 690)
              ? 2
              : (ad >= 619 && ad < 630) || ad === 710 || ad === 540
                ? 1
                : 0;
      else if (/Immortalis/i.test(GPU)) l = 3;
      else if (ma) l = ma >= 700 ? 3 : ma >= 600 || (ma >= 76 && ma < 100) ? 2 : ma === 68 || ma === 71 || ma === 72 ? 1 : 0;
      else if (xc) l = xc >= 900 ? 3 : 2;
      else if (/PowerVR|IMG/i.test(GPU)) l = /DXT|D-Series/i.test(GPU) ? 2 : 1;
      else if (/Intel.*(HD|UHD)/i.test(GPU)) l = 1;
      const ios = (navigator.userAgent.match(/iP(?:hone|ad|od).*? OS (\d+)/) || [])[1];
      if (ios) return ios < 16 ? 0 : ios < 17 ? 1 : 3; // iPhones only say "Apple GPU": the ones that stopped at iOS 15 are the 6s and 7, at 16 the 8 and X
      if (mem <= 2 || cores <= 2) l = 0;
      else if (mem <= 3 || (cores <= 4 && !/Apple/i.test(GPU))) l = Math.min(l, 1);
      return l;
    })();
  renderer.getContext().getExtension("EXT_color_buffer_half_float");
  const LEN = P.smooth(),
    COARSE = matchMedia("(pointer: coarse)").matches;
  P.band();
  const LOGOS = window.ICE_LOGOS ?? "logos/",
    BEAR = window.ICE_BEAR ?? "";
  const BROKERS = [
    ["Exness", "exness", "https://one.toexness.com/a/u7ri74yyki"],
    ["TMGM", "tmgm", "https://portal.tmgm.com/register?r_code=IB1750392878A"],
    ["Alchemy Markets", "alchemy-markets", "https://account.alchemymarkets.com/register?brd=1&sidc=D037F675-FE13-4D23-9264-D6F46D9039B4"],
    ["GIFX Prime", "gifx-prime", "https://secure.gifxprime.com/register?refcode=G8033308"],
    ["MH Markets", "mh-markets", "https://client.mhmarkets-asia.com/signup?partnerCode=A4CFMDIG"],
    ["CPT Markets", "cpt-markets", "https://portal.cptmarkets.com/user/register?inviteid=jTc85GWUB-MT4&inviteType=1"],
    ["Sthirix", "sthirix", "https://crm.sthirix.com/signup?type=client&referral=SXSEK7HZ3S4J"],
    ["Ambitious Fincorp", "ambitious-fincorp", "https://trade.ambitiousfincorp.com/register?refcode=R3142067"],
  ];
  const NOTES = [
    ["#d9971a", "diamond", "Ice Update · Gold signal", "Entry, stop loss and targets", "Sample"],
    ["#6a4cff", "play", "Your free lesson", "How to read support and resistance", "Sample"],
    ["#2a2550", "snow", "News in 30 minutes", "US news could move gold prices", "Sample"],
  ];
  const img = (s) => `${LOGOS}${s}.jpg`;
  if ($("bgrid") && !$("bgrid").children.length)
    $("bgrid").innerHTML = BROKERS.map(
      ([n, s, u]) => `<a href="${u}" target="_blank" rel="noopener sponsored" aria-label="${n}"><img src="${img(s)}" alt="${n}" loading="lazy"></a>`,
    ).join("");

  /* ---------- the story map: the chapters keep their timing, the 3D hologram sits between H0 and H1 ---------- */
  const H0 = 0.5,
    H1 = 0.7,
    OLD = 0.615;
  const oldOf = (x) => (x < H0 ? (x * OLD) / H0 : x < H1 ? OLD : OLD + ((x - H1) * (1 - OLD)) / (1 - H1));
  const newOf = (o) => (o <= OLD ? (o * H0) / OLD : H1 + ((o - OLD) * (1 - H1)) / (1 - OLD));
  // Begin each transition at the original time. A chapter tap lands
  // after the movement so its copy and demonstration are both visible.
  const CH = [
    ["Start", 0, 0],
    ["Why Ice", newOf(.045), newOf(.095)],
    ["Alerts", newOf(.17), newOf(.252)],
    ["Lessons", newOf(.33), newOf(.495)],
    ["Gold replay", H0 + .015, (H0 + H1) / 2],
    ["Practice", newOf(.665), newOf(.755)],
    ["Join", newOf(.935), 1],
  ];

  const nextCue = ["Why Ice Update?", "See the alerts", "Open the phone", "Read a candle", "Try a demo", "Join Ice Update", "Try the lesson"];

  /* ---------- real gold data ---------- */
  const days = P.goldDays();
  // Ice's channels: links from his site's config.js, icons from his site's social-icons.js
  const SOC = [
    {
      k: "instagram",
      name: "Instagram",
      bg: "linear-gradient(45deg,#feda75 0%,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5 100%)",
      fg: "#ffffff",
      color: "#e1306c",
      full: false,
      svg: '<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>',
      url: "https://www.instagram.com/nanayawasmahannan/",
    },
    {
      k: "facebook",
      name: "Facebook",
      bg: "#ffffff",
      fg: "#1877f2",
      color: "#1877f2",
      full: true,
      svg: '<path fill="currentColor" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',
      url: "https://www.facebook.com/profile.php?id=61595902044097",
    },
    {
      k: "youtube",
      name: "YouTube",
      bg: "#ff0000",
      fg: "#ffffff",
      color: "#ff3b3b",
      full: false,
      svg: '<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="currentColor"/><path fill="#ff0000" d="M10 9.2v5.6l5-2.8z"/>',
      url: "https://www.youtube.com/@nanayawasmahannan",
    },
    {
      k: "whatsapp",
      name: "WhatsApp",
      bg: "#25d366",
      fg: "#ffffff",
      color: "#25d366",
      full: false,
      svg: '<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>',
      url: "https://whatsapp.com/channel/0029VbE7s6hDuMRfollXDG0P",
    },
    {
      k: "telegram",
      name: "Telegram",
      bg: "#ffffff",
      fg: "#26a5e4",
      color: "#26a5e4",
      full: true,
      svg: '<path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>',
      url: "https://t.me/iceupdate100",
    },
  ];
  const rangeOf = (d) => {
    const s = d.b.slice(-16);
    return Math.max(...s.map((x) => x[1])) - Math.min(...s.map((x) => x[2]));
  };
  const HDAY = days.length ? days.slice().sort((a, b) => rangeOf(b) - rangeOf(a))[0] : null;
  let di = 0,
    bi = Math.min(17, days[0]?.b.length || 6),
    grow = 1,
    shown = null,
    gt0 = 0;

  /* ---------- cached elements, and style writes only when something changed ---------- */
  const elc = {},
    $$ = (id) => elc[id] || (elc[id] = $(id));
  const shownV = {};
  function sh(id, v, dy = 16) {
    v = Math.round(clamp(v, 0, 1) * 400) / 400;
    if (shownV[id] === v) return;
    shownV[id] = v;
    const e = $$(id);
    e.style.opacity = v;
    e.style.transform = v >= 1 ? "none" : `translateY(${(1 - v) * dy}px)`;
  }
  const setOp = (id, v) => {
    v = Math.round(clamp(v, 0, 1) * 400) / 400;
    if (shownV[id] === v) return;
    shownV[id] = v;
    $$(id).style.opacity = v;
  };

  /* ---------- renderer, camera, post effects ---------- */
  const stage = $("stage"),
    view = $("view"),
    chapNav = $("chap");
  let W = view.clientWidth || innerWidth,
    H = view.clientHeight || innerHeight;
  // The display and UI have a stable resolution, independent of frame timing.
  // No resizing the main framebuffer during scroll or after a cold shader compile.
  const LIGHT = LEVEL === 0;
  const displayScale = () => {
    const native = devicePixelRatio || 1;
    if (FULL) return Math.min(native, 2);
    const cap = [1.5, 1.65, 1.875, 2.125][LEVEL];
    const budget = COARSE ? [730000, 900000, 1200000, 1550000][LEVEL] : 2300000;
    return Math.min(native, cap, Math.max(1, Math.sqrt(budget / (W * H))));
  };
  let dprCur = displayScale();
  const lite = LIGHT;
  let k = 1,
    PW = 172,
    PH = 356,
    D = 15,
    BS = 3.5,
    RAD = 30,
    FY = -300,
    RR = 140,
    CW = 116,
    CHt = 70,
    NW = 330,
    HMAX = 190,
    zS = 7.5;
  const FOV = 40,
    camZ = () => H / (2 * Math.tan((FOV / 2) * DEG));
  renderer.setPixelRatio(dprCur);
  renderer.setSize(W, H, false);
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = still ? 0.95 : 0.1;
  const composer = new EffectComposer(
    renderer,
    new WebGLRenderTarget(W * dprCur, H * dprCur, LIGHT ? { colorSpace: SRGBColorSpace } : { type: HalfFloatType, samples: FULL || (!COARSE && LEVEL === 3 && W * H <= 1400000) ? 2 : 0 }),
  );
  composer.setPixelRatio(dprCur);
  composer.setSize(W, H);
  const camera = new PerspectiveCamera(FOV, W / H, 5, 20000);
  camera.position.set(0, 0, camZ());
  const scene = new Scene();

  // a calm night studio behind everything: dark, a faint aurora haze, a few faint stars, a ripple where you tap
  const bgScene = new Scene(),
    bgCam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const bgU = { uV: { value: new Vector2(W * dprCur, H * dprCur) }, uT: { value: 0 }, uA: { value: 0 }, uK: { value: new Vector3(0, 0, 9) } };
  const sky = createFX({ renderer, bgCam, still });
  if (sky) {
    Object.assign(bgU, sky.bgExtra);
    sky.resize(W * dprCur, H * dprCur);
  }
  bgScene.add(
    new Mesh(
      new PlaneGeometry(2, 2),
      new ShaderMaterial({
        uniforms: bgU,
        depthTest: false,
        depthWrite: false,
        vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
        fragmentShader: SKY_TOP,
      }),
    ),
  );
  const rpMain = new RenderPass(scene, camera);
  rpMain.clear = false;
  rpMain.clearDepth = true;
  const bloom = new UnrealBloomPass(new Vector2(W, H), 0.55, 0.5, 1.09);
  const bloomScale = FULL ? .6 : COARSE ? Math.min(.48, .72 / dprCur) : .48;
  const bloomSize = bloom.setSize.bind(bloom);
  bloom.setSize = (w, h) => bloomSize(Math.round(w * bloomScale), Math.round(h * bloomScale));
  const finish = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uT: { value: 0 },
      tRays: { value: null },
      uSun: { value: new Vector3() },
      uL: { value: 0 },
      uAsp: { value: W / H },
      tF: { value: null },
      uSW: { value: [new Vector4(), new Vector4(), new Vector4()] },
      uHz: { value: 0 },
    },
    vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: FINISH_F,
  });
  // Only diffuse light needs the 18 taps of the shaft shader. Run them on
  // the bloom pyramid at 1/5 size, leaving the display and UI untouched.
  const shaftRT = new WebGLRenderTarget(1, 1, { depthBuffer: false });
  const shaftScene = new Scene();
  const shaftMaterial = new ShaderMaterial({
    uniforms: {
      tB: { value: bloom.renderTargetsVertical[2].texture },
      tH: { value: bloom.renderTargetsHorizontal[3].texture },
      uSun: finish.uniforms.uSun, uAsp: finish.uniforms.uAsp,
    },
    depthTest: false, depthWrite: false,
    vertexShader: finish.material.vertexShader,
    fragmentShader: SHAFTS_F,
  });
  shaftScene.add(new Mesh(new PlaneGeometry(2, 2), shaftMaterial));
  finish.uniforms.tRays.value = shaftRT.texture;
  const shafts = {
    needsSwap: false,
    setSize(w, h) { shaftRT.setSize(Math.ceil(w / 5), Math.ceil(h / 5)); },
    render(r) {
      if (finish.uniforms.uL.value <= 0) return;
      r.setRenderTarget(shaftRT);
      r.render(shaftScene, bgCam);
    },
  };
  // Stars and city lights move slowly. Reuse this layer across frames,
  // updating sooner during scroll, a touch ripple, or a lightning flash.
  let skyRT = null,
    skyN = 0;
  const skyPass = new RenderPass(bgScene, bgCam),
    skyCopy = new Scene(),
    skyU = { t: { value: null }, uV: { value: new Vector2(1, 1) } };
  skyCopy.add(
    new Mesh(
      new PlaneGeometry(2, 2),
      new ShaderMaterial({
        uniforms: skyU,
        depthTest: false,
        depthWrite: false,
        vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
        fragmentShader: "uniform sampler2D t;uniform vec2 uV;void main(){gl_FragColor=texture2D(t,gl_FragCoord.xy/uV);}",
      }),
    ),
  );
  function lightSky(busy) {
    const scale = Math.min(dprCur, lite ? 1.12 : 1.4);
    const w = Math.max(1, Math.floor(W * scale)), h = Math.max(1, Math.floor(H * scale));
    if (!skyRT) skyRT = new WebGLRenderTarget(w, h, {
      ...(LIGHT ? { colorSpace: SRGBColorSpace } : { type: HalfFloatType }), depthBuffer: false,
    });
    if (skyRT.width !== w || skyRT.height !== h) {
      skyRT.setSize(w, h);
      skyN = 0;
    }
    if (still || busy || skyN++ % (lite ? 4 : stepI >= 2 ? 3 : 2) === 0) {
      const old = renderer.getRenderTarget();
      renderer.setRenderTarget(skyRT);
      bgU.uV.value.set(w, h);
      renderer.render(bgScene, bgCam);
      bgU.uV.value.set(glCanvas.width, glCanvas.height);
      renderer.setRenderTarget(old);
    }
    skyU.t.value = skyRT.texture;
    skyU.uV.value.set(glCanvas.width, glCanvas.height);
    skyPass.scene = skyCopy;
  }
  composer.addPass(skyPass);
  composer.addPass(rpMain);
  composer.addPass(bloom);
  // Finish maps HDR to display colour itself. No intermediate full-screen
  // copy, no second linear filter across fine text and the chart.
  const output = new OutputPass();
  composer.addPass(shafts);
  composer.addPass(finish);
  composer.addPass(output);
  output.enabled = LIGHT;
  shafts.enabled = finish.enabled = bloom.enabled = !LIGHT;

  /* ---------- a real studio to reflect: soft boxes in a dark room ---------- */
  const pmrem = new PMREMGenerator(renderer),
    envScene = new Scene();
  envScene.add(
    new Mesh(
      new SphereGeometry(100, 48, 24),
      new ShaderMaterial({
        side: BackSide,
        depthWrite: false,
        vertexShader: "varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader:
          "varying vec3 vP;void main(){float y=vP.y;vec3 top=vec3(.2,.19,.3),hor=vec3(.13,.15,.22),bot=vec3(.015,.015,.025);vec3 c=y>0.?mix(hor,top,smoothstep(0.,.7,y)):mix(hor*.5,bot,smoothstep(0.,-.35,y));gl_FragColor=vec4(c*.6,1.);}",
      }),
    ),
  );
  const softbox = (w, h, x, y, z, col, s) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(col).multiplyScalar(s), side: DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  };
  softbox(80, 18, 0, 78, 20, 0xffffff, 4);
  softbox(14, 80, 88, 5, 15, 0xd6ecff, 2.2);
  softbox(14, 80, -88, 5, 25, 0xe6e0ff, 1.6);
  softbox(60, 30, 10, 25, -88, 0xffffff, 0.8);
  // Narrow strip softboxes put a crisp moving edge on satin rails and glass.
  softbox(5, 84, -43, 15, 79, 0xe1f5ff, 2.6);
  softbox(9, 74, 49, 7, -78, 0xffe7c6, 1.9);
  scene.environment = pmrem.fromScene(envScene, 0.02, 0.1, 1000).texture;
  pmrem.dispose();
  envScene.children.forEach(m => { m.geometry.dispose(); m.material.dispose(); });
  scene.add(new AmbientLight(0x9098b8, 0.18));
  const key = new DirectionalLight(0xffffff, 1.1);
  key.position.set(-300, 600, 800);
  scene.add(key);
  const rimA = new PointLight(0xb8a8ff, 0.75, 0, 0),
    rimB = new PointLight(0xa8ecff, 0.75, 0, 0);
  scene.add(rimA, rimB);

  /* ---------- drawing helpers for the screen, cards and glows ---------- */
  const ANI = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const mkC = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return [c, c.getContext("2d")];
  };
  const ctex = (c, srgb = true, mip = true) => {
    const t = new CanvasTexture(c);
    if (srgb) t.colorSpace = SRGBColorSpace;
    t.anisotropy = ANI;
    if (!mip) {
      t.generateMipmaps = false;
      t.minFilter = LinearFilter;
    }
    return t;
  };
  const FONT = "Geist, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    F = (w, px) => `${w} ${px}px ${FONT}`;
  const rr = (g, x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
  };
  function snowflake(g, cx, cy, r, col, lw) {
    g.save();
    g.strokeStyle = col;
    g.lineWidth = lw;
    g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      g.save();
      g.translate(cx, cy);
      g.rotate((i * Math.PI) / 3);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -r);
      g.moveTo(-r * 0.3, -r * 0.72);
      g.lineTo(0, -r * 0.48);
      g.lineTo(r * 0.3, -r * 0.72);
      g.stroke();
      g.restore();
    }
    g.restore();
  }
  const playIcon = (g, cx, cy, s, col) => {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(cx - s * 0.35, cy - s * 0.45);
    g.lineTo(cx + s * 0.5, cy);
    g.lineTo(cx - s * 0.35, cy + s * 0.45);
    g.closePath();
    g.fill();
  };
  const diamondIcon = (g, cx, cy, s, col) => {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(cx, cy - s * 0.55);
    g.lineTo(cx + s * 0.45, cy);
    g.lineTo(cx, cy + s * 0.55);
    g.lineTo(cx - s * 0.45, cy);
    g.closePath();
    g.fill();
  };
  function radialTex(stops, size = 256) {
    const [c, g] = mkC(size, size),
      gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(([o, col]) => gr.addColorStop(o, col));
    g.fillStyle = gr;
    g.fillRect(0, 0, size, size);
    return ctex(c, false);
  }
  const glowTex = radialTex([
    [0, "rgba(255,255,255,1)"],
    [0.25, "rgba(255,255,255,.45)"],
    [0.6, "rgba(255,255,255,.1)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  const shadowTex = radialTex([
    [0, "rgba(0,0,0,.9)"],
    [0.45, "rgba(0,0,0,.45)"],
    [1, "rgba(0,0,0,0)"],
  ]);
  function frameTex(w, h, inset, r) {
    const [c, g] = mkC(w, h);
    g.shadowColor = "#ffffff";
    g.shadowBlur = inset * 0.8;
    g.strokeStyle = "#ffffff";
    g.lineWidth = 3;
    rr(g, inset, inset, w - inset * 2, h - inset * 2, r);
    g.stroke();
    g.stroke();
    return ctex(c, false);
  }
  const TX = {
    cardFrame: frameTex(256, 160, 16, 30),
    phoneFrame: frameTex(256, 530, 12, 40),
    holoFrame: (() => {
      const [c, g] = mkC(256, 512);
      g.fillStyle = "rgba(255,255,255,.08)";
      rr(g, 4, 4, 248, 504, 20);
      g.fill();
      g.strokeStyle = "#fff";
      g.lineWidth = 3;
      g.stroke();
      return ctex(c, false);
    })(),
    roundA: (() => {
      const [c, g] = mkC(256, 154);
      g.fillStyle = "#000";
      g.fillRect(0, 0, 256, 154);
      g.fillStyle = "#fff";
      rr(g, 0, 0, 256, 154, 30);
      g.fill();
      return ctex(c, false);
    })(),
    snowMask: (() => {
      const [c, g] = mkC(256, 256);
      g.fillStyle = "#000";
      g.fillRect(0, 0, 256, 256);
      snowflake(g, 128, 128, 92, "#ffffff", 15);
      return ctex(c, false);
    })(),
    bar: (() => {
      const [c, g] = mkC(256, 8);
      const gr = g.createLinearGradient(0, 0, 256, 0);
      gr.addColorStop(0, "#8f7dff");
      gr.addColorStop(1, "#5ee7ff");
      g.fillStyle = gr;
      g.fillRect(0, 0, 256, 8);
      return ctex(c);
    })(),
  };

  // the phone screen (in screen units: 165 wide): status bar, header, the price strip, the brokers page, and the Dynamic Island
  const SU = 512 / 165;
  function screenBg(g) {
    const gr = g.createLinearGradient(0, 0, 512 * 0.4, 1083);
    gr.addColorStop(0, "#141a33");
    gr.addColorStop(0.6, "#0a0d1a");
    gr.addColorStop(1, "#121a33");
    g.fillStyle = gr;
    g.fillRect(0, 0, 512, 1083);
    const u = SU;
    g.fillStyle = "#e9edff";
    g.textBaseline = "middle";
    g.font = F(600, 10 * u);
    g.fillText("9:41", 20 * u, 17 * u);
    for (let i = 0; i < 4; i++) {
      rr(g, (118 + i * 4) * u, (20 - 2 - i * 1.4) * u, 2.6 * u, (2 + i * 1.4) * u, 0.6 * u);
      g.fill();
    }
    g.strokeStyle = "rgba(233,237,255,.7)";
    g.lineWidth = 0.8 * u;
    rr(g, 138 * u, 13.5 * u, 15 * u, 7 * u, 2 * u);
    g.stroke();
    rr(g, 139.4 * u, 14.9 * u, 9.5 * u, 4.2 * u, 1.2 * u);
    g.fill();
    rr(g, 153.6 * u, 15.8 * u, 1.2 * u, 2.4 * u, 0.5 * u);
    g.fill();
  }
  const [scA, gA] = mkC(512, 1083),
    TXA = ctex(scA);
  function drawScreenA() {
    const g = gA,
      u = SU;
    screenBg(g);
    g.textBaseline = "top";
    g.fillStyle = "#f4f8ff";
    g.font = F(700, 12 * u);
    g.fillText("Ice Update", 16 * u, 30 * u);
    snowflake(g, 512 - 18 * u, 36 * u, 5 * u, "rgba(233,237,255,.8)", 1.2 * u);
    g.fillStyle = "#c4d7f0";
    g.font = F(600, 10.5 * u);
    g.fillText("Gold \u00B7 XAUUSD", 16 * u, 47 * u);
    const d = days[di];
    g.textBaseline = "bottom";
    g.font = F(600, 8.5 * u);
    g.fillStyle = "#b6c8df";
    if (d) g.fillText("Replay \u00B7 " + P.dateOf(d.t), 19 * u, 1083 - 6 * u, 127 * u);
    TXA.needsUpdate = true;
  }
  const [scB, gB] = mkC(512, 1083),
    TXB = ctex(scB);
  function drawScreenB() {
    const g = gB,
      u = SU;
    screenBg(g);
    g.textBaseline = "top";
    g.fillStyle = "#e9edff";
    g.font = F(800, 20 * u);
    g.fillText("Brokers", 16 * u, 36 * u);
    g.fillStyle = "rgba(233,237,255,.66)";
    g.font = F(600, 10 * u);
    g.fillText("8 trusted brokers", 16 * u, 62 * u);
    TXB.needsUpdate = true;
  }
  const [scP, gP] = mkC(512, 133),
    TXP = ctex(scP);
  let priceTxt = "\u2014",
    chgTxt = "",
    chgCol = "#3ee6a4",
    priceDirty = true,
    priceTick = 0;
  function drawPrice() {
    const g = gP,
      u = SU;
    g.clearRect(0, 0, 512, 133);
    g.textBaseline = "top";
    g.font = F(800, 22 * u);
    g.fillStyle = "#ffffff";
    g.fillText(priceTxt, 16 * u, 2 * u);
    g.font = F(600, 10 * u);
    g.fillStyle = chgCol;
    g.fillText(chgTxt, 16 * u, 29 * u);
    TXP.needsUpdate = true;
    priceDirty = false;
  }
  const [scM, gM] = mkC(512, 680),
    TXM = ctex(scM);
  const logoImgs = [],
    logoTex = BROKERS.map(([n, s], i) => {
      const im = new Image(),
        t = new Texture(im);
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = ANI;
      im.onload = () => {
        t.needsUpdate = true;
        try {
          renderer.initTexture(t);
        } catch (e) {}
        drawMini();
      };
      im.src = img(s);
      logoImgs[i] = im;
      return t;
    });
  function drawMini() {
    const g = gM,
      cw = 512 * 0.464,
      chh = cw * 0.6,
      gap = 512 - cw * 2,
      rowGap = (680 - chh * 4) / 3;
    g.clearRect(0, 0, 512, 680);
    logoImgs.forEach((im, i) => {
      if (!im || !im.complete || !im.naturalWidth) return;
      const x = (i % 2) * (cw + gap),
        y = Math.floor(i / 2) * (chh + rowGap);
      g.save();
      rr(g, x, y, cw, chh, 26);
      g.clip();
      g.drawImage(im, x, y, cw, chh);
      g.restore();
    });
    TXM.needsUpdate = true;
  }
  const [scI, gI] = mkC(512, 123),
    TXI = ctex(scI, true, false);
  const isl = { e: 0, msg: "", dirty: true };
  function drawIsland(t = 0) {
    const g = gI,
      s = 512 / 150,
      e = clamp(isl.e, 0, 1.2),
      w = lerp(53, 148, e) * s,
      h = lerp(15.5, 30, Math.min(1, e)) * s;
    g.clearRect(0, 0, 512, 123);
    rr(g, 256 - w / 2, 61.5 - h / 2, w, h, h / 2);
    g.fillStyle = "#000";
    g.fill();
    if (e > 0.55) {
      const a = clamp((e - 0.55) / 0.4, 0, 1);
      g.globalAlpha = a;
      g.textBaseline = "middle";
      const x0 = 256 - w / 2 + 14 * s;
      g.fillStyle = "#f3c969";
      g.beginPath();
      g.arc(x0, 61.5, (2.2 + 0.6 * Math.sin(t * 6)) * s, 0, Math.PI * 2);
      g.fill();
      g.font = F(700, 8.5 * s);
      g.fillText(isl.msg.startsWith("Gold") ? "REPLAY" : "ICE", x0 + 6 * s, 62);
      g.fillStyle = "#ffffff";
      g.font = F(600, 9 * s);
      g.textAlign = "right";
      g.fillText(isl.msg, 256 + w / 2 - 12 * s, 62, Math.max(1, w - 71 * s));
      g.textAlign = "left";
      g.globalAlpha = 1;
    }
    TXI.needsUpdate = true;
    isl.dirty = false;
  }
  // the chart layer: a replay of real gold, the newest candle grows, the price counts up
  const [scC, gC] = mkC(384, 288),
    TXC = ctex(scC, true, false);
  function drawChart(gw) {
    const d = days[di];
    if (!d) return;
    const g = gC,
      Wc = 384,
      Hc = 288,
      bars = d.b.slice(Math.max(0, bi - 25), bi),
      n = Math.min(25, d.b.length),
      u = 384 / 152;
    let lo = Infinity,
      hi = -Infinity;
    bars.forEach((b) => {
      lo = Math.min(lo, b[2]);
      hi = Math.max(hi, b[1]);
    });
    const y = (v) => 6 * u + ((hi - v) / Math.max(.01, hi - lo)) * (Hc - 12 * u),
      sp = Wc / n;
    g.clearRect(0, 0, Wc, Hc);
    g.strokeStyle = "rgba(255,255,255,.07)";
    g.lineWidth = 2;
    for (let q = 1; q < 4; q++) {
      g.beginPath();
      g.moveTo(0, (Hc * q) / 4);
      g.lineTo(Wc, (Hc * q) / 4);
      g.stroke();
    }
    bars.forEach(([o, h, l, c], i) => {
      const last = i === bars.length - 1,
        s = last ? gw : 1,
        x = sp * i + sp / 2,
        col = c >= o ? "#3ee6a4" : "#ff6a86";
      const bot = y(Math.min(o, c)),
        top = y(Math.max(o, c)),
        wl = y(l),
        wh = y(h);
      g.globalAlpha = last ? 0.4 + 0.6 * s : 1;
      g.strokeStyle = g.fillStyle = col;
      g.lineWidth = 2.7;
      g.beginPath();
      g.moveTo(x, wl);
      g.lineTo(x, wl - (wl - wh) * s);
      g.stroke();
      const bh = Math.max(3, bot - top) * s;
      g.fillRect(x - sp * 0.32, bot - bh, sp * 0.64, bh);
      g.globalAlpha = 1;
    });
    const last = bars[bars.length - 1][3],
      open = d.b[0][0],
      ch = last - open;
    g.setLineDash([6, 6]);
    g.strokeStyle = "rgba(255,255,255,.3)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, y(last));
    g.lineTo(Wc, y(last));
    g.stroke();
    g.setLineDash([]);
    TXC.needsUpdate = true;
    const from = shown == null ? last : shown,
      now = from + (last - from) * ease(gw);
    priceTxt = "$" + now.toFixed(2);
    if (gw >= 1) shown = last;
    chgTxt = (ch >= 0 ? "\u25B2 +" : "\u25BC ") + ch.toFixed(2) + " since open";
    chgCol = ch >= 0 ? "#3ee6a4" : "#ff6a86";
    priceDirty = true;
    if (isl.e > 0.5 && isl.msg.startsWith("Gold")) {
      isl.msg = "Gold " + priceTxt;
      isl.dirty = true;
    }
  }
  // the two cards on the screen
  const LU = 512 / 148;
  const [scL, gL] = mkC(512, 173),
    TXL = ctex(scL);
  function drawLesson() {
    const g = gL,
      u = LU;
    g.clearRect(0, 0, 512, 173);
    rr(g, 0, 0, 512, 173, 14 * u);
    g.fillStyle = "rgba(246,246,250,.96)";
    g.fill();
    rr(g, 12 * u, 10 * u, 30 * u, 30 * u, 10 * u);
    g.fillStyle = "#6a4cff";
    g.fill();
    playIcon(g, 27 * u, 25 * u, 13 * u, "#fff");
    g.textBaseline = "top";
    g.fillStyle = "#17132a";
    g.font = F(700, 12 * u);
    g.fillText("Lesson 12", 52 * u, 9 * u);
    g.fillStyle = "#494560";
    g.font = F(600, 10 * u);
    g.fillText("Support & resistance", 52 * u, 23 * u, 89 * u);
    rr(g, 52 * u, 37 * u, 84 * u, 4 * u, 2 * u);
    g.fillStyle = "#e4e1f2";
    g.fill();
    TXL.needsUpdate = true;
  }
  const [scK, gK] = mkC(512, 173),
    TXK = ctex(scK);
  let askText = "",
    askTyping = false,
    askDots = -1;
  function drawAsk(t = 0) {
    const g = gK,
      u = LU;
    g.clearRect(0, 0, 512, 173);
    rr(g, 0, 0, 512, 173, 14 * u);
    g.fillStyle = "rgba(246,246,250,.96)";
    g.fill();
    rr(g, 12 * u, 10 * u, 30 * u, 30 * u, 10 * u);
    g.fillStyle = "#17132a";
    g.fill();
    snowflake(g, 27 * u, 25 * u, 8 * u, "#fff", 1.8 * u);
    g.textBaseline = "top";
    g.fillStyle = "#17132a";
    g.font = F(700, 12 * u);
    g.fillText("Ask Ice", 52 * u, 11 * u);
    g.fillStyle = "#494560";
    g.font = F(600, 10 * u);
    if (askTyping) {
      g.fillText("Ice is typing", 52 * u, 25 * u);
      const x0 = 52 * u + g.measureText("Ice is typing ").width;
      for (let i = 0; i < 3; i++) {
        const b = Math.max(0, Math.sin(t * 7 - i * 0.9));
        g.globalAlpha = 0.4 + 0.6 * b;
        g.beginPath();
        g.arc(x0 + i * 7 * u, 31 * u - b * 2 * u, 1.7 * u, 0, Math.PI * 2);
        g.fill();
      }
      g.globalAlpha = 1;
    } else {
      g.fillText(askText, 52 * u, 25 * u, 89 * u);
    }
    TXK.needsUpdate = true;
  }
  function noteTex([col, icon, title, sub, when]) {
    const w = 660,
      h = 120,
      s = 2,
      [c, g] = mkC(w, h);
    rr(g, 2, 2, w - 4, h - 4, 18 * s);
    g.fillStyle = "rgba(24,26,40,.95)";
    g.fill();
    g.strokeStyle = "rgba(255,255,255,.12)";
    g.lineWidth = 2;
    g.stroke();
    rr(g, 12 * s, (h - 32 * s) / 2, 32 * s, 32 * s, 10 * s);
    g.fillStyle = col;
    g.fill();
    const cx = 28 * s,
      cy = h / 2;
    if (icon === "play") playIcon(g, cx, cy, 13 * s, "#fff");
    else if (icon === "diamond") diamondIcon(g, cx, cy, 14 * s, "#fff");
    else snowflake(g, cx, cy, 8 * s, "#fff", 2.2 * s);
    g.textBaseline = "alphabetic";
    g.fillStyle = "#f1f2ff";
    g.font = F(600, 12 * s);
    g.fillText(title, 54 * s, h / 2 - 3 * s);
    g.fillStyle = "#9aa0c2";
    g.font = F(500, 11 * s);
    g.fillText(sub, 54 * s, h / 2 + 13 * s);
    g.fillStyle = "#8a85a0";
    g.font = F(500, 10 * s);
    g.textAlign = "right";
    g.fillText(when, w - 12 * s, 22 * s);
    g.textAlign = "left";
    return ctex(c);
  }
  const noteTexs = NOTES.map(noteTex);
  function drawStatic() {
    drawScreenA();
    drawScreenB();
    drawLesson();
    drawAsk();
    drawChart(1);
    drawPrice();
    drawMini();
    drawIsland();
    NOTES.forEach((n, i) => {
      const t = noteTex(n);
      noteTexs[i].image = t.image;
      noteTexs[i].needsUpdate = true;
      t.dispose();
    });
  }
  drawStatic();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawStatic);

  /* ---------- materials ---------- */
  const cyan = (s) => new Color(0x5ee7ff).multiplyScalar(s),
    gold = (s) => new Color(0xffc45a).multiplyScalar(s);
  // Bake the anodised finish once. The housing casts a short contact
  // shadow onto the glass, while the environment supplies moving highlights.
  function backFinish() {
    const [c, g] = mkC(516, 1068);
    g.scale(3, 3);
    const grad = g.createLinearGradient(0, 0, 124, 356);
    for (const [t, colour] of [[0,"#b6d0e8"],[.28,"#91afcc"],[.55,"#7896b7"],[.85,"#617d9e"],[1,"#839fbd"]])
      grad.addColorStop(t, colour);
    g.fillStyle = grad;
    g.fillRect(0, 0, 172, 356);
    g.fillStyle = "#233854";
    g.shadowColor = "rgba(9,24,46,.5)";
    g.shadowOffsetY = 7;
    g.shadowBlur = 13;
    rr(g, 11, 11, 80, 80, 21);
    g.fill();
    return ctex(c);
  }
  const MAT = {
    titanium: new MeshStandardMaterial({ color: 0xb4c7dc, metalness: .92, roughness: .216, envMapIntensity: 1 }),
    band: new MeshStandardMaterial({ color: 0x1c1d22, metalness: 0.1, roughness: 0.6 }),
    backGlass: new MeshStandardMaterial({ map: backFinish(), metalness: .24, roughness: .35, envMapIntensity: 1.1 }),
    bump: new MeshStandardMaterial({ color: 0x657f9f, metalness: .18, roughness: .21, envMapIntensity: 1.15 }),
    lensRing: new MeshStandardMaterial({ color: 0xd8e7fa, metalness: .91, roughness: 0.14, envMapIntensity: 1.1 }),
    // A coated lens under a flat sapphire cover. Parallax between the entrance
    // pupil and cover highlights comes from the eye in each lens's local frame.
    lensGlass: new ShaderMaterial({
      vertexShader: `varying vec2 vLens, vEye;
        void main(){
          vLens = uv * 2. - 1.;
          vec4 p = modelViewMatrix * vec4(position,1.);
          vEye = normalize(normalize(-p.xyz) * mat3(modelViewMatrix)).xy;
          gl_Position = projectionMatrix * p;
        }`,
      fragmentShader: `varying vec2 vLens, vEye;
        float ring(float d, float r, float w){
          return 1. - smoothstep(w, w + max(.015, fwidth(d)), abs(d-r));
        }
        void main(){
          vec2 p = vLens - vEye*.26;
          float r = length(p), cover = length(vLens);
          // Recessed pupil, concentric machining and the curved rim of the glass.
          float dome = sqrt(max(0.,1.-cover*cover));
          vec3 c = vec3(.001,.002,.005);
          c += vec3(.016,.024,.037) * (1.-dome);
          c += vec3(.009,.016,.022) * ring(r,.35,.008);
          c += vec3(.036,.055,.080) * ring(cover,.825,.01);
          c += vec3(.19,.26,.31) * ring(r,.62,.018)
            * pow(max(0.,dot(p,normalize(vec2(-.61,.78)+vEye))/.66),6.);
          c += vec3(.012,.028,.055) * ring(r,.47,.054);
          c += vec3(.035,.042,.058) * (ring(r,.69,.009)+ring(cover,.92,.012));
          vec2 glint = p + vec2(.19,-.24) + .73*vEye;
          vec2 iris = p - vec2(.15,-.18);
          c += vec3(.082,.19,.46) * exp(-dot(glint,glint)*46.);
          c += vec3(.6,.83,1.) * exp(-dot(glint,glint)*460.);
          c *= .36+.64*smoothstep(.1,.25,r);
          c += vec3(.058,.036,.19) * exp(-dot(iris,iris)*33.);
          float stripe = vLens.x - .52*vLens.y + vEye.x*1.5;
          c += vec3(.11,.135,.18) * ring(stripe,-.68,.11);
          c += vec3(.28,.35,.42) * ring(cover,.989,.01);
          // A narrow polished lip reflects the key opposite the recessed barrel.
          c += vec3(.76,.86,1.) * ring(cover,.98,.022)
            * pow(abs(dot(vLens,normalize(vec2(.56,.83)+vEye*.45))),6.);
          gl_FragColor = vec4(c,1.);
        }`,
    }),
    dark: new MeshStandardMaterial({ color: 0x050507, roughness: 0.4, metalness: 0 }),
    flash: new MeshBasicMaterial({ color: new Color(0xfff3dc) }),
    logo: new MeshStandardMaterial({ color: 0xd4d7e0, metalness: 1, roughness: 0.1, envMapIntensity: 1.3, alphaMap: TX.snowMask, alphaTest: 0.45 }),
    scrA: new MeshBasicMaterial({ map: TXA }),
    scrB: new MeshBasicMaterial({ map: TXB, transparent: true, opacity: 0, depthWrite: false }),
    price: new MeshBasicMaterial({ map: TXP, transparent: true, depthWrite: false }),
    island: new MeshBasicMaterial({ map: TXI, transparent: true, depthWrite: false }),
    mini: new MeshBasicMaterial({ map: TXM, transparent: true, opacity: 0, depthWrite: false }),
    chart: new MeshBasicMaterial({ map: TXC, transparent: true, depthWrite: false }),
    lesson: new MeshBasicMaterial({ map: TXL, transparent: true, depthWrite: false }),
    ask: new MeshBasicMaterial({ map: TXK, transparent: true, depthWrite: false }),
    bar: new MeshBasicMaterial({ map: TX.bar, transparent: true, depthWrite: false }),
    glow: new MeshBasicMaterial({ color: new Color(0xc9bcff), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false }),
    glass: new MeshStandardMaterial({
      color: 0x000000,
      metalness: 0,
      roughness: 0.05,
      envMapIntensity: 1.2,
      transparent: true,
      depthWrite: false,
      ...{ blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcColorFactor },
    }),
    scan: new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { uY: { value: 0 }, uO: { value: 1 } },
      vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "uniform float uY;uniform float uO;varying vec2 vUv;void main(){float d=vUv.y-uY;float a=(d>0.&&d<.3)?(1.-d/.3)*.05:0.;a+=exp(-d*d*9000.)*.22;gl_FragColor=vec4(vec3(.45,.85,1.)*a*uO,a*uO);}",
    }),
    coin: new MeshStandardMaterial({
      color: 0xe9b949,
      metalness: 1,
      roughness: 0.24,
      envMapIntensity: 1.25,
      ...{ emissive: 0x9a5c08, emissiveIntensity: 0.42 },
    }),
    sweep: new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { uS: { value: -1 } },
      vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "uniform float uS;varying vec2 vUv;void main(){float d=(vUv.x*.55+vUv.y)-uS*1.9+.2;float a=exp(-d*d*160.)*.3;gl_FragColor=vec4(vec3(.92,.96,1.)*a,a);}",
    }),
  };
  MAT.glass.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      "#include <opaque_fragment>\nvec3 gc=gl_FragColor.rgb;gl_FragColor.rgb=.14*(1.-exp(-gc*5.));",
    );
  }; // a light mirrored in the glass may shine, not blind
  const GD = { uGd: { value: new Vector4(0, 0, 0, 0) }, uGk: { value: 0 }, uPI: { value: new Matrix4() }, uHt: { value: 0 } },
    inv0 = new Matrix4();
  [MAT.titanium, MAT.backGlass, MAT.bump, MAT.lensRing, MAT.logo, MAT.band].forEach((m) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, GD);
      s.vertexShader = s.vertexShader
        .replace("#include <common>", "#include <common>\nuniform mat4 uPI;varying vec3 vGp;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvGp=(uPI*modelMatrix*vec4(transformed,1.)).xyz;");
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform vec4 uGd;uniform float uGk;uniform float uHt;varying vec3 vGp;")
        .replace(
          "#include <metalnessmap_fragment>",
          "#include <metalnessmap_fragment>\nfloat gR=length(vGp-uGd.xyz)+sin(vGp.y*.11+vGp.x*.07)*9.+sin(vGp.y*.27-vGp.x*.19)*5.;float gA=smoothstep(uGd.w,uGd.w-14.,gR)*uGk;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.5,.13),gA);metalnessFactor=mix(metalnessFactor,1.,gA);roughnessFactor=mix(roughnessFactor,.24,gA);",
        )
        .replace(
          "#include <emissivemap_fragment>",
          "#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.55,.12)*exp(-pow(abs((gR-uGd.w)/16.),2.))*1.3*uGk*step(1.,uGd.w)+vec3(.15,.055,.006)*gA*(.6+.4*sin(vGp.y*.03+vGp.x*.045+sin(vGp.x*.05-vGp.y*.021)*2.4))+mix(vec3(.04,.2,.6),vec3(.7,.13,.015),smoothstep(-24.,24.,vGp.x))*uHt*.5;",
        )
        .replace(
          "#include <opaque_fragment>",
          "#include <opaque_fragment>\nvec3 gH=vec3(1.45,1.,.46);gl_FragColor.rgb=mix(gl_FragColor.rgb,gH*(1.-exp(-gl_FragColor.rgb/gH)),gA);",
        ); // its brightest spots stay golden, never white
    };
    m.customProgramCacheKey = () => "gold";
  });
  // light rays fanning out behind the phone
  const GR = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uT: { value: 0 }, uO: { value: 0 } },
    vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform float uT;uniform float uO;varying vec2 vUv;void main(){vec2 p=vUv-.5;float r=length(p);float a=atan(p.y,p.x);
      float rays=pow(.5+.5*sin(a*14.+uT*.15+sin(a*5.-uT*.1)*2.),6.)+pow(.5+.5*sin(a*9.-uT*.12),8.)*.6;
      float fall=smoothstep(.5,.06,r)*smoothstep(.02,.14,r);vec3 col=${"mix(vec3(.55,.45,1.),vec3(.4,.85,1.),.5+.5*sin(a*2.+uT*.1))"};
      float o=rays*fall*.2*uO;gl_FragColor=vec4(col*o,o);}`,
  });
  const HM = {};
  [
    ["up", 0x5ee7ff],
    ["dn", 0xff6aa8],
  ].forEach(([s, hex]) => {
    const c = new Color(hex);
    HM[s] = {
      fill: new MeshBasicMaterial({
        color: c.clone().multiplyScalar(0.9),
        transparent: true,
        opacity: 0.22,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
      edge: new LineBasicMaterial({
        color: c.clone().multiplyScalar(1.6),
        transparent: true,
        opacity: 0.9,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
      wick: new MeshBasicMaterial({
        color: c.clone().multiplyScalar(1.3),
        transparent: true,
        opacity: 0.85,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    };
  });
  const OM = {
    up: new MeshStandardMaterial({ color: 0x2fdc9c, emissive: 0x2fdc9c, emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.25 }),
    dn: new MeshStandardMaterial({ color: 0xf0577f, emissive: 0xf0577f, emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.25 }),
  };

  /* ---------- sparks: one pool of glowing particles for every blast ---------- */
  const SPN = 1600,
    sp = {
      pos: new Float32Array(SPN * 3),
      vel: new Float32Array(SPN * 3),
      col: new Float32Array(SPN * 3),
      size: new Float32Array(SPN),
      alpha: new Float32Array(SPN),
      life: new Float32Array(SPN),
      max: new Float32Array(SPN),
      drag: new Float32Array(SPN),
      grav: new Float32Array(SPN),
      s0: new Float32Array(SPN),
      kind: new Float32Array(SPN),
      head: 0,
      dirtyCol: false,
    };
  const spGeo = new BufferGeometry();
  const spA = {
    v: new Float32BufferAttribute(sp.vel, 3),
    p: new Float32BufferAttribute(sp.pos, 3),
    c: new Float32BufferAttribute(sp.col, 3),
    s: new Float32BufferAttribute(sp.size, 1),
    a: new Float32BufferAttribute(sp.alpha, 1),
  };
  Object.values(spA).forEach((x) => x.setUsage(DynamicDrawUsage));
  // Float32BufferAttribute copies its array, so the sparks must write into the attributes' own arrays
  sp.vel = spA.v.array;
  sp.pos = spA.p.array;
  sp.col = spA.c.array;
  sp.size = spA.s.array;
  sp.alpha = spA.a.array;
  spGeo.setAttribute("position", spA.p);
  spGeo.setAttribute("color", spA.c);
  spGeo.setAttribute("size", spA.s);
  spGeo.setAttribute("alpha", spA.a);
  spGeo.setAttribute("vel", spA.v);
  const SPV = `attribute vec3 color;attribute float size;attribute float alpha;attribute vec3 vel;uniform float uD;uniform vec2 uRes;uniform float uSt;uniform float uRef;uniform float uFY;
    varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vC=color;vA=alpha;if(uRef>.5){float hh=position.y-uFY;vA*=hh>0.?exp(-hh/240.)*.4:0.;}if(vA<.015){gl_PointSize=0.;gl_Position=vec4(2.,2.,2.,1.);return;}vec4 mv=modelViewMatrix*vec4(position,1.);vec4 p1=projectionMatrix*mv;vec4 p2=projectionMatrix*(modelViewMatrix*vec4(position-vel*uSt,1.));
      vec2 s1=p1.xy/p1.w,s2=p2.xy/p2.w;vec2 d=(s1-s2)*.5*uRes;float L=length(d);float sz=max(size*1.75*uD*(1000./-mv.z),1.);
      float Lm=clamp(L,0.,max(90.*uD-sz,0.));vDir=L>.01?d/L:vec2(1.,0.);float ps=sz+Lm;vR=sz/ps;vL=Lm/ps;
      vec2 mid=s1-vDir*Lm/uRes;gl_PointSize=ps;gl_Position=vec4(mid*p1.w,p1.z,p1.w);}`;
  const SPF = `varying vec3 vC;varying float vA;varying vec2 vDir;varying float vR;varying float vL;
    void main(){vec2 p=gl_PointCoord-.5;p.y=-p.y;float a=dot(p,vDir),c=dot(p,vec2(-vDir.y,vDir.x));float h=clamp(a,-vL*.5,vL*.5);
      float dist=length(vec2(a-h,c))/(vR*.5);float t=vL>.001?clamp((a+vL*.5)/vL,0.,1.):1.;float tail=mix(.12,1.,t*t);
      float g=smoothstep(1.,0.,dist);g*=g;vec3 col=vC*(g+smoothstep(.4,0.,dist)*1.1*t);float o=vA*tail;gl_FragColor=vec4(col*o,g*o);}`;
  const spMat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uD: { value: dprCur }, uRes: { value: new Vector2(800, 1600) }, uSt: { value: 0.055 }, uRef: { value: 0 }, uFY: { value: 0 } },
    vertexShader: SPV,
    fragmentShader: SPF,
  });
  const spMatR = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uD: spMat.uniforms.uD, uRes: spMat.uniforms.uRes, uSt: spMat.uniforms.uSt, uRef: { value: 1 }, uFY: { value: 0 } },
    vertexShader: SPV,
    fragmentShader: SPF,
  });
  const sparks3 = new Points(spGeo, spMat);
  sparks3.frustumCulled = false;
  sparks3.renderOrder = 50;
  sparks3.visible = false;
  scene.add(sparks3);
  const sparksR = new Points(spGeo, spMatR);
  sparksR.frustumCulled = false;
  sparksR.renderOrder = 49;
  sparksR.matrixAutoUpdate = false;
  sparksR.visible = false;
  scene.add(sparksR);
  const PAL = {
    gold: [1, 0.78, 0.35],
    cyan: [0.37, 0.9, 1],
    violet: [0.62, 0.52, 1],
    pink: [1, 0.42, 0.66],
    white: [1, 1, 1],
    green: [0.2, 0.95, 0.6],
    amber: [1, 0.58, 0.18],
    plasma: [0.62, 0.68, 1],
    fire: [1, 0.4, 0.07],
    ember: [1, 0.18, 0.03],
    mag: [1, 0.28, 0.8],
    instagram: [1, 0.3, 0.55],
    facebook: [0.2, 0.55, 1],
    youtube: [1, 0.25, 0.25],
    whatsapp: [0.2, 0.9, 0.45],
    telegram: [0.25, 0.7, 1],
  };
  const GV = { x: 0, y: 1, rx: 0, ry: 1, tx: 0, ty: 1, sl: 0, on: false }; // which way is really up, felt by the visitor's own phone
  function spawn(x, y, z, vx, vy, vz, life, size, c, drag = 2, grav = 0, hdr = 1.5, kind = 0) {
    const i = sp.head;
    sp.head = (sp.head + 1) % SPN;
    const j = i * 3;
    sp.pos[j] = x;
    sp.pos[j + 1] = y;
    sp.pos[j + 2] = z;
    sp.vel[j] = vx;
    sp.vel[j + 1] = vy;
    sp.vel[j + 2] = vz;
    sp.col[j] = c[0] * hdr;
    sp.col[j + 1] = c[1] * hdr;
    sp.col[j + 2] = c[2] * hdr;
    sp.life[i] = 0;
    sp.max[i] = life;
    sp.drag[i] = drag;
    sp.grav[i] = grav;
    sp.s0[i] = size;
    sp.size[i] = size;
    sp.alpha[i] = 0;
    sp.kind[i] = kind;
    sp.dirtyCol = true;
  }
  function burst(at, n, o = {}) {
    if (still) return;
    const { speed = 320, life = [0.6, 1.3], size = [2.5, 6], pal = ["gold", "cyan", "violet"], drag = 2.4, grav = 160, hdr = 1.5 } = o;
    const m = lite ? Math.ceil(n * 0.4) : n;
    for (let i = 0; i < m; i++) {
      const u = Math.random() * 2 - 1,
        a = Math.random() * Math.PI * 2,
        s2 = Math.sqrt(1 - u * u),
        v = speed * (0.35 + Math.random() * 0.65);
      spawn(
        at.x,
        at.y,
        at.z,
        s2 * Math.cos(a) * v,
        u * v,
        s2 * Math.sin(a) * v,
        lerp(life[0], life[1], Math.random()),
        lerp(size[0], size[1], Math.random()) * k,
        PAL[pal[(Math.random() * pal.length) | 0]],
        drag,
        grav,
        hdr,
      );
    }
  }
  function stepSparks(dt) {
    let live = 0;
    for (let i = 0; i < SPN; i++) {
      if (sp.max[i] <= 0) continue;
      live++;
      sp.life[i] += dt;
      const q = sp.life[i] / sp.max[i];
      const j = i * 3;
      if (q >= 1) {
        sp.max[i] = 0;
        sp.alpha[i] = 0;
        sp.size[i] = 0;
        sp.vel[j] = sp.vel[j + 1] = sp.vel[j + 2] = 0;
        continue;
      }
      if (pull && sp.kind[i] !== 1) {
        const dx = pull.x - sp.pos[j],
          dy = pull.y - sp.pos[j + 1],
          dz = pull.z - sp.pos[j + 2],
          r2 = dx * dx + dy * dy + dz * dz,
          f = (pull.g / (r2 + 2500 * k * k)) * dt;
        sp.vel[j] += (dx - dy * 0.9) * f;
        sp.vel[j + 1] += (dy + dx * 0.9) * f;
        sp.vel[j + 2] += dz * f;
        if (r2 < 500 * k * k) {
          sp.life[i] = sp.max[i];
          continue;
        }
      }
      const dm = Math.exp(-sp.drag[i] * dt);
      sp.vel[j] = sp.vel[j] * dm - sp.grav[i] * GV.x * dt;
      sp.vel[j + 1] = sp.vel[j + 1] * dm - sp.grav[i] * GV.y * dt;
      sp.vel[j + 2] *= dm;
      sp.pos[j] += sp.vel[j] * dt;
      sp.pos[j + 1] += sp.vel[j + 1] * dt;
      sp.pos[j + 2] += sp.vel[j + 2] * dt;
      if (sp.kind[i] === 1) {
        sp.alpha[i] = Math.min(1, q * 5) * (0.45 + 0.45 * q) * Math.min(1, (1 - q) * 7);
        sp.size[i] = sp.s0[i] * (1 + q * 0.5);
      } else {
        sp.alpha[i] = Math.min(1, q * 12) * Math.pow(1 - q, 1.4);
        sp.size[i] = sp.s0[i] * (1 - q * 0.45);
      }
    }
    if (live) {
      spA.v.needsUpdate = true;
      spA.p.needsUpdate = true;
      spA.s.needsUpdate = true;
      spA.a.needsUpdate = true;
    }
    if (sp.dirtyCol) {
      spA.c.needsUpdate = true;
      sp.dirtyCol = false;
    }
    sparks3.visible = live > 0;
    sparksR.visible = live > 0 && !lite && !(real && real.st.on);
    if (sparksR.visible) {
      sparksR.matrix.copy(RM);
      sparksR.matrixWorldNeedsUpdate = true;
      spMatR.uniforms.uFY.value = FY;
    }
  }

  /* ---------- the studio floor: dark and glossy, a faint neon grid, waves of light that run across it, the phone reflected in it ---------- */
  const floorU = {
    uT: { value: 0 },
    uW: { value: new Vector4(-9, -9, -9, -9) },
    uC1: { value: sky ? sky.c1 : new Color() },
    uC2: { value: sky ? sky.c2 : new Color() },
  };
  const floor = new Mesh(
    new PlaneGeometry(7000, 7000),
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: floorU,
      defines: LIGHT ? { LITE: 1 } : {},
      vertexShader: WATER_V,
      fragmentShader: WATER_F,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.renderOrder = 1;
  scene.add(floor);
  floor.scale.setScalar(3.6);
  const RM = new Matrix4(),
    _white = new Color(0xffffff),
    _icy = new Color(0.35, 0.72, 1),
    _hot = new Color(1, 0.42, 0.1);

  const fluid = sky ? createFluid({ renderer, bgCam, asp: W / H }) : null,
    water = sky ? createWater({ renderer, bgCam }) : null;
  if (fluid) scene.add(fluid.view);
  const real = sky ? createReal({ renderer, scene, camera, bgScene, bgCam, bgU, sky, floorU, RM, still, water, fluid }) : null,
    strikes = sky ? createBolts({ scene, col: new Color("#8fb4ff") }) : null,
    expo = { v: 1 };
  let pull = null,
    pow = null;
  const snd = createSound(),
    play = (n, g) => {
      if (snd) snd.play(n, g);
    };
  const buzz = (ms) => {
    try {
      if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(ms);
    } catch (e) {}
  };
  if (real) {
    real.resize(W * dprCur, H * dprCur);
    real.onHit = () => play("tinkle", 0.035);
  }

  /* ---------- build the phone and everything around it (rebuilt when the screen size changes a lot) ---------- */
  const root = new Group();
  scene.add(root);
  let built = [],
    junk = [];
  const G = (x) => (junk.push(x), x),
    M = (x) => (junk.push(x), x);
  function normalTex(w, h, draw, strength) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    draw(g, w, h);
    const src = g.getImageData(0, 0, w, h).data,
      out = g.createImageData(w, h),
      o = out.data;
    const hv = (x, y) => src[(Math.min(h - 1, Math.max(0, y)) * w + ((x + w) % w)) * 4] / 255;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const dx = (hv(x + 1, y) - hv(x - 1, y)) * strength,
          dy = (hv(x, y + 1) - hv(x, y - 1)) * strength,
          l = Math.hypot(dx, dy, 1),
          i = (y * w + x) * 4;
        o[i] = ((-dx / l) * 0.5 + 0.5) * 255;
        o[i + 1] = ((dy / l) * 0.5 + 0.5) * 255;
        o[i + 2] = ((1 / l) * 0.5 + 0.5) * 255;
        o[i + 3] = 255;
      }
    g.putImageData(out, 0, 0);
    return ctex(c, false);
  }
  let coinN = null;
  const coinMaps = () =>
    coinN ||
    (coinN = {
      face: normalTex(
        256,
        256,
        (g, w) => {
          g.fillStyle = "#000";
          g.fillRect(0, 0, w, w);
          g.filter = "blur(1.5px)";
          g.fillStyle = "#fff";
          g.beginPath();
          g.arc(128, 128, 126, 0, 7);
          g.fill();
          g.fillStyle = "#1a1a1a";
          g.beginPath();
          g.arc(128, 128, 110, 0, 7);
          g.fill();
          g.strokeStyle = "#707070";
          g.lineWidth = 3;
          g.beginPath();
          g.arc(128, 128, 101, 0, 7);
          g.stroke();
          for (let i = 0; i < 48; i++) {
            const a = (i / 48) * Math.PI * 2;
            g.fillStyle = "#888";
            g.beginPath();
            g.arc(128 + Math.cos(a) * 93, 128 + Math.sin(a) * 93, 2.2, 0, 7);
            g.fill();
          }
          g.fillStyle = "#f0f0f0";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.font = "700 88px Georgia, serif";
          g.fillText("\u2744", 128, 112);
          g.font = "800 34px Arial, sans-serif";
          g.fillText("ICE", 128, 178);
        },
        5,
      ),
      edge: normalTex(
        512,
        8,
        (g, w, h) => {
          for (let x = 0; x < w; x++) {
            const v = 128 + 127 * Math.sin((x / w) * Math.PI * 2 * 90);
            g.fillStyle = `rgb(${v},${v},${v})`;
            g.fillRect(x, 0, 1, h);
          }
        },
        3,
      ),
    });
  const add = (parent, o) => {
    parent.add(o);
    built.push(o);
    return o;
  };
  function rrShape(w, h, r) {
    const s = new Shape(),
      x = -w / 2,
      y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
    s.lineTo(x + w, y + h - r);
    s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
    s.lineTo(x + r, y + h);
    s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
    s.lineTo(x, y + r);
    s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
    return s;
  }
  function shapeGeo(w, h, r) {
    const g = new ShapeGeometry(rrShape(w, h, r), 14),
      p = g.attributes.position,
      uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
    uv.needsUpdate = true;
    return g;
  }
  let disp = null,
    parts = null,
    goldS = null,
    phoneRoot,
    shell,
    mirror,
    body,
    layers = [],
    scr = {},
    barFill,
    holo = [],
    holoHi = null,
    hGlow,
    hScan,
    hDots,
    cards = [],
    notes = [],
    orbit = [],
    trail = null,
    trailA = null,
    shocks = [],
    socials = [],
    socialsOut = false,
    flashM = null,
    rays = null,
    beamL = null,
    hRings = [],
    ring,
    ringGlow,
    halo,
    pulseM,
    contact,
    floorGlow,
    beam,
    dust,
    bokeh,
    coins;
  const TL = 20,
    COINS = 110,
    coinS = Array.from({ length: COINS }, () => ({ p: new Vector3(), v: new Vector3(), r: new Vector3(), w: new Vector3(), age: 9, life: 0, fy: 0 }));
  function buildAll() {
    built.forEach((o) => o.parent && o.parent.remove(o));
    built = [];
    junk.forEach((x) => x.dispose && x.dispose());
    junk = [];
    k = Math.min(W / 390, H / 800, 1.6);
    PW = 172 * k;
    PH = 356 * k;
    D = 15 * k;
    BS = 3.5 * k;
    RAD = 30 * k;
    zS = D / 2;
    root.position.y = H * 0.03;
    FY = root.position.y - PH / 2 - 80 * k;
    RM.makeTranslation(0, FY, 0)
      .multiply(new Matrix4().makeScale(1, -1, 1))
      .multiply(new Matrix4().makeTranslation(0, -FY, 0));
    floor.position.y = FY;

    phoneRoot = add(root, new Group());
    phoneRoot.rotation.order = "XZY";
    shell = new Group();
    phoneRoot.add(shell);
    // titanium body with rounded corners and edges, antenna bands, buttons, port and speaker
    const bt = 2.6 * k,
      bodyGeo = G(
        new ExtrudeGeometry(rrShape(PW, PH, RAD), {
          depth: D - 2 * bt,
          bevelEnabled: true,
          bevelThickness: bt,
          bevelSize: BS,
          bevelOffset: -BS,
          bevelSegments: 5,
          curveSegments: 14,
        }),
      );
    bodyGeo.translate(0, 0, -(D - 2 * bt) / 2);
    const { position, uv } = bodyGeo.attributes;
    for (let i = 0; i < position.count; i++)
      uv.setXY(i, .5 - position.getX(i) / PW, .5 + position.getY(i) / PH);
    body = new Mesh(bodyGeo, [MAT.backGlass, MAT.titanium]);
    shell.add(body);
    const bandG = G(new BoxGeometry(1.4 * k, 1.3 * k, D * 0.62)),
      bandG2 = G(new BoxGeometry(1.3 * k, 1.4 * k, D * 0.62));
    [
      [-1, 1],
      [1, 1],
      [-1, -1],
      [1, -1],
    ].forEach(([sx, sy2]) => {
      const b = new Mesh(bandG, MAT.band);
      b.position.set(sx * (PW / 2 + 0.05 * k), sy2 * (PH / 2 - 46 * k), 0);
      shell.add(b);
    });
    [
      [-1, -1],
      [1, -1],
    ].forEach(([sx, sy2]) => {
      const b = new Mesh(bandG2, MAT.band);
      b.position.set(sx * (PW / 2 - 34 * k), sy2 * (PH / 2 + 0.05 * k), 0);
      shell.add(b);
    });
    const btn = (h, x, y) => {
      const m = new Mesh(G(new RoundedBoxGeometry(2.4 * k, h * k, 5.5 * k, 2, 1 * k)), MAT.titanium);
      m.position.set(x, y, 0);
      shell.add(m);
    };
    btn(32, PW / 2 + 0.5 * k, PH * 0.16);
    btn(22, -PW / 2 - 0.5 * k, PH * 0.26);
    btn(22, -PW / 2 - 0.5 * k, PH * 0.14);
    btn(12, -PW / 2 - 0.5 * k, PH * 0.36);
    const port = new Mesh(G(new RoundedBoxGeometry(14 * k, 1.2 * k, 4 * k, 2, 0.5 * k)), MAT.dark);
    port.position.set(0, -PH / 2 + 0.2 * k, 0);
    shell.add(port);
    const holeG = G(new CylinderGeometry(0.9 * k, 0.9 * k, 1.2 * k, 10));
    const ports = new InstancedMesh(holeG, MAT.dark, 12);
    const hole = new Matrix4();
    for (let i = 0; i < 12; i++) {
      const x = (i < 6 ? -1 : 1) * (18 + (i % 6) * 3.4) * k;
      ports.setMatrixAt(i, hole.makeTranslation(x, -PH / 2 + 0.2 * k, 0));
    }
    shell.add(M(ports));
    // the screen: page, price strip, brokers page, Dynamic Island, scan light, switch-on glow, and the glass on top
    const sw = PW - 2 * BS,
      shh = PH - 2 * BS,
      sr = RAD - BS,
      scrGeo = G(shapeGeo(sw, shh, sr));
    const sy = (s) => PH / 2 - BS - s * k;
    scr.A = new Mesh(scrGeo, MAT.scrA);
    scr.A.position.z = zS + 0.2 * k;
    shell.add(scr.A);
    scr.B = new Mesh(scrGeo, MAT.scrB);
    scr.B.position.z = zS + 0.3 * k;
    scr.B.renderOrder = 2;
    shell.add(scr.B);
    const phh = (sw * 133) / 512;
    scr.price = new Mesh(G(new PlaneGeometry(sw, phh)), MAT.price);
    scr.price.position.set(0, sy(60) - phh / 2, zS + 0.35 * k);
    scr.price.renderOrder = 2;
    shell.add(scr.price);
    const mh = (sw * 0.84 * 680) / 512;
    scr.mini = new Mesh(G(new PlaneGeometry(sw * 0.84, mh)), MAT.mini);
    scr.mini.position.set(0, sy(84) - mh / 2, zS + 0.4 * k);
    scr.mini.renderOrder = 3;
    shell.add(scr.mini);
    scr.island = new Mesh(G(new PlaneGeometry(150 * k, 36 * k)), MAT.island);
    scr.island.position.set(0, sy(17), zS + 0.45 * k);
    scr.island.renderOrder = 4;
    shell.add(scr.island);
    scr.scan = new Mesh(scrGeo, MAT.scan);
    scr.scan.position.z = zS + 0.5 * k;
    scr.scan.renderOrder = 5;
    shell.add(scr.scan);
    scr.glow = new Mesh(scrGeo, MAT.glow);
    scr.glow.position.z = zS + 0.55 * k;
    scr.glow.renderOrder = 5;
    shell.add(scr.glow);
    scr.glass = new Mesh(scrGeo, MAT.glass);
    scr.glass.position.z = zS + 1.9 * k;
    scr.glass.renderOrder = 12;
    shell.add(scr.glass);
    scr.sweep = new Mesh(scrGeo, MAT.sweep);
    scr.sweep.position.z = zS + 2 * k;
    scr.sweep.renderOrder = 13;
    shell.add(scr.sweep);
    disp = new Group();
    shell.add(disp);
    [scr.A, scr.B, scr.price, scr.mini, scr.island, scr.scan, scr.glow, scr.glass, scr.sweep].forEach((m) => disp.add(m));
    parts = createParts({ G, M, MAT, shell, front: disp, k, PW, PH, D, BS, RAD, zS, rrShape, scrGeo, mkC, ctex, snowflake });
    // the layers that float up in the exploded view
    layers = [
      ["chart", 152, 110, 158, MAT.chart],
      ["lesson", 148, 50, 245, MAT.lesson],
      ["ask", 148, 50, 302, MAT.ask],
    ].map(([nm, w0, h0, cy, mat], i) => {
      const w = w0 * k,
        h = h0 * k,
        grp = new Group();
      grp.position.set(0, sy(cy), zS + (0.8 + i * 0.25) * k);
      const mesh = new Mesh(G(new PlaneGeometry(w, h)), mat);
      mesh.renderOrder = 6 + i;
      grp.add(mesh);
      phoneRoot.add(grp);
      let shadow = null;
      if (i) {
        shadow = new Mesh(
          G(new PlaneGeometry(w * 1.15, h * 1.5)),
          M(new MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0, depthWrite: false })),
        );
        shadow.position.set(0, sy(cy) - 4 * k, zS + 0.42 * k);
        shadow.renderOrder = 3;
        phoneRoot.add(shadow);
      }
      return { grp, mesh, w, h, shadow, i };
    });
    const bw = 84 * k,
      barGeo = G(new PlaneGeometry(bw, 4 * k));
    barGeo.translate(bw / 2, 0, 0);
    barFill = new Mesh(barGeo, MAT.bar);
    barFill.position.set(-74 * k + 52 * k, 25 * k - 39 * k, 0.3 * k);
    barFill.renderOrder = 10;
    layers[1].grp.add(barFill);
    // the back: glass camera plateau, coated lenses, flash, LiDAR, mic, and a polished snowflake
    const bz = -D / 2,
      bump = new Group();
    bump.position.set(PW / 2 - 51 * k, PH / 2 - 51 * k, bz);
    shell.add(bump);
    const bumpGeo = G(
      new ExtrudeGeometry(rrShape(81 * k, 81 * k, 21 * k), {
        depth: 1.2 * k,
        bevelEnabled: true,
        bevelThickness: 1.4 * k,
        bevelSize: 1.4 * k,
        bevelOffset: -1.4 * k,
        bevelSegments: 4,
        curveSegments: 12,
      }),
    );
    bumpGeo.translate(0, 0, -2.6 * k);
    bump.add(new Mesh(bumpGeo, MAT.bump));
    const backZ = -4 * k,
      ringGeo = G(new CylinderGeometry(14.5 * k, 15.9 * k, 4.7 * k, 48));
    ringGeo.rotateX(Math.PI / 2);
    const lensGeo = G(new CircleGeometry(13.6 * k, 48));
    for (const [x, y] of [[18, 18], [-14, 0], [18, -18]]) {
      const ring = new Mesh(ringGeo, MAT.lensRing);
      ring.position.set(x * k, y * k, backZ - 2.35 * k);
      bump.add(ring);
      const lens = new Mesh(lensGeo, MAT.lensGlass);
      lens.position.set(x * k, y * k, backZ - 4.79 * k);
      lens.rotation.y = Math.PI;
      bump.add(lens);
    }
    for (const [x, y, radius, material] of [
      [-14, 26, 5.6, MAT.flash], [-14, -26, 6, MAT.dark], [-27, -19, 1.3, MAT.dark],
    ]) {
      const sensor = new Mesh(G(new CircleGeometry(radius * k, 24)), material);
      sensor.position.set(x * k, y * k, backZ - .1 * k);
      sensor.rotation.y = Math.PI;
      bump.add(sensor);
    }
    const logo = new Mesh(G(new PlaneGeometry(42 * k, 42 * k)), MAT.logo);
    logo.position.set(0, -14 * k, bz - 0.15 * k);
    logo.rotation.y = Math.PI;
    shell.add(logo);
    // its reflection in the floor, a soft contact shadow, a faint pool of screen light
    mirror = add(scene, shell.clone(true));
    mirror.matrixAutoUpdate = false;
    mirror.traverse(o => { if (o.isInstancedMesh) M(o); });
    mirror.visible = !lite;
    contact = add(
      scene,
      new Mesh(
        G(new PlaneGeometry(PW * 2.2, PW * 0.9)),
        M(new MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.6, depthWrite: false })),
      ),
    );
    contact.rotation.x = -Math.PI / 2;
    contact.position.set(0, FY + 0.5, 0);
    contact.renderOrder = 3;
    floorGlow = add(
      scene,
      new Mesh(
        G(new PlaneGeometry(PW * 3.4, PW * 1.4)),
        M(
          new MeshBasicMaterial({
            map: glowTex,
            color: new Color(0x9fa8ff).multiplyScalar(0.35),
            transparent: true,
            opacity: 0.8,
            blending: AdditiveBlending,
            depthWrite: false,
          }),
        ),
      ),
    );
    floorGlow.rotation.x = -Math.PI / 2;
    floorGlow.position.set(0, FY + 0.8, 0);
    floorGlow.renderOrder = 4;
    // a soft beam of light from above, with dust floating in it
    const bH = H * 1.5,
      bR = PW * 1.9;
    beam = add(
      scene,
      new Mesh(
        G(new ConeGeometry(bR, bH, 48, 1, true)),
        M(
          new ShaderMaterial({
            transparent: true,
            depthWrite: false,
            blending: AdditiveBlending,
            side: DoubleSide,
            uniforms: { uO: { value: 1 }, uH: { value: bH } },
            vertexShader:
              "uniform float uH;varying vec3 vN;varying vec3 vV;varying float vY;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vY=position.y/uH+.5;gl_Position=projectionMatrix*mv;}",
            fragmentShader:
              "uniform float uO;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(abs(dot(vN,vV)),2.2);float a=f*(.25+.75*vY)*smoothstep(1.,.82,vY)*smoothstep(0.,.12,vY)*.075*uO;gl_FragColor=vec4(vec3(.82,.84,1.)*a,a);}",
          }),
        ),
      ),
    );
    beam.position.set(0, FY + bH / 2, -40 * k);
    beam.renderOrder = 8;
    if (lite) beam.visible = false;
    const ND = lite ? 110 : 300,
      dp = new Float32Array(ND * 3),
      ds = new Float32Array(ND);
    for (let i = 0; i < ND; i++) {
      dp[i * 3] = (Math.random() - 0.5) * W * 1.2;
      dp[i * 3 + 1] = FY + Math.random() * H * 1.4;
      dp[i * 3 + 2] = (Math.random() - 0.5) * 900;
      ds[i] = Math.random();
    }
    const dg = G(new BufferGeometry());
    dg.setAttribute("position", new Float32BufferAttribute(dp, 3));
    dg.setAttribute("seed", new Float32BufferAttribute(ds, 1));
    dust = add(
      scene,
      new Points(
        dg,
        M(
          new ShaderMaterial({
            transparent: true,
            depthWrite: false,
            blending: AdditiveBlending,
            uniforms: {
              uT: { value: 0 },
              uF: { value: new Vector3(0, 0, 0) },
              uFS: { value: 0 },
              uS: { value: 1.6 * dprCur },
              uFY: { value: FY },
              uHt: { value: H * 1.4 },
              uR: { value: bR },
              uO: { value: 1 },
            },
            vertexShader: `attribute float seed;uniform float uT;uniform vec3 uF;uniform float uFS;uniform float uS;uniform float uFY;uniform float uHt;uniform float uR;varying float vA;
      void main(){vec3 p=position;float tt=uT*(.15+seed*.2);
        p.y=uFY+mod(p.y-uFY+tt*26.,uHt);p.x+=sin(tt*.9+seed*40.)*16.;p.z+=cos(tt*.7+seed*30.)*16.;
        vec2 d=p.xy-uF.xy;float r=length(d);if(r<150.&&r>.01)p.xy+=d/r*(150.-r)*.55*uFS;
        float hb=clamp((p.y-uFY)/uHt,0.,1.);float br=uR*(1.-hb*.85);float inB=1.-smoothstep(br*.5,br*1.05,length(p.xz));
        vA=(.18+.82*inB)*(.55+.45*sin(uT*1.1+seed*50.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(1.+seed*1.6)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}`,
            fragmentShader:
              "uniform float uO;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(d))*vA*uO*.75;gl_FragColor=vec4(vec3(1.,.95,.86)*a,a);}",
          }),
        ),
      ),
    );
    dust.frustumCulled = false;
    dust.renderOrder = 9;
    const NB = 9,
      bp = new Float32Array(NB * 3),
      bs = new Float32Array(NB);
    for (let i = 0; i < NB; i++) {
      bp[i * 3] = (i % 2 ? 1 : -1) * W * (0.25 + Math.random() * 0.35);
      bp[i * 3 + 1] = (Math.random() - 0.3) * H * 0.9;
      bp[i * 3 + 2] = 450 + Math.random() * 350;
      bs[i] = Math.random();
    }
    const bg2 = G(new BufferGeometry());
    bg2.setAttribute("position", new Float32BufferAttribute(bp, 3));
    bg2.setAttribute("seed", new Float32BufferAttribute(bs, 1));
    bokeh = add(
      scene,
      new Points(
        bg2,
        M(
          new ShaderMaterial({
            transparent: true,
            depthWrite: false,
            blending: AdditiveBlending,
            uniforms: { uT: { value: 0 }, uS: { value: 70 * dprCur }, uO: { value: 1 } },
            vertexShader:
              "attribute float seed;uniform float uT;uniform float uS;varying float vS;void main(){vec3 p=position;p.y+=sin(uT*.12+seed*9.)*30.;p.x+=cos(uT*.1+seed*7.)*20.;vS=seed;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(.6+seed)*(1000./-mv.z);gl_Position=projectionMatrix*mv;}",
            fragmentShader:
              "uniform float uO;varying float vS;void main(){float r=length(gl_PointCoord-.5);float a=(smoothstep(.5,.42,r)*.55+smoothstep(.5,0.,r)*.45)*.05*uO;vec3 c=mix(vec3(.6,.55,1.),vec3(.55,.9,1.),vS);gl_FragColor=vec4(c*a,a);}",
          }),
        ),
      ),
    );
    bokeh.frustumCulled = false;
    bokeh.renderOrder = 40;
    // a soft glow behind the phone, and the pulse when the layers close
    const hs = Math.max(W, H) * 1.1;
    halo = add(
      root,
      new Mesh(
        G(new PlaneGeometry(hs, hs)),
        M(
          new MeshBasicMaterial({
            map: glowTex,
            color: new Color(0x6a58d8).multiplyScalar(0.42),
            transparent: true,
            opacity: 0.8,
            blending: AdditiveBlending,
            depthWrite: false,
          }),
        ),
      ),
    );
    halo.position.z = -320 * k;
    if (lite) halo.visible = bokeh.visible = false;
    pulseM = add(
      root,
      new Mesh(
        G(new PlaneGeometry(PW / 0.906, PH / 0.955)),
        M(
          new MeshBasicMaterial({
            map: TX.phoneFrame,
            color: cyan(1.3),
            transparent: true,
            opacity: 0,
            blending: AdditiveBlending,
            depthWrite: false,
          }),
        ),
      ),
    );
    pulseM.position.z = 30 * k;
    // the hologram: real gold candles that rise out of the screen
    holo = [];
    holoHi = null;
    hGlow = hScan = hDots = null;
    if (HDAY) {
      const bars = HDAY.b.slice(-16),
        n = bars.length;
      let lo = Infinity,
        hi = -Infinity;
      bars.forEach((b) => {
        lo = Math.min(lo, b[2]);
        hi = Math.max(hi, b[1]);
      });
      HMAX = 190 * k;
      const K = HMAX / (hi - lo),
        len = PH - 50 * k,
        sp = len / n,
        w = Math.min(15 * k, sp * 0.7),
        base = 8 * k;
      hGlow = new Mesh(
        scrGeo,
        M(new MeshBasicMaterial({ map: glowTex, color: cyan(0.8), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false })),
      );
      hGlow.position.z = zS + 1 * k;
      hGlow.renderOrder = 13;
      phoneRoot.add(hGlow);
      hScan = new Mesh(
        G(new PlaneGeometry(PW - 26 * k, len)),
        M(
          new MeshBasicMaterial({
            map: TX.holoFrame,
            color: cyan(0.8),
            transparent: true,
            opacity: 0,
            blending: AdditiveBlending,
            depthWrite: false,
            side: DoubleSide,
          }),
        ),
      );
      hScan.renderOrder = 14;
      phoneRoot.add(hScan);
      const boxGeo = G(new BoxGeometry(1, 1, 1)),
        edgeGeo = G(new EdgesGeometry(boxGeo));
      bars.forEach(([o, h, l, c], i) => {
        const m = c >= o ? HM.up : HM.dn,
          z0 = (Math.min(o, c) - lo) * K,
          bh = Math.max(3 * k, Math.abs(c - o) * K),
          wl = Math.max(2, (h - l) * K);
        const grp = new Group();
        grp.position.set(0, sp * (i + 0.5) - len / 2, zS + 1 * k);
        grp.scale.z = 0.001;
        grp.visible = false;
        const bx = new Mesh(boxGeo, m.fill);
        bx.scale.set(w, w, bh);
        bx.position.z = base + z0 + bh / 2;
        bx.renderOrder = 15;
        const ed = new LineSegments(edgeGeo, m.edge);
        ed.scale.copy(bx.scale);
        ed.position.copy(bx.position);
        ed.renderOrder = 16;
        const wk = new Mesh(boxGeo, m.wick);
        wk.scale.set(1.6 * k, 1.6 * k, wl);
        wk.position.z = base + ((h + l) / 2 - lo) * K;
        wk.renderOrder = 15;
        grp.add(bx, ed, wk);
        phoneRoot.add(grp);
        const rec = { grp, i, top: base + (h - lo) * K, up: c >= o, g: 0, popped: false, hop: 0, b: [o, h, l, c] };
        holo.push(rec);
        if (h === hi) holoHi = rec;
      });
      const N = 120,
        pos = new Float32Array(N * 3),
        sd = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        pos[i * 3] = (Math.random() - 0.5) * (sw - 20 * k);
        pos[i * 3 + 1] = (Math.random() - 0.5) * (PH - 60 * k);
        sd[i] = Math.random();
      }
      const hg = G(new BufferGeometry());
      hg.setAttribute("position", new Float32BufferAttribute(pos, 3));
      hg.setAttribute("seed", new Float32BufferAttribute(sd, 1));
      hDots = new Points(
        hg,
        M(
          new ShaderMaterial({
            transparent: true,
            depthWrite: false,
            blending: AdditiveBlending,
            uniforms: {
              uT: { value: 0 },
              uH: { value: HMAX },
              uZ0: { value: zS + 2 * k },
              uOp: { value: 0 },
              uS: { value: 2.6 * k * dprCur },
              uC: { value: cyan(1.2) },
            },
            vertexShader:
              "attribute float seed;uniform float uT;uniform float uH;uniform float uZ0;uniform float uS;varying float vA;void main(){vec3 p=position;float z=mod(seed*uH+uT*uH*.12,uH);p.z=uZ0+z;vA=sin(3.14159*z/uH);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(900./-mv.z);gl_Position=projectionMatrix*mv;}",
            fragmentShader:
              "uniform float uOp;uniform vec3 uC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float a=smoothstep(.5,0.,length(d))*vA*uOp*.8;gl_FragColor=vec4(uC*a,a);}",
          }),
        ),
      );
      hDots.frustumCulled = false;
      hDots.visible = false;
      hDots.renderOrder = 17;
      phoneRoot.add(hDots);
      $("hiv").textContent = "$" + hi.toFixed(2);
      $("hi").querySelector("span").textContent = `High · ${P.dateOf(HDAY.t)}`;
      if (still) $("h-h-p").textContent = "The tips mark the high and low for each five-minute candle.";
    }
    // notifications
    NW = Math.min(330, W * 0.86);
    const NH = (NW * 120) / 660;
    notes = noteTexs.map((t, i) => {
      const m = add(
        root,
        new Mesh(
          G(new PlaneGeometry(NW, NH)),
          M(new MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false, side: DoubleSide })),
        ),
      );
      m.renderOrder = 30 + i;
      m.visible = false;
      return { m, i, flip: 0, z: 0 };
    });
    // broker cards, and the soft ring under them
    CW = 116 * k;
    CHt = CW * 0.6;
    RR = Math.min(140 * k, W * 0.33);
    cards = BROKERS.map(([n, s, u], i) => {
      const grp = add(root, new Group());
      grp.visible = false;
      grp.rotation.order = "YXZ";
      const glow = new Mesh(
        G(new PlaneGeometry(CW / 0.875, CHt / 0.8)),
        M(
          new MeshBasicMaterial({
            map: TX.cardFrame,
            color: cyan(1.2),
            transparent: true,
            opacity: 0,
            blending: AdditiveBlending,
            depthWrite: false,
          }),
        ),
      );
      glow.position.z = -0.6 * k;
      grp.add(glow);
      const card = new Mesh(G(new PlaneGeometry(CW, CHt)), M(new MeshBasicMaterial({ map: logoTex[i], alphaMap: TX.roundA, transparent: true })));
      card.userData.url = u;
      grp.add(card);
      return { grp, card, glow, i, n, u };
    });
    ring = add(
      root,
      new Mesh(
        G(new TorusGeometry(RR * 1.2, 0.8 * k, 8, 200)),
        M(new MeshBasicMaterial({ color: cyan(1.3), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false })),
      ),
    );
    ring.rotation.x = Math.PI / 2;
    ringGlow = add(
      root,
      new Mesh(
        G(new PlaneGeometry(RR * 3.4, RR * 3.4)),
        M(new MeshBasicMaterial({ map: glowTex, color: cyan(0.3), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false })),
      ),
    );
    ringGlow.rotation.x = -Math.PI / 2;
    // candles circling the phone, with glowing comet trails
    orbit = [];
    for (let i = 0; i < 8; i++) {
      const up = i % 3 !== 1,
        h = (16 + ((i * 7) % 20)) * k,
        w = 9 * k,
        grp = add(root, new Group());
      grp.add(
        new Mesh(G(new BoxGeometry(w, h, w)), up ? OM.up : OM.dn),
        new Mesh(G(new BoxGeometry(1.5 * k, h + 14 * k, 1.5 * k)), up ? OM.up : OM.dn),
      );
      orbit.push({
        grp,
        i,
        col: up ? PAL.green : PAL.pink,
        sp: 0.7 + (i % 3) * 0.15,
        dead: 0,
        sv: 1,
        svv: 0,
        yo: (((i * 37) % 60) - 30) * k,
        hist: [],
      });
    }
    const TN = 8 * TL,
      tg = G(new BufferGeometry());
    trailA = {
      p: new Float32BufferAttribute(new Float32Array(TN * 3), 3),
      c: new Float32BufferAttribute(new Float32Array(TN * 3), 3),
      s: new Float32BufferAttribute(new Float32Array(TN), 1),
      a: new Float32BufferAttribute(new Float32Array(TN), 1),
    };
    Object.values(trailA).forEach((x) => x.setUsage(DynamicDrawUsage));
    orbit.forEach((o) => {
      for (let j = 0; j < TL; j++) {
        const q = (o.i * TL + j) * 3;
        trailA.c.array[q] = o.col[0] * 1.3;
        trailA.c.array[q + 1] = o.col[1] * 1.3;
        trailA.c.array[q + 2] = o.col[2] * 1.3;
      }
    });
    tg.setAttribute("position", trailA.p);
    tg.setAttribute("color", trailA.c);
    tg.setAttribute("size", trailA.s);
    tg.setAttribute("alpha", trailA.a);
    trail = add(
      scene,
      new Points(
        tg,
        M(
          new ShaderMaterial({
            transparent: true,
            depthWrite: false,
            blending: AdditiveBlending,
            uniforms: { uD: { value: dprCur } },
            vertexShader: SPV,
            fragmentShader: SPF,
          }),
        ),
      ),
    );
    trail.frustumCulled = false;
    trail.renderOrder = 45;
    // rings of light that burst out of the phone, a flash, and rays behind it
    shocks = [0, 1, 2].map(() => {
      const m = add(
        root,
        new Mesh(
          G(new TorusGeometry(1, 0.012, 8, 96)),
          M(new MeshBasicMaterial({ color: cyan(2), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false })),
        ),
      );
      m.visible = false;
      return m;
    });
    flashM = add(
      root,
      new Mesh(
        G(new PlaneGeometry(1, 1)),
        M(
          new MeshBasicMaterial({
            map: glowTex,
            color: new Color(1, 0.96, 1).multiplyScalar(1.2),
            transparent: true,
            opacity: 0,
            blending: AdditiveBlending,
            depthWrite: false,
          }),
        ),
      ),
    );
    flashM.position.z = 60 * k;
    flashM.renderOrder = 60;
    const rs = Math.min(W, H) * 1.9;
    rays = add(root, new Mesh(G(new PlaneGeometry(rs, rs)), GR));
    rays.position.z = -140 * k;
    rays.renderOrder = -2;
    // energy beams that hold the floating layers, and rings that spread across the screen in the hologram
    const bg3 = G(new BufferGeometry());
    bg3.setAttribute("position", new Float32BufferAttribute(new Float32Array(24 * 3), 3));
    bg3.attributes.position.setUsage(DynamicDrawUsage);
    beamL = new LineSegments(
      bg3,
      M(new LineBasicMaterial({ color: cyan(1.6), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false })),
    );
    beamL.frustumCulled = false;
    beamL.renderOrder = 11;
    phoneRoot.add(beamL);
    hRings = [0, 1, 2].map(() => {
      const m = new Mesh(
        G(new RingGeometry(PW * 0.47, PW * 0.5, 72)),
        M(new MeshBasicMaterial({ color: cyan(1.3), transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false })),
      );
      m.position.z = zS + 1.5 * k;
      m.renderOrder = 14;
      m.visible = false;
      phoneRoot.add(m);
      return m;
    });
    // gold coins for the finale
    const cm = coinMaps(),
      coinEdge = M(MAT.coin.clone()),
      coinFace = M(MAT.coin.clone());
    coinEdge.normalMap = cm.edge;
    coinFace.normalMap = cm.face;
    coinFace.roughness = 0.2;
    coins = add(root, new InstancedMesh(G(new CylinderGeometry(1, 1, 0.16, 48)), [coinEdge, coinFace, coinFace], COINS));
    coins.instanceMatrix.setUsage(DynamicDrawUsage);
    coins.visible = false;
    coins.frustumCulled = false;

    // follow Ice: five glossy tiles (Instagram, Facebook, YouTube, WhatsApp, Telegram) that circle the phone at the end
    const TS = 46 * k,
      tileGeo = G(
        new ExtrudeGeometry(rrShape(TS, TS, TS * 0.24), {
          depth: 6 * k,
          bevelEnabled: true,
          bevelThickness: 2 * k,
          bevelSize: 2 * k,
          bevelSegments: 4,
          curveSegments: 10,
        }),
      ),
      faceGeo = G(new PlaneGeometry(TS, TS));
    tileGeo.translate(0, 0, -3 * k);
    socials = SOC.map((so, i) => {
      const grp = add(root, new Group());
      grp.visible = false;
      const side = new Mesh(
        tileGeo,
        M(
          lite
            ? new MeshStandardMaterial({ color: new Color(so.color).multiplyScalar(0.6), metalness: 0.25, roughness: 0.3 })
            : new MeshPhysicalMaterial({
                color: new Color(so.color).multiplyScalar(0.6),
                metalness: 0.25,
                roughness: 0.3,
                clearcoat: 1,
                clearcoatRoughness: 0.06,
                envMapIntensity: 1.15,
              }),
        ),
      );
      const face = new Mesh(
        faceGeo,
        M(
          lite
            ? new MeshBasicMaterial({ map: socialTex(so), transparent: true })
            : new MeshPhysicalMaterial({
                map: socialTex(so),
                roughness: 0.2,
                metalness: 0,
                clearcoat: 1,
                clearcoatRoughness: 0.03,
                transparent: true,
                envMapIntensity: 0.9,
              }),
        ),
      );
      face.position.z = 5.3 * k;
      side.userData.url = face.userData.url = so.url;
      grp.add(side, face);
      const mir = add(scene, grp.clone(true));
      mir.matrixAutoUpdate = false;
      mir.visible = false;
      return { k: so.k, url: so.url, grp, side, face, mir, a: 0, t0: 0, popped: false };
    });
    if (sky) sky.build({ add, G, M, root, phoneRoot, PW, PH, k, RAD, D, floorY: FY - root.position.y });
    if (real) {
      real.build({ add, G, M, shell, front: disp, scrGeo, PH, D, zS, k });
      water.build(k, clamp(((camZ() * Math.tan(20 * DEG) * W) / H) * 1.35, 300 * k, 950 * k));
      floorU.uWB.value.copy(water.box);
      floorU.uWPx.value.copy(water.px);
      if (pow) pow.build({ add, G, M, scrGeo, front: disp, zS, glowTex });
      goldS = new Mesh(
        scrGeo,
        M(
          new ShaderMaterial({
            transparent: true,
            depthWrite: false,
            uniforms: { uC: { value: new Vector4() }, uT: { value: 0 }, uS: { value: new Vector2(PW - 2 * BS, PH - 2 * BS) }, uK: { value: k } },
            vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
            fragmentShader: `uniform vec4 uC;uniform float uT;uniform vec2 uS;uniform float uK;varying vec2 vUv;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
        float hh(vec2 q){vec2 w=q*.034/uK;for(int i=0;i<4;i++){float j=float(i);w+=vec2(sin(w.y*1.5+uT*(.9-.13*j)+j*2.1),cos(w.x*1.4-uT*(.7+.11*j)+j*1.3))*(.72-.1*j);}return (.5+.5*sin(w.x*1.1+w.y*.8))*.8;}
        void main(){vec2 p=(vUv-.5)*uS;float n=vn(p*.05/uK+vec2(0.,uT*.6));float d=length(p-uC.xy)+n*26.*uK;float a=smoothstep(uC.w,uC.w-10.*uK,d)*smoothstep(uC.w-190.*uK,uC.w-95.*uK,d+vn(vec2(p.x*.09/uK,1.))*70.*uK);if(a<.01)discard;
          vec2 e=vec2(2.2*uK,0.);float g0=hh(p),gx=hh(p+e)-g0,gy=hh(p+e.yx)-g0;vec3 N=normalize(vec3(-gx,-gy,.10)),r=reflect(vec3(0.,0.,-1.),N);                        // liquid metal: it mirrors a studio with a big light above and one at the side
          float ev=.05+.34*smoothstep(-.5,.9,r.y)+1.15*smoothstep(.5,.62,r.y)*smoothstep(.97,.85,r.y)+.8*smoothstep(.42,.5,r.x)*smoothstep(.86,.74,r.x)+.25*smoothstep(-.5,-.62,r.x);
          vec3 c=vec3(1.,.5,.085)*ev*.74+vec3(1.,.84,.55)*pow(min(ev,1.4),5.)*.13+vec3(1.,.5,.1)*exp(-pow(abs((d-uC.w)/(6.*uK)),2.))*.7;gl_FragColor=vec4(c,a);}`,
          }),
        ),
      );
      goldS.position.z = zS + 2.1 * k;
      goldS.renderOrder = 15;
      goldS.visible = false;
      disp.add(goldS);
    }
    measure();
  }
  function socialTex(so) {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d"),
      t = ctex(c);
    const paint = (img) => {
      g.clearRect(0, 0, 256, 256);
      g.save();
      rr(g, 0, 0, 256, 256, 60);
      g.clip();
      if (so.bg.indexOf("gradient") >= 0) {
        const gr = g.createLinearGradient(0, 256, 256, 0);
        [
          ["#feda75", 0],
          ["#fa7e1e", 0.25],
          ["#d62976", 0.5],
          ["#962fbf", 0.75],
          ["#4f5bd5", 1],
        ].forEach(([cc, o]) => gr.addColorStop(o, cc));
        g.fillStyle = gr;
      } else g.fillStyle = so.bg;
      g.fillRect(0, 0, 256, 256);
      const gl = g.createLinearGradient(0, 0, 0, 256);
      gl.addColorStop(0, "rgba(255,255,255,.2)");
      gl.addColorStop(0.45, "rgba(255,255,255,0)");
      gl.addColorStop(1, "rgba(0,0,0,.12)");
      g.fillStyle = gl;
      g.fillRect(0, 0, 256, 256);
      if (img) {
        const pd = so.full ? 22 : 58;
        g.drawImage(img, pd, pd, 256 - 2 * pd, 256 - 2 * pd);
      }
      g.restore();
      t.needsUpdate = true;
    };
    paint(null);
    const im = new Image();
    im.onload = () => paint(im);
    im.src =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="256" height="256" color="' + so.fg + '">' + so.svg + "</svg>",
      );
    return t;
  }

  /* ---------- blasts: a ring of light, a wave across the floor, a flash, a sweep over the glass ---------- */
  let shockI = 0,
    pyNow = 0,
    raysKick = 0,
    emberAcc = 0;
  function shockAt(s0 = 0.55, s1 = 3.1, col = null) {
    if (still || !shocks.length) return;
    const m = shocks[shockI++ % shocks.length];
    m.visible = true;
    m.position.set(0, -pyNow, 30 * k);
    if (col) m.material.color.copy(col);
    else m.material.color.copy(cyan(2));
    gsap.fromTo(
      m.scale,
      { x: PW * s0, y: PW * s0, z: PW * s0 },
      { x: PW * s1, y: PW * s1, z: PW * s1, duration: 1.15, ease: "power2.out", overwrite: true },
    );
    gsap.fromTo(
      m.material,
      { opacity: 0.85 },
      { opacity: 0, duration: 1.15, ease: "power2.out", overwrite: true, onComplete: () => (m.visible = false) },
    );
  }
  function waveAt() {
    const w = floorU.uW.value;
    w.set(performance.now() / 1000, w.x, w.y, w.z);
  }
  function flashAt(s = 3, col = null) {
    if (still || !flashM) return;
    flashM.position.y = -pyNow;
    if (col) flashM.material.color.copy(col);
    else flashM.material.color.setRGB(1.2, 1.152, 1.2);
    gsap.fromTo(flashM.scale, { x: 1, y: 1 }, { x: PW * s, y: PW * s, duration: 0.6, ease: "power2.out", overwrite: true });
    gsap.fromTo(flashM.material, { opacity: 0.7 }, { opacity: 0, duration: 0.75, ease: "power2.out", overwrite: true });
  }
  const sweepNow = () => {
    if (!still) gsap.fromTo(MAT.sweep.uniforms.uS, { value: -0.25 }, { value: 1.25, duration: 0.9, ease: "power2.inOut", overwrite: true });
  };
  const _w = new Vector3(),
    _n = new Vector3(),
    _c = new Vector3();
  const slowmo = (a = 0.07, hold = 0.38, back = 0.7, wait = 0.12) => {
    if (real && !still) {
      gsap.killTweensOf(real.st);
      real.st.ts = 1;
      gsap.timeline().to(real.st, { ts: a, duration: 0.09, delay: wait }).to(real.st, { ts: 1, duration: back, delay: hold, ease: "power2.in" });
    }
  };
  const _a = new Vector3(),
    _b = new Vector3();
  function bolts(n, r = 1.7, d = 0.34) {
    // lightning from the edge of the phone; some of it strikes the water
    if (!real || still) return;
    phoneRoot.updateMatrixWorld();
    for (let i = 0; i < n; i++) {
      const sx = Math.random() < 0.5 ? -1 : 1;
      _a.set((sx * PW) / 2, (Math.random() - 0.5) * PH * 0.9, 0);
      phoneRoot.localToWorld(_a);
      if (i % 3 === 2) {
        _b.set(_a.x + sx * PW * (0.2 + Math.random() * 0.7), FY, _a.z + (Math.random() - 0.4) * PW);
        real.ripple(_b.x, _b.z, 1);
      } else
        _b.set(_a.x + sx * PW * (0.35 + Math.random() * 0.6) * r * 0.8, _a.y + (Math.random() - 0.4) * PH * 0.5, _a.z + (Math.random() - 0.5) * PW);
      real.arc(_a, _b, d * (0.7 + Math.random() * 0.6), i * 0.045);
      burst(_b, 8, { speed: 150, life: [0.25, 0.6], size: [1.6, 3.4], pal: ["cyan", "white"], grav: 60 });
    }
    play("zap", 0.1);
  }
  let posX = 0;
  const pose = { x: null, v: [0, 0, 0, 0, 0, 0] },
    kick = (i, a) => {
      if (!still) pose.v[i] += a;
    }; // 0 pitch, 1 turn, 2 lean, 3 height, 4 size
  function blast(c) {
    if (real) {
      bolts(4);
      play("whoosh");
      play("boom", 0.4);
      kick(0, (Math.random() < 0.5 ? -1 : 1) * 70);
      kick(4, 0.9);
    }
    raysKick = Math.max(raysKick, 0.9);
    shockAt();
    waveAt();
    sweepNow();
    burst(c, 150, { speed: 420, life: [0.55, 1.3], size: [2.2, 5.8], pal: ["gold", "cyan", "violet", "white"], drag: 2.5, grav: 90 });
  }
  function implode(c) {
    if (still) return;
    const n = lite ? 80 : 200,
      R0 = Math.max(W, H);
    for (let i = 0; i < n; i++) {
      const u = Math.random() * 2 - 1,
        a = Math.random() * Math.PI * 2,
        s2 = Math.sqrt(1 - u * u),
        d = R0 * (0.55 + Math.random() * 0.35);
      const dx = s2 * Math.cos(a),
        dy = u,
        dz = s2 * Math.sin(a) * 0.5;
      spawn(
        c.x + dx * d,
        c.y + dy * d,
        c.z + dz * d,
        (-dx * d) / 0.62,
        (-dy * d) / 0.62,
        (-dz * d) / 0.62,
        0.62,
        (2 + Math.random() * 2.6) * k,
        PAL[["cyan", "violet", "white", "gold"][i % 4]],
        0,
        0,
        1.6,
        1,
      );
    }
  }
  function bang(c) {
    if (real) {
      slowmo(0.055, 0.42, 0.8, 0.13);
      real.shatter(c, 100, { w: PW, h: PH, speed: 760, size: [5, 21], up: 170, lite });
      play("boom");
      play("crack");
      gsap.delayedCall(0.1, () => bolts(5, 2));
      kick(4, 1.6);
    }
    flashAt(3.2);
    shockAt(0.4, 3.6);
    raysKick = 1.6;
    gsap.delayedCall(0.14, () => shockAt(0.3, 2.7, gold(2.2)));
    waveAt();
    sweepNow();
    burst(c, 320, {
      speed: 560,
      life: [0.8, 1.8],
      size: [2.2, 6.5],
      pal: ["gold", "cyan", "violet", "white", "pink"],
      drag: 1.9,
      grav: 110,
      hdr: 1.6,
    });
  }
  function fireworks() {
    [
      [0, ["gold", "white"]],
      [0.45, ["cyan", "violet"]],
      [0.9, ["pink", "gold"]],
      [1.35, ["violet", "cyan", "white"]],
    ].forEach(([d, pal]) =>
      gsap.delayedCall(d, () => {
        _c.set((Math.random() - 0.5) * W * 0.6, root.position.y + H * (0.1 + Math.random() * 0.22), (Math.random() - 0.5) * 200);
        burst(_c, 150, { speed: 430, life: [1.1, 2.1], size: [2.2, 5.5], pal, drag: 1.5, grav: 170, hdr: 1.6 });
      }),
    );
  }
  function edgeSparks(n, pal) {
    for (let i = 0; i < n; i++) {
      if (Math.random() < 0.5) _w.set(((Math.random() < 0.5 ? -1 : 1) * PW) / 2, (Math.random() - 0.5) * PH, (Math.random() - 0.5) * D);
      else _w.set((Math.random() - 0.5) * PW, ((Math.random() < 0.5 ? -1 : 1) * PH) / 2, (Math.random() - 0.5) * D);
      phoneRoot.localToWorld(_w);
      _n.copy(_w)
        .sub(_c.set(0, root.position.y - pyNow, 0))
        .normalize();
      const v = 90 + Math.random() * 140;
      spawn(
        _w.x,
        _w.y,
        _w.z,
        _n.x * v,
        _n.y * v + 30,
        _n.z * v,
        0.5 + Math.random() * 0.5,
        (1.8 + Math.random() * 2.6) * k,
        PAL[pal[(Math.random() * pal.length) | 0]],
        2.5,
        60,
        1.5,
      );
    }
  }

  /* ---------- the replay ticks: a new candle every 0.7 s, the price glows green or red ---------- */
  setInterval(
    () => {
      if (still || document.hidden || !days.length || !storyVisible) return;
      const prevDay = di;
      if (++bi > days[di].b.length) {
        di = (di + 1) % days.length;
        bi = Math.min(17, days[di].b.length);
        shown = null;
      }
      if (di !== prevDay) drawScreenA();
      gt0 = performance.now();
      grow = 0;
      const b = days[di].b,
        up = b[bi - 1][3] >= (b[bi - 2] || b[bi - 1])[3];
      if (!still)
        gsap.fromTo(MAT.price.color, up ? { r: 0.55, g: 1, b: 0.8 } : { r: 1, g: 0.55, b: 0.65 }, {
          r: 1,
          g: 1,
          b: 1,
          duration: 0.9,
          overwrite: true,
        });
    },
    still ? 4000 : 700,
  );

  /* ---------- Ask Ice types its question, then Ice is typing... ---------- */
  const questions = ["Why did gold rise?", "What’s a stop?", "Where’s the entry?", "What’s a target?"];
  let question = 0;
  let askI = 0,
    askNext = 0,
    askPhase = 0;
  function askTick(t) {
    const Q = questions[question];
    if (still) {
      if (askText !== Q) {
        askText = Q;
        askTyping = false;
        drawAsk();
      }
      return;
    }
    if (t < askNext) {
      if (askTyping && Math.floor(t * 10) !== askDots) {
        askDots = Math.floor(t * 10);
        drawAsk(t);
      }
      return;
    }
    if (askPhase === 0) {
      askI += lite ? 4 : 1;
      askText = Q.slice(0, askI);
      askTyping = false;
      drawAsk(t);
      askNext = t + (lite ? 0.24 : 0.06);
      if (askI >= Q.length) {
        askPhase = 1;
        askNext = t + 1.3;
      }
    } else if (askPhase === 1) {
      askTyping = true;
      drawAsk(t);
      askPhase = 2;
      askNext = t + 2.2;
    } else {
      askTyping = false;
      askI = 0;
      question = (question + 1) % questions.length;
      askPhase = 0;
      askText = "";
      drawAsk(t);
      askNext = t + 0.3;
    }
  }
  const barState = { f: 0.62 };
  if (!still) gsap.fromTo(barState, { f: 0 }, { f: 1, duration: 6, ease: "none", repeat: -1 });
  // the Dynamic Island opens now and then with the replay price
  function islandShow(msg) {
    if (still) return;
    isl.msg = msg;
    gsap.killTweensOf(isl);
    gsap
      .timeline()
      .to(isl, { e: 1, duration: 0.6, ease: "back.out(1.7)", onUpdate: () => (isl.dirty = true) })
      .to(isl, { e: 0, duration: 0.45, ease: "power2.inOut", delay: 2.6, onUpdate: () => (isl.dirty = true) });
  }
  if (!still)
    setInterval(() => {
      if (!document.hidden && storyVisible) islandShow("Gold " + priceTxt);
    }, 8000);

  /* ---------- Ice's polar bear: walks in, waves, reacts to each part of the story, tap him ---------- */
  const bear = (() => {
    const c = $("bearc"),
      g = c.getContext("2d"),
      dpr = Math.min(2, devicePixelRatio || 1);
    c.width = 96 * dpr;
    c.height = 136 * dpr;
    if (!window.BD) return { frame() {}, set() {}, poke() {}, hop() {} };
    const atl = BD.atlas.map((n, i) => {
      if (i > 1 && i !== 5) return { ok: false };
      const a = { img: new Image(), ok: false };
      a.img.onload = () => (a.ok = true);
      a.img.src = BEAR + n;
      return a;
    });
    const count = (n) => {
      let i = 0;
      while (BD.f[n + i]) i++;
      return i;
    };
    const N = { idle: count("idle"), happy: count("happy"), hello: count("hello"), rw: count("rw") };
    let mode = still || !N.rw ? "hello" : "rw",
      f = 0,
      acc = 0,
      want = "idle",
      said = null,
      typeTw = null,
      lock = 0,
      lastF = "";
    if (mode === "rw")
      gsap.fromTo(
        "#bear",
        { x: -130 },
        {
          x: 0,
          duration: 2.2,
          ease: "power1.inOut",
          delay: 0.9,
          onComplete: () => {
            mode = "hello";
            f = 0;
          },
        },
      );
    function frame(dt) {
      acc += dt;
      const fps = mode === "idle" ? 10 : 12;
      while (acc > 1 / fps) {
        acc -= 1 / fps;
        if (++f >= N[mode]) {
          f = 0;
          if (mode !== "rw") mode = want;
        }
      }
      const key2 = mode + f;
      if (key2 === lastF) return;
      const d = BD.f[key2] || BD.f.idle0,
        a = atl[d[0]];
      if (!a || !a.ok) return;
      lastF = key2;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, c.width, c.height);
      const kq = (c.height * 0.92) / 160 / (d[0] === 5 ? BD.rwq || 1 : 1);
      g.translate(c.width / 2, c.height - 2 * dpr);
      g.drawImage(a.img, d[1], d[2], d[3], d[4], -d[5] * kq, -d[6] * kq, d[3] * kq, d[4] * kq);
    }
    function say(text) {
      if (text === said) return;
      said = text;
      const b = $("bub");
      if (typeTw) typeTw.kill();
      if (!text) {
        gsap.to(b, { opacity: 0, scale: 0.7, duration: 0.3 });
        return;
      }
      b.textContent = "";
      gsap.fromTo(b, { opacity: 0, scale: 0.7, y: 6 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.8)" });
      const o = { n: 0 };
      typeTw = gsap.to(o, {
        n: text.length,
        duration: still ? 0 : Math.min(0.9, text.length * 0.03),
        ease: "none",
        onUpdate: () => (b.textContent = text.slice(0, Math.round(o.n))),
      });
    }
    function set(m, text) {
      if (performance.now() < lock) return;
      if (m !== want) {
        want = m;
        if (mode === "idle") {
          mode = m;
          f = 0;
        }
      }
      say(text);
    }
    function poke(text) {
      if (mode !== "rw") {
        mode = "happy";
        f = 0;
      }
      if (text) {
        say(text);
        lock = performance.now() + 1800;
      }
    }
    function hop() {
      if (!still) gsap.fromTo(c, { y: 0 }, { y: -12, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1, overwrite: true });
    }
    c.addEventListener("pointerdown", () => {
      if (pow) {
        touched();
        pow.bearThrow();
        poke("Catch!");
      } else poke("Hehe! Tap Join free");
      hop();
    });
    return { frame, set, poke, hop };
  })();

  /* ---------- taps: sparks, a soft ripple in the sky, open a broker card, nudge the phone; drag sideways to turn it ---------- */
  const fx = $("fx"),
    fg = fx.getContext("2d"),
    sparks = [];
  let tap = [0, 0],
    tapT = -9,
    vrTop = 0;
  const sizeFx = () => {
    const d = Math.min(2, devicePixelRatio || 1);
    if (fx.width === Math.floor(innerWidth * d) && fx.height === Math.floor(innerHeight * d)) return;
    fx.width = innerWidth * d;
    fx.height = innerHeight * d;
    fg.setTransform(d, 0, 0, d, 0, 0);
  };
  let resizeSparks = true;
  addEventListener("resize", () => { resizeSparks = true; });
  function drawSparks() {
    if (!sparks.length) return;
    if (resizeSparks) {
      sizeFx();
      resizeSparks = false;
    }
    fg.clearRect(0, 0, innerWidth, innerHeight);
    const now = performance.now();
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i],
        e = (now - s.t) / 500;
      if (e >= 1) {
        sparks.splice(i, 1);
        continue;
      }
      const q = 1 - (1 - e) ** 3,
        d1 = q * 30,
        len = 10 * (1 - e);
      fg.strokeStyle = `rgba(190,230,255,${(1 - e) * 0.8})`;
      fg.lineWidth = 1.6;
      fg.beginPath();
      fg.moveTo(s.x + Math.cos(s.a) * d1, s.y + Math.sin(s.a) * d1);
      fg.lineTo(s.x + Math.cos(s.a) * (d1 + len), s.y + Math.sin(s.a) * (d1 + len));
      fg.stroke();
    }
    if (!sparks.length) fg.clearRect(0, 0, innerWidth, innerHeight);
  }
  const ray = new Raycaster(),
    ndc = new Vector2(),
    bump = { s: 1 };
  let dragging = false,
    dragYaw = 0,
    yawV = 0,
    lastX = 0,
    lastMoveT = 0,
    downX = 0,
    downY = 0,
    downT = 0;
  const finger = { x: 0, y: 0, t: -9, s: 0 };
  let dragT = 0,
    holdT = -1,
    holdMode = false,
    charge = 0,
    chargeSnd = false;
  let idle = true;
  const touched = () => {
      if (idle) {
        idle = false;
        if (pow) pow.off();
        if (S0().demo) demoHold(0, 0, false, true);
      }
    },
    S0 = () => (pow ? pow.S : {});
  function demoHold(u, v, on, cancel) {
    if (on) {
      S0().demo = true;
      finger.x = u * W;
      finger.y = (1 - v) * H;
      holdMode = true;
      chargeSnd = false;
    } else if (S0().demo) {
      const c = charge;
      holdMode = false;
      if (!cancel && c > 0.2) pow.release(c, finger.x / W, 1 - finger.y / H);
      charge = 0;
      S0().demo = false;
    }
  }
  const ptrs = new Map(),
    tr = { on: false, x: 0, y: 0, scr: false, s0: 0, u: 0, v: 0, has: false };
  let pinch0 = 0,
    pinchB = 0,
    pinchT = 0,
    pinchV = 0,
    pinchS = 0,
    pinching = false,
    tapA = [0, 0, 0],
    ringY = 0,
    ringV = 0,
    broNow = 0,
    hwNow = 0,
    openNow = 0,
    openAt = 0;
  const pinchD = () => {
    const [a, b] = [...ptrs.values()];
    return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
  };
  function feel(dt) {
    // tilt the real phone: flames, rain and sparks still know where up is, and the water slides across
    if (!GV.on) return;
    const q = 1 - Math.exp(-dt * 6),
      ox = GV.x;
    GV.rx += (GV.tx - GV.rx) * q;
    GV.ry += (GV.ty - GV.ry) * q;
    const m = Math.hypot(GV.rx, GV.ry) || 1,
      w = clamp((m - 0.15) / 0.35, 0, 1);
    GV.x = (GV.rx / m) * w;
    GV.y = lerp(1, GV.ry / m, w);
    fluid.up(GV.x, GV.y);
    GV.sl += GV.x - ox;
    if (Math.abs(GV.sl) > 0.035) {
      const s = clamp(GV.sl, -0.3, 0.3) * 17;
      [-260, 0, 240].forEach((z) => {
        water.drop(200 * k, z * k, 95 * k, s);
        water.drop(-200 * k, z * k, 95 * k, -s);
      });
      GV.sl = 0;
    }
  }
  function followFinger(dt) {
    // while the page scrolls the browser stops telling us where the finger is, but it moves exactly with the page
    if (!tr.on || !pow) {
      tr.has = false;
      return;
    }
    const u = tr.x / W,
      v = 1 - (tr.y - (tr.scr ? scrollY - tr.s0 : 0) - vrTop) / H;
    if (tr.has) pow.trail(u, v, u - tr.u, v - tr.v, dt);
    tr.u = u;
    tr.v = v;
    tr.has = true;
  }
  function openPhone(o) {
    pow.gain(0.05);
    pinchT = o ? 1 : 0;
    openAt = Ps;
    if (o) {
      play("whoosh");
      play("chime", 0.3);
      bear.poke("Look inside!");
      kick(4, 1.2);
    } else {
      play("crack");
      play("boom", 0.2);
    }
    buzz(20);
  }
  const alertCopy = $("alert-copy");
  const alertIntro = still ? "Entry is where you start. A stop limits risk. A target marks a possible exit." : alertCopy.textContent;
  const alertTips = [
    "The entry is the planned starting price. The stop and target are two ways out.",
    "Support is a price area where buyers have stepped in before. It can break.",
    "Big news can move gold in seconds. Use the warning to decide whether to wait.",
  ];
  alertCopy.textContent = alertIntro;
  function tapAt(X, Y) {
    ndc.set((X / W) * 2 - 1, -((Y - vrTop) / H) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const u = X / W,
      v = 1 - (Y - vrTop) / H,
      now = performance.now();
    const first = (l) => (l.length ? ray.intersectObjects(l, false)[0] : null),
      near = (l, f, max) => {
        let b = null,
          bd = max;
        l.forEach((o) => {
          f(o, _w);
          _w.project(camera);
          const d = Math.hypot((_w.x * 0.5 + 0.5) * W - X, (-_w.y * 0.5 + 0.5) * H - (Y - vrTop));
          if (d < bd) {
            bd = d;
            b = o;
          }
        });
        return b;
      };
    const hitS =
      first(socials.filter((so) => so.grp.visible && so.a > 0.6).flatMap((so) => [so.side, so.face])) ||
      first(cards.filter((c) => c.grp.visible).map((c) => c.card));
    if (hitS) {
      window.open(hitS.object.userData.url, "_blank", "noopener");
      return;
    }
    if (still) return;
    const dbl = now - tapA[2] < 330 && Math.hypot(X - tapA[0], Y - tapA[1]) < 44;
    tapA = [X, Y, now];
    if (parts && openNow > 0.3) {
      const h = first(parts.list.flatMap((q) => q.hit));
      if (h && !dbl) {
        const q = parts.list.find((q) => q.hit.includes(h.object));
        parts.tap(q);
        bear.poke(q.say);
        pow.onThing(h.point, 0.4);
        burst(h.point, 26, { speed: 240, life: [0.4, 0.9], size: [1.8, 4], pal: ["cyan", "gold", "white"], grav: 60 });
        play("tinkle");
        play("zap", 0.2);
        buzz(12);
        return;
      }
    }
    if (hwNow > 0.5) {
      const h = near(
        holo.filter((h) => h.grp.visible),
        (h, o) => h.grp.localToWorld(o.set(0, 0, h.top * 0.6)),
        30,
      );
      if (h) {
        showCandle(h);
        return;
      }
    }
    const o = near(
      orbit.filter((o) => o.grp.visible && o.sv > 0.5),
      (o, q) => o.grp.getWorldPosition(q),
      34,
    );
    if (o) {
      o.grp.getWorldPosition(_w);
      popCandle(o, _w);
      return;
    }
    const hN = first(notes.filter((n) => n.m.visible && n.m.material.opacity > 0.5).map((n) => n.m));
    if (hN) {
      const n = notes.find((n) => n.m === hN.object);
      pow.onThing(hN.point, 0.5);
      gsap.fromTo(n, { flip: 0 }, { flip: Math.PI * 2, duration: 0.9, ease: "back.out(1.5)" });
      gsap.fromTo(n, { z: 0 }, { z: 70, duration: 0.28, yoyo: true, repeat: 1, ease: "power2.out" });
      burst(hN.point, 40, { speed: 320, life: [0.4, 1], size: [1.8, 4.4], pal: ["cyan", "violet", "white"], grav: 60 });
      islandShow(NOTES[n.i][2]);
      alertCopy.textContent = alertTips[n.i];
      gsap.fromTo(alertCopy, { opacity: .35, y: 5 }, { opacity: 1, y: 0, duration: .25, overwrite: true });
      play("ding");
      pow.bend(u, v, 0.4, 0.7, 0.5);
      buzz(12);
      return;
    }
    const hitP = body ? ray.intersectObjects(openNow > 0.3 ? [body, scr.A] : [body], false)[0] : null;
    if (hitP) {
      if (dbl) {
        openPhone(pinchT < 0.5);
        return;
      }
      const lp = shell.worldToLocal(hitP.point.clone());
      gsap.fromTo(bump, { s: 1 }, { s: 1.035, duration: 0.16, ease: "power2.out", yoyo: true, repeat: 1, overwrite: true });
      islandShow("Join Ice Update \u00B7 free");
      pow.onPhone(hitP.point.clone(), clamp(lp.x / (PW / 2), -1, 1), clamp(lp.y / (PH / 2), -1, 1));
      return;
    }
    const w = pow.wet(u, v, new Vector3());
    if (w) pow.onWater(w, u, v);
    else pow.onSky(u, v);
  }
  function popCandle(o, at) {
    pow.onThing(at, 0.7);
    o.dead = 1.9 + Math.random();
    o.sv = 0;
    o.hist.length = 0;
    burst(at, 60, {
      speed: 380,
      life: [0.4, 1.1],
      size: [2, 5],
      pal: o.col === PAL.green ? ["green", "white", "gold"] : ["pink", "white", "violet"],
      grav: 120,
    });
    if (o.col === PAL.green) coinBurst(at, 3, 240, 220);
    else real.shatter(at, 8, { speed: 300, size: [3, 7], up: 120, lite });
    pow.uvOf(at, _uv);
    pow.bend(_uv.x, _uv.y, 0.35, 0.6, 0.4);
    fluid.blast(_uv.x, _uv.y, 0.7, o.col === PAL.green ? [0.05, 0.4, 0.22] : [0.45, 0.1, 0.26], 0, 7, 0.03);
    play("pick");
    play("tinkle");
    buzz(10);
  }
  const HINTS = [
      "Hold your finger down!",
      "Touch anything!",
      "Fill the power bar!",
      "Tap my phone twice!",
      "Tap me, I'll throw one!",
      "Swipe across!",
    ],
    _uv = new Vector2();
  let candleEl = null,
    candleH = null,
    candleT = 0;
  function showCandle(h) {
    if (!candleEl) {
      candleEl = document.createElement("div");
      candleEl.id = "cdl";
      view.appendChild(candleEl);
    }
    const f = (x) => "$" + x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      [o, hi, lo, c] = h.b;
    candleH = h;
    candleT = 3.6;
    candleEl.innerHTML = `<b>${h.up ? "Up candle" : "Down candle"}</b><span>Open ${f(o)}</span><span>High ${f(hi)}</span><span>Low ${f(lo)}</span><span>Close ${f(c)}</span>`;
    gsap.fromTo(h, { hop: 0 }, { hop: 1, duration: 0.22, yoyo: true, repeat: 1, ease: "power2.out" });
    _w.set(0, 0, h.top);
    h.grp.localToWorld(_w);
    burst(_w, 30, { speed: 260, life: [0.4, 0.9], size: [1.8, 4], pal: [h.up ? "cyan" : "pink", "white"], grav: 60 });
    bear.poke(c === o ? "Closed at its open" : h.up ? "Closed above its open" : "Closed below its open");
    pow.onThing(_w, 0.3);
    play("ding");
    buzz(10);
  }
  // Keep native pan-y compositor-driven for ordinary swipes. Only a
  // two-finger pinch captures motion. A vertical swipe always wins, even
  // after a hold or if a slow device delayed the first movement event.
  function guardTouch(e) {
    if (pinching && e.touches.length > 1 && e.cancelable) e.preventDefault();
  }
  function capturePinch() {
    glCanvas.addEventListener("touchmove", guardTouch, { passive: false });
  }
  {
    if (!still)
      addEventListener(
        "pointerdown",
        (e) => {
          for (let i = 0; i < 8; i++) sparks.push({ x: e.clientX, y: e.clientY, a: (i / 8) * Math.PI * 2, t: performance.now() });
        },
        { passive: true },
      );
    glCanvas.addEventListener("contextmenu", (e) => e.preventDefault());
    const endT = () => {
      glCanvas.removeEventListener("touchmove", guardTouch);
      tr.on = false;
    };
    glCanvas.addEventListener("touchend", endT, { passive: true });
    glCanvas.addEventListener("touchcancel", endT, { passive: true });
    glCanvas.addEventListener("pointerdown", (e) => {
      touched();
      ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      const now = performance.now();
      finger.x = e.clientX;
      finger.y = e.clientY - vrTop;
      if (ptrs.size === 2 && !still) {
        pinching = true;
        capturePinch();
        pinch0 = pinchD();
        pinchB = pinchT;
        holdT = -1;
        holdMode = false;
        dragging = false;
        tr.on = false;
        return;
      }
      dragging = true;
      lastX = downX = e.clientX;
      downY = e.clientY;
      downT = lastMoveT = now;
      yawV = 0;
      ringV = 0;
      dragYaw = ((((dragYaw + 180) % 360) + 360) % 360) - 180;
      dragT = 0;
      if (!still) holdT = now;
      tap = [e.clientX / W, 1 - (e.clientY - vrTop) / H];
      tapT = now / 1000;
      tr.on = true;
      tr.scr = false;
      tr.x = e.clientX;
      tr.y = e.clientY;
      tr.has = false;
    });
    addEventListener(
      "pointermove",
      (e) => {
        finger.x = e.clientX;
        finger.y = e.clientY - vrTop;
        finger.t = performance.now() / 1000;
        if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, [e.clientX, e.clientY]);
        if (pinching && ptrs.size === 2) {
          pinchT = clamp(pinchB + (pinchD() / pinch0 - 1) * 1.15, 0, 1);
          return;
        }
        if (e.pointerType === "mouse" && !tr.on && e.target === glCanvas) {
          tr.on = true;
          tr.has = false;
          tr.mouse = true;
        }
        if (tr.on) {
          tr.x = e.clientX;
          tr.y = e.clientY;
          if (tr.mouse && e.target !== glCanvas && !dragging) tr.on = tr.mouse = false;
        }
        if (!dragging) return;
        const now = performance.now(),
          dx = e.clientX - lastX;
        if (!holdMode && Math.hypot(e.clientX - downX, e.clientY - downY) > 10) holdT = -1;
        if (holdMode) {
          lastX = e.clientX;
          return;
        }
        const v = (dx * 0.45) / Math.max(0.008, (now - lastMoveT) / 1000);
        if (broNow > 0.5) {
          ringY -= dx * 0.55;
          ringV = -v * 1.2;
        } else {
          dragYaw = clamp(dragYaw + dx * 0.45, -170, 170);
          yawV = v;
        }
        lastX = e.clientX;
        lastMoveT = now;
      },
      { passive: true },
    );
    addEventListener("pointercancel", (e) => {
      glCanvas.removeEventListener("touchmove", guardTouch);
      ptrs.delete(e.pointerId);
      if (ptrs.size < 2) pinching = false;
      dragging = false;
      holdT = -1;
      holdMode = false;
      if (e.pointerType === "touch" && tr.on) {
        tr.scr = true;
        tr.s0 = scrollY;
      }
    });
    addEventListener("pointerup", (e) => {
      glCanvas.removeEventListener("touchmove", guardTouch);
      ptrs.delete(e.pointerId);
      if (e.pointerType !== "mouse") tr.on = false;
      if (pinching) {
        if (ptrs.size < 2) {
          pinching = false;
          const o = pinchT > (pinchB > 0.5 ? 0.7 : 0.3);
          if (o !== pinchB > 0.5) openPhone(o);
          else pinchT = o ? 1 : 0;
          ptrs.clear();
        }
        return;
      }
      if (!dragging) return;
      dragging = false;
      if (holdMode) {
        const c = charge;
        holdMode = false;
        holdT = -1;
        charge = 0;
        yawV = 0;
        if (c > 0.12) pow.release(c, finger.x / W, 1 - finger.y / H);
        return;
      }
      holdT = -1;
      if (performance.now() - lastMoveT > 90) {
        yawV = 0;
        ringV = 0;
      }
      if (Math.abs(yawV) > 420) {
        dragT = Math.sign(yawV) * 360 * clamp(Math.round(Math.abs(yawV) / 1100), 1, 3);
        yawV = clamp(yawV, -1500, 1500);
        play("whoosh", 0.2);
        const a = pow.uvOf(_w.set(0, root.position.y - pyNow, 0), _uv),
          s = Math.sign(yawV);
        for (let i = 0; i < 6; i++)
          fluid.add(a.x + (Math.random() - 0.5) * 0.3, a.y + (i / 5 - 0.5) * 0.36, s * 1.7, (Math.random() - 0.5) * 0.4, [0.1, 0.16, 0.22], 0, 0.04);
      } else yawV = clamp(yawV, -500, 500);
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < 8 && performance.now() - downT < 450) tapAt(e.clientX, e.clientY);
    });
    // shake your phone
    const appleG = (/iP(hone|ad|od)|Mac/.test(navigator.platform || "") ? -1 : 1) / 9.81;
    let m0 = null,
      mN = 0,
      mT = 0;
    if (!still)
      addEventListener(
        "devicemotion",
        (e) => {
          const a = e.accelerationIncludingGravity;
          if (!a || a.x == null) return;
          if (Math.abs(a.x) + Math.abs(a.y) + Math.abs(a.z) > 3) {
            const th = ((screen.orientation && screen.orientation.angle) || 0) * DEG,
              c = Math.cos(th),
              s = Math.sin(th),
              g = appleG;
            GV.on = true;
            GV.tx = clamp((a.x * c - a.y * s) * g, -1.2, 1.2);
            GV.ty = clamp((a.x * s + a.y * c) * g, -1.2, 1.2);
          }
          if (m0) {
            const d = Math.abs(a.x - m0[0]) + Math.abs(a.y - m0[1]) + Math.abs(a.z - m0[2]),
              n = performance.now();
            if (d > 17) {
              if (n - mT > 900) mN = 0;
              mT = n;
              if (++mN >= 5) {
                mN = 0;
                if (stage.getBoundingClientRect().bottom > innerHeight * 0.5) {
                  touched();
                  pow.quake();
                }
              }
            }
          }
          m0 = [a.x, a.y, a.z];
        },
        { passive: true },
      );
  }

  /* ---------- gold coins at the end: they fall, spin, bounce on the floor and settle ---------- */
  const dummy = new Object3D();
  let coinsOn = false;
  function dropCoins() {
    if (still || !coins) return;
    coinsOn = true;
    coins.visible = true;
    const fyl = FY - root.position.y;
    coinS.slice(0, 60).forEach((c) => {
      c.p.set((Math.random() - 0.5) * W * 0.95, H * 0.55 + Math.random() * H * 0.45, -380 + Math.random() * 520);
      c.v.set((Math.random() - 0.5) * 70, -Math.random() * 180, (Math.random() - 0.5) * 50);
      c.r.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);
      c.w.set((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 9);
      c.age = -Math.random() * 1.1;
      c.life = 4.2 + Math.random() * 1.2;
      c.fy = fyl;
    });
  }
  /* coins thrown out of a point */
  function coinBurst(at, n, speed = 480, up = 260) {
    if (still || !coins) return;
    coinsOn = true;
    coins.visible = true;
    if (lite) n = Math.ceil(n * 0.4);
    let m = 0;
    for (const c of coinS) {
      if (m >= n) break;
      if (c.age < c.life) continue;
      m++;
      const u = Math.random() * 2 - 1,
        a = Math.random() * 6.283,
        q = Math.sqrt(1 - u * u),
        v = speed * k * (0.35 + 0.75 * Math.random());
      c.p.set(at.x + (Math.random() - 0.5) * 20 * k, at.y - root.position.y, at.z + (Math.random() - 0.5) * 20 * k);
      c.v.set(q * Math.cos(a) * v, u * v * 0.7 + up * k, q * Math.sin(a) * v * 0.7);
      c.r.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);
      c.w.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 18);
      c.age = 0;
      c.life = 3 + Math.random() * 1.4;
      c.fy = FY - root.position.y;
    }
  }
  function stepCoins(dt) {
    if (!coinsOn) return;
    const R = 9 * k;
    let running = 0;
    coinS.forEach((c, i) => {
      let s = 0;
      if (c.age < c.life) {
        running++;
        c.age += dt;
        if (c.age > 0) {
          if (pull) {
            const dx = pull.x - c.p.x,
              dy = pull.y - root.position.y - c.p.y,
              dz = pull.z - c.p.z,
              r2 = dx * dx + dy * dy + dz * dz,
              f = (pull.g / (r2 + 2500 * k * k)) * dt;
            c.v.x += (dx - dy * 0.8) * f;
            c.v.y += (dy + dx * 0.8) * f + 1300 * dt;
            c.v.z += dz * f;
            if (r2 < 700 * k * k) c.age = c.life;
          }
          c.v.y -= 1350 * dt;
          c.p.addScaledVector(c.v, dt);
          c.r.x += c.w.x * dt;
          c.r.y += c.w.y * dt;
          c.r.z += c.w.z * dt;
          const fl = c.fy + R * 0.16;
          if (c.p.y < fl) {
            c.p.y = fl;
            if (Math.abs(c.v.y) > 60) {
              if (real) {
                real.ripple(c.p.x, c.p.z, 0.55);
                play("tinkle", 0.05);
              }
              c.v.y = -c.v.y * 0.3;
              c.w.multiplyScalar(0.55);
            } else c.v.y = 0;
            c.v.x *= 0.8;
            c.v.z *= 0.8;
            c.r.x = lerp(c.r.x, Math.round(c.r.x / Math.PI) * Math.PI, 0.2);
            c.r.z = lerp(c.r.z, Math.round(c.r.z / Math.PI) * Math.PI, 0.2);
            c.w.x *= 0.8;
            c.w.z *= 0.8;
          }
          s = R * clamp((c.life - c.age) / 0.6, 0, 1);
        }
      }
      dummy.position.copy(c.p);
      dummy.rotation.set(c.r.x, c.r.y, c.r.z);
      dummy.scale.setScalar(Math.max(s, 0.0001));
      dummy.updateMatrix();
      coins.setMatrixAt(i, dummy.matrix);
    });
    coins.instanceMatrix.needsUpdate = true;
    if (!running) {
      coinsOn = false;
      coins.visible = false;
    }
  }

  /* ---------- headline letters, labels, magnetic buttons and label lines ---------- */
  const heads = ["h-a", "h-b", "h-n", "h-h", "h-d", "h-c"].map((id) => {
    const el = $(id).querySelector("h1,h2");
    let chars = [];
    if (window.SplitText && !still) {
      try {
        chars = new SplitText(el, { type: "words,chars" }).chars;
      } catch (e) {}
    }
    return { id, chars, on: false };
  });
  const playHead = (h) =>
    h.chars.length &&
    gsap.fromTo(
      h.chars,
      { yPercent: 60, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: .48, stagger: .012, ease: "power3.out", overwrite: true },
    );
  const GL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  function scramble(el, text, dur = 0.6) {
    if (still) {
      el.textContent = text;
      return;
    }
    const st = performance.now();
    cancelAnimationFrame(el._sr);
    const step = () => {
      const q = Math.min(1, (performance.now() - st) / (dur * 1000)),
        n = Math.floor(q * text.length);
      let o = text.slice(0, n);
      for (let i = n; i < text.length; i++) o += text[i] === " " ? " " : GL[(Math.random() * GL.length) | 0];
      el.textContent = o;
      if (q < 1) el._sr = requestAnimationFrame(step);
    };
    step();
  }
  const calls = ["c1", "c2", "c3"].map((id) => {
    const b = $(id).querySelector("b");
    return { id, b, on: false };
  });
  const mags = [...document.querySelectorAll(".mag,.cta a,.endcta a")];
  mags.forEach((m) => m.classList.add("mag"));
  if (!still && !COARSE)
    addEventListener(
      "pointermove",
      (e) =>
        mags.forEach((m) => {
          const r = m.getBoundingClientRect(),
            dx = e.clientX - (r.left + r.width / 2),
            dy = e.clientY - (r.top + r.height / 2),
            on = Math.hypot(dx, dy) < 100;
          if (on || m._mag) {
            m._mag = on;
            gsap.to(m, { x: on ? dx * 0.25 : 0, y: on ? dy * 0.25 : 0, duration: 0.6, ease: "power3.out" });
          }
        }),
      { passive: true },
    );
  const svg = $("lines"),
    NS = "http://www.w3.org/2000/svg";
  const mkLine = () => {
    const g = document.createElementNS(NS, "g"),
      l = document.createElementNS(NS, "line"),
      c = document.createElementNS(NS, "circle");
    c.setAttribute("r", 3.5);
    g.append(l, c);
    svg.appendChild(g);
    return { g, l, c, o: -1 };
  };
  const LN = [mkLine(), mkLine(), mkLine(), mkLine(), mkLine()];
  function link(L, from, to, o) {
    o = Math.round(o * 200) / 200;
    if (o !== L.o) {
      L.o = o;
      L.g.style.opacity = o;
    }
    if (o < 0.01) return;
    L.l.setAttribute("x1", from[0].toFixed(1));
    L.l.setAttribute("y1", from[1].toFixed(1));
    L.l.setAttribute("x2", to[0].toFixed(1));
    L.l.setAttribute("y2", to[1].toFixed(1));
    L.c.setAttribute("cx", to[0].toFixed(1));
    L.c.setAttribute("cy", to[1].toFixed(1));
  }
  const near = (r, x, y) => [clamp(x, r.left + 8, r.right - 8), clamp(y, r.top + 6, r.bottom - 6)];
  // label positions, measured once (not every frame)
  const anch = {};
  function measure() {
    ["c1", "c2", "c3", "bk", "hi"].forEach((id) => {
      const e = $$(id);
      anch[id] = { l: e.offsetLeft, t: e.offsetTop, w: e.offsetWidth };
    });
  }
  // 3D → the view's 2D coordinates
  const _v = new Vector3();
  function toView(obj, x = 0, y = 0, z = 0) {
    _v.set(x, y, z);
    obj.localToWorld(_v);
    _v.project(camera);
    return [(_v.x + 1) * 0.5 * W, (1 - _v.y) * 0.5 * H];
  }
  function rectOf(obj, w, h) {
    let l = 1e9,
      r = -1e9,
      tp = 1e9,
      b = -1e9;
    [
      [-w / 2, -h / 2],
      [w / 2, -h / 2],
      [w / 2, h / 2],
      [-w / 2, h / 2],
    ].forEach(([x, y]) => {
      const q = toView(obj, x, y);
      l = Math.min(l, q[0]);
      r = Math.max(r, q[0]);
      tp = Math.min(tp, q[1]);
      b = Math.max(b, q[1]);
    });
    return { left: l, right: r, top: tp, bottom: b };
  }
  let tG = null,
    tB = 0;
  addEventListener(
    "deviceorientation",
    (e) => {
      if (e.gamma == null || still) return;
      if (tG == null) {
        tG = 0;
        tB = clamp(e.beta, 15, 80);
      }
      tG += (clamp(e.gamma, -35, 35) - tG) * 0.006;
      tB += (clamp(e.beta, 0, 95) - tB) * 0.006;
      ptr.tx = clamp((e.gamma - tG) / 42, -0.5, 0.5);
      ptr.ty = clamp((e.beta - tB) / 50, -0.45, 0.45);
    },
    { passive: true },
  ); // measured from how you are holding it

  /* ---------- below the story: numbers count, headings rise, text fills in, cards ease in, tilt and glow under your finger ---------- */
  const firstP = $("band") ? $("band").querySelector("p") : null;
  if (firstP && !document.querySelector(".stats"))
    firstP.insertAdjacentHTML(
      "afterend",
      `<div class="stats">${[
        [8, "", "trusted brokers"],
        [15, "", "candle patterns"],
        [3, "", "free PDF guides"],
        [0, "$", "to join"],
      ]
        .map(([n, pre, l]) => `<div class="stat"><b data-n="${n}" data-pre="${pre}">${pre}${n}</b><span>${l}</span></div>`)
        .join("")}</div>`,
    );
  if (!still && window.ScrollTrigger && $("band")) {
    document.querySelectorAll(".stat b").forEach((b) => {
      const n = +b.dataset.n,
        pre = b.dataset.pre,
        o = { v: n === 0 ? 100 : 0 };
      b.textContent = pre + o.v;
      ScrollTrigger.create({
        trigger: b,
        start: "top 90%",
        once: true,
        onEnter: () => gsap.to(o, { v: n, duration: 1.8, ease: "power2.out", onUpdate: () => (b.textContent = pre + Math.round(o.v)) }),
      });
    });
    document.querySelectorAll(".band h2").forEach((h) => {
      let words = [h];
      try {
        words = new SplitText(h, { type: "words" }).words;
      } catch (e) {}
      gsap.from(words, {
        yPercent: 60,
        opacity: 0,
        stagger: 0.06,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: h, start: "top 88%" },
      });
    });
    document.querySelectorAll(".band > p").forEach((p) => {
      let words = [];
      try {
        words = new SplitText(p, { type: "words" }).words;
      } catch (e) {}
      if (words.length)
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: p, start: "top 90%", end: "bottom 55%", scrub: true } },
        );
    });
    const items = gsap.utils.toArray(".item,.step,.stat,.bgrid a,.cta a,.sigbox,.faq details");
    gsap.set(items, { opacity: 0, y: 40 });
    ScrollTrigger.batch(items, {
      start: "top 92%",
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, stagger: 0.08, duration: 0.9, ease: "power3.out" }),
    });
    let lastTilt = null;
    addEventListener(
      "pointermove",
      (e) => {
        const el = e.target.closest ? e.target.closest(".item,.step,.stat") : null;
        if (el) {
          const r = el.getBoundingClientRect(),
            x = (e.clientX - r.left) / r.width,
            y = (e.clientY - r.top) / r.height;
          el.style.setProperty("--mx", x * 100 + "%");
          el.style.setProperty("--my", y * 100 + "%");
          gsap.to(el, { rotateY: (x - 0.5) * 6, rotateX: -(y - 0.5) * 6, duration: 0.5, ease: "power2.out", transformPerspective: 800 });
        }
        if (lastTilt && lastTilt !== el) {
          gsap.to(lastTilt, { rotateY: 0, rotateX: 0, duration: 0.7 });
          lastTilt.style.setProperty("--my", "-60%");
        }
        lastTilt = el;
      },
      { passive: true },
    );
  }
  const mqRow = (list) =>
    `<div class="tr">${list
      .concat(list)
      .map(
        ([n, s, u]) =>
          `<a href="${u}" target="_blank" rel="noopener sponsored" aria-label="${n}"><img src="${img(s)}" alt="${n}" loading="lazy"></a>`,
      )
      .join("")}</div>`;
  if ($("mq1")) $("mq1").innerHTML = mqRow(BROKERS);
  if ($("mq2")) $("mq2").innerHTML = mqRow([...BROKERS].reverse());
  const tr1 = $("mq1") && $("mq1").firstChild,
    tr2 = $("mq2") && $("mq2").firstChild;
  let mx1 = 0,
    mx2 = null,
    mqW = 0;
  addEventListener("resize", () => {
    mqW = 0;
    mx2 = null;
  });
  function marquee(dt) {
    if (!tr1 || !tr2) return;
    if (!mqW) mqW = tr1.scrollWidth / 2;
    const w = mqW;
    if (!w) return;
    const sp = 0.45 * dt * 60;
    if (mx2 === null) mx2 = -w;
    mx1 -= sp;
    if (mx1 < -w) mx1 += w;
    mx2 += sp;
    if (mx2 > 0) mx2 -= w;
    tr1.style.transform = `translate3d(${mx1.toFixed(1)}px,0,0)`;
    tr2.style.transform = `translate3d(${mx2.toFixed(1)}px,0,0)`;
  }

  /* ---------- chapter dots: tap to jump ---------- */
  chapNav.innerHTML = CH.map(([n], i) => `<button type="button" aria-label="${n}" data-i="${i}"><span>${n}</span></button>`).join("");
  chapNav.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const y = stageStart + CH[+b.dataset.i][2] * (stageHeight - innerHeight);
    if (LEN) LEN.scrollTo(y, { duration: 2 });
    else scrollTo({ top: y, behavior: still ? "auto" : "smooth" });
  });
  let navShown = null;

  /* ---------- build, warm up so nothing stutters later, and resolution that adapts to the phone ---------- */
  if (snd) {
    const b = document.createElement("button"),
      I = (on) =>
        `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.5z" fill="currentColor"/>${on ? '<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11"/>' : '<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`;
    b.type = "button";
    b.id = "snd";
    b.setAttribute("aria-label", "Turn sound on");
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = I(false);
    b.addEventListener("click", () => {
      const on = snd.toggle();
      b.innerHTML = I(on);
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", on ? "Turn sound off" : "Turn sound on");
      if (on) play("ding");
    });
    document.addEventListener("visibilitychange", () => snd.hide(document.hidden));
    const nv = document.querySelector("nav");
    nv.insertBefore(b, nv.lastElementChild);
  }
  renderer.debug.checkShaderErrors = FULL;
  if (!real) buildAll();
  let ready = null;
  function warmUp() {
    // the graphics chip prepares its programs in the background, the page never freezes for it
    const hidden = [];
    scene.traverse((o) => {
      if (!o.visible) {
        hidden.push(o);
        o.visible = true;
      }
    });
    try {
      ready = Promise.all([renderer.compileAsync(scene, camera), renderer.compileAsync(bgScene, bgCam)]);
    } catch (e) {
      ready = null;
    }
    hidden.forEach((o) => (o.visible = false));
    [
      MAT.backGlass.map,
      TXA,
      TXB,
      TXP,
      TXM,
      TXI,
      TXC,
      TXL,
      TXK,
      ...noteTexs,
      glowTex,
      shadowTex,
      TX.roundA,
      TX.snowMask,
      TX.cardFrame,
      TX.phoneFrame,
      TX.holoFrame,
      TX.bar,
    ].forEach((t) => {
      try {
        renderer.initTexture(t);
      } catch (e) {}
    });
  }
  if (!real) warmUp();
  let bW = W,
    bH = H,
    rsT = 0;
  addEventListener("resize", () => {
    const width = view.clientWidth || innerWidth, height = view.clientHeight || innerHeight;
    if (width === W && height === H) return;
    W = width;
    H = height;
    setDPR(displayScale());
    renderer.setSize(W, H, false);
    composer.setSize(W, H);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    bgU.uV.value.set(W * dprCur, H * dprCur);
    if (sky) sky.resize(W * dprCur, H * dprCur);
    if (real) real.resize(W * dprCur, H * dprCur);
    clearTimeout(rsT);
    rsT = setTimeout(() => {
      if (Math.abs(W - bW) > 2 || Math.abs(H - bH) / bH > 0.15) {
        if (fluid && !lite) fluid.size(W / H, fluidScale);
        bW = W;
        bH = H;
        buildAll();
        warmUp();
      } else measure();
      stillKey = "";
    }, 250);
  });
  function setDPR(v) {
    if (Math.abs(v - dprCur) < .01) return;
    dprCur = v;
    renderer.setPixelRatio(v);
    composer.setPixelRatio(v);
    bgU.uV.value.set(W * v, H * v);
    spMat.uniforms.uD.value = v;
    spMat.uniforms.uRes.value.set(W * v, H * v);
    if (trail) trail.material.uniforms.uD.value = v;
    if (dust) dust.material.uniforms.uS.value = 1.6 * v;
    if (bokeh) bokeh.material.uniforms.uS.value = 70 * v;
    if (hDots) hDots.material.uniforms.uS.value = 2.6 * k * v;
  }
  // Schedule secondary effects around the main picture. Keep the materials,
  // lighting and interactions through short bursts of load.
  let stepI = 0;
  function setLoad(step) {
    stepI = step;
    real.st.every = (COARSE ? [3, 4, 5, 6] : [2, 3, 4, 5])[step];
  }
  const fluidScale = FULL ? 1 : LEVEL < 2 ? .72 : COARSE ? .88 : 1;
  function startQuality() {
    if (!real || FULL) return;
    if (LIGHT) {
      fluid.on = water.on = real.st.on = false;
      stepI = 6;
      return;
    }
    if (COARSE || LEVEL < 3) {
      real.st.q = Math.min(.4, .57 / dprCur);
      real.resize(W * dprCur, H * dprCur);
      fluid.size(W / H, fluidScale);
    }
    setLoad(3 - LEVEL);
  }

  // Pace by elapsed time. On a variable-refresh phone a late callback
  // already consumed the interval; never discard it just because it was odd.
  let perfN = 0, late = 0, slowRuns = 0, goodRuns = 0, relaxed = false;
  function keepPace(now) {
    // A moving finger takes priority over idle frame pacing.
    const active = dragging || pinching || Math.abs(Pv) > .015;
    const period = relaxed && !active ? 1 / 30 : COARSE ? 1 / 60 : 0;
    return prevT && now - prevT < period - .0015;
  }
  function adapt(dt) {
    if (FULL || !real) return;
    if (dt > (relaxed ? .039 : .023)) late++;
    if (++perfN < 40) return;
    if (late >= 12) {
      goodRuns = 0;
      if (++slowRuns >= 2) {
        if (!lite && stepI < 3) setLoad(stepI + 1);
        else relaxed = true;
        slowRuns = 0;
      }
    } else {
      slowRuns = 0;
      if (late < 4 && ++goodRuns >= 4) {
        if (relaxed) relaxed = false;
        else if (!lite && stepI > 3 - LEVEL) setLoad(stepI - 1);
        goodRuns = 0;
      }
    }
    perfN = late = 0;
  }

  if (real) {
    const letters = () => {
      const o = [];
      heads.forEach((h) => {
        if ((shownV[h.id] ?? (h.id === "h-a" ? 1 : 0)) < 0.3) return;
        const el = $(h.id);
        h.chars.forEach((c) => {
          if (c.isConnected) o.push(c);
        });
        el.querySelectorAll("p,.endcta a,.follow a").forEach((q) => o.push(q));
      });
      ["c1", "c2", "c3", "bk", "hi"].forEach((id) => {
        if ((shownV[id] ?? 0) > 0.3) o.push($(id));
      });
      return o.slice(0, 70);
    };
    const bub = $("bearc");
    pow = createPowers({
      scene,
      camera,
      root,
      spawn,
      burst,
      PAL,
      real,
      fluid,
      water,
      bolts: strikes,
      play,
      buzz,
      kick,
      shockAt,
      waveAt,
      flashAt,
      sweepNow,
      slowmo,
      bear,
      floorU,
      fu: finish.uniforms,
      bgU,
      coinBurst,
      expo,
      gsap,
      view,
      still,
      letters,
      say: (t) => bear.poke(t),
      poke: (t) => bear.poke(t),
      rays: (v) => {
        raysKick = Math.max(raysKick, v);
      },
      demoHold,
      touched,
      phoneLocal: (p, o) => {
        o.copy(p);
        phoneRoot.updateMatrixWorld();
        phoneRoot.worldToLocal(o);
      },
      bearUV: () => {
        const r = bub.getBoundingClientRect();
        return { x: (r.left + r.width / 2) / W, y: 1 - (r.top + r.height * 0.35 - vrTop) / H };
      },
      throwHit: (p) => {
        kick(1, (Math.random() - 0.5) * 420);
        kick(0, -190);
        kick(4, -1.2);
        pow.onPhone(p, 0, 0, 0.7);
      },
      get k() {
        return k;
      },
      get W() {
        return W;
      },
      get H() {
        return H;
      },
      get PW() {
        return PW;
      },
      get PH() {
        return PH;
      },
      get D() {
        return D;
      },
      get FY() {
        return FY;
      },
      get py() {
        return pyNow;
      },
      get lite() {
        return lite;
      },
      get dpr() {
        return dprCur;
      },
      get vrTop() {
        return vrTop;
      },
      get slant() {
        return clamp(GV.x / Math.max(0.45, GV.y), -0.9, 0.9);
      },
      get phoneRoot() {
        return phoneRoot;
      },
      get idle() {
        return idle;
      },
      get bodyOn() {
        return !lite && pow.S.ult < 0.5;
      },
      set pull(v) {
        pull = v;
      },
      spin: () => {
        if (!dragging && !dragT) {
          dragT = 360;
          yawV = 420;
        }
      },
    });
    if (FULL) window.__pow = pow;
    if (!still) pow.ui();
    buildAll();
    warmUp();
    real.st.before = (m) => {
      if (GD.uGk.value > 0.001) {
        if (m) GD.uPI.value.multiplyMatrices(inv0, RM);
        else GD.uPI.value.copy(inv0);
      }
    };
    if (window.BD && BD.f.happy3) {
      const im = new Image();
      const bf = BD.f.happy6 || BD.f.happy3;
      im.onload = () => sky.readBear(im, bf);
      im.src = BEAR + BD.atlas[bf[0]];
    }
  }

  /* ---------- the story, driven by (smoothed) scroll ---------- */
  let t0 = -1;
  let front = -1,
    burstDone = false,
    prevT = 0,
    lastChap = -1,
    chartTick = 0,
    Ps = 0,
    Pv = 0,
    trailAcc = 0,
    lineAcc = 0,
    islT = 0,
    endFor = 0,
    bearP = 0,
    novaP = 0,
    frostV = still ? 0 : 1,
    sideV = 0,
    started = false,
    introStage = 0,
    chapBlast = false,
    cardBlast = -1,
    lastSpin = 0;
  let go = !real,
    wait0 = performance.now();
  document.addEventListener("visibilitychange", () => {
    prevT = late = slowRuns = goodRuns = 0;
    perfN = 0;
  });
  // A static scene only needs to redraw on navigation, resize or asset load.
  let stillKey = "", assets = 0;
  if (still) {
    document.fonts?.ready.then(() => assets++);
    for (const im of logoImgs) im.addEventListener("load", () => assets++);
    window.addEventListener("load", () => assets++);
  }
  let stageStart, stageHeight;
  function measureStage() {
    const rect = stage.getBoundingClientRect();
    stageStart = rect.top + scrollY;
    stageHeight = rect.height;
  }
  measureStage();
  if (window.ResizeObserver) new ResizeObserver(measureStage).observe(stage);
  addEventListener("resize", measureStage);
  let storyVisible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      storyVisible = entries[entries.length - 1].isIntersecting;
      prevT = late = slowRuns = goodRuns = 0;
      perfN = 0;
      stillKey = "";
    }, { rootMargin: "48px" }).observe(stage);
  }
  P.loop((t) => {
    if (!storyVisible && go) return;
    if (!go) {
      if (ready && !ready.ok) {
        const r = ready;
        r.ok = 1;
        r.then(
          () => (r.ok = 2),
          () => (r.ok = 2),
        );
      }
      if (ready && ready.ok < 2 && performance.now() - wait0 < 7000) return;
      go = true;
      startQuality();
      const de = document.documentElement;
      de.classList.remove("nogl");
      de.classList.add("on3d");
      return;
    } // everything is ready: start
    if (document.hidden || (!still && keepPace(t))) return;
    const dt = still ? 0 : Math.min(0.05, t - (prevT || t));
    prevT = t;
    if (t0 < 0) t0 = t;
    const stageTop = stageStart - scrollY;
    const stageBottom = stageTop + stageHeight;
    const vh = H, inView = stageBottom > 0;
    vrTop = Math.min(0, stageBottom - H);
    if (still) {
      const key = [W, H, stageTop, assets].join(":");
      if (key === stillKey) return;
      stillKey = key;
      t = 1;
    }
    drawSparks();
    bear.frame(dt);
    const navOn = stageBottom > innerHeight * 0.5;
    if (navOn !== navShown) {
      navShown = navOn;
      chapNav.style.opacity = navOn ? 1 : 0;
      chapNav.style.pointerEvents = navOn ? "auto" : "none";
      chapNav.inert = !navOn;
    }
    if (stageBottom < innerHeight) marquee(dt);
    if (!inView) {
      bear.set("idle", "");
      return;
    }
    if (started && !still && dt > 0 && t - t0 > 2.5) adapt(dt);
    started = true;

    const Praw = clamp(-stageTop / Math.max(1, stageHeight - innerHeight), 0, 1);
    if (still) Ps = Praw;
    else {
      const w0 = COARSE ? 25 : 14,
        ex = Math.exp(-w0 * dt),
        dx = Ps - Praw,
        tmp = (Pv + w0 * dx) * dt;
      Pv = (Pv - w0 * tmp) * ex;
      Ps = Praw + (dx + tmp) * ex;
      if (Math.abs(Praw - Ps) < 1e-6 && Math.abs(Pv) < 1e-5) {
        Ps = Praw;
        Pv = 0;
      }
    }
    const P0 = Ps,
      p = oldOf(P0),
      hp = seg(P0, H0, H1);
    const hw = ease(seg(hp, 0, 0.14)) * (1 - ease(seg(hp, 0.86, 1)));
    if (grow < 1) {
      grow = lite ? 1 : clamp((performance.now() - gt0) / 380, 0, 1);
      if (chartTick++ % 3 === 0 || grow >= 1) drawChart(grow);
    }
    if (priceDirty && (++priceTick % 2 === 0 || grow >= 1)) drawPrice();
    if (isl.dirty || (isl.e > 0.55 && t - islT > (lite ? 0.2 : 0.05))) {
      islT = t;
      drawIsland(t);
    }
    askTick(t);
    barFill.scale.x = Math.max(0.001, barState.f);

    // entrance: the scene fades up from black, the phone rises softly, the screen switches on
    const age = t - t0,
      rev = still ? 1 : ease(clamp(age / 1.5, 0, 1));
    renderer.toneMappingExposure = (still ? 0.95 : 0.12 + 0.83 * ease(clamp(age / 0.5, 0, 1))) * expo.v;
    const beat = snd ? snd.beat() : 0;
    const reveal = still ? 1 : backS(seg(age, 0.62, 1.3), 1.5);
    const on = still ? 1 : seg(age, 0.75, 1.15);
    MAT.glow.opacity = still ? 0 : Math.sin(Math.PI * seg(age, 0.75, 1.5)) * 0.35;

    // chapters: spin (pausing on the back) · notifications · exploded view · hologram · brokers · end
    const s1 = ease5(seg(p, 0.035, 0.081)),
      s2 = ease5(seg(p, 0.108, 0.149));
    // whole turns between the parts: into the layers, into the brokers, into the ending
    const turns = 180 * s1 + 180 * s2 + 360 * (ease5(seg(p, 0.275, 0.35)) + ease5(seg(p, 0.618, 0.69)) + ease5(seg(p, 0.862, 0.935))),
      spinDeg = turns;
    const nf = ease(seg(p, 0.155, 0.19)) * (1 - ease(seg(p, 0.27, 0.3)));
    const iso = ease(seg(p, 0.3, 0.36)) * (1 - ease(seg(p, 0.55, 0.61)));
    const bro = ease(seg(p, 0.62, 0.67)) * (1 - ease(seg(p, 0.86, 0.9)));
    const end = ease(seg(p, 0.9, 0.95));
    const isoOpen = ease5(seg(p, 0.325, 0.4)) * (1 - ease5(seg(p, 0.535, 0.59))),
      tilt = clamp(pinchV, 0, 1) * (1 - iso) * (1 - bro) * (1 - hw);
    let up3 = 0;
    hwNow = hw;
    broNow = bro;
    const float = still ? 0 : (Math.sin(t * 0.8) * 4.5 + Math.sin(t * 1.27 + 1) * 2) * k,
      sway = still ? 0 : (Math.sin(t * 0.53) * 4 + Math.sin(t * 0.91 + 2) * 1.5) * k;
    let ry = -18 + (still ? 0 : Math.sin(t * 0.45) * 6) + (still ? 0 : (1 - ease(seg(age, 0.62, 1.6))) * 120);
    ry = lerp(ry, 0, Math.max(iso, bro, end, nf));
    ry += ptr.x * 20 * (1 - bro) + turns;
    let rx = lerp(6, 54, iso) - ptr.y * 8;
    rx = lerp(rx, 4, Math.max(bro, nf));
    let rz = lerp(0, -30, iso);
    rx = lerp(rx, 50, tilt);
    rz = lerp(rz, -26, tilt);
    if (tilt) ry = lerp(ry, turns, tilt);
    const sm = clamp((800 - H) / 120, 0, 1),
      w0s = sm * (1 - Math.max(iso, bro, nf, end, hw)),
      w1s = ease(seg(p, 0.035, 0.09)); // short screens (a phone with its address bar showing): everything keeps clear of the words
    // Leave a real gap for the WhatsApp action on short screens, then
    // return to full scale as the first scroll moves it out of the way.
    const opening = 1 - ease(seg(P0, .005, .035));
    const fitIntro = clamp((H - Math.max(124, H * .18) - Math.max(222, H * .3)) / (PH * 1.06), .59, 1);
    let sc =
      lerp(1, fitIntro, opening) *
      lerp(1, 0.77, iso) *
      lerp(1, 0.8, tilt) *
      lerp(1, 0.6, bro) *
      lerp(1, lerp(0.66, 0.51, sm), nf) *
      lerp(1, lerp(0.67, 0.46, sm), end) *
      (1 - 0.07 * w0s) *
      (1 + .082 * win(p, .042, .147, .04)) *
      Math.max(0.001, reveal) *
      bump.s;
    let py =
      float +
      iso * (66 * k) +
      tilt * 60 * k -
      bro * vh * 0.05 +
      nf * vh * lerp(0.035, 0.047, sm) +
      w0s * lerp(17, -10, w1s) * (1 - opening) -
      opening * H * .013 -
      win(p, .035, .15, .043) * H * .073 -
      end * vh * lerp(.196, .222, sm) +
      (1 - rev) * 20;
    if (hw > 0) {
      const turn = ease(seg(hp, 0.25, 0.82));
      rx = lerp(rx, 56 - ptr.y * 6, hw);
      ry = lerp(ry, ptr.x * 10 + turns, hw);
      rz = lerp(rz, turn * 35, hw);
      sc = lerp(sc, 1.06, hw);
      py = lerp(py, vh * 0.14 + float * 0.5, hw);
    }
    if (!dragging) {
      yawV += (-24 * (dragYaw - dragT) - (dragT ? 1.45 : 2) * Math.sqrt(24) * yawV) * dt;
      dragYaw += yawV * dt;
      if (dragT && Math.abs(dragYaw - dragT) < 0.6 && Math.abs(yawV) < 6) {
        dragYaw -= dragT;
        dragT = 0;
      }
    }
    if (real) {
      // hold: the power you picked grows under your finger
      feel(dt);
      followFinger(dt);
      if (holdT > 0 && !holdMode && performance.now() - holdT > 230) {
        holdMode = true;
        chargeSnd = false;
      }
      charge = holdMode ? Math.min(1, charge + dt / 1.55) : 0;
      if (holdMode) finger.t = t;
      if (holdMode && !chargeSnd && charge > 0.08) {
        chargeSnd = true;
        play("charge", 0.5);
        buzz(10);
      }
      if (holdMode && charge > 0.3 && Math.random() < dt * 9) buzz(4 + Math.round(6 * charge));
      pow.holding(dt, t, charge, finger.x / W, 1 - finger.y / H);
    }

    if (real && !still) {
      // a spring for every movement: it swings a touch too far, leans into its turns and settles, like something with weight
      const ul = pow.S.ult,
        px = sway * (1 - bro); // during the supernova the phone spins up and shrinks into the ball of energy
      if (ul > 0) {
        sc *= Math.pow(1 - ul, 1.6);
        ry += ul * 1080;
      }
      const T = [rx, ry, rz, py, sc, px],
        K = [
          [11, 0.5],
          [10, 0.58],
          [10, 0.55],
          [10, 0.62],
          [15, 0.5],
          [9, 0.55],
        ];
      if (!pose.x || Math.abs(pose.x[1] - ry) > 900) {
        pose.x = T.slice();
        pose.v = [0, 0, 0, 0, 0, 0];
      }
      for (let q = 0; q < 2; q++)
        for (let i = 0; i < 6; i++) {
          const h = dt / 2;
          pose.v[i] += ((T[i] - pose.x[i]) * K[i][0] * K[i][0] - 2 * K[i][1] * K[i][0] * pose.v[i]) * h;
          pose.x[i] += pose.v[i] * h;
        }
      [rx, ry, rz, py, sc, posX] = pose.x;
      sc = Math.max(0.001, sc);
      rz -= clamp((pose.v[1] + yawV) * 0.011, -9, 9);
      if (charge > 0.05) {
        rx += (Math.random() - 0.5) * charge * 1.3;
        rz += (Math.random() - 0.5) * charge * 1.1;
        sc *= 1 - charge * 0.05;
      }
    }
    pyNow = py;
    phoneRoot.position.set(real && !still ? posX : sway * (1 - bro), -py, 0);
    phoneRoot.rotation.set(-rx * DEG, (ry + dragYaw) * DEG, -rz * DEG - sway * 0.004);
    phoneRoot.scale.setScalar(sc);
    MAT.scan.uniforms.uY.value = 1.3 - ((t * 0.22) % 1.3);
    MAT.scan.uniforms.uO.value = on;

    // slow studio lights, glow, floor, ring
    const la = t * 0.18,
      pulseT = still ? 0 : Math.sin(t * 1.2) * 0.5 + 0.5;
    rimA.position.set(Math.cos(la) * 420, 160 + Math.sin(la * 0.7) * 100, 260 + Math.sin(la) * 180);
    if (pow) {
      const f = pow.S.flash;
      rimA.intensity = 0.75 + f * 3.2;
      rimB.intensity = 0.75 + f * 2.4 + pow.S.hot * 1.2;
      GD.uHt.value = pow.S.hot;
    }
    rimB.position.set(-Math.cos(la * 0.8) * 420, -60 + Math.cos(la * 0.5) * 100, 240 - Math.sin(la * 0.8) * 180);
    const openFlag = p > 0.35 && p < 0.57 ? 1 : 0;
    halo.material.opacity = (0.5 + 0.15 * pulseT + Math.max(openFlag, bro, hw) * 0.2) * rev;
    halo.position.y = -py;
    halo.scale.setScalar(sc);
    const lift = root.position.y - py - (PH / 2) * sc - FY;
    contact.material.opacity = 0.65 * clamp(1 - lift / 260, 0.15, 1) * rev;
    contact.scale.set(sc * (1 + lift / 400), 1, 1);
    floorGlow.material.opacity = (0.8 - iso * 0.3 - hw * 0.25) * on;
    beam.material.uniforms.uO.value = rev * (1 - hw * 0.5);
    ring.material.opacity = bro * (0.55 + 0.25 * pulseT);
    ring.position.y = -(RR * 0.42 + CHt * 0.7);
    ring.scale.setScalar(lerp(0.4, 1, bro));
    ringGlow.material.opacity = bro * 0.6;
    ringGlow.position.y = ring.position.y - 0.5;
    ringGlow.scale.setScalar(lerp(0.4, 1, bro));

    // chapter change: the bear hops, the dots update
    let chap = 0;
    for (let i = 0; i < CH.length; i++) if (P0 + 0.001 >= CH[i][1]) chap = i;
    if (chap !== lastChap) {
      if (lastChap >= 0 && !still) {
        bear.hop();
        chapBlast = true;
      }
      [...chapNav.children].forEach((b, i) => {
        b.classList.toggle("on", i === chap);
        if (i === chap) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
      });
      // Reuse the animation clock. No layout reads or per-frame text writes.
      const step = $$("lesson-step");
      step.hidden = chap === 0;
      stage.dataset.next = "Scroll · " + nextCue[chap];
      $$("step-number").textContent = String(chap + 1).padStart(2, "0");
      $$("step-topic").textContent = CH[chap][0];
      $$("step-fill").style.transform = `scaleX(${(chap + 1) / CH.length})`;
      if (chap !== 2 && alertCopy.textContent !== alertIntro) alertCopy.textContent = alertIntro;
      lastChap = chap;
    }

    // candles circle the phone at the start and the end
    const ov = clamp(1 - ease(seg(p, 0.02, 0.07)) + ease(seg(p, 0.92, 0.97)), 0, 1) * rev;
    orbit.forEach((o) => {
      o.grp.visible = ov > 0.01;
      if (!o.grp.visible) return;
      const a = (o.i / orbit.length) * Math.PI * 2 + (still ? 0 : t * 0.32 * o.sp) + P0 * 6,
        R = PW * 0.98 * lerp(0.45, 1, ov);
      const x = Math.sin(a) * R,
        z = Math.cos(a) * R * 0.8,
        y = o.yo + Math.cos(a) * R * 0.22 + Math.sin(t * 1.2 + o.i) * 7 * k;
      let es = 0;
      if (o.dead > 0) {
        o.dead -= dt;
        o.sv = o.svv = 0;
      } else {
        o.svv += ((1 - o.sv) * 160 - 11 * o.svv) * dt;
        o.sv += o.svv * dt;
      }
      // Keep the price and chart unobstructed as the candles orbit the bezel.
      const around = ease(seg(Math.abs(x), PW * .42, PW * .7));
      o.grp.position.set(x, -y, lerp(-PW * .79, z, around));
      if (pow && pow.S.core > 0.02 && pull) {
        es = ease(clamp(pow.S.core * 1.9 - 0.15 - o.i * 0.1, 0, 1));
        _w.set(pull.x, pull.y - root.position.y, pull.z);
        o.grp.position.lerp(_w, es);
      }
      o.grp.rotation.set(0, (still ? 20 : t * 50 + o.i * 40) * DEG + es * 9, -Math.sin(t + o.i) * 12 * DEG);
      o.grp.scale.setScalar(Math.max(0.001, ov * Math.max(0, o.sv) * (1 - es)));
    });

    // notifications pop out of the phone one by one, stack up, then float away
    notes.forEach((n) => {
      const a = still ? (nf > 0.5 ? 1 : 0) : backS(seg(p, 0.18 + n.i * 0.02, 0.215 + n.i * 0.02)),
        out = ease(seg(p, 0.265 + n.i * 0.006, 0.295 + n.i * 0.006));
      const o = clamp(a * 2, 0, 1) * (1 - out);
      n.a = a;
      n.m.visible = o > 0.001;
      if (!n.m.visible) return;
      n.m.material.opacity = o;
      const ty = lerp(-PH * 0.3, -vh * 0.3 + n.i * 66 * k, a) - out * vh * 0.25,
        tz2 = lerp(-40, 40 + (2 - n.i) * 14, a) + out * 80;
      n.m.position.set((n.i - 1) * out * 100, -ty, tz2 + n.z * k);
      n.m.rotation.x = -((1 - a) * -40 + out * 12) * DEG + n.flip;
      n.m.scale.setScalar(lerp(0.35, 1, a));
    });

    // exploded layers: open one after another, shadows on the screen, then close with a soft pulse
    let open = 0;
    if (parts) {
      pinchS += ((pinchT - pinchV) * 90 - 13 * pinchS) * dt;
      pinchV = Math.max(0, pinchV + pinchS * dt);
      if (pinchT === 0 && pinchV < 0.002 && Math.abs(pinchS) < 0.02) pinchV = pinchS = 0;
      if (hw > 0.05 || bro > 0.2 || (pinchT && !pinching && Math.abs(P0 - openAt) > 0.035)) pinchT = 0;
      openNow = still ? isoOpen : Math.max(isoOpen, pinchV * (1 - hw));
      up3 = parts.update(openNow, t, dt);
    }
    const scrB = ease(seg(p, 0.62, 0.65)) * (1 - ease(seg(p, 0.88, 0.91)));
    phoneRoot.updateMatrixWorld();
    const face = Math.abs(phoneRoot.matrixWorld.elements[10]) / Math.max(0.001, sc);
    const layerOp = on * (1 - scrB) * (1 - hw) * clamp((face - 0.12) / 0.25, 0, 1);
    layers.forEach((L) => {
      const e = p < 0.48 ? backS(seg(p, 0.35 + (L.i + 1) * 0.014, 0.41 + (L.i + 1) * 0.014)) : 1 - ease(seg(p, 0.53, 0.57));
      if (L.i === 2) open = e;
      L.grp.position.z = zS + (0.8 + L.i * 0.25) * k + up3 + Math.max(0, Math.max(e, pinchV * (1 - hw))) * (L.i + 1) * 36 * k;
      if (L.shadow) L.shadow.position.z = zS + 0.42 * k + up3;
      L.mesh.material.opacity = layerOp * 1;
      if (L.shadow) {
        L.shadow.material.opacity = clamp(e, 0, 1) * 0.5 * layerOp;
        L.shadow.scale.setScalar(1 + Math.max(0, e) * 0.3);
      }
    });
    MAT.bar.opacity = layerOp;
    const pz = seg(p, 0.57, 0.61);
    pulseM.material.opacity = pz > 0 && pz < 1 ? (1 - pz) * 0.5 : 0;
    pulseM.scale.setScalar((1 + pz * 0.35) * sc);
    pulseM.position.y = -py;

    // screen pages
    MAT.scrA.color.setScalar(on);
    MAT.price.opacity = on * (1 - scrB);
    MAT.island.opacity = on;
    MAT.scrB.opacity = scrB * on;
    const outAll = seg(p, 0.66, 0.73),
      inAll = ease(seg(p, 0.85, 0.89));
    MAT.mini.opacity = scrB * clamp(1 - ease(seg(p, 0.66, 0.7)) + inAll, 0, 1);

    // hologram: real gold candles rise out of the screen, a scanner passes through, data floats up
    if (hGlow) {
      hGlow.material.opacity = hw * 0.7;
      hScan.material.opacity = hw * 0.3;
      hScan.visible = hw > 0.01;
      hScan.position.z = zS + 8 * k + ((t * 0.3) % 1) * HMAX;
      hDots.visible = hw > 0.01 && !lite;
      hDots.material.uniforms.uOp.value = hw;
      hDots.material.uniforms.uT.value = t;
      holo.forEach((h) => {
        const g = still ? (hw > 0.5 ? 1 : 0) : backS(seg(hp, 0.12 + h.i * 0.018, 0.24 + h.i * 0.018), 1.1) * (1 - ease(seg(hp, 0.84, 0.95)));
        h.g = g;
        h.grp.visible = g > 0.003;
        if (h.grp.visible) {
          h.grp.scale.set(1 + h.hop * 0.5, 1 + h.hop * 0.5, Math.max(0.001, g * (1 + h.hop * 0.16)));
        }
      });
    }
    const hiV = win(hp, 0.42, 0.84, 0.04);
    setOp("hi", hiV);

    // brokers: cards fly out into a ring, and each one is pointed out in turn
    if (bro > 0.2) {
      if (!dragging) {
        ringY += -ringV * dt;
        ringV *= Math.exp(-dt * 1.9);
        if (Math.abs(ringV) < 40) {
          ringV *= Math.exp(-dt * 8);
          ringY += (Math.round(ringY / 45) * 45 - ringY) * (1 - Math.exp(-dt * 7));
        }
      }
    } else if (ringY) ringY = ringV = 0;
    const rot = ease(seg(p, 0.73, 0.85)) * 315 + ringY,
      live = p > 0.655 && p < 0.895;
    let best = -1,
      bestZ = -1e9;
    cards.forEach((c) => {
      c.grp.visible = live;
      if (!live) return;
      const a = ((c.i * 45 - rot) * Math.PI) / 180,
        e = (still ? 1 : backS(seg(outAll, c.i * 0.06, c.i * 0.06 + 0.5))) * (1 - inAll);
      const x = Math.sin(a) * RR,
        z = Math.cos(a) * RR,
        y = Math.cos(a) * RR * 0.42 + 10 * k + (still ? 0 : Math.sin(t * 1.2 + c.i) * 2.5 * k);
      const f = Math.max(0, Math.cos(a)) ** 4;
      c.grp.position.set(x * e, -(y * e - (1 - e) * vh * 0.02) + f * 6 * k, z * e);
      c.grp.rotation.set(-(1 - e) * 50 * DEG, -Math.sin(a) * 22 * e * DEG, 0);
      c.grp.scale.setScalar(lerp(0.25, 1 + f * 0.16, e));
      c.card.material.opacity = lerp(0.2, 0.6 + 0.4 * f, clamp(e, 0, 1));
      c.card.material.color.setScalar(0.8);
      c.pulse = (c.pulse || 0) * Math.exp(-dt * 3);
      c.glow.material.opacity = f * clamp(e, 0, 1) * 0.4 + c.pulse * 0.35;
      if (z * e > bestZ) {
        bestZ = z * e;
        best = c.i;
      }
    });
    const bkV = win(p, 0.72, 0.86, 0.02);
    setOp("bk", bkV);
    if (bkV > 0 && best !== front) {
      if (front >= 0) cardBlast = best;
      front = best;
      scramble($("bkn"), cards[best].n, 0.5);
      if (!still) gsap.fromTo("#bkn", { y: 8, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", overwrite: true });
    }

    // the end: gold coins fall
    if (p > 0.935 && !burstDone) {
      burstDone = true;
      dropCoins();
      bear.poke();
      bear.hop();
      if (real) {
        slowmo(0.1, 0.3, 0.6, 0.16);
        real.shatter(_c.set(0, root.position.y - py, 0), 80, { w: PW * 0.8, h: PH * 0.8, speed: 640, size: [5, 18], up: 200, lite });
        gsap.delayedCall(0.08, () => bolts(5, 2));
        play("crack");
        play("boom");
        buzz([18, 40, 30]);
      }
      shockAt(0.5, 3.6);
      waveAt();
      flashAt(2.4);
      fireworks();
    } else if (p < 0.9) burstDone = false;
    stepCoins(dt);

    // the camera: steady; it rises a little for the hologram and pulls back at the end
    camera.position.set(0, hw * 90 + bro * 30, camZ() * lerp(1, 1.05, end) * lerp(1, 0.97, hw));
    camera.lookAt(0, -hw * 20 + bro * 8, 0);
    camera.updateMatrixWorld();
    scene.updateMatrixWorld();
    // Transparent meshes still shade every covered pixel even at opacity zero.
    for (const m of [scr.B, scr.mini, scr.price, scr.island, scr.glow, pulseM, ring, ringGlow, hGlow])
      if (m) m.visible = m.material.opacity > .001;
    for (const layer of layers) {
      layer.grp.visible = layerOp > .001;
      if (layer.shadow) layer.shadow.visible = layer.shadow.material.opacity > .001;
    }
    if (mirror && real) mirror.visible = !lite && !real.st.on && !still;
    if (mirror && mirror.visible) {
      mirror.matrix.multiplyMatrices(RM, shell.matrixWorld);
      mirror.updateMatrixWorld(true);
    }

    // ---- blasts and sparks ----
    spMat.uniforms.uRes.value.set(W * dprCur, H * dprCur);
    _c.set(0, root.position.y - py, 0);

    if (!still) {
      if (introStage === 0) {
        introStage = 1;
        implode(_w.set(0, root.position.y, 0));
      }
      if (introStage === 1 && age > 0.62) {
        introStage = 2;
        bang(_w.set(0, root.position.y, 0));
      }
    }
    if (chapBlast) {
      chapBlast = false;
      blast(_c.set(0, root.position.y - py, 0));
    }
    notes.forEach((n) => {
      if ((n.a || 0) > 0.55 && !n.popped && n.m.visible) {
        n.popped = true;
        n.m.getWorldPosition(_w);
        burst(_w, 26, { speed: 220, life: [0.4, 0.9], size: [2, 4.5], pal: ["cyan", "violet", "white"], grav: 40 });
        play("ding", 0.1);
      } else if ((n.a || 0) < 0.1) n.popped = false;
    });
    const spinSpeed = Math.abs(spinDeg - lastSpin) / Math.max(dt, 0.001);
    lastSpin = spinDeg;
    if (!still && !lite && rev > 0.9) {
      if (spinSpeed > 70) edgeSparks(Math.min(5, Math.floor((spinSpeed / 110) * dt * 60 + Math.random())), ["cyan", "violet", "gold"]);
      if (Math.abs(yawV) > 140) edgeSparks(Math.min(4, Math.floor((Math.abs(yawV) / 160) * dt * 60 + Math.random())), ["cyan", "white"]);
    }
    if (!still && rev > 0.5) {
      emberAcc += dt * (lite ? 6 : 16);
      while (emberAcc >= 1) {
        emberAcc -= 1;
        const ex = (Math.random() - 0.5) * PW * 2.4,
          ez = (Math.random() - 0.5) * PW * 1.4 - 20 * k;
        spawn(
          ex,
          FY + 2,
          ez,
          (Math.random() - 0.5) * 18,
          38 + Math.random() * 62,
          (Math.random() - 0.5) * 18,
          1.8 + Math.random() * 1.4,
          (1.3 + Math.random() * 1.9) * k,
          PAL[["cyan", "violet", "gold", "cyan"][(Math.random() * 4) | 0]],
          0.25,
          -14,
          1.3,
        );
      }
    }
    // energy beams holding the layers, with light running up them
    const bo = clamp(open, 0, 1) * layerOp;
    beamL.visible = bo > .001;
    beamL.material.opacity = bo * 0.85;
    if (bo > 0.01) {
      const arr = beamL.geometry.attributes.position.array;
      let q = 0;
      layers.forEach((L) => {
        [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ].forEach(([sx, sy3]) => {
          const x = (sx * L.w) / 2,
            y = L.grp.position.y + (sy3 * L.h) / 2;
          arr[q++] = x;
          arr[q++] = y;
          arr[q++] = zS + 0.5 * k + up3;
          arr[q++] = x;
          arr[q++] = y;
          arr[q++] = L.grp.position.z;
        });
      });
      beamL.geometry.attributes.position.needsUpdate = true;
      if (!lite && bo > 0.4) {
        _n.set(0, 0, 1).transformDirection(phoneRoot.matrixWorld);
        lineAcc = Math.min(6, lineAcc + dt * 110);
        while (lineAcc >= 1) {
          lineAcc -= 1;
          const L = layers[1 + ((Math.random() * 2) | 0)],
            sx = Math.random() < 0.5 ? -1 : 1,
            sy3 = Math.random() < 0.5 ? -1 : 1;
          _w.set((sx * L.w) / 2, L.grp.position.y + (sy3 * L.h) / 2, zS + 0.5 * k + up3);
          phoneRoot.localToWorld(_w);
          const v = 110 + Math.random() * 80;
          spawn(_w.x, _w.y, _w.z, _n.x * v, _n.y * v, _n.z * v, 0.55 + Math.random() * 0.4, (1.6 + Math.random() * 1.8) * k, PAL.cyan, 0, 0, 1.6);
        }
      }
    }
    // hologram: rings spread over the screen, each candle pops with sparks
    hRings.forEach((r, i) => {
      const s3 = (t * 0.45 + i / 3) % 1;
      r.visible = hw > 0.01;
      r.scale.setScalar(0.12 + s3 * 0.95);
      r.material.opacity = (1 - s3) * hw * 0.55;
    });
    holo.forEach((h) => {
      if (h.g > 0.85 && !h.popped && h.grp.visible) {
        h.popped = true;
        _w.set(0, 0, h.top);
        h.grp.localToWorld(_w);
        burst(_w, 10, { speed: 150, life: [0.35, 0.7], size: [1.8, 3.6], pal: [h.up ? "cyan" : "pink", "white"], grav: 30, drag: 2.6 });
      } else if (h.g < 0.1) h.popped = false;
    });
    // brokers: sparks when a new card comes to the front; light rises from the ring
    if (cardBlast >= 0) {
      play("tinkle");
      const c = cards[cardBlast];
      c.card.getWorldPosition(_w);
      burst(_w, 34, { speed: 260, life: [0.4, 0.9], size: [2, 4.5], pal: ["gold", "cyan", "white"], grav: 50 });
      c.pulse = 1;
      cardBlast = -1;
    }
    if (bro > 0.5 && !lite && !still)
      for (lineAcc = Math.min(6, lineAcc + dt * 110); lineAcc >= 1; lineAcc--) {
        const a = Math.random() * Math.PI * 2;
        _w.set(Math.cos(a) * RR * 1.2, ring.position.y, Math.sin(a) * RR * 1.2);
        root.localToWorld(_w);
        spawn(
          _w.x,
          _w.y,
          _w.z,
          0,
          50 + Math.random() * 60,
          0,
          1.2 + Math.random() * 0.6,
          (1.8 + Math.random() * 2) * k,
          PAL[Math.random() < 0.7 ? "cyan" : "violet"],
          0.4,
          -10,
          1.4,
        );
      }
    // follow Ice: the tiles fly out of the phone one by one, land with sparks, then circle it slowly
    if (socials.length) {
      const on = end > 0.5 && rev > 0.9;
      if (on && !socialsOut) {
        socialsOut = true;
        socials.forEach((so, i) => {
          so.t0 = t + 0.2 + i * 0.13;
          so.popped = false;
        });
        if (!still)
          burst(_w.set(0, root.position.y - py, 40 * k), 60, {
            speed: 300,
            life: [0.4, 0.9],
            size: [2, 4.5],
            pal: ["instagram", "facebook", "youtube", "whatsapp", "telegram"],
            grav: 40,
          });
      } else if (end < 0.2 && socialsOut) socialsOut = false;
      const R0 = PW * 0.98;
      socials.forEach((so, i) => {
        so.a = socialsOut ? (still ? 1 : clamp((t - so.t0) / 0.75, 0, 1)) : Math.max(0, so.a - dt * 3);
        const a = so.a,
          sc = still ? (a > 0 ? 1 : 0) : backS(a, 1.6),
          e = still ? 1 : ease(a);
        so.grp.visible = sc > 0.01;
        if (!so.grp.visible) {
          so.mir.visible = false;
          return;
        }
        const th = (still ? 0 : t * 0.3) + (i * Math.PI * 2) / 5 + 0.35,
          rad = R0 * e;
        so.grp.position.set(
          Math.sin(th) * rad,
          -py + PH * 0.05 - Math.cos(th) * rad * 0.1 + (still ? 0 : Math.sin(t * 1.2 + i * 1.7) * 4 * k),
          Math.cos(th) * rad * 0.9 + 12 * k,
        );
        so.grp.rotation.set(
          still ? 0 : Math.sin(t * 0.8 + i) * 0.08,
          -Math.sin(th) * 0.5 + (1 - e) * 3.2,
          still ? 0 : Math.sin(t * 0.6 + i * 2) * 0.05,
        );
        so.grp.scale.setScalar(Math.max(sc, 0.001));
        if (a >= 1 && !so.popped) {
          so.popped = true;
          so.grp.getWorldPosition(_w);
          burst(_w, 36, { speed: 220, life: [0.45, 1], size: [2, 4.4], pal: [so.k, so.k, "white"], grav: 50 });
        }
        so.grp.updateMatrixWorld(true);
        if (!lite && mirror && !(real && real.st.on)) {
          so.mir.visible = true;
          so.mir.matrix.multiplyMatrices(RM, so.grp.matrixWorld);
          so.mir.updateMatrixWorld(true);
        } else so.mir.visible = false;
      });
    }
    // comet trails behind the circling candles
    if (trail) {
      const on2 = ov > 0.01 && !still && !lite,
        A = trailA;
      trailAcc += dt;
      const push = trailAcc >= 1 / 62;
      if (push) trailAcc = Math.min(trailAcc - 1 / 62, 1 / 62);
      orbit.forEach((o) => {
        if (on2) {
          o.grp.getWorldPosition(_w);
          if (push || !o.hist.length) {
            const q = o.hist.length >= TL ? o.hist.pop() : [0, 0, 0];
            q[0] = _w.x;
            q[1] = _w.y;
            q[2] = _w.z;
            o.hist.unshift(q);
          } else {
            const q = o.hist[0];
            q[0] = _w.x;
            q[1] = _w.y;
            q[2] = _w.z;
          }
        } else if (o.hist.length) o.hist.pop();
        for (let j = 0; j < TL; j++) {
          const idx = o.i * TL + j,
            h = o.hist[j];
          if (h) {
            A.p.array[idx * 3] = h[0];
            A.p.array[idx * 3 + 1] = h[1];
            A.p.array[idx * 3 + 2] = h[2];
            const q = 1 - j / TL;
            A.s.array[idx] = (1.5 + 5 * q) * k;
            A.a.array[idx] = q * q * 0.55 * Math.max(ov, 0.25);
          } else {
            A.a.array[idx] = 0;
            A.s.array[idx] = 0;
          }
        }
      });
      A.p.needsUpdate = true;
      A.s.needsUpdate = true;
      A.a.needsUpdate = true;
      trail.visible = orbit.some((o) => o.hist.length);
    }
    stepSparks(real ? dt * real.st.ts : dt);
    rays.material.uniforms.uT.value = t;
    raysKick = Math.max(0, raysKick - dt * 1.4);
    rays.material.uniforms.uO.value = 0 + raysKick * rev;
    rays.visible = rays.material.uniforms.uO.value > 0.004;
    rays.position.y = -py;
    floorU.uT.value = t;

    // dust: drifts up through the light; your finger pushes it away
    const fOn = t - finger.t < 0.5;
    finger.s = lerp(finger.s, fOn ? 1 : 0, 1 - Math.exp(-dt * 6));
    ndc.set((finger.x / W) * 2 - 1, -(finger.y / H) * 2 + 1);
    _v.set(ndc.x, ndc.y, 0.5).unproject(camera).sub(camera.position).normalize();
    const tzf = -camera.position.z / _v.z;
    dust.material.uniforms.uF.value.copy(camera.position).addScaledVector(_v, tzf);
    dust.material.uniforms.uFS.value = finger.s;
    dust.material.uniforms.uT.value = t;
    dust.material.uniforms.uO.value = rev;
    bokeh.material.uniforms.uT.value = t;
    bokeh.material.uniforms.uO.value = rev;

    if (sky) {
      const T = (c, w = 0.03) => ease5(seg(P0, c - w * 0.45, c + w)),
        stageV = T(CH[1][1]) + T(CH[2][1]) + T(CH[3][1], 0.04) + T(H0, 0.035) + T(CH[5][1] - 0.02, 0.035) + T(CH[6][1] - 0.012, 0.035);
      const bornV = still ? 1 : 1 - Math.pow(1 - seg(age, 0.62, 2.3), 4);
      endFor = end > 0.9 && p > 0.935 ? endFor + dt : 0;
      bearP = clamp(bearP + (endFor > 1.5 ? dt / 1.7 : -dt / 0.8), 0, 1);
      novaP = clamp(novaP + (pow.S.nova ? dt / 1.1 : -dt / 1.3), 0, 1);
      const stageX = lerp(stageV + ease5(bearP) * (stageV > 5.98 ? 1 : 0), 7, ease5(novaP));
      sky.frame({
        t,
        dt,
        split: pow.S.split,
        air: fluid.active ? fluid.vel : null,
        hot: pow.S.hot,
        stage: stageX,
        P: P0,
        vel: Pv,
        born: Math.max(0.02, bornV),
        vis: (still ? 1 : ease(seg(age, 0.6, 1.1))) * (1 + beat * 0.3) * (1 - 0.75 * pow.S.ult),
        py,
        glow: Math.max(open * openFlag, bro, nf * 0.6, hw),
        finger: dust.material.uniforms.uF.value,
        fingerS: finger.s,
        lite,
        dpr: dprCur,
        charge,
        bodyO: on * (1 - iso * 0.55) * (1 - hw * 0.6) * (1 - tilt * 0.5) * (0.8 + 0.2 * pulseT + beat * 0.5) * (1 - pow.S.ult),
      });
      {
        const g = 1 - 0.55 * Math.min(1, pow.S.glare);
        MAT.lesson.color.setScalar(g);
        MAT.ask.color.setScalar(g);
      }
      const fr =
        still || lite
          ? 0
          : Math.max(
              pow.S.frost * (1 - 0.62 * hw),
              (1 - ease(seg(age, 1.15, 3.1))) * 1.05,
              ease(seg(p, 0.79, 0.9)) * (burstDone ? 0 : 1) * (p < 0.935 ? 1 : 0),
            );
      frostV += (fr - frostV) * (1 - Math.exp(-dt * (burstDone ? 26 : 9)));
      pow.frame(dt, t, { p: P0, age, vis: still ? 0 : ease(seg(age, 2, 3.4)) });
      strikes.step(dt);
      fluid.step(dt);
      water.step(dt);
      floorU.tW.value = water.tex;
      floorU.uWO.value = water.on ? 1 : 0;
      const md = pow.S.midas;
      GD.uGk.value = md.k;
      GD.uGd.value.set(md.c.x, md.c.y, md.c.z, md.r);
      goldS.visible = md.k > 0.01 && md.r > 1 && md.r < 555 * k;
      if (goldS.visible) {
        goldS.material.uniforms.uC.value.copy(GD.uGd.value);
        goldS.material.uniforms.uT.value = t;
      }
      if (md.k > 0.001) {
        inv0.copy(phoneRoot.matrixWorld).invert();
        GD.uPI.value.copy(inv0);
      }
      if (snd) snd.level(pow.S.busy || pow.S.nova ? 1 : [0.32, 0.5, 0.58, 0.36, 0.72, 0.8, 1][Math.max(0, chap)]);
      bloom.strength = 0.55 + beat * 0.14 - 0.22 * Math.min(1, pow.S.glare);
      if (candleH) {
        candleT -= dt;
        if (candleT <= 0 || !candleH.grp.visible) {
          candleH = null;
          candleEl.classList.remove("on");
        } else {
          _w.set(0, 0, candleH.top);
          candleH.grp.localToWorld(_w);
          pow.uvOf(_w, _uv);
          candleEl.style.transform = `translate(${clamp(_uv.x * W, 84, W - 84).toFixed(1)}px,${((1 - _uv.y) * H - 14).toFixed(1)}px) translate(-50%,-100%)`;
          candleEl.classList.add("on");
        }
      }
      {
        const own = pow.S.frost * (1 - 0.62 * hw);
        sideV += ((own > 0.02 && own >= fr - 0.06 ? 1 : 0) - sideV) * (1 - Math.exp(-dt * 7));
      }
      real.frame(dt, t, frostV < 0.004 ? 0 : frostV, FY, sideV);
      const sp = sky.sun(W / H, P0),
        fu = finish.uniforms;
      fu.uSun.value.set(sp[0], sp[1], (0.8 + 0.4 * end + raysKick * 0.18) * (1 - iso * 0.3) * (1 + pow.S.nova * 0.6 || 1));
      fu.uAsp.value = W / H;
      fu.uL.value = still || lite ? 0 : rev;
      scene.environmentRotation.set(0, (still ? 0 : Math.sin(t * 0.22) * 0.7) + P0 * 5 + ptr.x * 1.2, 0);
      const sp2 = pow.S.split;
      halo.material.color.copy(sky.c1).multiplyScalar(0.36 * (1 - sp2 * 0.7));
      rimA.color.copy(sky.c1).lerp(_white, 0.45).lerp(_icy, sp2);
      rimB.color.copy(sky.c2).lerp(_white, 0.45).lerp(_hot, sp2);
      if (sp2 > 0.01) {
        rimA.position.x = lerp(rimA.position.x, -460, sp2);
        rimB.position.x = lerp(rimB.position.x, 460, sp2);
      } // cold light from the left, firelight from the right
    }

    // texts
    sh("h-a", 1 - ease(seg(p, 0.02, 0.06)), -30);
    sh("h-b", win(p, .046, .172, .028));
    sh("h-n", win(p, .17, .319, .028));
    sh("c1", win(p, .35, .565));
    sh("c2", win(p, .38, .565));
    sh("c3", win(p, .41, .57));
    sh("h-h", win(hp, 0.06, 0.92), -16);
    sh("h-d", win(p, 0.64, 0.88), -16);
    sh("h-c", ease(seg(p, .908, .958)));
    const ctaOn = p > 0.95;
    if ($$("h-c")._cta !== ctaOn) {
      $$("h-c")._cta = ctaOn;
      $$("h-c").inert = !ctaOn;
      $("h-c")
        .querySelectorAll(".endcta,.follow")
        .forEach((el) => (el.style.pointerEvents = ctaOn ? "auto" : "none"));
    }
    heads.forEach((h) => {
      const o = shownV[h.id] ?? 0;
      if (o > 0.05 && !h.on) {
        h.on = true;
        playHead(h);
      } else if (o < 0.01) h.on = false;
    });
    calls.forEach((c) => {
      const o = shownV[c.id] ?? 0;
      if (o > 0.05 && !c.on) {
        c.on = true;
        if (!still) gsap.fromTo(c.b, { y: 6, opacity: .2 }, { y: 0, opacity: 1, duration: .32, overwrite: true });
      } else if (o < 0.01) c.on = false;
    });

    // lines from labels to what they talk about
    [
      ["c1", 2, 0],
      ["c2", 1, 1],
      ["c3", 0, 0],
    ].forEach(([id, li, right], n) => {
      const o = shownV[id] ?? 0;
      if (o < 0.01) return link(LN[n], 0, 0, 0);
      const A = anch[id],
        from = [right ? A.l + A.w - 34 : A.l + 34, A.t + (1 - o) * 16];
      link(LN[n], from, near(rectOf(layers[li].mesh, layers[li].w, layers[li].h), from[0], from[1]), o);
    });
    if (bkV > 0.01 && best >= 0) {
      const q = toView(cards[best].card, 0, -CHt / 2);
      link(LN[3], [W / 2, anch.bk.t - 6], [q[0], q[1] + 4], bkV);
    } else link(LN[3], 0, 0, 0);
    if (hiV > 0.01 && holoHi && holoHi.grp.visible)
      link(LN[4], [anch.hi.l + anch.hi.w - 12, anch.hi.t - 4], toView(holoHi.grp, 0, 0, holoHi.top), hiV);
    else link(LN[4], 0, 0, 0);

    // the bear reacts to each part
    if (stageBottom < innerHeight * 0.6) bear.set("idle", "");
    else if (pow && pow.S.busy) {
      /* he already said it */
    } else if (pow && pow.S.power >= 1) bear.set("happy", "Hold, then let go!");
    else if (hw > 0.3) bear.set("happy", "One candle, five minutes");
    else if (p < 0.04)
      bear.set(
        "idle",
        still || !pow
          ? still || age > 3.3
            ? "Let’s read a chart!"
            : ""
          : age < 3.3
            ? ""
            : age < 7
              ? "Let’s read a chart!"
              : (GV.on ? HINTS.concat(["Shake your phone!", "Tilt your phone!"]) : HINTS)[Math.floor((age - 7) / 4.5) % (GV.on ? 8 : 6)],
      );
    else if (nf > 0.3) bear.set("happy", "Check the stop first!");
    else if (iso > 0.3) bear.set("idle", "Ask me about any price");
    else if (bro > 0.3) bear.set("happy", "Practise on demo first!");
    else if (p > 0.92) bear.set("hello", "Tap Follow on WhatsApp");
    else bear.set("idle", "");

    const pw = P0.toFixed(4);
    if ($$("prog")._w !== pw) {
      $$("prog")._w = pw;
      $$("prog").style.transform = `scaleX(${pw})`;
    }
    bgU.uT.value = t;
    bgU.uA.value = Math.max(open * openFlag, bro, nf * 0.6, hw);
    bgU.uK.value.set(tap[0], tap[1], t - tapT);
    finish.uniforms.uT.value = t;
    if (real) real.reflect([floor, contact, floorGlow, mirror, bokeh, sparksR, beam, pow.wx]);
    if (sky && (lite || (COARSE && !FULL))) {
      lightSky(bgU.uFl.value.z > .02 || t - tapT < .65 || (stepI < 2 && Math.abs(Pv) > .04));
    }
    composer.render(dt);
  });
})();
