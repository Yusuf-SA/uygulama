import * as THREE from 'three';
import { cizimDoku, birKez, kivilcimlar } from '../parca.js';

// 16x16 piksel çizim; her harf bir küp olur
const CIZIM = ['................', '.....KKKKK......', '....KAAABBKS....', '.....KKKABBS....', '........KSBBK...', '.........SBBBK..', '........SHSKBK..', '.......SHS.KAK..', '......SHS..KAK..', '.....SHS...KAK..', '....SHS....KAK..', '...SHS......K...', '..SHS...........', '.SHS............', '.SS.............', '................'];
const RENK = { K: '#0e6e63', A: '#7df5e2', B: '#33d6c0', S: '#4a3216', H: '#8f6a34' };
const P = .14;
export function kur({ azHareket, ses, eylemKapat }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), don = new THREE.Group();
  nesne.add(ic); ic.add(don);
  const px = []; CIZIM.forEach((s, y) => [...s].forEach((c, x) => { if (c !== '.') px.push([x, y, c]); }));
  const kup = new THREE.BoxGeometry(P, P, P), M = new THREE.Object3D(), r = new THREE.Color(), malz = k => new THREE.MeshPhysicalMaterial(k ? { roughness: .22, metalness: .1, clearcoat: .8 } : { roughness: .85 });
  for (const elmas of [true, false]) { const l = px.filter(p => (p[2] === 'S' || p[2] === 'H') !== elmas), im = new THREE.InstancedMesh(kup, malz(elmas), l.length); l.forEach(([x, y, c], i) => { M.position.set((x - 7.2) * P, (7.4 - y) * P, 0); M.updateMatrix(); im.setMatrixAt(i, M.matrix); im.setColorAt(i, r.set(RENK[c]).offsetHSL(0, 0, ((x * 7 + y * 13) % 5 - 2) * .012)); }); don.add(im); }

  // Elmas cevheri bloğu, parçaları ve içinden çıkan elmas
  const cevher = cizimDoku(16, 16, c => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const g = 105 + ((x * 31 + y * 57 + x * y * 7) % 5) * 9; c.fillStyle = `rgb(${g},${g},${g + 2})`; c.fillRect(x, y, 1, 1); } for (const [x, y] of [[3, 3], [10, 2], [12, 8], [5, 9], [9, 12], [2, 13]]) { c.fillStyle = '#5decdc'; c.fillRect(x, y, 2, 2); c.fillStyle = '#d5fff8'; c.fillRect(x, y, 1, 1); c.fillStyle = '#1fa99a'; c.fillRect(x + 2, y + 1, 1, 1); c.fillRect(x + 1, y + 2, 1, 1); } });
  cevher.magFilter = THREE.NearestFilter; cevher.generateMipmaps = false; cevher.minFilter = THREE.LinearFilter;
  const blok = new THREE.Mesh(new THREE.BoxGeometry(.95, .95, .95), new THREE.MeshStandardMaterial({ map: cevher, roughness: .9 })); blok.position.set(-.95, -.35, .0); blok.rotation.y = .3; blok.visible = false; ic.add(blok);
  const N = 64, par = new THREE.InstancedMesh(new THREE.BoxGeometry(.1, .1, .1), new THREE.MeshStandardMaterial({ roughness: .8 }), N); par.frustumCulled = false; par.visible = false; ic.add(par); const hiz = Array.from({ length: N }, (_, i) => { par.setColorAt(i, r.set(i % 4 ? '#85868a' : '#55e8d6')); return [(Math.random() - .5) * 3, 1 + Math.random() * 2.6, (Math.random() - .5) * 3, Math.random() * 6]; });
  const elmas = new THREE.Mesh(new THREE.OctahedronGeometry(.24, 0).scale(1, 1.15, 1), new THREE.MeshPhysicalMaterial({ color: '#5ff2e0', emissive: '#20c8b4', emissiveIntensity: .5, roughness: .05, clearcoat: 1, flatShading: true })); elmas.visible = false; ic.add(elmas);
  const kiv = kivilcimlar({ sayi: 50, renk: '#9afff0', genis: 2.6, boy: 2.6, tane: 1.2 });
  const VUR = [.2, .36, .52]; let kac = 0;
  const model = {
    nesne, sahne: kiv, yaricap: 1.42, durus: [0.12, -0.42, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#8a7a68 0%,#4b4036 48%,#1b1612 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#4c5a66 0%,#252d36 48%,#0a0d12 100%)',
  };
  const e = birKez({
    sure: 3.6, eylemKapat,
    uygula(t, sn, z) {
      if (!t) kac = 0;
      // Her vuruşta geri çekil, hızla in
      let a = 0; for (const v of VUR) { const k = (t - v + .1) / .1; if (k > 0 && k < 1) a = k < .6 ? -.55 * Math.sin(k / .6 * Math.PI / 2) : -.55 + 1.35 * ((k - .6) / .4) ** 2; else if (k >= 1 && k < 1.5) a = .8 * (1 - (k - 1) / .5); }
      don.rotation.z = a; const yer = Math.min(1, t * 10, (1 - t) * 10); don.position.x = yer * .5 - Math.max(0, a) * .42; model.yaricap = 1.42 + .2 * yer;
      while (kac < 3 && t >= VUR[kac]) { ses.cal('tas', { guc: .9, hiz: .9 + kac * .12 }); if (++kac === 3) { ses.cal('patlama', { guc: .25, hiz: 1.6 }); ses.cal('parilti', { guc: .6, gecikme: .2 }); } }
      const vurus = kac ? Math.max(0, 1 - (t - VUR[kac - 1]) * 14) : 0, kir = t - VUR[2];
      blok.visible = t > 0 && kir < 0; blok.scale.setScalar(Math.min(1, t * 12) * (1 - .06 * vurus - .03 * kac)); blok.position.x = -.95 + .03 * vurus * Math.sin(z * 90);
      par.visible = t > 0 && kir >= 0 && kir < .3; if (par.visible) { const s = kir * 3.6; hiz.forEach(([x, y, w, d], i) => { M.position.set(-.95 + (i % 4 - 1.5) * .2 + x * s, -.35 + ((i >> 2) % 4 - 1.5) * .2 + y * s - 4.5 * s * s, ((i >> 4) - 1.5) * .2 + w * s); M.rotation.set(d + s * 5, s * 6, d); M.scale.setScalar(Math.max(.01, 1 - kir / .3)); M.updateMatrix(); par.setMatrixAt(i, M.matrix); }); par.instanceMatrix.needsUpdate = true; }
      elmas.visible = kir > 0 && t > 0; elmas.position.set(-.9, -.4 + .35 * Math.min(1, Math.max(0, kir) * 8) + .05 * Math.sin(z * 4), .1); elmas.rotation.y = z * 2.4; elmas.scale.setScalar(Math.max(.01, Math.min(1, kir * 10, (1 - t) * 12)));
      kiv.ayarla(z * 3, kir > 0 && t > 0 ? Math.min(1, (1 - t) * 4) : 0);
    },
  });
  return Object.assign(model, {
    eylem: azHareket ? undefined : { ac: 'Kaz', kapat: 'Kazıyor…', not: 'Asla dümdüz aşağı kazma. Altından lav çıkabilir.', degistir: e.degistir },
    sesVer(d) { if (d) ses.onYukle('tas', 'patlama', 'parilti'); },
    guncelle: e.guncelle,
  });
}
