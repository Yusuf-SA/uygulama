import * as THREE from 'three';
import { bedenKur, deri, bakisKur, zar, killar, damp } from '../beden.js';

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
const halkaU = () => ({ zaman: { value: 0 }, guc: { value: 0 } });
const adim = s => s.gum({ guc: .45, f0: 85, f1: 40, sure: .09, hisir: .25 });

export const strider = o => canli(o, { yaricap: 1.4, yer: [0, -.12, -.05], durus: [.02, -.85, 0], deri: { puruz: .65, gozenek: 80, parlak: 0 },
  zemin: gok(76, 24, '#fff0cc', '#e8c48a', '#a9805a 0', '#d9b58a 44%', '#b08a5c 64%', '#5a3f2c 86%', '#33241b'), zemin2: gok(70, 28, '#ffe2ac', '#e59a58', '#6a4256 0', '#b8704e 48%', '#6a3f30 72%', '#2a1a16'),
  isik: { renk: '#fff0d4', arka: '#ffd9a8' }, ac: 'Yürüt', kapat: 'Durdur', not: 'Ağaçların boyunu geçerlerdi. Kemikleri o kadar inceydi ki düşmek ölmek demekti.', hiz: 2.2, vurus: adim,
  oynat({ k }, t, ac, sn, f) { ayakta(k, t); yuru(k, f, ac, .4); const s = 1 - ac; k.butL.rotation.x -= .16 * s; k.baldirL.rotation.x += .1 * s; k.butR.rotation.x += .14 * s; k.ayakR.rotation.x -= .1 * s; k.boyun.rotation.x += .1 + sin(f * 2) * .05 * ac; k.bas.rotation.x += -.06 - sin(f * 2) * .05 * ac; k.kolL.rotation.x += .12 * s; k.kolR.rotation.x -= .18 * s; } });

export const yilan = o => canli(o, { yaricap: 1.34, yer: [0, .02, 0], durus: [.05, -.3, 0], deri: { puruz: .42, gozenek: 60, parlak: .45 },
  zemin: gok(24, 26, '#e7b887', '#a56a4c', '#4a2c34 0', '#7a4a3c 50%', '#3b2226 80%', '#1c1014'), zemin2: gok(50, 34, '#d8d48a', '#7f8c4a', '#26321f 0', '#4a5a34 52%', '#1b2316'),
  isik: { renk: '#ffe9cc', arka: '#ffc48a' }, ac: 'Tüttür', kapat: 'Söndür', not: 'Toprağın altından çıkıp kıvrım kıvrım gökdelenlerde yaşayan bir uygarlık kurdular.', sesAc: s => { const u = s.vizilti({ orta: 3600, vurus: 7 }); u.guc(.1, .4); return u; },
  kur(b) { // ağızla pipo arasındaki ince boru ve yükselen duman
    b.nesne.updateMatrixWorld(true); const al = (n, v) => b.nesne.worldToLocal(b.nokta[n].getWorldPosition(v)), p = new THREE.Vector3(), a = new THREE.Vector3(), v = new THREE.Vector3(), K = Array.from({ length: 7 }, () => Array.from({ length: 15 }, () => new THREE.Vector3())); let z = 0;
    const boru = zar(() => { al('pipo', p); al('agiz', a); K.forEach((r, i) => { const w = i / 6 * PI * 2; r.forEach((h, j) => { const u = j / 14; h.lerpVectors(p, a, u); h.z += sin(u * PI) * .11; h.x += sin(u * PI * 2) * .05 + sin(z * 1.2 + u * 4) * .008; h.x += cos(w) * .009; h.z += sin(w) * .009; }); }); return K; }, new THREE.MeshStandardMaterial({ color: '#3a2c20', roughness: .5 }), 1); b.nesne.add(boru);
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(236,240,224,.5)'); g.addColorStop(1, 'rgba(236,240,224,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const D = new THREE.CanvasTexture(c);
    const du = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: D, transparent: true, depthWrite: false, opacity: 0 })); m.visible = false; b.nesne.add(m); return { m, o: i / 22, a: i * 2.4 }; });
    return ({ k }, t, ac) => { z = t; const d = 1 + ac * .6; ['g1', 'g2', 'g3', 'boyun'].forEach((n, i) => k[n].rotation.set(sin(t * .8 * d - i * .7) * .035, 0, sin(t * .6 * d - i * .8) * .035)); k.kok.scale.setScalar(1 + sin(t * 1.1) * .008); k.bas.rotation.set(sin(t * .8 - 3) * .06 - ac * .12, sin(t * .5) * .14, 0); k.ku1.rotation.x = sin(t * .7) * .03; k.ku2.rotation.set(sin(t * .7 - .8) * .05 - ac * .06, 0, 0); k.el.rotation.x = sin(t * .9) * .05;
      b.nesne.updateMatrixWorld(true); boru.guncelle(); for (const q of du) { const u = (t * .16 + q.o) % 1, s = al('agiz', v); q.m.visible = ac > .02; q.m.material.opacity = ac * sin(u * PI) * .55; q.m.position.set(s.x + sin(q.a + u * 5) * .16 * u, s.y + u * 1.25, s.z + .1 + cos(q.a) * .12 * u); q.m.scale.setScalar(.12 + u * .5); } }; } });

