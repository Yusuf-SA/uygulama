import * as THREE from 'three';
import { ekleyici, kesitler, okt, levha, cubuk, pahliKutu, cizimDoku, hale, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.z = -.25; nesne.add(ic);
  // Panel çizgili, aşınmış boya; uv.y gövde boyunca metre gibi uzar
  const panel = cizimDoku(512, 512, (c, w) => {
    c.fillStyle = '#d9d8d2'; c.fillRect(0, 0, w, w);
    for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(${Math.random() < .6 ? '120,120,120' : '250,250,245'},${Math.random() * .22})`; c.fillRect(Math.random() * w, Math.random() * w, 14 + Math.random() * 90, 10 + Math.random() * 70); }
    c.strokeStyle = 'rgba(60,62,66,.55)'; c.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = Math.random() * w, y = Math.random() * w; c.strokeRect(x, y, 20 + Math.random() * 90, 16 + Math.random() * 70); }
  });
  panel.wrapS = panel.wrapT = THREE.RepeatWrapping;
  const boya = new THREE.MeshStandardMaterial({ map: panel, roughness: .55, metalness: .25 }), kirmizi = new THREE.MeshStandardMaterial({ color: '#b3372a', roughness: .6 }), koyu = new THREE.MeshStandardMaterial({ color: '#3b3e43', roughness: .5, metalness: .6 }), celik = new THREE.MeshStandardMaterial({ color: '#8f9499', roughness: .35, metalness: .9 });
  ekle(kesitler([okt(-1.25, .24, -.2, .2, .4), okt(-1.2, .28, -.24, .24, .4), okt(-.2, .28, -.24, .26, .4), okt(.35, .22, -.2, .15, .5), okt(1.7, .1, -.12, .03, .5), okt(1.92, .05, -.09, -.01, .6)]), boya);
  for (const x of [-1, 1]) { const s = ekle(kesitler([okt(.42, .006, -.05, .02, .2), okt(1.55, .006, -.055, -.02, .2)]), kirmizi, x * .16, 0, 0); s.rotation.y = -x * .087; s.position.x = x * .245; }
  // Kokpit
  const camM = new THREE.MeshPhysicalMaterial({ color: '#1a2530', roughness: .06, metalness: .3, clearcoat: 1 });
  ekle(kesitler([okt(-.16, .19, .2, .4, .5), okt(.05, .17, .18, .42, .55), okt(.55, .1, .1, .13, .6)]), camM);
  for (const [a, b] of [[[.14, .41, -.16], [.12, .425, .05]], [[-.14, .41, -.16], [-.12, .425, .05]], [[.1, .425, .05], [.055, .135, .55]], [[-.1, .425, .05], [-.055, .135, .55]], [[.13, .41, .05], [-.13, .41, .05]]]) ekle(cubuk(a, b, .011), celik);
  // Astromek droid
  const dr = ekle(new THREE.SphereGeometry(.12, 28, 14, 0, 7, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#c9ccd2', metalness: .8, roughness: .25 }), 0, .24, -.42);
  for (let i = 0; i < 5; i++) { const k = ekle(pahliKutu(.045, .05, .02, .004), new THREE.MeshStandardMaterial({ color: '#2a56b0', roughness: .4 }), Math.sin(i * 1.26) * .1, .06, Math.cos(i * 1.26) * .1, dr); k.rotation.y = i * 1.26; }
  ekle(pahliKutu(.3, .06, .5, .015), koyu, 0, .26, -.85); ekle(new THREE.CylinderGeometry(.16, .13, .06, 6).rotateX(Math.PI / 2), koyu, 0, 0, -1.27);

  // Kanatlar: kökten açılır. Her birinde motor ve uçta top
  const kanat = [], hepsi = [], lazer = [], lm = new THREE.MeshBasicMaterial({ color: '#ff5a48' }), lg = new THREE.CapsuleGeometry(.014, .34, 4, 8).rotateX(Math.PI / 2);
  const kz = [[0, -1.02], [1.42, -.98], [1.42, -.5], [0, -.22]];
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    const k = new THREE.Group(); k.position.set(x * .2, y * .02, 0); ic.add(k); kanat.push([k, x * y]);
    const w = levha(kz.map(([a, b]) => [a * x, b]), .045, .01).rotateX(Math.PI / 2), u = w.attributes.uv, q = w.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, q.getX(i) * .7, q.getZ(i) * .7);
    ekle(w, boya, 0, y * .025, 0, k);
    for (const [a, g] of [[.95, .1], [1.1, .05]]) ekle(pahliKutu(g, .05, .44, .003), kirmizi, x * a, y * .027, -.74, k);
    // Motor
    const m = new THREE.Group(); m.position.set(x * .26, y * .17, -.62); k.add(m);
    ekle(new THREE.CylinderGeometry(.13, .13, .5, 28).rotateX(Math.PI / 2), boya, 0, 0, .1, m); ekle(new THREE.CylinderGeometry(.105, .13, .1, 28).rotateX(Math.PI / 2).rotateY(Math.PI), boya, 0, 0, .39, m);
    ekle(new THREE.CylinderGeometry(.1, .1, .02, 28).rotateX(Math.PI / 2), koyu, 0, 0, .44, m); ekle(new THREE.CylinderGeometry(.075, .09, .5, 20).rotateX(Math.PI / 2), koyu, 0, 0, -.38, m); ekle(new THREE.CylinderGeometry(.1, .075, .1, 24, 1, true).rotateX(-Math.PI / 2), celik, 0, 0, -.66, m);
    for (let i = 0; i < 8; i++) { const b = i / 8 * 6.283; ekle(pahliKutu(.02, .02, .36, .004), koyu, Math.cos(b) * .132, Math.sin(b) * .132, .1, m); }
    const h = hale('#ff6a7a', .34, .7); h.position.z = -.72; m.add(h); hepsi.push(h);
    // Top
    const t = new THREE.Group(); t.position.set(x * 1.44, y * .025, -.55); k.add(t);
    ekle(new THREE.CylinderGeometry(.035, .04, .5, 14).rotateX(Math.PI / 2), boya, 0, 0, -.1, t); ekle(new THREE.CylinderGeometry(.016, .022, .95, 12).rotateX(Math.PI / 2), celik, 0, 0, .6, t); ekle(new THREE.CylinderGeometry(.05, .03, .03, 14).rotateX(Math.PI / 2), koyu, 0, 0, 1.06, t); ekle(new THREE.CylinderGeometry(.01, .01, .16, 8).rotateX(Math.PI / 2), celik, 0, 0, 1.15, t);
    const l = ekle(lg, lm, 0, 0, 0, t); l.visible = false; const lh = hale('#ff2a18', .2, .3); l.add(lh); lh.ayarla(.8); lazer.push({ l, t: 9 });
  }
  let motor = null, sira = 0, bekle = 1;
  const a = acKapa({
    azHareket, hiz: 2.4,
    uygula(p, z, sn, acik) {
      for (const [k, y] of kanat) k.rotation.z = y * (.02 + .2 * p);
      hepsi.forEach((h, i) => h.ayarla(p * (1 + .12 * Math.sin(z * 31 + i * 2)), .34));
      ic.position.y = .03 * Math.sin(z * 1.7) * p; ic.rotation.z = .07 * Math.sin(z * .9) * p;
      if (acik && sn && (bekle -= sn) < 0) { bekle = sira % 4 === 3 ? 1.1 : .17; lazer[[0, 3, 1, 2][sira++ % 4]].t = 0; ses.cal('lazer', { guc: .3, hiz: 1.15 }); }
      if (!acik) bekle = 1;
      for (const o of lazer) { o.t += sn; o.l.visible = o.t < .45; o.l.position.z = 1.3 + o.t * 11; }
    },
  });
  return {
    nesne, yaricap: 1.9, durus: [0.42, -0.62, 0.05],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#5b6f86 0%,#2d3a4c 48%,#111722 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#34305e 0%,#15132f 48%,#05050f 100%)',
    eylem: { ac: 'Saldırı düzeni', kapat: 'Kanatları kapat', not: 'Kanatlar X biçiminde açılınca dört top birden ateş eder.', degistir: a.degistir },
    sesVer(d) { motor?.dur(.4); motor = null; ses.cal('guc-ac', { guc: .3, hiz: d ? .8 : .6 }); if (d) { motor = ses.dongu('uzay-motoru', 1.1); motor.guc(.35, .8); } },
    guncelle: a.guncelle,
  };
}
