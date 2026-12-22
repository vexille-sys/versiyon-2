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

// Arka perde: tüm banner'ı kaplayan piksel ışık alanı (LED panel gibi). Her hücre tek renk, kenarları yumuşatılmış;
// parlaklık yavaş akan gürültü + logonun arkasındaki hale ve halka + fare dalgalarından gelir. Renk tek bir eğri üzerinde akar.
const perdeU = { t: { value: 0 }, halka: { value: 0 }, giris: { value: 0 }, ilerle: { value: 0 }, merkez: { value: new THREE.Vector2(.66, .52) }, oran: { value: 1 }, dar: { value: 0 },
  cozun: { value: new THREE.Vector2(1, 1) }, piks: { value: 12 }, fare: { value: new THREE.Vector2(-9, -9) }, fareG: { value: 0 }, dalga: { value: Array.from({ length: 6 }, () => new THREE.Vector3(-9, -9, -99)) } };
const perde = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: perdeU, depthWrite: false, depthTest: false,
  vertexShader: `varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,.999,1.); }`,
  fragmentShader: `varying vec2 u; uniform float t,halka,giris,ilerle,oran,dar,piks,fareG; uniform vec2 merkez,cozun,fare; uniform vec3 dalga[6];
    float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
    float gur(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y); }
    float fbm(vec2 p){ return gur(p)*.55+gur(p*2.03+7.1)*.3+gur(p*4.1-3.7)*.15; }
    void main(){
      vec2 hc=floor(gl_FragCoord.xy/piks), f=fract(gl_FragCoord.xy/piks)-.5, cu=(hc+.5)*piks/cozun, a=vec2(oran,1.);
      float r1=h21(hc), d=length((cu-merkez)*a);
      // yavaş akan ışık alanı
      float b=smoothstep(.42,.9,fbm(cu*a*2.4+vec2(t*.03,-t*.018)))*.42;
      // logonun arkasındaki hale ve ince halka
      float R=.27+.006*sin(t*.5); b+=(exp(-d*d/.07)*.42+exp(-pow((d-R)/.016,2.))*.85)*halka;
      // çaprazlama süzülen geniş ışık bandı
      float bant=fract((cu.x*oran*.5-cu.y*.35)*.55-t*.035); b+=exp(-pow(bant-.5,2.)/.004)*.22;
      // seyrek, yavaş nefes alan pikseller
      b+=pow(.5+.5*sin(t*(.5+r1*.8)+r1*60.),10.)*step(.9,r1)*.45;
      // fare: yakınındaki pikseller ısınır, hareket ettikçe halka dalgaları yayılır
      float fd=length((cu-fare)*a); b+=exp(-fd*fd/.006)*fareG*.55;
      for(int i=0;i<6;i++){ float s=t-dalga[i].z; if(s>0.&&s<2.6){ float dd=length((cu-dalga[i].xy)*a); b+=exp(-pow((dd-s*.32)/.022,2.))*(1.-s/2.6)*.6; } }
      // açılış: pikseller logodan dışarı doğru, her biri kendi gecikmesiyle yanar
      float on=giris*1.9-d*1.5-r1*.35; b=b*smoothstep(0.,.18,on)+exp(-pow(on/.06,2.))*.55*(1.-giris*giris);
      // yazının altı sakin kalsın; kaydırınca önce parlar sonra söner
      b*=mix(1.,mix(.28,1.,smoothstep(.2,.62,cu.x)),1.-dar); b*=(1.+ilerle*.5)*(1.-smoothstep(.72,1.,ilerle));
      b=clamp(b*(.92+.16*r1),0.,1.35);
      vec3 c0=vec3(.040,.068,.120), c1=vec3(.065,.16,.32), c2=vec3(.204,.596,.859), c3=vec3(.78,.92,1.);
      vec3 renk=mix(c0,c1,smoothstep(0.,.32,b)); renk=mix(renk,c2,smoothstep(.28,.82,b)); renk=mix(renk,c3,smoothstep(.9,1.35,b));
      // hücre: kenarları yumuşatılmış yuvarlak kare, arada ince boşluk
      float aa=1./piks, g=.5-1.6/piks; vec2 q=abs(f)-vec2(g-.14); float sd=length(max(q,0.))+min(max(q.x,q.y),0.)-.14;
      vec3 r=mix(c0*.78,renk,1.-smoothstep(-aa,aa,sd));
      r*=1.-.3*pow(length(u-.5),2.); gl_FragColor=vec4(r,1.); }` }));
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
const t0 = performance.now(), taban = new THREE.Vector2(.66, .52), orta = new THREE.Vector2(.5, .5);
let dar = false, gor = true;
const boyut = () => { const w = tuval.clientWidth, h = tuval.clientHeight; if (!w || !h) return; dar = w < 900; ren.setPixelRatio(Math.min(devicePixelRatio, 1.5)); ren.setSize(w, h, false); kam.aspect = w / h; kam.updateProjectionMatrix(); perdeU.oran.value = w / h; taban.set(dar ? .5 : .68, dar ? .62 : .5); perdeU.dar.value = dar ? 1 : 0; const pr = ren.getPixelRatio(); perdeU.cozun.value.set(w * pr, h * pr); perdeU.piks.value = Math.round((dar ? 9 : 12) * pr); };
new ResizeObserver(boyut).observe(tuval); boyut();
new IntersectionObserver(([e]) => { gor = e.isIntersecting; }).observe(bolum);
let fareG = 0, sonDalga = 0, dalgaNo = 0; const sonFare = new THREE.Vector2(-9, -9), simdi = () => (performance.now() - t0) / 1000;
const dalgaAt = (x, y, guc = 1) => { perdeU.dalga.value[dalgaNo++ % 6].set(x, y, simdi() - (1 - guc) * .6); };
addEventListener("pointermove", e => { D.fx = e.clientX / innerWidth * 2 - 1; D.fy = e.clientY / innerHeight * 2 - 1; if (az) return; const r = tuval.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height; perdeU.fare.value.set(x, y); fareG = Math.min(1, fareG + .08);
  if (sonFare.distanceTo(perdeU.fare.value) > .09 && simdi() - sonDalga > .45) { sonDalga = simdi(); sonFare.copy(perdeU.fare.value); dalgaAt(x, y, .7); } }, { passive: true });
