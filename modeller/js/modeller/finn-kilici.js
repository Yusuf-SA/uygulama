import * as THREE from 'three';
import { ekleyici, kesitler, torna, purus, alev, boyHalesi, kivilcimlar, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.42; nesne.add(ic);
  const ezik = purus(256, 7, 4); ezik.repeat.set(1, 1.4);
  const altin = new THREE.MeshStandardMaterial({ color: '#f0bf45', metalness: .85, roughness: .32, bumpMap: ezik, bumpScale: 3.5, emissive: '#ff6a10', emissiveIntensity: 0 }), koyuAltin = new THREE.MeshStandardMaterial({ color: '#c98a28', metalness: .9, roughness: .35 }), deri = new THREE.MeshStandardMaterial({ color: '#7a3f22', roughness: .8 }), tas = new THREE.MeshPhysicalMaterial({ color: '#d11f2c', roughness: .05, clearcoat: 1, emissive: '#ff1c10', emissiveIntensity: .15 });
  // Geniş, çentikli namlu: baklava kesit, kenarında kavga izleri
  const centik = [[.55, 1, .05], [1.12, -1, .07], [1.35, 1, .035]], dilim = [];
  for (let i = 0; i <= 90; i++) {
    const y = i / 90 * 1.92, uc = y > 1.5 ? 1 - ((y - 1.5) / .42) ** 1.5 : 1, en = Math.max(.002, (.215 - .02 * y) * uc), k = .05 * Math.max(.05, uc ** .6);
    const e = s => en - centik.reduce((t, [c, yan, d]) => t + (yan === s ? d * Math.max(0, 1 - Math.abs(y - c) / .05) : 0), 0);
    dilim.push([[e(1), 0], [en * .42, k], [-en * .42, k], [-e(-1), 0], [-en * .42, -k], [en * .42, -k]].map(([x, z]) => [x, z, y]));
  }
  ekle(kesitler(dilim).rotateX(-Math.PI / 2), altin);
  // Siper: uçları yuvarlanan kollar; kabza sargısı, topuz ve kırmızı taş
  ekle(kesitler([-.42, -.36, -.12, 0, .12, .36, .42].map(z => { const w = Math.abs(z) > .4 ? .05 : Math.abs(z) > .3 ? .085 : Math.abs(z) > .05 ? .06 : .085, y = Math.abs(z) ** 2 * .35; return Array.from({ length: 14 }, (_, j) => { const a = j / 14 * 6.283; return [Math.cos(a) * w, Math.sin(a) * w * 1.05 + y, z]; }); }), true).rotateY(Math.PI / 2), koyuAltin, 0, -.05, 0);
  ekle(new THREE.CylinderGeometry(.058, .062, .52, 28), deri, 0, -.36, 0); for (let i = 0; i < 9; i++) { const o = ekle(new THREE.TorusGeometry(.062, .013, 8, 28), new THREE.MeshStandardMaterial({ color: i % 2 ? '#8f4d2a' : '#5e2f18', roughness: .8 }), 0, -.14 - i * .054, 0); o.rotation.set(Math.PI / 2 + .16, 0, 0); }
  ekle(torna([[0, -.84], [.05, -.82], [.105, -.75], [.115, -.7], [.09, -.64], [.06, -.61], [0, -.6]], 40), koyuAltin); for (const z of [-1, 1]) { ekle(new THREE.SphereGeometry(.058, 28, 18).scale(1, 1, .5), tas, 0, -.715, z * .098); ekle(new THREE.OctahedronGeometry(.062, 1).scale(1, 1.25, .5), tas, 0, -.045, z * .088); }
  const a1 = alev({ boy: 2.35, en: .72, hiz: 1.15, sivri: .32 }), a2 = alev({ boy: 1.9, en: .5, dis: '#ff8c1a', ic: '#fff0a8', hiz: 1.6, sivri: .4 }), h = boyHalesi({ bas: .1, kalin: .1, ic: .25, dis: .5, arkada: true });
  a1.position.y = a2.position.y = -.02; h.material.uniforms.boy.value = 1.7; h.material.uniforms.renk.value.setStyle('#ff6a18', THREE.LinearSRGBColorSpace); ic.add(a1, a2, h);
  const isik = new THREE.PointLight('#ff8a2a', 0, 0, 1.3), kiv = kivilcimlar({ sayi: 90, renk: '#ffb04a', genis: 2.2, boy: 3.4, tane: 1.2 }), sahne = new THREE.Group(); isik.position.set(0, .4, 1.2); sahne.add(isik, kiv);
  let ates = null;
  const a = acKapa({ azHareket, hiz: 3, uygula(p, z) { a1.ayarla(z, p); a2.ayarla(z + 9, p * .7); h.material.uniforms.guc.value = p * .9; h.visible = p > .01; altin.emissiveIntensity = .35 * p; tas.emissiveIntensity = .15 + p; isik.intensity = p * (6 + Math.sin(z * 13) + Math.sin(z * 29)); kiv.ayarla(z * 6, p); } });
  return {
    nesne, sahne, yaricap: 1.5, durus: [0.05, 0.35, -0.55],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#6aa58a 0%,#336650 48%,#133026 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#7a2a10 0%,#35100a 48%,#100403 100%)',
    eylem: { ac: 'Alevlendir', kapat: 'Söndür', not: 'Macera zamanı! Zindanlardan çıkan en havalı ganimet.', degistir: a.degistir },
    sesVer(d) { ates?.dur(.5); ates = null; if (d) { ses.cal('kilic-cek', { guc: .8 }); ates = ses.dongu('ates', 1.1); ates.guc(.8, .7); } else ses.cal('tislama', { guc: .35, hiz: 1.2 }); },
    guncelle: a.guncelle,
  };
}
