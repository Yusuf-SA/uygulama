import * as THREE from 'three';
import { ekleyici, kafa, yama, yuzeyBoru, cizimDoku, torna, hale, yumus, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.03; nesne.add(ic);
  const kir = new THREE.MeshPhysicalMaterial({ color: '#8e0f16', metalness: .75, roughness: .24, clearcoat: 1, clearcoatRoughness: .08, side: THREE.DoubleSide }), altin = new THREE.MeshPhysicalMaterial({ color: '#d9a441', metalness: .95, roughness: .24, clearcoat: .7, side: THREE.DoubleSide }), cizgi = new THREE.MeshStandardMaterial({ color: '#1a0b0a', roughness: .7 }), koyu = new THREE.MeshStandardMaterial({ color: '#26282d', metalness: .8, roughness: .35 }), goz = new THREE.MeshBasicMaterial({ color: '#dff4ff' });
  const e = (y, m, u, a, k) => Math.max(.001, 1 - Math.abs(y > m ? (y - m) / u : (m - y) / a) ** k) ** (1 / k);
  const W = y => .68 * e(y, .18, .8, 1.42, 2.5), D = y => .83 * e(y, .2, .78, 1.75, 2.6), bas = kafa({ W, D, p: 2.45, alt: -.86, ust: .98 }), z = bas.z;
  ekle(bas.geo, kir); ekle(new THREE.CircleGeometry(1, 60).rotateX(Math.PI / 2).scale(W(-.86), 1, D(-.86)), cizgi, 0, -.86, 0); ekle(new THREE.TorusGeometry(1, .035, 10, 80).rotateX(Math.PI / 2).scale(W(-.86), 1, D(-.86)), koyu, 0, -.86, 0);
  const cift = n => [...n, ...n.slice().reverse().filter(([x]) => x > 0).map(([x, y]) => [-x, y])];
  // Kabuk çizgileri
  for (const s of [-1, 1]) { ekle(yuzeyBoru([[.24 * s, .95], [.27 * s, .75], [.3 * s, .56]], z, .008, false, .002), cizgi); ekle(yuzeyBoru([[.52 * s, .5], [.6 * s, .3], [.62 * s, .1]], z, .008, false, .002), cizgi); }
  // Kulak diskleri
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * .655, .04, -.06); g.rotation.z = -s * Math.PI / 2; ic.add(g); ekle(torna([[0, 0], [.2, 0], [.2, .035], [.16, .06], [.13, .06], [.12, .03], [0, .03]], 56), altin, 0, 0, 0, g); ekle(torna([[0, .03], [.07, .03], [.07, .055], [0, .06]], 36), kir, 0, 0, 0, g); }

  // Yüz levhası: açılınca yukarı kalkar; altında karanlık iç ve gösterge ekranı
  const YUZ = cift([[0, .37], [.16, .42], [.34, .46], [.47, .36], [.52, .16], [.53, -.08], [.55, -.22], [.47, -.46], [.33, -.7], [.18, -.79], [0, -.8]]), kuc = k => YUZ.map(([x, y]) => [x * k, (y + .17) * k - .17]);
  const hud = cizimDoku(1024, 1024, (c, w) => {
    c.fillStyle = '#020508'; c.fillRect(0, 0, w, w); c.strokeStyle = c.fillStyle = '#58d6ff'; c.lineWidth = 5;
    for (const [x, r] of [[330, 130], [694, 130]]) { for (const [k, a, b] of [[1, 0, 4.4], [.8, 1, 6], [.55, 2, 5.2]]) { c.beginPath(); c.arc(x, 390, r * k, a, b); c.stroke(); } for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; c.beginPath(); c.moveTo(x + Math.cos(a) * r * 1.08, 390 + Math.sin(a) * r * 1.08); c.lineTo(x + Math.cos(a) * r * 1.18, 390 + Math.sin(a) * r * 1.18); c.stroke(); } }
    c.beginPath(); c.moveTo(512, 250); c.lineTo(512, 530); c.moveTo(440, 390); c.lineTo(584, 390); c.stroke(); for (let i = 0; i < 7; i++) { c.fillRect(300, 610 + i * 26, 60 + (i * 53) % 130, 10); c.fillRect(730 - (60 + (i * 71) % 130), 610 + i * 26, 60 + (i * 71) % 130, 10); }
  });
  const icM = new THREE.MeshStandardMaterial({ color: '#05070a', emissiveMap: hud, emissive: '#fff', emissiveIntensity: 0, roughness: .6 }); ekle(yama(kuc(.97), z, { sis: .008, halka: 34, egri: false }), icM); ekle(yuzeyBoru(YUZ, z, .014, true, .004), cizgi);
  const men = new THREE.Group(); men.position.set(0, .42, .1); ic.add(men); const yuz = new THREE.Group(); yuz.position.set(0, -.42, -.1); men.add(yuz); const Y = (g, m) => ekle(g, m, 0, 0, 0, yuz);
  const kab = (x, y) => { const X = Math.abs(x); return z(x, y) + .035 * yumus(.02, .16, y) * yumus(.5, .3, X) - .026 * yumus(.17, .3, X) * yumus(-.12, -.3, y) * yumus(-.75, -.45, y) + .05 * yumus(.17, .04, X) * yumus(-.42, -.55, y) + .025 * yumus(.14, .02, X) * yumus(.1, -.05, y) * yumus(-.4, -.25, y); };
  Y(yama(kuc(.985), kab, { sis: .05, halka: 34, egri: false }), altin); Y(yuzeyBoru(kuc(.985), kab, .02, true, .036), altin);
  for (const s of [-1, 1]) {
    const G = [[.13, .0], [.2, .052], [.42, .085], [.45, .05], [.4, -.03], [.22, -.05]].map(([x, y]) => [x * s, y]); Y(yama(G.map(([x, y]) => [(x - .29 * s) * 1.18 + .29 * s, (y - .015) * 1.5 + .015]), kab, { sis: .066, halka: 14, egri: false }), cizgi); Y(yama(G, kab, { sis: .078, halka: 14, egri: false }), goz);
    Y(yuzeyBoru([[.14 * s, -.1], [.18 * s, -.28], [.22 * s, -.42], [.3 * s, -.56], [.31 * s, -.68]], kab, .0085, false, .052), cizgi); Y(yuzeyBoru([[.22 * s, -.42], [.36 * s, -.36], [.49 * s, -.28]], kab, .0085, false, .052), cizgi);
  }
  Y(yuzeyBoru([[-.17, -.53], [-.08, -.505], [.08, -.505], [.17, -.53]], kab, .011, false, .054), cizgi); Y(yuzeyBoru([[-.2, .4], [-.14, .24], [.14, .24], [.2, .4]], kab, .008, false, .052), cizgi);
  const h = [-1, 1].map(s => { const o = hale('#8fdcff', .34, .5); o.position.set(s * .29, .015, .86); yuz.add(o); return o; }), isik = new THREE.PointLight('#7fd4ff', 0, 0, 1.2), sahne = new THREE.Group(); isik.position.set(0, 0, 1.5); sahne.add(isik);
  const SON = new THREE.Color('#4a5a66'), YAN = new THREE.Color('#e8f8ff'); let t = 0;
  const model = { yaricap: 1.18 };
  const a = acKapa({
    azHareket, hiz: 5,
    uygula(p, zz, sn, acik) {
      t = azHareket ? (acik ? 9 : 0) : acik ? t + sn : Math.max(0, Math.min(t, 1.7) - sn * 2.2);
      const yan = yumus(0, .3, t), kalk = yumus(.9, 1.5, t); if (sn && acik && t >= .9 && t - sn < .9) ses.cal('metal', { guc: .6, hiz: 1.1 });
      goz.color.lerpColors(SON, YAN, yan); h.forEach(o => o.ayarla(yan * (1 - kalk) * .75)); isik.intensity = 2.5 * yan;
      men.rotation.x = -1.5 * kalk; men.position.y = .42 + .3 * Math.sin(kalk * Math.PI / 2); men.position.z = .1 + .18 * Math.sin(kalk * Math.PI); icM.emissiveIntensity = kalk * (1 + .12 * Math.sin(zz * 9)); model.yaricap = 1.18 + .22 * kalk; ic.position.y = -.03 - .13 * kalk;
    },
  });
  return Object.assign(model, {
    nesne, sahne, durus: [0.04, -0.42, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#5c6b78 0%,#2f3944 48%,#10151b 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#2f7a9a 0%,#153f58 48%,#061521 100%)',
    eylem: { ac: 'Çalıştır', kapat: 'Yüzünü kapat', not: 'Günaydın efendim. Sistemler çalışıyor.', degistir: a.degistir },
    sesVer(d) { if (d) { ses.onYukle('metal'); ses.cal('guc-ac', { guc: .6 }); ses.cal('itis', { guc: .4, hiz: 1.5, gecikme: .85 }); } else { ses.cal('metal', { guc: .6, gecikme: .3 }); ses.cal('guc-kapat', { guc: .4 }); } },
    guncelle: a.guncelle,
  });
}
