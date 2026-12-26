import * as THREE from 'three';
import { bedenKur, deri, bakisKur, zar, damp } from '../beden.js';

const { sin, cos, max, abs, PI } = Math;
const IKI = [['L', 1], ['R', -1]];

// Ortak iskele: yükle, nefes al, bak, eylemi yumuşakça aç. `oynat(b, t, ac, sn, faz)` türün kendi hareketi.
function canli({ kamera, veri, ses }, c) {
  const b = bedenKur(veri, deri(c.deri)), bak = bakisKur(b.gozler, kamera, c.bakis);
  b.ag.position.set(...(c.yer || [0, 0, 0]));
  let ac = 0, hedef = 0, faz = 0, sesler = null;
  const oynat = c.kur ? c.kur(b, ses) : c.oynat;
  return {
    nesne: b.nesne, yaricap: c.yaricap, durus: c.durus || [.06, -.55, 0], zemin: c.zemin, zemin2: c.zemin2 || c.zemin, isik: c.isik,
    eylem: { ac: c.ac, kapat: c.kapat, not: c.not, degistir: a => { hedef = a ? 1 : 0; } },
    sesVer(a) { sesler?.dur(.4); sesler = (a && c.sesAc?.(ses)) || null; },
    guncelle(sn, t) {
      ac = damp(ac, hedef, c.gecis || 2.2, sn);
      const e = faz; faz += sn * (c.hiz || 4) * ac;
      if (c.vurus && ac > .5 && Math.floor(e / PI) !== Math.floor(faz / PI)) c.vurus(ses);
      oynat(b, t, ac, sn, faz);
      bak(sn);
      return true;
    },
  };
}
// Ayakta duran insansıların kıpırtısı ve yürüyüşü
function ayakta(k, t, { bas = 1, kol = 1 } = {}) {
  const n = sin(t * 1.2);
  k.gogus.scale.set(1 + n * .008, 1, 1 + n * .018); k.gogus.rotation.set(n * .012, sin(t * .4) * .03, 0);
  k.boyun.rotation.set(sin(t * .5) * .04, sin(t * .37) * .12 * bas, 0); k.bas.rotation.set(sin(t * .5 + 1) * .05, sin(t * .37 + .4) * .18 * bas, sin(t * .29) * .06);
  for (const [y, x] of IKI) { k['kol' + y].rotation.set(sin(t * .8 + x) * .03 * kol, 0, x * (.02 + n * .012)); k['onkol' + y].rotation.set(sin(t * .8 + x + .6) * .04 * kol, 0, 0); k['el' + y].rotation.set(sin(t * .9 + x) * .08 * kol, 0, 0); }
}
function yuru(k, f, a, g = .42) {
  for (const [y, x] of IKI) { const s = sin(f + (x > 0 ? 0 : PI)), c = max(0, cos(f + (x > 0 ? 0 : PI)));
    k['but' + y].rotation.x = -s * g * a - c * .18 * a; k['baldir' + y].rotation.x = c * .85 * a + .04 * a; k['ayak' + y].rotation.x = (s * .25 - c * .25) * a;
    k['kol' + y].rotation.x += s * g * .8 * a; k['onkol' + y].rotation.x -= (.25 + .2 * max(0, -s)) * a; }
  k.kok.position.y = k.kok.userData.ev.y - abs(sin(f)) * .02 * a; k.kok.rotation.y = sin(f) * .07 * a; k.gogus.rotation.y -= sin(f) * .12 * a;
}
// Dört ayaklı adım: ön/arka bacak kemikleri on1L…, ar1L…
function dort(k, f, a, g = .3, ad = ['on', 'ar']) {
  [[ad[0], 'L', 0], [ad[1], 'R', .5], [ad[0], 'R', PI], [ad[1], 'L', PI + .5]].forEach(([u, y, o]) => { const s = sin(f + o), c = max(0, cos(f + o)) * a; k[u + '1' + y].rotation.x = -s * g * a - c * .12; k[u + '2' + y].rotation.x = c * .7; k[u + '3' + y].rotation.x = -c * .3 + s * g * .7 * a; });
}
const gok = (x, y, ic, dis, ...d) => `radial-gradient(56vmax 40vmax at ${x}% ${y}%,${ic} 0,${dis} 26%,transparent 66%),linear-gradient(${d.join()})`;
const adim = s => s.gum({ guc: .45, f0: 85, f1: 40, sure: .09, hisir: .25 });

