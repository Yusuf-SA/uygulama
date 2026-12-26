import * as THREE from 'three';
import { ekleyici, torna, levha, cubuk, pahliKutu, cizimDoku, hale, yumus, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.z = -.22; nesne.add(ic);
  // Yamalı gövde boyası; doku yukarıdan izdüşer
  let t0 = 7; const r = () => (t0 = t0 * 16807 % 2147483647) / 2147483647;
  const ciz = renk => (c, w, h) => {
    t0 = 7; c.fillStyle = renk ? '#cbc8bf' : '#999'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 620; i++) { const a = r() * w, b = r() * h, e = 14 + r() * 74, f = 10 + r() * 50, k = r(); c.fillStyle = renk ? (k < .04 ? '#8a3f34' : k < .07 ? '#b08d4f' : k < .5 ? '#bdbab1' : k < .8 ? '#d8d5cc' : '#a5a39b') : `hsl(0 0% ${45 + k * 30}%)`; c.fillRect(a, b, e, f); c.strokeStyle = renk ? 'rgb(60 58 54/.45)' : '#222'; c.lineWidth = 2; c.strokeRect(a, b, e, f); }
    c.strokeStyle = renk ? 'rgb(50 48 45/.6)' : '#000'; c.lineWidth = 4; const X = w / 2, Y = h * .43; for (const q of [.13, .25, .37]) { c.beginPath(); c.arc(X, Y, q * w, 0, 7); c.stroke(); } for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; c.beginPath(); c.moveTo(X + Math.cos(a) * w * .13, Y + Math.sin(a) * w * .13); c.lineTo(X + Math.cos(a) * w * .42, Y + Math.sin(a) * w * .42); c.stroke(); }
    if (renk) for (let i = 0; i < 60; i++) { const a = r() * w, b = r() * h, g = c.createRadialGradient(a, b, 0, a, b, 60); g.addColorStop(0, 'rgb(40 35 30/.28)'); g.addColorStop(1, 'rgb(40 35 30/0)'); c.fillStyle = g; c.fillRect(a - 60, b - 60, 120, 120); }
  };
  const govde = new THREE.MeshStandardMaterial({ map: cizimDoku(1024, 1200, ciz(true)), bumpMap: cizimDoku(1024, 1200, ciz(false), false), bumpScale: 4, roughness: .6, metalness: .15 }), gri = new THREE.MeshStandardMaterial({ color: '#8b8982', roughness: .6, metalness: .3 }), koyu = new THREE.MeshStandardMaterial({ color: '#3b3a38', roughness: .7, metalness: .3 }), acik = new THREE.MeshStandardMaterial({ color: '#cfccc3', roughness: .55, metalness: .15 }), cam = new THREE.MeshPhysicalMaterial({ color: '#12181f', roughness: .08, clearcoat: 1 });
  const uv = g => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 2.5 + .5, 1 - (p.getZ(i) * -1 / 2.93 + .43)); return g; };
  ekle(uv(torna([[0, -.2], [.3, -.2], [.5, -.17], [1.0, -.055]], 96)), govde); ekle(uv(torna([[1.0, .055], [.5, .17], [.3, .2], [0, .2]], 96)), govde); ekle(torna([[.985, -.055], [.985, .055]], 96), koyu);
  for (let i = 0; i < 70; i++) { const a = i / 70 * 6.283, h = .03 + (i * 37 % 10) * .006, o = ekle(new THREE.BoxGeometry(.05 + (i * 13 % 7) * .006, h * 1.6, .03), i % 3 ? gri : koyu, Math.sin(a) * .99, 0, Math.cos(a) * .99); o.rotation.y = a; }
  // Öndeki iki çene
  for (const s of [-1, 1]) {
    const n = [[.09, .7], [.66, .62], [.56, 1.2], [.42, 1.66], [.24, 1.68], [.2, 1.3], [.09, 1.22]].map(([x, z]) => [x * s, z]);
    ekle(uv(levha(n, .2, .03).rotateX(Math.PI / 2)), govde); ekle(levha(n.map(([x, z]) => [x * .97 + .01 * s, z * .985]), .08, .005).scale(1.03, 1.02, 1).rotateX(Math.PI / 2), koyu);
    ekle(pahliKutu(.16, .1, .3, .015), gri, s * .33, .11, 1.25); ekle(pahliKutu(.1, .06, .12, .01), koyu, s * .33, .13, 1.55); ekle(new THREE.CylinderGeometry(.05, .05, .03, 20), koyu, s * .4, .11, .95);
    // Yandaki yanaşma kolları
    ekle(new THREE.CylinderGeometry(.17, .17, .3, 32).rotateZ(Math.PI / 2), acik, s * .98, 0, 0); ekle(torna([[.1, 0], [.17, 0], [.17, .03], [.1, .03]], 32).rotateZ(-s * Math.PI / 2), koyu, s * 1.13, 0, 0);
  }
  ekle(pahliKutu(.2, .12, .5, .02), koyu, 0, 0, .98);
  // Kokpit sancakta
  ekle(cubuk([-.62, .02, .5], [-1.12, .02, .74], .12, .11, 24), acik); ekle(new THREE.CylinderGeometry(.13, .13, .3, 32).rotateX(Math.PI / 2), acik, -1.14, .02, .86); ekle(torna([[.13, 0], [.128, .02], [.06, .19], [0, .19]], 32).rotateX(Math.PI / 2), cam, -1.14, .02, 1.01);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .2; ekle(cubuk([-1.14 + Math.cos(a) * .131, .02 + Math.sin(a) * .131, 1.02], [-1.14 + Math.cos(a) * .062, .02 + Math.sin(a) * .062, 1.205], .008), acik); }
  ekle(torna([[.055, 0], [.068, 0], [.068, .012], [.055, .012]], 24).rotateX(Math.PI / 2), acik, -1.14, .02, 1.195);
  // Üst taret, çanak anten, havalandırmalar
  ekle(torna([[0, 0], [.2, 0], [.2, .03], [.13, .05], [0, .05]], 40), gri, 0, .19, 0); ekle(new THREE.SphereGeometry(.085, 24, 14), cam, 0, .23, 0); for (const x of [-.045, .045]) for (const y of [.25, .29]) ekle(cubuk([x, y, .04], [x, y + .02, .3], .009), koyu);
  const canak = new THREE.Group(); canak.position.set(.42, .22, .42); ic.add(canak); ekle(cubuk([0, -.06, 0], [0, .06, 0], .025), koyu, 0, 0, 0, canak); const cn = ekle(torna([[0, 0], [.09, .012], [.17, .05], [.2, .085], [.185, .085], [.15, .05], [0, .02]], 40), acik, 0, .06, 0, canak); cn.rotation.set(1.15, 0, .15); ekle(cubuk([0, .02, 0], [0, .12, 0], .008), koyu, 0, 0, 0, cn);
  for (let i = 0; i < 6; i++) { const a = Math.PI + (i - 2.5) * .3; ekle(torna([[0, 0], [.07, 0], [.07, .02], [.05, .025], [.05, .01], [0, .01]], 24), koyu, Math.sin(a) * .62, .14, Math.cos(a) * .62).rotation.set(Math.cos(a) * .22, 0, -Math.sin(a) * .22); }
  // Arkadaki motor şeridi
  const motorM = new THREE.MeshBasicMaterial({ color: '#4a6f96' }); ekle(new THREE.CylinderGeometry(1.0, 1.0, .085, 60, 1, true, Math.PI - .82, 1.64), motorM); for (let i = -4; i <= 4; i++) { const a = Math.PI + i * .19; ekle(new THREE.BoxGeometry(.018, .1, .03), koyu, Math.sin(a) * 1.005, 0, Math.cos(a) * 1.005).rotation.y = a; }
  const h = [-.5, 0, .5].map(x => { const o = hale('#6fb8ff', .7, .3); o.position.set(Math.sin(x), 0, -Math.cos(x) * 1.02); ic.add(o); return o; }), isik = new THREE.PointLight('#8fc4ff', 0, 0, 1.2); isik.position.set(0, .4, -1.8); ic.add(isik);
  // Işık hızı: çizgiye dönüşen yıldızlar
  const N = 130, yil = new THREE.InstancedMesh(new THREE.BoxGeometry(.016, .016, 1), new THREE.MeshBasicMaterial({ color: '#cfe4ff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), N), M = new THREE.Object3D(), y = Array.from({ length: N }, () => ({ a: Math.random() * 6.283, r: 1.1 + Math.random() ** 1.5 * 6, z: Math.random() })); yil.frustumCulled = false;
  const sahne = new THREE.Group(); sahne.add(yil); let yol = 0;
  const S0 = new THREE.Color('#4a6f96'), S1 = new THREE.Color('#e6f4ff');
  const a = acKapa({
    azHareket, hiz: 1.7,
    uygula(p, z, sn) {
      const hiz = p ** 3; yol += sn * (.02 + hiz * 1.1); yil.visible = p > .01; yil.material.opacity = Math.min(1, p * 2) * .55;
      y.forEach((s, i) => { const k = (s.z + yol) % 1; M.position.set(Math.cos(s.a) * s.r, Math.sin(s.a) * s.r, -26 + k * 32); M.scale.set(1, 1, .03 + 7 * hiz); M.updateMatrix(); yil.setMatrixAt(i, M.matrix); }); yil.instanceMatrix.needsUpdate = true;
      motorM.color.lerpColors(S0, S1, Math.min(1, p * 1.6)); h.forEach(o => o.ayarla(p * .8, .6 + .5 * hiz)); isik.intensity = 5 * p;
      const tit = yumus(.1, .6, p) * yumus(1, .8, p) * .012 + .003 * p; ic.position.set(Math.sin(z * 67) * tit, Math.sin(z * 53) * tit, -.22 - .12 * Math.sin(yumus(0, 1, p) * Math.PI)); ic.rotation.z = .05 * p * Math.sin(z * .9);
    },
  });
  let mot = null;
  return {
    nesne, sahne, yaricap: 1.7, durus: [0.55, 0.62, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#3a4a6e 0%,#1b2540 48%,#090d1a 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#2c63a8 0%,#0f2850 45%,#030814 100%)',
    eylem: { ac: 'Işık hızına geç', kapat: 'Yavaşla', not: 'Kessel rotasını on iki parsekten kısa yolda geçti.', degistir: a.degistir },
    sesVer(d) { mot?.dur(.4); mot = null; if (d) { ses.cal('guc-ac', { guc: .6, hiz: .6 }); ses.cal('itis', { guc: .7, hiz: .6, gecikme: .7 }); mot = ses.dongu('uzay-motoru', .9); mot.guc(.45, .8); } else ses.cal('guc-kapat', { guc: .6, hiz: .7 }); },
    guncelle: a.guncelle,
  };
}
