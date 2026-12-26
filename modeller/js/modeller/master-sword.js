import * as THREE from 'three';
import { ekleyici, kesitler, levha, torna, cizimDoku, boyHalesi, kivilcimlar, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.5; nesne.add(ic);
  const celik = new THREE.MeshPhysicalMaterial({ color: '#dfe8f2', metalness: 1, roughness: .16, emissive: '#3f9dff', emissiveIntensity: 0 }), mavi = new THREE.MeshPhysicalMaterial({ color: '#3a3fa8', metalness: .55, roughness: .3, clearcoat: .8 }), koyu = new THREE.MeshPhysicalMaterial({ color: '#262a78', metalness: .5, roughness: .35, clearcoat: .6 }), altin = new THREE.MeshStandardMaterial({ color: '#f0c040', metalness: 1, roughness: .2 }), tas = new THREE.MeshPhysicalMaterial({ color: '#ffd23c', emissive: '#ffb010', emissiveIntensity: .3, roughness: .05, clearcoat: 1, flatShading: true }), sargi = new THREE.MeshStandardMaterial({ color: '#3f8a5a', roughness: .75 });
  // Namlu: ortası oluklu, dibi genişleyen, sivri uçlu
  const d = []; for (let i = 0; i <= 80; i++) { const y = .1 + i / 80 * 1.98, uc = y > 1.72 ? Math.max(.004, 1 - (y - 1.72) / .36) : 1, w = (.118 + .035 * Math.exp(-(((y - .16) / .14) ** 2)) - .012 * y) * uc, k = .034 * uc ** .5; d.push([[w, 0], [w * .45, k], [w * .18, k * .62], [-w * .18, k * .62], [-w * .45, k], [-w, 0], [-w * .45, -k], [-w * .18, -k * .62], [w * .18, -k * .62], [w * .45, -k]].map(([x, z]) => [x, z, y])); }
  ekle(kesitler(d).rotateX(-Math.PI / 2), celik);
  // Namlu dibinde üç üçgen
  const parla = new THREE.MeshStandardMaterial({ color: '#d9a83a', metalness: .9, roughness: .3, emissive: '#ffd34a', emissiveIntensity: 0 }), uc3 = r => [[0, r], [r * .87, -r * .5], [-r * .87, -r * .5]];
  for (const z of [-1, 1]) for (const [x, y] of [[0, .036], [-.0315, -.0185], [.0315, -.0185]]) ekle(levha(uc3(.035), .008, .002), parla, x, .34 + y, z * .025);
  // Kanat biçimli siper
  for (const x of [-1, 1]) {
    ekle(levha([[0, .1], [.12, .1], [.3, .2], [.52, .16], [.62, .02], [.5, .06], [.44, -.02], [.36, .0], [.3, -.1], [.2, -.06], [.1, -.12], [0, -.12]].map(([a, b]) => [a * x, b]), .12, .035), mavi, 0, 0, 0);
    ekle(levha([[.08, .06], [.28, .13], [.46, .12], [.3, .05], [.16, -.03], [.08, -.04]].map(([a, b]) => [a * x, b]), .15, .02), koyu); ekle(new THREE.SphereGeometry(.03, 18, 12), altin, x * .6, .03, 0);
  }
  ekle(levha([[-.12, .14], [0, .2], [.12, .14], [.13, -.1], [0, -.18], [-.13, -.1]], .17, .04), mavi); for (const z of [-1, 1]) { ekle(new THREE.OctahedronGeometry(.075, 0).scale(1, 1.3, .55), tas, 0, .01, z * .09); ekle(new THREE.TorusGeometry(.078, .012, 8, 4).rotateZ(0).scale(1, 1.3, 1), altin, 0, .01, z * .085); }
  // Kabza: yeşil çapraz sargı, mavi topuz
  ekle(new THREE.CylinderGeometry(.05, .055, .5, 28), koyu, 0, -.4, 0);
  for (const s of [-1, 1]) { const n = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 7 * s, y = -.19 - i / 90 * .42; n.push(new THREE.Vector3(Math.cos(a) * .056, y, Math.sin(a) * .056)); } ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(n), 200, .013, 6), sargi); }
  ekle(torna([[0, -.86], [.03, -.85], [.085, -.77], [.09, -.72], [.06, -.66], [.07, -.63], [0, -.62]], 36), mavi); ekle(new THREE.TorusGeometry(.072, .013, 8, 30).rotateX(Math.PI / 2), altin, 0, -.64, 0);
  const h = boyHalesi({ bas: .2, kalin: .07, ic: .5, dis: .6, arkada: true }); h.material.uniforms.boy.value = 1.8; h.material.uniforms.renk.value.setStyle('#4aa8ff', THREE.LinearSRGBColorSpace); ic.add(h);
  const isik = new THREE.PointLight('#6fbaff', 0, 0, 1.3), kiv = kivilcimlar({ sayi: 80, renk: '#a8dcff', genis: 2.4, boy: 3.6, tane: 1.2 }), sahne = new THREE.Group(); isik.position.set(0, .5, 1.3); sahne.add(isik, kiv);
  let ug = null;
  const a = acKapa({ azHareket, hiz: 2.2, uygula(p, z) { const n = .9 + .1 * Math.sin(z * 2.6); celik.emissiveIntensity = .55 * p * n; parla.emissiveIntensity = 1.6 * p * n; tas.emissiveIntensity = .3 + .9 * p; h.material.uniforms.guc.value = p * n; h.visible = p > .01; isik.intensity = 4 * p; kiv.ayarla(z * 1.8, p); } });
  return {
    nesne, sahne, yaricap: 1.5, durus: [0.05, 0.4, -0.5],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#7f9a55 0%,#40562c 48%,#172211 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#2f5f9a 0%,#16305c 48%,#060f22 100%)',
    eylem: { ac: 'Uyandır', kapat: 'Uyut', not: 'Karanlığı mühürleyen kılıç, yalnızca hak eden çekebilir.', degistir: a.degistir },
    sesVer(d) { ug?.dur(.5); ug = null; if (d) { ses.cal('kilic-cek', { guc: .8, hiz: .9 }); ses.cal('sihir', { guc: .5, gecikme: .3 }); ug = ses.ugultu({ teller: [['sine', 220, .35], ['sine', 330, .28], ['sine', 440, .2], ['sine', 660, .1]], suz: 1800, titre: [.4, .3] }); ug.guc(.14, 1.2); } },
    guncelle: a.guncelle,
  };
}