export const lopsider = o => canli(o, { yaricap: 1.42, yer: [0, -.14, -.05], durus: [.06, -.2, 0], deri: { puruz: .5, gozenek: 50, kabart: .9, parlak: .3 },
  zemin: gok(50, 16, '#ffd1a0', '#cf7a58', '#8a3f3a 0', '#a85a44 44%', '#553034 74%', '#241519'), zemin2: gok(50, 20, '#ffe2b0', '#d9964c', '#7a4632 0', '#b0703f 46%', '#4a2c26 76%', '#1f1412'),
  isik: { renk: '#ffe6cc', arka: '#ff9f7a' }, ac: 'Elini uzattır', kapat: 'Dinlendir', not: 'Bir kum tanesinin bile ağır geldiği dünyada yüzleri dil balığınınki gibi kaydı.', hiz: 1.7, vurus: s => s.gum({ guc: .35, f0: 60, f1: 34, hisir: .3 }), bakis: { sinir: .4 },
  oynat({ k }, t, ac, sn, f) { const n = sin(t * 1.1); k.kok.scale.set(1 + n * .012, 1 - n * .01, 1 + n * .012); k.gogus.scale.set(1 + n * .02, 1, 1 + n * .03); k.gogus.rotation.z = sin(t * .5) * .02; k.bas.rotation.set(sin(t * .6) * .03, sin(t * .4) * .09, sin(t * .5) * .03 - .05 * ac); const u = (.5 - .5 * cos(f)) * ac;
    k.kol1.rotation.set(sin(t * .6) * .03 + .35 * u, 0, sin(t * .5) * .03 + .1 * u); k.kol2.rotation.set(sin(t * .7 + 1) * .04 + .5 * u, 0, .12 * u); k.kolEl.rotation.set(sin(t * .8 + 2) * .06 + .25 * u, 0, sin(t * .6) * .05); for (let i = 0; i < 3; i++) k['par' + i].rotation.set(0, sin(t * 1.3 - i * .6) * .06, sin(t * 1.3 - i * .7) * .09 + .28 * sin(f * 2 - i * .7) * ac); k.kolS.rotation.x = sin(t * .7) * .04; for (const [y, x] of IKI) k['ayak' + y].rotation.x = -(max(0, sin(t * .5 + x)) ** 8) * .1; } });

export const kemikkiran = o => canli(o, { yaricap: 1.26, yer: [0, .06, -.08], durus: [.03, -.9, 0], deri: { puruz: .6, gozenek: 55, kabart: .9, parlak: .1 },
  zemin: gok(28, 22, '#ffe2a0', '#d9a552', '#8a6a4a 0', '#b8894c 46%', '#6e4d30 74%', '#2b1f18'), zemin2: gok(40, 30, '#f0a56a', '#a34a30', '#3a2024 0', '#7a3428 50%', '#1d1012'),
  isik: { renk: '#fff0d4', arka: '#ffcf9a' }, ac: 'Gagasını vur', kapat: 'Sakinleştir', not: 'Leşle beslenen devler. Kokuşmuş bir saltanat kurdular, uzun sürmedi.', hiz: 5,
  vurus: s => s.cal('metal', { guc: .55, hiz: .6 }),
  oynat({ k }, t, ac, sn, f) { ayakta(k, t); const c = max(0, sin(f)); k.cene.rotation.x = .02 + sin(t * 1.2) * .015 + c * .34 * ac; k.boyun.rotation.x -= (.12 + sin(f) * .12) * ac; k.bas.rotation.x += (-.08 + sin(f + .5) * .15) * ac; k.gogus.rotation.x -= .08 * ac; k.kolR.rotation.set(-(.5 + .25 * sin(f)) * ac, 0, -.1 * ac); k.onkolR.rotation.x -= .4 * ac; k.kolL.rotation.set(-.2 * ac, 0, .35 * ac); } });
