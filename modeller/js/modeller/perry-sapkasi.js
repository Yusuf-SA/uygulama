import * as THREE from 'three';
import { ekleyici, torna, purus, levha, pahliKutu, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.75; nesne.add(ic);
  const kece = purus(256, 30, 3); kece.repeat.set(4, 4);
  const kahve = new THREE.MeshStandardMaterial({ color: '#8a5230', roughness: .9, bumpMap: kece, bumpScale: 1, side: THREE.DoubleSide }), bant = new THREE.MeshStandardMaterial({ color: '#1f1713', roughness: .55 });
  // Fötr şapka: ortası çökük tepe, önden kıstırılmış; kenarı yanlarda kalkık
  const sapka = new THREE.Group(); ic.add(sapka);
  const prof = [[0, .6], [.2, .61], [.4, .62], [.5, .58], [.54, .5], [.565, .3], [.585, .1], [.6, 0], [.64, -.03], [.8, -.035], [.98, -.03], [1.06, -.02]];
  const g = new THREE.LatheGeometry(new THREE.SplineCurve(prof.map(p => new THREE.Vector2(...p))).getPoints(70).reverse(), 120), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const r = Math.hypot(x, z), a = Math.atan2(x, z);
    if (y > .02 && r < .62) { const k = Math.min(1, y / .55); x *= 1 - .1 * k - .2 * k * Math.max(0, Math.cos(a)) ** 2; y -= .17 * Math.exp(-((x / .16) ** 2)) * k ** 3 * (1 - .35 * (z > 0 ? 0 : 1)) + .1 * k ** 3 * Math.max(0, z / .55); }
    else if (r > .6) { const d = (r - .6) / .46; y += d * d * (.17 * Math.sin(a) ** 2 - .11 * Math.max(0, Math.cos(a)) + .03); }
    p.setXYZ(i, x, y, z * 1.06);
  }
  g.computeVertexNormals(); ekle(g, kahve, 0, 0, 0, sapka);
  const bg = torna([[.592, .015], [.6, .015], [.588, .155], [.58, .155]], 96), bp = bg.attributes.position; for (let i = 0; i < bp.count; i++) { const a = Math.atan2(bp.getX(i), bp.getZ(i)), k = Math.min(1, bp.getY(i) / .55); bp.setX(i, bp.getX(i) * (1 - .1 * k - .2 * k * Math.max(0, Math.cos(a)) ** 2) * 1.004); bp.setZ(i, bp.getZ(i) * 1.064); } bg.computeVertexNormals(); ekle(bg, bant, 0, 0, 0, sapka);
  ekle(pahliKutu(.02, .13, .16, .008), bant, .585, .085, .05, sapka);

  // Ajan P: şapkanın altından çıkan ornitorenk
  const ajan = new THREE.Group(); ic.add(ajan);
  const mavi = new THREE.MeshStandardMaterial({ color: '#189c9a', roughness: .75 }), turuncu = new THREE.MeshPhysicalMaterial({ color: '#f5921e', roughness: .4, clearcoat: .3 }), beyaz = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: .2, clearcoat: 1 }), kara = new THREE.MeshPhysicalMaterial({ color: '#2a1408', roughness: .15, clearcoat: 1 });
  const E = (geo, m, x, y, z, u = ajan) => ekle(geo, m, x, y, z, u);
  E(new THREE.CapsuleGeometry(.4, .62, 14, 44), mavi, 0, .72, 0); 
  for (const x of [-1, 1]) {
    E(new THREE.SphereGeometry(.13, 32, 22).scale(1, 1.05, .6), beyaz, x * .17, 1.08, .34); E(new THREE.SphereGeometry(.062, 24, 16).scale(1, 1.1, .5), kara, x * .15, 1.075, .412);
    const kas = E(new THREE.CapsuleGeometry(.022, .15, 6, 10), mavi, x * .17, 1.215, .37); kas.rotation.z = Math.PI / 2 + x * .3; kas.material = kara;
    // Kollar belde, ayaklar turuncu
    const k = new THREE.Group(); k.position.set(x * .38, .78, .02); ajan.add(k); const o = E(new THREE.CapsuleGeometry(.062, .3, 8, 16), mavi, x * .1, -.1, .02, k); o.rotation.z = x * .85; const o2 = E(new THREE.CapsuleGeometry(.055, .24, 8, 16), mavi, x * .08, -.28, .1, k); o2.rotation.set(-.5, 0, x * -.85); E(new THREE.SphereGeometry(.08, 20, 14).scale(1, .8, 1), mavi, -x * .02, -.36, .2, k);
    const ay = E(levha([[0, -.1], [.09, .02], [.19, .2], [.07, .17], [0, .24], [-.07, .17], [-.19, .2], [-.09, .02]], .05, .015, true).rotateX(Math.PI / 2), turuncu, x * .2, .035, .2); ay.scale.z = 1.15;
  }
  const gaga = E(new THREE.SphereGeometry(.3, 44, 24).scale(1.22, .3, .95), turuncu, 0, .9, .42); E(new THREE.TorusGeometry(.285, .008, 6, 60, Math.PI).rotateX(Math.PI / 2).scale(1.23, 1, .96), kara, 0, .885, .425).rotation.y = 0;
  const kuy = E(levha([[-.17, 0], [.17, 0], [.24, .3], [.2, .56], [0, .64], [-.2, .56], [-.24, .3]], .07, .025, true), turuncu, 0, .18, -.36); kuy.rotation.x = -1.05; for (let i = -2; i <= 2; i++) for (const s of [-1, 1]) { const c = ekle(pahliKutu(.012, .48, .078, .003), kahve, i * .07, .32, 0, kuy); c.rotation.z = s * .6; }
  void gaga;
  let hop = 0;
  const a = acKapa({
    azHareket, hiz: 4.5,
    uygula(q, z, sn, acik) {
      hop = acik && sn ? hop + sn : 0;
      ajan.visible = q > .01; ajan.scale.set(.75 + .25 * q, Math.max(.01, q), .75 + .25 * q); ajan.position.y = 0;
      const sek = q * .06 * Math.exp(-hop * 1.6) * Math.sin(hop * 14); ajan.scale.y += sek;
      sapka.position.y = .28 + (1.16 + sek) * q; sapka.scale.setScalar(1 - .32 * q); sapka.rotation.set(.04 * q, 0, q * .05 * Math.sin(z * 1.8)); ajan.rotation.z = .02 * q * Math.sin(z * 1.8);
    },
  });
  return {
    nesne, yaricap: 1.2, durus: [0.14, -0.42, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#4f9d8f 0%,#24594f 48%,#0c2622 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#c97a35 0%,#6f3c1d 48%,#25130a 100%)',
    eylem: { ac: 'Altına bak', kapat: 'Şapkayı indir', not: 'Bir ornitorenk mi? Hayır, Ornitorenk Perry!', degistir: a.degistir },
    sesVer(d) { if (d) { ses.cal('yay', { guc: .4, hiz: 1.1 }); ses.cal('pat', { guc: .7, hiz: .9, gecikme: .18 }); } else ses.cal('pat', { guc: .6, hiz: .7 }); },
    guncelle: a.guncelle,
  };
}
