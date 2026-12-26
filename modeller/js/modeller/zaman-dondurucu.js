import * as THREE from 'three';
import { torna, ekleyici, cizimDoku, zincir, kivilcimlar, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.12; nesne.add(ic);
  const altin = new THREE.MeshStandardMaterial({ color: '#e2b04a', metalness: 1, roughness: .2 });
  // Yassı halka: dış çember. Yüzünde işlenmiş yazı
  const halka = (r0, r1, k) => torna([[r0, -k], [r1, -k], [r1 + .012, 0], [r1, k], [r0, k], [r0 - .008, 0], [r0, -k]], 128).rotateX(Math.PI / 2);
  const yazi = cizimDoku(1024, 1024, (c, w) => {
    c.fillStyle = '#e2b04a'; c.fillRect(0, 0, w, w); c.fillStyle = '#4a2c08'; c.font = '700 50px Almendra, Georgia, serif'; c.textAlign = 'center';
    const s = 'I mark the hours, every one  ✦  Nor have I yet outrun the sun  ✦  ';
    for (let i = 0; i < s.length; i++) { c.save(); c.translate(w / 2, w / 2); c.rotate(i / s.length * Math.PI * 2); c.fillText(s[i], 0, -w * .438); c.restore(); }
  });
  const yuz = new THREE.MeshStandardMaterial({ map: yazi, metalness: .9, roughness: .3 });
  ekle(halka(.9, 1.06, .035), altin);
  for (const y of [0, Math.PI]) { const o = ekle(new THREE.RingGeometry(.91, 1.05, 128, 1), yuz); o.rotation.y = y; o.translateZ(.037); const u = o.geometry.attributes.uv, q = o.geometry.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, q.getX(i) / 2.1 + .5, q.getY(i) / 2.1 + .5); }
  // İç halkalar: biri yatay, biri dikey eksende döner
  const orta = new THREE.Group(), icte = new THREE.Group(); ic.add(orta); orta.add(icte);
  ekle(halka(.74, .83, .028), altin, 0, 0, 0, orta); ekle(halka(.6, .67, .024), altin, 0, 0, 0, icte);
  for (const x of [-1, 1]) { ekle(new THREE.CylinderGeometry(.018, .018, .1, 12).rotateZ(Math.PI / 2), altin, x * .87, 0, 0); ekle(new THREE.SphereGeometry(.03, 16, 12), altin, x * .87, 0, 0); ekle(new THREE.CylinderGeometry(.016, .016, .1, 12), altin, 0, x * .705, 0, orta); }
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; ekle(new THREE.SphereGeometry(.014, 10, 8), altin, Math.cos(a) * .785, Math.sin(a) * .785, .032, orta); }

  // Kum saati
  const saat = new THREE.Group(); icte.add(saat);
  const p = []; for (let i = 0; i <= 30; i++) { const y = -1 + i / 15; p.push(new THREE.Vector2(.022 + .165 * Math.sin(Math.min(1, Math.abs(y) * 1.25) * Math.PI / 2) ** 1.5 * (1 - .22 * Math.max(0, Math.abs(y) - .72) / .28), y * .34)); }
  const cam = new THREE.MeshPhysicalMaterial({ color: '#eaf6ff', transparent: true, opacity: .22, roughness: .02, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
  ekle(new THREE.LatheGeometry(p, 48), cam, 0, 0, 0, saat).renderOrder = 3;
  for (const y of [-1, 1]) ekle(torna(y > 0 ? [[0, .33], [.2, .33], [.22, .355], [.2, .385], [.1, .4], [.05, .45], [0, .46]] : [[0, -.46], [.05, -.45], [.1, -.4], [.2, -.385], [.22, -.355], [.2, -.33], [0, -.33]], 48), altin, 0, 0, 0, saat);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; ekle(new THREE.CylinderGeometry(.012, .012, .7, 10), altin, Math.sin(a) * .195, 0, Math.cos(a) * .195, saat); }
  const kum = new THREE.MeshStandardMaterial({ color: '#fff0c8', emissive: '#ffc95a', emissiveIntensity: .25, roughness: .8 });
  const ust = ekle(new THREE.ConeGeometry(.15, .2, 32).rotateX(Math.PI).translate(0, .125, 0), kum, 0, 0, 0, saat), alt = ekle(new THREE.ConeGeometry(.155, .17, 32).translate(0, .085, 0), kum, 0, -.33, 0, saat);
  const akan = ekle(new THREE.CylinderGeometry(.006, .006, .3, 6), kum, 0, -.13, 0, saat);
  // Askı
  ekle(torna([[0, 0], [.05, .01], [.035, .06], [.05, .1], [0, .11]], 24), altin, 0, 1.05, 0); ekle(new THREE.TorusGeometry(.07, .016, 10, 32), altin, 0, 1.21, 0);
  for (const y of [1, -1]) ic.add(zincir([[.03 * y, 1.27, 0], [.3 * y, 1.4, 0], [.75 * y, 1.56, -.08], [1.4 * y, 1.85, -.3], [2.4 * y, 2.5, -.8]], 46, altin, .034));

  const zerre = kivilcimlar({ sayi: 90, renk: '#ffd98a', genis: 2.6, boy: 2.8, tane: 1.1 });
  let tik = null;
  const a = acKapa({
    azHareket, hiz: 1.6, surekli: true,
    uygula(p, z, sn) {
      orta.rotation.x += sn * (.25 + p * 5.5); icte.rotation.y -= sn * (.2 + p * 7);
      saat.rotation.x += sn * p * 2.2;
      const k = (z * .08) % 1; ust.scale.setScalar(Math.max(.05, Math.cbrt(1 - k))); alt.scale.setScalar(Math.max(.05, Math.cbrt(k))); akan.visible = k < .97;
      kum.emissiveIntensity = .25 + 1.6 * p;
      zerre.ayarla(-z * 5 * p + z * .3, p);
    },
  });
  orta.rotation.x = .5; icte.rotation.y = .7;
  return {
    nesne, sahne: zerre, yaricap: 1.36, durus: [0.1, -0.36, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#7d3d3f 0%,#48201f 48%,#1c0b0c 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#8a6a2c 0%,#4a3314 48%,#1b1107 100%)',
    eylem: { ac: 'Zamanı geri çevir', kapat: 'Durdur', not: 'Her tur bir saat geri götürür. Kendine görünmemeye dikkat et.', degistir: a.degistir },
    sesVer(d) { tik?.dur(.2); tik = null; if (d) { ses.cal('sihir', { guc: .4, hiz: .8 }); tik = ses.dongu('tiktak', 1); tik.guc(.8, .2); tik.hiz(2, 2); } },
    guncelle: a.guncelle,
  };
}
