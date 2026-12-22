const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches, sinir = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), yumusak = v => v * v * (3 - 2 * v);
const tohum = s => () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 1831565813 | 0) >>> 0) / 4294967296;
if (!azHareket && window.Lenis) new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 });

/* Açılış */
(() => { const k = $(".acilis"), p = $("pre", k); if (azHareket || location.hash) return k.remove();
  const s = ["YÜKLE derleyici  // v1.0", "YÜKLE api        // 42 ms", "YÜKLE meta       // bağlı", "", "▁▂▃▅▇▅▃▂▁▂▃▅▇▅▃▂▁", "", "Hazırız"]; let i = 0;
  const t = setInterval(() => { p.textContent += (s[i] ?? "") + "\n"; if (++i > s.length) { clearInterval(t); k.classList.add("bitti"); setTimeout(() => k.remove(), 700); } }, 120); })();

/* Konsol */
const kodKutu = $(".konsol-kod"), sira = []; let yaziyor = false, satirNo = 0;
const RENK = /(\/\/.*)|(["'][^"']*["']?)|\b(while|if|for|in|class|return|final|this|string)\b|\b(false|true|\d+(?:\.\d+)?)\b|([\wçğıöşü]+)(?=\()|(\.[a-zçğıöşü]\w*)/g;
const renkle = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]).replace(RENK, (m, a, b, c, d, e) => `<span class="${a ? "y" : b ? "m" : c ? "a" : d ? "s" : e ? "i" : "u"}">${m}</span>`);
function kodYaz(k, ara = true) { if (sira.length > 40) return; sira.push(...k.split("\n")); if (ara) sira.push(""); if (!yaziyor) sonraki(); }
function sonraki() { if (!sira.length) { yaziyor = false; return; } yaziyor = true; const s = sira.shift(), d = document.createElement("div"); d.innerHTML = `<i>${String(++satirNo).padStart(3, "0")}</i><code></code>`; kodKutu.append(d);
  while (kodKutu.children.length > 90) kodKutu.firstChild.remove(); const c = $("code", d); let n = 0; const hiz = azHareket ? 999 : sira.length > 22 ? 6 : 1;
  (function harf() { n += hiz; c.innerHTML = renkle(s.slice(0, n)); kodKutu.scrollTop = kodKutu.scrollHeight; setTimeout(n < s.length ? harf : sonraki, azHareket ? 0 : s ? 17 : 40); })(); }
const konsolAyarla = a => { document.body.classList.toggle("konsolsuz", !a); $(".konsol-ac").hidden = a; $(a ? ".konsol-kapat" : ".konsol-ac").focus({ preventScroll: true }); };
$(".konsol-kapat").onclick = () => konsolAyarla(false); $(".konsol-ac").onclick = () => konsolAyarla(true);

function coz(el, metin, sure = 420) { const I = "▚▞▙▟#/+<>[]01"; if (azHareket) { el.textContent = metin; return; } const t0 = performance.now(); cancelAnimationFrame(el._r);
  (function f(t) { const p = sinir((t - t0) / sure), n = Math.floor(p * metin.length); el.textContent = metin.slice(0, n) + [...metin.slice(n)].map(c => c === " " ? " " : I[Math.random() * I.length | 0]).join(""); if (p < 1) el._r = requestAnimationFrame(f); })(t0); }

/* Ses: yalnızca istenirse */
let sesli = false, ac; const sesDugme = $(".ses");
sesDugme.onclick = () => { sesli = !sesli; if (sesli) { ac ??= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); tel(196, .5); } sesDugme.setAttribute("aria-pressed", sesli); sesDugme.textContent = `ses: ${sesli ? "açık" : "kapalı"}`; };
function tel(f, g = .3) { if (!sesli) return; const t = ac.currentTime, k = ac.createGain(); k.connect(ac.destination); k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g * .22, t + .005); k.gain.exponentialRampToValueAtTime(.0001, t + 2.4);
  [[1, 1, "triangle"], [2.01, .35, "sine"], [3.02, .16, "sine"]].forEach(([c, s, tip]) => { const o = ac.createOscillator(), v = ac.createGain(); o.type = tip; o.frequency.value = f * c; v.gain.value = s; o.connect(v).connect(k); o.start(t); o.stop(t + 2.5); }); }
{ const s = SERIT.map(a => `<span>${a}</span><i></i>`).join(""); $(".serit div").innerHTML = s + s; }
{ const c = $(".cumle"), m = c.textContent; c.innerHTML = `<span class="gizli">${m}</span>` + m.split(" ").map(k => `<span aria-hidden="true">${k} </span>`).join(""); }
$$(".makara span").forEach((s, i) => { s.innerHTML = `<b style="--n:${10 + +s.dataset.n};--g:${i * .18}s">${"01234567890123456789".split("").join("<br>")}</b>`; });

