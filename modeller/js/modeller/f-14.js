import * as THREE from 'three';
import { ekleyici, kesitler, okt, levha, cizimDoku, hale, alev, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.set(0, -.02, -.12); nesne.add(ic);
  const panel = cizimDoku(1024, 1024, (c, w) => {
    c.fillStyle = '#aab2ba'; c.fillRect(0, 0, w, w);
    for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(${Math.random() < .55 ? '80,88,98' : '215,220,225'},${Math.random() * .13})`; c.fillRect(Math.random() * w, Math.random() * w, 30 + Math.random() * 160, 20 + Math.random() * 110); }
    c.strokeStyle = 'rgba(55,62,72,.5)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) c.strokeRect(Math.random() * w, Math.random() * w, 40 + Math.random() * 170, 30 + Math.random() * 130);
  });
  panel.wrapS = panel.wrapT = THREE.RepeatWrapping;
  const boya = new THREE.MeshStandardMaterial({ map: panel, roughness: .5, metalness: .35 }), acikB = boya.clone(), koyu = new THREE.MeshStandardMaterial({ color: '#2c3036', roughness: .5, metalness: .6 }), sicak = new THREE.MeshStandardMaterial({ color: '#4a3f3a', metalness: .9, roughness: .35, side: THREE.DoubleSide });
  acikB.color.set('#dfe4e8');
  const uvle = (g, k = .45) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) * k, p.getZ(i) * k); return g; };
  // Burun ve ön gövde
  ekle(kesitler([okt(-.2, .2, -.12, .2, .6), okt(.45, .17, -.14, .2, .7), okt(1.0, .14, -.13, .14, .75), okt(1.38, .1, -.1, .07, .8), okt(1.62, .055, -.065, .025, .8), okt(1.8, .012, -.028, -.004, .8)], true), boya);
  ekle(new THREE.CylinderGeometry(.004, .008, .22, 8).rotateX(Math.PI / 2), koyu, 0, -.016, 1.88);
  // Sırt, yassı orta gövde, iki motor yuvası
  ekle(kesitler([okt(-1.42, .1, 0, .05, .5), okt(-.6, .16, 0, .16, .6), okt(-.1, .16, 0, .22, .6)], true), boya);
  ekle(uvle(levha([[-.5, .3], [-.2, .75], [.2, .75], [.5, .3], [.42, -1.2], [-.42, -1.2]], .1, .03).rotateX(Math.PI / 2)), boya, 0, .03, 0);
  const alevler = [], haleler = [];
  for (const x of [-1, 1]) {
    ekle(kesitler([okt(-1.3, .125, -.17, .07, .75, x * .29), okt(-.9, .15, -.21, .09, .55, x * .29), okt(0, .15, -.23, .08, .25, x * .3), okt(.5, .14, -.23, .06, .12, x * .31)]), boya);
    const ag = ekle(levha([[-.12, -.1], [.12, -.1], [.12, .12], [-.12, .12]], .04, .004), koyu, x * .31, -.09, .495); ag.rotation.x = .0;
    ekle(new THREE.CylinderGeometry(.13, .1, .26, 32, 1, true).rotateX(Math.PI / 2), sicak, x * .29, -.05, -1.42); ekle(new THREE.CircleGeometry(.1, 28).rotateY(Math.PI), koyu, x * .29, -.05, -1.36);
    for (let i = 0; i < 14; i++) { const b = i / 14 * 6.283, o = ekle(levha([[-.024, -.12], [.024, -.12], [.027, .12], [-.027, .12]], .012, .003).rotateX(-Math.PI / 2), koyu, x * .29 + Math.cos(b) * .118, -.05 + Math.sin(b) * .118, -1.42); o.rotation.z = b + Math.PI / 2; }
    const f = new THREE.Group(); f.position.set(x * .29, -.05, -1.45); f.rotation.x = -Math.PI / 2; ic.add(f);
    const d = alev({ boy: 1.25, en: .15, dis: '#ff6a1a', ic: '#cfe4ff', hiz: 2.6, sivri: .8 }); f.add(d); alevler.push(d);
    const h = hale('#ff8a30', .4, .7); f.add(h); haleler.push(h);
    // Dik kuyruklar ve karın yüzgeçleri
    const kk = ekle(levha([[-.62, 0], [.12, 0], [-.3, .62], [-.62, .62]], .03, .008).rotateY(-Math.PI / 2), acikB, x * .33, .08, -.95); kk.rotation.z = -x * .09;
    const uc = ekle(levha([[-.62, .5], [-.22, .5], [-.3, .62], [-.62, .62]], .034, .008).rotateY(-Math.PI / 2), koyu, x * .33, .08, -.95); uc.rotation.z = -x * .09;
    ekle(levha([[-.3, 0], [.1, 0], [-.1, -.17], [-.3, -.17]], .02, .005).rotateY(-Math.PI / 2), boya, x * .34, -.17, -.95);
  }
  // Kokpit
  ekle(kesitler([okt(.18, .1, .13, .2, .6), okt(.4, .125, .12, .335, .75), okt(.75, .12, .1, .33, .75), okt(1.02, .085, .08, .2, .75), okt(1.12, .05, .07, .115, .7)], true), new THREE.MeshPhysicalMaterial({ color: '#5a4a22', roughness: .04, metalness: .6, clearcoat: 1 }));
  for (const z of [.42, .74, .99]) { const o = ekle(new THREE.TorusGeometry(z > .9 ? .092 : .126, .009, 6, 24, Math.PI), koyu, 0, z > .9 ? .125 : .205, z); o.rotation.x = z > .9 ? -.6 : 0; }

  // Değişken açılı kanatlar ve kuyruk yüzeyleri
  const kanat = [], kuyruk = [];
  for (const x of [-1, 1]) {
    ekle(uvle(levha([[x * .3, .78], [x * .34, .78], [x * .72, .02], [x * .72, -.2], [x * .3, -.4]], .07, .015).rotateX(Math.PI / 2)), boya, 0, .055, 0); // sabit eldiven
    const k = new THREE.Group(); k.position.set(x * .56, .055, -.04); ic.add(k); kanat.push([k, x]);
    ekle(uvle(levha([[-x * .1, .2], [x * .1, .23], [x * 1.42, -.06], [x * 1.44, -.24], [x * .1, -.26], [-x * .1, -.22]], .038, .01).rotateX(Math.PI / 2)), acikB, 0, 0, 0, k);
    ekle(levha([[x * .22, -.225], [x * 1.4, -.205], [x * 1.4, -.215], [x * .22, -.235]], .042, .001).rotateX(Math.PI / 2), koyu, 0, 0, 0, k);
    const lamba = ekle(new THREE.SphereGeometry(.018, 12, 8), new THREE.MeshBasicMaterial({ color: x > 0 ? '#ff4030' : '#40ff70' }), x * 1.44, 0, -.12, k); lamba.scale.z = 2;
    const s = new THREE.Group(); s.position.set(x * .42, .0, -1.12); ic.add(s); kuyruk.push(s);
    ekle(uvle(levha([[0, .3], [x * .56, -.16], [x * .56, -.34], [0, -.22]], .026, .007).rotateX(Math.PI / 2)), acikB, 0, 0, 0, s);
  }
  let g1 = null, g2 = null;
  const isik = new THREE.PointLight('#ff8a40', 0, 0, 1.4); isik.position.set(0, .2, -1.8); ic.add(isik);
  const a = acKapa({
    azHareket, hiz: 1.7,
    uygula(p, z) {
      for (const [k, x] of kanat) k.rotation.y = x * THREE.MathUtils.lerp(-.02, .86, p);
      const t = THREE.MathUtils.smoothstep(p, .35, .95);
      alevler.forEach((f, i) => f.ayarla(z + i * 3.7, t * 1.1)); haleler.forEach((h, i) => h.ayarla(t * (.85 + .12 * Math.sin(z * 37 + i * 2))));
      isik.intensity = 4 * t;
      ic.rotation.set(-.05 * p + .02 * Math.sin(z * 1.3) * p, 0, .16 * Math.sin(z * .75) * p); ic.position.y = -.02 + .03 * Math.sin(z * 1.9) * p + .006 * Math.sin(z * 53) * t;
      for (const s of kuyruk) s.rotation.x = .1 * Math.sin(z * 1.3) * p;
    },
  });
  return {
    nesne, yaricap: 1.98, durus: [0.5, -0.68, 0.06],
    zemin: 'radial-gradient(100% 70% at 50% 40%,#7fa9c4 0%,#3b6787 46%,#173247 100%)',
    zemin2: 'radial-gradient(100% 70% at 50% 42%,#e08a4a 0%,#8a3b3c 46%,#2c1430 100%)',
    eylem: { ac: 'Art yakıcı', kapat: 'Gazı kes', not: 'Hızlanırken kanatlarını geriye toplar, yavaşlayınca yeniden açar.', degistir: a.degistir },
    sesVer(d) {
      g1?.dur(.7); g2?.dur(.5); g1 = g2 = null;
      if (d) { g1 = ses.dongu('itis', .9); g1.hiz(.6, .001); g1.guc(.75, 1.2); g1.hiz(1.05, 1.8); g2 = ses.ugultu({ teller: [['sawtooth', 62, .5], ['sawtooth', 63.3, .4], ['triangle', 910, .05]], suz: 900, titre: [17, .12] }); g2.guc(.2, 1.2); g2.hiz(1.35, 2.2); }
    },
    guncelle: a.guncelle,
  };
}
