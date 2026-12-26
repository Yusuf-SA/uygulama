import * as THREE from 'three';
import { ekleyici, kafa, yama, yuzeyBoru, cizimDoku, acKapa } from '../parca.js';

// Örümcek ağı: ortadan çıkan ışınlar ve aralarında sarkan halkalar
const ag = (c, x, y, r, isin, halka, k = 1) => {
  for (let i = 0; i < isin; i++) { const a = i / isin * Math.PI * 2 + .13; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.stroke(); }
  for (let h = 1; h <= halka; h++) { const q = r * (h / halka) ** k; c.beginPath(); for (let i = 0; i < isin; i++) { const a = i / isin * Math.PI * 2 + .13, b = a + Math.PI * 2 / isin, m = (a + b) / 2; if (!i) c.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); c.quadraticCurveTo(x + Math.cos(m) * q * .87, y + Math.sin(m) * q * .87, x + Math.cos(b) * q, y + Math.sin(b) * q); } c.stroke(); }
};
export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const e = (y, m, u, a, k) => (1 - Math.abs(y > m ? (y - m) / u : (m - y) / a) ** k) ** (1 / k);
  const W = y => .7 * Math.max(.02, e(Math.min(.979, y), .2, .78, 1.27, 2.1)), D = y => .84 * Math.max(.02, e(Math.min(.979, y), .15, .83, 1.6, 2.3));
  const { geo, z } = kafa({ W, D, p: 2.05, alt: -.92, ust: .98 });
  // Doku ortası burun köprüsünde; ağ oradan başın arkasına yayılır
  const p = geo.attributes.position, u = geo.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / .7, y = (p.getY(i) - .12) / .92, q = p.getZ(i) / .84, r = Math.hypot(x, y, q), t = Math.acos(q / r) / Math.PI * .5, a = Math.atan2(y, x); u.setXY(i, .5 + Math.cos(a) * t, .5 + Math.sin(a) * t); }
  const N = 2048, ciz = renk => (c, w) => { c.fillStyle = renk ? '#c4141f' : '#fff'; c.fillRect(0, 0, w, w); c.strokeStyle = renk ? '#1a0508' : '#000'; c.lineWidth = w / 340; ag(c, w / 2, w / 2, w * .52, 26, 17, .95); };
  const kumas = new THREE.MeshPhysicalMaterial({ map: cizimDoku(N, N, ciz(true)), bumpMap: cizimDoku(1024, 1024, ciz(false), false), bumpScale: -3, roughness: .5, sheen: .4, sheenColor: '#ff8a80', side: THREE.DoubleSide });
  ekle(geo, kumas); ekle(new THREE.TorusGeometry(1, .05, 12, 80).rotateX(Math.PI / 2).scale(W(-.92), .7, D(-.92)), new THREE.MeshStandardMaterial({ color: '#8a0e18', roughness: .6 }), 0, -.92, 0);
  ekle(new THREE.CircleGeometry(1, 60).rotateX(Math.PI / 2).scale(W(-.92), 1, D(-.92)), new THREE.MeshStandardMaterial({ color: '#12080a', roughness: 1 }), 0, -.93, 0);
  // Gözler: siyah çerçeve, beyaz mercek; kısılır
  const siyah = new THREE.MeshPhysicalMaterial({ color: '#0c0c0e', roughness: .3, clearcoat: .7 }), mercek = new THREE.MeshPhysicalMaterial({ color: '#e9eef2', emissive: '#bfe0ff', emissiveIntensity: .12, roughness: .12, clearcoat: 1 }), gozler = [];
  const GOZ = [[.09, -.09], [.13, .02], [.26, .19], [.43, .29], [.54, .27], [.56, .12], [.49, -.06], [.35, -.17], [.2, -.18]];
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); ic.add(g); const m = GOZ.reduce((t, q) => [t[0] + q[0] / 9, t[1] + q[1] / 9], [0, 0]), olc = k => GOZ.map(([x, y]) => [(m[0] + (x - m[0]) * k) * s, m[1] + (y - m[1]) * k + .06]);
    ekle(yama(olc(1.02), z, { sis: .035 }), siyah, 0, 0, 0, g); ekle(yuzeyBoru(olc(1), z, .034, true, .022), siyah, 0, 0, 0, g); const mr = ekle(yama(olc(.86), z, { sis: .052, kubbe: .02 }), mercek, 0, 0, 0, g);
    // Kısılma: mercek alta doğru yassılır, boşalan yerde siyah zemin göz kapağı gibi görünür
    const lp = mr.geometry.attributes.position, ilk = lp.array.slice(), altY = -.06;
    gozler.push(o => { for (let i = 0; i < lp.count; i++) { const x = ilk[i * 3], y0 = ilk[i * 3 + 1], y = altY + (y0 - altY) * (1 - o * (.62 - .35 * Math.abs(x))); lp.setY(i, y); lp.setZ(i, ilk[i * 3 + 2] - z(x, y0) + z(x, y)); } lp.needsUpdate = true; });
  }
  // Arkada gerilen dev ağ
  const agD = cizimDoku(1024, 1024, (c, w) => { c.strokeStyle = '#fff'; c.lineCap = 'round'; c.lineWidth = 5; ag(c, w / 2, w / 2, w * .49, 14, 8, 1.15); }), agM = new THREE.MeshBasicMaterial({ map: agD, transparent: true, opacity: .3, depthWrite: false, side: THREE.DoubleSide });
  const buyuk = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), agM), sahne = new THREE.Group(); buyuk.position.z = -1.3; sahne.add(buyuk);
  let t = 0;
  const a = acKapa({
    azHareket, hiz: 7,
    uygula(q, zz, sn, acik) {
      t = acik ? t + sn : 0; const yay = azHareket ? q : q * (1 + .22 * Math.exp(-t * 3.5) * Math.sin(t * 17));
      buyuk.visible = q > .01; buyuk.scale.setScalar(Math.max(.001, yay)); buyuk.rotation.z = .25 * (1 - q); agM.opacity = .3 * Math.min(1, q * 1.5);
      const kirp = t % 3.4, kis = q * (.68 + .3 * (kirp > 3.1 ? Math.sin((kirp - 3.1) / .3 * Math.PI) : 0)); gozler.forEach(g => g(kis));
      mercek.emissiveIntensity = .12 + .35 * q; ic.rotation.z = .07 * q * Math.sin(zz * 1.3); ic.position.y = .05 * q * Math.sin(zz * 2);
    },
  });
  return {
    nesne, sahne, yaricap: 1.16, durus: [0.04, -0.4, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#3f6fb8 0%,#1c3a72 48%,#081530 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#5a4a8a 0%,#2a2352 48%,#0c0a20 100%)',
    eylem: { ac: 'Ağ at', kapat: 'Ağı topla', not: 'Büyük güç, büyük sorumluluk getirir.', degistir: a.degistir },
    sesVer(d) { ses.cal('itis', { guc: .6, hiz: d ? 1.6 : 2 }); if (d) ses.cal('yay', { guc: .35, hiz: 1.3, gecikme: .12 }); },
    guncelle: a.guncelle,
  };
}