/* Görünürken çalışan 2B tuvaller */
function canli(tv, ciz, fps = 60) { let r = 0, son = 0, W = 0, H = 0; const c = tv.getContext("2d"); const f = t => { r = azHareket ? 0 : requestAnimationFrame(f); if (!W || (t - son < 1000 / fps - 2 && !azHareket)) return; son = t; ciz(c, t / 1000, W, H); };
  new ResizeObserver(() => { W = tv.clientWidth; H = tv.clientHeight; if (!tv.dataset.sabit) { const d = Math.min(devicePixelRatio, 2); tv.width = W * d; tv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); } if (azHareket) requestAnimationFrame(f); }).observe(tv);
  new IntersectionObserver(([e]) => { cancelAnimationFrame(r); if (e.isIntersecting) r = requestAnimationFrame(f); }).observe(tv); return () => requestAnimationFrame(f); }
const Y = "#3498DB", M = "#EAF2FB", K = "#0A1220", R = "#ff3b30";
const titresim = (t, s = 0) => Math.sin(t * 3.1 + s) * .4 + Math.sin(t * 7.7 + s * 2) * .25 + Math.sin(t * 17.3) * .13 + Math.sin(t * .9) * .18 + 1.1 * Math.exp(-(((t % 7) - 3.5) ** 2) * 5) * Math.sin(t * 24);

/* Sorun çerçevesi: çatlak, takvim, dağınık veri */
let sorunP = 0;
// 1) hata log'u, 2) eskiyen sürümler, 3) birbirinden kopuk hesaplar
const LOG = (() => { const r = tohum(11), yol = ["/api/siparis", "/giris", "/urunler", "/sepet", "/odeme", "/iletisim", "/api/stok"], hata = ["TypeError: undefined is not a function", "500 Internal Server Error", "SQLSTATE[HY000] bağlantı koptu", "SSL sertifikası süresi doldu", "zaman aşımı: 30000 ms", "disk dolu: /var/log"];
  return Array.from({ length: 60 }, (_, i) => { const h = r(); return { h, s: h < .75 ? `GET ${yol[r() * yol.length | 0]}  200  ${20 + r() * 60 | 0} ms` : `ERR ${hata[r() * hata.length | 0]}` }; }); })();
