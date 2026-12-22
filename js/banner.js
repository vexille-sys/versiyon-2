/* Giriş: buzlu cam V logosu (Three.js fiziksel cam) + GSAP giriş ve kaydırma zaman çizelgesi */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const az = matchMedia("(prefers-reduced-motion: reduce)").matches;
const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger); gsap.ticker.lagSmoothing(0); // yavaş karelerde bile animasyon gerçek zamana göre ilerlesin

const bolum = document.querySelector(".giris"), tuval = bolum.querySelector(".cam");
const D = { giris: 0, p: 0, fx: 0, fy: 0 }; // giriş animasyonu, kaydırma ilerlemesi, fare

/* ---------- Sahne ---------- */
const ren = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: "high-performance" });
ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05; ren.outputColorSpace = THREE.SRGBColorSpace;
const sahne = new THREE.Scene(), kam = new THREE.PerspectiveCamera(32, 1, .1, 100);
const pm = new THREE.PMREMGenerator(ren); sahne.environment = pm.fromScene(new RoomEnvironment(), .04).texture; sahne.environmentIntensity = .55; pm.dispose();

// Arka perde: lacivert zemin, yavaş süzülen yumuşak ışıklar ve logonun arkasında ince bir ışık halkası (cam bunu kırar)
const perdeU = { t: { value: 0 }, halka: { value: 0 }, merkez: { value: new THREE.Vector2(.66, .52) }, oran: { value: 1 } };
const perde = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: perdeU, depthWrite: false, depthTest: false,
  vertexShader: `varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,.999,1.); }`,
  fragmentShader: `varying vec2 u; uniform float t,halka,oran; uniform vec2 merkez;
    vec3 leke(vec2 p, vec2 c, float r, vec3 renk){ float d=length((p-c)*vec2(oran,1.)); return renk*exp(-d*d/(r*r)); }
    void main(){ vec3 r=vec3(.035,.06,.11);
      r+=leke(u,vec2(.2+.06*sin(t*.11),.85+.05*cos(t*.09)),.55,vec3(.05,.12,.24));
      r+=leke(u,merkez+vec2(.05*sin(t*.07),.04*cos(t*.13)),.38,vec3(.07,.24,.42))*(.6+.4*halka);
      r+=leke(u,vec2(.85+.05*cos(t*.08),.12),.4,vec3(.03,.16,.2));
      float d=length((u-merkez)*vec2(oran,1.)), R=.27+.01*sin(t*.6);
      r+=vec3(.35,.68,1.)*exp(-pow((d-R)/.0035,2.))*.9*halka + vec3(.2,.5,.9)*exp(-pow((d-R)/.03,2.))*.25*halka;
      r+=vec3(.2,.55,.95)*exp(-pow((u.y-.5)/.004,2.))*.08*halka*smoothstep(.0,.3,abs(u.x-merkez.x)*-1.+.3);
      r*=1.-.35*pow(length(u-.5),2.); gl_FragColor=vec4(r,1.); }` }));
perde.frustumCulled = false; perde.renderOrder = -1; sahne.add(perde);

// Logodaki V'nin biçimi (logomavi.webp'den ölçüldü): sağ kol tam boy, sol kol mavi ve yuvarlak uçlu
const sag = new THREE.Shape(); sag.moveTo(1.395, 2); sag.lineTo(2.605, 2); sag.lineTo(.695, -2); sag.lineTo(-.675, -2); sag.closePath();
const sol = new THREE.Shape(); sol.moveTo(-2.585, 2); sol.lineTo(-1.355, 2); sol.lineTo(-.31, -.55); sol.bezierCurveTo(-.2, -1.2, -.95, -1.55, -1.32, -.95); sol.closePath();
const ek = { depth: .6, bevelEnabled: true, bevelThickness: .12, bevelSize: .09, bevelSegments: 8, curveSegments: 32 };
const cam = o => new THREE.MeshPhysicalMaterial({ transmission: 1, roughness: .14, thickness: 1.4, ior: 1.5, clearcoat: 1, clearcoatRoughness: .04, specularIntensity: 1, envMapIntensity: 1.3, ...o });
const V = new THREE.Group(), ic = new THREE.Group(); V.add(ic); sahne.add(V);
const sagM = new THREE.Mesh(new THREE.ExtrudeGeometry(sag, ek), cam({ color: "#f4f8ff", roughness: .06, attenuationColor: "#cfe2f7", attenuationDistance: 4 }));
const solM = new THREE.Mesh(new THREE.ExtrudeGeometry(sol, ek), cam({ color: "#cfe8ff", roughness: .08, attenuationColor: "#4aa3e8", attenuationDistance: 1.8, iridescence: .3, iridescenceIOR: 1.3 }));
ic.add(sagM, solM); ic.position.set(0, 0, -.3); // kalınlığı ortala