export const korHalk = o => canli(o, { yaricap: 1.24, yer: [0, -.02, -.1], durus: [.03, -.45, 0], deri: { puruz: .55, gozenek: 70, parlak: .15, sizmaGuc: .6 },
  zemin: gok(66, 22, '#e6cfa0', '#a07e58', '#3c302c 0', '#6a5240 48%', '#3a2c26 78%', '#171210'), zemin2: gok(50, 36, '#6fb0a0', '#2f5f60', '#14201f 0', '#234240 50%', '#0c1514'),
  isik: { renk: '#ffeed2', guc: 2.8, arka: '#a8d8ff', arkaGuc: 2.6 }, ac: 'Ses gönder', kapat: 'Sustur', not: 'Karanlıkta görmenin anlamı kalmadı. Mağarayı bağırarak çizdiler.', hiz: 2.4,
  vurus: s => { s.gum({ guc: .35, f0: 1900, f1: 900, sure: .05 }); setTimeout(() => s.gum({ guc: .12, f0: 1700, f1: 850, sure: .05 }), 260); },
  kur(b) { const u = halkaU(); // ağızdan yayılan ses halkaları
    const m = new THREE.Mesh(new THREE.ConeGeometry(.85, 1.5, 64, 40, true).translate(0, -.75, 0).rotateX(-PI / 2), new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float d;void main(){d=position.z/1.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float zaman,guc;varying float d;void main(){float h=pow(.5+.5*sin(d*34.-zaman*2.),10.);gl_FragColor=vec4(.45,.95,1.,h*guc*(1.-d)*.7);}' })); m.position.set(0, -.04, .2); b.k.bas.add(m);
    const biyik = killar(b.k.bas, IKI.flatMap(([, x]) => Array.from({ length: 7 }, (_, i) => { const a = -.5 + i * .17; return [[.035 * x, -.035 + i * .004, .165], [.13 * x, -.02 + a * .1, .2], [.26 * x, -.03 + a * .3, .17], [.4 * x, -.08 + a * .5, .1]]; })), '#3a2a20', .0032);
    return ({ k }, t, ac, sn, f) => { biyik.forEach((q, i) => { q.rotation.z = sin(t * 2.1 + i * 1.3) * .03; }); ayakta(k, t, { bas: 1.4 }); u.zaman.value = f * 2; u.guc.value = ac; m.visible = ac > .01; k.bas.rotation.y += sin(t * 1.1) * .2 * ac; k.boyun.rotation.x -= .1 * ac; for (const [y, x] of IKI) { k['kol' + y].rotation.set(sin(t * .7 + x) * .06, 0, x * (.03 + .1 * ac)); k['el' + y].rotation.set(sin(t * 1.4 + x) * .14, 0, 0); } }; } });

export const yuzucu = o => canli(o, { yaricap: 1.34, yer: [0, .12, 0], durus: [.04, -.5, 0], deri: { puruz: .32, gozenek: 40, parlak: .55, kabart: .4 },
  zemin: gok(50, 6, '#d8fff4', '#5cc0c4', '#1f7f9a 0', '#125a78 42%', '#0c3350 72%', '#061627'), zemin2: gok(60, 0, '#bff0ff', '#3a8fd0', '#164a94 0', '#0d2f66 48%', '#050f26'),
  isik: { renk: '#dcfff8', yon: [1, 5, 3], arka: '#7fe0ff', arkaYon: [-3, 1, -4] }, ac: 'Yüzdür', kapat: 'Dinlendir', not: 'Karaya hiç dönmediler ama bir gün uygarlık kuran bir soyları olacaktı.', hiz: 6, gecis: 1.6, vurus: s => s.gum({ guc: .3, f0: 90, f1: 45, sure: .2, hisir: .5 }), bakis: { sinir: .3 },
  // dik durur; yüzerken öne devrilip yataylaşır
  oynat({ k, ag }, t, ac, sn, f) { const g = .05 + .2 * ac, w = f * .5 + t * .9; ag.rotation.set(1.28 * ac, 0, sin(t * .6) * .1 * ac); ag.position.y = sin(t * .8) * .035; k.gogus.rotation.x = sin(w + .6) * g * .4; k.bas.rotation.set(-.5 * ac - sin(w + .6) * g * .4, sin(t * .5) * .16, 0); for (let i = 0; i < 3; i++) k['q' + i].rotation.x = sin(w - .5 - i * .6) * g * (1 + i * .4); for (const [y, x] of IKI) { k['kuy' + y].rotation.set(sin(w - 2.5) * g * 1.5, 0, x * sin(t * 1.1) * .05); k['kol' + y].rotation.set(sin(t * 1 + x * .4) * .1 + .95 * ac, 0, x * (.06 + .45 * ac + sin(w) * .12 * ac)); k['el' + y].rotation.x = sin(t * 1.3 + x) * .16; } } });

export const elCirpan = o => canli(o, { yaricap: 1.46, yer: [0, -.2, 0], durus: [.02, -.28, 0], deri: { puruz: .72, gozenek: 80, parlak: 0 },
  zemin: gok(50, 20, '#e9f0d8', '#a9bfa8', '#5f7d78 0', '#8fa696 46%', '#566a5a 72%', '#232c28'), zemin2: gok(70, 26, '#ffe0a0', '#d9a062', '#5a4a5a 0', '#a07a5a 46%', '#4a3a3a 74%', '#1f1a1c'),
  isik: { renk: '#fbfff0', arka: '#cfe8ff' }, ac: 'Kanat çırptır', kapat: 'Durdur', not: 'Uçmayı bıraktılar. Kanatları artık birbirlerine el sallamaya yarıyordu.', hiz: 7, vurus: s => s.cal('savrulma', { guc: .28, hiz: 1.3 }),
  kur(b) { const M = new THREE.MeshStandardMaterial({ color: '#8d9190', side: THREE.DoubleSide, roughness: .6, transparent: true, opacity: .93, emissive: '#c0c8c0', emissiveIntensity: .1 });
    b.nesne.updateMatrixWorld(true); const V = new THREE.Vector3(), al = n => b.nesne.worldToLocal(b.nokta[n].getWorldPosition(V)); let dal = 0;
    // parmak aralarında arka kenar içeri çekilir: yarasa kanadı
    const Z = IKI.map(([y]) => { const K = Array.from({ length: 10 }, () => Array.from({ length: 9 }, () => new THREE.Vector3())), a = new THREE.Vector3(), U = [0, 1, 2, 3].map(() => new THREE.Vector3()), u = new THREE.Vector3(); const z = zar(() => { a.copy(al('b' + y)); U.forEach((q, i) => q.copy(al(`p${i}${y}`))); for (let i = 0; i < 10; i++) { const g = Math.min(i / 3 | 0, 2), w = i / 3 - g, c = 1 - .24 * sin(w * PI); u.lerpVectors(U[g], U[g + 1], w).sub(a).multiplyScalar(c).add(a); K[i].forEach((h, j) => { h.lerpVectors(a, u, j / 8); h.z += sin(j / 8 * PI) * .04 * sin(w * PI) + sin(dal * 1.3 + i + j * .5) * .008 * j / 8; }); } return K; }, M, 3); b.nesne.add(z); return z; });
    return ({ k }, t, ac, sn, f) => { dal = t * 3; ayakta(k, t); for (const [y, x] of IKI) { const s = sin(f + (x > 0 ? 0 : .9)), g = sin(t * .8 + x); k['kol' + y].rotation.set(0, x * -.12 * s * ac, x * (.04 * g + .22 * s * ac)); k['onkol' + y].rotation.set(s * .2 * ac, 0, x * (.05 * g - .2 * ac + .4 * s * ac)); k['el' + y].rotation.set(cos(f) * .3 * ac, x * .3 * cos(f) * ac, x * (.06 * g + sin(f - .8) * .45 * ac)); } k.bas.rotation.z += sin(f * .5) * .16 * ac; b.nesne.updateMatrixWorld(true); Z.forEach(z => z.guncelle()); }; } });

export const parmakBalikcisi = o => canli(o, { yaricap: 1.3, yer: [0, .02, -.3], durus: [.03, -.95, 0], deri: { puruz: .5, gozenek: 60, parlak: .25 },
  zemin: gok(40, 14, '#f2f8ee', '#b9d2cd', '#7f9ea6 0', '#9fb8b0 44%', '#5f8080 66%', '#253a40'), zemin2: gok(66, 30, '#ffd8a0', '#d88a66', '#5a4a64 0', '#8a6a70 50%', '#26222e'),
  isik: { renk: '#fbfff4', arka: '#d0ecff' }, ac: 'Balık tuttur', kapat: 'Durdur', not: 'Her gün aynı kıyıda saatlerce kıpırdamadan beklerlerdi.', hiz: 1.5, vurus: s => s.gum({ guc: .3, f0: 520, f1: 130, sure: .1, hisir: .4 }),
  oynat({ k }, t, ac, sn, f) { ayakta(k, t); for (const [y, x] of IKI) { const s = sin(f + (x > 0 ? 0 : PI)), at = THREE.MathUtils.smoothstep(s, .4, 1) * ac; k['kol' + y].rotation.set(sin(t * .7) * .02 - .45 * at + .1 * ac, 0, x * .04); k['onkol' + y].rotation.x = .16 * ac - .5 * at; k['el' + y].rotation.set(sin(t * .9 + x) * .04 + .18 * ac - .4 * at, 0, 0); k['kanca' + y].rotation.x = sin(t * 1.2 + x) * .06 + .24 * ac - .8 * at; } k.gogus.rotation.x += .12 * ac; k.bas.rotation.x += .1 * ac; } });

export const bocekyiyen = o => canli(o, { yaricap: 1.16, yer: [0, .06, -.1], durus: [.04, -1.0, 0], deri: { puruz: .6, gozenek: 50, kabart: .8, parlak: .15 },
  zemin: gok(28, 22, '#f6f2c4', '#cfcf94', '#8a9478 0', '#b0ac7c 48%', '#6f6a4a 74%', '#2c2a1e'), isik: { renk: '#fffbe0', arka: '#e8e2a8' }, ac: 'Yürüt', kapat: 'Durdur', not: 'Karınca yuvası deşmek için evrilen yüz, torunlarına bir uygarlığın yüzü oldu.', hiz: 4.4, vurus: s => s.gum({ guc: .25, f0: 110, f1: 60, sure: .06, hisir: .4 }),
  oynat({ k }, t, ac, sn, f) { ayakta(k, t); yuru(k, f, ac, .42); const s = 1 - ac; k.butL.rotation.x -= .62 * s; k.baldirL.rotation.x += .5 * s; k.butR.rotation.x += .4 * s; k.baldirR.rotation.x += .12 * s; k.ayakR.rotation.x += .1 * s; k.kolL.rotation.x -= .1; k.onkolR.rotation.x += .2 * s; k.cene.rotation.x = sin(t * 1.1) * .04 + max(0, sin(f * .5)) * .12 * ac; const d = .72 + .28 * sin(t * 1.6); k.dil.scale.set(1, d, .9 + .1 * d); k.dil.rotation.set(sin(t * 2.2) * .1, sin(t * 1.7) * .22, 0); } });

export const bocekYuzlu = o => canli(o, { yaricap: 1.36, yer: [0, .02, 0], durus: [.04, -.5, 0], deri: { puruz: .5, gozenek: 50, parlak: .3 },
  zemin: gok(62, 26, '#ffdcae', '#d98a5a', '#6a4550 0', '#a86450 46%', '#5a3438 74%', '#211519'), isik: { renk: '#fff0dc', arka: '#ffbf90' }, ac: 'Konuştur', kapat: 'Sustur', not: 'Onları yok etmeye gelen Gravitaller, bir tek onları sevip saklayacaktı.', hiz: 7, vurus: s => s.gum({ guc: .22, f0: 1300, f1: 500, sure: .035, hisir: .3 }),
  oynat({ k }, t, ac, sn, f) { k.gogus.scale.set(1, 1 + sin(t * 1.2) * .006, 1 + sin(t * 1.2) * .012); k.boyun.rotation.set(sin(t * .7) * .015, sin(t * .43) * .1, 0); k.bas.rotation.set(sin(t * .7 + 1) * .03 + sin(f * .5) * .05 * ac, sin(t * .43 + .5) * .16, sin(t * .31) * .05 + sin(f * .23) * .08 * ac); for (const [y, x] of IKI) k['cene' + y].rotation.set(0, 0, x * (.02 + sin(t * 1.3) * .02 + (.14 + .13 * sin(f)) * ac)); } });

export const katilHalk = o => canli(o, { yaricap: 1.34, yer: [0, -.12, 0], durus: [.03, -.62, 0], deri: { puruz: .62, gozenek: 45, kabart: .8, parlak: 0 },
  zemin: gok(74, 34, '#ffe0a8', '#e59a58', '#6a7488 0', '#c98e62 46%', '#8a5038 66%', '#2c1a18'), zemin2: gok(68, 40, '#ff8a4a', '#a33a2c', '#2a1c30 0', '#6a2a2c 52%', '#180e12'), isik: { renk: '#fff0d8', arka: '#ffb070' }, ac: 'Kükret', kapat: 'Sakinleştir', not: 'Sürülerini koruyan çoban kovboylardı; hem avcı hem çiftçi.', hiz: 2.2, sesAc: s => { const u = s.ugultu({ teller: [['sawtooth', 62, .6], ['sawtooth', 65.5, .5], ['square', 31, .3]], suz: 420, titre: [19, .45] }); u.guc(.6, .12); setTimeout(() => u.guc(0, .5), 1300); return u; },
  oynat({ k, nesne }, t, ac, sn, f) { nesne.scale.setScalar(1.06); const r = (.5 + .5 * sin(f)) * ac; k.gogus.scale.set(1, 1 + sin(t * 1.3) * .006, 1 + sin(t * 1.3) * .012); k.gogus.rotation.y = sin(t * .4) * .04; k.boyun.rotation.set(sin(t * .7) * .015 + .16 * ac - .32 * r, sin(t * .43) * .1, 0); k.bas.rotation.set(.1 * ac - .34 * r, sin(t * .43 + .4) * .14 + sin(t * 30) * .008 * r, sin(t * .31) * .05); k.kolR.rotation.set(sin(t * .8) * .03 - .25 * r, 0, -.1 * r); k.elR.rotation.set(sin(t * 1.1) * .06 - .2 * r, 0, sin(t * .6) * .05); } });

export const saurosapien = o => canli(o, { yaricap: 1.32, yer: [0, -.02, -.05], durus: [.03, -1.05, 0], deri: { puruz: .5, gozenek: 60, kabart: 1.1, parlak: .2, sizmaGuc: .2 },
  zemin: gok(26, 22, '#f0f4c8', '#a8c07c', '#4a8a80 0', '#7a9a58 46%', '#54602f 70%', '#1e2614'), isik: { renk: '#fffdea', arka: '#bfeac0' }, ac: 'Yürüt', kapat: 'Durdur', not: 'İnsanlar yok olunca sıra sürüngenlere geldi. Eski sahiplerinin kemiklerini kazıp çıkardılar.', hiz: 3.4, vurus: adim,
  oynat({ k }, t, ac, sn, f) { ayakta(k, t, { bas: 1.5, kol: .5 }); yuru(k, f, ac, .45); const s = 1 - ac, c = max(0, sin(t * .7)) ** 6; k.butL.rotation.x -= .18 * s; k.butR.rotation.x += .12 * s; k.boyun.rotation.x += sin(f * 2) * .06 * ac; k.bas.rotation.x -= sin(f * 2) * .06 * ac; k.cene.rotation.x = .015 + c * .2; for (let i = 0; i < 4; i++) k['q' + i].rotation.y = sin(t * 1.1 - i * .6) * .12 + sin(f - i * .5) * .1 * ac; } });

export const simbiyot = o => canli(o, { yaricap: 1.24, yer: [0, .02, 0], durus: [.04, -.55, 0], deri: { puruz: .45, gozenek: 60, parlak: .3 }, zemin: gok(34, 22, '#e6efe8', '#9fb6b4', '#5a7a84 0', '#78938f 46%', '#475d60 72%', '#1a2428'), zemin2: gok(60, 28, '#ffcfa0', '#b06a78', '#40304a 0', '#6e4a5e 50%', '#1c1420'),
  isik: { renk: '#f8fff8', arka: '#bfe6ff' }, ac: 'Uyandır', kapat: 'Uyut', not: 'Tek başına güçsüz; konağının omurgasına bağlanınca dünyaya hükmetti.', hiz: 1.6, sesAc: s => { const u = s.vizilti({ orta: 420, vurus: 7 }); u.guc(.3, .4); return u; },
  oynat({ k }, t, ac, sn, f) { const s = 1 + sin(t * 1.4) * .018 + sin(f * 2) * .045 * ac; k.sim.scale.set(s, 1 / s, s); k.sim.rotation.set(sin(f + .5) * .08 * ac, 0, sin(f) * .06 * ac); k.simYuz.rotation.set(sin(t * .9) * .05 + sin(f * 1.4) * .16 * ac, sin(t * .7) * .1 + sin(f) * .22 * ac, 0); k.gogus.scale.set(1, 1 + sin(t * 1.2) * .006, 1 + sin(t * 1.2) * .014); k.boyun.rotation.set(sin(t * .6) * .02 - .06 * ac, sin(t * .4) * .1, 0); k.bas.rotation.set(sin(t * .6 + 1) * .03 - .1 * ac, sin(t * .4 + .4) * .16, sin(t * .3) * .04 + sin(f * .5) * .06 * ac); } });

export const moduler = o => canli(o, { yaricap: 1.34, yer: [0, -.08, 0], durus: [.04, -.22, 0], deri: { puruz: .42, gozenek: 55, kabart: .7, parlak: .5, sizmaGuc: .6 }, bakis: { sinir: .5 },
  zemin: gok(74, 18, '#f4ecff', '#b9a0dc', '#5a4a94 0', '#a88ac0 44%', '#8a5a7a 70%', '#331f33'), zemin2: gok(50, 40, '#ffd0ec', '#b05a9a', '#3f2a5e 0', '#7a3f74 52%', '#241228'), isik: { renk: '#fff4fa', arka: '#c8a8ff' },
  ac: 'Parçaları aç', kapat: 'Birleştir', not: 'Kolonilerin çilesinden en uyumlu halk doğdu: Her parça bir kişi, bütün bir toplum.', sesAc: s => { const u = s.ugultu({ teller: [['sine', 131, .3], ['sine', 165, .25], ['sine', 196, .25], ['triangle', 262, .08]], suz: 700, titre: [1.1, .3] }); u.guc(.28, .8); return u; },
  kur(b) { // kıl gibi uzun duyargalar
    const M = new THREE.MeshStandardMaterial({ color: '#3a1a30', roughness: .6 }), A = []; for (const [y, x] of IKI) for (const [n, P] of [['an1', [[0, 0, 0], [.12, .2, .02], [.2, .42, 0], [.42, .5, -.02]]], ['an2', [[0, 0, 0], [.18, .1, .04], [.3, .34, .02], [.5, .4, 0]]]]) { const c = new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(p[0] * x, p[1], p[2]))), m = new THREE.Mesh(new THREE.TubeGeometry(c, 28, .0055, 6), M); b.nokta[n + y].add(m); A.push(m); }
    const N = Object.keys(b.k).filter(n => /^m\d+$/.test(n)); return ({ k }, t, ac) => { k.govde.rotation.set(sin(t * .5) * .012, 0, sin(t * .6) * .015); k.ust.rotation.set(sin(t * .5 - .7) * .03, sin(t * .4) * .05, sin(t * .6 - .7) * .035); N.forEach((n, i) => { const m = k[n], e = m.userData.ev, a = Math.atan2(e.x, e.z || .001), r = Math.hypot(e.x, e.z) > .03 ? 1 : 0, u = ac * (.13 + .03 * sin(t * 1.3 + i)); m.position.set(e.x + sin(a) * u * r, e.y + ac * (i / N.length) * .16 + sin(t * .9 + i) * .012 * ac, e.z + cos(a) * u * r); m.rotation.set(sin(t * .8 + i) * .025, sin(t * .6 + i * 1.3) * (.02 + .1 * ac), sin(t * .7 + i * .8) * .025); }); for (let i = 0; i < 4; i++) k['t' + i].rotation.set(sin(t * 1.1 + i * 1.7) * .14, sin(t * .8 + i) * .12, sin(t * .9 + i * 2.1) * .16); A.forEach((m, i) => m.rotation.set(sin(t * 1.3 + i) * .1, 0, sin(t * 1.1 + i * 1.6) * .09)); }; } });