const PAKET = [["php", "7.2", "8.4"], ["wordpress", "5.1", "6.7"], ["jquery", "1.9", "3.7"], ["openssl", "1.0", "3.4"], ["node", "12", "22"], ["mysql", "5.6", "8.4"], ["eklenti/form", "2.3", "4.0"], ["tema", "2019", "2026"], ["ssl sertifika", "biter: 3 gün", "yenile"], ["yedek", "son: 41 gün", "her gece"]];
const HESAP = (() => { const r = tohum(5); return ["web sitesi", "sunucu", "alan adı", "e-posta", "Instagram", "Facebook", "reklam hesabı", "yedek", "ödeme", "Google"].map((ad, i) => ({ ad, x: .12 + r() * .76, y: .14 + r() * .72, d: r() * 9, k: i })); })();
canli($(".cerceve canvas"), (c, t, W, H) => { c.clearRect(0, 0, W, H); const q = azHareket ? 0 : sorunP * 3, i = Math.min(2, q | 0), p = azHareket ? 1 : sinir((q - i) * 1.5), fs = W < 600 ? 10 : 12; c.font = `${fs}px "Martian Mono",monospace`; c.textBaseline = "middle";
  if (i === 0) { const sa = fs * 1.9, kay = (t * 26) % sa, n = Math.ceil(H / sa) + 1, bas = (t * 26 / sa) | 0; for (let k = 0; k < n; k++) { const s = LOG[(bas + k) % LOG.length], y = H - (k * sa + kay) - sa / 2, hata = s.h > .75 - p * .45; if (y < -sa) continue; const x = W * .05 + (hata && Math.random() < .04 ? (Math.random() - .5) * 14 : 0);
      if (hata) { c.fillStyle = "rgba(255,59,48,.08)"; c.fillRect(0, y - sa / 2 + 2, W, sa - 4); c.fillStyle = "rgba(255,59,48,.5)"; c.fillText(`${String(bas + k).padStart(4, "0")}  ERR  ${s.s.replace(/^ERR |^GET .*/, m => m.startsWith("GET") ? "beklenmeyen yanıt: " + m.slice(4) : "")}`, x, y); }
      else { c.fillStyle = "rgba(52,152,219,.2)"; c.fillText(`${String(bas + k).padStart(4, "0")}  OK   ${s.s}`, x, y); } } }
  else if (i === 1) { const sa = Math.min(H / (PAKET.length + 2), fs * 3), x0 = W * .08, x1 = W * .45, x2 = W * .68, x3 = W * .88, y0 = (H - sa * (PAKET.length + 1)) / 2;
    c.fillStyle = "rgba(234,242,251,.35)"; [["paket", x0], ["kurulu", x1], ["güncel", x2], ["durum", x3]].forEach(([s, x]) => c.fillText(s, x, y0)); c.fillStyle = "rgba(52,152,219,.18)"; c.fillRect(x0, y0 + sa * .5, x3 - x0 + 60, 1);
    PAKET.forEach(([ad, ku, gu], k) => { const y = y0 + (k + 1) * sa, eski = k / PAKET.length < p * 1.1, yan = eski && Math.sin(t * 6 + k) > 0; c.fillStyle = "rgba(52,152,219,.32)"; c.fillText(ad, x0, y); c.fillStyle = eski ? "rgba(255,59,48,.6)" : "rgba(52,152,219,.35)"; c.fillText(ku, x1, y); c.fillStyle = "rgba(234,242,251,.3)"; c.fillText(gu, x2, y);
      c.fillStyle = eski ? (yan ? "rgba(255,59,48,.95)" : "rgba(255,59,48,.5)") : "rgba(52,152,219,.5)"; c.fillRect(x3, y - 4, 8, 8); c.fillText(eski ? "eski" : "ok", x3 + 16, y); }); }
  else { const ks = HESAP.map(h => [h.x * W + Math.sin(t * .4 + h.d) * 22 * (1 + p), h.y * H + Math.cos(t * .5 + h.d * 1.3) * 18 * (1 + p)]);
    c.setLineDash([4, 7]); c.lineWidth = 1; HESAP.forEach((h, k) => { const [x, y] = ks[k], [x2, y2] = ks[(k + 3) % ks.length], kop = .5 + .5 * Math.sin(t * 2 + k); c.strokeStyle = `rgba(255,59,48,${.15 + p * .35 * kop})`; const ox = x + (x2 - x) * .42, oy = y + (y2 - y) * .42; c.beginPath(); c.moveTo(x, y); c.lineTo(ox, oy); c.moveTo(x + (x2 - x) * .58, y + (y2 - y) * .58); c.lineTo(x2, y2); c.stroke(); c.fillStyle = `rgba(255,59,48,${.3 + p * .5})`; c.fillText("×", (ox + x + (x2 - x) * .58) / 2 - 4, (oy + y + (y2 - y) * .58) / 2); }); c.setLineDash([]);
    HESAP.forEach((h, k) => { const [x, y] = ks[k], w = c.measureText(h.ad).width + 34; c.fillStyle = "rgba(18,31,56,.9)"; c.strokeStyle = "rgba(52,152,219,.45)"; c.beginPath(); c.roundRect(x - w / 2, y - fs * 1.2, w, fs * 2.4, 7); c.fill(); c.stroke(); c.fillStyle = "rgba(52,152,219,.8)"; c.fillText("⚿", x - w / 2 + 9, y); c.fillStyle = "rgba(234,242,251,.6)"; c.fillText(h.ad, x - w / 2 + 25, y); }); } });

/* Kutular */
canli($(".k-sismo"), (c, t, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "rgba(52,152,219,.1)"; c.lineWidth = 1; c.beginPath(); for (let x = -(t * 40 % 24); x < W; x += 24) { c.moveTo(x, 0); c.lineTo(x, H); } for (let y = 0; y < H; y += 24) { c.moveTo(0, y); c.lineTo(W, y); } c.stroke();
  [[.3, "rgba(234,242,251,.35)", 2], [.62, Y, 0]].forEach(([oy, r, s]) => { c.beginPath(); c.strokeStyle = r; c.lineWidth = s ? 1 : 2; for (let x = 0; x <= W - 16; x += 2) { const v = titresim(t + (x - W) / 110, s); c[x ? "lineTo" : "moveTo"](x, H * oy + v * H * .22); } c.stroke(); }); const y = H * .62 + titresim(t - 16 / 110) * H * .22; c.fillStyle = Math.abs(titresim(t)) > .9 ? R : Y; c.fillRect(W - 21, y - 5, 10, 10); });