bolum.addEventListener("pointerdown", e => { if (az || e.target.closest("a,button")) return; const r = tuval.getBoundingClientRect(); dalgaAt((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height, 1); });

/* ---------- Çizim döngüsü ---------- */
let rx = 0, ry = 0; const ekranX = new THREE.Vector3();
const ciz = () => { if (gor) { const t = (performance.now() - t0) / 1000, g = D.giris, p = D.p;
    perdeU.t.value = t; perdeU.halka.value = g * (1 - p * .6); perdeU.giris.value = az ? 1 : g; perdeU.ilerle.value = p; fareG *= .96; perdeU.fareG.value = fareG;
    rx += ((az ? 0 : D.fy * .12) - rx) * .05; ry += ((az ? 0 : D.fx * .22) - ry) * .05;
    V.rotation.set(rx + .08 + (1 - g) * .4, -.32 + ry + (1 - g) * -1.4 + p * Math.PI * .85, (1 - g) * .12);
    V.position.y = (az ? 0 : Math.sin(t * .6) * .08) - (1 - g) * .6; V.scale.setScalar((.62 + g * .24) * (dar ? .8 : 1));
    // kamera: logoya yaklaşıp içinden geçer
    const uz = 13.5 - p * 11.8; kam.position.set(0, 0, uz); kam.lookAt(0, 0, 0);
    // logoyu ekranda halkanın olduğu yere yerleştir
    const m = perdeU.merkez.value.copy(taban).lerp(orta, p); ekranX.set(m.x * 2 - 1, m.y * 2 - 1, .5).unproject(kam).sub(kam.position).normalize(); const k = -kam.position.z / ekranX.z;
    V.position.x = ekranX.x * k; V.position.y += ekranX.y * k;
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
