import * as THREE from 'three';
import { ekleyici, torna, hale, kivilcimlar, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const M = (color, ek) => new THREE.MeshPhysicalMaterial({ color, roughness: .14, clearcoat: 1, clearcoatRoughness: .05, ...ek }), kir = M('#d5202b'), beyaz = M('#eceef0'), siyah = M('#17181b', { roughness: .3 }), icM = new THREE.MeshStandardMaterial({ color: '#7d858e', metalness: .85, roughness: .3, side: THREE.BackSide }), metal = new THREE.MeshStandardMaterial({ color: '#b8bfc6', metalness: 1, roughness: .25 }), dug = M('#f4f6f7', { emissive: '#ffffff', emissiveIntensity: .05 });
  // İki yarım küre; üstteki arkadaki menteşeden açılır
  const men = new THREE.Group(), ust = new THREE.Group(); men.position.z = -1; ust.position.z = 1; men.add(ust); ic.add(men); const alt = new THREE.Group(); ic.add(alt);
  const E0 = .058; for (const [g, m, s] of [[ust, kir, 1], [alt, beyaz, -1]]) {
    const n = Array.from({ length: 41 }, (_, i) => { const a = Math.asin(E0) + (Math.PI / 2 - Math.asin(E0)) * i / 40; return new THREE.Vector2(Math.max(0, Math.cos(a)), Math.sin(a)); }); const k = new THREE.LatheGeometry(n, 96); if (s < 0) k.rotateX(Math.PI); ekle(k, m, 0, 0, 0, g);
    const i2 = new THREE.SphereGeometry(.9, 64, 24, 0, 6.283, 0, Math.PI / 2); if (s < 0) i2.rotateX(Math.PI); ekle(i2, icM, 0, .0, 0, g);
    const band = torna([[.9, 0], [.985, 0], [.985, E0], [.9, E0]], 96); if (s < 0) band.rotateX(Math.PI); ekle(band, siyah, 0, 0, 0, g); const cev = torna([[.88, .002], [.93, .002], [.93, .02], [.88, .02]], 80); if (s < 0) cev.rotateX(Math.PI); ekle(cev, metal, 0, 0, 0, g);
  }
  // Düğme alt yarıda durur
  const D = (p, m) => ekle(torna(p, 64).rotateX(Math.PI / 2), m, 0, 0, 0, alt); D([[0, .86], [.24, .86], [.24, .985], [.2, 1.01], [0, 1.01]], siyah); D([[0, 1.0], [.15, 1.0], [.15, 1.04], [.135, 1.055], [0, 1.055]], beyaz); const b = D([[0, 1.05], [.085, 1.05], [.085, 1.075], [.07, 1.09], [0, 1.09]], dug);
  ekle(new THREE.CylinderGeometry(.05, .05, .3, 20).rotateZ(Math.PI / 2), metal, 0, 0, -.985);
  // İçinden taşan enerji
  const cek = ekle(new THREE.SphereGeometry(.34, 40, 28), new THREE.MeshBasicMaterial({ color: '#fffbe6', transparent: true, toneMapped: false }), 0, .12, 0), h1 = hale('#ffe36a', 1.7, .8), h2 = hale('#ff9a4a', 2.6, 0), isik = new THREE.PointLight('#ffe9a0', 0, 0, 1.1); h1.position.y = h2.position.y = .15; isik.position.set(0, .35, .2); ic.add(h1, h2, isik);
  const serM = new THREE.MeshBasicMaterial({ color: '#fff3b8', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), ser = [0, 1, 2, 3].map(i => { const n = []; for (let j = 0; j <= 50; j++) { const t = j / 50, a = t * 7 + i * 1.571; n.push(new THREE.Vector3(Math.cos(a) * (.2 + t * .75), .1 + t * 1.5, Math.sin(a) * (.2 + t * .75))); } const o = ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(n), 90, .016, 6), serM); o.renderOrder = 4; return o; });
  const kiv = kivilcimlar({ sayi: 130, renk: '#ffe27a', genis: 3, boy: 3.6, tane: 1.6 });
  const model = { nesne, sahne: kiv, yaricap: 1.2, durus: [0.16, -0.45, 0], zemin: 'radial-gradient(90% 60% at 50% 45%,#4f9a8a 0%,#235a50 48%,#0b2521 100%)', zemin2: 'radial-gradient(90% 60% at 50% 45%,#b0702a 0%,#5a2f1c 48%,#1d0e0a 100%)' };
  let t = 0, ug = null;
  const a = acKapa({
    azHareket, hiz: 3.6,
    uygula(p, z, sn, acik) {
      t = acik ? t + sn : 0; men.rotation.x = -1.75 * p; const n = .92 + .08 * Math.sin(z * 11), pat = azHareket || !acik ? 0 : Math.exp(-t * 3);
      cek.visible = p > .02; cek.scale.setScalar(Math.max(.01, p * (n + .5 * pat))); cek.position.y = .12 + .35 * p + .04 * Math.sin(z * 2.4) * p; h1.position.y = h2.position.y = cek.position.y; h1.ayarla(p * (.75 + .25 * pat) * n, 1.3 + .6 * pat); h2.ayarla(p * .4); isik.intensity = p * (7 + 6 * pat); dug.emissiveIntensity = .05 + p * (.5 + .4 * Math.sin(z * 5));
      ser.forEach((o, i) => { o.visible = p > .05; o.rotation.y = z * 2.6 + i * .1; o.scale.set(p, p, p); }); serM.opacity = .55 * p; kiv.ayarla(z * 6, p); model.yaricap = 1.2 + .72 * p; ic.position.y = -.3 * p; ic.rotation.z = acik && t < .35 && sn ? .1 * Math.sin(t * 40) : 0; b.position.z = -.03 * Math.min(1, p * 5) * (1 - p);
    },
  });
  model.eylem = { ac: 'Seni seçtim!', kapat: 'Geri çağır', not: 'İçinde kimin olduğunu ancak sen bilirsin.', degistir: a.degistir };
  model.sesVer = d => { ug?.dur(.3); ug = null; ses.cal('pat', { guc: .8, hiz: d ? 1.2 : .9 }); if (d) { ses.cal('sihir', { guc: .6, gecikme: .12 }); ug = ses.ugultu({ teller: [['sine', 392, .3], ['sine', 494, .25], ['sine', 587, .2]], suz: 1600, titre: [6, .4] }); ug.guc(.12, .6); } else ses.cal('itis', { guc: .5, hiz: 1.4 }); };
  model.guncelle = a.guncelle;
  return model;
}