canli($(".k-gun"), (c, t, W, H) => { c.clearRect(0, 0, W, H); const X = W / 2, Z = H / 2, r = Math.min(W, H) / 2 - 6, a0 = t * .5; for (let i = 0; i < 96; i++) { const a = i / 96 * 6.283 - 1.571, d = ((a - a0) % 6.283 + 6.283) % 6.283, g = Math.max(0, 1 - (6.283 - d) / 3.2), u = r * (.72 + .05 * Math.sin(i * 1.7 + t * 4) * (1 + g * 3)); c.strokeStyle = `rgba(52,152,219,${.2 + g * .8})`; c.lineWidth = 2; c.beginPath(); c.moveTo(X + Math.cos(a) * u, Z + Math.sin(a) * u); c.lineTo(X + Math.cos(a) * r, Z + Math.sin(a) * r); c.stroke(); } }, 40);
// Beğeni yağmuru: imleç gezdikçe kalp ve yorum baloncukları fışkırır, sayaç artar
const arp = $(".k-arp"), tanecik = []; let begeni = 1284, sonFis = 0;
const fiskir = (x, y, n = 1) => { for (let i = 0; i < n; i++) tanecik.push({ x, y, vx: (Math.random() - .5) * 60, vy: -60 - Math.random() * 90, d: Math.random() * 6, b: Math.random() < .22, s: .7 + Math.random() * .7, t: performance.now() / 1000 }); begeni += n; while (tanecik.length > 140) tanecik.shift(); };
arp.parentElement.addEventListener("pointermove", e => { const r = arp.getBoundingClientRect(), s = performance.now(); if (s - sonFis < 70) return; sonFis = s; fiskir(e.clientX - r.left, e.clientY - r.top); tel(220 * 2 ** ([0, 4, 7, 12][Math.random() * 4 | 0] / 12), .18); });
arp.parentElement.addEventListener("pointerdown", e => { const r = arp.getBoundingClientRect(); fiskir(e.clientX - r.left, e.clientY - r.top, 8); tel(330, .4); });
const kalp = (c, x, y, s) => { c.beginPath(); c.moveTo(x, y + s * .35); c.bezierCurveTo(x - s * .9, y - s * .3, x - s * .45, y - s * .95, x, y - s * .45); c.bezierCurveTo(x + s * .45, y - s * .95, x + s * .9, y - s * .3, x, y + s * .35); c.fill(); };
const balon = (c, x, y, s) => { c.beginPath(); c.roundRect(x - s * .7, y - s * .55, s * 1.4, s, s * .3); c.moveTo(x - s * .3, y + s * .4); c.lineTo(x - s * .45, y + s * .75); c.lineTo(x, y + s * .4); c.fill(); };
canli(arp, (c, t, W, H) => { c.clearRect(0, 0, W, H); const sn = performance.now() / 1000; if (!azHareket && t % 1.1 < .02) fiskir(W * (.2 + Math.random() * .6), H * .95, 3);
  c.fillStyle = K; c.font = `300 ${Math.min(64, W / 6)}px Handjet,monospace`; c.textBaseline = "alphabetic"; c.fillText(begeni.toLocaleString("tr-TR"), 0, H - 4); c.font = '400 11px "Martian Mono",monospace'; c.fillText("etkileşim", 2, H - Math.min(64, W / 6) - 6);
  for (let i = tanecik.length - 1; i >= 0; i--) { const p = tanecik[i], s = sn - p.t; if (s > 2.4) { tanecik.splice(i, 1); continue; } const x = p.x + p.vx * s + Math.sin(s * 3 + p.d) * 8, y = p.y + p.vy * s + 30 * s * s, a = 1 - s / 2.4; c.globalAlpha = a; c.fillStyle = p.b ? "#fff" : K; (p.b ? balon : kalp)(c, x, y, 16 * p.s * (1 + s * .3)); } c.globalAlpha = 1; });