export const yelken = o => canli(o, { yaricap: 1.4, yer: [0, -.18, -.02], durus: [.02, -.95, 0], deri: { puruz: .5, gozenek: 50, parlak: .35 },
  zemin: gok(26, 28, '#fff3d0', '#f0c79a', '#4f94b0 0', '#a9c4bd 44%', '#2f7f90 60%', '#175066 84%', '#0f3346'), zemin2: gok(26, 34, '#ffe7b8', '#f2a878', '#3a78a0 0', '#c9b09a 44%', '#25708a 60%', '#114058 86%'), isik: { renk: '#fff4dc', arka: '#a8e8ff' },
  ac: 'Rüzgârı yakalat', kapat: 'Durult', not: 'Rüzgârla yol alan, durmadan savaşan denizciler. Kaptan da gemi de aynı kişiydi.', sesAc: s => { const u = s.vizilti({ orta: 700, vurus: .7 }); u.guc(.24, .8); s.cal('savrulma', { guc: .4, hiz: .6 }); return u; },
  kur(b) { const M = new THREE.MeshPhysicalMaterial({ color: '#d9a066', side: THREE.DoubleSide, roughness: .6, emissive: '#e8a860', emissiveIntensity: .16 }); let A = 0, T = 0; b.nesne.updateMatrixWorld(true);
    // her yelken: kol ve upuzun parmağın arkasına gerili zar
    const Z = IKI.map(([y, x]) => { const K = Array.from({ length: 5 }, () => Array.from({ length: 11 }, () => new THREE.Vector3())), P = K.map(() => new THREE.Vector3()), d = new THREE.Vector3(), c = new THREE.Vector3(); const z = zar(() => { P.forEach((p, i) => b.nesne.worldToLocal(b.nokta['y' + i + y].getWorldPosition(p))); b.nesne.worldToLocal(b.nokta['dip' + y].getWorldPosition(d)); P.forEach((p, i) => { const u = i / 4; c.lerpVectors(d, P[4], u ** .8 * .999); c.lerp(p, .28 * sin(u * PI)); K[i].forEach((h, j) => { const q = j / 10; h.lerpVectors(p, c, q); h.x += x * sin(q * PI) * (.03 + .13 * A) * sin(u * PI * .8 + .4); h.z -= sin(q * PI) * .02; h.x += sin(T * (3 + 6 * A) - q * 5 + i) * .008 * q * (1 - u); }); }); return K; }, M, 6); b.nesne.add(z); return z; });
    return ({ k }, t, ac) => { A = ac; T = t; const w = sin(t * 1.4) * ac; b.ag.rotation.set(sin(t * 1.1) * .03 - ac * .08, 0, sin(t * .8) * .04 + ac * (.1 + .08 * sin(t * .9))); b.ag.position.y = -.18 + sin(t * 1.1 + .6) * .025; for (const [y, x] of IKI) { const s = sin(t * .9 + x * .3); k['kol' + y].rotation.set(0, x * .06 * s, x * (.03 * s - .12 * ac + .05 * w)); k['onkol' + y].rotation.set(0, 0, x * (.03 * sin(t * .9 - .6) + .05 * w)); k['el' + y].rotation.set(-.1 * ac, 0, x * (.03 * sin(t * .9 - 1) - .08 * ac)); k['uc' + y].rotation.z = x * (.04 * sin(t * 1.3) - .12 * ac + .06 * w); k['kanca' + y].rotation.set(sin(t * 1.2 + x) * .06, 0, x * sin(t * .9) * .05); } k.kuyruk.rotation.set(sin(t * 1.3) * .06, sin(t * .9) * .12, 0); k.kuyruk2.rotation.set(sin(t * 1.3 - .8) * .12, sin(t * .9 - .8) * .16, 0); k.bas.rotation.set(sin(t * 1.1 + 1) * .04 - ac * .05, sin(t * .45) * .16, 0); b.nesne.updateMatrixWorld(true); Z.forEach(z => z.guncelle()); }; } });

