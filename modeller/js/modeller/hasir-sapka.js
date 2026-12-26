import * as THREE from 'three';
import { ekleyici, cizimDoku, torna, boru, pahliKutu, kivilcimlar, hale, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  ic.position.y = -.22; nesne.add(ic);
  // Hasır örgü: tepeden kenara halka halka
  const ciz = renk => (c, w, h) => { c.fillStyle = renk ? '#d9ae55' : '#777'; c.fillRect(0, 0, w, h); const n = 34, m = 90, a = w / m, b = h / n; for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) { const u = (i + j) % 2, x = i * a, y = j * b, g = c.createLinearGradient(x, y, u ? x : x + a, u ? y + b : y); if (renk) { const t = ['#e9c472', '#dfb65e', '#efcf83'][(i * 7 + j * 3) % 3]; g.addColorStop(0, '#a87a30'); g.addColorStop(.5, t); g.addColorStop(1, '#b08436'); } else { g.addColorStop(0, '#333'); g.addColorStop(.5, '#fff'); g.addColorStop(1, '#333'); } c.fillStyle = g; c.fillRect(x + .5, y + .5, a - 1, b - 1); } };
  const d1 = cizimDoku(2048, 1024, ciz(true)), d2 = cizimDoku(1024, 512, ciz(false), false); for (const d of [d1, d2]) d.wrapS = THREE.RepeatWrapping;
  const has = new THREE.MeshStandardMaterial({ map: d1, bumpMap: d2, bumpScale: 4, roughness: .8, side: THREE.DoubleSide }), kir = new THREE.MeshStandardMaterial({ color: '#c01c22', roughness: .7, side: THREE.DoubleSide }), kn = new THREE.MeshStandardMaterial({ color: '#c79a48', roughness: .85 });
  const sapka = new THREE.Group(); ic.add(sapka); const S = (g, m, x, y, z) => ekle(g, m, x, y, z, sapka);
  const prof = new THREE.SplineCurve([[1.24, .03], [1.0, -.03], [.75, -.02], [.63, .04], [.61, .2], [.57, .38], [.44, .54], [.24, .62], [0, .64]].map(p => new THREE.Vector2(...p))).getPoints(80), g = new THREE.LatheGeometry(prof, 140), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z), a = Math.atan2(x, z), k = Math.max(0, r - .66) / .58; p.setY(i, p.getY(i) + k * (.05 * Math.sin(a * 2 + .6) + .025 * Math.sin(a * 5))); } g.computeVertexNormals(); S(g, has);
  const ken = Array.from({ length: 90 }, (_, i) => { const a = i / 90 * 6.283; return [Math.sin(a) * 1.24, .03 + .05 * Math.sin(a * 2 + .6) + .025 * Math.sin(a * 5), Math.cos(a) * 1.24]; }); S(boru(ken, .02, 240, true, 8), kn);
  S(torna([[.65, .02], [.648, .1], [.638, .2], [.618, .26]], 96), kir); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283 + (i * 7 % 5) * .02, r = .85 + (i * 13 % 9) * .045, o = S(new THREE.CylinderGeometry(.004, .003, .09, 5), kn, Math.sin(a) * r, .02 + .05 * ((r - .66) / .58) * Math.sin(a * 2 + .6), Math.cos(a) * r); o.rotation.set(i % 2 ? .9 : -.8, 0, i * .7); }

  // Hazine: altın yığını, mücevherler, taç ve kadeh
  const haz = new THREE.Group(); ic.add(haz);
  const altin = new THREE.MeshStandardMaterial({ color: '#f2bd3a', metalness: 1, roughness: .22 }), tm = r => new THREE.MeshPhysicalMaterial({ color: r, emissive: r, emissiveIntensity: .2, roughness: .04, clearcoat: 1, flatShading: true }), tz = ['#e0203a', '#1f9cff', '#22c85a', '#b04aff'].map(tm);
  ekle(torna([[.0, .36], [.2, .33], [.42, .2], [.56, .02], [.58, -.05], [0, -.05]].reverse(), 48), altin, 0, 0, 0, haz);
  const pg = torna([[0, -.012], [.075, -.012], [.082, 0], [.075, .012], [.06, .012], [.056, .006], [0, .006]], 24), N = 230, par = new THREE.InstancedMesh(pg, altin, N), M = new THREE.Object3D(); for (let i = 0; i < N; i++) { const r = Math.sqrt(i / N) * .72, a = i * 2.39996, y = Math.max(-.03, .37 - r * r * 1.0) + Math.random() * .03; M.position.set(Math.sin(a) * r, r > .62 ? -.04 : y, Math.cos(a) * r); M.rotation.set((Math.random() - .5) * 1.5 + Math.cos(a) * r, Math.random() * 6, (Math.random() - .5) * 1.5 - Math.sin(a) * r); M.updateMatrix(); par.setMatrixAt(i, M.matrix); } haz.add(par);
  for (let i = 0; i < 11; i++) { const a = i * 2.1, r = .16 + (i * 7 % 6) * .075, o = ekle(new THREE.OctahedronGeometry(.07 + (i % 3) * .015, i % 2 ? 0 : 1).scale(1, .8, 1), tz[i % 4], Math.sin(a) * r, .42 - r * r * .95, Math.cos(a) * r, haz); o.rotation.set(i, i * 2, 0); }
  const kadeh = ekle(torna([[0, 0], [.09, 0], [.09, .015], [.02, .04], [.02, .12], [.07, .17], [.1, .26], [.095, .32], [.085, .32], [.085, .26], [.05, .18], [0, .17]], 36), altin, -.3, .28, .18, haz); kadeh.rotation.set(.35, 0, .5); const san = ekle(pahliKutu(.02, .5, .06, .008), new THREE.MeshStandardMaterial({ color: '#d4dae0', metalness: 1, roughness: .15 }), .28, .48, -.08, haz); san.rotation.z = -.35; ekle(pahliKutu(.2, .035, .05, .01), altin, 0, -.0, 0, san); 
  // Fışkıran paralar
  const F = 26, fis = new THREE.InstancedMesh(pg, altin, F), fk = Array.from({ length: F }, (_, i) => ({ a: i * 2.4, r: .45 + Math.random() * .6, h: .8 + Math.random() * .6, f: i / F })); fis.frustumCulled = false; ic.add(fis);
  const kiv = kivilcimlar({ sayi: 90, renk: '#ffe08a', genis: 2.8, boy: 3, tane: 1.5 }), h = hale('#ffc84a', 1.5, .1), isik = new THREE.PointLight('#ffd98a', 0, 0, 1.2); h.position.y = .3; isik.position.set(0, .95, .7); ic.add(h, isik);
  const model = { nesne, sahne: kiv, yaricap: 1.32, durus: [0.3, -0.3, 0], zemin: 'radial-gradient(90% 60% at 50% 45%,#3f8fb8 0%,#1d5478 48%,#08233a 100%)', zemin2: 'radial-gradient(90% 60% at 50% 45%,#8a5520 0%,#432612 48%,#170b05 100%)' };
  const a = acKapa({
    azHareket, hiz: 3.4,
    uygula(p, z) {
      sapka.position.set(0, 1.12 * p + .03 * p * Math.sin(z * 2), -.3 * p); sapka.rotation.set(-.5 * p, 0, .16 * p * Math.sin(z * 1.4)); haz.visible = p > .02; haz.scale.set(.8 + .2 * p, Math.max(.01, p), .8 + .2 * p); fis.visible = p > .3 && !azHareket;
      if (fis.visible) { fk.forEach((f, i) => { const t = (z * .75 + f.f) % 1, s = Math.min(1, t * 8, (1 - t) * 8) * p; M.position.set(Math.sin(f.a) * f.r * t, .3 + f.h * 4 * t * (1 - t) * .75 - .3 * t, Math.cos(f.a) * f.r * t); M.rotation.set(t * 9 + i, i, t * 7); M.scale.setScalar(Math.max(.01, s)); M.updateMatrix(); fis.setMatrixAt(i, M.matrix); }); fis.instanceMatrix.needsUpdate = true; }
      h.ayarla(p * .4); isik.intensity = 5 * p; kiv.ayarla(z * 3, p); ic.position.y = -.22 - .38 * p; model.yaricap = 1.32 + .2 * p;
    },
  });
  model.eylem = { ac: 'Hazineyi bul', kapat: 'Şapkayı koy', not: 'Korsanlar Kralı olacak kişiye emanet edildi.', degistir: a.degistir };
  model.sesVer = d => { if (d) { ses.cal('savrulma', { guc: .5 }); ses.cal('parilti', { guc: .6, gecikme: .25 }); for (let i = 0; i < 4; i++) ses.cal('metal', { guc: .25, hiz: 1.8 + i * .15, gecikme: .35 + i * .16 }); } else ses.cal('pat', { guc: .5, hiz: .8 }); };
  model.guncelle = a.guncelle;
  return model;
}