/* Kartlar: her adıma özel piksel desen (tasarla: tel kafes arayüz, kodla: kod yağmuru, yönet: yükselen grafik) */
const TON = { lacivert: [[8, 14, 30], [38, 84, 160], [170, 210, 255]], mavi: [[8, 16, 32], [52, 152, 219], [215, 238, 255]], turkuaz: [[6, 20, 30], [32, 170, 205], [200, 250, 255]] };
const CERCEVE = [[20, 2, 34, 20], [20, 2, 34, 3], [22, 7, 13, 6], [37, 7, 15, 3], [37, 12, 15, 3], [22, 15, 8, 5], [32, 15, 8, 5], [42, 15, 10, 5]]; // [x, y, w, h]
const DESEN = [
  (x, y, t, W, H) => { let g = 0; CERCEVE.forEach(([cx, cy, cw, ch], i) => { const ic = x >= cx && x < cx + cw && y >= cy && y < cy + ch, kenar = ic && (x === cx || x === cx + cw - 1 || y === cy || y === cy + ch - 1), sira = ((x - cx) + (y - cy)) / (2 * (cw + ch)), ciz = sinir((t * .45 - i * .22) % 3.2 * 1.6 - sira); if (kenar) g = Math.max(g, .55 * ciz); if (ic && i > 1 && (t * .7 | 0) % (CERCEVE.length - 2) === i - 2) g = Math.max(g, .32 + (kenar ? .6 : 0)); }); const ix = 20 + ((t * 9) % 34), iy = 2 + ((t * 4.3) % 20); if (Math.abs(x - ix) < .6 && Math.abs(y - iy) < 1.6) g = 1; return g; },
  (x, y, t, W, H) => { const h = Math.abs(Math.sin(x * 91.7) * 43758.5 % 1), hiz = 5 + h * 9, bas = (t * hiz + h * 60) % (H + 14), d = bas - y; let g = d >= 0 && d < 12 ? (d < 1 ? 1 : .75 * (1 - d / 12)) : 0; if (x % 2 === 1) g *= .35; const satir = y % 4 === 1 && Math.sin(x * 1.7 + y * 3 + Math.floor(t * 2)) > .2 ? .12 : 0; return Math.max(g, satir); },
  (x, y, t, W, H) => { const k = Math.floor(x / 3), s = x % 3, buyu = sinir(k / 18) * .75 + .12 + .08 * Math.sin(t * 1.6 + k * .9), boy = Math.round(buyu * (H - 3) * (.6 + .4 * sinir((t % 6) / 2.5))), f = H - 1 - y; let g = s < 2 && f < boy ? (f === boy - 1 ? 1 : .45) : 0; const cizgi = H - 1 - Math.round((sinir(x / W) * .8 + .1 + .06 * Math.sin(x * .5 - t * 2)) * (H - 2)); if (y === cizgi) g = Math.max(g, .9); return g; },
];
$$(".kart").forEach((k, q) => { const tv = $("canvas", k), W = 56, H = 24, [a, b, d] = TON[k.dataset.renk]; tv.width = W; tv.height = H; tv.dataset.sabit = 1;
  canli(tv, (c, t) => { const im = c.createImageData(W, H); for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) { const n = Math.sin(x * 12.9 + y * 78.2 + Math.floor(t * 3)) * .5 + .5, g = sinir((DESEN[q](x, y, t, W, H) + n * .06) * sinir(x / W * 2.1 - .55)), h = sinir(g * 1.9 - 1), o = (y * W + x) * 4, e = sinir(g * 1.5); for (let z = 0; z < 3; z++) im.data[o + z] = a[z] + (b[z] - a[z]) * e + (d[z] - b[z]) * h; im.data[o + 3] = 255; } c.putImageData(im, 0, 0); }, 20); });