export const aletYetistiren = o => canli(o, { yaricap: 1.36, yer: [0, .1, 0], durus: [.03, -.62, 0], deri: { puruz: .32, gozenek: 40, parlak: .5, sizmaGuc: .7 },
  zemin: gok(42, 10, '#c8fff0', '#3fb0b4', '#1c6a86 0', '#0f4a66 44%', '#0a2a44 74%', '#05111f'), zemin2: gok(50, 60, '#ffd88a', '#4aa890', '#0f3f50 0', '#0a2c3c 50%', '#040f18'), isik: { renk: '#d8fff6', yon: [1, 5, 3], arka: '#7fe6ff', arkaYon: [-3, 1, -4] },
  ac: 'Yüzdür', kapat: 'Dinlendir', not: 'Suda ateş yakılmaz. Metal yerine canlı doku işlediler: evleri, silahları, ışıkları yaşıyordu.', hiz: 5, gecis: 1.6, vurus: s => s.gum({ guc: .3, f0: 90, f1: 45, sure: .2, hisir: .4 }),
  kur(b) { // ensedeki canlının püskülleri
    b.nesne.updateMatrixWorld(true); const T = [], M = new THREE.MeshStandardMaterial({ color: '#d9cfae', side: THREE.DoubleSide, roughness: .5, emissive: '#f0e8c8', emissiveIntensity: .08 }), kok = new THREE.Vector3(); let z = 0, g = 0;
    for (let i = 0; i < 16; i++) { const a = (i - 7.5) / 7.5, K = Array.from({ length: 14 }, () => [new THREE.Vector3(), new THREE.Vector3()]), boy = .34 + .22 * abs(sin(i * 5.1)), s = zar(() => { b.nesne.worldToLocal(b.nokta.puskul.getWorldPosition(kok)); K.forEach((r, j) => { const u = j / 13, x = kok.x + a * (.07 + .3 * u) + sin(z * 1.4 + i + u * 4) * .05 * u, y = kok.y + .02 - u * u * boy * (1 - .7 * g) + sin(z * 1.1 + i * 2 + u * 3) * .03 * u, q = kok.z - u * (.28 + .3 * g) - .05 * cos(a) , w = .011 * (1 - u) + .0015; r[0].set(x - w, y, q); r[1].set(x + w, y, q); }); return K; }, M, 1); s.frustumCulled = false; b.nesne.add(s); T.push(s); }
    return ({ k, ag }, t, ac, sn, f) => { const d = .05 + .16 * ac, w = f * .5 + t * .9; g = ac; z = t; ag.rotation.set(1.05 * ac, 0, sin(t * .6) * .08 * ac); ag.position.y = sin(t * .8) * .035; k.gogus.rotation.x = sin(w + .6) * d * .4; k.bas.rotation.set(.12 * ac - sin(w + .6) * d * .4, sin(t * .5) * .16, 0); for (let i = 0; i < 3; i++) k['q' + i].rotation.x = sin(w - .5 - i * .6) * d * (1 + i * .4); for (const [y, x] of IKI) { k['kuy' + y].rotation.set(sin(w - 2.5) * d * 1.5, 0, 0); k['kol' + y].rotation.set(sin(t + x * .4) * .06 + .3 * ac, 0, x * .05); k['onkol' + y].rotation.x = sin(t * 1.1 + x) * .06 - .2 * ac; k['el' + y].rotation.set(sin(t * 1.3 + x) * .08, 0, 0); } b.nesne.updateMatrixWorld(true); T.forEach(s => s.guncelle()); }; } });