export const strider = o => canli(o, { yaricap: 1.32, yer: [0, -.1, -.05], durus: [.03, -.7, 0], deri: { puruz: .65, gozenek: 80, parlak: 0 },
  zemin: gok(76, 24, '#f7f0d2', '#c9d39a', '#4f7f8c 0', '#93b39a 46%', '#6b8757 68%', '#2a3a2a 90%', '#1c281f'), zemin2: gok(70, 28, '#fff2cf', '#e2c98a', '#6a7f9c 0', '#c0a98a 48%', '#75754f 70%', '#2c3222'),
  isik: { renk: '#fff4da', arka: '#bfe6ff' }, ac: 'Yürüt', kapat: 'Durdur', not: 'Ağaçların boyunu geçerlerdi. Kemikleri o kadar inceydi ki düşmek ölmek demekti.', hiz: 2.1, vurus: adim,
  oynat({ k }, t, ac, sn, f) { dort(k, f, ac, .24); k.kok.position.y = k.kok.userData.ev.y + sin(t * .9) * .008 - abs(sin(f)) * .02 * ac; k.boyun.rotation.set(sin(t * .5) * .07 + sin(f * 2) * .05 * ac, sin(t * .3) * .16, 0); k.boyun2.rotation.set(sin(t * .5 + .6) * .08 - sin(f * 2) * .05 * ac, sin(t * .3 + .4) * .16, 0); k.bas.rotation.set(sin(t * .5 + 1.4) * .08, sin(t * .3 + .8) * .22, sin(t * .23) * .08); } });

export const yilan = o => canli(o, { yaricap: 1.2, yer: [0, .08, 0], durus: [.16, -.4, 0], deri: { puruz: .38, gozenek: 60, parlak: .6 },
  zemin: gok(24, 26, '#e7b887', '#a56a4c', '#4a2c34 0', '#7a4a3c 50%', '#3b2226 80%', '#1c1014'), zemin2: gok(50, 34, '#d8d48a', '#7f8c4a', '#26321f 0', '#4a5a34 52%', '#1b2316'),
  isik: { renk: '#ffe9cc', arka: '#ffc48a' }, ac: 'Doğrult', kapat: 'Çöktür', not: 'Toprağın altından çıkıp kıvrım kıvrım gökdelenlerde yaşayan bir uygarlık kurdular.', sesAc: s => { const u = s.vizilti({ orta: 3600, vurus: 7 }); u.guc(.1, .4); return u; },
  oynat({ k }, t, ac) { ['g1', 'g2', 'g3', 'boyun'].forEach((n, i) => k[n].rotation.set(sin(t * .8 - i * .7) * .05 + (i < 2 ? .1 : -.1) * (1 - ac), 0, sin(t * (.6 + ac * .5) - i * .8) * (.05 + .13 * ac))); k.kok.scale.setScalar(1 + sin(t * 1.1) * .008); k.bas.rotation.set(sin(t * .8 - 3) * .05, sin(t * .5) * .2, -sin(t * (.6 + ac * .5) - 3) * .2 * ac);
    for (const [y, x] of IKI) { k['kol' + y].rotation.set(sin(t * .7 + x) * .08 - ac * .5, 0, x * ac * .35); k['onkol' + y].rotation.x = sin(t * .7 + x + 1) * .1 - ac * .3; k['el' + y].rotation.x = sin(t * 1.4 + x) * .15; } } });

export const lopsider = o => canli(o, { yaricap: 1.56, yer: [0, .15, .1], durus: [.62, -.42, 0], deri: { puruz: .55, gozenek: 50, kabart: .8, parlak: .25 },
  zemin: gok(50, 16, '#ffd1a0', '#cf7a58', '#8a3f3a 0', '#a85a44 44%', '#553034 74%', '#241519'), zemin2: gok(50, 20, '#ffe2b0', '#d9964c', '#7a4632 0', '#b0703f 46%', '#4a2c26 76%', '#1f1412'),
  isik: { renk: '#ffe6cc', arka: '#ff9f7a' }, ac: 'Süründür', kapat: 'Dinlendir', not: 'Bir kum tanesinin bile ağır geldiği dünyada yüzleri dil balığınınki gibi kaydı.', hiz: 3, vurus: s => s.gum({ guc: .35, f0: 60, f1: 34, hisir: .3 }),
  oynat({ k }, t, ac, sn, f) { k.gogus.scale.set(1, 1 + sin(t * 1.3) * .05, 1); k.kok.scale.set(1, 1 + sin(t * 1.3 - .5) * .04, 1); [['k1', 1, 0], ['k2', -1, PI], ['k3', 1, PI], ['k4', -1, 0]].forEach(([n, x, o]) => { const s = sin(f + o), c = max(0, cos(f + o)) * ac; k[n + 'a'].rotation.set(0, x * s * .32 * ac, x * c * .28); k[n + 'b'].rotation.set(0, x * s * .25 * ac, -x * c * .3 + sin(t * .8 + o) * .03); }); k.kok.position.z = k.kok.userData.ev.z + sin(f * 2) * .03 * ac; k.bas.rotation.set(sin(t * .6) * .06 - ac * .08, sin(t * .4) * .1, sin(t * .5) * .06); } });

