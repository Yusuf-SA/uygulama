import * as THREE from 'three';
import { pahliKutu, kivilcimlar } from '../parca.js';

// Yandan görünüş çizgisini ene doğru uzatır; araba +z yönüne bakar
function yandan(nokta, en, pah = .025, egri = false) {
  const v = nokta.map(([z, y]) => new THREE.Vector2(z, y)), s = egri ? new THREE.Shape(new THREE.SplineCurve([...v, v[0]]).getPoints(80)) : new THREE.Shape(v);
  return new THREE.ExtrudeGeometry(s, { depth: en - 2 * pah, bevelSize: pah, bevelThickness: pah, bevelSegments: 4 }).translate(0, 0, -en / 2 + pah).rotateY(-Math.PI / 2);
}
export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), kasa = new THREE.Group();
  ic.position.y = -.78; nesne.add(ic); ic.add(kasa);
  const ekle = (g, m, x = 0, y = 0, z = 0, ust = kasa) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); ust.add(o); return o; };
  const beyaz = new THREE.MeshPhysicalMaterial({ color: '#f1f0ea', roughness: .3, clearcoat: .7, clearcoatRoughness: .15 });
  const deri = new THREE.MeshStandardMaterial({ color: '#e8e4d8', roughness: .6 });
  const gri = new THREE.MeshStandardMaterial({ color: '#9aa0a6', metalness: .8, roughness: .35 });
  const kara = new THREE.MeshStandardMaterial({ color: '#1c1d20', roughness: .82 }), taban = new THREE.MeshStandardMaterial({ color: '#4a4d52', roughness: .8 });
  const G = .98;
  // Taban, ön burun, koltuk kaidesi, arka kasa
  ekle(yandan([[-1.12, .3], [1.05, .3], [1.05, .37], [-1.12, .37]], G - .06, .015), taban);
  ekle(yandan([[.62, .34], [1.16, .3], [1.2, .42], [1.1, .6], [.86, .72], [.7, .92], [.62, .9]], G, .035), beyaz);
  ekle(yandan([[-.52, .34], [.08, .34], [.06, .62], [-.5, .62]], G - .02, .03), beyaz);
  ekle(yandan([[-1.18, .42], [-.5, .42], [-.5, .74], [-.56, .78], [-1.14, .74], [-1.2, .68]], G, .035), beyaz);
  ekle(pahliKutu(G - .16, .02, .48, .005), taban, 0, .785, -.84);
  // Koltuk: iki minder, eğik sırtlık
  for (const x of [-1, 1]) {
    ekle(pahliKutu(.43, .1, .52, .04), deri, x * .23, .71, -.2);
    ekle(pahliKutu(.43, .42, .1, .04), deri, x * .23, .98, -.47).rotation.x = -.14;
    ekle(new THREE.TorusGeometry(.09, .013, 8, 20, Math.PI), gri, x * (G / 2 - .02), .73, -.2).rotation.y = Math.PI / 2;
  }
  // Direkler ve tavan
  const cubuk = (a, b, r = .017, m = gri) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), o = ekle(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 12), m); o.position.copy(A).add(B).multiplyScalar(.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); return o; };
  for (const x of [-.44, .44]) { cubuk([x, .86, .68], [x, 1.68, .42]); cubuk([x, .74, -.62], [x, 1.68, -.7]); }
  cubuk([-.44, 1.2, .572], [.44, 1.2, .572], .011);
  ekle(yandan([[-.9, 1.68], [.62, 1.68], [.66, 1.71], [.5, 1.76], [-.1, 1.79], [-.8, 1.76], [-.94, 1.71]], G + .08, .03), beyaz);
  const cam = ekle(new THREE.PlaneGeometry(.86, .8), new THREE.MeshPhysicalMaterial({ color: '#dff0f5', transparent: true, opacity: .16, roughness: .04, side: THREE.DoubleSide, depthWrite: false }), 0, 1.27, .55);
  cam.rotation.x = -.307; cam.renderOrder = 2;
  // Direksiyon (sol koltukta)
  const direk = new THREE.Group(); direk.position.set(.23, 1.03, .42); direk.rotation.x = -1.0; kasa.add(direk);
  const simit = new THREE.Group(); direk.add(simit);
  ekle(new THREE.TorusGeometry(.13, .016, 10, 40), kara, 0, 0, 0, simit);
  for (let i = 0; i < 3; i++) { const k = ekle(pahliKutu(.022, .13, .014, .004).translate(0, .065, 0), kara, 0, 0, 0, simit); k.rotation.z = i / 3 * Math.PI * 2 + Math.PI; }
  ekle(new THREE.CylinderGeometry(.03, .03, .03, 20).rotateX(Math.PI / 2), kara, 0, 0, 0, simit);
  cubuk([.23, 1.03, .42], [.23, .78, .72], .016, kara);
  // Farlar, tampon, stoplar
  const far = new THREE.MeshStandardMaterial({ color: '#fff6d8', emissive: '#ffe9a8', emissiveIntensity: .1, roughness: .15 }), stop = new THREE.MeshStandardMaterial({ color: '#c3202a', emissive: '#ff2a20', emissiveIntensity: .1, roughness: .3 });
  for (const x of [-1, 1]) {
    ekle(new THREE.SphereGeometry(.075, 28, 16).scale(1.15, .9, .5), far, x * .33, .55, 1.15);
    ekle(new THREE.TorusGeometry(.078, .011, 8, 36).scale(1.15, .9, 1), gri, x * .33, .55, 1.15).rotation.x = -.35;
    ekle(pahliKutu(.13, .055, .03, .01), stop, x * .36, .64, -1.215);
  }
  ekle(pahliKutu(G + .02, .07, .07, .025), kara, 0, .36, 1.22); ekle(pahliKutu(G + .02, .07, .07, .025), kara, 0, .42, -1.24);
  // Tekerlekler; öndekiler direksiyonla döner
  const teker = [], on = [];
  const lastik = new THREE.TorusGeometry(.15, .078, 16, 48).rotateY(Math.PI / 2).scale(1.05, 1, 1), jant = new THREE.CylinderGeometry(.115, .115, .11, 36).rotateZ(Math.PI / 2), dis = pahliKutu(.17, .022, .05, .006);
  for (const z of [.8, -.78]) for (const x of [-1, 1]) {
    const y = new THREE.Group(), t = new THREE.Group(); y.position.set(x * .44, .225, z); y.add(t); ic.add(y); teker.push(t); if (z > 0) on.push(y);
    ekle(lastik, kara, 0, 0, 0, t); ekle(jant, beyaz, 0, 0, 0, t);
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, d = ekle(dis, kara, 0, Math.cos(a) * .222, Math.sin(a) * .222, t); d.rotation.x = a; }
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; ekle(new THREE.CylinderGeometry(.014, .014, .13, 10).rotateZ(Math.PI / 2), gri, 0, Math.cos(a) * .06, Math.sin(a) * .06, t); }
    // çamurluk: kasada koyu yay
    ekle(new THREE.TorusGeometry(.265, .02, 8, 40, Math.PI).rotateY(Math.PI / 2), kara, x * (G / 2 - .005), .25, z);
  }
  for (const z of [.8, -.78]) { const a = ekle(new THREE.CylinderGeometry(.025, .025, .8, 12).rotateZ(Math.PI / 2), taban, 0, .225, z, ic); a.renderOrder = 0; }

  const toz = kivilcimlar({ sayi: 60, renk: '#d8c69a', genis: 1.3, boy: 1, tane: 1.5 }); toz.position.set(0, -.62, -1.25); ic.parent.add(toz);
  let acik = false, hiz = 0, motor = null;
  return {
    nesne, yaricap: 1.42, durus: [0.2, 0.68, 0],
    zemin: 'radial-gradient(100% 70% at 50% 42%,#79ab57 0%,#3f7339 46%,#1f4326 100%)',
    zemin2: 'radial-gradient(100% 70% at 50% 40%,#dc8843 0%,#8f3f36 46%,#4a1f33 100%)',
    eylem: {
      ac: 'Sür', kapat: 'Dur', not: 'Mordecai ile Rigby yine işten kaytarıyor.',
      degistir(d) { acik = d; if (azHareket) far.emissiveIntensity = d ? 1.6 : .1; },
    },
    sesVer(d) {
      if (d) {
        ses.cal('korna', { guc: .5 });
        motor = ses.ugultu({ teller: [['sawtooth', 58, .5], ['square', 87, .16], ['triangle', 174, .3], ['sine', 351, .12]], suz: 620, titre: [11, .16] });
        motor.hiz(.5, .001); motor.guc(.26, .3); motor.hiz(1.25, 1.8);
      } else { motor?.hiz(.4, .5); motor?.dur(.5); motor = null; }
    },
    guncelle(sn, z) {
      if (azHareket) return false;
      hiz = THREE.MathUtils.damp(hiz, +acik, 1.6, sn);
      if (hiz < .003 && !acik) { hiz = 0; toz.ayarla(z, 0); return false; }
      const don = Math.sin(z * .9) * .32 * hiz;
      for (const t of teker) t.rotation.x += hiz * 13 * sn;
      for (const y of on) y.rotation.y = don;
      simit.rotation.z = -don * 3;
      kasa.position.y = hiz * (.012 * Math.sin(z * 23) + .014 * Math.max(0, Math.sin(z * 3.1)) * Math.sin(z * 17));
      kasa.rotation.set(-.035 * (+acik - hiz) + .008 * hiz * Math.sin(z * 13), 0, don * .1);
      far.emissiveIntensity = .1 + 1.5 * hiz; stop.emissiveIntensity = acik ? .15 : .15 + 1.6 * Math.min(1, hiz * 3);
      toz.ayarla(z * 3, hiz * .8);
      return true;
    },
  };
}
