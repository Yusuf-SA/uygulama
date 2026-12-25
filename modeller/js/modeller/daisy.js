import * as THREE from 'three';
import { purus } from '../parca.js';

export function kur({ azHareket, ses, eylemKapat }) {
  const nesne = new THREE.Group(), ic = new THREE.Group();
  ic.position.y = -1.12; nesne.add(ic);
  // Peluş: tüylü yüzey, kenarda yumuşak parlama
  const tuy = purus(256, 40, 3); tuy.repeat.set(3, 3);
  const pelus = (color, sheenColor) => new THREE.MeshPhysicalMaterial({ color, roughness: .95, bumpMap: tuy, bumpScale: 2.2, sheen: 1, sheenRoughness: .45, sheenColor });
  const pembe = pelus('#f07fae', '#ffd0e2'), sari = pelus('#f7cf4e', '#fff0b0'), koyu = pelus('#d95a92', '#ffb0d0');
  const parlak = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .12, clearcoat: 1 });
  const iplik = new THREE.MeshStandardMaterial({ color: '#7a2f55', roughness: .8 });
  const top = (r, m, x, y, z, sx = 1, sy = 1, sz = 1, ust = ic) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28).scale(sx, sy, sz), m); o.position.set(x, y, z); ust.add(o); return o; };
  const boru = (n, r, m, ust) => { const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(n.map(p => new THREE.Vector3(...p))), 30, r, 8), m); ust.add(o); return o; };

  // Gövde: oturan oyuncak, armut biçimli
  top(.5, pembe, 0, .5, 0, 1, 1.08, .88); top(.4, sari, 0, .47, .13, .82, .98, .84);
  // Bacaklar öne uzanır, tabanları sarı
  for (const x of [-1, 1]) {
    const b = new THREE.Group(); b.position.set(x * .27, .2, .22); b.rotation.set(0, x * .36, 0); ic.add(b);
    const g = new THREE.Mesh(new THREE.CapsuleGeometry(.155, .4, 10, 28).rotateX(Math.PI / 2), pembe); g.position.z = .22; b.add(g);
    top(.2, sari, 0, .03, .52, 1, 1.12, .72, b);
  }
  const kol = [];
  for (const x of [-1, 1]) {
    const k = new THREE.Group(); k.position.set(x * .37, .84, .04); ic.add(k); kol.push(k);
    const g = new THREE.Mesh(new THREE.CapsuleGeometry(.115, .34, 10, 24), pembe); g.position.y = -.22; k.add(g);
    top(.145, sari, 0, -.46, 0, 1, 1, .95, k);
    k.userData = { x };
  }
  // Baş
  const bas = new THREE.Group(); bas.position.set(0, 1.02, 0); ic.add(bas);
  top(.5, pembe, 0, .4, 0, 1, .96, .92, bas);
  top(.33, sari, 0, .24, .33, 1.16, .84, .86, bas);
  for (const x of [-1, 1]) {
    top(.034, iplik, x * .1, .32, .595, 1, 1.25, .5, bas);
    // Gözler: beyaz, mor bebek, ışıltı
    top(.135, parlak('#fff'), x * .175, .54, .36, 1, 1.2, .55, bas);
    top(.078, parlak('#5b2f91'), x * .165, .535, .425, 1, 1.2, .35, bas);
    top(.026, parlak('#fff'), x * .165 + .028, .572, .45, 1, 1, .4, bas);
    for (let i = -1; i <= 1; i++) boru([[x * (.2 + i * .05), .67, .4], [x * (.23 + i * .075), .75, .43]], .009, iplik, bas);
  }
  boru([[-.17, .17, .575], [-.09, .115, .605], [0, .098, .613], [.09, .115, .605], [.17, .17, .575]], .012, iplik, bas);
  // Uzun kulaklar: yassı, içi koyu pembe
  const kulak = [];
  for (const x of [-1, 1]) {
    const k = new THREE.Group(); k.position.set(x * .27, .76, -.02); ic.updateMatrix(); bas.add(k); kulak.push(k);
    top(.3, pembe, 0, .27, 0, .46, 1.18, .3, k); top(.23, koyu, 0, .27, .045, .42, 1.12, .26, k);
    k.userData = { x };
  }
  // Yele: ensede sarı tutamlar; arkada püsküllü kuyruk
  for (let i = 0; i < 6; i++) { const a = -.35 + i * .42; top(.12, sari, 0, .42 + Math.cos(a) * .47, .02 - Math.sin(a) * .45, .62, 1, 1, bas); }
  boru([[0, .3, -.4], [0, .34, -.6], [0, .5, -.68], [0, .56, -.8]], .035, pembe, ic); top(.1, sari, 0, .58, -.84, .8, 1.15, .8);

  // Kalpler
  const ks = new THREE.Shape(); ks.moveTo(0, -.09); ks.bezierCurveTo(-.17, .03, -.09, .14, 0, .06); ks.bezierCurveTo(.09, .14, .17, .03, 0, -.09);
  const kg = new THREE.ExtrudeGeometry(ks, { depth: .03, bevelSize: .015, bevelThickness: .015, bevelSegments: 3 }).center(), sahne = new THREE.Group(), kalpler = [];
  for (let i = 0; i < 9; i++) { const m = new THREE.MeshStandardMaterial({ color: '#ff3f74', emissive: '#ff2a60', emissiveIntensity: .35, roughness: .4, transparent: true }), o = new THREE.Mesh(kg, m); o.visible = false; sahne.add(o); kalpler.push(o); }

  let t = -1;
  const SURE = 2.6;
  function uygula(z) {
    const s = t < 0 ? 0 : t, sar = Math.min(1, s * 6) * Math.max(0, Math.min(1, (1.3 - s) * 3)), yay = s > 1.1 ? Math.exp(-(s - 1.1) * 3) * Math.sin((s - 1.1) * 17) : 0;
    const ez = 1 - .13 * sar + .13 * yay;
    ic.scale.set(1 / Math.sqrt(ez), ez, 1 / Math.sqrt(ez));
    bas.rotation.set(.1 * sar, 0, .13 * Math.sin(s * 5) * Math.max(0, 1 - s / SURE));
    for (const k of kol) k.rotation.set(-1.25 * sar - .25, 0, k.userData.x * (.5 - .95 * sar + .3 * yay));
    for (const k of kulak) k.rotation.set(-.08 - .3 * sar + .35 * yay, 0, -k.userData.x * (.3 + .3 * sar + .25 * yay));
    kalpler.forEach((o, i) => {
      const y = (s - .25 - i * .13) / 1.3;
      o.visible = t >= 0 && y > 0 && y < 1;
      if (!o.visible) return;
      o.position.set(Math.sin(i * 2.4) * .8 + .1 * Math.sin(y * 7 + i), -.1 + y * 1.5, .75 + .2 * Math.cos(i * 1.7));
      o.scale.setScalar(Math.min(1, y * 6) * (.8 + .35 * Math.sin(i * 3.3))); o.rotation.set(0, .5 * Math.sin(y * 5 + i), .2 * Math.sin(y * 6 + i)); o.material.opacity = Math.min(1, (1 - y) * 3);
    });
  }
  uygula(0);
  return {
    nesne, sahne, yaricap: 1.32, durus: [0.08, -0.4, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#74bcd6 0%,#377fa3 48%,#1b4a68 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#ee94b5 0%,#a34269 48%,#4c1a3b 100%)',
    eylem: azHareket ? undefined : {
      ac: 'Sarıl', kapat: 'Sarılıyor…', not: 'Anais’in en sevdiği oyuncağı, ona doğum günü hediyesi.',
      degistir(d) { if (d && t < 0) t = 0; },
    },
    sesVer(d) { if (d) { ses.cal('ciyak', { guc: .7, hiz: 1.5 }); ses.cal('yay', { guc: .3, hiz: 1.3, gecikme: 1.1 }); ses.cal('parilti', { guc: .35, hiz: 1.3, gecikme: .3 }); } },
    guncelle(sn, z) {
      if (t < 0) return false;
      t += sn;
      if (t >= SURE) { t = -1; eylemKapat(); }
      uygula(z);
      return true;
    },
  };
}