/* Özellik simgeleri: 13×13 piksel */
const SIMGE = {
  web: (x, y, t) => { const cer = x >= 0 && x <= 12 && y >= 1 && y <= 11 && (x === 0 || x === 12 || y === 1 || y === 11 || y === 3), yuk = t * 14 % 40, sat = [[5, 9], [7, 7], [9, 5]].some(([r, w], i) => y === r && x >= 2 && x < 2 + Math.min(w, Math.max(0, yuk - i * 9))); return cer || sat || (y === 2 && x >= 2 && x <= 4); },
  mobil: (x, y, t) => { const cer = x >= 3 && x <= 9 && (x === 3 || x === 9 || y === 0 || y === 12) && y >= 0 && y <= 12, ev = y === 11 && x === 6, k = (y + Math.floor(t * 4)) % 5; return cer || ev || (x > 4 && x < 8 && y > 1 && y < 10 && k < 2 && (k === 0 || x < 7)); },
  panel: (x, y, t) => { const n = Math.floor(t * 1.3) % 4, kutu = [[1, 1], [7, 1], [1, 7], [7, 7]].findIndex(([a, b]) => x >= a && x < a + 5 && y >= b && y < b + 5); if (kutu < 0) return false; const [a, b] = [[1, 1], [7, 1], [1, 7], [7, 7]][kutu], kenar = x === a || x === a + 4 || y === b || y === b + 4; return kenar || kutu === n; },
  sunucu: (x, y, t) => { const r = [1, 5, 9].findIndex(b => y >= b && y <= b + 2); if (r < 0 || x < 1 || x > 11) return false; const b = [1, 5, 9][r], kenar = x === 1 || x === 11 || y === b || y === b + 2; return kenar || (y === b + 1 && x === 9 && (t * 3 + r) % 2 < 1.2) || (y === b + 1 && x > 2 && x < 6); },
  meta: (x, y, t) => { const vur = Math.exp(-((t % 1.1) * 7)), s = 4.4 * (1 + vur * .18), X = (x - 6) / s, Y = -(y - 6.6) / s * 1.1, h = (X * X + Y * Y - 1) ** 3 - X * X * Y ** 3; return h <= 0; },
  reklam: (x, y, t) => { const n = Math.min(10, t * 6 % 16), u = x - 1; if (x % 3 === 1 && y > 12 - (2 + x * .6) && y <= 12) return true; const cy = 11 - Math.round(u * .85); return u >= 0 && u <= n && y === cy || (n >= 10 && ((x === 11 && y >= 2 && y <= 4) || (y === 2 && x >= 9 && x <= 11))); },
};
$$("[data-simge]").forEach(tv => { tv.width = tv.height = 130; tv.dataset.sabit = 1; const f = SIMGE[tv.dataset.simge]; canli(tv, (c, t) => { c.clearRect(0, 0, 130, 130); for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) { c.fillStyle = f(x, y, t) ? Y : "rgba(52,152,219,.07)"; c.fillRect(x * 10 + 1, y * 10 + 1, 8, 8); } }, 24); });

/* Deney: sunucu yükü. Rakamlar temsilîdir: yük = ziyaretçi / kapasite, yanıt süresi kuyruk gibi büyür */
let yapi = 0, oran = .45, yukG = 0, sonDurum = ""; const aralik = $(".kaydirici input"), ekran = $(".deney output");
const tr = (v, n) => v.toFixed(n).replace(".", ","), ziyaretci = () => Math.round(10 * 1000 ** oran), olcek = () => YAPILAR[yapi][2] === "bulut" ? 1 + Math.min(5, Math.floor(Math.max(0, ziyaretci() / YAPILAR[yapi][1] - .5) * 4)) : 1;
const yuk = () => ziyaretci() / (YAPILAR[yapi][1] * olcek()), yanit = r => 45 * (1 + 3 * r * r) / Math.max(.04, 1 - r * .9);
YAPILAR.forEach(([ad], i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = ad; b.onclick = () => { yapi = i; deneyYaz(); }; $(".deney-sec").append(b); });
aralik.oninput = () => { oran = +aralik.value; deneyYaz(); };
function deneyYaz() { const r = yuk(), n = ziyaretci(), d = r >= 1.1 ? "ÇÖKTÜ" : r > .6 ? "ZORLANIYOR" : "RAHAT"; $$(".deney-sec button").forEach((b, i) => b.setAttribute("aria-pressed", i === yapi)); $(".kaydirici b").textContent = `${n.toLocaleString("tr-TR")} kişi`; aralik.style.setProperty("--d", `${oran * 100}%`);
  $(".deney").classList.toggle("rezonans", d === "ÇÖKTÜ"); ekran.innerHTML = d === "ÇÖKTÜ" ? `<b>503</b><span>ÇÖKTÜ · yük %${Math.round(r * 100)}</span>` : `<b>${Math.round(yanit(r)).toLocaleString("tr-TR")} ms</b><span>${d} · yük %${Math.round(r * 100)}${olcek() > 1 ? ` · ${olcek()} sunucu` : ""}</span>`;
  if (d !== sonDurum && d === "ÇÖKTÜ") { kodYaz(`sunucu.cokme(${n}); // 503`); tel(70, .8); } if (d !== sonDurum && sonDurum === "ÇÖKTÜ") kodYaz(`sunucu.ayaga(); // tamam`); sonDurum = d; tekrar?.(); }