const isik = (r, g, ...p) => { const l = new THREE.DirectionalLight(r, g); l.position.set(...p); sahne.add(l); };
isik("#ffffff", 1.4, 3, 4, 6); isik("#4AB0F5", 3, -5, 2, -3); isik("#2EC4E6", 2, 5, -3, -2);

/* ---------- Boyut ve görünürlük ---------- */
let dar = false, gor = true;
const boyut = () => { const w = tuval.clientWidth, h = tuval.clientHeight; if (!w || !h) return; dar = w < 900; ren.setPixelRatio(Math.min(devicePixelRatio, 1.5)); ren.setSize(w, h, false); kam.aspect = w / h; kam.updateProjectionMatrix(); perdeU.oran.value = w / h; perdeU.merkez.value.set(dar ? .5 : .68, dar ? .62 : .5); };
new ResizeObserver(boyut).observe(tuval); boyut();
new IntersectionObserver(([e]) => { gor = e.isIntersecting; }).observe(bolum);
addEventListener("pointermove", e => { D.fx = e.clientX / innerWidth * 2 - 1; D.fy = e.clientY / innerHeight * 2 - 1; }, { passive: true });

/* ---------- Çizim döngüsü ---------- */
let rx = 0, ry = 0; const t0 = performance.now(), ekranX = new THREE.Vector3();
const ciz = () => { if (gor) { const t = (performance.now() - t0) / 1000, g = D.giris, p = D.p;
    perdeU.t.value = t; perdeU.halka.value = g * (1 - p * .6);
    rx += ((az ? 0 : D.fy * .12) - rx) * .05; ry += ((az ? 0 : D.fx * .22) - ry) * .05;
    V.rotation.set(rx + .08 + (1 - g) * .4, -.32 + ry + (1 - g) * -1.4 + p * Math.PI * .85, (1 - g) * .12);
    V.position.y = (az ? 0 : Math.sin(t * .6) * .08) - (1 - g) * .6; V.scale.setScalar((.62 + g * .24) * (dar ? .8 : 1));
    // kamera: logoya yaklaşıp içinden geçer
    const uz = 13.5 - p * 11.8; kam.position.set(0, 0, uz); kam.lookAt(0, 0, 0);
    // logoyu ekranda halkanın olduğu yere yerleştir
    const m = perdeU.merkez.value; ekranX.set(m.x * 2 - 1, m.y * 2 - 1, .5).unproject(kam).sub(kam.position).normalize(); const k = -kam.position.z / ekranX.z;
    V.position.x = ekranX.x * k * (1 - p); V.position.y += ekranX.y * k * (1 - p);
    ren.render(sahne, kam); } requestAnimationFrame(ciz); };
requestAnimationFrame(ciz);

/* ---------- GSAP: giriş ---------- */
const kelimeler = bolum.querySelectorAll(".kelime > span"), alt = bolum.querySelectorAll(".giris-gel");
if (az) { D.giris = 1; gsap.set([kelimeler, alt], { clearProps: "all" }); }
else {
  gsap.set(kelimeler, { yPercent: 115 }); gsap.set(alt, { y: 24, autoAlpha: 0 });
  const bas = location.hash ? .2 : 1.15; // açılış ekranı bitince
  gsap.timeline({ delay: bas })
    .to(D, { giris: 1, duration: 2.6, ease: "expo.out" }, 0)
    .to(kelimeler, { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: .07 }, .15)
    .to(alt, { y: 0, autoAlpha: 1, duration: 1.1, ease: "power3.out", stagger: .12 }, .75);

  /* ---------- GSAP: kaydırmaya bağlı zaman çizelgesi ---------- */
  gsap.timeline({ scrollTrigger: { trigger: bolum, start: "top top", end: "bottom bottom", scrub: 1.1 } })
    .to(D, { p: 1, ease: "none", duration: 1 }, 0)
    .to(".giris-metin", { y: -90, autoAlpha: 0, ease: "power2.in", duration: .4 }, 0)
    .to(".ipucu, .siradaki", { autoAlpha: 0, duration: .15 }, 0)
    .to(".perde-son", { autoAlpha: 1, ease: "power1.in", duration: .25 }, .75);
  ScrollTrigger.create({ trigger: bolum, start: "top top", end: "bottom bottom", onUpdate: s => bolum.style.setProperty("--ilerle", s.progress.toFixed(3)) });
}