export const kemikkiran = o => canli(o, { yaricap: 1.24, yer: [0, .12, -.05], durus: [.04, -.62, 0], deri: { puruz: .6, gozenek: 55, kabart: .9, parlak: .1 },
  zemin: gok(28, 22, '#e9d3a2', '#a58a62', '#5d6660 0', '#8a8060 48%', '#4c4434 76%', '#211d18'), zemin2: gok(40, 30, '#e09a6a', '#8f4030', '#3a2024 0', '#6a3028 50%', '#1d1012'),
  isik: { renk: '#fff0d4', arka: '#ffcf9a' }, ac: 'Gagasını vur', kapat: 'Sakinleştir', not: 'Leşle beslenen devler. Kokuşmuş bir saltanat kurdular, uzun sürmedi.', hiz: 5,
  vurus: s => s.cal('metal', { guc: .55, hiz: .6 }),
  oynat({ k }, t, ac, sn, f) { ayakta(k, t); const c = max(0, sin(f)); k.cene.rotation.x = .05 + sin(t * 1.2) * .02 + c * .42 * ac; k.boyun.rotation.x -= (.2 + sin(f) * .16) * ac; k.bas.rotation.x += (-.1 + sin(f + .5) * .18) * ac; k.gogus.rotation.x -= .1 * ac; for (const [y, x] of IKI) { k['kol' + y].rotation.set(-.35 * ac, 0, x * (.5 * ac + .03 * sin(f))); k['onkol' + y].rotation.x -= .5 * ac; } } });

