import * as THREE from 'three';
import { cizimDoku, birKez, hale, yumus } from '../parca.js';

const B = .115; // bir pikselin boyu
export function kur({ azHareket, ses, eylemKapat }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(); nesne.add(ic);
  const TON = ['#4fae48', '#63c25a', '#3c8f39', '#7ed074', '#57b850', '#a6dc9e', '#2f7a30'];
  const doku = (w, h, ek) => { const d = cizimDoku(w, h, c => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { c.fillStyle = TON[Math.floor(Math.random() ** 1.5 * TON.length)]; c.fillRect(x, y, 1, 1); } ek?.(c); }); d.magFilter = THREE.NearestFilter; d.minFilter = THREE.LinearFilter; d.generateMipmaps = false; return d; };
  const yuz = c => { c.fillStyle = '#0c130c'; for (const [x, y, w, h] of [[1, 2, 2, 2], [5, 2, 2, 2], [3, 4, 2, 3], [2, 5, 1, 3], [5, 5, 1, 3]]) c.fillRect(x, y, w, h); };
  const malzeme = [], kutu = (w, h, d, x, y, z, on) => {
    const f = (a, b, e) => { const m = new THREE.MeshStandardMaterial({ map: doku(a, b, e), roughness: .85, emissive: '#ffffff', emissiveIntensity: 0 }); malzeme.push(m); return m; };
    const o = new THREE.Mesh(new THREE.BoxGeometry(w * B, h * B, d * B), [f(d, h), f(d, h), f(w, d), f(w, d), f(w, h, on), f(w, h)]); o.position.set(x * B, y * B, z * B); ic.add(o); return o;
  };
  const bas = kutu(8, 8, 8, 0, 9, 0, yuz); kutu(8, 12, 4, 0, -1, 0);
  const ayak = [[-2, 4], [2, 4], [-2, -4], [2, -4]].map(([x, z]) => { const o = kutu(4, 6, 4, x, -10, z); o.geometry.translate(0, -3 * B, 0); o.position.y += 3 * B; return o; });
  // Patlayınca saçılan küpler; sonra geri toplanır
  const N = 260, M = new THREE.Object3D(), r = new THREE.Color(), par = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .85 }), N), v = Array.from({ length: N }, (_, i) => {
    const b = i % 13, y = b < 5 ? 5 + Math.random() * 8 : b < 10 ? -7 + Math.random() * 12 : -13 + Math.random() * 6, der = b < 5 ? 4 : b < 10 ? 2 : 6, p = [(Math.random() - .5) * 8 * B, y * B, (Math.random() - .5) * 2 * der * B], a = Math.random() * 6.28, h = .5 + Math.random() * 1.5; par.setColorAt(i, r.set(TON[i % TON.length]));
    return { p, d: [Math.cos(a) * h, (Math.random() - .3) * 1.7, Math.sin(a) * h], s: B * (1 + Math.random() * 1.3), w: Math.random() * 6 }; }); par.frustumCulled = false; ic.add(par);
  const h = hale('#fff0c0', 2.6, .6), duman = Array.from({ length: 9 }, (_, i) => { const o = new THREE.Mesh(new THREE.IcosahedronGeometry(.3, 2), new THREE.MeshStandardMaterial({ color: '#d8d8d4', transparent: true, roughness: 1, depthWrite: false })); o.userData.a = i * 2.4; ic.add(o); return o; }); ic.add(h);
  const isik = new THREE.PointLight('#ffd890', 0, 0, 1.2); isik.position.set(0, .2, 1.4); ic.add(isik);
  const PAT = .4; let patladi = false;
  const e = birKez({
    sure: 4.6, eylemKapat,
    uygula(t, sn, z) {
      if (!t) patladi = false;
      const sis = yumus(0, PAT, t), k = t - PAT, ucus = t > PAT, geri = yumus(.72, .94, t);
      if (ucus && !patladi && t < .6) { patladi = true; ses.cal('patlama', { guc: .9, hiz: .8 }); }
      const govde = !ucus || t > .95; for (const o of [bas, ic.children[1], ...ayak]) o.visible = govde;
      const s = ucus ? 1 : 1 + .26 * sis + .02 * sis * Math.sin(z * 60); ic.scale.set(s, ucus ? 1 : 1 + .1 * sis, s);
      const yan = !ucus && Math.sin(sis * sis * 60) > 0 ? sis * .85 : 0; for (const m of malzeme) m.emissiveIntensity = yan * .8;
      bas.rotation.y = t && !ucus ? .12 * Math.sin(t * 60) * (1 - sis) : 0; ayak.forEach((o, i) => { o.rotation.x = t && t < .16 ? .5 * Math.sin(t * 70 + (i % 3 ? Math.PI : 0)) : 0; });
      par.visible = ucus && t <= .95; if (par.visible) { const f = (1 - Math.exp(-k * 9)) * (1 - geri), u = Math.sin(Math.min(1, k * 2.4) * Math.PI) * .25; v.forEach(({ p, d, s: b, w }, i) => { M.position.set(p[0] + d[0] * f * 1.15, p[1] + d[1] * f + u * (1 - geri), p[2] + d[2] * f * 1.15); M.rotation.set(w * f * 2, w * f * 3 + z * f, 0); M.scale.setScalar(b); M.updateMatrix(); par.setMatrixAt(i, M.matrix); }); par.instanceMatrix.needsUpdate = true; }
      const c = ucus ? Math.exp(-k * 14) : 0; h.ayarla(c, 1.4 + 2 * (1 - c)); isik.intensity = 14 * c;
      duman.forEach(o => { const q = k / .26; o.visible = ucus && q < 1; if (o.visible) { o.position.set(Math.cos(o.userData.a) * q * .9, .5 * Math.sin(o.userData.a * 3) + q * .5, Math.sin(o.userData.a) * q * .9); o.scale.setScalar(.6 + q * 1.5); o.material.opacity = .5 * (1 - q); } });
    },
  });
  return {
    nesne, yaricap: 1.62, durus: [0.14, -0.5, 0],
    zemin: 'radial-gradient(100% 70% at 50% 42%,#6f9fc4 0%,#35607f 46%,#142c40 100%)',
    zemin2: 'radial-gradient(100% 70% at 50% 42%,#c2683a 0%,#6b2f22 46%,#210e0e 100%)',
    eylem: azHareket ? undefined : { ac: 'Yaklaş', kapat: 'Tıssss…', not: 'Arkandan tıslama duyarsan dönüp bakma, koş!', degistir: e.degistir },
    sesVer(d) { if (d) { ses.onYukle('patlama'); ses.cal('tislama', { guc: .8, hiz: .8 }); ses.cal('tislama', { guc: .9, hiz: 1.1, gecikme: .8 }); } },
    guncelle: e.guncelle,
  };
}