export const harabeAvcisi = o => canli(o, { yaricap: 1.18, yer: [0, .04, -.08], durus: [.03, -.7, 0], deri: { puruz: .6, gozenek: 70, parlak: .1 },
  zemin: gok(30, 22, '#ffe6b0', '#dcb47c', '#8a7a6a 0', '#b8946c 46%', '#6e523e 74%', '#2a1f1a'), zemin2: gok(50, 42, '#ffb060', '#b0683a', '#3a2c2c 0', '#6a4634 52%', '#1f1614'), isik: { renk: '#ffeeda', arka: '#ffcf9a' },
  ac: 'Kazdır', kapat: 'Durdur', not: 'Yıldız İnsanlarının tek mirasçısı saydılar kendilerini. Güneşleri ölürken bedenlerini bıraktılar.', hiz: 3.6, vurus: s => { s.gum({ guc: .4, f0: 160, f1: 70, sure: .05, hisir: .5 }); s.cal('metal', { guc: .2, hiz: 1.4 }); },
  oynat({ k }, t, ac, sn, f) { ayakta(k, t, { bas: .7, kol: .4 }); const v = .5 + .5 * sin(f), d = v * ac; k.gogus.rotation.x += .2 * ac - .3 * d; k.bas.rotation.x += .1 + .1 * d; for (const [y, x] of IKI) { k['kol' + y].rotation.set(-.55 * d, 0, 0); k['onkol' + y].rotation.set(-.35 * d, x * -.05, 0); k['el' + y].rotation.x = -.3 * d; } } });

