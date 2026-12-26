import * as THREE from 'three';
import { ekleyici, boru, torna, levha, pahliKutu, cizimDoku, yumus, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = .02; nesne.add(ic);
  // Kabuk: açı öne göre a, yukarıdan aşağı t. Yüz açıklığı önde
  const sekil = (a, f, h, s = 0) => { const r = 1 + s, y = Math.cos(f); return h.set(Math.sin(a) * Math.sin(f) * .84 * r, y * .86 * r - (y < 0 ? .06 * y * y : 0), Math.cos(a) * Math.sin(f) * (Math.cos(a) > 0 ? .9 : 1) * r); };
  const altF = a => THREE.MathUtils.lerp(1.24, 2.42, yumus(.78, 1.0, Math.abs(a))) - .12 * yumus(2.2, 3.1, Math.abs(a));
  const yuzey = (a0, a1, f0, f1, s, n = 90, m = 44) => {
    const g = new THREE.PlaneGeometry(1, 1, n, m), p = g.attributes.position, u = g.attributes.uv, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { const a = a0 + (a1 - a0) * u.getX(i), t = 1 - u.getY(i), A = typeof f0 === 'function' ? f0(a) : f0, B = typeof f1 === 'function' ? f1(a) : f1, f = A + (B - A) * t; sekil(a, f, v, s); p.setXYZ(i, v.x, v.y, v.z); u.setXY(i, a / 6.2832 + .5, 1 - f / 2.5); }
    g.computeVertexNormals(); return g;
  };
  // Boya: beyaz kask, yanlarda kırmızı-lacivert ok şeritleri, yıldızlar, çağrı adı
  const boya = cizimDoku(2048, 1024, (c, w, h) => {
    c.fillStyle = '#f2f1ec'; c.fillRect(0, 0, w, h);
    for (const yon of [1, -1]) {
      const X = a => w * (.5 + yon * a / 6.2832);
      const ok = (r, a, k) => { c.fillStyle = r; c.beginPath(); c.moveTo(X(a), h * .22); c.lineTo(X(a + k), h * .22); c.lineTo(X(a + k + .42), h * .52); c.lineTo(X(a + k), h * .82); c.lineTo(X(a), h * .82); c.lineTo(X(a + .42), h * .52); c.fill(); };
      ok('#c4232c', 1.12, .2); ok('#1f3c86', 1.4, .2); ok('#c4232c', 1.68, .2);
      c.fillStyle = '#1f3c86'; for (let i = 0; i < 3; i++) { c.save(); c.translate(X(2.6 - i * .02), h * (.36 + i * .16)); c.beginPath(); for (let j = 0; j < 10; j++) { const b = j / 10 * 6.283 - 1.571, r = j % 2 ? 16 : 40; c.lineTo(Math.cos(b) * r, Math.sin(b) * r); } c.fill(); c.restore(); }
    }
    c.fillStyle = '#1f3c86'; c.fillRect(w * .485, 0, w * .03, h * .2);
  });
  const kabuk = new THREE.MeshPhysicalMaterial({ map: boya, roughness: .22, clearcoat: 1, clearcoatRoughness: .08 }), koyu = new THREE.MeshStandardMaterial({ color: '#22252a', roughness: .75 }), kaucuk = new THREE.MeshStandardMaterial({ color: '#3d4a41', roughness: .7 }), gri = new THREE.MeshStandardMaterial({ color: '#9da2a8', metalness: .8, roughness: .3 });
  ekle(yuzey(-Math.PI, Math.PI, 0, altF, 0, 160, 50), kabuk);
  const icM = koyu.clone(); icM.side = THREE.BackSide; ekle(yuzey(-Math.PI, Math.PI, 0, altF, -.035, 120, 40), icM);
  const v = new THREE.Vector3(), kenar = Array.from({ length: 140 }, (_, i) => { const a = (i / 140 * 2 - 1) * Math.PI; sekil(a, altF(a), v, -.01); return [v.x, v.y, v.z]; });
  ekle(boru(kenar, .03, 280, true), koyu);
  // Vizör yuvası (sabit) ve altından inen vizör
  ekle(yuzey(-.98, .98, .5, 1.2, .055, 70, 24), kabuk);
  const yuva = [[], []]; for (let i = 0; i <= 40; i++) { const a = -.98 + i / 40 * 1.96; sekil(a, 1.2, v, .05); yuva[0].push([v.x, v.y, v.z]); } ekle(boru(yuva[0], .018, 80), koyu);
  const ad = new THREE.MeshStandardMaterial({ transparent: true, roughness: .4, map: cizimDoku(1024, 190, (c, w, h) => { c.font = '700 150px "Alegreya Sans", sans-serif'; c.textAlign = 'center'; c.fillStyle = '#1f3c86'; c.fillText('MAVERICK', w / 2, 146, w - 40); }) });
  const adG = yuzey(-.6, .6, .92, 1.12, .062, 40, 8), au = adG.attributes.uv; for (let i = 0; i < au.count; i++) au.setXY(i, (i % 41) / 40, 1 - Math.floor(i / 41) / 8); ekle(adG, ad);
  const vizor = new THREE.Group(); ic.add(vizor);
  ekle(yuzey(-.96, .96, .62, 1.74, .035, 70, 30), new THREE.MeshPhysicalMaterial({ color: '#4a2f10', metalness: .75, roughness: .05, clearcoat: 1, iridescence: .7, iridescenceIOR: 1.6, side: THREE.DoubleSide, transparent: true, opacity: .93 }), 0, 0, 0, vizor);
  for (const x of [-1, 1]) { ekle(torna([[0, 0], [.13, 0], [.13, .035], [.09, .055], [0, .055]], 36).rotateZ(-x * Math.PI / 2), koyu, x * .835, -.02, .05); ekle(torna([[0, .05], [.05, .05], [.045, .075], [0, .075]], 24).rotateZ(-x * Math.PI / 2), gri, x * .835, -.02, .05); }
  // Oksijen maskesi, hortumu ve kayışları
  const m = new THREE.Group(); m.position.set(0, -.46, .74); m.rotation.x = .14; ic.add(m);
  ekle(new THREE.SphereGeometry(.31, 40, 28).scale(1, 1.06, .82), kaucuk, 0, 0, 0, m); ekle(torna([[0, 0], [.16, 0], [.17, .07], [.14, .11], [0, .11]], 36).rotateX(Math.PI / 2), koyu, 0, -.04, .2, m);
  for (let i = -2; i <= 2; i++) ekle(pahliKutu(.2, .014, .02, .004), gri, 0, -.04 + i * .04, .31, m);
  for (const x of [-1, 1]) { ekle(torna([[0, 0], [.07, 0], [.07, .06], [0, .07]], 24).rotateZ(-x * Math.PI / 2 + x * .5), gri, x * .22, .02, .13, m); ekle(boru([[x * .24, .02, .06], [x * .45, .08, -.16], [x * .66, .14, -.42]], .032, 24).scale(1, 1, 1), koyu, 0, 0, 0, m); }
  const hy = [[0, -.22, .16], [.04, -.42, .2], [.16, -.58, .1], [.36, -.64, -.08], [.6, -.62, -.24]]; ekle(boru(hy, .062, 50), koyu, 0, 0, 0, m);
  const he = new THREE.CatmullRomCurve3(hy.map(p => new THREE.Vector3(...p))); for (let i = 1; i < 22; i++) { const o = ekle(new THREE.TorusGeometry(.066, .013, 6, 20), kaucuk, 0, 0, 0, m); he.getPointAt(i / 22, o.position); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), he.getTangentAt(i / 22)); }

  const parla = new THREE.PointLight('#ffd9a0', 0, 0, 1.2), sahne = new THREE.Group(); sahne.add(parla);
  const a = acKapa({ azHareket, hiz: 5, uygula(p, z) { vizor.rotation.x = -.62 * (1 - p); vizor.scale.setScalar(.92 + .08 * yumus(0, .5, p)); // yukarıdayken kabuğun içine girer
      parla.intensity = 7 * p; parla.position.set(1.6 * Math.sin(z * 1.2), .9, 2); } });
  return {
    nesne, sahne, yaricap: 1.2, durus: [0.1, -0.5, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#6f8a8c 0%,#374d52 48%,#142024 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#c9763f 0%,#6e3230 48%,#241220 100%)',
    eylem: { ac: 'Vizörü indir', kapat: 'Vizörü kaldır', not: 'Hız ihtiyacı hissedenlere.', degistir: a.degistir },
    sesVer(d) { ses.cal('kapi', { guc: .5, hiz: d ? 1.6 : 1.9 }); if (d) ses.cal('nefes', { guc: .7, hiz: 1, gecikme: .5 }); },
    guncelle: a.guncelle,
  };
}
