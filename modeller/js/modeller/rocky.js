import * as THREE from 'three';
import { ekleyici, purus, hale, acKapa } from '../parca.js';

export function kur({ azHareket, ses }) {
  const nesne = new THREE.Group(), ic = new THREE.Group(), ekle = ekleyici(ic);
  nesne.add(ic);
  const pr = purus(256, 8, 5); pr.repeat.set(2, 2);
  const tas = new THREE.MeshStandardMaterial({ color: '#8d7762', roughness: .9, bumpMap: pr, bumpScale: 9, flatShading: true }), koyu = new THREE.MeshStandardMaterial({ color: '#5f4f42', roughness: .95, bumpMap: pr, bumpScale: 9, flatShading: true }), acik = new THREE.MeshStandardMaterial({ color: '#b39a7c', roughness: .85, bumpMap: pr, bumpScale: 6, flatShading: true }), yarik = new THREE.MeshStandardMaterial({ color: '#3a2a20', emissive: '#ffb45a', emissiveIntensity: 0, roughness: .8 });
  // Kaya: köşeleri rastgele itilmiş çok yüzlü; aynı köşe her üçgende aynı kayar
  const kaya = (r, kat, kaos, t0) => { const g = new THREE.IcosahedronGeometry(r, kat), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = Math.sin(Math.round(x * 97 / r) * 12.9898 + Math.round(y * 97 / r) * 78.233 + Math.round(z * 97 / r) * 37.719 + t0) * 43758.5453, k = 1 + (h - Math.floor(h) - .5) * kaos; p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; };
  // Gövde: beşgen kabuk
  const gov = new THREE.Group(); ic.add(gov); const G = (g, m, x, y, z) => ekle(g, m, x, y, z, gov); const kb = kaya(.62, 4, .07, 1), kp = kb.attributes.position; for (let i = 0; i < kp.count; i++) { const x = kp.getX(i), z = kp.getZ(i), a = Math.atan2(x, z), k = 1 + .12 * Math.cos(a * 5); kp.setXYZ(i, x * k, kp.getY(i) * (kp.getY(i) > 0 ? .68 : .5), z * k); } kb.computeVertexNormals(); G(kb, tas);
  for (let i = 0; i < 16; i++) { const a = i * 2.4, r = .12 + (i % 5) * .095, o = G(kaya(.09 + (i * 7 % 5) * .016, 1, .3, i), i % 3 ? koyu : acik, Math.sin(a) * r, .43 - r * r * .75, Math.cos(a) * r); o.scale.y = .55; o.rotation.y = i; }
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + .628; const o = G(new THREE.BoxGeometry(.02, .02, .26), yarik, Math.sin(a) * .47, .22, Math.cos(a) * .47); o.rotation.set(.75, a, 0, 'YXZ'); }
  // Beş bacak: omuz, diz, üç parmaklı pençe
  const parca = (u, r1, r2, b, m, t0) => { const g = kaya(1, 2, .16, t0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), t = (1 - y) / 2, r = r1 + (r2 - r1) * t; p.setXYZ(i, p.getX(i) * r, -b * t, p.getZ(i) * r); } g.computeVertexNormals(); ekle(g, m, 0, .03, 0, u); };
  const bacak = Array.from({ length: 5 }, (_, i) => {
    const kok = new THREE.Group(), o = new THREE.Group(), d = new THREE.Group(), b = new THREE.Group(), a = i / 5 * 6.283 + .628; kok.rotation.y = a; ic.add(kok); o.position.set(0, .02, .52); kok.add(o); parca(o, .17, .12, .58, tas, i * 3); ekle(kaya(.17, 1, .25, i), koyu, 0, 0, 0, o); d.position.y = -.55; o.add(d); ekle(kaya(.145, 1, .25, i + 9), koyu, 0, 0, 0, d); parca(d, .13, .09, .62, tas, i * 5 + 1); b.position.y = -.6; d.add(b); ekle(kaya(.11, 1, .25, i + 20), koyu, 0, 0, 0, b);
    const pr2 = [0, 1, 2].map(k => { const e = new THREE.Group(), f = new THREE.Group(); e.rotation.y = k / 3 * 6.283; f.position.z = .04; e.add(f); b.add(e); parca(f, .055, .035, .2, acik, k + i); const u = new THREE.Group(); u.position.y = -.17; f.add(u); parca(u, .04, .014, .16, koyu, k * 2 + i); return [f, u]; }); return { o, d, b, pr2, i };
  });
  // Nota gibi yayılan ses halkaları
  const hm = [0, 1, 2].map(() => new THREE.MeshBasicMaterial({ color: '#ffd08a', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })), hal = hm.map(m => { const o = new THREE.Mesh(new THREE.TorusGeometry(1, .012, 6, 80), m); o.renderOrder = 3; return o; }), sahne = new THREE.Group(), isik = new THREE.PointLight('#ffc27a', 0, 0, 1.2), h = hale('#ffb45a', .9, 0); hal.forEach(o => { o.position.set(0, .35, -.6); sahne.add(o); }); isik.position.set(0, .5, 1.6); sahne.add(isik); h.position.y = .35; ic.add(h);
  // Konuşması ezgidir: her hece bir akor
  const EZGI = [1, 1.26, 1.5, 1.26, 0, 1.5, 1.68, 1.5, 0, .84, 1, 1.26, 0, 0], HECE = .24; let t = 0, son = -1, vurgu = 0, akor = null;
  const a = acKapa({
    azHareket, hiz: 4, surekli: true,
    uygula(p, z, sn, acik) {
      t = acik ? t + sn : 0; const k = Math.floor(t / HECE) % EZGI.length; if (acik && sn && k !== son) { son = k; const n = EZGI[k]; vurgu = n ? 1 : vurgu; akor?.hiz(n || 1, .015); akor?.guc(n ? .3 : 0, n ? .02 : .06); } if (!acik) son = -1; vurgu *= Math.exp(-6 * sn);
      const nef = .012 * Math.sin(z * 1.6); gov.position.y = nef + .07 * p * vurgu; gov.rotation.set(.05 * p * Math.sin(z * 2.1), 0, .07 * p * Math.sin(z * 2.7)); gov.scale.set(1 + .03 * vurgu * p, 1 + .05 * vurgu * p, 1 + .03 * vurgu * p); yarik.emissiveIntensity = p * (.25 + 1.6 * vurgu); h.ayarla(p * .4 * vurgu); isik.intensity = p * (1 + 2.5 * vurgu);
      bacak.forEach(({ o, d, b, pr2, i }) => {
        // Öndeki iki kol havaya kalkıp sallanır, ötekiler taşır
        const kol = i === 0 || i === 4 ? p : 0, s = i ? -1 : 1, sal = Math.sin(z * 9 + i); o.rotation.set(-1.05 - .75 * kol + .05 * nef * 10, 0, .28 * s * kol + .1 * kol * sal); d.rotation.set(1.15 - 2.1 * kol + .22 * kol * sal, 0, 0); b.rotation.x = -.1 - .4 * kol; pr2.forEach(([f, u], j) => { f.rotation.x = -.85 - .25 * kol * Math.sin(z * 11 + j * 2); u.rotation.x = .55; });
      });
      ic.position.y = .22 + .03 * p * vurgu; hal.forEach((o, i) => { const f = (z * .55 + i / 3) % 1; o.visible = p > .02 && !azHareket; o.scale.setScalar(.4 + f * 1.5); hm[i].opacity = p * .3 * Math.sin(f * Math.PI); });
    },
  });
  return {
    nesne, sahne, yaricap: 1.42, durus: [0.34, -0.2, 0],
    zemin: 'radial-gradient(90% 60% at 50% 45%,#7a4a3a 0%,#3f2520 48%,#170c0b 100%)',
    zemin2: 'radial-gradient(90% 60% at 50% 45%,#3f7a6a 0%,#1d4038 48%,#081a16 100%)',
    eylem: { ac: 'Konuştur', kapat: 'Sustur', not: 'İyi, iyi, iyi! Rocky dostunu selamlıyor.', degistir: a.degistir },
    sesVer(d) { akor?.dur(.15); akor = null; if (d) { ses.cal('tas', { guc: .4, hiz: 1.4 }); akor = ses.ugultu({ teller: [['triangle', 262, .4], ['sine', 330, .3], ['sine', 392, .3], ['sine', 131, .3]], suz: 1800, titre: [17, .2] }); } },
    guncelle: a.guncelle,
  };
}