export const uzayci = o => canli(o, { yaricap: 1.2, yer: [0, 0, 0], durus: [.1, -.35, .12], deri: { puruz: .45, gozenek: 75, parlak: .3, sizmaGuc: .7 },
  zemin: 'radial-gradient(34vmax 34vmax at 92% 84%,#d9a06a 0,#8a5040 40%,transparent 62%),radial-gradient(60vmax 44vmax at 14% 16%,#3a5a7a 0,transparent 70%),#0e1424', zemin2: 'radial-gradient(34vmax 34vmax at 92% 84%,#f0b87a 0,#a05a44 40%,transparent 62%),radial-gradient(70vmax 60vmax at 40% 30%,#3f6f9a 0,transparent 74%),#0c1428', isik: { renk: '#fff2e0', arka: '#8fd0ff', arkaGuc: 3 },
  ac: 'Süzdür', kapat: 'Durdur', not: 'Qu geldiğinde kuyruklu yıldızların içine saklandılar ve bir daha hiçbir dünyaya inmediler.', sesAc: s => { const u = s.ugultu({ teller: [['sine', 98, .4], ['sine', 147, .25], ['sine', 293, .08]], suz: 800, titre: [.15, .35] }); u.guc(.28, 1); return u; },
  oynat(b, t, ac) { const { k } = b; ayakta(k, t); b.ag.position.y = sin(t * .5) * .04; b.ag.rotation.set(sin(t * .3) * .08 + ac * sin(t * .5) * .35, ac * sin(t * .27) * .4, sin(t * .23) * .1 + ac * sin(t * .4) * .3); for (const [y, x] of IKI) { const s = i => sin(t * (.6 + ac * .5) + x * .9 - i * .8); k['kol' + y].rotation.set(sin(t * .6) * .05, 0, 0); k['onkol' + y].rotation.set(sin(t * .6 - .5) * .05, 0, 0); k['el' + y].rotation.set(s(2) * .3, 0, 0); k['but' + y].rotation.set(s(.6) * (.1 + ac * .2), 0, x * .06); k['baldir' + y].rotation.x = .1 + s(1.6) * .2; k['ayak' + y].rotation.x = .5 + s(2.6) * .25; } } });
