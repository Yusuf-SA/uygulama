import * as THREE from 'three';
import { ekleyici, torna, kesitler, pahliKutu, cizimDoku, hale, yumus, acKapa } from '../parca.js';

// Kum saati: Omnitrix'in simgesi. Yeşil kelebek, iki yanda siyah
const saatCiz = (c, w) => { c.fillStyle = '#0c0f0c'; c.fillRect(0, 0, w, w); c.fillStyle = '#5dff3a'; c.beginPath(); c.moveTo(w * .14, 0); c.lineTo(w * .86, 0); c.lineTo(w * .6, w * .5); c.lineTo(w * .86, w); c.lineTo(w * .14, w); c.lineTo(w * .4, w * .5); c.fill(); };
// Uzaylı gölgeleri: hepsi basit biçimlerden kendi çizimimiz
const daire = (c, x, y, r, k = 1) => { c.beginPath(); c.ellipse(x, y, r, r * k, 0, 0, 7); c.fill(); };
const kol = (c, n, k) => { c.lineWidth = k; c.beginPath(); n.forEach(p => c.lineTo(...p)); c.stroke(); };
const GOLGE = [
  c => { daire(c, 256, 120, 40, 1.1); c.beginPath(); c.moveTo(150, 190); c.lineTo(362, 190); c.lineTo(310, 340); c.lineTo(202, 340); c.fill(); for (const s of [-1, 1]) { kol(c, [[256 + s * 90, 200], [256 + s * 150, 150], [256 + s * 130, 80]], 40); kol(c, [[256 + s * 80, 260], [256 + s * 150, 290], [256 + s * 130, 370]], 40); kol(c, [[256 + s * 32, 320], [256 + s * 44, 450]], 50); } },
  c => { c.beginPath(); c.moveTo(190, 170); for (const [x, y] of [[180, 90], [215, 120], [235, 40], [262, 100], [300, 50], [305, 115], [335, 95], [322, 170]]) c.lineTo(x, y); c.fill(); daire(c, 256, 170, 66); c.beginPath(); c.moveTo(195, 225); c.lineTo(317, 225); c.lineTo(295, 350); c.lineTo(217, 350); c.fill(); for (const s of [-1, 1]) { kol(c, [[256 + s * 60, 240], [256 + s * 120, 290], [256 + s * 145, 220]], 34); kol(c, [[256 + s * 24, 340], [256 + s * 36, 455]], 38); } },
  c => { daire(c, 256, 200, 46, .8); daire(c, 256, 320, 62, 1.6); for (const s of [-1, 1]) { c.save(); c.translate(256 + s * 30, 260); c.rotate(s * .75); daire(c, s * 80, -10, 96, .33); c.restore(); kol(c, [[256 + s * 20, 175], [256 + s * 60, 110], [256 + s * 40, 70]], 14); kol(c, [[256 + s * 45, 350], [256 + s * 110, 400], [256 + s * 95, 455]], 18); } },
  c => { c.beginPath(); c.moveTo(256, 60); c.lineTo(310, 160); c.lineTo(350, 190); c.lineTo(330, 340); c.lineTo(182, 340); c.lineTo(162, 190); c.lineTo(202, 160); c.fill(); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(256 + s * 60, 200); c.lineTo(256 + s * 120, 100); c.lineTo(256 + s * 95, 230); c.fill(); kol(c, [[256 + s * 85, 220], [256 + s * 125, 330]], 40); kol(c, [[256 + s * 36, 330], [256 + s * 46, 455]], 46); } },
];
const golgeCiz = f => (c, w) => { c.fillStyle = '#5dff3a'; c.fillRect(0, 0, w, w); c.fillStyle = '#0c0f0c'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w * .3, 0); c.lineTo(0, w * .5); c.moveTo(w, 0); c.lineTo(w * .7, 0); c.lineTo(w, w * .5); c.lineTo(w * .7, w); c.lineTo(w, w); c.moveTo(0, w * .5); c.lineTo(w * .3, w); c.lineTo(0, w); c.fill(); c.strokeStyle = c.fillStyle; c.lineCap = c.lineJoin = 'round'; f(c); };

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.set(0, 0, -.35); nesne.add(ic);
  const beyaz = new THREE.MeshPhysicalMaterial({ color: '#d9dcdd', roughness: .35, clearcoat: .6 }), siyah = new THREE.MeshPhysicalMaterial({ color: '#1b1e1d', roughness: .42, clearcoat: .4 }), gri = new THREE.MeshStandardMaterial({ color: '#7d8488', metalness: .8, roughness: .32 }), yesil = new THREE.MeshStandardMaterial({ color: '#4be02f', emissive: '#3cff1c', emissiveIntensity: .55, roughness: .3 });
  // Kayış: bileği saran geniş bant; öne doğru genişler
  const bant = (r, w0, w1, k) => { const d = [], n = 72; for (let i = 0; i <= n; i++) { const a = .5 + i / n * (Math.PI * 2 - 1), on = Math.max(0, Math.cos(a)), w = w0 + (w1 - w0) * on ** 2; d.push([[w, r - k], [w, r], [w - .03, r + k * .6], [.03 - w, r + k * .6], [-w, r], [-w, r - k]].map(([x, q]) => [x, Math.sin(a) * q * .86, Math.cos(a) * q * .86])); } return kesitler(d.map(s => s.slice().reverse())); };
  const bm = siyah.clone(); bm.side = THREE.DoubleSide; const wm = beyaz.clone(); wm.side = THREE.DoubleSide;
  ekle(bant(.8, .3, .4, .07), bm); ekle(bant(.835, .13, .2, .05), wm);
  for (let i = 0; i < 9; i++) { const a = 1.0 + i / 8 * (Math.PI * 2 - 2), o = ekle(pahliKutu(.2, .035, .03, .008), yesil, 0, Math.sin(a) * .748, Math.cos(a) * .748); o.rotation.x = -a; }
  // Gövde: yuvarlak kasa, dört düğme, gri halka
  const kasa = new THREE.Group(); kasa.position.z = .74; ic.add(kasa);
  const t = (p, m, k = 72, u = kasa) => ekle(torna(p, k).rotateX(Math.PI / 2), m, 0, 0, 0, u);
  t([[0, -.12], [.56, -.12], [.62, -.04], [.62, .04], [.56, .1], [0, .1]], siyah); t([[.4, .1], [.56, .1], [.545, .15], [.47, .175], [.4, .165]], beyaz);
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, g = new THREE.Group(); g.rotation.z = a; kasa.add(g); ekle(pahliKutu(.13, .2, .15, .025), gri, .6, 0, .02, g); ekle(pahliKutu(.05, .12, .06, .012), yesil, .635, 0, .085, g); }
  for (const y of [-1, 1]) { ekle(pahliKutu(.5, .2, .1, .03), beyaz, 0, y * .62, -.06, kasa).rotation.x = y * .35; }
  // Kadran: yükselir, döner, uzaylıları gösterir
  const kadran = new THREE.Group(); kasa.add(kadran);
  t([[.36, .02], [.395, .02], [.395, .2], [.37, .225], [.335, .22], [.335, .19]], gri, 72, kadran);
  for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283, o = ekle(pahliKutu(.02, .03, .12, .005), siyah, Math.cos(a) * .396, Math.sin(a) * .396, .13, kadran); o.rotation.z = a; }
  const dokular = [cizimDoku(512, 512, saatCiz), ...GOLGE.map(f => cizimDoku(512, 512, golgeCiz(f)))], yuzler = dokular.map(d => { const m = new THREE.MeshPhysicalMaterial({ map: d, emissiveMap: d, emissive: '#fff', emissiveIntensity: .55, roughness: .12, clearcoat: 1 }), o = ekle(new THREE.CircleGeometry(.34, 64), m, 0, 0, .2, kasa); return o; });
  const hal = hale('#4dff2a', 1.5, 0), isik = new THREE.PointLight('#5dff3a', 0, 0, 1.2); hal.position.z = .5; isik.position.z = 1; kasa.add(hal, isik);
  let sec = 1, sure = 0, cak = 0;
  const a = acKapa({
    azHareket, hiz: 5,
    uygula(p, z, sn, acik) {
      const bas = p > .5;
      if (acik && sn) { sure += sn; if (sure > 1.15) { sure = 0; sec = sec % GOLGE.length + 1; cak = 1; ses.cal('onay', { guc: .25, hiz: .8 + sec * .12 }); } } else sure = 0;
      cak *= Math.exp(-6 * sn);
      yuzler.forEach((o, i) => { o.visible = bas ? i === sec : i === 0; o.position.z = .2 + .13 * p; o.material.emissiveIntensity = .55 + .5 * p + cak * .8; });
      kadran.position.z = .13 * p; kadran.rotation.z = -(sec - 1) * Math.PI / 2 - Math.PI / 2 * yumus(.85, 1.15, sure) - p * .6;
      yesil.emissiveIntensity = .55 + p * (.6 + .3 * Math.sin(z * 6)); hal.ayarla(p * .22 + cak * .55); isik.intensity = p * 2.5 + cak * 6;
    },
  });
  return {
    nesne, yaricap: 1.2, durus: [0.12, -0.5, 0.05],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#5d6b66 0%,#2f3a37 48%,#101614 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#2f8a2a 0%,#134a1c 48%,#04160a 100%)',
    eylem: { ac: 'Uzaylı seç', kapat: 'Kapat', not: 'Kadranı çevir, uzaylını seç, bas. Kahramanlık zamanı!', degistir: a.degistir },
    sesVer(d) { if (d) { ses.onYukle('onay'); ses.cal('guc-ac', { guc: .6, hiz: 1.2 }); } else ses.cal('guc-kapat', { guc: .5 }); },
    guncelle: a.guncelle,
  };
}