let tekrar, onceT = 0, birik = 0; const istek = [];
tekrar = canli($(".deney-alan canvas"), (c, t, W, H) => { const dt = Math.min(.05, t - onceT); onceT = t; const r = yuk(), cok = r >= 1.1; yukG += (Math.min(r, 1.3) - yukG) * (azHareket ? 1 : .05); c.clearRect(0, 0, W, H);
  const rx = W * .7, rw = Math.min(W * .2, 170), adet = YAPILAR[yapi][2] === "paylasimli" ? 1 : YAPILAR[yapi][2] === "vps" ? 2 : olcek(), uh = Math.min(46, H * .5 / Math.max(3, adet)), ry = H * .62 - adet * (uh + 8) / 2, kapi = rx - 14, sicak = sinir(yukG);
  // istekler: soldan akar, yük arttıkça kapıda kuyruk olur, çöküşte geri seker
  birik += dt * Math.min(70, 4 + ziyaretci() / 60); while (birik > 1 && istek.length < 260) { birik--; istek.push({ x: -10, y: H * .3 + Math.random() * H * .62, v: 140 + Math.random() * 120, s: 0 }); }
  for (let i = istek.length - 1; i >= 0; i--) { const q = istek[i]; if (q.s === 0) { const sira = sinir((yukG - .55) / .5), dur = kapi - (i % 40) * 6 * sira; q.x += q.v * dt * (q.x > dur - 4 ? .08 + (1 - sira) * .9 : 1); q.y += (ry + ((i * 7) % Math.max(1, adet * (uh + 8))) - q.y) * sinir((q.x - rx * .55) / (rx * .45)) * .08; if (q.x >= kapi - 2) { if (cok && Math.random() < .7) { q.s = 2; q.v = -160 - Math.random() * 80; } else q.s = 1; } } else if (q.s === 1) { q.x += 260 * dt; if (q.x > rx + 6) { istek.splice(i, 1); continue; } } else { q.x += q.v * dt; q.y += Math.sin(i) * 40 * dt; if (q.x < -10) { istek.splice(i, 1); continue; } }
    c.fillStyle = q.s === 2 ? R : sicak > .85 && q.x > kapi - 60 ? "rgba(255,150,120,.9)" : Y; c.fillRect(q.x - 2.5, q.y - 2.5, 5, 5); if (q.s === 2 && ((i + Math.floor(t * 4)) % 9 === 0)) { c.font = '400 10px "Martian Mono",monospace'; c.fillText("503", q.x + 6, q.y + 3); } }
  // sunucu rafı: ısındıkça kızarır, LED'ler hızlanır
  for (let k = 0; k < adet; k++) { const y = ry + k * (uh + 8), yeniK = YAPILAR[yapi][2] === "bulut" && k > 0, titre = cok && !azHareket ? (Math.random() - .5) * 4 : 0, kr = Math.round(18 + (120 - 18) * sicak), kg = Math.round(31 + (40 - 31) * sicak), kb = Math.round(56 + (40 - 56) * sicak);
    c.fillStyle = `rgb(${kr},${kg},${kb})`; c.strokeStyle = cok ? R : yeniK ? "#2EC4E6" : Y; c.lineWidth = 1.5; c.beginPath(); c.roundRect(rx + titre, y, rw, uh, 6); c.fill(); c.stroke();
    for (let l = 0; l < 3; l++) { c.fillStyle = cok ? (t * 6 % 1 < .5 ? R : "#501512") : (t * (2 + sicak * 10) + l * .7 + k) % 1 < .5 ? (yeniK ? "#2EC4E6" : Y) : "rgba(52,152,219,.2)"; c.fillRect(rx + rw - 16 - l * 11 + titre, y + uh / 2 - 3, 6, 6); }
    c.fillStyle = "rgba(234,242,251,.55)"; c.font = '400 10px "Martian Mono",monospace'; c.fillText(YAPILAR[yapi][2] === "paylasimli" ? "paylaşımlı · 40 site" : yeniK ? `bulut-0${k + 1} (otomatik)` : `${YAPILAR[yapi][2] === "vps" ? "vps" : "bulut"}-0${k + 1}`, rx + 12 + titre, y + uh / 2 + 4); }
  // ısı çubuğu
  const by = ry + adet * (uh + 8) + 6; c.fillStyle = "rgba(52,152,219,.15)"; c.fillRect(rx, by, rw, 6); c.fillStyle = sicak > .85 ? R : sicak > .6 ? "#ffb48a" : Y; c.fillRect(rx, by, rw * sinir(yukG / 1.1), 6); });
