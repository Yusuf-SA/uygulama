import * as THREE from 'three';
import { ekleyici, boru, purus, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const deri = purus(256, 12, 4); deri.repeat.set(2, 2);
  const m = (color, sheenColor) => new THREE.MeshPhysicalMaterial({ color, roughness: .38, clearcoat: .55, clearcoatRoughness: .3, bumpMap: deri, bumpScale: .8, side: THREE.DoubleSide, sheen: .5, sheenColor }), ten = m('#eba48c', '#ffd0c0'), koyu = m('#d47d70', '#ffb0a0'), acik = m('#f4c9a8', '#fff0e0');
  // Gövde: armut biçimli; üstünde kıvrımlı ağızlı boru, altında tutma sapı
  const G = (n, k = 72) => new THREE.LatheGeometry(new THREE.SplineCurve(n.map(p => new THREE.Vector2(...p))).getPoints(70), k);
  ekle(G([[0, -.55], [.2, -.54], [.42, -.42], [.55, -.18], [.54, .08], [.4, .3], [.25, .42], [.2, .55], [.22, .68]]), ten);
  const agiz = new THREE.Group(); agiz.position.y = .62; ic.add(agiz);
  const ag = G([[.03, .02], [.12, .03], [.2, .12], [.27, .3], [.42, .46], [.5, .47], [.5, .42], [.41, .36], [.31, .22], [.25, .06], [.22, 0]], 96), ap = ag.attributes.position; for (let i = 0; i < ap.count; i++) { const x = ap.getX(i), z = ap.getZ(i), r = Math.hypot(x, z), a = Math.atan2(x, z), k = Math.max(0, r - .22) / .28; ap.setY(i, ap.getY(i) + .06 * k * Math.sin(a * 5)); const s = 1 + .08 * k * Math.cos(a * 5); ap.setX(i, x * s); ap.setZ(i, z * s); } ag.computeVertexNormals(); ekle(ag, koyu, 0, 0, 0, agiz);
  const dil = ekle(new THREE.CapsuleGeometry(.055, .42, 10, 24).translate(0, .24, 0), acik, 0, .02, 0, agiz); ekle(new THREE.SphereGeometry(.09, 28, 18), acik, 0, .52, 0, dil);
  // Bel halkası ve etrafındaki yumrular
  ekle(new THREE.TorusGeometry(.245, .055, 16, 60).rotateX(Math.PI / 2), koyu, 0, .44, 0);
  const yumru = []; for (let i = 0; i < 5; i++) { const g = new THREE.Group(), a = i / 5 * 6.283; g.rotation.y = a; ic.add(g); const q = new THREE.Group(); q.position.set(0, .02, .5); g.add(q); ekle(boru([[0, 0, 0], [0, .03, .12], [0, .12, .2], [0, .23, .2]], .058, 24, false, 16), ten, 0, 0, 0, q); ekle(new THREE.SphereGeometry(.082, 24, 16), koyu, 0, .26, .2, q); ekle(new THREE.TorusGeometry(.062, .022, 10, 28), koyu, 0, 0, .03, q); yumru.push(q); }
  const sap = new THREE.Group(); sap.position.y = -.5; ic.add(sap);
  ekle(boru([[0, .06, 0], [0, -.2, .02], [.04, -.42, .06], [.02, -.6, .02]], .1, 40, false, 24), acik, 0, 0, 0, sap); for (let i = 0; i < 4; i++) ekle(new THREE.TorusGeometry(.105, .02, 8, 32).rotateX(Math.PI / 2), koyu, .012 * i, -.13 - i * .11, .012 * i + .005, sap); ekle(new THREE.SphereGeometry(.16, 32, 22).scale(1, .82, 1), koyu, .02, -.66, .02, sap); ekle(new THREE.SphereGeometry(.16, 28, 18).scale(1, .5, 1), koyu, 0, .0, 0, sap);
  const a = acKapa({
    azHareket, hiz: 5,
    uygula(p, z) {
      const s = Math.sin(z * 7), y = 1 + .11 * p * s; ic.scale.set(1 / Math.sqrt(y), y, 1 / Math.sqrt(y)); ic.rotation.z = .07 * p * Math.sin(z * 3.5); ic.position.y = .05 + .04 * p * Math.abs(s);
      agiz.scale.set(1 + .14 * p * Math.sin(z * 7 + 1), 1, 1 + .14 * p * Math.sin(z * 7 + 1)); dil.position.y = .02 + .1 * p * Math.sin(z * 9); dil.rotation.z = .3 * p * Math.sin(z * 6);
      yumru.forEach((q, i) => { q.rotation.set(-.5 * p * Math.sin(z * 8 + i * 1.3), .4 * p * Math.sin(z * 6 + i), 0); }); sap.rotation.set(0, 0, -.22 * p * Math.sin(z * 3.5));
    },
  });
  let ug = null;
  return {
    nesne, yaricap: 1.36, durus: [0.2, -0.4, 0.1],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#4f8f86 0%,#28544f 48%,#0e2422 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#8a5a9a 0%,#472a58 48%,#190d23 100%)',
    eylem: { ac: 'Çalıştır', kapat: 'Durdur', not: 'Her evde bir tane var. Ne işe yaradığını zaten biliyorsun.', degistir: a.degistir },
    sesVer(d) { ug?.dur(.2); ug = null; ses.cal('vicik', { guc: .7 }); if (d) { ses.cal('ciyak', { guc: .5, gecikme: .4 }); ug = ses.dongu('vicik', .8); ug.guc(.35, .6); } },
    guncelle: a.guncelle,
  };
}
