import * as THREE from 'three';
import { ekleyici, levha, torna, birKez, yumus } from '../parca.js';

// Yarasa biçimi; yarasa ışığı da bunu kullanır. Genişliği yaklaşık 2.3
export function yarasa(k = 1) {
  const s = new THREE.Shape(), q = (a, b, x, y) => s.quadraticCurveTo(a * k, b * k, x * k, y * k), l = (x, y) => s.lineTo(x * k, y * k);
  s.moveTo(0, -.42 * k); q(.06, -.16, .3, -.3); q(.36, -.04, .66, -.2); q(.7, .0, 1.16, .04); q(1.02, .34, .6, .42); q(.62, .2, .4, .14); q(.24, .12, .16, .2); l(.1, .38); l(.05, .26); l(-.05, .26); l(-.1, .38); l(-.16, .2); q(-.24, .12, -.4, .14); q(-.62, .2, -.6, .42); q(-1.02, .34, -1.16, .04); q(-.7, .0, -.66, -.2); q(-.36, -.04, -.3, -.3); q(-.06, -.16, 0, -.42);
  return s;
}
export function kur({ azHareket, ses, eylemKapat }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const celik = new THREE.MeshPhysicalMaterial({ color: '#c3c9d1', metalness: 1, roughness: .16, clearcoat: .4 }), siyah = new THREE.MeshPhysicalMaterial({ color: '#23262c', metalness: .7, roughness: .32, clearcoat: .8 }), gri = new THREE.MeshStandardMaterial({ color: '#4b515b', metalness: .9, roughness: .3 });
  // Bilenmiş çelik kenar, üstünde siyah gövde ve kabartma
  const kes = new THREE.ExtrudeGeometry(yarasa(), { depth: .012, bevelSize: .075, bevelOffset: -.075, bevelThickness: .036, bevelSegments: 1, curveSegments: 20 }).translate(0, 0, -.006); ekle(kes, celik);
  const ust = new THREE.ExtrudeGeometry(yarasa(), { depth: .05, bevelSize: .02, bevelOffset: -.085, bevelThickness: .02, bevelSegments: 2, curveSegments: 20 }).translate(0, 0, -.025); ekle(ust, siyah);
  for (const z of [-1, 1]) {
    const g = new THREE.Group(); g.rotation.y = z < 0 ? Math.PI : 0; ic.add(g);
    ekle(torna([[0, .05], [.13, .05], [.13, .062], [.1, .072], [.085, .06], [0, .06]], 48).rotateX(Math.PI / 2), gri, 0, 0, 0, g); ekle(levha(yarasa(.075), .014, .003), celik, 0, .0, .066, g);
    for (const s of [-1, 1]) { ekle(levha([[.2 * s, .05], [.52 * s, .2], [.72 * s, .28], [.6 * s, .16], [.24 * s, -.02]], .02, .006), gri, 0, 0, .046, g); ekle(new THREE.CylinderGeometry(.022, .022, .02, 20).rotateX(Math.PI / 2), celik, s * .82, .16, .042, g); }
  }
  const e = birKez({
    sure: 2.6, eylemKapat,
    uygula(t) {
      // Geri çekil, fırla, geniş bir yay çiz, geri dön
      const u = yumus(.08, .92, t), a = u * Math.PI * 2, g = -.35 * Math.sin(yumus(0, .1, t) * Math.PI);
      ic.position.set(Math.sin(a) * 1.5, .35 * Math.sin(a * 2) + g * .3, -3.6 * (1 - Math.cos(a))); ic.rotation.set(-1.15 * Math.sin(yumus(.05, .95, t) * Math.PI), 0, -u * Math.PI * 14);
    },
  });
  return {
    nesne, yaricap: 1.3, durus: [0.1, -0.45, 0.12],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#66707c 0%,#343b45 48%,#11151b 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#3a4a70 0%,#18213a 48%,#060a14 100%)',
    eylem: azHareket ? undefined : { ac: 'Fırlat', kapat: 'Dönüyor…', not: 'Gölgelerden çıkar, yine gölgelere döner.', degistir: e.degistir },
    sesVer(d) { if (d) { ses.cal('savrulma', { guc: .9, hiz: 1.1 }); ses.cal('savrulma', { guc: .5, hiz: 1.4, gecikme: 1.4 }); ses.cal('metal', { guc: .7, hiz: 1.3, gecikme: 2.4 }); } },
    guncelle: e.guncelle,
  };
}
