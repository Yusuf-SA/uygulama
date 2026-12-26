import * as THREE from 'three';
import { ekleyici, pahliKutu, levha, torna, hale, yumus, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const B = (color, ek) => new THREE.MeshPhysicalMaterial({ color, roughness: .32, clearcoat: .8, metalness: .25, ...ek }), kir = B('#c01f26'), mavi = B('#1f3f9e'), gri = B('#a9afb6', { metalness: .85, roughness: .28 }), koyu = B('#26292e', { metalness: .5 }), cam = B('#3b6f9c', { roughness: .06, clearcoat: 1, metalness: .5 }), sari = B('#ffcf4a', { emissive: '#ffb02a', emissiveIntensity: .25 }), lastik = new THREE.MeshStandardMaterial({ color: '#141516', roughness: .85 }), goz = new THREE.MeshBasicMaterial({ color: '#8fe0ff' });
  const K = (e, b, d, m, x, y, z, u, p = .018) => ekle(pahliKutu(e, b, d, p), m, x, y, z, u);
  const teker = (x, y, z, u, r = .19) => { const s = Math.sign(x) || 1, g = new THREE.Group(); g.position.set(x, y, z); g.rotation.z = -s * Math.PI / 2; u.add(g); ekle(torna([[0, -.07], [r - .02, -.07], [r, -.05], [r, .05], [r - .02, .07], [r * .62, .07], [r * .6, .04], [0, .04]], 40), lastik, 0, 0, 0, g); ekle(torna([[r * .6, .042], [r * .5, .07], [r * .2, .05], [r * .2, .085], [0, .085]], 32), gri, 0, 0, 0, g); };

  // Kabin: kamyonda ön taraf, robotta göğüs
  const kab = new THREE.Group(); ic.add(kab);
  K(.98, .52, .56, kir, 0, .3, 0, kab, .035); K(.9, .36, .5, kir, 0, -.12, 0, kab, .03);
  for (const s of [-1, 1]) { K(.36, .27, .03, koyu, s * .22, .34, .275, kab); K(.32, .23, .03, cam, s * .22, .34, .285, kab, .01); K(.03, .23, .24, cam, s * .485, .34, .06, kab, .01); K(.16, .1, .04, sari, s * .33, -.02, .255, kab, .012); K(.05, .05, .05, sari, s * .3, .585, .16, kab, .01);
    ekle(new THREE.CylinderGeometry(.042, .042, .86, 20), gri, s * .55, .42, -.2, kab); ekle(torna([[.03, .42], [.042, .42], [.042, .47], [.03, .47]], 20), koyu, s * .55, .42, -.2, kab); ekle(new THREE.CylinderGeometry(.056, .056, .3, 20), koyu, s * .55, .3, -.2, kab); teker(s * .47, -.24, .02, kab); K(.14, .06, .44, koyu, s * .46, -.03, .02, kab); }
  K(.38, .34, .05, koyu, 0, -.1, .25, kab); for (let i = 0; i < 7; i++) K(.34, .022, .04, gri, 0, -.23 + i * .043, .265, kab, .006); K(.96, .1, .1, gri, 0, -.31, .25, kab, .02); K(.94, .035, .57, gri, 0, .1, .002, kab, .008);
  for (let i = -1; i <= 1; i++) K(.05, .035, .05, sari, i * .11, .58, .2, kab, .008);

  // Baş: kabinin içinden yükselir
  const bas = new THREE.Group(); kab.add(bas);
  K(.2, .14, .2, koyu, 0, -.02, 0, bas); K(.3, .3, .3, mavi, 0, .16, 0, bas, .04); K(.2, .13, .05, gri, 0, .085, .145, bas, .015); K(.225, .055, .02, koyu, 0, .185, .145, bas, .005); for (const s of [-1, 1]) { K(.07, .03, .02, goz, s * .055, .186, .152, bas, .004); K(.055, .24, .2, mavi, s * .165, .15, .01, bas, .012); ekle(new THREE.CylinderGeometry(.014, .018, .26, 12), mavi, s * .195, .3, 0, bas); ekle(torna([[0, 0], [.05, 0], [.05, .03], [0, .03]], 24).rotateZ(-s * Math.PI / 2), gri, s * .19, .16, 0, bas); }
  ekle(levha([[-.035, 0], [.035, 0], [.045, .16], [0, .2], [-.045, .16]], .06, .012), gri, 0, .215, .14, bas); K(.05, .07, .28, mavi, 0, .33, 0, bas, .012);
  const gz = hale('#7fd8ff', .2, 0); gz.position.set(0, .186, .2); bas.add(gz);

  // Kollar: kamyonda kabinin arkasında uzanır, robotta yanlara iner
  const kol = [-1, 1].map(s => {
    const o = new THREE.Group(), d = new THREE.Group(); ic.add(o); K(.24, .27, .32, kir, 0, 0, 0, o, .03); K(.18, .3, .2, kir, 0, -.25, 0, o); K(.02, .14, .16, gri, s * .12, 0, 0, o, .005); d.position.y = -.4; o.add(d); K(.22, .4, .26, kir, 0, -.16, .0, d, .03); K(.225, .05, .265, gri, 0, -.05, 0, d, .008); K(.05, .22, .02, mavi, 0, -.18, .135, d, .005);
    const el = new THREE.Group(); el.position.y = -.42; d.add(el); K(.17, .15, .19, mavi, 0, 0, 0, el, .02); for (let i = 0; i < 4; i++) K(.05, .1, .04, mavi, -s * .06, -.07, -.066 + i * .044, el, .01); K(.05, .09, .05, mavi, -s * .06, .0, .11, el, .01); return { o, d, el, s };
  });
  // Bacaklar: kamyonda arka şasi
  const bacak = [-1, 1].map(s => {
    const o = new THREE.Group(), d = new THREE.Group(); ic.add(o); K(.26, .42, .28, gri, 0, -.18, 0, o, .025); d.position.y = -.4; o.add(d); K(.36, .74, .38, mavi, 0, -.35, 0, d, .035); K(.24, .16, .05, gri, 0, -.08, .195, d, .015); K(.2, .3, .03, koyu, 0, -.38, .19, d, .01); for (let i = 0; i < 4; i++) K(.17, .025, .03, gri, 0, -.28 - i * .06, .2, d, .006); K(.05, .5, .3, gri, s * .185, -.32, 0, d, .012);
    teker(s * .25, -.16, -.04, d, .185); teker(s * .25, -.54, -.04, d, .185);
    const ay = new THREE.Group(); ay.position.y = -.72; d.add(ay); K(.38, .13, .56, mavi, 0, -.03, .06, ay, .03); K(.3, .07, .1, gri, 0, -.04, .32, ay, .015); K(.1, .06, .03, kirM(), s * .1, -.0, -.23, ay, .01); return { o, d, ay, s };
  });
  function kirM() { return kirM.m ??= B('#e02a22', { emissive: '#ff1c10', emissiveIntensity: .3 }); }
  const isik = new THREE.PointLight('#8fd8ff', 0, 0, 1.3), sahne = new THREE.Group(); isik.position.set(0, .8, 1.8); sahne.add(isik);
  const model = { nesne, sahne, durus: [0.14, -0.6, 0], zemin: 'radial-gradient(90% 60% at 50% 45%,#8a7a62 0%,#4a4034 48%,#1a1611 100%)', zemin2: 'radial-gradient(90% 60% at 50% 45%,#4a68a8 0%,#22345e 48%,#0a1124 100%)' };
  const ara = THREE.MathUtils.lerp; let t = 0;
  const kon = q => {
    // Sıra: bacaklar iner, gövde doğrulur, kollar ayrılır, baş çıkar
    const b = yumus(0, .42, q), k = yumus(.3, .72, q), e = yumus(.62, .85, q), h = yumus(.74, .98, q);
    kab.position.set(0, ara(-.12, .55, b), ara(.52, 0, b));
    bas.position.y = ara(.16, .6, h); bas.scale.setScalar(.6 + .4 * h); bas.visible = h > .01; gz.ayarla(h * .3);
    for (const { o, d, el, s } of kol) { o.position.set(s * ara(.2, .68, k), ara(.12, .82, b), ara(.12, -.02, b)); o.rotation.set(ara(Math.PI / 2, .06, k), 0, s * .1 * Math.sin(k * Math.PI) + s * .07 * k); d.rotation.x = -.35 * k; el.position.y = ara(-.12, -.42, e); }
    for (const { o, d, ay, s } of bacak) { o.position.set(s * ara(.2, .24, b), ara(-.26, .18, b), ara(.2, 0, b)); o.rotation.set(ara(Math.PI / 2, 0, b), 0, s * .07 * b); d.rotation.x = 0; ay.rotation.x = ara(1.35, 0, yumus(.35, .6, q)); ay.position.y = ara(-.62, -.72, b); }
    ic.position.y = ara(.1, .02, b); model.yaricap = ara(1.42, 1.6, b);
  };
  const a = acKapa({
    azHareket, hiz: 1.9,
    uygula(p, z, sn, acik) {
      t = acik ? t + sn : 0; kon(Math.min(1, p * 1.04)); const s = yumus(.94, 1, p); isik.intensity = 2.5 * p;
      if (s > 0 && !azHareket) { kol[1].o.rotation.z += .05 * s * Math.sin(z * 1.7); kol[1].d.rotation.x -= .25 * s * (1 + Math.sin(z * 1.1)); bas.rotation.y = .3 * s * Math.sin(z * .8); ic.rotation.z = 0; ic.position.y += .008 * s * Math.sin(z * 2.2); } else bas.rotation.y = 0;
    },
  });
  model.eylem = { ac: 'Dönüş!', kapat: 'Kamyona dön', not: 'Autobotlar, dönüşün ve yola çıkın!', degistir: a.degistir };
  model.sesVer = d => { ses.cal('metal', { guc: .8, hiz: .7 }); ses.cal('itis', { guc: .6, hiz: d ? .7 : 1, gecikme: .1 }); ses.cal('metal', { guc: .6, hiz: 1, gecikme: .45 }); ses.cal('guc-ac', { guc: .5, hiz: d ? 1.2 : .7, gecikme: .5 }); ses.cal('metal', { guc: .8, hiz: 1.3, gecikme: 1.1 }); if (!d) ses.cal('korna', { guc: .5, hiz: .7, gecikme: 1.6 }); };
  model.guncelle = a.guncelle;
  return model;
}