const halkaU = () => ({ zaman: { value: 0 }, guc: { value: 0 } });
export const korHalk = o => canli(o, { yaricap: 1.18, yer: [0, .08, -.1], durus: [.06, -.62, 0], deri: { puruz: .42, gozenek: 70, parlak: .5, sizmaGuc: .9 },
  zemin: gok(70, 20, '#6f7f92', '#3c4a5e', '#1c2430 0', '#2c3440 52%', '#171a22 82%', '#0d0f14'), zemin2: gok(50, 36, '#3f8f8f', '#1f4a55', '#0d1a22 0', '#143038 50%', '#080f14'),
  isik: { renk: '#e6eeff', guc: 2.4, arka: '#8fc7ff', arkaGuc: 3 }, ac: 'Ses gönder', kapat: 'Sustur', not: 'Karanlıkta görmenin anlamı kalmadı. Mağarayı bağırarak çizdiler.', hiz: 2.4,
  vurus: s => { s.gum({ guc: .35, f0: 1900, f1: 900, sure: .05 }); setTimeout(() => s.gum({ guc: .12, f0: 1700, f1: 850, sure: .05 }), 260); },
  kur(b) { const u = halkaU(); // ağızdan yayılan ses halkaları
    const m = new THREE.Mesh(new THREE.ConeGeometry(.85, 1.5, 64, 40, true).translate(0, -.75, 0).rotateX(-PI / 2), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float d;void main(){d=position.z/1.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float zaman,guc;varying float d;void main(){float h=pow(.5+.5*sin(d*34.-zaman*2.),10.);gl_FragColor=vec4(.45,.95,1.,h*guc*(1.-d)*.7);}' })); m.position.set(0, -.12, .28); b.k.bas.add(m);
    return ({ k }, t, ac, sn, f) => { ayakta(k, t, { bas: 1.6 }); u.zaman.value = f * 2; u.guc.value = ac; m.visible = ac > .01; k.bas.rotation.y += sin(t * 1.1) * .2 * ac; k.boyun.rotation.x -= .12 * ac; for (const [y, x] of IKI) { k['kol' + y].rotation.set(sin(t * .7 + x) * .12 - .1, x * sin(t * .5) * .1, 0); k['el' + y].rotation.set(sin(t * 1.6 + x) * .22, 0, x * sin(t * 1.1) * .1); } k.gogus.rotation.x += .06; }; } });

export const yuzucu = o => canli(o, { yaricap: 1.16, yer: [0, 0, .05], durus: [.22, -.85, 0], deri: { puruz: .28, gozenek: 60, kabart: .3, parlak: .9, sizmaGuc: .2 },
  zemin: gok(40, 4, '#d8f3dc', '#5fb0a8', '#2f8f9a 0', '#1c6478 44%', '#123c56 74%', '#0a1f33'), zemin2: gok(50, 6, '#c9f0f0', '#3f98b0', '#1f7090 0', '#14506f 46%', '#0b2b45 78%', '#061726'),
  isik: { renk: '#e6fff4', arka: '#7fe0ff', arkaGuc: 3 }, ac: 'Yüzdür', kapat: 'Süzül', not: 'Akılları gitti, denizleri kaldı. Çok sonra torunları orada uygarlık kurdu.', hiz: 5, sesAc: s => { const u = s.vizilti({ orta: 420, vurus: 1.6 }); u.guc(.28, .6); return u; },
  oynat(b, t, ac, sn, f) { const { k } = b, g = .06 + ac * .24, w = f + t * 1.1; ['k1', 'k2', 'k3'].forEach((n, i) => k[n].rotation.set(sin(w - i * .8) * g * (1 + i * .35), 0, 0)); k.gogus.rotation.set(-sin(w + .8) * g * .3, sin(t * .5) * .1, 0); k.bas.rotation.set(sin(w + .8) * g * .25 - .06, sin(t * .5 + .3) * .2, sin(t * .3) * .08); for (const [y, x] of IKI) { k['kol' + y].rotation.set(0, x * sin(w * .5 + 1) * (.06 + ac * .2), x * (sin(w * .5) * (.1 + ac * .3) - .1)); k['el' + y].rotation.z = x * sin(w * .5 - .8) * (.1 + ac * .3); } b.ag.position.y = sin(t * .8) * .035; b.ag.rotation.z = sin(t * .45) * .08; } });

export const elCirpan = o => canli(o, { yaricap: 1.42, yer: [0, -.08, 0], durus: [.03, -.3, 0], deri: { puruz: .62, gozenek: 80, parlak: 0 },
  zemin: gok(22, 26, '#fff0b8', '#a7c77a', '#3f8a7a 0', '#7fae72 48%', '#4a6b3c 74%', '#1f3020'), zemin2: gok(70, 26, '#ffe0a0', '#ef9a62', '#8a4a6a 0', '#d07a5a 46%', '#5a3a4a 74%', '#241a26'),
  isik: { renk: '#fff3d0', arka: '#ffe1a0' }, ac: 'Konuştur', kapat: 'Sustur', not: 'Uçmayı bıraktılar. Kanatları artık birbirlerine el sallamaya yarıyordu.', hiz: 7, vurus: s => s.cal('savrulma', { guc: .28, hiz: 1.3 }),
  kur(b) { const t = document.createElement('canvas'); t.width = 256; t.height = 256; const c = t.getContext('2d'); ['#e8a33a', '#d8542f', '#f3d9a0', '#2f6a78', '#d8542f', '#5a2434'].forEach((r, i) => { c.fillStyle = r; c.fillRect(0, i * 43, 256, 44); }); for (let i = 0; i < 9; i++) { c.fillStyle = '#1d2a3a'; c.beginPath(); c.arc(14 + i * 28, 172, 10, 0, 7); c.fill(); c.fillStyle = '#f3d9a0'; c.beginPath(); c.arc(14 + i * 28, 172, 4.5, 0, 7); c.fill(); }
    const d = new THREE.CanvasTexture(t); d.colorSpace = THREE.SRGBColorSpace; d.wrapS = THREE.RepeatWrapping; d.repeat.set(1 / 3, -1); d.offset.y = 1; const M = new THREE.MeshStandardMaterial({ map: d, side: THREE.DoubleSide, roughness: .7, emissive: '#ffffff', emissiveMap: d, emissiveIntensity: .12 });
    b.nesne.updateMatrixWorld(true); const V = new THREE.Vector3(), al = n => b.nesne.worldToLocal(b.nokta[n].getWorldPosition(V)); let dal = 0;
    const Z = IKI.map(([y]) => { const K = Array.from({ length: 4 }, () => Array.from({ length: 9 }, () => new THREE.Vector3())), a = new THREE.Vector3(); const z = zar(() => { a.copy(al('b' + y)); for (let i = 0; i < 4; i++) { const u = al(`p${i}${y}`).clone(); K[i].forEach((h, j) => { h.lerpVectors(a, u, j / 8); h.z += sin(j / 8 * PI) * .05 + sin(dal * 1.3 + i + j * .5) * .012 * j / 8; }); } return K; }, M, 6); b.nesne.add(z); return z; });
    return ({ k }, t, ac, sn, f) => { dal = t * 3; ayakta(k, t); for (const [y, x] of IKI) { const s = sin(f + (x > 0 ? 0 : .9)), g = sin(t * .8 + x); k['kol' + y].rotation.set(0, x * -.15 * s * ac, x * (.05 * g - .22 * (1 - ac) + .3 * s * ac)); k['onkol' + y].rotation.set(s * .2 * ac, 0, x * (.06 * g + .4 * s * ac)); k['el' + y].rotation.set(cos(f) * .3 * ac, x * .3 * cos(f) * ac, x * (.08 * g - .3 * (1 - ac) + sin(f - .8) * .5 * ac)); } k.bas.rotation.z += sin(f * .5) * .16 * ac; b.nesne.updateMatrixWorld(true); Z.forEach(z => z.guncelle()); }; } });

export const parmakBalikcisi = o => canli(o, { yaricap: 1.2, yer: [0, .08, -.2], durus: [.04, -.82, 0], deri: { puruz: .45, gozenek: 60, parlak: .5 },
  zemin: gok(78, 22, '#fff1cf', '#f0b98a', '#5b8fa8 0', '#c9a98f 42%', '#3f7a86 58%', '#1b4152 84%', '#102a38'), zemin2: gok(78, 34, '#ffd9a0', '#e8865a', '#4a5a86 0', '#c07a6a 42%', '#2f5a72 58%', '#132f42 86%'),
  isik: { renk: '#fff0d6', arka: '#9fe0ff' }, ac: 'Avlat', kapat: 'Beklet', not: 'Tek parmak olta, uzun çene kapan. Takımadalarda sabırla beklediler.', gecis: 3, hiz: 2.6, vurus: s => s.cal('savrulma', { guc: .3, hiz: 1.7 }),
  oynat({ k }, t, ac, sn, f) { ayakta(k, t); const v = max(0, sin(f)) ** 4 * ac, w = max(0, sin(f - .5)) ** 3 * ac; k.gogus.rotation.x += .1 + v * .3; k.boyun.rotation.x += v * .3 - .05; k.cene.rotation.x = .03 + max(0, sin(f + .5)) ** 2 * .4 * ac + max(0, sin(t * .9)) ** 14 * .16; k.bas.rotation.x -= v * .25; for (const [y, x] of IKI) { const q = x > 0 ? v : w; k['kol' + y].rotation.x = -.1 - q * .5 + .15 * ac; k['onkol' + y].rotation.x = sin(t * .8 + x) * .05 + .25 * ac - q * .7; k['kanca' + y].rotation.x = sin(t * 1.1 + x) * .08 + q * .5; } } });

export const bocekyiyen = o => canli(o, { yaricap: 1.06, yer: [0, .22, -.15], durus: [.1, -.75, 0], deri: { puruz: .6, gozenek: 50, kabart: .8, parlak: .2 },
  zemin: gok(72, 26, '#ffe6b0', '#dba05c', '#a8623a 0', '#c98a4c 46%', '#7a4a2c 72%', '#33201a'), isik: { renk: '#ffeccb', arka: '#ffc27a' }, ac: 'Yuvayı deştir', kapat: 'Durdur', not: 'Karınca yuvası deşmek için evrilen yüz, torunlarına bir uygarlığın yüzü oldu.', hiz: 5, vurus: s => s.gum({ guc: .3, f0: 120, f1: 60, sure: .06, hisir: .5 }),
  oynat({ k }, t, ac, sn, f) { ayakta(k, t); k.gogus.rotation.x += .16 * ac; k.bas.rotation.x += .1 * ac; for (const [y, x] of IKI) { const s = sin(f + (x > 0 ? 0 : PI)); k['kol' + y].rotation.set((-.45 + s * .4) * ac, 0, x * .03); k['onkol' + y].rotation.x = (s * .45 - .2) * ac + sin(t * .8 + x) * .04; k['el' + y].rotation.x = s * .4 * ac; } const d = .32 + .68 * max(ac * (.5 + .5 * sin(f * .8)), max(0, sin(t * .8)) ** 10); k.dil.scale.set(1, d, d); k.dil.rotation.set(sin(t * 3) * .12, sin(t * 2.3) * .25, 0); } });

export const bocekYuzlu = o => canli(o, { yaricap: 1.18, yer: [0, .06, 0], durus: [.03, -.5, 0], deri: { puruz: .5, gozenek: 80, parlak: .3 },
  zemin: gok(26, 24, '#ffe3b8', '#d99a7a', '#6a4a7a 0', '#a86a72 48%', '#4f3450 76%', '#231a2a'), zemin2: gok(60, 28, '#ffd98a', '#d9893a', '#5a3a5a 0', '#a85a3a 48%', '#3a2030'),
  isik: { renk: '#fff0da', arka: '#ffb0c0' }, ac: 'Selam verdir', kapat: 'Doğrult', not: 'Qu’dan sonra gökten bir istila daha gördüler. O günden beri yıldızlara güvenmediler.', hiz: 6, vurus: s => s.gum({ guc: .22, f0: 700, f1: 420, sure: .03 }),
  oynat({ k }, t, ac, sn, f) { ayakta(k, t); k.gogus.rotation.x += .32 * ac; k.bas.rotation.x += .12 * ac; for (const [y, x] of IKI) { k['cene' + y].rotation.set(0, x * (.05 + sin(t * 2.1) * .03 + max(0, sin(f)) * .34 * ac), x * .06 * ac); k['kol' + y].rotation.set(-.15 * ac, 0, x * .55 * ac); k['onkol' + y].rotation.set(sin(t * .8 + x) * .04, x * .7 * ac, 0); k['el' + y].rotation.x = -.35 * ac + sin(t + x) * .08; } } });

export const katilHalk = o => canli(o, { yaricap: 1.2, yer: [0, .04, 0], durus: [.02, -.45, 0], deri: { puruz: .62, gozenek: 90, kabart: .8, parlak: .1 },
  zemin: gok(74, 34, '#ffe0a0', '#e89a52', '#5a7a92 0', '#d9a26a 42%', '#a85c3a 62%', '#5a2f26 82%', '#2a1816'), zemin2: gok(74, 44, '#ffc070', '#d8562c', '#3a2a4a 0', '#a84a3a 46%', '#5a2526 72%', '#1f1014'),
  isik: { renk: '#ffe8c4', guc: 3.4, arka: '#ffae6a' }, ac: 'Kükret', kapat: 'Sakinleştir', not: 'Av kovalarken akıllandılar. Şehirleri sürülerin peşinden göçerdi.', gecis: 3.5,
  sesAc: s => { const u = s.ugultu({ teller: [['sawtooth', 62, .6], ['sawtooth', 65.5, .5], ['square', 31, .3]], suz: 420, titre: [19, .45] }); u.guc(.6, .12); setTimeout(() => u.guc(0, .5), 1300); return u; },
  oynat({ k }, t, ac) { ayakta(k, t, { bas: 1 - ac * .7 }); const s = sin(t * 26) * .012 * ac; k.gogus.rotation.x -= .12 * ac; k.boyun.rotation.x += .25 * ac + s; k.bas.rotation.x -= .32 * ac - s; for (const [y, x] of IKI) { k['kol' + y].rotation.set(-.35 * ac, 0, x * .55 * ac); k['onkol' + y].rotation.x -= .75 * ac; k['el' + y].rotation.x = -.4 * ac + s * 4; k['but' + y].rotation.set(0, 0, x * .12 * ac); } } });

export const saurosapien = o => canli(o, { yaricap: 1.14, yer: [0, .1, .12], durus: [.05, -.78, 0], deri: { puruz: .48, gozenek: 46, kabart: 1.2, parlak: .3, sizmaGuc: .2 },
  zemin: gok(24, 22, '#fdf6c4', '#b7cf7c', '#3d8a86 0', '#8fb06a 46%', '#5a6b34 70%', '#23301c'), isik: { renk: '#fff6d6', arka: '#c8f0a0' }, ac: 'Yürüt', kapat: 'Durdur', not: 'İnsanlar otlarken onlar düşünmeyi öğrendi. Bir gün çobanlarının fosillerini kazıp buldular.', hiz: 4.6, vurus: adim,
  oynat({ k }, t, ac, sn, f) { ayakta(k, t); yuru(k, f, ac, .4); for (let i = 0; i < 4; i++) k['q' + i].rotation.set(sin(t * .7 - i * .6) * .04, sin(t * .9 - i * .7) * .12 + sin(f - i * .6) * .16 * ac, 0); k.cene.rotation.x = max(0, sin(t * .7)) ** 10 * .3; } });

export const simbiyot = o => canli(o, { yaricap: 1.14, yer: [0, .1, -.12], durus: [.06, -.7, 0], deri: { puruz: .58, gozenek: 48, kabart: .9, parlak: .15 },
  zemin: gok(70, 24, '#f3dcc8', '#b99a98', '#6a6a86 0', '#9a8088 48%', '#54444e 74%', '#251d26'), isik: { renk: '#fff0e2', arka: '#d0c0ff' }, ac: 'Sürdür', kapat: 'Durdur', not: 'Bir zamanlar parazittiler. Sonra konaklarını giysi gibi değiştiren bir halk oldular.', hiz: 3.6, vurus: adim,
  oynat({ k }, t, ac, sn, f) { dort(k, f, ac, .32); const n = sin(t * 1.1); k.gogus.scale.setScalar(1 + n * .012); k.kok.position.y = k.kok.userData.ev.y - abs(sin(f)) * .02 * ac; k.kok.rotation.z = sin(f) * .04 * ac; k.kafa.rotation.set(.12 + sin(t * .6) * .08 - ac * .1, sin(t * .4) * .1, sin(t * .3) * .1); k.surucu.rotation.set(sin(t * .7) * .04 + ac * .1, sin(t * .45) * .1, -sin(f) * .06 * ac); k.bas.rotation.set(sin(t * .7 + 1) * .05 - ac * .1, sin(t * .45 + .5) * .3, sin(t * .35) * .1); } });

export const moduler = o => canli(o, { yaricap: 1.14, yer: [0, .06, 0], durus: [.1, -.2, 0], deri: { puruz: .34, gozenek: 55, kabart: .7, parlak: .8, sizmaGuc: .7 }, bakis: { sinir: .5 },
  zemin: gok(30, 26, '#ffe0c0', '#e0987a', '#5a7a8a 0', '#b98a80 48%', '#6a4450 74%', '#2c1c26'), zemin2: gok(50, 40, '#ffc7a8', '#b85a5a', '#5a2a44 0', '#8a3f4a 52%', '#2a1220'), isik: { renk: '#fff0e4', arka: '#ff9fb0' },
  ac: 'Parçaları aç', kapat: 'Birleştir', not: 'Kolonilerin çilesinden en uyumlu halk doğdu: Her parça bir kişi, bütün bir toplum.', sesAc: s => { const u = s.ugultu({ teller: [['sine', 131, .3], ['sine', 165, .25], ['sine', 196, .25], ['triangle', 262, .08]], suz: 700, titre: [1.1, .3] }); u.guc(.28, .8); return u; },
  oynat({ k }, t, ac) { k.govde.rotation.set(sin(t * .5) * .05, 0, sin(t * .6) * .06); k.ust.rotation.set(sin(t * .5 - .7) * .08, 0, sin(t * .6 - .7) * .09); for (let i = 0; i < 17; i++) { const m = k['m' + i], e = m.userData.ev, a = i * 2.4, u = .2 * ac * (1 + .3 * sin(t * 1.3 + i)) + .015 * sin(t * 1.1 + i * 1.7); m.position.set(e.x + sin(a) * u, e.y + sin(t * .9 + i) * .03 * ac, e.z + cos(a) * u); m.rotation.set(sin(t * .8 + i) * .1, sin(t * .6 + i * 1.3) * (.08 + .2 * ac), sin(t * .7 + i * .8) * .1); } } });

export const yelken = o => canli(o, { yaricap: 1.34, yer: [0, -.06, 0], durus: [.1, -.95, 0], deri: { puruz: .4, gozenek: 50, parlak: .5 },
  zemin: gok(26, 28, '#fff3d0', '#f0c79a', '#4f94b0 0', '#a9c4bd 44%', '#2f7f90 60%', '#175066 84%', '#0f3346'), zemin2: gok(26, 34, '#ffe7b8', '#f2a878', '#3a78a0 0', '#c9b09a 44%', '#25708a 60%', '#114058 86%'), isik: { renk: '#fff4dc', arka: '#a8e8ff' },
  ac: 'Yelken açtır', kapat: 'Yelken indirt', not: 'Rüzgârla yol alan, durmadan savaşan denizciler. Kaptan da gemi de aynı kişiydi.', sesAc: s => { const u = s.vizilti({ orta: 700, vurus: .7 }); u.guc(.24, .8); s.cal('savrulma', { guc: .4, hiz: .6 }); return u; },
  kur(b) { const M = new THREE.MeshPhysicalMaterial({ color: '#b5422c', side: THREE.DoubleSide, roughness: .6, emissive: '#d0502a', emissiveIntensity: .14 }), V = new THREE.Vector3(), a = new THREE.Vector3(), c = new THREE.Vector3(), al = n => b.nesne.worldToLocal(b.nokta[n].getWorldPosition(V)); let A = .12, T = 0;
    b.nesne.updateMatrixWorld(true); const K = Array.from({ length: 4 }, () => Array.from({ length: 13 }, () => new THREE.Vector3()));
    const f = () => { const u = al('bum').clone(), t0 = al('d0').clone(), t3 = al('d3').clone(); for (let i = 0; i < 4; i++) { a.copy(al('d' + i)); const h = i / 3; c.lerpVectors(u, t3, h ** .9); c.lerp(a, 1 - (.14 + .86 * A)); if (i) c.y += (1 - h) * .05; K[i].forEach((p, j) => { const q = j / 12; p.lerpVectors(a, c, q); p.x += sin(q * PI) * (.24 * A + .03) * (1 - h * .5) + sin(T * 5 - q * 6 + i) * .012 * q; }); } return K; };
    const z = zar(f, M, 8); b.nesne.add(z);
    return ({ k }, t, ac) => { A = .12 + .88 * ac; T = t; b.ag.rotation.set(sin(t * 1.1) * .05, 0, -sin(t * .8) * .05 - ac * .12); b.ag.position.y = -.06 + sin(t * 1.1 + .6) * .03; k.direk.rotation.set(sin(t * .7) * .03, 0, -.05 * ac); k.direk2.rotation.set(sin(t * .7 - .6) * .04 - (1 - ac) * .25, 0, -.08 * ac); k.kuyruk.rotation.set(sin(t * 1.3) * .08, sin(t * .9) * .15, 0); k.bas.rotation.set(sin(t * 1.1 + 1) * .06 - ac * .05, sin(t * .45) * .22, 0); for (const [y, x] of IKI) { k['kol' + y].rotation.z = x * sin(t * 1.2 + x) * .12; k['kol' + y].rotation.y = x * sin(t * 1.2) * (.1 + ac * .2); k['el' + y].rotation.z = x * sin(t * 1.2 + x - .8) * .15; } b.nesne.updateMatrixWorld(true); z.guncelle(); }; } });

export const aletYetistiren = o => canli(o, { yaricap: 1.24, yer: [0, .1, -.05], durus: [.06, -.45, 0],
  deri: { puruz: .3, gozenek: 60, kabart: .4, parlak: .8, sizmaGuc: .3, isilti: 'diffuseColor.rgb*vec3(.75,1.,.62)*smoothstep(.5,.72,diffuseColor.g)*step(diffuseColor.b,diffuseColor.g)*guc*(1.6+.5*sin(zaman*2.2))' },
  zemin: gok(60, 4, '#bfeadf', '#3f98a0', '#1f7488 0', '#14506a 46%', '#0d2c48 78%', '#071a2c'), zemin2: gok(50, 40, '#7fc4a0', '#1f6a72', '#0a3044 0', '#0a2a40 50%', '#04121f'), isik: { renk: '#e2fff2', guc: 2.6, arka: '#6fd8ff', arkaGuc: 3 },
  ac: 'Işığı yaktır', kapat: 'Işığı söndür', not: 'Denizde ateş yakılmaz. Lambalarını, silahlarını, evlerini canlılardan yetiştirdiler.', sesAc: s => { s.cal('parilti', { guc: .4, hiz: .6 }); const u = s.vizilti({ orta: 380, vurus: .8 }); u.guc(.2, .8); return u; },
  kur(b) { const l = new THREE.PointLight('#dfffb0', 0, 3, 1.5); l.position.set(0, .2, .2); b.k.elL.add(l); const u = b.ag.material.userData.u;
    return ({ k }, t, ac) => { u.guc.value = .12 + ac; u.zaman.value = t; l.intensity = ac * (.9 + sin(t * 2.2) * .2); b.ag.position.y = .1 + sin(t * .7) * .04; k.gogus.rotation.set(sin(t * .7) * .04, sin(t * .4) * .06, 0); k.bas.rotation.set(sin(t * .6) * .06 + ac * .08, sin(t * .37) * .2 + ac * .15, sin(t * .3) * .07); for (let i = 0; i < 4; i++) k['q' + i].rotation.set(sin(t * 1.1 - i * .8) * .1, 0, sin(t * .6 - i * .5) * .05); for (const [y, x] of IKI) { k['kol' + y].rotation.set(sin(t * .8 + x) * .07 - (x > 0 ? ac * .3 : 0), 0, x * sin(t * .6) * .08); k['onkol' + y].rotation.x = sin(t * .8 + x - .6) * .1 - (x > 0 ? ac * .2 : 0); k['el' + y].rotation.x = sin(t * .8 + x - 1.2) * .1; } }; } });

export const harabeAvcisi = o => canli(o, { yaricap: 1.18, yer: [0, .04, -.05], durus: [.04, -.5, 0], deri: { puruz: .6, gozenek: 85, parlak: .1, isilti: 'vec3(1.,.24,.05)*smoothstep(.45,.75,diffuseColor.r)*smoothstep(.25,.08,diffuseColor.g)*guc*3.' },
  zemin: gok(70, 20, '#ffd9a8', '#b9826a', '#4a5560 0', '#85706a 46%', '#4a3c3e 74%', '#1f1a1e'), zemin2: gok(50, 42, '#d8623a', '#6a2a24', '#2a1c22 0', '#4a2422 52%', '#150d10'), isik: { renk: '#ffeeda', arka: '#ff9f6a' },
  ac: 'Küreyi çalıştır', kapat: 'Küreyi kapat', not: 'Yıldız İnsanlarının tek mirasçısı saydılar kendilerini. Güneşleri ölürken bedenlerini bıraktılar.', sesAc: s => { const u = s.ugultu({ teller: [['sawtooth', 55, .3], ['sine', 110, .3], ['sine', 221, .12]], suz: 380, titre: [1.6, .3] }); u.guc(.4, .8); return u; },
  kur(b) { const l = new THREE.PointLight('#ff6a2a', 0, 3, 1.4); b.nokta.kure.add(l); l.position.y = .02; const u = b.ag.material.userData.u; return ({ k }, t, ac) => { ayakta(k, t, { bas: .7, kol: .5 }); u.guc.value = .12 + ac * (1 + .2 * sin(t * 3)); l.intensity = ac * (3 + sin(t * 3) * .5); k.bas.rotation.x += .1 + ac * .1; for (const [y, x] of IKI) { k['kol' + y].rotation.set(0, 0, 0); k['onkol' + y].rotation.set(0, x * (-.12 + ac * .1), 0); k['el' + y].rotation.set(sin(t * 1.3 + x) * .06, 0, x * ac * .2); } }; } });

export const uzayci = o => canli(o, { yaricap: 1.2, yer: [0, 0, 0], durus: [.1, -.35, .12], deri: { puruz: .45, gozenek: 75, parlak: .3, sizmaGuc: .7 },
  zemin: 'radial-gradient(34vmax 34vmax at 92% 84%,#d9a06a 0,#8a5040 40%,transparent 62%),radial-gradient(60vmax 44vmax at 14% 16%,#3a5a7a 0,transparent 70%),#0e1424', zemin2: 'radial-gradient(34vmax 34vmax at 92% 84%,#f0b87a 0,#a05a44 40%,transparent 62%),radial-gradient(70vmax 60vmax at 40% 30%,#3f6f9a 0,transparent 74%),#0c1428', isik: { renk: '#fff2e0', arka: '#8fd0ff', arkaGuc: 3 },
  ac: 'Süzdür', kapat: 'Durdur', not: 'Qu geldiğinde kuyruklu yıldızların içine saklandılar ve bir daha hiçbir dünyaya inmediler.', sesAc: s => { const u = s.ugultu({ teller: [['sine', 98, .4], ['sine', 147, .25], ['sine', 293, .08]], suz: 800, titre: [.15, .35] }); u.guc(.28, 1); return u; },
  oynat(b, t, ac) { const { k } = b; ayakta(k, t); b.ag.position.y = sin(t * .5) * .04; b.ag.rotation.set(sin(t * .3) * .08 + ac * sin(t * .5) * .35, ac * sin(t * .27) * .4, sin(t * .23) * .1 + ac * sin(t * .4) * .3); for (const [y, x] of IKI) { const s = i => sin(t * (.6 + ac * .5) + x * .9 - i * .8); k['kol' + y].rotation.set(s(0) * .15, 0, x * s(.4) * (.1 + ac * .2)); k['onkol' + y].rotation.set(s(1) * .2, 0, x * s(1.4) * .15); k['el' + y].rotation.set(s(2) * .3, 0, 0); k['but' + y].rotation.set(s(.6) * (.1 + ac * .2), 0, x * .06); k['baldir' + y].rotation.x = .1 + s(1.6) * .2; k['ayak' + y].rotation.x = .5 + s(2.6) * .25; } } });