deneyYaz();

canli($(".tunel"), (c, t, W, H) => { c.clearRect(0, 0, W, H); const X = W / 2, Z = H * .46; c.strokeStyle = K; c.lineWidth = 1; for (let i = 0; i < 26; i++) { const s = ((i + t * 1.1) % 26) / 26, r = s ** 1.7 * Math.hypot(W, H) * .56; c.globalAlpha = .12 + .45 * (1 - s); c.beginPath(); for (let k = 0; k <= 120; k++) { const a = k / 120 * 6.283, q = r * (1 + .035 * Math.sin(a * 9 + t * 1.4 + i * .5) * Math.sin(a * 2 - t * .6)); c[k ? "lineTo" : "moveTo"](X + Math.cos(a) * q * 1.25, Z + Math.sin(a) * q * .8); } c.stroke(); } c.globalAlpha = 1; });

/* Kaydırma */
const bolumler = $$("main > section"), linkler = $$(".sekmeler a"), kartlar = $$(".kart"), yazilar = $$(".cerceve article"), kelimeler = $$(".cumle > span:not(.gizli)"), goruldu = new Set(); let simdi = -1, adim = -1;
const ilerle = el => { const r = el.getBoundingClientRect(); return sinir(-r.top / (r.height - innerHeight)); };
function kaydir() { const vh = innerHeight; let i = 0; bolumler.forEach((b, k) => { if (b.getBoundingClientRect().top < vh * .45) i = k; }); const id = bolumler[i].dataset.sekme || bolumler[i].id, no = linkler.findIndex(a => a.hash === "#" + id), l = linkler[no], grup = bolumler.filter(b => (b.dataset.sekme || b.id) === id), ust = grup[0].getBoundingClientRect().top, alt = grup.at(-1).getBoundingClientRect().bottom;
  $(".ilerleme").style.width = `${l.offsetLeft + l.offsetWidth * sinir((vh * .45 - ust) / (alt - ust - vh * .55))}px`;
  if (i !== simdi) { simdi = i; linkler.forEach((a, k) => { a.classList.toggle("gecti", k <= no); k === no ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); }); const k = bolumler[i].dataset.kod; if (!goruldu.has(k)) { goruldu.add(k); kodYaz(KOD[k]); } }
  const orta = bolumler.find(b => { const q = b.getBoundingClientRect(); return q.top < vh - 50 && q.bottom > vh - 50; }); document.body.classList.toggle("dok-koyu", !!orta && /yanki|son\b/.test(orta.className));
  if (azHareket) return;
  const c = $(".cumle").getBoundingClientRect(), p = sinir((vh * .82 - c.top) / (c.height + vh * .3)) * kelimeler.length; kelimeler.forEach((k, n) => { k.style.opacity = .13 + .87 * sinir(p - n); });
  sorunP = ilerle($(".sorun")); const yeni = Math.min(2, Math.floor(sorunP * 3)); $(".cerceve").style.setProperty("--p", sorunP); if (yeni !== adim) { adim = yeni; yazilar.forEach((a, k) => a.classList.toggle("on", k === yeni)); const h = $("h3", yazilar[yeni]); h._m ??= h.textContent; h.setAttribute("aria-label", h._m); coz(h, h._m, 620); }
  kartlar.forEach((k, n) => { const s = kartlar[n + 1]; if (s) k.style.setProperty("--o", sinir(1 - (s.getBoundingClientRect().top - k.getBoundingClientRect().top - 84) / (k.offsetHeight - 84)) * .6); }); 
  const pp = ilerle($(".platform")); $(".platform").style.setProperty("--m", 1 - sinir((pp - .3) / .2)); }
addEventListener("scroll", kaydir, { passive: true }); addEventListener("resize", kaydir); document.fonts.ready.then(kaydir); kaydir();
{ const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("gor"); o.unobserve(e.target); } }), { threshold: .4 }); $$(".makara").forEach(m => o.observe(m)); }
